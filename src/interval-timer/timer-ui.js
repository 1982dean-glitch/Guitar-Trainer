/**
 * timer-ui.js
 * 自訂間隔計時器 UI 元件與控制器（底部橫向 Dock 版面，對照 Guitar Trainer 附圖設計）。
 *
 * 防衝突規範：
 * - 不監聽任何全域快捷鍵（window keydown / MIDI），僅暴露公開方法：
 *   togglePause()、nextInterval()、reset()、setAudioContext()、getSnapshot()、destroy()
 * - 所有 DOM class 均使用 `.it-` 前綴
 * - 支援外部注入單一共用 AudioContext（audioContext / getAudioContext）
 */

import {
  TimerStorage,
  createDefaultPresets,
  ensurePresetGroups,
  flattenGroupsToIntervals,
} from './timer-storage.js';
import { TimerAudio, BUILTIN_SOUNDS } from './timer-audio.js';
import { TimerEngine, TIMER_STATES } from './timer-engine.js';

const COLOR_OPTIONS = [
  { value: '#10b981', label: '翠綠' },
  { value: '#3b82f6', label: '天藍' },
  { value: '#f59e0b', label: '琥珀黃' },
  { value: '#8b5cf6', label: '紫羅蘭' },
  { value: '#ef4444', label: '珊瑚紅' },
  { value: '#ec4899', label: '玫瑰粉' },
  { value: '#14b8a6', label: '青綠' },
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTimeMs(ms) {
  const totalSec = Math.ceil(Math.max(0, ms) / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatSec(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

/**
 * 計算目前 Preset 的總剩餘秒數（無限循環回傳 null）
 */
function calcTotalRemainingSec(snapshot) {
  const preset = snapshot?.preset;
  if (!preset || !Array.isArray(preset.intervals) || preset.intervals.length === 0) {
    return 0;
  }
  const repeatCount = Number(preset.repeatCount) || 0;
  if (repeatCount === 0) return null; // 無限循環
  if (snapshot.state === TIMER_STATES.COMPLETED) return 0;

  let totalSec = Math.ceil(Math.max(0, snapshot.remainingMs) / 1000);

  // 本輪尚未跑到的間隔
  for (let i = snapshot.intervalIndex + 1; i < preset.intervals.length; i++) {
    totalSec += Math.max(1, Number(preset.intervals[i].durationSec ?? preset.intervals[i].duration) || 1);
  }

  // 剩餘完整輪次
  const remainingFullRounds = Math.max(0, repeatCount - snapshot.repeatIndex);
  if (remainingFullRounds > 0) {
    const oneRoundSec = preset.intervals.reduce(
      (sum, item) => sum + Math.max(1, Number(item.durationSec ?? item.duration) || 1),
      0
    );
    totalSec += remainingFullRounds * oneRoundSec;
  }

  return totalSec;
}

/**
 * 建構未來流程卡片佇列（有限輪次展開全部剩餘輪次，上限 80 張；無限循環展開 30 張）
 */
function buildTimelineCards(snapshot) {
  const preset = snapshot?.preset;
  if (!preset || !Array.isArray(preset.intervals) || preset.intervals.length === 0) {
    return [];
  }

  const intervals = preset.intervals;
  const repeatCount = Number(preset.repeatCount) || 0; // 0 = 無限循環
  const maxCards = repeatCount === 0 ? 30 : 80;
  const cards = [];

  let idx = snapshot.intervalIndex;
  let rep = snapshot.repeatIndex;

  if (snapshot.state === TIMER_STATES.COMPLETED) {
    return [];
  }

  for (let step = 0; step < maxCards; step++) {
    const item = intervals[idx];
    if (!item) break;

    cards.push({
      step, // 0 = 當前段, 1 = 下一段, 2+ = 後續段
      intervalIndex: idx,
      repeatIndex: rep,
      item,
      isNewRound: step > 0 && idx === 0,
    });

    if (idx + 1 < intervals.length) {
      idx += 1;
    } else if (repeatCount === 0 || rep < repeatCount) {
      idx = 0;
      rep += 1;
    } else {
      break;
    }
  }

  return cards;
}

export class IntervalTimerUI {
  /**
   * @param {HTMLElement} container 掛載容器
   * @param {Object} [options]
   * @param {AudioContext|null} [options.audioContext=null] 外部注入的 AudioContext
   * @param {Function|null} [options.getAudioContext=null] 動態取得共用 AudioContext 的 getter
   * @param {Function|null} [options.onStateChange=null] 狀態變更回呼
   */
  constructor(container, { audioContext = null, getAudioContext = null, onStateChange = null } = {}) {
    if (!container) {
      throw new Error('IntervalTimerUI 需要有效的掛載容器 (container)');
    }

    this._container = container;
    this._onStateChange = onStateChange;

    this._storage = new TimerStorage();
    this._audio = new TimerAudio({ audioContext, getAudioContext, storage: this._storage });

    this._presets = this._storage.loadPresets();
    const savedId = this._storage.loadActivePresetId();
    this._activePresetId =
      this._presets.find((p) => p.id === savedId)?.id || this._presets[0]?.id || null;

    this._customAudios = [];
    this._editingPreset = null;
    this._isNewPreset = false;
    this._showAudioModal = false;
    this._lastTimelineKey = '';

    this._engine = new TimerEngine({
      onChange: (snapshot) => {
        this._updateLiveStage(snapshot);
        if (this._onStateChange) {
          this._onStateChange(snapshot);
        }
      },
      onIntervalStart: (startedInterval, meta) => {
        const startId = startedInterval?.startSoundId;
        if (!startId || startId === 'none' || startId === 'builtin:none') return;
        if (meta?.isAutoTransition) {
          setTimeout(() => this._audio.playSound(startId), 180);
        } else {
          this._audio.playSound(startId);
        }
      },
      onIntervalEnd: (finishedInterval) => {
        this._audio.playSound(finishedInterval.soundId);
      },
      onSecondTick: (soundId) => {
        this._audio.play(soundId);
      },
      onComplete: () => {
        // 完成時保留最後一段結束音效，不額外重複播放
      },
    });

    this._renderShell();
    this._bindEvents();
    this._loadActivePreset();
    this._refreshCustomAudios();
  }

  /* ==================== 公開控制介面 ==================== */

  togglePause() {
    this._audio.unlock();
    this._engine.togglePause();
  }

  nextInterval() {
    this._audio.unlock();
    this._engine.nextInterval();
  }

  reset() {
    this._engine.reset();
  }

  setAudioContext(ctx) {
    this._audio.setAudioContext(ctx);
  }

  getSnapshot() {
    return this._engine.getSnapshot();
  }

  destroy() {
    this._engine.destroy();
    this._container.innerHTML = '';
  }

  /* ==================== 初始化與渲染 ==================== */

  _getActivePreset() {
    return this._presets.find((p) => p.id === this._activePresetId) || this._presets[0] || null;
  }

  _loadActivePreset() {
    const active = this._getActivePreset();
    if (active) {
      this._activePresetId = active.id;
      this._storage.saveActivePresetId(active.id);
      this._lastTimelineKey = '';
      this._engine.loadPreset(active);
      this._renderPresetSelect();
      const snap = this._engine.getSnapshot();
      this._renderSoundQuickSelect(snap);
      this._renderTimeline(snap, true);
    }
  }

  async _refreshCustomAudios() {
    this._customAudios = await this._storage.listCustomAudios();
    this._renderSoundQuickSelect(this._engine.getSnapshot());
    if (this._editingPreset) {
      this._renderEditorModal();
    }
    if (this._showAudioModal) {
      this._renderAudioModal();
    }
  }

  _renderShell() {
    this._container.innerHTML = `
      <div class="it-root it-dock-layout it-dock-v3">
        <!-- 頂部細長進度條（貼齊 Dock 上緣） -->
        <div class="it-dock-progress-track" aria-hidden="true">
          <div class="it-dock-progress-fill" data-it-role="progress-bar"></div>
        </div>

        <!-- 左側：倒數時間＋當前輪次／階段＋下一段預告 -->
        <div class="it-dock-info">
          <button type="button" class="it-time-btn" data-it-action="toggle-pause" aria-label="點擊開始或暫停計時">
            <span class="it-time-display" data-it-role="time-display">00:00</span>
          </button>

          <div class="it-stage-current">
            <div class="it-stage-meta" data-it-role="repeat-meta">第 1 輪 / 4</div>
            <div class="it-stage-name" data-it-role="interval-name">--</div>
          </div>

          <div class="it-stage-divider" aria-hidden="true"></div>

          <div class="it-stage-next" data-it-role="next-stage-wrap">
            <div class="it-stage-meta" data-it-role="next-meta">下一段</div>
            <div class="it-stage-next-name" data-it-role="next-name">--</div>
          </div>
        </div>

        <!-- 右側：單列緊湊控制鈕（暫停/開始、下一段、重設、課表與編輯彈窗） -->
        <div class="it-dock-controls">
          <button type="button" class="it-btn it-btn-toggle-v3" data-it-action="toggle-pause" data-it-role="btn-toggle">
            ▶ 開始計時
          </button>
          <button type="button" class="it-btn it-btn-next-v3" data-it-action="next-interval" data-it-role="btn-next">
            下一段 ›
          </button>
          <button type="button" class="it-btn it-btn-reset-v3" data-it-action="reset">
            重設
          </button>
          <button type="button" class="it-btn it-btn-more-v3" data-it-action="open-plan" title="檢視完整計時課表、切換計畫與編輯設定" aria-label="開啟計時器課表與設定">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
            </svg>
          </button>
        </div>

        <!-- 完整計時計畫／流程佇列／編輯入口彈窗 -->
        <div class="it-modal-backdrop it-hidden" data-it-role="plan-backdrop">
          <div class="it-modal it-plan-modal" role="dialog" aria-modal="true" aria-label="間隔計時計畫與階段清單">
            <div class="it-modal-header">
              <h3 class="it-modal-title">間隔計時計畫</h3>
              <button type="button" class="it-btn it-btn-icon" data-it-action="close-plan" aria-label="關閉">✕</button>
            </div>
            <div class="it-modal-body it-plan-body">
              <div class="it-plan-bar">
                <select class="it-select it-preset-select-sm" data-it-role="preset-select" aria-label="選擇間隔計時器課表"></select>
                <div class="it-preset-actions">
                  <button type="button" class="it-btn it-btn-secondary" data-it-action="edit-preset" title="編輯目前計時器設定">編輯計畫</button>
                  <button type="button" class="it-btn it-btn-secondary" data-it-action="new-preset" title="新增間隔計時器">＋ 新增</button>
                  <button type="button" class="it-btn it-btn-secondary" data-it-action="open-audio" title="自訂提示音效 (IndexedDB)">音效</button>
                </div>
              </div>
              <div class="it-plan-hint" data-it-role="autopause-hint"></div>
              <div class="it-timeline-track it-timeline-track-modal" data-it-role="timeline-track" aria-label="間隔流程時間軸"></div>
            </div>
          </div>
        </div>

        <div class="it-modal-backdrop it-hidden" data-it-role="editor-backdrop"></div>
        <div class="it-modal-backdrop it-hidden" data-it-role="audio-backdrop"></div>
      </div>
    `;

    this._els = {
      root: this._container.querySelector('.it-root'),
      presetSelect: this._container.querySelector('[data-it-role="preset-select"]'),
      statusBadge: null,
      repeatMeta: this._container.querySelector('[data-it-role="repeat-meta"]'),
      progressBar: this._container.querySelector('[data-it-role="progress-bar"]'),
      intervalName: this._container.querySelector('[data-it-role="interval-name"]'),
      nextStageWrap: this._container.querySelector('[data-it-role="next-stage-wrap"]'),
      nextMeta: this._container.querySelector('[data-it-role="next-meta"]'),
      nextName: this._container.querySelector('[data-it-role="next-name"]'),
      timeDisplay: this._container.querySelector('[data-it-role="time-display"]'),
      btnToggle: this._container.querySelector('[data-it-role="btn-toggle"]'),
      btnNext: this._container.querySelector('[data-it-role="btn-next"]'),
      timelineTrack: this._container.querySelector('[data-it-role="timeline-track"]'),
      autopauseHint: this._container.querySelector('[data-it-role="autopause-hint"]'),
      soundQuickSelect: null,
      planBackdrop: this._container.querySelector('[data-it-role="plan-backdrop"]'),
      editorBackdrop: this._container.querySelector('[data-it-role="editor-backdrop"]'),
      audioBackdrop: this._container.querySelector('[data-it-role="audio-backdrop"]'),
    };
  }

  _renderPresetSelect() {
    const select = this._els.presetSelect;
    select.innerHTML = this._presets
      .map(
        (p) =>
          `<option value="${escapeHtml(p.id)}" ${p.id === this._activePresetId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`
      )
      .join('');
  }

  _renderSoundQuickSelect(snapshot) {
    const select = this._els.soundQuickSelect;
    if (!select) return;
    const currentSoundId = snapshot?.currentInterval?.soundId || 'woodblock';

    const builtins = BUILTIN_SOUNDS.map((s) => {
      const shortLabel = s.label.replace(/\s*\([^)]*\)/g, '');
      return `<option value="${escapeHtml(s.id)}" ${s.id === currentSoundId ? 'selected' : ''}>內建：${escapeHtml(shortLabel)}</option>`;
    }).join('');

    const customs = this._customAudios
      .map(
        (c) =>
          `<option value="${escapeHtml(c.id)}" ${c.id === currentSoundId ? 'selected' : ''}>自訂：${escapeHtml(c.name)}</option>`
      )
      .join('');

    select.innerHTML = builtins + (customs ? `<optgroup label="自訂音檔">${customs}</optgroup>` : '');
    select.value = currentSoundId;
  }

  _updateLiveStage(snapshot) {
    const {
      preset,
      state,
      intervalIndex,
      repeatIndex,
      repeatCount,
      currentInterval,
      remainingMs,
      progress,
    } = snapshot;

    // 狀態 class 切換
    this._els.root.classList.remove(
      'it-state-idle',
      'it-state-running',
      'it-state-paused',
      'it-state-waiting',
      'it-state-completed'
    );

    let statusText = '準備就緒:';
    let toggleText = '▶ 開始計時';

    switch (state) {
      case TIMER_STATES.RUNNING:
        this._els.root.classList.add('it-state-running');
        statusText = '進行中:';
        toggleText = '⏸ 暫停計時';
        break;
      case TIMER_STATES.PAUSED:
        this._els.root.classList.add('it-state-paused');
        statusText = '已暫停:';
        toggleText = '▶ 繼續計時';
        break;
      case TIMER_STATES.WAITING_NEXT:
        this._els.root.classList.add('it-state-waiting');
        statusText = '等待中:';
        toggleText = '▶ 繼續下一段';
        break;
      case TIMER_STATES.COMPLETED:
        this._els.root.classList.add('it-state-completed');
        statusText = '練習完成:';
        toggleText = '↺ 重新開始';
        break;
      case TIMER_STATES.IDLE:
      default:
        this._els.root.classList.add('it-state-idle');
        statusText = '準備就緒:';
        toggleText = '▶ 開始計時';
        break;
    }

    if (this._els.statusBadge) {
      this._els.statusBadge.textContent = statusText;
    }
    this._els.btnToggle.textContent = toggleText;

    // 輪次資訊
    if (this._els.repeatMeta) {
      if (repeatCount === 0) {
        this._els.repeatMeta.textContent = `第 ${repeatIndex} 輪 · 無限循環`;
      } else {
        const displayRound = Math.min(repeatIndex, repeatCount);
        this._els.repeatMeta.textContent = `第 ${displayRound} 輪 / ${repeatCount}`;
      }
    }

    // 倒數時間與當前間隔名稱
    const formattedNow = formatTimeMs(remainingMs);
    this._els.timeDisplay.textContent = formattedNow;
    if (this._els.intervalName) {
      this._els.intervalName.textContent =
        state === TIMER_STATES.COMPLETED
          ? '全部完成！'
          : currentInterval
            ? (currentInterval.label ?? currentInterval.name)
            : '--';
    }

    // 下一段預告資訊
    const cards = buildTimelineCards(snapshot);
    const nextCard = cards.length > 1 ? cards[1] : null;
    if (this._els.nextMeta && this._els.nextName) {
      if (state === TIMER_STATES.COMPLETED) {
        this._els.nextMeta.textContent = '已完成';
        this._els.nextName.textContent = preset?.name || '計時計畫';
      } else if (nextCard) {
        const nextDur = nextCard.item.durationSec ?? nextCard.item.duration ?? 0;
        this._els.nextMeta.textContent = `下一段 ${formatSec(nextDur)}`;
        this._els.nextName.textContent = nextCard.item.label ?? nextCard.item.name ?? '--';
      } else {
        this._els.nextMeta.textContent = '最後一段';
        this._els.nextName.textContent = '結束後完成';
      }
    }

    // 頂部進度條（以剩餘比例或已進行比例呈現，對齊 A+ 薄荷主色）
    const cardColor = currentInterval?.color || '#68dfc5';
    const barColor = state === TIMER_STATES.COMPLETED ? '#68dfc5' : (state === TIMER_STATES.WAITING_NEXT ? '#f3b365' : '#68dfc5');
    this._els.root.style.setProperty('--it-active-ring-color', cardColor);
    if (this._els.progressBar) {
      const pct = state === TIMER_STATES.COMPLETED ? 100 : Math.max(0, Math.min(100, (1 - progress) * 100));
      this._els.progressBar.style.width = `${pct}%`;
      this._els.progressBar.style.backgroundColor = barColor;
    }

    // 自動暫停提示字
    if (preset && this._els.autopauseHint) {
      if (state === TIMER_STATES.WAITING_NEXT) {
        this._els.autopauseHint.textContent = '⏸ 間隔已自動暫停，點擊「繼續下一段」進入此段倒數';
      } else if (preset.autoPauseBetween) {
        this._els.autopauseHint.textContent = '間隔自動暫停已啟用，段末將暫停等待點擊繼續';
      } else {
        this._els.autopauseHint.textContent = '連續倒數模式：段落結束後將自動進入下一段';
      }
      this._els.autopauseHint.classList.toggle('is-autopause-on', Boolean(preset.autoPauseBetween));
    }

    // 僅在段落／輪次／狀態改變時重建橫向卡片；倒數期間僅即時更新第一張卡的剩餘秒數
    const timelineKey = `${preset?.id || ''}|${intervalIndex}|${repeatIndex}|${state}|${preset?.autoPauseBetween}`;
    if (timelineKey !== this._lastTimelineKey) {
      this._lastTimelineKey = timelineKey;
      this._renderTimeline(snapshot, true);
      this._renderSoundQuickSelect(snapshot);
    } else {
      const liveCardTime = this._els.timelineTrack.querySelector('[data-it-role="active-card-time"]');
      if (liveCardTime) {
        liveCardTime.textContent = formattedNow;
      }
    }
  }

  _renderTimeline(snapshot) {
    const track = this._els.timelineTrack;
    if (!track) return;

    const { preset, state, remainingMs } = snapshot;
    const autoPause = Boolean(preset?.autoPauseBetween);

    if (state === TIMER_STATES.COMPLETED) {
      track.innerHTML = `
        <div class="it-tl-card it-tl-completed">
          <span class="it-tl-pill it-tl-pill-done">全部完成</span>
          <div class="it-tl-name">🎉 已完成所有輪次</div>
          <div class="it-tl-time">點擊「重新開始」可再練一輪</div>
        </div>
      `;
      return;
    }

    const cards = buildTimelineCards(snapshot);
    track.innerHTML = cards
      .map((card) => {
        const label = card.item.label ?? card.item.name;
        const durSec = card.item.durationSec ?? card.item.duration;
        const cardColor = card.item.color || '#10b981';
        const isCurrent = card.step === 0;
        const isNext = card.step === 1;

        let cardClass = 'it-tl-card';
        let pillHtml = '';
        let badgeRightHtml = '';
        let timeText = formatSec(durSec);

        if (isCurrent) {
          timeText = formatTimeMs(remainingMs);
          if (state === TIMER_STATES.WAITING_NEXT) {
            cardClass += ' it-tl-waiting it-tl-waiting-live';
            pillHtml = '<span class="it-tl-pill it-tl-pill-amber">等待中 (自動暫停)</span>';
            badgeRightHtml = '<span class="it-tl-pause-badge" aria-hidden="true">⏸</span>';
          } else if (state === TIMER_STATES.PAUSED) {
            cardClass += ' it-tl-current it-tl-paused';
            pillHtml = '<span class="it-tl-pill it-tl-pill-amber">已暫停</span>';
          } else if (state === TIMER_STATES.RUNNING) {
            cardClass += ' it-tl-current';
            pillHtml = '<span class="it-tl-pill it-tl-pill-current">進行中</span>';
          } else {
            cardClass += ' it-tl-current it-tl-idle';
            pillHtml = '<span class="it-tl-pill it-tl-pill-current">目前段落</span>';
          }
        } else if (isNext && autoPause) {
          cardClass += ' it-tl-waiting';
          pillHtml = '<span class="it-tl-pill it-tl-pill-amber">等待中 (自動暫停)</span>';
          badgeRightHtml = '<span class="it-tl-pause-badge" aria-hidden="true">⏸</span>';
        } else {
          cardClass += ' it-tl-upcoming';
          if (card.isNewRound) {
            pillHtml = `<span class="it-tl-pill it-tl-pill-blue">第 ${card.repeatIndex} 輪</span>`;
          } else if (isNext) {
            pillHtml = '<span class="it-tl-pill it-tl-pill-muted">下一段</span>';
          } else {
            pillHtml = `<span class="it-tl-pill it-tl-pill-muted">第 ${card.repeatIndex} 輪</span>`;
          }
        }

        const jumpAttrs = isCurrent
          ? ''
          : `data-it-jump-rep="${card.repeatIndex}" data-it-jump-idx="${card.intervalIndex}" role="button" tabindex="0" title="點擊跳至此段：${escapeHtml(label)}"`;

        return `
          <div class="${cardClass}" style="--it-card-color:${escapeHtml(cardColor)}" ${jumpAttrs}>
            <div class="it-tl-head">
              ${pillHtml}
              <span class="it-tl-color-dot" aria-hidden="true"></span>
            </div>
            <div class="it-tl-body">
              <div class="it-tl-text">
                <div class="it-tl-name" title="${escapeHtml(label)}">${escapeHtml(label)}</div>
                <div class="it-tl-time" ${isCurrent ? 'data-it-role="active-card-time"' : ''}>${timeText}</div>
              </div>
              ${badgeRightHtml}
            </div>
          </div>
        `;
      })
      .join('');
    track.scrollLeft = 0;
  }

  _getSoundLabel(soundId) {
    const builtin = BUILTIN_SOUNDS.find((s) => s.id === soundId);
    if (builtin) return builtin.label;
    const custom = this._customAudios.find((c) => c.id === soundId);
    if (custom) return `自訂：${custom.name}`;
    return '預設音效';
  }

  /* ==================== 事件綁定 ==================== */

  _bindEvents() {
    this._els.presetSelect.addEventListener('change', (e) => {
      this._activePresetId = e.target.value;
      this._loadActivePreset();
    });

    this._els.soundQuickSelect?.addEventListener('change', (e) => {
      const nextSoundId = e.target.value;
      const preset = this._getActivePreset();
      const snap = this._engine.getSnapshot();
      if (!preset || !preset.intervals[snap.intervalIndex]) return;

      preset.intervals[snap.intervalIndex].soundId = nextSoundId;
      this._storage.savePresets(this._presets);
      this._audio.unlock();
      this._audio.playSound(nextSoundId);
    });

    // 橫向流程卡片點擊跳轉（區分水平滑動與輕點，避免滑動誤觸）
    let tlDownX = 0;
    let tlDownY = 0;
    this._els.timelineTrack.addEventListener('pointerdown', (e) => {
      tlDownX = e.clientX;
      tlDownY = e.clientY;
    });
    this._els.timelineTrack.addEventListener('click', (e) => {
      if (Math.hypot(e.clientX - tlDownX, e.clientY - tlDownY) > 10) return;
      const jumpCard = e.target.closest('[data-it-jump-idx]');
      if (!jumpCard) return;
      const rep = parseInt(jumpCard.dataset.itJumpRep, 10);
      const idx = parseInt(jumpCard.dataset.itJumpIdx, 10);
      if (!Number.isNaN(rep) && !Number.isNaN(idx)) {
        this._audio.unlock();
        this._engine.jumpTo(rep, idx);
      }
    });

    this._els.root.addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-it-action]');
      if (!actionEl) return;

      const action = actionEl.dataset.itAction;
      switch (action) {
        case 'toggle-pause':
          this.togglePause();
          break;
        case 'next-interval':
          this.nextInterval();
          break;
        case 'reset':
          this.reset();
          break;
        case 'open-plan':
          this._els.planBackdrop?.classList.remove('it-hidden');
          break;
        case 'close-plan':
          this._els.planBackdrop?.classList.add('it-hidden');
          break;
        case 'new-preset':
          this._els.planBackdrop?.classList.add('it-hidden');
          this._openEditor(true);
          break;
        case 'edit-preset':
          this._els.planBackdrop?.classList.add('it-hidden');
          this._openEditor(false);
          break;
        case 'open-audio':
          this._els.planBackdrop?.classList.add('it-hidden');
          this._openAudioModal();
          break;
      }
    });

    this._els.planBackdrop?.addEventListener('click', (e) => {
      if (e.target === this._els.planBackdrop) {
        this._els.planBackdrop.classList.add('it-hidden');
      }
    });
  }

  /* ==================== Preset 編輯器 Modal（群組卡片 + 拖曳排序 + 顏色清單） ==================== */

  _openEditor(isNew) {
    this._isNewPreset = isNew;
    if (isNew) {
      const now = Date.now();
      this._editingPreset = ensurePresetGroups({
        id: `preset_${now}`,
        name: '新計時器',
        repeatCount: 3,
        autoPauseBetween: true,
        groups: [
          {
            id: `grp_${now}_1`,
            repeatCount: 1,
            intervals: [
              {
                id: `int_${now}_1`,
                label: '練習',
                durationSec: 60,
                color: '#10b981',
                soundId: 'bell_high',
                enableTickEverySec: false,
                enableCountdownBeep: true,
              },
            ],
          },
          {
            id: `grp_${now}_2`,
            repeatCount: 1,
            intervals: [
              {
                id: `int_${now}_2`,
                label: '休息',
                durationSec: 15,
                color: '#f59e0b',
                soundId: 'woodblock',
                enableTickEverySec: false,
                enableCountdownBeep: true,
              },
            ],
          },
        ],
      });
    } else {
      const current = this._getActivePreset();
      this._editingPreset = ensurePresetGroups(JSON.parse(JSON.stringify(current)));
    }
    this._renderEditorModal();
    this._els.editorBackdrop.classList.remove('it-hidden');
  }

  _closeEditor() {
    this._editingPreset = null;
    this._els.editorBackdrop.classList.add('it-hidden');
    this._els.editorBackdrop.innerHTML = '';
  }

  _renderEditorModal() {
    const p = this._editingPreset;
    if (!p) return;

    const groups = Array.isArray(p.groups) && p.groups.length > 0 ? p.groups : [];

    const soundEnglishLabel = (s) => {
      const m = String(s.label || '').match(/\(([^)]+)\)/);
      return m ? m[1] : s.label;
    };

    const soundOptionsHtml = (selectedId) => {
      const builtins = BUILTIN_SOUNDS.map(
        (s) =>
          `<option value="${escapeHtml(s.id)}" ${s.id === selectedId ? 'selected' : ''}>${escapeHtml(soundEnglishLabel(s))}</option>`
      ).join('');
      const customs = this._customAudios
        .map(
          (c) =>
            `<option value="${escapeHtml(c.id)}" ${c.id === selectedId ? 'selected' : ''}>${escapeHtml(c.name)}</option>`
        )
        .join('');
      return builtins + (customs ? `<optgroup label="Custom">${customs}</optgroup>` : '');
    };

    const groupsHtml = groups
      .map((grp, gIdx) => {
        const subItems = grp.intervals || [];
        const accentColor = subItems[0]?.color || '#10b981';
        const grpRep = Math.max(1, parseInt(grp.repeatCount, 10) || 1);

        const subCardsHtml = subItems
          .map((item, sIdx) => {
            const totalSec = Math.max(1, Number(item.durationSec ?? item.duration) || 1);
            const durMin = Math.floor(totalSec / 60);
            const durSec = totalSec % 60;
            return `
            <div class="it-subcard" data-it-gidx="${gIdx}" data-it-sidx="${sIdx}" style="--it-sub-color:${escapeHtml(item.color || '#10b981')}">
              <div class="it-drag-handle it-subcard-drag-handle" data-it-drag-type="subcard" data-it-gidx="${gIdx}" data-it-sidx="${sIdx}" title="上下拖曳調整小卡片順序" aria-label="拖曳調整順序">
                <span aria-hidden="true">⠿</span>
              </div>
              <div class="it-subcard-content">
                <div class="it-editor-row-main">
                  <input type="text" class="it-input it-input-name" data-it-field="label" value="${escapeHtml(item.label ?? item.name)}" placeholder="間隔名稱" />
                  <div class="it-dur-group">
                    <label class="it-inline-field">
                      <span>分</span>
                      <input type="number" class="it-input it-input-min" data-it-field="durationMin" min="0" max="180" inputmode="numeric" value="${durMin}" aria-label="分鐘" />
                    </label>
                    <label class="it-inline-field">
                      <span>秒</span>
                      <input type="number" class="it-input it-input-sec" data-it-field="durationSec" min="0" max="59" inputmode="numeric" value="${durSec}" aria-label="秒數" />
                    </label>
                  </div>
                  <div class="it-color-picker">
                    <button type="button" class="it-color-trigger" data-it-editor-action="toggle-color-pop" title="選擇代表色" aria-label="選擇代表色">
                      <span class="it-color-dot" data-it-role="color-dot" style="background:${escapeHtml(item.color || '#10b981')}"></span>
                    </button>
                    <input type="hidden" data-it-field="color" value="${escapeHtml(item.color || '#10b981')}" />
                    <div class="it-color-popover it-hidden" data-it-role="color-popover">
                      ${COLOR_OPTIONS.map(
                        (col) => `
                        <button type="button" class="it-swatch ${item.color === col.value ? 'it-swatch-active' : ''}"
                          style="background:${col.value}" data-it-editor-action="pick-color" data-it-color="${col.value}" aria-label="${escapeHtml(col.label)}"></button>
                      `
                      ).join('')}
                    </div>
                  </div>
                  <label class="it-checkbox-label it-checkbox-sm it-countdown-inline" title="最後 3 秒遞增提示音">
                    <input type="checkbox" data-it-field="enableCountdownBeep" ${item.enableCountdownBeep !== false ? 'checked' : ''} />
                    <span>3秒音</span>
                  </label>
                  <button type="button" class="it-btn it-btn-danger it-btn-sm it-subcard-del-btn" data-it-editor-action="remove-sub-interval" ${subItems.length <= 1 && groups.length <= 1 ? 'disabled' : ''} title="刪除此卡">刪除</button>
                </div>
                <div class="it-editor-row-sounds">
                  <div class="it-sound-field">
                    <span class="it-sound-tag it-sound-tag-start">開始音</span>
                    <select class="it-select it-select-sound" data-it-field="startSoundId" aria-label="Start sound">
                      ${soundOptionsHtml(item.startSoundId || 'none')}
                    </select>
                    <button type="button" class="it-btn it-btn-ghost it-btn-sm it-btn-preview" data-it-editor-action="preview-start-sound" title="試聽開始音" aria-label="試聽開始音">🔊</button>
                  </div>
                  <div class="it-sound-field">
                    <span class="it-sound-tag it-sound-tag-end">結束音</span>
                    <select class="it-select it-select-sound" data-it-field="soundId" aria-label="End sound">
                      ${soundOptionsHtml(item.soundId)}
                    </select>
                    <button type="button" class="it-btn it-btn-ghost it-btn-sm it-btn-preview" data-it-editor-action="preview-sound" title="試聽結束音" aria-label="試聽結束音">🔊</button>
                  </div>
                </div>
              </div>
            </div>
          `;
          })
          .join('');

        return `
          <div class="it-group-card" data-it-gidx="${gIdx}" style="--it-group-accent:${escapeHtml(accentColor)}">
            <div class="it-group-rail">
              <div class="it-drag-handle it-group-drag-handle" data-it-drag-type="group" data-it-gidx="${gIdx}" title="按住上下拖曳對調卡片順序" aria-label="拖曳對調群組卡片">
                <span class="it-drag-dots" aria-hidden="true">⠿</span>
                <span class="it-drag-hint">拖曳</span>
              </div>

              <div class="it-group-repeat-box" title="設定此群組內部所有卡片連續重複的次數">
                <span class="it-group-repeat-label">群組重複</span>
                <div class="it-group-repeat-stepper">
                  <button type="button" class="it-btn it-btn-ghost it-rep-btn" data-it-editor-action="group-repeat-dec" aria-label="減少群組重複次數">−</button>
                  <input type="number" class="it-input it-group-repeat-input" data-it-group-field="repeatCount" min="1" max="99" value="${grpRep}" aria-label="群組重複次數" />
                  <button type="button" class="it-btn it-btn-ghost it-rep-btn" data-it-editor-action="group-repeat-inc" aria-label="增加群組重複次數">+</button>
                </div>
                <span class="it-group-repeat-unit">× ${grpRep} 次</span>
              </div>

              <button type="button" class="it-btn it-btn-danger it-btn-sm it-group-del-btn" data-it-editor-action="remove-group" ${groups.length <= 1 ? 'disabled' : ''} title="刪除此整張群組卡片">刪組</button>
            </div>

            <div class="it-group-body">
              <div class="it-group-header">
                <span class="it-group-title">群組 #${gIdx + 1} · ${subItems.length} 張間隔卡</span>
                <button type="button" class="it-btn it-btn-secondary it-btn-sm it-btn-add-sub" data-it-editor-action="add-sub-interval">＋ 新增小卡片</button>
              </div>
              <div class="it-subcard-list" data-it-sublist-gidx="${gIdx}">
                ${subCardsHtml}
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const isInfinite = Number(p.repeatCount) === 0;

    this._els.editorBackdrop.innerHTML = `
      <div class="it-modal it-modal-wide" role="dialog" aria-modal="true" aria-label="編輯計時器">
        <div class="it-modal-header">
          <h2 class="it-modal-title">${this._isNewPreset ? '新增計時器' : '編輯計時器'}</h2>
          <button type="button" class="it-btn it-btn-ghost it-btn-sm" data-it-editor-action="close">✕</button>
        </div>
        <div class="it-modal-body">
          <div class="it-preset-meta-bar">
            <input type="text" class="it-input it-preset-name-input" data-it-preset-field="name" value="${escapeHtml(p.name)}" placeholder="計時器名稱" aria-label="計時器名稱" />
            <label class="it-inline-field">
              <span>重複</span>
              <input type="number" class="it-input it-preset-rep-input" data-it-preset-field="repeatCount" min="1" max="99" value="${isInfinite ? 1 : p.repeatCount}" ${isInfinite ? 'disabled' : ''} aria-label="全程重複次數" />
            </label>
            <label class="it-checkbox-label it-meta-check" title="無限循環">
              <input type="checkbox" data-it-preset-field="isInfinite" ${isInfinite ? 'checked' : ''} />
              <span>無限</span>
            </label>
            <label class="it-checkbox-label it-meta-check" title="每段結束後自動暫停，等待手動點擊繼續">
              <input type="checkbox" data-it-preset-field="autoPauseBetween" ${p.autoPauseBetween ? 'checked' : ''} />
              <span>自動暫停</span>
            </label>
          </div>

          <div class="it-section-header">
            <div>
              <span class="it-field-label">間隔群組清單</span>
              <span class="it-section-tip">按住左側 ⠿ 可上下拖曳對調卡片</span>
            </div>
            <button type="button" class="it-btn it-btn-secondary it-btn-sm" data-it-editor-action="add-group">＋ 新增群組卡片</button>
          </div>
          <div class="it-group-list" data-it-role="group-list">${groupsHtml}</div>
        </div>
        <div class="it-modal-footer">
          ${
            !this._isNewPreset && this._presets.length > 1
              ? '<button type="button" class="it-btn it-btn-danger" data-it-editor-action="delete-preset">刪除計時器</button>'
              : '<span></span>'
          }
          <div class="it-modal-footer-right">
            <button type="button" class="it-btn it-btn-ghost" data-it-editor-action="close">取消</button>
            <button type="button" class="it-btn it-btn-primary" data-it-editor-action="save">儲存套用</button>
          </div>
        </div>
      </div>
    `;

    this._bindEditorEvents();
  }

  _syncEditorInputsFromDom() {
    const p = this._editingPreset;
    if (!p) return;

    const modal = this._els.editorBackdrop;
    const nameInput = modal.querySelector('[data-it-preset-field="name"]');
    const repeatInput = modal.querySelector('[data-it-preset-field="repeatCount"]');
    const infiniteInput = modal.querySelector('[data-it-preset-field="isInfinite"]');
    const autoPauseInput = modal.querySelector('[data-it-preset-field="autoPauseBetween"]');

    if (nameInput) p.name = nameInput.value.trim() || '未命名計時器';
    if (infiniteInput && infiniteInput.checked) {
      p.repeatCount = 0;
    } else if (repeatInput) {
      p.repeatCount = Math.max(1, parseInt(repeatInput.value, 10) || 1);
    }
    if (autoPauseInput) p.autoPauseBetween = autoPauseInput.checked;

    modal.querySelectorAll('.it-group-card').forEach((grpEl) => {
      const gIdx = parseInt(grpEl.dataset.itGidx, 10);
      const grp = p.groups?.[gIdx];
      if (!grp) return;

      const grpRepInput = grpEl.querySelector('[data-it-group-field="repeatCount"]');
      if (grpRepInput) {
        grp.repeatCount = Math.max(1, Math.min(99, parseInt(grpRepInput.value, 10) || 1));
      }

      grpEl.querySelectorAll('.it-subcard').forEach((subEl) => {
        const sIdx = parseInt(subEl.dataset.itSidx, 10);
        const item = grp.intervals?.[sIdx];
        if (!item) return;

        item.label = subEl.querySelector('[data-it-field="label"]')?.value.trim() || '間隔';
        delete item.name;
        const mins = Math.max(
          0,
          Math.min(180, parseInt(subEl.querySelector('[data-it-field="durationMin"]')?.value, 10) || 0)
        );
        const secs = Math.max(
          0,
          Math.min(59, parseInt(subEl.querySelector('[data-it-field="durationSec"]')?.value, 10) || 0)
        );
        item.durationSec = Math.max(1, mins * 60 + secs);
        delete item.duration;
        item.color = subEl.querySelector('[data-it-field="color"]')?.value || '#10b981';
        item.startSoundId = subEl.querySelector('[data-it-field="startSoundId"]')?.value || 'none';
        item.soundId = subEl.querySelector('[data-it-field="soundId"]')?.value || 'bell_high';
        item.enableTickEverySec = false;
        item.enableCountdownBeep = Boolean(
          subEl.querySelector('[data-it-field="enableCountdownBeep"]')?.checked
        );
      });
    });

    p.intervals = flattenGroupsToIntervals(p.groups);
  }

  _bindEditorEvents() {
    const backdrop = this._els.editorBackdrop;

    backdrop.onchange = (e) => {
      if (e.target.matches('[data-it-preset-field="isInfinite"]')) {
        this._syncEditorInputsFromDom();
        this._renderEditorModal();
        return;
      }
      if (e.target.matches('[data-it-field="color"]')) {
        const subCard = e.target.closest('.it-subcard');
        const newColor = e.target.value;
        const dot = subCard?.querySelector('[data-it-role="color-dot"]');
        if (dot) dot.style.background = newColor;
        if (subCard) subCard.style.setProperty('--it-sub-color', newColor);
        const grpCard = e.target.closest('.it-group-card');
        if (grpCard && subCard?.dataset.itSidx === '0') {
          grpCard.style.setProperty('--it-group-accent', newColor);
        }
        return;
      }
      if (e.target.matches('[data-it-group-field="repeatCount"]')) {
        this._syncEditorInputsFromDom();
        this._renderEditorModal();
      }
    };

    // 支援滑鼠與 iPad 觸控的拖曳上下對調排序（Pointer Events）
    backdrop.onpointerdown = (e) => {
      const handle = e.target.closest('[data-it-drag-type]');
      if (!handle) return;

      e.preventDefault();
      const dragType = handle.dataset.itDragType; // 'group' | 'subcard'
      const srcGIdx = parseInt(handle.dataset.itGidx, 10);
      const srcSIdx = parseInt(handle.dataset.itSidx, 10);

      const container =
        dragType === 'group'
          ? backdrop.querySelector('[data-it-role="group-list"]')
          : backdrop.querySelector(`[data-it-sublist-gidx="${srcGIdx}"]`);
      if (!container) return;

      const selector = dragType === 'group' ? '.it-group-card' : '.it-subcard';
      const cards = Array.from(container.querySelectorAll(`:scope > ${selector}`));
      if (cards.length <= 1) return;

      const srcIndex = dragType === 'group' ? srcGIdx : srcSIdx;
      const draggingCard = cards[srcIndex];
      if (!draggingCard) return;

      let targetIndex = srcIndex;
      draggingCard.classList.add('it-is-dragging');

      const clearIndicators = () => {
        cards.forEach((c) => c.classList.remove('it-drop-before', 'it-drop-after'));
      };

      const onMove = (moveEvent) => {
        const y = moveEvent.clientY;
        clearIndicators();
        let nextTarget = srcIndex;
        for (let i = 0; i < cards.length; i++) {
          const rect = cards[i].getBoundingClientRect();
          const midY = rect.top + rect.height / 2;
          if (y < midY) {
            nextTarget = i;
            if (i !== srcIndex) {
              cards[i].classList.add('it-drop-before');
            }
            break;
          }
          if (i === cards.length - 1) {
            nextTarget = i;
            if (i !== srcIndex) {
              cards[i].classList.add('it-drop-after');
            }
          }
        }
        targetIndex = nextTarget;
      };

      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        draggingCard.classList.remove('it-is-dragging');
        clearIndicators();

        if (targetIndex !== srcIndex) {
          this._syncEditorInputsFromDom();
          if (dragType === 'group') {
            const arr = this._editingPreset.groups;
            const [moved] = arr.splice(srcIndex, 1);
            arr.splice(targetIndex, 0, moved);
          } else {
            const arr = this._editingPreset.groups[srcGIdx]?.intervals;
            if (arr) {
              const [moved] = arr.splice(srcIndex, 1);
              arr.splice(targetIndex, 0, moved);
            }
          }
          this._renderEditorModal();
        }
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onUp, { once: true });
      window.addEventListener('pointercancel', onUp, { once: true });
    };

    backdrop.onclick = (e) => {
      if (e.target === backdrop) {
        this._closeEditor();
        return;
      }

      if (!e.target.closest('.it-color-picker')) {
        backdrop.querySelectorAll('[data-it-role="color-popover"]').forEach((pop) => {
          pop.classList.add('it-hidden');
        });
      }

      const btn = e.target.closest('[data-it-editor-action]');
      if (!btn) return;

      const action = btn.dataset.itEditorAction;
      const grpEl = btn.closest('.it-group-card');
      const subEl = btn.closest('.it-subcard');
      const gIdx = grpEl ? parseInt(grpEl.dataset.itGidx, 10) : -1;
      const sIdx = subEl ? parseInt(subEl.dataset.itSidx, 10) : -1;

      if (action === 'toggle-color-pop') {
        const currentPop = subEl?.querySelector('[data-it-role="color-popover"]');
        const wasHidden = currentPop?.classList.contains('it-hidden');
        backdrop.querySelectorAll('[data-it-role="color-popover"]').forEach((pop) => {
          pop.classList.add('it-hidden');
        });
        if (currentPop && wasHidden) {
          currentPop.classList.remove('it-hidden');
        }
        return;
      }

      if (action === 'pick-color') {
        const newColor = btn.dataset.itColor;
        const hiddenInput = subEl?.querySelector('[data-it-field="color"]');
        const dot = subEl?.querySelector('[data-it-role="color-dot"]');
        if (hiddenInput) hiddenInput.value = newColor;
        if (dot) dot.style.background = newColor;
        if (subEl) subEl.style.setProperty('--it-sub-color', newColor);
        if (grpEl && sIdx === 0) {
          grpEl.style.setProperty('--it-group-accent', newColor);
        }
        subEl?.querySelectorAll('.it-swatch').forEach((sw) => {
          sw.classList.toggle('it-swatch-active', sw.dataset.itColor === newColor);
        });
        subEl?.querySelector('[data-it-role="color-popover"]')?.classList.add('it-hidden');
        return;
      }

      this._syncEditorInputsFromDom();

      switch (action) {
        case 'close':
          this._closeEditor();
          break;
        case 'preview-start-sound': {
          const item = this._editingPreset.groups?.[gIdx]?.intervals?.[sIdx];
          if (item && item.startSoundId && item.startSoundId !== 'none') {
            this._audio.unlock();
            this._audio.playSound(item.startSoundId);
          }
          break;
        }
        case 'preview-sound': {
          const item = this._editingPreset.groups?.[gIdx]?.intervals?.[sIdx];
          if (item) {
            this._audio.unlock();
            this._audio.playSound(item.soundId);
          }
          break;
        }
        case 'group-repeat-dec': {
          const grp = this._editingPreset.groups?.[gIdx];
          if (grp) {
            grp.repeatCount = Math.max(1, (parseInt(grp.repeatCount, 10) || 1) - 1);
            this._renderEditorModal();
          }
          break;
        }
        case 'group-repeat-inc': {
          const grp = this._editingPreset.groups?.[gIdx];
          if (grp) {
            grp.repeatCount = Math.min(99, (parseInt(grp.repeatCount, 10) || 1) + 1);
            this._renderEditorModal();
          }
          break;
        }
        case 'add-sub-interval': {
          const grp = this._editingPreset.groups?.[gIdx];
          if (grp) {
            const nextColor = COLOR_OPTIONS[grp.intervals.length % COLOR_OPTIONS.length].value;
            grp.intervals.push({
              id: `int_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
              label: '新子間隔',
              durationSec: 30,
              color: nextColor,
              soundId: 'beep_short',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            });
            this._renderEditorModal();
          }
          break;
        }
        case 'remove-sub-interval': {
          const grp = this._editingPreset.groups?.[gIdx];
          if (!grp || sIdx < 0) break;
          if (grp.intervals.length > 1) {
            grp.intervals.splice(sIdx, 1);
            this._renderEditorModal();
          } else if (this._editingPreset.groups.length > 1) {
            this._editingPreset.groups.splice(gIdx, 1);
            this._renderEditorModal();
          }
          break;
        }
        case 'add-group': {
          const nextColor =
            COLOR_OPTIONS[this._editingPreset.groups.length % COLOR_OPTIONS.length].value;
          const now = Date.now();
          this._editingPreset.groups.push({
            id: `grp_${now}_${Math.random().toString(36).slice(2, 5)}`,
            repeatCount: 1,
            intervals: [
              {
                id: `int_${now}_${Math.random().toString(36).slice(2, 5)}`,
                label: '新間隔',
                durationSec: 30,
                color: nextColor,
                soundId: 'beep_short',
                enableTickEverySec: false,
                enableCountdownBeep: true,
              },
            ],
          });
          this._renderEditorModal();
          break;
        }
        case 'remove-group': {
          if (this._editingPreset.groups.length > 1 && gIdx >= 0) {
            this._editingPreset.groups.splice(gIdx, 1);
            this._renderEditorModal();
          }
          break;
        }
        case 'delete-preset':
          this._presets = this._presets.filter((item) => item.id !== this._editingPreset.id);
          if (this._presets.length === 0) {
            this._presets = createDefaultPresets().map((x) => ensurePresetGroups(x));
          }
          this._storage.savePresets(this._presets);
          this._activePresetId = this._presets[0].id;
          this._closeEditor();
          this._loadActivePreset();
          break;
        case 'save': {
          const finalized = ensurePresetGroups(this._editingPreset);
          if (this._isNewPreset) {
            this._presets.push(finalized);
          } else {
            const targetIdx = this._presets.findIndex((x) => x.id === finalized.id);
            if (targetIdx >= 0) {
              this._presets[targetIdx] = finalized;
            } else {
              this._presets.push(finalized);
            }
          }
          this._storage.savePresets(this._presets);
          this._activePresetId = finalized.id;
          this._closeEditor();
          this._loadActivePreset();
          break;
        }
      }
    };
  }

  /* ==================== 自訂音效管理 Modal ==================== */

  _openAudioModal() {
    this._showAudioModal = true;
    this._renderAudioModal();
    this._els.audioBackdrop.classList.remove('it-hidden');
  }

  _closeAudioModal() {
    this._showAudioModal = false;
    this._els.audioBackdrop.classList.add('it-hidden');
    this._els.audioBackdrop.innerHTML = '';
  }

  _renderAudioModal() {
    const listHtml =
      this._customAudios.length === 0
        ? '<p class="it-empty-text">尚未上傳任何自訂音檔。支援 MP3、WAV、M4A、OGG 等格式，將儲存於本地 IndexedDB。</p>'
        : this._customAudios
            .map(
              (a) => `
          <div class="it-audio-item" data-it-audio-id="${escapeHtml(a.id)}">
            <span class="it-audio-name">${escapeHtml(a.name)}</span>
            <div class="it-audio-actions">
              <button type="button" class="it-btn it-btn-ghost it-btn-sm" data-it-audio-action="preview">試聽</button>
              <button type="button" class="it-btn it-btn-danger it-btn-sm" data-it-audio-action="delete">刪除</button>
            </div>
          </div>
        `
            )
            .join('');

    this._els.audioBackdrop.innerHTML = `
      <div class="it-modal" role="dialog" aria-modal="true" aria-label="自訂音效管理">
        <div class="it-modal-header">
          <h2 class="it-modal-title">自訂音效管理 (IndexedDB)</h2>
          <button type="button" class="it-btn it-btn-ghost it-btn-sm" data-it-audio-action="close">✕</button>
        </div>
        <div class="it-modal-body">
          <div class="it-upload-box">
            <label class="it-btn it-btn-primary" for="it-audio-upload">＋ 上傳音檔 (MP3 / WAV)</label>
            <input id="it-audio-upload" type="file" accept="audio/*" class="it-hidden" data-it-role="audio-file-input" />
          </div>
          <div class="it-audio-list">${listHtml}</div>
        </div>
        <div class="it-modal-footer">
          <span></span>
          <button type="button" class="it-btn it-btn-secondary" data-it-audio-action="close">完成</button>
        </div>
      </div>
    `;

    this._bindAudioModalEvents();
  }

  _bindAudioModalEvents() {
    const backdrop = this._els.audioBackdrop;
    const fileInput = backdrop.querySelector('[data-it-role="audio-file-input"]');

    if (fileInput) {
      fileInput.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          await this._storage.saveCustomAudio(file);
          await this._refreshCustomAudios();
        } catch (err) {
          alert(`上傳音檔失敗：${err.message}`);
        }
      };
    }

    backdrop.onclick = async (e) => {
      if (e.target === backdrop) {
        this._closeAudioModal();
        return;
      }

      const btn = e.target.closest('[data-it-audio-action]');
      if (!btn) return;

      const action = btn.dataset.itAudioAction;
      const item = btn.closest('[data-it-audio-id]');
      const audioId = item?.dataset.itAudioId;

      switch (action) {
        case 'close':
          this._closeAudioModal();
          break;
        case 'preview':
          if (audioId) {
            this._audio.unlock();
            this._audio.playSound(audioId);
          }
          break;
        case 'delete':
          if (audioId) {
            await this._storage.deleteCustomAudio(audioId);
            this._audio.invalidateCache(audioId);
            await this._refreshCustomAudios();
          }
          break;
      }
    };
  }
}
