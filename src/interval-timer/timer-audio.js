/**
 * timer-audio.js
 * 間隔計時器音效模組（支援外部注入 AudioContext 與 IndexedDB 自訂音檔）。
 *
 * 1. 支援由外部傳入既有的 AudioContext（避免與 Guitar Trainer PWA 發生 iPad Safari 音訊衝突）。
 * 2. 未傳入時才自行建立 AudioContext。
 * 3. 內建 Web Audio API 合成提示音（木魚、鼓棒敲擊、清脆叮聲、柔和短嗶聲）。
 * 4. 支援播放儲存於 IndexedDB 的使用者自訂音檔（MP3 / WAV 等）。
 */

export const BUILTIN_SOUNDS = [
  { id: 'bell_high', label: '清脆叮聲 (Bell High)' },
  { id: 'woodblock', label: '木魚 (Woodblock)' },
  { id: 'drumstick', label: '鼓棒 (Drumstick)' },
  { id: 'beep_short', label: '柔和短嗶聲 (Beep Short)' },
  { id: 'none', label: '靜音 (Mute)' },
];

export class TimerAudio {
  /**
   * 支援兩種建構方式：
   * - new TimerAudio({ audioContext, storage })
   * - new TimerAudio(externalAudioContext)
   * @param {Object|AudioContext|null} [optionsOrCtx=null]
   */
  constructor(optionsOrCtx = null) {
    const isDirectCtx =
      optionsOrCtx && typeof optionsOrCtx.createOscillator === 'function';

    this._externalCtx = isDirectCtx
      ? optionsOrCtx
      : optionsOrCtx?.audioContext || null;
    this._getExternalCtx = isDirectCtx
      ? null
      : typeof optionsOrCtx?.getAudioContext === 'function'
        ? optionsOrCtx.getAudioContext
        : null;
    this._ownCtx = null;
    this._storage = isDirectCtx ? null : optionsOrCtx?.storage || null;
    this._decodedCache = new Map(); // soundId -> AudioBuffer
    this.masterVolume = 0.6; // 預設總音量 (0.0 ~ 1.0)
  }

  /**
   * 允許於初始化後動態注入外部 AudioContext
   * @param {AudioContext|null} ctx
   */
  setAudioContext(ctx) {
    this._externalCtx = ctx || null;
  }

  /**
   * 取得目前使用的 AudioContext（優先使用外部注入）
   * @returns {AudioContext}
   */
  getContext(fromUserGesture = false) {
    if (this._externalCtx && this._externalCtx.state !== 'closed') {
      return this._externalCtx;
    }
    if (this._getExternalCtx) {
      const sharedCtx = this._getExternalCtx(fromUserGesture);
      if (sharedCtx && sharedCtx.state !== 'closed') {
        this._externalCtx = sharedCtx;
        return sharedCtx;
      }
    }
    if (!this._ownCtx || this._ownCtx.state === 'closed') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        throw new Error('此瀏覽器不支援 Web Audio API');
      }
      this._ownCtx = new AudioCtx();
    }
    return this._ownCtx;
  }

  /**
   * 確保 AudioContext 處於 running 狀態（解決 iPad Safari 自動播放限制）
   * @returns {AudioContext}
   */
  ensureContext(fromUserGesture = false) {
    const ctx = this.getContext(fromUserGesture);
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  /**
   * 在使用者互動事件中解鎖 iPad Safari AudioContext
   */
  async unlock() {
    try {
      const ctx = this.getContext(true);
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      const buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch (err) {
      console.warn('[IntervalTimer] AudioContext 解鎖失敗:', err);
    }
  }

  /**
   * 清除特定自訂音效的解碼快取
   * @param {string} soundId
   */
  invalidateCache(soundId) {
    this._decodedCache.delete(soundId);
  }

  /**
   * 對外統一呼叫的播放介面
   * @param {string} soundId - 'woodblock' | 'drumstick' | 'bell_high' | 'beep_short' | 'none' | 'custom:*'
   */
  async play(soundId) {
    return this.playSound(soundId);
  }

  /**
   * 播放指定音效 ID（支援內建合成音與 IndexedDB 自訂音檔）
   * @param {string} soundId
   */
  async playSound(soundId) {
    if (!soundId || soundId === 'none' || soundId === 'builtin:none') return;

    try {
      const ctx = this.ensureContext();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      if (soundId.startsWith('custom:')) {
        const played = await this._playCustomSound(ctx, soundId);
        if (!played) {
          this._playBeepShort(ctx, ctx.currentTime);
        }
        return;
      }

      const now = ctx.currentTime;
      switch (soundId) {
        case 'tick':
          this._playTick(ctx, now, 720);
          break;
        case 'countdown_3':
        case 'countdown_2':
          this._playTick(ctx, now, 880);
          break;
        case 'countdown_1':
          this._playTick(ctx, now, 1100);
          break;
        case 'woodblock':
        case 'builtin:woodblock':
          this._playWoodblock(ctx, now);
          break;
        case 'drumstick':
        case 'builtin:sticks':
          this._playDrumstick(ctx, now);
          break;
        case 'bell_high':
        case 'builtin:chime':
          this._playBellHigh(ctx, now);
          break;
        case 'beep_short':
        case 'builtin:beep':
        default:
          this._playBeepShort(ctx, now);
          break;
      }
    } catch (err) {
      console.warn('[IntervalTimer] 播放音效失敗:', err);
    }
  }

  // 1. 木魚 (Woodblock)
  _playWoodblock(ctx, now) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    // 透過極短的頻率滑降模擬木頭敲擊的共鳴感
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.04);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.9 * this.masterVolume, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  // 2. 鼓棒敲擊 (Drumstick)
  _playDrumstick(ctx, now) {
    // 建立極短的白噪音 Buffer
    const bufferSize = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    // 使用帶通濾波器聚焦在木頭敲擊的中高頻
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, now);
    filter.Q.setValueAtTime(2.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(1.0 * this.masterVolume, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + 0.06);
  }

  // 3. 清脆叮聲 (Bell High)
  _playBellHigh(ctx, now) {
    // 基頻 + 兩個泛音，模擬金屬小鈴鐺
    const partials = [
      { freq: 1320, vol: 0.6, decay: 0.6 }, // E6 主音
      { freq: 2640, vol: 0.25, decay: 0.35 }, // 高八度泛音
      { freq: 3168, vol: 0.12, decay: 0.2 }, // 泛音色彩（不刺耳的微光感）
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(p.vol * this.masterVolume, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + p.decay);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
  }

  // 4. 柔和短嗶聲 (Beep Short)
  _playBeepShort(ctx, now) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // 三角波比方波柔和很多，再加 lowpass 進一步去除尖銳毛邊
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.55 * this.masterVolume, now + 0.008);
    gain.gain.setValueAtTime(0.55 * this.masterVolume, now + 0.068);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.118);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.13);
  }

  // 5. 滴答 / 最後 3 秒倒數提示音
  _playTick(ctx, now, freq = 720) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.65 * this.masterVolume, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  }

  /**
   * 從 IndexedDB 讀取並解碼播放自訂音檔
   * @param {AudioContext} ctx
   * @param {string} soundId
   * @returns {Promise<boolean>}
   */
  async _playCustomSound(ctx, soundId) {
    if (!this._storage) return false;

    let audioBuffer = this._decodedCache.get(soundId);
    if (!audioBuffer) {
      const record = await this._storage.getCustomAudio(soundId);
      if (!record || !record.data) return false;

      const cloned = record.data.slice(0);
      audioBuffer = await ctx.decodeAudioData(cloned);
      this._decodedCache.set(soundId, audioBuffer);
    }

    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(this.masterVolume, ctx.currentTime);

    source.buffer = audioBuffer;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(0);
    return true;
  }
}
