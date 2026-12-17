/**
 * timer-bridge.js
 * 將獨立的間隔計時器模組無痛掛載至 Guitar Trainer 主畫面底部 Dock，
 * 並管理頂部「⏱️ 計時器」切換按鈕的顯示/隱藏與單一 AudioContext 注入。
 *
 * 關鍵防衝突保證：
 * - 不改動既有和弦練習邏輯、樂譜顯示與 CSS 基礎樣式。
 * - 不監聽任何全域鍵盤／踏板／MIDI 事件（純觸控操作）。
 * - 收合面板時僅切換 CSS class（.is-collapsed），絕不銷毀或暫停 TimerEngine，
 *   計時器於背景持續倒數並正常發聲，再次展開時畫面與進度完全同步。
 * - 共用 MetronomeEngine 唯一的 AudioContext 實例，避免 iPad Safari 音訊衝突。
 */

import { IntervalTimerUI } from './timer-ui.js';
import { TIMER_STATES } from './timer-engine.js';

const PANEL_OPEN_STORAGE_KEY = 'gt_interval_panel_open_v1';

function formatShortMs(ms) {
  const totalSec = Math.ceil(Math.max(0, ms) / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function loadSavedOpenState() {
  try {
    return localStorage.getItem(PANEL_OPEN_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function saveOpenState(isOpen) {
  try {
    localStorage.setItem(PANEL_OPEN_STORAGE_KEY, isOpen ? '1' : '0');
  } catch {
    // 忽略儲存空間受限例外
  }
}

function mountIntervalTimer() {
  const dockEl = document.getElementById('interval-timer-dock');
  const mountEl = document.getElementById('interval-timer-mount');
  if (!dockEl || !mountEl) return;

  const toggleBtns = Array.from(document.querySelectorAll('[data-it-dock-toggle]'));
  const metronomeEngine = window.TriadTrainer?.MetronomeEngine || null;

  // 嘗試取得既有共用 AudioContext（並同時傳入 getter，確保點擊解鎖或鎖屏重建時皆共用同一實例）
  const getSharedAudioContext = (fromUserGesture = false) => {
    if (metronomeEngine && typeof metronomeEngine.getAudioContext === 'function') {
      return metronomeEngine.getAudioContext(fromUserGesture);
    }
    return null;
  };

  let initialAudioCtx = null;
  try {
    initialAudioCtx = getSharedAudioContext(false);
  } catch {
    initialAudioCtx = null;
  }

  let isPanelOpen = loadSavedOpenState();
  let lastSnapshot = null;

  function syncToggleButtons() {
    const state = lastSnapshot?.state || TIMER_STATES.IDLE;
    const isRunning = state === TIMER_STATES.RUNNING;
    const isWaiting = state === TIMER_STATES.WAITING_NEXT;
    const timeLabel = lastSnapshot ? formatShortMs(lastSnapshot.remainingMs) : '';

    toggleBtns.forEach((btn) => {
      btn.classList.toggle('it-panel-open', isPanelOpen);
      btn.classList.toggle('it-bg-running', isRunning);
      btn.classList.toggle('it-bg-waiting', isWaiting);
      btn.setAttribute('aria-expanded', isPanelOpen ? 'true' : 'false');
      btn.setAttribute('aria-pressed', isPanelOpen ? 'true' : 'false');

      const labelEl = btn.querySelector('.it-top-toggle-label');
      if (labelEl) {
        if (isWaiting) {
          labelEl.textContent = isPanelOpen ? `計時器 · 等待` : `⏸ ${timeLabel}`;
        } else if (isRunning) {
          labelEl.textContent = isPanelOpen ? '計時器' : timeLabel;
        } else {
          labelEl.textContent = isPanelOpen ? '隱藏計時' : '計時器';
        }
      }
    });
  }

  function setPanelOpen(nextOpen) {
    isPanelOpen = Boolean(nextOpen);
    dockEl.classList.toggle('is-collapsed', !isPanelOpen);
    dockEl.setAttribute('aria-hidden', isPanelOpen ? 'false' : 'true');
    document.body.classList.toggle('it-dock-open', isPanelOpen);
    saveOpenState(isPanelOpen);
    syncToggleButtons();
  }

  const timerUI = new IntervalTimerUI(mountEl, {
    audioContext: initialAudioCtx,
    getAudioContext: getSharedAudioContext,
    onStateChange: (snapshot) => {
      lastSnapshot = snapshot;
      syncToggleButtons();
    },
  });

  // 暴露實例於 window.TriadTrainer，讓 MetronomeEngine 重建 AudioContext 時可即時同步
  if (window.TriadTrainer) {
    window.TriadTrainer.intervalTimerUI = timerUI;
    window.TriadTrainer.toggleIntervalTimerPanel = () => setPanelOpen(!isPanelOpen);
  }

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // 順便沿用使用者手勢解鎖既有共用 AudioContext
      const ctx = getSharedAudioContext(true);
      if (ctx) {
        timerUI.setAudioContext(ctx);
      }
      setPanelOpen(!isPanelOpen);
    });
  });

  // 套用初始展開/收合狀態
  lastSnapshot = timerUI.getSnapshot();
  setPanelOpen(isPanelOpen);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountIntervalTimer, { once: true });
} else {
  mountIntervalTimer();
}
