/**
 * interval-ui.js
 * Guitar Trainer — 音程互動練習 UI 與控制模組
 * 支援：
 *  - 三種模式：看題手動（prompt）、節拍自動（auto）、聽音找音（ear）
 *  - 6 條弦獨立選擇、把位格數範圍（預設 0–4 第 1 把位）、自然音/12半音、上行/下行/雙向
 *  - 英文音程名稱（預設大調音階組）＋ 音名顯示獨立開關
 *  - 藍牙腳踏板 Layer 1 方案 A：
 *      A (Space): 未揭曉→揭曉；已揭曉→下一題（自動模式：開始/暫停）
 *      B (←):     重播聲音（未揭曉播題目音；已揭曉播標準雙音）
 *      C (→短按): 直接換下一題（跳題）
 *      D (↑短按): 循環切換三種模式（看題 → 節拍 → 聽音）
 */

import {
  INTERVAL_DEFS,
  INTERVAL_MODES,
  INTERVAL_PRESETS,
  STANDARD_STRINGS,
  createDefaultIntervalConfig,
  generateIntervalQuestion,
  midiToNoteName,
  sanitizeIntervalConfig
} from './interval-engine.js';
import { IntervalAudioEngine } from './interval-audio.js';
import { IntervalPitchDetector } from './interval-pitch.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const EXTENSION_KEY = 'intervalTrainer';
const FRET_MARKERS = new Set([3, 5, 7, 9, 12, 15]);
const DOUBLE_MARKERS = new Set([12]);

export class IntervalTrainerUI {
  constructor(mountEl, options = {}) {
    this.mountEl = mountEl;
    this.getAudioContext = options.getAudioContext || null;
    this.showToast = typeof options.showToast === 'function' ? options.showToast : () => {};
    this.onConfigSave = typeof options.onConfigSave === 'function' ? options.onConfigSave : () => {};

    this.audio = new IntervalAudioEngine({
      getAudioContext: this.getAudioContext
    });

    this.config = createDefaultIntervalConfig();
    this.question = null;
    this.errorReason = '';
    this.wrongCellKey = null;
    this.wrongTimer = null;
    this.settingsOpen = false;
    this.isActiveTab = false;

    // 模式 2（節拍自動循環）狀態
    this.autoRunning = false;
    this.autoTimer = null;
    this.autoBeatInBar = 0; // 0..3
    this.autoBarIndex = 0; // 0: 出題, 1..thinkBars: 留白唱彈, thinkBars+1: 揭曉
    this.autoPhase = 'idle'; // 'idle' | 'prompt' | 'think' | 'reveal'

    // 簡易練習計數
    this.stats = {
      completed: 0,
      earCorrect: 0,
      earTotal: 0
    };

    // 離線麥克風音高偵測（聽音找音免手對答案）
    this.earMicEnabled = false;
    this.pitchMatchState = { midi: null, sinceMs: 0, lockedQuestionId: null };
    this.pitchDetector = new IntervalPitchDetector({
      getAudioContext: this.getAudioContext,
      onPitch: (frame) => this.handlePitchFrame(frame),
      onStateChange: (running) => {
        this.earMicEnabled = running;
        this.updateMicUi();
      }
    });
    this.audio.attachPitchDetector(this.pitchDetector);

    this.buildShell();
    this.bindEvents();
  }

  loadConfig(rawConfig) {
    this.config = sanitizeIntervalConfig(rawConfig);
    this.ensureQuestion(false);
    this.render();
  }

  updateConfig(mutator, { regenerate = false, persist = true } = {}) {
    const draft = sanitizeIntervalConfig({
      ...this.config,
      strings: [...this.config.strings],
      selectedIntervals: [...this.config.selectedIntervals]
    });
    mutator(draft);
    this.config = sanitizeIntervalConfig(draft);

    if (persist) {
      this.onConfigSave(this.config);
    }

    if (this.config.mode !== 'auto' && this.autoRunning) {
      this.stopAutoLoop(false);
    }

    if (regenerate) {
      this.nextQuestion({ playAudio: false, fromUserGesture: true });
    } else {
      this.render();
    }
  }

  onEnter(appState) {
    this.isActiveTab = true;
    const saved = appState?.extensions?.[EXTENSION_KEY];
    if (saved) {
      this.config = sanitizeIntervalConfig(saved);
    }
    this.ensureQuestion(false);
    this.render();
  }

  onLeave() {
    this.isActiveTab = false;
    this.stopAutoLoop(false);
    this.stopEarMic();
    this.audio.stopAll();
    this.closeSettings();
  }

  onRender(appState) {
    if (!this.isActiveTab) return;
    const saved = appState?.extensions?.[EXTENSION_KEY];
    if (saved && JSON.stringify(saved) !== JSON.stringify(this.config)) {
      this.config = sanitizeIntervalConfig(saved);
    }
    this.ensureQuestion(false);
    this.render();
  }

  isAudioActive() {
    return this.autoRunning;
  }

  /**
   * 藍牙腳踏板方案 A（Layer 1 單層全控＋切換三模式）
   */
  handlePedal(switchKey, pedalLayer) {
    if (pedalLayer !== 1) return false;

    if (switchKey === 'D') {
      this.cycleMode(true);
      return true;
    }

    if (switchKey === 'B') {
      this.replayAudio(true);
      this.showToast('踏板 L1：重播音程示範音');
      return true;
    }

    if (switchKey === 'C') {
      if (this.config.mode === 'auto' && this.autoRunning) {
        this.restartAutoQuestion(true);
        this.showToast('踏板 L1：立即換下一題');
      } else {
        this.nextQuestion({ playAudio: true, fromUserGesture: true });
        this.showToast('踏板 L1：下一題');
      }
      return true;
    }

    if (switchKey === 'A') {
      if (this.config.mode === 'auto') {
        this.toggleAutoLoop(true);
        this.showToast(this.autoRunning ? `踏板 L1：開始節拍循環 (${this.config.autoBpm} BPM)` : '踏板 L1：暫停節拍循環');
        return true;
      }

      if (!this.question) {
        this.nextQuestion({ playAudio: true, fromUserGesture: true });
        return true;
      }

      if (!this.question.revealed) {
        this.revealAnswer(true);
        this.showToast(`踏板 L1：揭曉 ${this.formatIntervalTitle(this.question)}`);
      } else {
        this.nextQuestion({ playAudio: true, fromUserGesture: true });
        this.showToast('踏板 L1：下一題');
      }
      return true;
    }

    return false;
  }

  cycleMode(fromUserGesture = true) {
    const order = INTERVAL_MODES.map((m) => m.id);
    const curIdx = order.indexOf(this.config.mode);
    const nextMode = order[(curIdx + 1) % order.length];
    this.setMode(nextMode, fromUserGesture);
    const meta = INTERVAL_MODES.find((m) => m.id === nextMode);
    this.showToast(`踏板 L1：切換至「${meta?.label || nextMode}」模式`);
  }

  setMode(nextMode, fromUserGesture = true) {
    if (this.config.mode === nextMode) return;
    this.stopAutoLoop(false);
    if (nextMode !== 'ear') {
      this.stopEarMic();
    }
    this.audio.stopAll();
    this.updateConfig((c) => {
      c.mode = nextMode;
    }, { regenerate: false, persist: true });

    this.nextQuestion({
      playAudio: nextMode !== 'auto',
      fromUserGesture
    });
  }

  ensureQuestion(playAudio = false) {
    if (this.question && !this.errorReason) return;
    this.nextQuestion({ playAudio, fromUserGesture: false });
  }

  nextQuestion({ playAudio = true, fromUserGesture = true } = {}) {
    this.clearWrongCell();
    const res = generateIntervalQuestion(this.config, this.question);
    if (!res.ok) {
      this.question = null;
      this.errorReason = res.reason;
      this.render();
      return false;
    }

    this.question = res.question;
    this.errorReason = '';
    this.render();

    if (playAudio) {
      this.playPromptAudio(fromUserGesture);
    }
    return true;
  }

  playPromptAudio(fromUserGesture = true) {
    if (!this.question) return;
    if (this.config.mode === 'ear') {
      if (this.earMicEnabled) {
        this.pitchDetector.muteFor(1750);
      }
      this.audio.playInterval(
        this.question.rootPos.midi,
        this.question.targetMidi,
        'melodic',
        fromUserGesture
      );
    } else {
      this.audio.playRoot(this.question.rootPos.midi, fromUserGesture);
    }
  }

  replayAudio(fromUserGesture = true) {
    if (!this.question) return;
    if (this.question.revealed) {
      if (this.earMicEnabled) {
        this.pitchDetector.muteFor(2300);
      }
      this.audio.playInterval(
        this.question.rootPos.midi,
        this.question.targetMidi,
        this.config.revealPlayStyle,
        fromUserGesture
      );
    } else {
      this.playPromptAudio(fromUserGesture);
    }
  }

  revealAnswer(fromUserGesture = true, userAnswer = null) {
    if (!this.question) return;
    const wasRevealed = this.question.revealed;
    this.question.revealed = true;
    if (userAnswer) {
      this.question.userAnswer = userAnswer;
    }
    if (!wasRevealed) {
      this.stats.completed += 1;
    }
    this.render();
    this.audio.playInterval(
      this.question.rootPos.midi,
      this.question.targetMidi,
      this.config.revealPlayStyle,
      fromUserGesture
    );
  }

  /* ==================== 模式 2：節拍器自動循環 ==================== */
  toggleAutoLoop(fromUserGesture = true) {
    if (this.autoRunning) {
      this.stopAutoLoop(true);
    } else {
      this.startAutoLoop(fromUserGesture);
    }
  }

  startAutoLoop(fromUserGesture = true) {
    if (this.autoRunning) return;
    this.audio.getContext(fromUserGesture);
    this.autoRunning = true;
    this.autoBarIndex = 0;
    this.autoBeatInBar = 0;
    this.autoPhase = 'prompt';

    if (!this.nextQuestion({ playAudio: false, fromUserGesture })) {
      this.autoRunning = false;
      return;
    }

    this.runAutoBeatTick(fromUserGesture);
    this.scheduleNextAutoTick();
  }

  restartAutoQuestion(fromUserGesture = true) {
    if (!this.autoRunning) return;
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }
    this.autoBarIndex = 0;
    this.autoBeatInBar = 0;
    this.autoPhase = 'prompt';
    this.nextQuestion({ playAudio: false, fromUserGesture });
    this.runAutoBeatTick(fromUserGesture);
    this.scheduleNextAutoTick();
  }

  stopAutoLoop(shouldRender = true) {
    this.autoRunning = false;
    this.autoPhase = 'idle';
    this.autoBeatInBar = 0;
    this.autoBarIndex = 0;
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }
    if (shouldRender) {
      this.render();
    }
  }

  scheduleNextAutoTick() {
    if (!this.autoRunning) return;
    const beatMs = Math.round((60 / this.config.autoBpm) * 1000);
    this.autoTimer = setTimeout(() => {
      if (!this.autoRunning) return;
      this.autoBeatInBar += 1;
      const totalBars = 1 + this.config.autoThinkBars + 1; // 出題 1 + 留白 N + 揭曉 1
      if (this.autoBeatInBar >= 4) {
        this.autoBeatInBar = 0;
        this.autoBarIndex += 1;
        if (this.autoBarIndex >= totalBars) {
          this.autoBarIndex = 0;
          this.nextQuestion({ playAudio: false, fromUserGesture: false });
        }
      }
      this.runAutoBeatTick(false);
      this.scheduleNextAutoTick();
    }, beatMs);
  }

  runAutoBeatTick(fromUserGesture = false) {
    if (!this.question) return;
    const isAccent = this.autoBeatInBar === 0;
    const revealBarIdx = 1 + this.config.autoThinkBars;
    const beatSec = 60 / this.config.autoBpm;

    if (this.autoBarIndex === 0) {
      this.autoPhase = 'prompt';
      if (isAccent) {
        const promptDur = Math.max(1.2, beatSec * 2.5);
        this.audio.playRoot(this.question.rootPos.midi, fromUserGesture, promptDur);
      }
    } else if (this.autoBarIndex < revealBarIdx) {
      this.autoPhase = 'think';
    } else {
      this.autoPhase = 'reveal';
      if (this.autoBeatInBar === 0) {
        if (!this.question.revealed) {
          this.question.revealed = true;
          this.stats.completed += 1;
        }
        this.audio.stopAll();
        this.audio.playSingleNote(
          this.question.rootPos.midi,
          Math.max(0.45, beatSec * 0.92),
          0.28,
          fromUserGesture
        );
      } else if (this.autoBeatInBar === 1) {
        this.audio.playSingleNote(
          this.question.targetMidi,
          Math.max(0.45, beatSec * 0.92),
          0.28,
          fromUserGesture
        );
      } else if (this.autoBeatInBar === 2) {
        this.audio.playHarmonic(
          this.question.rootPos.midi,
          this.question.targetMidi,
          Math.max(1.05, beatSec * 1.85),
          fromUserGesture
        );
      }
    }

    this.audio.playBeatClick(isAccent, fromUserGesture);
    this.render();
  }

  /* ==================== 離線麥克風音高對答案（聽音找音） ==================== */
  async toggleEarMic() {
    if (this.earMicEnabled) {
      this.stopEarMic();
      this.showToast('已關閉麥克風音高對答案');
      return;
    }

    const res = await this.pitchDetector.start();
    if (!res.ok) {
      this.showToast(res.reason || '無法啟動麥克風');
      return;
    }
    this.pitchMatchState = { midi: null, sinceMs: 0, lockedQuestionId: null };
    this.pitchDetector.muteFor(350);
    this.showToast('🎤 已開啟麥克風：直接彈奏或哼唱目標音即可自動對答案');
  }

  stopEarMic() {
    this.pitchMatchState = { midi: null, sinceMs: 0, lockedQuestionId: null };
    if (this.pitchDetector && this.pitchDetector.isRunning()) {
      this.pitchDetector.stop();
    } else {
      this.earMicEnabled = false;
      this.updateMicUi();
    }
  }

  updateMicUi(frame = null) {
    if (!this.els?.btnMicEar || !this.els?.micStatus) return;
    this.els.btnMicEar.classList.toggle('is-active', this.earMicEnabled);
    this.els.btnMicEar.setAttribute('aria-pressed', String(this.earMicEnabled));
    this.els.btnMicEar.textContent = this.earMicEnabled ? '🎤 聽音中 (點此關)' : '🎤 彈音對答案';

    this.els.micStatus.hidden = !this.earMicEnabled;
    if (!this.earMicEnabled) {
      this.els.micStatus.classList.remove('is-hit');
      return;
    }

    if (frame?.muted) {
      this.els.micStatus.textContent = '🔊 播音中…';
      this.els.micStatus.classList.remove('is-hit');
      return;
    }

    if (frame?.midi !== null && frame?.midi !== undefined) {
      const sign = frame.cents >= 0 ? '+' : '';
      const isHit = this.question && !this.question.revealed && frame.midi === this.question.targetMidi && Math.abs(frame.cents) <= 40;
      this.els.micStatus.textContent = `🎤 ${frame.noteName} (${sign}${frame.cents}c)`;
      this.els.micStatus.classList.toggle('is-hit', Boolean(isHit));
    } else {
      this.els.micStatus.textContent = '🎤 等待彈奏…';
      this.els.micStatus.classList.remove('is-hit');
    }
  }

  handlePitchFrame(frame) {
    if (!this.earMicEnabled) return;
    this.updateMicUi(frame);

    if (
      this.config.mode !== 'ear' ||
      !this.question ||
      this.question.revealed ||
      frame.muted ||
      frame.midi === null
    ) {
      this.pitchMatchState.midi = null;
      this.pitchMatchState.sinceMs = 0;
      return;
    }

    const now = performance.now();
    const isTargetMatch =
      frame.midi === this.question.targetMidi && Math.abs(frame.cents) <= 40;

    if (!isTargetMatch) {
      this.pitchMatchState.midi = null;
      this.pitchMatchState.sinceMs = 0;
      return;
    }

    if (this.pitchMatchState.midi !== frame.midi) {
      this.pitchMatchState.midi = frame.midi;
      this.pitchMatchState.sinceMs = now;
      return;
    }

    // 連續穩定命中 220ms 自動判定答對
    if (now - this.pitchMatchState.sinceMs >= 220) {
      this.pitchMatchState.midi = null;
      this.pitchMatchState.sinceMs = 0;
      this.stats.earTotal += 1;
      this.stats.earCorrect += 1;
      this.pitchDetector.muteFor(2200);
      this.revealAnswer(false, { correct: true, byMic: true });
      this.showToast(`🎤 音準命中！${this.formatIntervalTitle(this.question)}`);
    }
  }

  /* ==================== 模式 3：聽音互動答題 ==================== */
  handleEarGuessByInterval(intervalId) {
    if (!this.question || this.question.revealed || this.config.mode !== 'ear') return;
    const isCorrect = this.question.interval.id === intervalId;
    this.stats.earTotal += 1;
    if (isCorrect) {
      this.stats.earCorrect += 1;
      this.revealAnswer(true, { correct: true, intervalId });
      this.showToast(`答對了！${this.formatIntervalTitle(this.question)}`);
    } else {
      this.question.userAnswer = { correct: false, intervalId };
      this.render();
      this.audio.playInterval(this.question.rootPos.midi, this.question.targetMidi, 'melodic', true);
      this.showToast(`再聽一次！不是 ${intervalId}`);
    }
  }

  handleFretboardCellClick(stringNumber, fret) {
    const strObj = STANDARD_STRINGS.find((s) => s.stringNumber === stringNumber);
    if (!strObj) return;
    const clickedMidi = strObj.openMidi + fret;

    // 模式 3 未揭曉時：點擊指板格子作答
    if (this.config.mode === 'ear' && this.question && !this.question.revealed) {
      const isCorrect = clickedMidi === this.question.targetMidi;
      this.stats.earTotal += 1;
      if (isCorrect) {
        this.stats.earCorrect += 1;
        this.revealAnswer(true, { correct: true, pos: { stringNumber, fret } });
        this.showToast(`答對了！${this.formatIntervalTitle(this.question)}`);
      } else {
        this.audio.scheduleGuitarTone(clickedMidi, 0.01, 0.7, 0.24, true);
        this.setWrongCell(`${stringNumber}-${fret}`);
        this.showToast(`這個音是 ${midiToNoteName(clickedMidi, false)}，再試試看`);
      }
      return;
    }

    // 其他狀態下：點擊指板任意格子試聽該音高
    this.audio.scheduleGuitarTone(clickedMidi, 0.01, 0.9, 0.25, true);
  }

  setWrongCell(cellKey) {
    this.clearWrongCell();
    this.wrongCellKey = cellKey;
    this.renderFretboard();
    this.wrongTimer = setTimeout(() => {
      this.wrongCellKey = null;
      this.renderFretboard();
    }, 650);
  }

  clearWrongCell() {
    if (this.wrongTimer) {
      clearTimeout(this.wrongTimer);
      this.wrongTimer = null;
    }
    this.wrongCellKey = null;
  }

  /* ==================== 輔助文案 ==================== */
  formatDirectionArrow(dir) {
    return dir === 'down' ? '↓' : '↑';
  }

  formatIntervalTitle(q) {
    if (!q) return '';
    return `${this.formatDirectionArrow(q.direction)} ${q.interval.shortName} (${q.interval.fullName})`;
  }

  formatRangeSummary() {
    const strCount = this.config.strings.length;
    const strText = strCount === 6 ? '全 6 弦' : `${strCount} 弦`;
    const fretText = `${this.config.minFret}–${this.config.maxFret} 格`;
    const scaleText = this.config.naturalOnly ? '自然音' : '12 半音';
    return `${strText} · ${fretText} · ${scaleText} · ${this.config.selectedIntervals.length} 音程`;
  }

  /* ==================== 建立 DOM 骨架（V3.0 A+ 窄側欄 ↔ B 滿寬雙態） ==================== */
  buildShell() {
    this.mountEl.innerHTML = `
      <div id="iv-workspace" class="gt-workspace iv-workspace">
        <!-- 左側主舞台 -->
        <div class="gt-stage iv-stage-main">
          <!-- 頂部模式與範圍列 -->
          <div class="iv-toolbar">
            <div class="iv-mode-seg" role="radiogroup" aria-label="音程練習模式">
              ${INTERVAL_MODES.map(
                (m) => `
                <button type="button" class="iv-mode-btn" data-iv-mode="${m.id}" role="radio" aria-checked="false">
                  <span class="iv-mode-full">${m.label}</span>
                  <span class="iv-mode-short">${m.shortLabel}</span>
                </button>`
              ).join('')}
            </div>

            <div class="iv-toolbar-right">
              <button type="button" id="iv-btn-note-names" class="btn iv-chip-toggle" aria-pressed="true" title="顯示或隱藏音名提示">
                <span id="iv-note-names-label">音名 開</span>
              </button>

              <button type="button" id="iv-btn-settings" class="btn iv-settings-trigger" aria-expanded="false" title="開啟音程出題範圍與題庫設定">
                <span id="iv-range-summary">全 6 弦 · 0–4 格</span>
                <svg class="gt-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:14px;height:14px;">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>

              <button type="button" id="iv-btn-sidebar-toggle" class="btn gt-sidebar-toggle-btn" aria-expanded="true" aria-controls="iv-sidebar" title="收合或展開右側控制欄">
                <span id="iv-sidebar-toggle-label">收合側欄</span>
                <span id="iv-sidebar-toggle-arrow" aria-hidden="true">›</span>
              </button>
            </div>
          </div>

          <!-- 題目焦點橫幅（極簡去外框，呼應 Preview A+） -->
          <section class="iv-prompt-banner" aria-live="polite">
            <div class="iv-prompt-banner-left">
              <div class="iv-prompt-equation">
                <span id="iv-hero-root" class="iv-hero-root">C</span>
                <span id="iv-prompt-arrow" class="iv-prompt-arrow">↗</span>
                <strong id="iv-prompt-code" class="iv-prompt-code">M3</strong>
              </div>

              <div class="iv-prompt-copy">
                <div class="iv-prompt-title-row">
                  <span id="iv-prompt-full" class="iv-prompt-full">Major 3rd</span>
                  <div id="iv-note-row" class="iv-note-row">
                    <span id="iv-note-text" class="iv-note-text">Root: C</span>
                  </div>
                </div>
                <span id="iv-phase-badge" class="iv-phase-badge">先唱出音程，再於吉他彈奏</span>
              </div>
            </div>

            <div class="iv-prompt-banner-right">
              <div id="iv-beat-dots" class="iv-beat-dots" hidden>
                <span class="iv-beat-dot" data-beat="0"></span>
                <span class="iv-beat-dot" data-beat="1"></span>
                <span class="iv-beat-dot" data-beat="2"></span>
                <span class="iv-beat-dot" data-beat="3"></span>
              </div>

              <div id="iv-auto-bpm-box" class="iv-auto-bpm-box" hidden>
                <button type="button" id="iv-bpm-dec" class="btn iv-mini-btn" aria-label="降低 BPM">−</button>
                <span id="iv-bpm-value" class="iv-bpm-value">72 BPM</span>
                <button type="button" id="iv-bpm-inc" class="btn iv-mini-btn" aria-label="提高 BPM">+</button>
              </div>

              <span id="iv-meta-pill" class="iv-meta-pill">上行 · 自然音</span>
            </div>
          </section>

          <div id="iv-error-banner" class="iv-error-banner" hidden></div>

          <!-- 互動式 6 弦指板主舞台 -->
          <section class="iv-fretboard-card" aria-label="互動式 6 弦指板">
            <div class="iv-fretboard-head">
              <span id="iv-fb-caption" class="iv-fb-caption">點擊指板任意格可試聽音高；高亮區為目前練習把位</span>
              <div class="iv-fb-head-right">
                <div class="iv-legend">
                  <span class="iv-legend-item"><i class="iv-dot-sample is-root"></i>根音</span>
                  <span class="iv-legend-item"><i class="iv-dot-sample is-target"></i>目標音</span>
                </div>
              </div>
            </div>
            <div id="iv-fretboard-scroll" class="iv-fretboard-scroll">
              <div id="iv-fretboard-svg-host" class="iv-fretboard-svg-host"></div>
            </div>
          </section>

          <!-- 模式 3 專屬：聽音作答音程鍵盤 -->
          <section id="iv-ear-pad" class="iv-ear-pad" aria-label="聽音作答音程鍵盤" hidden>
            <div class="iv-ear-pad-head">
              <span class="iv-ear-pad-title">聽音辨認：直接彈奏／點指板，或點下方音程作答</span>
              <div class="iv-ear-head-actions">
                <span id="iv-mic-status" class="iv-mic-status" hidden>等待彈奏…</span>
                <button type="button" id="iv-btn-mic-ear" class="btn iv-mic-btn" aria-pressed="false" title="開啟麥克風：用吉他彈出或哼唱目標音自動對答案（離線可用）">
                  彈音對答案
                </button>
                <span id="iv-ear-score" class="iv-ear-score"></span>
              </div>
            </div>
            <div id="iv-ear-buttons" class="iv-ear-buttons"></div>
          </section>

          <!-- 收合側欄專屬：底部踏板快控列（參考 B 滿寬布局，採用 A+ 配色） -->
          <div class="iv-collapsed-only iv-quick-bar" aria-label="音程收合態快速控制列">
            <div class="iv-quick-bar-left">
              <button type="button" id="iv-btn-primary-quick" class="btn iv-pad-btn iv-pad-primary iv-quick-primary">
                <span class="iv-pad-main">
                  <span id="iv-primary-label-quick">揭曉答案</span>
                </span>
                <kbd class="iv-pad-key">A</kbd>
              </button>
            </div>
            <div class="iv-quick-bar-right">
              <button type="button" id="iv-btn-replay-quick" class="btn iv-pad-btn iv-pad-secondary iv-quick-pad">
                <span class="iv-pad-main"><span>重播</span></span>
                <kbd class="iv-pad-key">B</kbd>
              </button>
              <button type="button" id="iv-btn-skip-quick" class="btn iv-pad-btn iv-pad-secondary iv-quick-pad">
                <span class="iv-pad-main"><span>換題</span></span>
                <kbd class="iv-pad-key">C</kbd>
              </button>
              <button type="button" id="iv-btn-cycle-mode-quick" class="btn iv-pad-btn iv-pad-secondary iv-quick-pad">
                <span class="iv-pad-main"><span>切換模式</span></span>
                <kbd class="iv-pad-key">D</kbd>
              </button>
            </div>
          </div>
        </div>

        <!-- 右側 A+ 窄側欄（踏板操作 L1 ＋ 出題設定） -->
        <aside id="iv-sidebar" class="gt-sidebar iv-sidebar" aria-label="音程踏板與出題控制側欄">
          <div class="gt-sidebar-section">
            <div class="gt-sidebar-heading">
              <span>踏板操作 · L1</span>
            </div>
            <div class="iv-pedal-stack" aria-label="音程操作與踏板對應鍵">
              <button type="button" id="iv-btn-primary" class="btn iv-pad-btn iv-pad-primary">
                <span class="iv-pad-main">
                  <span id="iv-primary-icon" class="sr-only" aria-hidden="true">👁</span>
                  <span id="iv-primary-label">揭曉答案</span>
                </span>
                <kbd class="iv-pad-key">A</kbd>
              </button>

              <button type="button" id="iv-btn-replay" class="btn iv-pad-btn iv-pad-secondary">
                <span class="iv-pad-main">
                  <span>重播</span>
                </span>
                <kbd class="iv-pad-key">B</kbd>
              </button>

              <button type="button" id="iv-btn-skip" class="btn iv-pad-btn iv-pad-secondary">
                <span class="iv-pad-main">
                  <span>換題</span>
                </span>
                <kbd class="iv-pad-key">C</kbd>
              </button>

              <button type="button" id="iv-btn-cycle-mode" class="btn iv-pad-btn iv-pad-secondary">
                <span class="iv-pad-main">
                  <span>切換模式</span>
                </span>
                <kbd class="iv-pad-key">D</kbd>
              </button>
            </div>
          </div>

          <div class="gt-sidebar-section">
            <div class="gt-sidebar-heading">
              <span>出題設定</span>
            </div>
            <div class="iv-side-settings-stack">
              <button type="button" id="iv-side-dir" class="btn iv-side-setting-btn" title="點擊循環切換上行／下行／雙向">
                <span id="iv-side-dir-label">方向 上行</span>
                <span aria-hidden="true">▾</span>
              </button>

              <button type="button" id="iv-side-scale" class="btn iv-side-setting-btn" title="開啟題庫與音階篩選設定">
                <span id="iv-side-scale-label">自然音 · 7 種</span>
                <span aria-hidden="true">▾</span>
              </button>

              <button type="button" id="iv-side-playstyle" class="btn iv-side-setting-btn" title="點擊循環切換揭曉播音方式">
                <span id="iv-side-playstyle-label">播音 先旋律</span>
                <span aria-hidden="true">▾</span>
              </button>

              <button type="button" id="iv-side-open-settings" class="btn iv-side-setting-btn" title="開啟完整弦組、把位與音程題庫設定">
                <span>完整設定 ›</span>
              </button>
            </div>
          </div>
        </aside>

        <!-- 設定彈窗 -->
        <div id="iv-settings-backdrop" class="iv-modal-backdrop" hidden>
          <div class="iv-modal-sheet" role="dialog" aria-modal="true" aria-label="音程練習範圍與題庫設定">
            <div class="iv-modal-head">
              <div>
                <h2 class="iv-modal-title">音程練習設定</h2>
                <span class="iv-modal-sub">自訂 6 弦範圍、把位格數、題庫與播音方式（自動儲存並同步）</span>
              </div>
              <button type="button" id="iv-btn-close-settings" class="btn iv-close-btn" aria-label="關閉設定">✕</button>
            </div>

            <div class="iv-modal-body">
              <div class="iv-setting-block">
                <div class="iv-setting-head">
                  <span class="iv-setting-label">啟用弦組（6 條弦自由勾選）</span>
                  <div class="iv-quick-chips">
                    <button type="button" class="iv-qchip" data-str-preset="all">全 6 弦</button>
                    <button type="button" class="iv-qchip" data-str-preset="low">低音 6–4 弦</button>
                    <button type="button" class="iv-qchip" data-str-preset="high">高音 3–1 弦</button>
                  </div>
                </div>
                <div id="iv-string-toggles" class="iv-string-toggles"></div>
              </div>

              <div class="iv-setting-block">
                <div class="iv-setting-head">
                  <span class="iv-setting-label">把位／格數範圍</span>
                  <div class="iv-quick-chips">
                    <button type="button" class="iv-qchip" data-fret-preset="0-4">0–4 格 (第 1 把位)</button>
                    <button type="button" class="iv-qchip" data-fret-preset="5-9">5–9 格</button>
                    <button type="button" class="iv-qchip" data-fret-preset="0-12">0–12 格</button>
                  </div>
                </div>
                <div class="iv-fret-range-row">
                  <label class="iv-fret-select-wrap">
                    <span>起始格</span>
                    <select id="iv-select-min-fret" class="iv-select"></select>
                  </label>
                  <span class="iv-fret-dash">～</span>
                  <label class="iv-fret-select-wrap">
                    <span>結束格</span>
                    <select id="iv-select-max-fret" class="iv-select"></select>
                  </label>
                </div>
              </div>

              <div class="iv-setting-grid-2">
                <div class="iv-setting-block">
                  <span class="iv-setting-label">音階濾鏡</span>
                  <div class="iv-seg-inline">
                    <button type="button" class="iv-seg-btn" data-natural="true">僅自然音 (C 大調)</button>
                    <button type="button" class="iv-seg-btn" data-natural="false">全 12 半音</button>
                  </div>
                </div>

                <div class="iv-setting-block">
                  <span class="iv-setting-label">音程方向</span>
                  <div class="iv-seg-inline">
                    <button type="button" class="iv-seg-btn" data-dir="up">↑ 上行</button>
                    <button type="button" class="iv-seg-btn" data-dir="down">↓ 下行</button>
                    <button type="button" class="iv-seg-btn" data-dir="both">⇅ 雙向</button>
                  </div>
                </div>
              </div>

              <div class="iv-setting-block">
                <div class="iv-setting-head">
                  <span class="iv-setting-label">音程題庫（英文名稱）</span>
                  <div class="iv-quick-chips">
                    <button type="button" class="iv-qchip" data-iv-preset="major">大調音階組</button>
                    <button type="button" class="iv-qchip" data-iv-preset="starter">骨幹入門組</button>
                    <button type="button" class="iv-qchip" data-iv-preset="all">全 12 音程</button>
                  </div>
                </div>
                <div id="iv-interval-grid" class="iv-interval-grid"></div>
              </div>

              <div class="iv-setting-grid-2">
                <div class="iv-setting-block">
                  <span class="iv-setting-label">揭曉播音方式</span>
                  <div class="iv-seg-inline">
                    <button type="button" class="iv-seg-btn" data-play-style="melodic">旋律</button>
                    <button type="button" class="iv-seg-btn" data-play-style="harmonic">和聲</button>
                    <button type="button" class="iv-seg-btn" data-play-style="melodic-harmonic">先旋律後和聲</button>
                  </div>
                </div>

                <div class="iv-setting-block">
                  <span class="iv-setting-label">節拍自動留白小節數</span>
                  <div class="iv-seg-inline">
                    <button type="button" class="iv-seg-btn" data-think-bars="1">1 小節 (4 拍)</button>
                    <button type="button" class="iv-seg-btn" data-think-bars="2">2 小節 (8 拍)</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="iv-modal-foot">
              <button type="button" id="iv-btn-settings-done" class="btn iv-btn-primary">完成並套用</button>
            </div>
          </div>
        </div>
      </div>
    `;

    // 快取常用 DOM 參照
    this.els = {
      workspace: this.mountEl.querySelector('#iv-workspace'),
      btnSidebarToggle: this.mountEl.querySelector('#iv-btn-sidebar-toggle'),
      sidebarToggleLabel: this.mountEl.querySelector('#iv-sidebar-toggle-label'),
      sidebarToggleArrow: this.mountEl.querySelector('#iv-sidebar-toggle-arrow'),
      modeBtns: Array.from(this.mountEl.querySelectorAll('[data-iv-mode]')),
      btnNoteNames: this.mountEl.querySelector('#iv-btn-note-names'),
      noteNamesLabel: this.mountEl.querySelector('#iv-note-names-label'),
      btnSettings: this.mountEl.querySelector('#iv-btn-settings'),
      rangeSummary: this.mountEl.querySelector('#iv-range-summary'),
      phaseBadge: this.mountEl.querySelector('#iv-phase-badge'),
      beatDotsWrap: this.mountEl.querySelector('#iv-beat-dots'),
      beatDots: Array.from(this.mountEl.querySelectorAll('.iv-beat-dot')),
      metaPill: this.mountEl.querySelector('#iv-meta-pill'),
      heroRoot: this.mountEl.querySelector('#iv-hero-root'),
      promptArrow: this.mountEl.querySelector('#iv-prompt-arrow'),
      promptCode: this.mountEl.querySelector('#iv-prompt-code'),
      promptFull: this.mountEl.querySelector('#iv-prompt-full'),
      noteRow: this.mountEl.querySelector('#iv-note-row'),
      noteText: this.mountEl.querySelector('#iv-note-text'),
      errorBanner: this.mountEl.querySelector('#iv-error-banner'),
      autoBpmBox: this.mountEl.querySelector('#iv-auto-bpm-box'),
      bpmDec: this.mountEl.querySelector('#iv-bpm-dec'),
      bpmInc: this.mountEl.querySelector('#iv-bpm-inc'),
      bpmValue: this.mountEl.querySelector('#iv-bpm-value'),
      btnReplay: this.mountEl.querySelector('#iv-btn-replay'),
      btnPrimary: this.mountEl.querySelector('#iv-btn-primary'),
      primaryIcon: this.mountEl.querySelector('#iv-primary-icon'),
      primaryLabel: this.mountEl.querySelector('#iv-primary-label'),
      btnSkip: this.mountEl.querySelector('#iv-btn-skip'),
      btnCycleMode: this.mountEl.querySelector('#iv-btn-cycle-mode'),
      btnPrimaryQuick: this.mountEl.querySelector('#iv-btn-primary-quick'),
      primaryLabelQuick: this.mountEl.querySelector('#iv-primary-label-quick'),
      btnReplayQuick: this.mountEl.querySelector('#iv-btn-replay-quick'),
      btnSkipQuick: this.mountEl.querySelector('#iv-btn-skip-quick'),
      btnCycleModeQuick: this.mountEl.querySelector('#iv-btn-cycle-mode-quick'),
      btnSideDir: this.mountEl.querySelector('#iv-side-dir'),
      sideDirLabel: this.mountEl.querySelector('#iv-side-dir-label'),
      btnSideScale: this.mountEl.querySelector('#iv-side-scale'),
      sideScaleLabel: this.mountEl.querySelector('#iv-side-scale-label'),
      btnSidePlayStyle: this.mountEl.querySelector('#iv-side-playstyle'),
      sidePlayStyleLabel: this.mountEl.querySelector('#iv-side-playstyle-label'),
      btnSideOpenSettings: this.mountEl.querySelector('#iv-side-open-settings'),
      fbCaption: this.mountEl.querySelector('#iv-fb-caption'),
      fbHost: this.mountEl.querySelector('#iv-fretboard-svg-host'),
      earPad: this.mountEl.querySelector('#iv-ear-pad'),
      btnMicEar: this.mountEl.querySelector('#iv-btn-mic-ear'),
      micStatus: this.mountEl.querySelector('#iv-mic-status'),
      earScore: this.mountEl.querySelector('#iv-ear-score'),
      earButtons: this.mountEl.querySelector('#iv-ear-buttons'),
      backdrop: this.mountEl.querySelector('#iv-settings-backdrop'),
      btnCloseSettings: this.mountEl.querySelector('#iv-btn-close-settings'),
      btnSettingsDone: this.mountEl.querySelector('#iv-btn-settings-done'),
      stringToggles: this.mountEl.querySelector('#iv-string-toggles'),
      selectMinFret: this.mountEl.querySelector('#iv-select-min-fret'),
      selectMaxFret: this.mountEl.querySelector('#iv-select-max-fret'),
      intervalGrid: this.mountEl.querySelector('#iv-interval-grid')
    };

    // 初始化格數下拉選單
    let minOpts = '';
    let maxOpts = '';
    for (let f = 0; f <= 14; f += 1) {
      minOpts += `<option value="${f}">${f} 格</option>`;
    }
    for (let f = 1; f <= 15; f += 1) {
      maxOpts += `<option value="${f}">${f} 格</option>`;
    }
    this.els.selectMinFret.innerHTML = minOpts;
    this.els.selectMaxFret.innerHTML = maxOpts;

    // 初始化 6 條弦開關（由粗弦 6E 到細弦 1E，符合吉他手習慣）
    const stringsLowToHigh = [...STANDARD_STRINGS].reverse();
    this.els.stringToggles.innerHTML = stringsLowToHigh
      .map(
        (s) => `
        <button type="button" class="iv-str-btn" data-str-num="${s.stringNumber}" aria-pressed="true">
          ${s.label}
        </button>`
      )
      .join('');

    // 初始化 12 音程勾選按鈕
    this.els.intervalGrid.innerHTML = INTERVAL_DEFS.map(
      (d) => `
      <button type="button" class="iv-iv-btn" data-iv-id="${d.id}" aria-pressed="false">
        <strong>${d.shortName}</strong>
        <span>${d.fullName}</span>
      </button>`
    ).join('');
  }

  bindEvents() {
    this.els.modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setMode(btn.dataset.ivMode, true);
      });
    });

    this.els.btnNoteNames.addEventListener('click', () => {
      this.updateConfig((c) => {
        c.showNoteNames = !c.showNoteNames;
      }, { regenerate: false, persist: true });
    });

    this.els.btnSettings.addEventListener('click', () => {
      this.openSettings();
    });

    this.els.btnCloseSettings.addEventListener('click', () => this.closeSettings());
    this.els.btnSettingsDone.addEventListener('click', () => this.closeSettings());
    this.els.backdrop.addEventListener('click', (e) => {
      if (e.target === this.els.backdrop) this.closeSettings();
    });

    this.els.btnReplay.addEventListener('click', () => {
      this.replayAudio(true);
    });
    this.els.btnReplayQuick?.addEventListener('click', () => {
      this.replayAudio(true);
    });

    this.els.btnPrimary.addEventListener('click', () => {
      this.handlePedal('A', 1);
    });
    this.els.btnPrimaryQuick?.addEventListener('click', () => {
      this.handlePedal('A', 1);
    });

    this.els.btnSkip.addEventListener('click', () => {
      this.handlePedal('C', 1);
    });
    this.els.btnSkipQuick?.addEventListener('click', () => {
      this.handlePedal('C', 1);
    });

    this.els.btnCycleMode.addEventListener('click', () => {
      this.handlePedal('D', 1);
    });
    this.els.btnCycleModeQuick?.addEventListener('click', () => {
      this.handlePedal('D', 1);
    });

    // 右側出題設定快速切換與側欄收合記憶
    this.els.btnSideDir?.addEventListener('click', () => {
      const order = ['up', 'down', 'both'];
      const next = order[(order.indexOf(this.config.direction) + 1) % order.length];
      this.updateConfig((c) => {
        c.direction = next;
      }, { regenerate: true, persist: true });
    });

    this.els.btnSideScale?.addEventListener('click', () => this.openSettings());
    this.els.btnSideOpenSettings?.addEventListener('click', () => this.openSettings());

    this.els.btnSidePlayStyle?.addEventListener('click', () => {
      const order = ['melodic', 'harmonic', 'melodic-harmonic'];
      const next = order[(order.indexOf(this.config.revealPlayStyle) + 1) % order.length];
      this.updateConfig((c) => {
        c.revealPlayStyle = next;
      }, { regenerate: false, persist: true });
    });

    this.els.btnSidebarToggle?.addEventListener('click', () => {
      const nextCollapsed = !this.els.workspace?.classList.contains('is-sidebar-collapsed');
      this.applySidebarState(nextCollapsed, { persist: true });
    });

    const savedCollapsed = window.TriadTrainer?.SidebarStateStore?.isCollapsed?.('intervals') || false;
    this.applySidebarState(savedCollapsed, { persist: false });

    this.els.bpmDec.addEventListener('click', () => {
      this.updateConfig((c) => {
        c.autoBpm = Math.max(40, c.autoBpm - 4);
      }, { regenerate: false, persist: true });
    });

    this.els.bpmInc.addEventListener('click', () => {
      this.updateConfig((c) => {
        c.autoBpm = Math.min(160, c.autoBpm + 4);
      }, { regenerate: false, persist: true });
    });

    // 設定彈窗內事件委派
    this.els.stringToggles.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-str-num]');
      if (!btn) return;
      const num = Number(btn.dataset.strNum);
      this.updateConfig((c) => {
        const has = c.strings.includes(num);
        if (has && c.strings.length <= 1) {
          this.showToast('至少需保留 1 條弦');
          return;
        }
        c.strings = has ? c.strings.filter((n) => n !== num) : [...c.strings, num];
      }, { regenerate: true, persist: true });
    });

    this.mountEl.querySelectorAll('[data-str-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.strPreset;
        this.updateConfig((c) => {
          if (preset === 'low') c.strings = [4, 5, 6];
          else if (preset === 'high') c.strings = [1, 2, 3];
          else c.strings = [1, 2, 3, 4, 5, 6];
        }, { regenerate: true, persist: true });
      });
    });

    this.mountEl.querySelectorAll('[data-fret-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [minF, maxF] = btn.dataset.fretPreset.split('-').map(Number);
        this.updateConfig((c) => {
          c.minFret = minF;
          c.maxFret = maxF;
        }, { regenerate: true, persist: true });
      });
    });

    this.els.selectMinFret.addEventListener('change', () => {
      const nextMin = Number(this.els.selectMinFret.value);
      this.updateConfig((c) => {
        c.minFret = nextMin;
        if (c.maxFret <= nextMin) c.maxFret = Math.min(15, nextMin + 1);
      }, { regenerate: true, persist: true });
    });

    this.els.selectMaxFret.addEventListener('change', () => {
      const nextMax = Number(this.els.selectMaxFret.value);
      this.updateConfig((c) => {
        c.maxFret = nextMax;
        if (c.minFret >= nextMax) c.minFret = Math.max(0, nextMax - 1);
      }, { regenerate: true, persist: true });
    });

    this.mountEl.querySelectorAll('[data-natural]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isNat = btn.dataset.natural === 'true';
        this.updateConfig((c) => {
          c.naturalOnly = isNat;
        }, { regenerate: true, persist: true });
      });
    });

    this.mountEl.querySelectorAll('[data-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.updateConfig((c) => {
          c.direction = btn.dataset.dir;
        }, { regenerate: true, persist: true });
      });
    });

    this.mountEl.querySelectorAll('[data-iv-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = INTERVAL_PRESETS[btn.dataset.ivPreset];
        if (!preset) return;
        this.updateConfig((c) => {
          c.selectedIntervals = [...preset.ids];
        }, { regenerate: true, persist: true });
      });
    });

    this.els.intervalGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-iv-id]');
      if (!btn) return;
      const id = btn.dataset.ivId;
      this.updateConfig((c) => {
        const has = c.selectedIntervals.includes(id);
        if (has && c.selectedIntervals.length <= 1) {
          this.showToast('至少需勾選 1 個音程');
          return;
        }
        c.selectedIntervals = has
          ? c.selectedIntervals.filter((x) => x !== id)
          : [...c.selectedIntervals, id];
      }, { regenerate: true, persist: true });
    });

    this.mountEl.querySelectorAll('[data-play-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.updateConfig((c) => {
          c.revealPlayStyle = btn.dataset.playStyle;
        }, { regenerate: false, persist: true });
      });
    });

    this.mountEl.querySelectorAll('[data-think-bars]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.updateConfig((c) => {
          c.autoThinkBars = Number(btn.dataset.thinkBars);
        }, { regenerate: false, persist: true });
      });
    });

    this.els.btnMicEar.addEventListener('click', () => {
      this.toggleEarMic();
    });

    this.els.earButtons.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ear-iv]');
      if (!btn) return;
      this.handleEarGuessByInterval(btn.dataset.earIv);
    });
  }

  applySidebarState(collapsed, { persist = true } = {}) {
    const isCollapsed = Boolean(collapsed);
    if (this.els.workspace) {
      this.els.workspace.classList.toggle('is-sidebar-collapsed', isCollapsed);
    }
    if (this.els.btnSidebarToggle) {
      this.els.btnSidebarToggle.setAttribute('aria-expanded', String(!isCollapsed));
      this.els.btnSidebarToggle.title = isCollapsed ? '展開右側控制欄' : '收合右側控制欄';
    }
    if (this.els.sidebarToggleLabel) {
      this.els.sidebarToggleLabel.textContent = isCollapsed ? '展開側欄' : '收合側欄';
    }
    if (this.els.sidebarToggleArrow) {
      this.els.sidebarToggleArrow.textContent = isCollapsed ? '‹' : '›';
    }
    if (persist) {
      window.TriadTrainer?.SidebarStateStore?.setCollapsed?.('intervals', isCollapsed);
    }
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
    });
  }

  openSettings() {
    this.settingsOpen = true;
    this.els.backdrop.hidden = false;
    this.els.btnSettings.setAttribute('aria-expanded', 'true');
    this.renderSettingsModal();
  }

  closeSettings() {
    this.settingsOpen = false;
    this.els.backdrop.hidden = true;
    this.els.btnSettings.setAttribute('aria-expanded', 'false');
  }

  /* ==================== 畫面渲染 ==================== */
  render() {
    // 1. 工具列狀態
    this.els.modeBtns.forEach((btn) => {
      const active = btn.dataset.ivMode === this.config.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    this.els.btnNoteNames.classList.toggle('is-active', this.config.showNoteNames);
    this.els.btnNoteNames.setAttribute('aria-pressed', String(this.config.showNoteNames));
    this.els.noteNamesLabel.textContent = this.config.showNoteNames ? '音名 開' : '音名 關';
    const strCount = this.config.strings.length;
    const strText = strCount === 6 ? '全 6 弦' : `${strCount} 弦`;
    this.els.rangeSummary.textContent = `${strText} · ${this.config.minFret}–${this.config.maxFret} 格`;

    // 側欄出題設定摘要同步
    const dirWord = this.config.direction === 'down' ? '下行' : this.config.direction === 'both' ? '雙向' : '上行';
    const scaleWord = this.config.naturalOnly ? '自然音' : '12 半音';
    const playStyleMap = { melodic: '旋律', harmonic: '和聲', 'melodic-harmonic': '先旋律' };
    if (this.els.sideDirLabel) {
      this.els.sideDirLabel.textContent = `方向 ${dirWord}`;
    }
    if (this.els.sideScaleLabel) {
      this.els.sideScaleLabel.textContent = `${scaleWord} · ${this.config.selectedIntervals.length} 種`;
    }
    if (this.els.sidePlayStyleLabel) {
      this.els.sidePlayStyleLabel.textContent = `播音 ${playStyleMap[this.config.revealPlayStyle] || '先旋律'}`;
    }

    // 2. Hero 題目卡
    const q = this.question;
    const mode = this.config.mode;

    this.els.errorBanner.hidden = !this.errorReason;
    if (this.errorReason) {
      this.els.errorBanner.textContent = this.errorReason;
    }

    this.els.autoBpmBox.hidden = mode !== 'auto';
    this.els.bpmValue.textContent = `${this.config.autoBpm} BPM`;
    this.els.beatDotsWrap.hidden = mode !== 'auto';

    if (this.els.metaPill) {
      this.els.metaPill.textContent = `${dirWord} · ${scaleWord}`;
    }

    let primaryText = '揭曉答案';
    if (mode === 'auto') {
      this.els.beatDots.forEach((dot, idx) => {
        dot.classList.toggle('is-lit', this.autoRunning && idx === this.autoBeatInBar);
        dot.classList.toggle('is-accent', idx === 0);
      });
      this.els.primaryIcon.textContent = this.autoRunning ? '⏸' : '▶';
      primaryText = this.autoRunning ? '暫停循環' : '開始循環';
    } else {
      if (q && q.revealed) {
        this.els.primaryIcon.textContent = '⏭';
        primaryText = '下一題';
      } else {
        this.els.primaryIcon.textContent = '👁';
        primaryText = '揭曉答案';
      }
    }
    this.els.primaryLabel.textContent = primaryText;
    if (this.els.primaryLabelQuick) {
      this.els.primaryLabelQuick.textContent = primaryText;
    }

    // 階段徽章與主音程標題
    if (!q) {
      this.els.phaseBadge.textContent = '請調整範圍';
      this.els.phaseBadge.dataset.phase = 'idle';
      if (this.els.heroRoot) this.els.heroRoot.textContent = '—';
      this.els.promptArrow.textContent = '';
      this.els.promptCode.textContent = '—';
      this.els.promptFull.textContent = '';
      this.els.noteRow.hidden = true;
    } else {
      const hideIntervalName = mode === 'ear' && !q.revealed;
      if (this.els.heroRoot) {
        this.els.heroRoot.textContent = this.config.showNoteNames ? q.rootPos.noteName : 'R';
      }
      this.els.promptArrow.textContent = q.direction === 'down' ? '↘' : '↗';
      this.els.promptCode.textContent = hideIntervalName ? '?' : q.interval.shortName;
      this.els.promptFull.textContent = hideIntervalName ? '聽音找音' : q.interval.fullName;

      if (mode === 'auto') {
        if (!this.autoRunning) {
          this.els.phaseBadge.textContent = '節拍自動就緒';
          this.els.phaseBadge.dataset.phase = 'idle';
        } else if (this.autoPhase === 'prompt') {
          this.els.phaseBadge.textContent = '第 1 拍出題 · 聽基準音';
          this.els.phaseBadge.dataset.phase = 'prompt';
        } else if (this.autoPhase === 'think') {
          this.els.phaseBadge.textContent = '留白作答 · 唱出並彈奏';
          this.els.phaseBadge.dataset.phase = 'think';
        } else {
          this.els.phaseBadge.textContent = '揭曉核對 · 對照音準';
          this.els.phaseBadge.dataset.phase = 'reveal';
        }
      } else if (q.revealed) {
        this.els.phaseBadge.textContent = '已揭曉 · 耳朵核對音準';
        this.els.phaseBadge.dataset.phase = 'reveal';
      } else if (mode === 'ear') {
        this.els.phaseBadge.textContent = '聽音辨認 · 模唱並找出位置';
        this.els.phaseBadge.dataset.phase = 'ear';
      } else {
        this.els.phaseBadge.textContent = '先唱出音程，再於吉他彈奏';
        this.els.phaseBadge.dataset.phase = 'prompt';
      }

      // 音名提示（受 showNoteNames 開關控制）
      this.els.noteRow.hidden = !this.config.showNoteNames;
      if (this.config.showNoteNames) {
        if (q.revealed) {
          this.els.noteText.textContent = `${q.rootPos.noteName} → ${q.targetNoteName}`;
        } else {
          this.els.noteText.textContent = `Root: ${q.rootPos.noteName}`;
        }
      }
    }

    // 3. 聽音作答鍵盤（模式 3 專屬）
    const isEarMode = mode === 'ear';
    this.els.earPad.hidden = !isEarMode;
    if (isEarMode) {
      this.renderEarButtons();
    }

    // 4. 指板說明與 SVG 指板
    this.els.fbCaption.textContent =
      isEarMode && q && !q.revealed
        ? '🎧 聽音模式：直接點擊指板格子作答，或在實體吉他找完踩踏板 A 揭曉'
        : `目前練習把位：${this.config.minFret}–${this.config.maxFret} 格（點擊任意格可試聽音高）`;
    this.renderFretboard();

    // 5. 若設定彈窗開啟中則同步更新
    if (this.settingsOpen) {
      this.renderSettingsModal();
    }
  }

  renderEarButtons() {
    const q = this.question;
    const selectedSet = new Set(this.config.selectedIntervals);
    const defs = INTERVAL_DEFS.filter((d) => selectedSet.has(d.id));

    this.els.earScore.textContent =
      this.stats.earTotal > 0 ? `答對 ${this.stats.earCorrect} / ${this.stats.earTotal}` : '';

    this.els.earButtons.innerHTML = defs
      .map((d) => {
        let stateClass = '';
        if (q?.revealed && q.interval.id === d.id) {
          stateClass = 'is-correct';
        } else if (q?.userAnswer && !q.userAnswer.correct && q.userAnswer.intervalId === d.id) {
          stateClass = 'is-wrong';
        }
        return `
          <button type="button" class="iv-ear-btn ${stateClass}" data-ear-iv="${d.id}" ${q?.revealed ? 'disabled' : ''}>
            <strong>${d.shortName}</strong>
            <span>${d.fullName}</span>
          </button>`;
      })
      .join('');
  }

  renderSettingsModal() {
    this.els.stringToggles.querySelectorAll('[data-str-num]').forEach((btn) => {
      const active = this.config.strings.includes(Number(btn.dataset.strNum));
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    this.els.selectMinFret.value = String(this.config.minFret);
    this.els.selectMaxFret.value = String(this.config.maxFret);

    this.mountEl.querySelectorAll('[data-natural]').forEach((btn) => {
      btn.classList.toggle('is-active', (btn.dataset.natural === 'true') === this.config.naturalOnly);
    });

    this.mountEl.querySelectorAll('[data-dir]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.dir === this.config.direction);
    });

    this.els.intervalGrid.querySelectorAll('[data-iv-id]').forEach((btn) => {
      const active = this.config.selectedIntervals.includes(btn.dataset.ivId);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    this.mountEl.querySelectorAll('[data-play-style]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.playStyle === this.config.revealPlayStyle);
    });

    this.mountEl.querySelectorAll('[data-think-bars]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.thinkBars) === this.config.autoThinkBars);
    });
  }

  /* ==================== 響應式 6 弦 SVG 指板 ==================== */
  renderFretboard() {
    const host = this.els.fbHost;
    if (!host) return;

    const totalFrets = Math.max(12, this.config.maxFret);
    const padLeft = 56;
    const padRight = 24;
    const padTop = 30;
    const padBottom = 34;
    const fretWidth = 72;
    const stringGap = 38;
    const boardWidth = totalFrets * fretWidth;
    const boardHeight = 5 * stringGap;
    const svgWidth = padLeft + boardWidth + padRight;
    const svgHeight = padTop + boardHeight + padBottom;

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);
    svg.setAttribute('class', 'iv-fb-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', '吉他 6 弦音程指板');

    const addEl = (tag, attrs = {}, parent = svg) => {
      const el = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, String(v));
      }
      parent.appendChild(el);
      return el;
    };

    // 指板石墨深色底（對齊 A.css）
    addEl('rect', {
      x: padLeft,
      y: padTop - 10,
      width: boardWidth,
      height: boardHeight + 20,
      rx: 8,
      fill: '#0d141e',
      stroke: '#293746',
      'stroke-width': 1.2
    });

    // 把位範圍高亮底區（A+ 薄荷低眩光）
    const hlStartX = this.config.minFret === 0 ? padLeft - 24 : padLeft + (this.config.minFret - 1) * fretWidth;
    const hlEndX = padLeft + this.config.maxFret * fretWidth;
    addEl('rect', {
      x: hlStartX,
      y: padTop - 10,
      width: Math.max(24, hlEndX - hlStartX),
      height: boardHeight + 20,
      rx: 6,
      fill: 'rgba(104, 223, 197, 0.08)',
      stroke: 'rgba(104, 223, 197, 0.32)',
      'stroke-width': 1.2
    });

    // 琴枕（0 格線）與琴衍線
    addEl('line', {
      x1: padLeft,
      y1: padTop - 10,
      x2: padLeft,
      y2: padTop + boardHeight + 10,
      stroke: '#e6edf4',
      'stroke-width': 4.5,
      'stroke-linecap': 'round'
    });

    for (let f = 1; f <= totalFrets; f += 1) {
      const x = padLeft + f * fretWidth;
      addEl('line', {
        x1: x,
        y1: padTop - 10,
        x2: x,
        y2: padTop + boardHeight + 10,
        stroke: '#293746',
        'stroke-width': 1.8
      });

      const cx = padLeft + (f - 0.5) * fretWidth;
      if (FRET_MARKERS.has(f)) {
        if (DOUBLE_MARKERS.has(f)) {
          addEl('circle', { cx, cy: padTop + stringGap * 1.5, r: 4.5, fill: '#475d71' });
          addEl('circle', { cx, cy: padTop + stringGap * 3.5, r: 4.5, fill: '#475d71' });
        } else {
          addEl('circle', { cx, cy: padTop + boardHeight / 2, r: 5, fill: '#475d71' });
        }
      }

      // 格數標記
      const inRange = f >= this.config.minFret && f <= this.config.maxFret;
      const fretText = addEl('text', {
        x: cx,
        y: padTop + boardHeight + 26,
        'text-anchor': 'middle',
        fill: inRange ? '#68dfc5' : '#96aabd',
        'font-size': inRange ? '13' : '12',
        'font-weight': inRange ? '700' : '500'
      });
      fretText.textContent = String(f);
    }

    // 0 格標記
    const zeroText = addEl('text', {
      x: padLeft - 18,
      y: padTop + boardHeight + 26,
      'text-anchor': 'middle',
      fill: this.config.minFret === 0 ? '#68dfc5' : '#96aabd',
      'font-size': '12',
      'font-weight': this.config.minFret === 0 ? '700' : '500'
    });
    zeroText.textContent = '0';

    const enabledStrings = new Set(this.config.strings);

    // 6 條琴弦與弦名
    STANDARD_STRINGS.forEach((str, idx) => {
      const y = padTop + idx * stringGap;
      const enabled = enabledStrings.has(str.stringNumber);

      addEl('line', {
        x1: padLeft,
        y1: y,
        x2: padLeft + boardWidth,
        y2: y,
        stroke: enabled ? '#6e8499' : '#293746',
        'stroke-width': str.gauge * 0.7,
        opacity: enabled ? '0.88' : '0.45'
      });

      const label = addEl('text', {
        x: 16,
        y: y + 5,
        'text-anchor': 'middle',
        fill: enabled ? '#96aabd' : '#475d71',
        'font-size': '13',
        'font-weight': '700'
      });
      label.textContent = str.label;
    });

    // 互動點擊熱區（0..totalFrets × 6 弦）
    const q = this.question;
    const targetKeySet = new Set(
      q && q.revealed ? q.targetPositions.map((p) => `${p.stringNumber}-${p.fret}`) : []
    );
    const rootKey = q ? `${q.rootPos.stringNumber}-${q.rootPos.fret}` : '';

    STANDARD_STRINGS.forEach((str, idx) => {
      const y = padTop + idx * stringGap;
      for (let f = 0; f <= totalFrets; f += 1) {
        const cx = f === 0 ? padLeft - 18 : padLeft + (f - 0.5) * fretWidth;
        const cellKey = `${str.stringNumber}-${f}`;
        const hitW = f === 0 ? 34 : fretWidth - 4;
        const hit = addEl('rect', {
          x: cx - hitW / 2,
          y: y - stringGap / 2 + 2,
          width: hitW,
          height: stringGap - 4,
          rx: 6,
          fill: 'transparent',
          class: 'iv-fb-hit',
          cursor: 'pointer'
        });
        hit.addEventListener('click', () => this.handleFretboardCellClick(str.stringNumber, f));

        // 錯誤回饋閃紅點
        if (this.wrongCellKey === cellKey) {
          addEl('circle', {
            cx,
            cy: y,
            r: 14,
            fill: 'rgba(239, 68, 68, 0.85)',
            stroke: '#fecaca',
            'stroke-width': 2
          });
          const wt = addEl('text', {
            x: cx,
            y: y + 5,
            'text-anchor': 'middle',
            fill: '#ffffff',
            'font-size': '12',
            'font-weight': '800'
          });
          wt.textContent = '✕';
        }

        // 基準音點（Root：A.css 珊瑚紅雙環＋--on-tone 深字）
        if (cellKey === rootKey) {
          addEl('circle', {
            cx,
            cy: y,
            r: 17.5,
            fill: 'none',
            stroke: '#ffc2b9',
            'stroke-width': 1.5,
            opacity: '0.8'
          });
          addEl('circle', {
            cx,
            cy: y,
            r: 14.5,
            fill: '#ff7977',
            stroke: '#ffc2b9',
            'stroke-width': 1.8
          });
          const rt = addEl('text', {
            x: cx,
            y: y + 5,
            'text-anchor': 'middle',
            fill: '#10151c',
            'font-size': '13',
            'font-weight': '800',
            'pointer-events': 'none'
          });
          rt.textContent = this.config.showNoteNames ? q.rootPos.noteName : 'R';
        }

        // 目標音點（揭曉後顯示：A.css 薄荷青綠＋--on-accent 深字）
        if (targetKeySet.has(cellKey)) {
          addEl('circle', {
            cx,
            cy: y,
            r: 14.5,
            fill: '#68dfc5',
            stroke: '#b2efce',
            'stroke-width': 2
          });
          const tt = addEl('text', {
            x: cx,
            y: y + 5,
            'text-anchor': 'middle',
            fill: '#09221e',
            'font-size': '12',
            'font-weight': '800',
            'pointer-events': 'none'
          });
          tt.textContent = this.config.showNoteNames ? q.targetNoteName : q.interval.shortName;
        }
      }
    });

    host.innerHTML = '';
    host.appendChild(svg);
  }
}
