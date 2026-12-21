/**
 * interval-pitch.js
 * Guitar Trainer — 離線麥克風即時音高偵測模組（YIN / 自相關基頻追蹤）
 * 專為吉他與人聲模唱設計，完全於本機離線運算。
 */

const NOTE_NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];

export function freqToMidiInfo(freq) {
  if (!Number.isFinite(freq) || freq <= 0) return null;
  const exactMidi = 69 + 12 * Math.log2(freq / 440);
  const midi = Math.round(exactMidi);
  const cents = Math.round((exactMidi - midi) * 100);
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  return {
    freq,
    midi,
    cents,
    pc,
    noteName: `${NOTE_NAMES[pc]}${octave}`
  };
}

/**
 * 基於 YIN 演算法的單聲道基頻偵測（適用 75 Hz ~ 1050 Hz 吉他與人聲）
 */
function detectPitchYin(buffer, sampleRate, minFreq = 75, maxFreq = 1050, threshold = 0.14) {
  const size = buffer.length;
  const halfSize = Math.floor(size / 2);

  // 計算 RMS 音量門檻，過濾環境底噪
  let sumSq = 0;
  for (let i = 0; i < size; i += 1) {
    const s = buffer[i];
    sumSq += s * s;
  }
  const rms = Math.sqrt(sumSq / size);
  if (rms < 0.012) {
    return { freq: null, rms };
  }

  const minTau = Math.max(2, Math.floor(sampleRate / maxFreq));
  const maxTau = Math.min(halfSize - 1, Math.floor(sampleRate / minFreq));
  if (maxTau <= minTau) return { freq: null, rms };

  const diff = new Float32Array(maxTau + 1);
  for (let tau = 1; tau <= maxTau; tau += 1) {
    let acc = 0;
    for (let i = 0; i < halfSize; i += 1) {
      const d = buffer[i] - buffer[i + tau];
      acc += d * d;
    }
    diff[tau] = acc;
  }

  // CMNDF（累積平均歸一化差分函數）
  const cmndf = new Float32Array(maxTau + 1);
  cmndf[0] = 1;
  let runningSum = 0;
  for (let tau = 1; tau <= maxTau; tau += 1) {
    runningSum += diff[tau];
    cmndf[tau] = runningSum > 0 ? (diff[tau] * tau) / runningSum : 1;
  }

  let bestTau = -1;
  for (let tau = minTau; tau <= maxTau; tau += 1) {
    if (cmndf[tau] < threshold) {
      while (tau + 1 <= maxTau && cmndf[tau + 1] < cmndf[tau]) {
        tau += 1;
      }
      bestTau = tau;
      break;
    }
  }

  if (bestTau === -1) {
    return { freq: null, rms };
  }

  // 拋物線內插微調精準度
  let refinedTau = bestTau;
  if (bestTau > 1 && bestTau < maxTau) {
    const s0 = cmndf[bestTau - 1];
    const s1 = cmndf[bestTau];
    const s2 = cmndf[bestTau + 1];
    const denom = 2 * (2 * s1 - s2 - s0);
    if (Math.abs(denom) > 1e-6) {
      refinedTau = bestTau + (s2 - s0) / denom;
    }
  }

  const freq = sampleRate / refinedTau;
  if (!Number.isFinite(freq) || freq < minFreq || freq > maxFreq) {
    return { freq: null, rms };
  }
  return { freq, rms };
}

export class IntervalPitchDetector {
  constructor(options = {}) {
    this.getAudioContextFn = typeof options.getAudioContext === 'function' ? options.getAudioContext : null;
    this.onPitch = typeof options.onPitch === 'function' ? options.onPitch : () => {};
    this.onStateChange = typeof options.onStateChange === 'function' ? options.onStateChange : () => {};

    this.stream = null;
    this.sourceNode = null;
    this.analyserNode = null;
    this.buffer = null;
    this.rafId = null;
    this.running = false;
    this.mutedUntil = 0;
  }

  static isSupported() {
    return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }

  isRunning() {
    return this.running;
  }

  /**
   * 播放示範音期間暫時靜默偵測，避免喇叭聲音回授誤判
   */
  muteFor(durationMs = 1200) {
    const until = performance.now() + Math.max(0, Number(durationMs) || 0);
    if (until > this.mutedUntil) {
      this.mutedUntil = until;
    }
  }

  async start() {
    if (this.running) return { ok: true };
    if (!IntervalPitchDetector.isSupported()) {
      return { ok: false, reason: '此瀏覽器不支援麥克風存取' };
    }

    const ctx = this.getAudioContextFn ? this.getAudioContextFn(true) : null;
    if (!ctx) {
      return { ok: false, reason: '音訊引擎尚未就緒' };
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        }
      });

      if (ctx.state === 'suspended') {
        await ctx.resume().catch(() => {});
      }

      this.sourceNode = ctx.createMediaStreamSource(this.stream);
      this.analyserNode = ctx.createAnalyser();
      this.analyserNode.fftSize = 2048;
      this.buffer = new Float32Array(this.analyserNode.fftSize);
      this.sourceNode.connect(this.analyserNode);

      this.running = true;
      this.onStateChange(true);
      this.loop(ctx);
      return { ok: true };
    } catch (err) {
      this.stop();
      const msg =
        err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError'
          ? '未取得麥克風權限，請於瀏覽器設定允許使用麥克風'
          : '無法開啟麥克風';
      return { ok: false, reason: msg };
    }
  }

  loop(ctx) {
    if (!this.running || !this.analyserNode || !this.buffer) return;

    const now = performance.now();
    if (now >= this.mutedUntil) {
      this.analyserNode.getFloatTimeDomainData(this.buffer);
      const { freq, rms } = detectPitchYin(this.buffer, ctx.sampleRate);
      if (freq) {
        const info = freqToMidiInfo(freq);
        if (info) {
          this.onPitch({ ...info, rms, muted: false });
        }
      } else {
        this.onPitch({ freq: null, midi: null, cents: 0, noteName: '', rms, muted: false });
      }
    } else {
      this.onPitch({ freq: null, midi: null, cents: 0, noteName: '', rms: 0, muted: true });
    }

    this.rafId = requestAnimationFrame(() => this.loop(ctx));
  }

  stop() {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.sourceNode) {
      try {
        this.sourceNode.disconnect();
      } catch {
        // ignore
      }
      this.sourceNode = null;
    }
    if (this.analyserNode) {
      try {
        this.analyserNode.disconnect();
      } catch {
        // ignore
      }
      this.analyserNode = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {
          // ignore
        }
      });
      this.stream = null;
    }
    this.buffer = null;
    this.onStateChange(false);
  }
}
