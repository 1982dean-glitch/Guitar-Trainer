/**
 * timer-engine.js
 * 高精度間隔計時器核心狀態機（純邏輯，不依賴 DOM，不監聽全域快捷鍵）。
 *
 * 狀態定義：
 * - IDLE:         尚未開始或已重設，顯示第一段名稱與完整時間
 * - RUNNING:      倒數進行中（使用 endTime - Date.now() 計算剩餘時間）
 * - PAUSED:       使用者手動暫停
 * - WAITING_NEXT: 已開啟「間隔間自動暫停」，前一段已歸零並播放音效，等待使用者繼續
 * - COMPLETED:    所有重複次數與間隔皆已完成
 */

export const TIMER_STATES = {
  IDLE: 'IDLE',
  RUNNING: 'RUNNING',
  PAUSED: 'PAUSED',
  WAITING_NEXT: 'WAITING_NEXT',
  COMPLETED: 'COMPLETED',
};

export class TimerEngine {
  /**
   * @param {Object} callbacks
   * @param {Function} [callbacks.onChange] 每次狀態或時間更新時呼叫 (snapshot)
   * @param {Function} [callbacks.onIntervalStart] 間隔開始倒數時呼叫 (startedInterval, meta)
   * @param {Function} [callbacks.onIntervalEnd] 間隔自然倒數歸零時呼叫 (finishedInterval)
   * @param {Function} [callbacks.onComplete] 整個計時器完成時呼叫 (preset)
   * @param {Function} [callbacks.onSecondTick] 每秒整數秒數切換時呼叫 (soundId, wholeSecond, interval)
   */
  constructor({
    onChange = null,
    onIntervalStart = null,
    onIntervalEnd = null,
    onComplete = null,
    onSecondTick = null,
  } = {}) {
    this._onChange = onChange;
    this._onIntervalStart = onIntervalStart;
    this._onIntervalEnd = onIntervalEnd;
    this._onComplete = onComplete;
    this._onSecondTick = onSecondTick;

    this._preset = null;
    this._state = TIMER_STATES.IDLE;
    this._intervalIndex = 0;
    this._repeatIndex = 1; // 1-based
    this._remainingMs = 0;
    this._endTime = 0;
    this._lastWholeSecond = null;

    this._rafId = null;
    this._fallbackTimerId = null;
  }

  /**
   * 載入一組計時器 Preset 並重設為 IDLE 狀態
   * @param {Object} preset
   */
  loadPreset(preset) {
    this._stopLoop();
    this._preset = preset || null;
    this._state = TIMER_STATES.IDLE;
    this._intervalIndex = 0;
    this._repeatIndex = 1;
    this._endTime = 0;
    this._lastWholeSecond = null;

    const first = this._getCurrentInterval();
    this._remainingMs = first ? Math.max(1, Number(first.durationSec ?? first.duration) || 1) * 1000 : 0;
    this._emitChange();
  }

  /**
   * 開始或繼續計時
   */
  start() {
    if (!this._preset || !this._preset.intervals || this._preset.intervals.length === 0) {
      return;
    }

    const prevState = this._state;
    const isFreshStart =
      prevState === TIMER_STATES.IDLE ||
      prevState === TIMER_STATES.WAITING_NEXT ||
      prevState === TIMER_STATES.COMPLETED;

    if (this._state === TIMER_STATES.COMPLETED) {
      this._intervalIndex = 0;
      this._repeatIndex = 1;
      this._lastWholeSecond = null;
      const first = this._getCurrentInterval();
      this._remainingMs = Math.max(1, Number(first.durationSec ?? first.duration) || 1) * 1000;
    }

    if (this._state === TIMER_STATES.IDLE || this._state === TIMER_STATES.WAITING_NEXT) {
      this._lastWholeSecond = null;
    }

    if (this._remainingMs <= 0) {
      const current = this._getCurrentInterval();
      this._remainingMs = current ? Math.max(1, Number(current.durationSec ?? current.duration) || 1) * 1000 : 0;
    }

    this._state = TIMER_STATES.RUNNING;
    this._endTime = Date.now() + this._remainingMs;
    this._startLoop();
    if (isFreshStart && this._onIntervalStart) {
      const current = this._getCurrentInterval();
      if (current) this._onIntervalStart(current, { isAutoTransition: false });
    }
    this._emitChange();
  }

  /**
   * 切換暫停 / 繼續（若處於 IDLE、COMPLETED 或 WAITING_NEXT 則直接開始）
   */
  togglePause() {
    if (!this._preset || !this._preset.intervals || this._preset.intervals.length === 0) {
      return;
    }

    switch (this._state) {
      case TIMER_STATES.RUNNING: {
        this._remainingMs = Math.max(0, this._endTime - Date.now());
        this._stopLoop();
        this._state = TIMER_STATES.PAUSED;
        this._emitChange();
        break;
      }
      case TIMER_STATES.PAUSED:
      case TIMER_STATES.WAITING_NEXT:
      case TIMER_STATES.IDLE:
      case TIMER_STATES.COMPLETED:
        this.start();
        break;
    }
  }

  /**
   * 進入下一段間隔：
   * - 若處於 WAITING_NEXT：立即開始已就緒的下一段。
   * - 若處於 RUNNING / PAUSED / IDLE：跳至下一段（若已是最後一段則完成）並開始倒數。
   * - 若處於 COMPLETED：從頭開始。
   */
  nextInterval() {
    if (!this._preset || !this._preset.intervals || this._preset.intervals.length === 0) {
      return;
    }

    if (this._state === TIMER_STATES.WAITING_NEXT) {
      this.start();
      return;
    }

    if (this._state === TIMER_STATES.COMPLETED) {
      this.start();
      return;
    }

    const hasNext = this._advancePointer();
    if (!hasNext) {
      this._stopLoop();
      this._state = TIMER_STATES.COMPLETED;
      this._remainingMs = 0;
      this._emitChange();
      if (this._onComplete) this._onComplete(this._preset);
      return;
    }

    const nextInt = this._getCurrentInterval();
    this._lastWholeSecond = null;
    this._remainingMs = Math.max(1, Number(nextInt.durationSec ?? nextInt.duration) || 1) * 1000;
    this._state = TIMER_STATES.IDLE; // 讓 start() 視為新段落開始並觸發 onIntervalStart
    this.start();
  }

  /**
   * 跳轉至指定輪次與段落（供橫向流程卡片點擊直接選擇）
   * @param {number} repeatIndex 1-based 輪次
   * @param {number} intervalIndex 0-based 間隔索引
   */
  jumpTo(repeatIndex, intervalIndex) {
    if (!this._preset || !this._preset.intervals || this._preset.intervals.length === 0) {
      return;
    }
    const len = this._preset.intervals.length;
    const maxRepeat = Number(this._preset.repeatCount) || 0;
    const safeIdx = Math.max(0, Math.min(len - 1, parseInt(intervalIndex, 10) || 0));
    let safeRep = Math.max(1, parseInt(repeatIndex, 10) || 1);
    if (maxRepeat > 0) {
      safeRep = Math.min(maxRepeat, safeRep);
    }

    const wasRunning = this._state === TIMER_STATES.RUNNING;
    this._repeatIndex = safeRep;
    this._intervalIndex = safeIdx;
    this._lastWholeSecond = null;

    const target = this._getCurrentInterval();
    this._remainingMs = target
      ? Math.max(1, Number(target.durationSec ?? target.duration) || 1) * 1000
      : 0;

    if (wasRunning) {
      this._endTime = Date.now() + this._remainingMs;
      this._startLoop();
      if (this._onIntervalStart && target) {
        this._onIntervalStart(target, { isAutoTransition: false });
      }
    } else {
      this._stopLoop();
      this._endTime = 0;
      if (this._state === TIMER_STATES.COMPLETED || this._state === TIMER_STATES.WAITING_NEXT) {
        this._state = TIMER_STATES.IDLE;
      }
    }

    this._emitChange();
  }

  /**
   * 重設回第一段 IDLE 狀態
   */
  reset() {
    this._stopLoop();
    this._state = TIMER_STATES.IDLE;
    this._intervalIndex = 0;
    this._repeatIndex = 1;
    this._endTime = 0;
    this._lastWholeSecond = null;
    const first = this._getCurrentInterval();
    this._remainingMs = first ? Math.max(1, Number(first.durationSec ?? first.duration) || 1) * 1000 : 0;
    this._emitChange();
  }

  /**
   * 釋放計時資源
   */
  destroy() {
    this._stopLoop();
  }

  /**
   * 取得目前完整狀態快照供 UI 渲染
   */
  getSnapshot() {
    const intervals = this._preset?.intervals || [];
    const currentInterval = intervals[this._intervalIndex] || null;
    const totalDurationMs = currentInterval
      ? Math.max(1, Number(currentInterval.durationSec ?? currentInterval.duration) || 1) * 1000
      : 1000;

    const nextInfo = this._peekNextInterval();

    return {
      preset: this._preset,
      state: this._state,
      intervalIndex: this._intervalIndex,
      intervalCount: intervals.length,
      repeatIndex: this._repeatIndex,
      repeatCount: this._preset ? Number(this._preset.repeatCount) || 0 : 1,
      currentInterval,
      nextInterval: nextInfo ? nextInfo.interval : null,
      nextRepeatIndex: nextInfo ? nextInfo.repeatIndex : null,
      remainingMs: this._remainingMs,
      totalDurationMs,
      progress: Math.min(1, Math.max(0, 1 - this._remainingMs / totalDurationMs)),
    };
  }

  _getCurrentInterval() {
    if (!this._preset || !this._preset.intervals) return null;
    return this._preset.intervals[this._intervalIndex] || null;
  }

  /**
   * 預覽下一段（不改變目前指標）
   */
  _peekNextInterval() {
    if (!this._preset || !this._preset.intervals || this._preset.intervals.length === 0) {
      return null;
    }
    const len = this._preset.intervals.length;
    const repeatCount = Number(this._preset.repeatCount) || 0; // 0 = 無限循環

    if (this._intervalIndex + 1 < len) {
      return {
        interval: this._preset.intervals[this._intervalIndex + 1],
        repeatIndex: this._repeatIndex,
      };
    }

    if (repeatCount === 0 || this._repeatIndex < repeatCount) {
      return {
        interval: this._preset.intervals[0],
        repeatIndex: this._repeatIndex + 1,
      };
    }

    return null;
  }

  /**
   * 將指標推進到下一段；若已全部結束回傳 false
   */
  _advancePointer() {
    if (!this._preset || !this._preset.intervals || this._preset.intervals.length === 0) {
      return false;
    }
    const len = this._preset.intervals.length;
    const repeatCount = Number(this._preset.repeatCount) || 0;

    if (this._intervalIndex + 1 < len) {
      this._intervalIndex += 1;
      return true;
    }

    if (repeatCount === 0 || this._repeatIndex < repeatCount) {
      this._intervalIndex = 0;
      this._repeatIndex += 1;
      return true;
    }

    return false;
  }

  _startLoop() {
    this._stopLoop();

    const tick = () => {
      if (this._state !== TIMER_STATES.RUNNING) return;
      this._updateRemaining();
      if (this._state === TIMER_STATES.RUNNING) {
        this._rafId = requestAnimationFrame(tick);
      }
    };

    this._rafId = requestAnimationFrame(tick);
    // 輔助定時器：當分頁或視窗暫時降頻時仍能及時觸發歸零判定
    this._fallbackTimerId = setInterval(() => {
      if (this._state === TIMER_STATES.RUNNING) {
        this._updateRemaining();
      }
    }, 200);
  }

  _stopLoop() {
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    if (this._fallbackTimerId !== null) {
      clearInterval(this._fallbackTimerId);
      this._fallbackTimerId = null;
    }
  }

  _updateRemaining() {
    const now = Date.now();
    const remaining = Math.max(0, this._endTime - now);
    this._remainingMs = remaining;

    if (remaining <= 0) {
      this._handleIntervalReachedZero();
      return;
    }

    const currentWholeSecond = Math.ceil(remaining / 1000);
    const currentInterval = this._getCurrentInterval();
    if (currentInterval && currentWholeSecond !== this._lastWholeSecond && currentWholeSecond > 0) {
      this._lastWholeSecond = currentWholeSecond;
      const enableCountdownBeep =
        currentInterval.enableCountdownBeep !== undefined
          ? Boolean(currentInterval.enableCountdownBeep)
          : true;
      const enableTickEverySec = Boolean(currentInterval.enableTickEverySec);

      if (enableCountdownBeep && currentWholeSecond <= 3) {
        if (this._onSecondTick) {
          this._onSecondTick(`countdown_${currentWholeSecond}`, currentWholeSecond, currentInterval);
        }
      } else if (enableTickEverySec) {
        if (this._onSecondTick) {
          this._onSecondTick('tick', currentWholeSecond, currentInterval);
        }
      }
    }

    this._emitChange();
  }

  _handleIntervalReachedZero() {
    this._lastWholeSecond = null;
    const finishedInterval = this._getCurrentInterval();
    if (this._onIntervalEnd && finishedInterval) {
      this._onIntervalEnd(finishedInterval);
    }

    const hasNext = this._advancePointer();
    if (!hasNext) {
      this._stopLoop();
      this._state = TIMER_STATES.COMPLETED;
      this._remainingMs = 0;
      this._emitChange();
      if (this._onComplete) {
        this._onComplete(this._preset);
      }
      return;
    }

    const nextInt = this._getCurrentInterval();
    const nextMs = Math.max(1, Number(nextInt.durationSec ?? nextInt.duration) || 1) * 1000;
    this._remainingMs = nextMs;

    if (this._preset.autoPauseBetween) {
      // 停留在 WAITING_NEXT，顯示下一段名稱與完整時間，等待使用者觸發
      this._stopLoop();
      this._state = TIMER_STATES.WAITING_NEXT;
      this._emitChange();
    } else {
      // 連續自動進入下一段
      this._endTime = Date.now() + nextMs;
      this._state = TIMER_STATES.RUNNING;
      if (this._onIntervalStart && nextInt) {
        this._onIntervalStart(nextInt, { isAutoTransition: true });
      }
      this._emitChange();
    }
  }

  _emitChange() {
    if (this._onChange) {
      this._onChange(this.getSnapshot());
    }
  }
}
