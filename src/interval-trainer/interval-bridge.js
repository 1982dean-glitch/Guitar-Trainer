/**
 * interval-bridge.js
 * 將獨立的「🎵 音程」互動練習模組無痛掛載至 Guitar Trainer 主舞台（#view-intervals），
 * 透過 window.TriadTrainer 共用底座接入：
 *  - 全站唯一 AudioContext（MetronomeEngine.getAudioContext）
 *  - StateStore + CloudSyncAdapter（state.extensions.intervalTrainer 自動持久化與 Gist 同步）
 *  - 藍牙腳踏板 Layer 1（方案 A）與分頁生命週期路由
 *  - WakeLockManager 防休眠狀態查詢
 */

import { IntervalTrainerUI } from './interval-ui.js';

const TAB_ID = 'view-intervals';
const EXTENSION_KEY = 'intervalTrainer';

function mountIntervalTrainer() {
  const mountEl = document.getElementById('interval-trainer-mount');
  const api = window.TriadTrainer;
  if (!mountEl || !api) return;

  const metronomeEngine = api.MetronomeEngine || null;
  const getSharedAudioContext = (fromUserGesture = false) => {
    if (metronomeEngine && typeof metronomeEngine.getAudioContext === 'function') {
      return metronomeEngine.getAudioContext(fromUserGesture);
    }
    return null;
  };

  const trainerUI = new IntervalTrainerUI(mountEl, {
    getAudioContext: getSharedAudioContext,
    showToast: (msg) => {
      if (typeof api.showToast === 'function') {
        api.showToast(msg);
      }
    },
    onConfigSave: (nextConfig) => {
      if (api.inputModule && typeof api.inputModule.dispatchAction === 'function') {
        api.inputModule.dispatchAction('SET_EXTENSION_STATE', {
          key: EXTENSION_KEY,
          value: nextConfig,
          touchTimestamp: true
        });
      }
    }
  });

  // 載入初始設定
  const initState = api.StateStore?.getState?.();
  if (initState?.extensions?.[EXTENSION_KEY]) {
    trainerUI.loadConfig(initState.extensions[EXTENSION_KEY]);
  } else {
    trainerUI.loadConfig(null);
  }

  // 註冊到主程式共用分頁路由
  if (typeof api.registerTabModule === 'function') {
    api.registerTabModule(TAB_ID, {
      onEnter: (state) => trainerUI.onEnter(state),
      onLeave: () => trainerUI.onLeave(),
      onRender: (state) => trainerUI.onRender(state),
      onPedal: (switchKey, layer) => trainerUI.handlePedal(switchKey, layer),
      isAudioActive: () => trainerUI.isAudioActive()
    });
  }

  // 綁定視譜／和弦舞台快捷切換按鈕（若存在）
  document.querySelectorAll('[data-jump-intervals]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (api.inputModule && typeof api.inputModule.dispatchAction === 'function') {
        api.inputModule.dispatchAction('SET_ACTIVE_TAB', TAB_ID);
      }
    });
  });

  // 暴露實例供除錯與未來麥克風音準條模組掛載
  api.intervalTrainerUI = trainerUI;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountIntervalTrainer, { once: true });
} else {
  mountIntervalTrainer();
}
