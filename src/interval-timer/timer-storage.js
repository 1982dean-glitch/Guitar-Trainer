/**
 * timer-storage.js
 * 負責自訂間隔計時器的資料持久化：
 * 1. localStorage（前綴 gt_interval_）：儲存 Preset 清單與目前選中的 Preset ID。
 * 2. IndexedDB（資料庫 gt_interval_audio_db）：儲存使用者上傳的自訂音檔，不佔用 localStorage 配額。
 */

export const STORAGE_KEYS = {
  PRESETS: 'gt_interval_presets_v1',
  ACTIVE_PRESET_ID: 'gt_interval_active_id_v1',
  WARMUP_DEFAULT_VER: 'gt_interval_warmup_ver_v1',
};
const CURRENT_WARMUP_DEFAULT_VER = '20261219_v1';

export const AUDIO_DB_NAME = 'gt_interval_audio_db';
export const AUDIO_DB_VERSION = 1;
export const AUDIO_STORE_NAME = 'audio_files';

export function flattenGroupsToIntervals(groups) {
  if (!Array.isArray(groups)) return [];
  const flat = [];
  groups.forEach((grp, gIdx) => {
    const rep = Math.max(1, parseInt(grp?.repeatCount, 10) || 1);
    const items = Array.isArray(grp?.intervals) ? grp.intervals : [];
    for (let r = 1; r <= rep; r++) {
      items.forEach((item, iIdx) => {
        const baseLabel = item.label ?? item.name ?? '間隔';
        flat.push({
          ...item,
          id: `${item.id || `int_${gIdx}_${iIdx}`}_r${r}`,
          label: rep > 1 ? `${baseLabel} (${r}/${rep})` : baseLabel,
          durationSec: Math.max(1, Number(item.durationSec ?? item.duration) || 1),
          startSoundId: item.startSoundId || 'none',
          soundId: item.soundId || 'woodblock',
          enableTickEverySec: false,
          enableCountdownBeep:
            item.enableCountdownBeep !== undefined ? Boolean(item.enableCountdownBeep) : true,
        });
      });
    }
  });
  return flat;
}

export function ensurePresetGroups(preset) {
  if (!preset || typeof preset !== 'object') return preset;
  if (Array.isArray(preset.groups) && preset.groups.length > 0) {
    const normalizedGroups = preset.groups.map((grp, gIdx) => ({
      id: grp.id || `grp_${Date.now()}_${gIdx}`,
      repeatCount: Math.max(1, parseInt(grp.repeatCount, 10) || 1),
      intervals: (grp.intervals || []).map((item, iIdx) => ({
        ...item,
        id: item.id || `int_${Date.now()}_${gIdx}_${iIdx}`,
        label: item.label ?? item.name ?? '間隔',
        durationSec: Math.max(1, Number(item.durationSec ?? item.duration) || 1),
        color: item.color || '#10b981',
        startSoundId: item.startSoundId || 'none',
        soundId: item.soundId || 'woodblock',
        enableTickEverySec: false,
        enableCountdownBeep:
          item.enableCountdownBeep !== undefined ? Boolean(item.enableCountdownBeep) : true,
      })),
    }));
    return {
      ...preset,
      groups: normalizedGroups,
      intervals: flattenGroupsToIntervals(normalizedGroups),
    };
  }

  // 向下相容舊資料：每個舊間隔轉成一張獨立群組卡片（預設重複 1 次）
  const legacyIntervals = (preset.intervals || []).map((item, idx) => ({
    ...item,
    id: item.id || `int_legacy_${idx}`,
    label: item.label ?? item.name ?? '間隔',
    durationSec: Math.max(1, Number(item.durationSec ?? item.duration) || 1),
    color: item.color || '#10b981',
    soundId: item.soundId || 'woodblock',
    enableTickEverySec: Boolean(item.enableTickEverySec),
    enableCountdownBeep:
      item.enableCountdownBeep !== undefined ? Boolean(item.enableCountdownBeep) : true,
  }));

  const groups = legacyIntervals.map((item, idx) => ({
    id: `grp_legacy_${idx}`,
    repeatCount: 1,
    intervals: [item],
  }));

  return {
    ...preset,
    groups,
    intervals: flattenGroupsToIntervals(groups),
  };
}

/**
 * 預設範例計時器清單
 */
export function createDefaultPresets() {
  return [
    {
      id: 'timer_chromatic_warmup',
      name: '熱身',
      repeatCount: 1,
      autoPauseBetween: false,
      groups: [
        {
          id: 'grp_warmup_1',
          repeatCount: 2,
          intervals: [
            {
              id: 'int_wu_1_1',
              label: '爬格子',
              durationSec: 60,
              startSoundId: 'bell_high',
              soundId: 'beep_short',
              color: '#10b981',
              enableTickEverySec: false,
              enableCountdownBeep: false,
            },
            {
              id: 'int_wu_1_2',
              label: 'Rest',
              durationSec: 15,
              startSoundId: 'bell_high',
              soundId: 'beep_short',
              color: '#3b82f6',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            },
          ],
        },
        {
          id: 'grp_warmup_2',
          repeatCount: 1,
          intervals: [
            {
              id: 'int_wu_2_1',
              label: '休息',
              durationSec: 30,
              startSoundId: 'bell_high',
              soundId: 'beep_short',
              color: '#f59e0b',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            },
            {
              id: 'int_wu_2_2',
              label: 'Rest',
              durationSec: 15,
              startSoundId: 'none',
              soundId: 'beep_short',
              color: '#3b82f6',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            },
          ],
        },
        {
          id: 'grp_warmup_3',
          repeatCount: 2,
          intervals: [
            {
              id: 'int_wu_3_1',
              label: '跨弦伸展',
              durationSec: 60,
              startSoundId: 'bell_high',
              soundId: 'beep_short',
              color: '#f59e0b',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            },
            {
              id: 'int_wu_3_2',
              label: 'Rest',
              durationSec: 15,
              startSoundId: 'bell_high',
              soundId: 'beep_short',
              color: '#3b82f6',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            },
          ],
        },
        {
          id: 'grp_warmup_4',
          repeatCount: 1,
          intervals: [
            {
              id: 'int_wu_4_1',
              label: '休息',
              durationSec: 30,
              startSoundId: 'bell_high',
              soundId: 'beep_short',
              color: '#3b82f6',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            },
          ],
        },
        {
          id: 'grp_warmup_5',
          repeatCount: 3,
          intervals: [
            {
              id: 'int_wu_5_1',
              label: '指型',
              durationSec: 70,
              startSoundId: 'bell_high',
              soundId: 'beep_short',
              color: '#ec4899',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            },
            {
              id: 'int_wu_5_2',
              label: 'Rest',
              durationSec: 20,
              startSoundId: 'bell_high',
              soundId: 'beep_short',
              color: '#3b82f6',
              enableTickEverySec: false,
              enableCountdownBeep: true,
            },
          ],
        },
      ],
      intervals: [],
    },
    {
      id: 'timer_triad_close_voicings',
      name: '三和弦 Close Voicings 視譜',
      repeatCount: 6,
      autoPauseBetween: true,
      intervals: [
        {
          id: 'int_tc_1',
          label: '確認弦組與根音位置',
          durationSec: 15,
          soundId: 'drumstick',
          color: '#3b82f6',
          enableTickEverySec: false,
          enableCountdownBeep: true,
        },
        {
          id: 'int_tc_2',
          label: '四大三和弦上下行轉換',
          durationSec: 90,
          soundId: 'bell_high',
          color: '#10b981',
          enableTickEverySec: false,
          enableCountdownBeep: true,
        },
        {
          id: 'int_tc_3',
          label: '換把位與休息緩衝',
          durationSec: 20,
          soundId: 'beep_short',
          color: '#f59e0b',
          enableTickEverySec: false,
          enableCountdownBeep: true,
        },
      ],
    },
    {
      id: 'timer_improv_solo_loop',
      name: '即興 Solo 循環 (問答樂句)',
      repeatCount: 5,
      autoPauseBetween: false,
      intervals: [
        {
          id: 'int_is_1',
          label: '低音弦動機 (Statement)',
          durationSec: 30,
          soundId: 'drumstick',
          color: '#8b5cf6',
          enableTickEverySec: false,
          enableCountdownBeep: true,
        },
        {
          id: 'int_is_2',
          label: '高音弦回應 (Answer)',
          durationSec: 30,
          soundId: 'bell_high',
          color: '#ec4899',
          enableTickEverySec: false,
          enableCountdownBeep: true,
        },
        {
          id: 'int_is_3',
          label: '自由推弦與留白',
          durationSec: 30,
          soundId: 'beep_short',
          color: '#10b981',
          enableTickEverySec: false,
          enableCountdownBeep: true,
        },
      ],
    },
    {
      id: 'timer_speed_burst',
      name: '速度爆發間歇 (交替撥弦)',
      repeatCount: 8,
      autoPauseBetween: true,
      intervals: [
        {
          id: 'int_sb_1',
          label: '極限速度爆發 (Burst)',
          durationSec: 15,
          soundId: 'bell_high',
          color: '#ef4444',
          enableTickEverySec: false,
          enableCountdownBeep: true,
        },
        {
          id: 'int_sb_2',
          label: '降速放鬆確認顆粒感',
          durationSec: 30,
          soundId: 'woodblock',
          color: '#10b981',
          enableTickEverySec: false,
          enableCountdownBeep: true,
        },
      ],
    },
  ];
}

export class TimerStorage {
  constructor() {
    this._dbPromise = null;
  }

  /**
   * 讀取所有 Preset；若尚未有任何資料，則寫入並回傳預設範例計時器。
   */
  loadPresets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PRESETS);
      if (!raw) {
        const defaults = createDefaultPresets().map((p) => ensurePresetGroups(p));
        this.savePresets(defaults);
        localStorage.setItem(STORAGE_KEYS.WARMUP_DEFAULT_VER, CURRENT_WARMUP_DEFAULT_VER);
        return defaults;
      }
      const parsed = JSON.parse(raw);
      if (
        !Array.isArray(parsed) ||
        parsed.length === 0 ||
        (parsed.length === 1 && parsed[0]?.id === 'preset_crawler_warmup')
      ) {
        const defaults = createDefaultPresets().map((p) => ensurePresetGroups(p));
        this.savePresets(defaults);
        localStorage.setItem(STORAGE_KEYS.WARMUP_DEFAULT_VER, CURRENT_WARMUP_DEFAULT_VER);
        return defaults;
      }

      let normalized = parsed.map((preset) => ensurePresetGroups(preset));
      if (localStorage.getItem(STORAGE_KEYS.WARMUP_DEFAULT_VER) !== CURRENT_WARMUP_DEFAULT_VER) {
        const latestWarmup = ensurePresetGroups(createDefaultPresets()[0]);
        const idx = normalized.findIndex((p) => p.id === latestWarmup.id);
        if (idx >= 0) {
          normalized[idx] = latestWarmup;
        } else {
          normalized.unshift(latestWarmup);
        }
        this.savePresets(normalized);
        localStorage.setItem(STORAGE_KEYS.WARMUP_DEFAULT_VER, CURRENT_WARMUP_DEFAULT_VER);
      }
      // 確保既有資料皆補齊 groups 與 enableTickEverySec / enableCountdownBeep 預設欄位
      return normalized;
    } catch (err) {
      console.warn('[IntervalTimer] 讀取 localStorage 失敗，使用預設值:', err);
      return createDefaultPresets();
    }
  }

  /**
   * 儲存所有 Preset 至 localStorage
   */
  savePresets(presets) {
    try {
      localStorage.setItem(STORAGE_KEYS.PRESETS, JSON.stringify(presets));
    } catch (err) {
      console.error('[IntervalTimer] 寫入 localStorage 失敗:', err);
    }
  }

  /**
   * 取得上次選中的 Preset ID
   */
  loadActivePresetId() {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_PRESET_ID);
    } catch {
      return null;
    }
  }

  /**
   * 儲存目前選中的 Preset ID
   */
  saveActivePresetId(id) {
    try {
      if (id) {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_PRESET_ID, id);
      } else {
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_PRESET_ID);
      }
    } catch (err) {
      console.error('[IntervalTimer] 儲存 activePresetId 失敗:', err);
    }
  }

  /**
   * 開啟或取得 IndexedDB 連線
   */
  _openAudioDB() {
    if (this._dbPromise) return this._dbPromise;

    this._dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('此瀏覽器不支援 IndexedDB'));
        return;
      }

      const request = indexedDB.open(AUDIO_DB_NAME, AUDIO_DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(AUDIO_STORE_NAME)) {
          db.createObjectStore(AUDIO_STORE_NAME, { keyPath: 'id' });
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('開啟 IndexedDB 失敗'));
    });

    return this._dbPromise;
  }

  /**
   * 儲存使用者上傳的自訂音檔至 IndexedDB
   * @param {File} file
   * @returns {Promise<{id: string, name: string, type: string, createdAt: number}>}
   */
  async saveCustomAudio(file) {
    const db = await this._openAudioDB();
    const arrayBuffer = await file.arrayBuffer();
    const id = `custom:${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const record = {
      id,
      name: file.name,
      type: file.type || 'audio/mpeg',
      data: arrayBuffer,
      createdAt: Date.now(),
    };

    return new Promise((resolve, reject) => {
      const tx = db.transaction(AUDIO_STORE_NAME, 'readwrite');
      const store = tx.objectStore(AUDIO_STORE_NAME);
      const req = store.put(record);

      req.onsuccess = () => {
        resolve({
          id: record.id,
          name: record.name,
          type: record.type,
          createdAt: record.createdAt,
        });
      };
      req.onerror = () => reject(req.error || new Error('儲存自訂音檔失敗'));
    });
  }

  /**
   * 列出所有已儲存的自訂音檔（僅回傳中繼資料，不含二進位資料）
   * @returns {Promise<Array<{id: string, name: string, type: string, createdAt: number}>>}
   */
  async listCustomAudios() {
    try {
      const db = await this._openAudioDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(AUDIO_STORE_NAME, 'readonly');
        const store = tx.objectStore(AUDIO_STORE_NAME);
        const req = store.getAll();

        req.onsuccess = () => {
          const rows = (req.result || []).map((item) => ({
            id: item.id,
            name: item.name,
            type: item.type,
            createdAt: item.createdAt,
          }));
          rows.sort((a, b) => b.createdAt - a.createdAt);
          resolve(rows);
        };
        req.onerror = () => reject(req.error);
      });
    } catch (err) {
      console.warn('[IntervalTimer] 列出自訂音檔失敗:', err);
      return [];
    }
  }

  /**
   * 依 ID 取得自訂音檔完整資料（含 ArrayBuffer）
   * @param {string} id
   */
  async getCustomAudio(id) {
    const db = await this._openAudioDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(AUDIO_STORE_NAME, 'readonly');
      const store = tx.objectStore(AUDIO_STORE_NAME);
      const req = store.get(id);

      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  /**
   * 刪除指定的自訂音檔
   * @param {string} id
   */
  async deleteCustomAudio(id) {
    const db = await this._openAudioDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(AUDIO_STORE_NAME, 'readwrite');
      const store = tx.objectStore(AUDIO_STORE_NAME);
      const req = store.delete(id);

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }
}
