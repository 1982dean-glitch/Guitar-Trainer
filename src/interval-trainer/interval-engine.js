/**
 * interval-engine.js
 * Guitar Trainer — 音程互動練習純邏輯引擎（無 DOM 依賴）
 * 負責：12 音程定義、6 弦標準調弦座標、範圍防呆出題演算法、預設設定正規化
 */

export const INTERVAL_DEFS = [
  { id: 'm2', semitones: 1, shortName: 'm2', fullName: 'Minor 2nd' },
  { id: 'M2', semitones: 2, shortName: 'M2', fullName: 'Major 2nd' },
  { id: 'm3', semitones: 3, shortName: 'm3', fullName: 'Minor 3rd' },
  { id: 'M3', semitones: 4, shortName: 'M3', fullName: 'Major 3rd' },
  { id: 'P4', semitones: 5, shortName: 'P4', fullName: 'Perfect 4th' },
  { id: 'TT', semitones: 6, shortName: 'TT', fullName: 'Tritone' },
  { id: 'P5', semitones: 7, shortName: 'P5', fullName: 'Perfect 5th' },
  { id: 'm6', semitones: 8, shortName: 'm6', fullName: 'Minor 6th' },
  { id: 'M6', semitones: 9, shortName: 'M6', fullName: 'Major 6th' },
  { id: 'm7', semitones: 10, shortName: 'm7', fullName: 'Minor 7th' },
  { id: 'M7', semitones: 11, shortName: 'M7', fullName: 'Major 7th' },
  { id: 'P8', semitones: 12, shortName: 'P8', fullName: 'Octave' }
];

export const INTERVAL_MAP = Object.fromEntries(INTERVAL_DEFS.map((d) => [d.id, d]));

export const INTERVAL_PRESETS = {
  major: {
    id: 'major',
    label: '大調音階組',
    ids: ['M2', 'M3', 'P4', 'P5', 'M6', 'M7', 'P8']
  },
  starter: {
    id: 'starter',
    label: '骨幹入門組',
    ids: ['m3', 'M3', 'P5', 'P8']
  },
  all: {
    id: 'all',
    label: '全 12 音程',
    ids: INTERVAL_DEFS.map((d) => d.id)
  }
};

export const INTERVAL_MODES = [
  { id: 'prompt', label: '看題手動', shortLabel: '看題', desc: '看音程與基準音 → 模唱並彈奏 → 揭曉核對' },
  { id: 'auto', label: '節拍自動', shortLabel: '節拍', desc: '跟隨節拍器自動出題 → 留白唱彈 → 自動揭曉' },
  { id: 'ear', label: '聽音找音', shortLabel: '聽音', desc: '聽雙音 → 模唱並於指板或吉他找出音程' }
];

// 標準 6 弦調弦（視覺由上至下：1 弦 E4 → 6 弦 E2）
export const STANDARD_STRINGS = [
  { stringNumber: 1, openMidi: 64, label: '1E', shortLabel: 'E', gauge: 1.35 },
  { stringNumber: 2, openMidi: 59, label: '2B', shortLabel: 'B', gauge: 1.75 },
  { stringNumber: 3, openMidi: 55, label: '3G', shortLabel: 'G', gauge: 2.2 },
  { stringNumber: 4, openMidi: 50, label: '4D', shortLabel: 'D', gauge: 2.75 },
  { stringNumber: 5, openMidi: 45, label: '5A', shortLabel: 'A', gauge: 3.35 },
  { stringNumber: 6, openMidi: 40, label: '6E', shortLabel: 'E', gauge: 4.0 }
];

const SHARP_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const NATURAL_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);

export function midiToNoteName(midi, includeOctave = false) {
  const pc = ((midi % 12) + 12) % 12;
  const name = SHARP_NAMES[pc];
  if (!includeOctave) return name;
  const octave = Math.floor(midi / 12) - 1;
  return `${name}${octave}`;
}

export function isNaturalMidi(midi) {
  const pc = ((midi % 12) + 12) % 12;
  return NATURAL_PCS.has(pc);
}

export function createDefaultIntervalConfig() {
  return {
    mode: 'prompt',
    strings: [1, 2, 3, 4, 5, 6],
    minFret: 0,
    maxFret: 4,
    naturalOnly: true,
    direction: 'up', // 'up' | 'down' | 'both'
    selectedIntervals: [...INTERVAL_PRESETS.major.ids],
    showNoteNames: true,
    revealPlayStyle: 'melodic-harmonic', // 'melodic' | 'harmonic' | 'melodic-harmonic'
    autoBpm: 72,
    autoThinkBars: 1 // 1 | 2
  };
}

export function sanitizeIntervalConfig(raw) {
  const base = createDefaultIntervalConfig();
  if (!raw || typeof raw !== 'object') return base;

  const validModes = INTERVAL_MODES.map((m) => m.id);
  const mode = validModes.includes(raw.mode) ? raw.mode : base.mode;

  const rawStrings = Array.isArray(raw.strings)
    ? Array.from(
        new Set(
          raw.strings
            .map((n) => Math.floor(Number(n)))
            .filter((n) => n >= 1 && n <= 6)
        )
      ).sort((a, b) => a - b)
    : [];
  const strings = rawStrings.length > 0 ? rawStrings : base.strings;

  const minFret = Math.max(0, Math.min(14, Math.floor(Number(raw.minFret) || 0)));
  const maxFretRaw = Number.isFinite(Number(raw.maxFret)) ? Math.floor(Number(raw.maxFret)) : base.maxFret;
  const maxFret = Math.max(minFret + 1, Math.min(15, maxFretRaw));

  const validIntervalIds = new Set(INTERVAL_DEFS.map((d) => d.id));
  const rawIntervals = Array.isArray(raw.selectedIntervals)
    ? Array.from(new Set(raw.selectedIntervals.filter((id) => validIntervalIds.has(id))))
    : [];
  const selectedIntervals = rawIntervals.length > 0 ? rawIntervals : base.selectedIntervals;

  const direction = ['up', 'down', 'both'].includes(raw.direction) ? raw.direction : base.direction;
  const revealPlayStyle = ['melodic', 'harmonic', 'melodic-harmonic'].includes(raw.revealPlayStyle)
    ? raw.revealPlayStyle
    : base.revealPlayStyle;

  const autoBpm = Math.max(40, Math.min(160, Math.round(Number(raw.autoBpm) || base.autoBpm)));
  const autoThinkBars = Number(raw.autoThinkBars) === 2 ? 2 : 1;

  return {
    mode,
    strings,
    minFret,
    maxFret,
    naturalOnly: typeof raw.naturalOnly === 'boolean' ? raw.naturalOnly : base.naturalOnly,
    direction,
    selectedIntervals,
    showNoteNames: typeof raw.showNoteNames === 'boolean' ? raw.showNoteNames : base.showNoteNames,
    revealPlayStyle,
    autoBpm,
    autoThinkBars
  };
}

/**
 * 列出目前選定弦組與格數範圍內的所有指板音位
 */
export function collectRangePositions(config) {
  const stringSet = new Set(config.strings);
  const positions = [];
  for (const str of STANDARD_STRINGS) {
    if (!stringSet.has(str.stringNumber)) continue;
    for (let fret = config.minFret; fret <= config.maxFret; fret += 1) {
      const midi = str.openMidi + fret;
      if (config.naturalOnly && !isNaturalMidi(midi)) continue;
      positions.push({
        stringNumber: str.stringNumber,
        fret,
        midi,
        noteName: midiToNoteName(midi, false),
        noteNameOctave: midiToNoteName(midi, true)
      });
    }
  }
  return positions;
}

/**
 * 產生符合選定範圍與條件的音程題目
 */
export function generateIntervalQuestion(config, prevQuestion = null) {
  const allPositions = collectRangePositions(config);
  if (allPositions.length < 2) {
    return {
      ok: false,
      reason: '目前選定的弦組與格數範圍內可用音符不足，請放寬範圍。'
    };
  }

  // 依 MIDI 分組，快速反查目標音在選定範圍內的所有把位
  const byMidi = new Map();
  for (const pos of allPositions) {
    if (!byMidi.has(pos.midi)) byMidi.set(pos.midi, []);
    byMidi.get(pos.midi).push(pos);
  }

  const directions = config.direction === 'both' ? ['up', 'down'] : [config.direction];
  const candidates = [];

  for (const rootPos of allPositions) {
    for (const intervalId of config.selectedIntervals) {
      const def = INTERVAL_MAP[intervalId];
      if (!def) continue;
      for (const dir of directions) {
        const delta = dir === 'up' ? def.semitones : -def.semitones;
        const targetMidi = rootPos.midi + delta;
        const targets = byMidi.get(targetMidi);
        if (!targets || targets.length === 0) continue;

        candidates.push({
          rootPos,
          targetMidi,
          targetPositions: targets,
          interval: def,
          direction: dir
        });
      }
    }
  }

  if (candidates.length === 0) {
    return {
      ok: false,
      reason: '目前勾選的音程在此把位與弦組範圍內沒有可彈奏的組合，請擴大格數或增加弦數。'
    };
  }

  // 盡量避免連續兩題抽到完全相同的基準音與音程
  let pool = candidates;
  if (prevQuestion && candidates.length > 1) {
    const filtered = candidates.filter(
      (c) =>
        !(
          c.rootPos.midi === prevQuestion.rootPos.midi &&
          c.interval.id === prevQuestion.interval.id &&
          c.direction === prevQuestion.direction
        )
    );
    if (filtered.length > 0) {
      pool = filtered;
    }
  }

  const picked = pool[Math.floor(Math.random() * pool.length)];

  return {
    ok: true,
    question: {
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      rootPos: picked.rootPos,
      targetMidi: picked.targetMidi,
      targetNoteName: midiToNoteName(picked.targetMidi, false),
      targetNoteNameOctave: midiToNoteName(picked.targetMidi, true),
      targetPositions: picked.targetPositions,
      interval: picked.interval,
      direction: picked.direction,
      revealed: false,
      userAnswer: null // { correct: boolean, intervalId?: string, pos?: { stringNumber, fret } }
    }
  };
}
