/**
 * interval-audio.js
 * Guitar Trainer — 音程練習音訊引擎
 * 嚴格共用 MetronomeEngine 全站唯一 AudioContext，避免 iPadOS 音訊衝突。
 * 同時預留麥克風音準偵測（Pitch Detector）擴充掛鉤，方便第二階段無痛整合。
 */

export class IntervalAudioEngine {
  constructor(options = {}) {
    this.getAudioContextFn = typeof options.getAudioContext === 'function' ? options.getAudioContext : null;
    this.activeTimers = new Set();
    this.activeNodes = new Set();
    this.pitchDetector = null;
  }

  getContext(fromUserGesture = false) {
    if (!this.getAudioContextFn) return null;
    try {
      const ctx = this.getAudioContextFn(fromUserGesture);
      if (ctx && ctx.state === 'suspended' && fromUserGesture) {
        ctx.resume().catch(() => {});
      }
      return ctx;
    } catch {
      return null;
    }
  }

  midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  stopAll() {
    for (const timerId of this.activeTimers) {
      clearTimeout(timerId);
    }
    this.activeTimers.clear();

    for (const node of this.activeNodes) {
      try {
        if (typeof node.stop === 'function') node.stop();
        if (typeof node.disconnect === 'function') node.disconnect();
      } catch {
        // 忽略已結束的節點
      }
    }
    this.activeNodes.clear();
  }

  /**
   * 合成乾淨、延音適中的撥弦吉他音色（方便人聲模唱對照音準）
   */
  scheduleGuitarTone(midi, delaySec = 0, durationSec = 1.25, gainLevel = 0.28, fromUserGesture = false) {
    const ctx = this.getContext(fromUserGesture);
    if (!ctx) return;

    const now = ctx.currentTime + Math.max(0.01, delaySec);
    const freq = this.midiToFreq(midi);

    const oscMain = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const amp = ctx.createGain();

    oscMain.type = 'triangle';
    oscMain.frequency.setValueAtTime(freq, now);

    oscHarm.type = 'sine';
    oscHarm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.22, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(3600, freq * 6), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 2.1), now + durationSec * 0.85);
    filter.Q.setValueAtTime(0.9, now);

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gainLevel, now + 0.014);
    amp.gain.exponentialRampToValueAtTime(gainLevel * 0.42, now + 0.28);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    oscMain.connect(filter);
    oscHarm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(amp);
    amp.connect(ctx.destination);

    oscMain.start(now);
    oscHarm.start(now);
    oscMain.stop(now + durationSec + 0.04);
    oscHarm.stop(now + durationSec + 0.04);

    this.activeNodes.add(oscMain);
    this.activeNodes.add(oscHarm);
    oscMain.onended = () => {
      this.activeNodes.delete(oscMain);
      this.activeNodes.delete(oscHarm);
      try {
        amp.disconnect();
        filter.disconnect();
      } catch {
        // ignore
      }
    };
  }

  /**
   * 播放單一音符（用於節拍自動模式逐拍拆解，不中斷其他延音）
   */
  playSingleNote(midi, durationSec = 0.9, gainLevel = 0.28, fromUserGesture = false) {
    this.scheduleGuitarTone(midi, 0.01, durationSec, gainLevel, fromUserGesture);
  }

  /**
   * 播放雙音合奏（用於節拍自動模式最後 2 拍和聲齊響）
   */
  playHarmonic(rootMidi, targetMidi, durationSec = 1.6, fromUserGesture = false) {
    this.scheduleGuitarTone(rootMidi, 0.01, durationSec, 0.24, fromUserGesture);
    this.scheduleGuitarTone(targetMidi, 0.022, durationSec, 0.24, fromUserGesture);
  }

  /**
   * 播放單一基準音
   */
  playRoot(midi, fromUserGesture = true, durationSec = 1.35) {
    this.stopAll();
    this.scheduleGuitarTone(midi, 0.01, durationSec, 0.3, fromUserGesture);
  }

  /**
   * 播放音程雙音（支援旋律、和聲、先旋律後和聲）
   */
  playInterval(rootMidi, targetMidi, style = 'melodic-harmonic', fromUserGesture = true) {
    this.stopAll();
    if (style === 'harmonic') {
      this.scheduleGuitarTone(rootMidi, 0.01, 1.45, 0.24, fromUserGesture);
      this.scheduleGuitarTone(targetMidi, 0.025, 1.45, 0.24, fromUserGesture);
      return;
    }

    if (style === 'melodic') {
      this.scheduleGuitarTone(rootMidi, 0.01, 0.95, 0.28, fromUserGesture);
      this.scheduleGuitarTone(targetMidi, 0.56, 1.3, 0.28, fromUserGesture);
      return;
    }

    // 預設：先旋律（一前一後），再和聲（兩音齊響）
    this.scheduleGuitarTone(rootMidi, 0.01, 0.85, 0.28, fromUserGesture);
    this.scheduleGuitarTone(targetMidi, 0.54, 0.95, 0.28, fromUserGesture);
    this.scheduleGuitarTone(rootMidi, 1.32, 1.35, 0.22, fromUserGesture);
    this.scheduleGuitarTone(targetMidi, 1.335, 1.35, 0.22, fromUserGesture);
  }

  /**
   * 播放節拍器拍點（模式 2 節拍自動循環用）
   */
  playBeatClick(isAccent = false, fromUserGesture = false) {
    const ctx = this.getContext(fromUserGesture);
    if (!ctx) return;

    const now = ctx.currentTime + 0.005;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(isAccent ? 1280 : 880, now);

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(isAccent ? 0.16 : 0.09, now + 0.003);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(amp);
    amp.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.055);
  }

  /**
   * 預留第二階段擴充介面：掛載麥克風即時音準偵測器
   */
  attachPitchDetector(detector) {
    this.pitchDetector = detector || null;
  }

  getPitchCapabilities() {
    return {
      supported: Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
      attached: Boolean(this.pitchDetector)
    };
  }
}
