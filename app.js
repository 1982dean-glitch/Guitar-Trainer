(() => {
  'use strict';

  /* ==========================================================================
   * 1. 樂理和弦計算引擎（MusicTheory）
   *    12 半音、五度圈、4 種三和弦、標準 6 弦調弦、Close Voicing 轉位演算法
   * ========================================================================== */
  const MusicTheory = (() => {
    const SHARP_NOTES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
    const FLAT_NOTES = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];

    const ROOT_OPTIONS = [
      { pc: 0, primary: 'C', alt: '', defaultAccidental: 'sharp' },
      { pc: 1, primary: 'C♯', alt: 'D♭', defaultAccidental: 'flat' },
      { pc: 2, primary: 'D', alt: '', defaultAccidental: 'sharp' },
      { pc: 3, primary: 'D♯', alt: 'E♭', defaultAccidental: 'flat' },
      { pc: 4, primary: 'E', alt: '', defaultAccidental: 'sharp' },
      { pc: 5, primary: 'F', alt: '', defaultAccidental: 'flat' },
      { pc: 6, primary: 'F♯', alt: 'G♭', defaultAccidental: 'sharp' },
      { pc: 7, primary: 'G', alt: '', defaultAccidental: 'sharp' },
      { pc: 8, primary: 'G♯', alt: 'A♭', defaultAccidental: 'flat' },
      { pc: 9, primary: 'A', alt: '', defaultAccidental: 'sharp' },
      { pc: 10, primary: 'A♯', alt: 'B♭', defaultAccidental: 'flat' },
      { pc: 11, primary: 'B', alt: '', defaultAccidental: 'sharp' }
    ];

    // 五度圈（順時針：自 12 點鐘方向 C 開始）
    const CIRCLE_OF_FIFTHS = [
      { pc: 0, majorLabel: 'C', minorLabel: 'Am' },
      { pc: 7, majorLabel: 'G', minorLabel: 'Em' },
      { pc: 2, majorLabel: 'D', minorLabel: 'Bm' },
      { pc: 9, majorLabel: 'A', minorLabel: 'F♯m' },
      { pc: 4, majorLabel: 'E', minorLabel: 'C♯m' },
      { pc: 11, majorLabel: 'B', minorLabel: 'G♯m' },
      { pc: 6, majorLabel: 'F♯/G♭', minorLabel: 'E♭m' },
      { pc: 1, majorLabel: 'D♭', minorLabel: 'B♭m' },
      { pc: 8, majorLabel: 'A♭', minorLabel: 'Fm' },
      { pc: 3, majorLabel: 'E♭', minorLabel: 'Cm' },
      { pc: 10, majorLabel: 'B♭', minorLabel: 'Gm' },
      { pc: 5, majorLabel: 'F', minorLabel: 'Dm' }
    ];

    const TRIAD_TYPES = {
      major: {
        id: 'major',
        nameEn: 'Major',
        nameZh: '大三和弦',
        symbol: '',
        formula: '1 - 3 - 5',
        intervals: [0, 4, 7],
        degrees: ['R', '3', '5'],
        roleNames: ['根音', '大三度', '完全五度']
      },
      minor: {
        id: 'minor',
        nameEn: 'Minor',
        nameZh: '小三和弦',
        symbol: 'm',
        formula: '1 - ♭3 - 5',
        intervals: [0, 3, 7],
        degrees: ['R', '♭3', '5'],
        roleNames: ['根音', '小三度', '完全五度']
      },
      diminished: {
        id: 'diminished',
        nameEn: 'Diminished',
        nameZh: '減三和弦',
        symbol: 'dim',
        formula: '1 - ♭3 - ♭5',
        intervals: [0, 3, 6],
        degrees: ['R', '♭3', '♭5'],
        roleNames: ['根音', '小三度', '減五度']
      },
      augmented: {
        id: 'augmented',
        nameEn: 'Augmented',
        nameZh: '增三和弦',
        symbol: 'aug',
        formula: '1 - 3 - ♯5',
        intervals: [0, 4, 8],
        degrees: ['R', '3', '♯5'],
        roleNames: ['根音', '大三度', '增五度']
      }
    };

    // 標準 6 弦調弦（視覺由上至下：第 1 弦高音 E4 → 第 6 弦低音 E2）
    const STANDARD_STRINGS = [
      { stringNumber: 1, openPc: 4, openMidi: 64, label: 'E', gauge: 1.35 },
      { stringNumber: 2, openPc: 11, openMidi: 59, label: 'B', gauge: 1.75 },
      { stringNumber: 3, openPc: 7, openMidi: 55, label: 'G', gauge: 2.2 },
      { stringNumber: 4, openPc: 2, openMidi: 50, label: 'D', gauge: 2.75 },
      { stringNumber: 5, openPc: 9, openMidi: 45, label: 'A', gauge: 3.35 },
      { stringNumber: 6, openPc: 4, openMidi: 40, label: 'E', gauge: 4.0 }
    ];

    // 4 組相鄰三弦組（弦號由小至大：[高音弦, 中音弦, 低音弦]）
    const STRING_SETS = {
      '1-2-3': { id: '1-2-3', label: '1-2-3 弦', strings: [1, 2, 3], orderIndex: 0 },
      '2-3-4': { id: '2-3-4', label: '2-3-4 弦', strings: [2, 3, 4], orderIndex: 1 },
      '3-4-5': { id: '3-4-5', label: '3-4-5 弦', strings: [3, 4, 5], orderIndex: 2 },
      '4-5-6': { id: '4-5-6', label: '4-5-6 弦', strings: [4, 5, 6], orderIndex: 3 }
    };

    const ALL_STRING_SET_IDS = ['1-2-3', '2-3-4', '3-4-5', '4-5-6'];

    // 依據最低音弦（弦號最大那一弦）的級數分類三和弦轉位
    const INVERSIONS = {
      root: {
        id: 'root',
        nameZh: '原位',
        fullLabel: '原位 (Root)',
        bassRole: 'root',
        order: ['root', 'third', 'fifth']
      },
      first: {
        id: 'first',
        nameZh: '第一轉位',
        fullLabel: '一轉 (1st Inv)',
        bassRole: 'third',
        order: ['third', 'fifth', 'root']
      },
      second: {
        id: 'second',
        nameZh: '第二轉位',
        fullLabel: '二轉 (2nd Inv)',
        bassRole: 'fifth',
        order: ['fifth', 'root', 'third']
      }
    };

    const INVERSION_LIST = [INVERSIONS.root, INVERSIONS.first, INVERSIONS.second];
    const ROLE_KEYS = ['root', 'third', 'fifth'];

    function resolveNoteName(pc, rootPc, triadTypeId, accidentalPref, roleIndex) {
      const normalized = ((pc % 12) + 12) % 12;
      if (accidentalPref === 'sharp') return SHARP_NOTES[normalized];
      if (accidentalPref === 'flat') return FLAT_NOTES[normalized];

      const rootMeta = ROOT_OPTIONS[rootPc];
      let useFlat = rootMeta.defaultAccidental === 'flat';

      if (triadTypeId === 'minor' || triadTypeId === 'diminished') {
        if ([1, 6, 8, 11, 4, 9].includes(rootPc)) {
          useFlat = false;
          if (triadTypeId === 'diminished' && roleIndex === 2 && [2, 4, 9].includes(rootPc)) {
            useFlat = true;
          }
        } else {
          useFlat = true;
        }
      } else if (triadTypeId === 'augmented') {
        if (roleIndex === 2 && [0, 2, 5, 7, 10].includes(rootPc)) {
          useFlat = false;
        }
      }

      return useFlat ? FLAT_NOTES[normalized] : SHARP_NOTES[normalized];
    }

    function buildTriad(rootPc, triadTypeId, accidentalPref = 'auto') {
      const safeRoot = ((Number(rootPc) || 0) % 12 + 12) % 12;
      const type = TRIAD_TYPES[triadTypeId] || TRIAD_TYPES.major;

      const tones = type.intervals.map((semitone, idx) => {
        const pc = (safeRoot + semitone) % 12;
        return {
          pc,
          role: ROLE_KEYS[idx],
          roleName: type.roleNames[idx],
          degree: type.degrees[idx],
          noteName: resolveNoteName(pc, safeRoot, type.id, accidentalPref, idx)
        };
      });

      const toneByPc = new Map(tones.map((t) => [t.pc, t]));
      const toneByRole = new Map(tones.map((t) => [t.role, t]));
      const rootName = tones[0].noteName;

      return {
        rootPc: safeRoot,
        rootName,
        type,
        displayName: `${rootName} ${type.nameEn}`,
        shortSymbol: `${rootName}${type.symbol}`,
        tones,
        toneByPc,
        toneByRole
      };
    }

    /**
     * 在指定相鄰三弦組中找出符合 Close Voicing（最大格數差 <= 5）的完整三音指型，
     * 並依最低音弦（弦號最大那一弦）的級數分類為原位 / 第一轉位 / 第二轉位。
     */
    function buildCloseVoicingsForSet(triad, stringSetId, totalFrets) {
      const setInfo = STRING_SETS[stringSetId];
      if (!setInfo) return [];

      // strings = [高音弦, 中音弦, 低音弦(弦號最大)]
      const [highNum, midNum, lowNum] = setInfo.strings;
      const highStr = STANDARD_STRINGS.find((s) => s.stringNumber === highNum);
      const midStr = STANDARD_STRINGS.find((s) => s.stringNumber === midNum);
      const lowStr = STANDARD_STRINGS.find((s) => s.stringNumber === lowNum);

      const shapes = [];

      INVERSION_LIST.forEach((inv) => {
        const lowTone = triad.toneByRole.get(inv.order[0]);
        const midTone = triad.toneByRole.get(inv.order[1]);
        const highTone = triad.toneByRole.get(inv.order[2]);

        for (let fLow = 0; fLow <= totalFrets; fLow++) {
          if ((lowStr.openPc + fLow) % 12 !== lowTone.pc) continue;

          // 由最低音弦嚴格往上堆疊最近的相鄰組成音（密集排列 Close Voicing）
          const midiLow = lowStr.openMidi + fLow;
          const deltaMid = ((midTone.pc - (midiLow % 12)) + 12) % 12;
          const midiMid = midiLow + deltaMid;
          const fMid = midiMid - midStr.openMidi;

          const deltaHigh = ((highTone.pc - (midiMid % 12)) + 12) % 12;
          const midiHigh = midiMid + deltaHigh;
          const fHigh = midiHigh - highStr.openMidi;

          if (fMid < 0 || fMid > totalFrets || fHigh < 0 || fHigh > totalFrets) continue;

          const frets = [fLow, fMid, fHigh];
          const minFret = Math.min(...frets);
          const maxFret = Math.max(...frets);

          // 演算法硬性要求：左手可按壓之密集排列（最大格數差 <= 5 格）
          if (maxFret - minFret > 5) continue;

          shapes.push({
            id: `${setInfo.id}-${inv.id}-${fLow}-${fMid}-${fHigh}`,
            stringSetId: setInfo.id,
            stringSetOrder: setInfo.orderIndex,
            inversion: inv,
            bassRole: lowTone.role,
            minFret,
            maxFret,
            avgFret: (fLow + fMid + fHigh) / 3,
            // 依低音弦 → 中音弦 → 高音弦排列，方便直接連成指型折線
            notes: [
              { stringNumber: lowStr.stringNumber, stringLabel: lowStr.label, fret: fLow, midi: midiLow, tone: lowTone },
              { stringNumber: midStr.stringNumber, stringLabel: midStr.label, fret: fMid, midi: midiMid, tone: midTone },
              { stringNumber: highStr.stringNumber, stringLabel: highStr.label, fret: fHigh, midi: midiHigh, tone: highTone }
            ]
          });
        }
      });

      return shapes;
    }

    /**
     * 依弦組、轉位與把位區間搜尋所有 Close Voicing 指型
     */
    function findCloseVoicings(triad, options) {
      const {
        stringSet = 'all',
        inversion = 'all',
        totalFrets = 15,
        minFret = 0,
        maxFret = totalFrets
      } = options;

      const targetSets = stringSet === 'all' ? ALL_STRING_SET_IDS : [stringSet];
      let shapes = [];

      targetSets.forEach((setId) => {
        shapes = shapes.concat(buildCloseVoicingsForSet(triad, setId, totalFrets));
      });

      // 依轉位篩選（以完整三音指型的最低音級數為準）
      if (inversion !== 'all' && INVERSIONS[inversion]) {
        shapes = shapes.filter((shape) => shape.inversion.id === inversion);
      }

      // 標記是否完整落在把位框選範圍內
      shapes.forEach((shape) => {
        shape.inFretRange = shape.minFret >= minFret && shape.maxFret <= maxFret;
      });

      // 依平均把位升冪排序（同把位則依弦組由高到低）
      shapes.sort(
        (a, b) =>
          a.avgFret - b.avgFret ||
          a.minFret - b.minFret ||
          a.stringSetOrder - b.stringSetOrder
      );

      shapes.forEach((shape, idx) => {
        shape.positionIndex = idx;
      });

      return shapes;
    }

    /**
     * 依行進方向建立 Close Voicings 練習序列：
     * - up / down / up-down：同三條弦橫向爬行（低→高、高→低、低→高→低）
     * - crossing：Crossing Board（選項 A：同把位區間內垂直跨 4-5-6 ↔ 3-4-5 ↔ 2-3-4 ↔ 1-2-3 弦）
     */
    function buildCrossingSequence(voicings, rangeMeta) {
      const CROSS_ORDER = ['4-5-6', '3-4-5', '2-3-4', '1-2-3'];
      const bySet = { '4-5-6': [], '3-4-5': [], '2-3-4': [], '1-2-3': [] };

      voicings.forEach((v, idx) => {
        if (bySet[v.stringSetId]) {
          bySet[v.stringSetId].push({ v, idx });
        }
      });

      const pickNearest = (list, anchorFret, maxDist = Infinity) => {
        let best = null;
        let bestDist = Infinity;
        for (const item of list) {
          const dist = Math.abs(item.v.avgFret - anchorFret);
          if (dist <= maxDist && dist < bestDist) {
            bestDist = dist;
            best = item;
          }
        }
        return best;
      };

      const isNarrowBox =
        rangeMeta &&
        Number.isFinite(rangeMeta.minFret) &&
        Number.isFinite(rangeMeta.maxFret) &&
        rangeMeta.maxFret - rangeMeta.minFret <= 7;

      const columns = [];

      if (isNarrowBox) {
        const anchorFret = (rangeMeta.minFret + rangeMeta.maxFret) / 2;
        const col = [];
        CROSS_ORDER.forEach((setId) => {
          const hit = pickNearest(bySet[setId], anchorFret);
          if (hit) col.push(hit);
        });
        if (col.length > 0) columns.push(col);
      } else {
        // 寬範圍／全指板時，逐把位區間建立垂直跨弦群組（每群組同把位由低音弦跨至高音弦）
        const anchorSetId =
          bySet['4-5-6'].length > 0
            ? '4-5-6'
            : CROSS_ORDER.find((id) => bySet[id].length > 0);

        if (anchorSetId) {
          const seenKeys = new Set();
          bySet[anchorSetId].forEach((baseItem) => {
            const anchorFret = baseItem.v.avgFret;
            const col = [];
            CROSS_ORDER.forEach((setId) => {
              const hit =
                setId === anchorSetId
                  ? baseItem
                  : pickNearest(bySet[setId], anchorFret, 3.6);
              if (hit) col.push(hit);
            });
            if (col.length > 0) {
              const key = col.map((c) => c.v.id).join('|');
              if (!seenKeys.has(key)) {
                seenKeys.add(key);
                columns.push(col);
              }
            }
          });
        }
      }

      if (columns.length === 0) return [];

      // 單一把位區間：垂直由低弦跨上高弦再折返回低弦（4-5-6 → 3-4-5 → 2-3-4 → 1-2-3 → 2-3-4 → 3-4-5）
      if (columns.length === 1) {
        const col = columns[0];
        const colIds = col.map((c) => c.v.id);
        const seq = col.map((c) => ({
          voicingIndex: c.idx,
          phase: 'cross-up',
          columnIndex: 0,
          columnCount: 1,
          columnVoicingIds: colIds
        }));
        for (let i = col.length - 2; i >= 1; i--) {
          seq.push({
            voicingIndex: col[i].idx,
            phase: 'cross-down',
            columnIndex: 0,
            columnCount: 1,
            columnVoicingIds: colIds
          });
        }
        return seq;
      }

      // 多個把位區間：依序完成每個把位的垂直跨弦（4-5-6 → 3-4-5 → 2-3-4 → 1-2-3）
      const seq = [];
      columns.forEach((col, colIdx) => {
        const colIds = col.map((c) => c.v.id);
        col.forEach((c) => {
          seq.push({
            voicingIndex: c.idx,
            phase: 'cross-up',
            columnIndex: colIdx,
            columnCount: columns.length,
            columnVoicingIds: colIds
          });
        });
      });
      return seq;
    }

    function buildTraversalSequence(voicings, direction, rangeMeta) {
      const n = voicings.length;
      if (n === 0) return [];

      if (direction === 'crossing') {
        return buildCrossingSequence(voicings, rangeMeta);
      }

      if (n === 1) return [{ voicingIndex: 0, phase: 'up' }];

      if (direction === 'up') {
        return voicings.map((_, idx) => ({ voicingIndex: idx, phase: 'up' }));
      }
      if (direction === 'down') {
        return voicings.map((_, idx) => ({ voicingIndex: n - 1 - idx, phase: 'down' }));
      }

      const seq = [];
      for (let i = 0; i < n; i++) {
        seq.push({ voicingIndex: i, phase: 'up' });
      }
      for (let i = n - 2; i >= 1; i--) {
        seq.push({ voicingIndex: i, phase: 'down' });
      }
      return seq;
    }

    function stepCircleOfFifths(currentRootPc, step) {
      const idx = CIRCLE_OF_FIFTHS.findIndex((item) => item.pc === currentRootPc);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = (safeIdx + step + 12) % 12;
      return CIRCLE_OF_FIFTHS[nextIdx].pc;
    }

    // 羅馬級數定義（7 個大調順階 + 5 個常用借用／副屬和弦，底層採相對半音差可一鍵轉 12 調）
    const ROMAN_DEGREES = [
      { id: 'I', roman: 'I', offset: 0, triadType: 'major', group: 'diatonic' },
      { id: 'ii', roman: 'ii', offset: 2, triadType: 'minor', group: 'diatonic' },
      { id: 'iii', roman: 'iii', offset: 4, triadType: 'minor', group: 'diatonic' },
      { id: 'IV', roman: 'IV', offset: 5, triadType: 'major', group: 'diatonic' },
      { id: 'V', roman: 'V', offset: 7, triadType: 'major', group: 'diatonic' },
      { id: 'vi', roman: 'vi', offset: 9, triadType: 'minor', group: 'diatonic' },
      { id: 'vii°', roman: 'vii°', offset: 11, triadType: 'diminished', group: 'diatonic' },
      { id: 'II', roman: 'II', offset: 2, triadType: 'major', group: 'borrowed' },
      { id: 'III', roman: 'III', offset: 4, triadType: 'major', group: 'borrowed' },
      { id: 'iv', roman: 'iv', offset: 5, triadType: 'minor', group: 'borrowed' },
      { id: 'VI', roman: 'VI', offset: 9, triadType: 'major', group: 'borrowed' },
      { id: '♭VII', roman: '♭VII', offset: 10, triadType: 'major', group: 'borrowed' }
    ];

    const ROMAN_DEGREE_MAP = Object.fromEntries(ROMAN_DEGREES.map((d) => [d.id, d]));

    // 可擴充預設和弦進行清單（日後僅需於此陣列新增項目即可自動出現於下拉選單）
    const PROGRESSION_PRESETS = [
      {
        id: 'pop-1564',
        label: '流行經典：I – V – vi – IV',
        steps: [
          { roman: 'I', bars: 1 },
          { roman: 'V', bars: 1 },
          { roman: 'vi', bars: 1 },
          { roman: 'IV', bars: 1 }
        ]
      },
      {
        id: 'pop-6415',
        label: '抒情循環：vi – IV – I – V',
        steps: [
          { roman: 'vi', bars: 1 },
          { roman: 'IV', bars: 1 },
          { roman: 'I', bars: 1 },
          { roman: 'V', bars: 1 }
        ]
      },
      {
        id: 'pop-4536',
        label: '王道進行：IV – V – iii – vi',
        steps: [
          { roman: 'IV', bars: 1 },
          { roman: 'V', bars: 1 },
          { roman: 'iii', bars: 1 },
          { roman: 'vi', bars: 1 }
        ]
      },
      {
        id: 'pop-1364',
        label: '借用經典：I – III – vi – IV',
        steps: [
          { roman: 'I', bars: 1 },
          { roman: 'III', bars: 1 },
          { roman: 'vi', bars: 1 },
          { roman: 'IV', bars: 1 }
        ]
      },
      {
        id: 'pop-144m1',
        label: '小四收尾：I – IV – iv – I',
        steps: [
          { roman: 'I', bars: 1 },
          { roman: 'IV', bars: 1 },
          { roman: 'iv', bars: 1 },
          { roman: 'I', bars: 1 }
        ]
      },
      {
        id: 'jazz-251',
        label: '爵士基礎：ii – V – I (1-1-2小節)',
        steps: [
          { roman: 'ii', bars: 1 },
          { roman: 'V', bars: 1 },
          { roman: 'I', bars: 2 }
        ]
      },
      {
        id: 'jazz-1625',
        label: '爵士迴轉：I – vi – ii – V',
        steps: [
          { roman: 'I', bars: 1 },
          { roman: 'vi', bars: 1 },
          { roman: 'ii', bars: 1 },
          { roman: 'V', bars: 1 }
        ]
      },
      {
        id: 'blues-12',
        label: '12 小節藍調（I – IV – V）',
        steps: [
          { roman: 'I', bars: 4 },
          { roman: 'IV', bars: 2 },
          { roman: 'I', bars: 2 },
          { roman: 'V', bars: 1 },
          { roman: 'IV', bars: 1 },
          { roman: 'I', bars: 2 }
        ]
      },
      {
        id: 'diatonic-asc',
        label: '大調順階：I – ii – iii – IV – V – vi – vii°',
        steps: [
          { roman: 'I', bars: 1 },
          { roman: 'ii', bars: 1 },
          { roman: 'iii', bars: 1 },
          { roman: 'IV', bars: 1 },
          { roman: 'V', bars: 1 },
          { roman: 'vi', bars: 1 },
          { roman: 'vii°', bars: 1 }
        ]
      },
      {
        id: 'circle-4th',
        label: '四度順階：I – IV – vii° – iii – vi – ii – V – I',
        steps: [
          { roman: 'I', bars: 1 },
          { roman: 'IV', bars: 1 },
          { roman: 'vii°', bars: 1 },
          { roman: 'iii', bars: 1 },
          { roman: 'vi', bars: 1 },
          { roman: 'ii', bars: 1 },
          { roman: 'V', bars: 1 },
          { roman: 'I', bars: 1 }
        ]
      }
    ];

    function resolveRomanChord(keyPc, romanId, accidentalPref = 'auto') {
      const safeKey = ((Number(keyPc) || 0) % 12 + 12) % 12;
      const def = ROMAN_DEGREE_MAP[romanId] || ROMAN_DEGREE_MAP.I;
      const chordRootPc = (safeKey + def.offset) % 12;
      // 自動升降記號時，優先貼合當前調性的升降慣例
      let effectivePref = accidentalPref;
      if (accidentalPref === 'auto') {
        const keyFlatPcs = new Set([1, 3, 5, 8, 10]); // Db, Eb, F, Ab, Bb
        if (def.id === '♭VII' || def.id === 'iv') {
          effectivePref = keyFlatPcs.has(safeKey) || safeKey === 0 ? 'flat' : 'auto';
        } else if (keyFlatPcs.has(safeKey)) {
          effectivePref = 'flat';
        }
      }
      const triad = buildTriad(chordRootPc, def.triadType, effectivePref);
      return {
        roman: def.roman,
        degreeDef: def,
        triad
      };
    }

    /**
     * 計算整組和弦進行在指定弦組上的指型路線（支援就近導進＋起手把位錨點防漂移）
     */
    function computeProgressionRoute(keyPc, steps, options = {}) {
      const {
        stringSet = '1-2-3',
        totalFrets = 15,
        minFret = 0,
        maxFret = 15,
        accidentalPref = 'auto',
        linkMode = 'voice-leading',
        startInversion = 'auto'
      } = options;

      const resolvedSet = STRING_SETS[stringSet] ? stringSet : '1-2-3';
      const hasCustomRange = minFret > 0 || maxFret < totalFrets;
      const rangeCenter = hasCustomRange ? (minFret + maxFret) / 2 : 6;
      const lockMin = hasCustomRange ? minFret : 5;
      const lockMax = hasCustomRange ? maxFret : 9;
      const lockCenter = (lockMin + lockMax) / 2;

      const route = [];
      let prevShape = null;
      let anchorFret = rangeCenter;

      (steps || []).forEach((stepObj, idx) => {
        const resolved = resolveRomanChord(keyPc, stepObj.roman, accidentalPref);
        const candidates = buildCloseVoicingsForSet(resolved.triad, resolvedSet, totalFrets);
        let picked = null;

        if (candidates.length > 0 && linkMode !== 'all') {
          if (linkMode === 'position-lock') {
            const inLock = candidates.filter((c) => c.minFret >= lockMin && c.maxFret <= lockMax);
            const pool = inLock.length > 0 ? inLock : candidates;
            if (idx === 0 && startInversion !== 'auto') {
              const invPool = pool.filter((c) => c.inversion.id === startInversion);
              const usePool = invPool.length > 0 ? invPool : pool;
              picked = [...usePool].sort(
                (a, b) => Math.abs(a.avgFret - lockCenter) - Math.abs(b.avgFret - lockCenter)
              )[0];
            } else if (!prevShape) {
              picked = [...pool].sort(
                (a, b) => Math.abs(a.avgFret - lockCenter) - Math.abs(b.avgFret - lockCenter)
              )[0];
            } else {
              picked = [...pool].sort((a, b) => {
                const distA =
                  a.notes.reduce((s, n, i) => s + Math.abs(n.fret - prevShape.notes[i].fret), 0) +
                  Math.abs(a.avgFret - lockCenter) * 0.25;
                const distB =
                  b.notes.reduce((s, n, i) => s + Math.abs(n.fret - prevShape.notes[i].fret), 0) +
                  Math.abs(b.avgFret - lockCenter) * 0.25;
                return distA - distB;
              })[0];
            }
          } else {
            // 就近聲部導進（Voice Leading）
            if (idx === 0) {
              const rangePool = hasCustomRange
                ? candidates.filter((c) => c.minFret >= minFret && c.maxFret <= maxFret)
                : candidates;
              const basePool = rangePool.length > 0 ? rangePool : candidates;
              const invPool =
                startInversion !== 'auto'
                  ? basePool.filter((c) => c.inversion.id === startInversion)
                  : basePool;
              const finalPool = invPool.length > 0 ? invPool : basePool;
              picked = [...finalPool].sort(
                (a, b) => Math.abs(a.avgFret - rangeCenter) - Math.abs(b.avgFret - rangeCenter)
              )[0];
              if (picked) anchorFret = picked.avgFret;
            } else if (prevShape) {
              let best = candidates[0];
              let bestScore = Infinity;
              candidates.forEach((cand) => {
                const fingerDist = cand.notes.reduce(
                  (sum, n, i) => sum + Math.abs(n.fret - prevShape.notes[i].fret),
                  0
                );
                // 起手把位引力：防止多圈循環時把位逐漸漂移至高把位盡頭
                const anchorPenalty = Math.abs(cand.avgFret - anchorFret) * 0.22;
                const score = fingerDist + anchorPenalty;
                if (score < bestScore) {
                  bestScore = score;
                  best = cand;
                }
              });
              picked = best;
            }
          }
        }

        if (picked) prevShape = picked;
        route.push({
          stepIndex: idx,
          roman: resolved.roman,
          bars: stepObj.bars || 1,
          triad: resolved.triad,
          shape: picked,
          allShapes: candidates
        });
      });

      return {
        stringSet: resolvedSet,
        lockMin,
        lockMax,
        route
      };
    }

    return {
      ROOT_OPTIONS,
      CIRCLE_OF_FIFTHS,
      TRIAD_TYPES,
      STANDARD_STRINGS,
      STRING_SETS,
      INVERSIONS,
      ROMAN_DEGREES,
      ROMAN_DEGREE_MAP,
      PROGRESSION_PRESETS,
      buildTriad,
      findCloseVoicings,
      buildTraversalSequence,
      stepCircleOfFifths,
      resolveRomanChord,
      computeProgressionRoute
    };
  })();

  /* ==========================================================================
   * 2. 狀態管理（StateStore）
   *    所有設定（含弦組、把位範圍、轉位篩選、五度圈與 Up & Down）封裝於單一 AppState
   * ========================================================================== */
  const STORAGE_KEY = 'guitar_triad_trainer_app_state_v1';
  const VALID_COURSE_BOOKS = ['hanon', 'classical'];
  const MIN_LOOP_BARS_CAP = 64;

  function getBookCoursesMap(bookId) {
    if (bookId === 'classical') {
      return typeof window !== 'undefined' &&
        window.CLASSICAL_COURSES &&
        typeof window.CLASSICAL_COURSES === 'object'
        ? window.CLASSICAL_COURSES
        : {};
    }
    return typeof window !== 'undefined' &&
      window.HANON_COURSES &&
      typeof window.HANON_COURSES === 'object'
      ? window.HANON_COURSES
      : {};
  }

  function getAllLoadedCoursesMap() {
    return {
      ...getBookCoursesMap('hanon'),
      ...getBookCoursesMap('classical')
    };
  }

  function getBookCourseOrder(bookId) {
    const map = getBookCoursesMap(bookId);
    const keys = Object.keys(map);
    if (keys.length > 0) return keys;
    if (bookId === 'classical') return [];
    return ['ex1', 'ex2', 'ex3', 'ex4', 'ex5', 'ex6', 'ex7', 'ex8', 'ex10'];
  }

  function findBookByExerciseId(exerciseId) {
    if (typeof exerciseId !== 'string' || !exerciseId) return null;
    if (Object.prototype.hasOwnProperty.call(getBookCoursesMap('classical'), exerciseId)) {
      return 'classical';
    }
    if (Object.prototype.hasOwnProperty.call(getBookCoursesMap('hanon'), exerciseId)) {
      return 'hanon';
    }
    return null;
  }

  function getCourseById(bookId, exerciseId) {
    const map = getBookCoursesMap(bookId);
    if (map && Object.prototype.hasOwnProperty.call(map, exerciseId)) {
      return map[exerciseId];
    }
    const all = getAllLoadedCoursesMap();
    return Object.prototype.hasOwnProperty.call(all, exerciseId) ? all[exerciseId] : null;
  }

  function getCourseMaxBars(bookId, exerciseId) {
    const course = getCourseById(bookId, exerciseId);
    if (course && Array.isArray(course.bars) && course.bars.length > 0) {
      return course.bars.length;
    }
    return MIN_LOOP_BARS_CAP;
  }

  function sanitizeCircleState(rawCircle) {
    const direction = rawCircle?.direction === 'fifth' ? 'fifth' : 'fourth';
    const cyclesNum = Number(rawCircle?.cyclesPerChange);
    const cyclesPerChange = Number.isFinite(cyclesNum)
      ? Math.max(1, Math.min(32, Math.round(cyclesNum)))
      : 4;
    return {
      autoEnabled: Boolean(rawCircle?.autoEnabled),
      direction,
      triggerMode: 'bars',
      cyclesPerChange,
      playChordOnAuto: Boolean(rawCircle?.playChordOnAuto)
    };
  }

  function sanitizeProgressionState(rawProg) {
    const defaultPreset = MusicTheory.PROGRESSION_PRESETS[0];
    const presetId =
      typeof rawProg?.presetId === 'string' &&
      (rawProg.presetId === 'custom' ||
        MusicTheory.PROGRESSION_PRESETS.some((p) => p.id === rawProg.presetId))
        ? rawProg.presetId
        : defaultPreset.id;

    let steps = defaultPreset.steps.map((s) => ({ ...s }));
    if (Array.isArray(rawProg?.steps) && rawProg.steps.length > 0) {
      const cleaned = rawProg.steps
        .slice(0, 12)
        .map((item) => {
          const roman = MusicTheory.ROMAN_DEGREE_MAP[item?.roman] ? item.roman : 'I';
          const b = Number(item?.bars);
          const bars = [1, 2, 4].includes(b) ? b : 1;
          return { roman, bars };
        });
      if (cleaned.length > 0) steps = cleaned;
    }

    const curStepNum = Math.floor(Number(rawProg?.currentStep) || 0);
    const currentStep = Math.max(0, Math.min(steps.length - 1, curStepNum));
    const linkMode = ['voice-leading', 'position-lock', 'all'].includes(rawProg?.linkMode)
      ? rawProg.linkMode
      : 'voice-leading';
    const startInversion = ['auto', 'root', 'first', 'second'].includes(rawProg?.startInversion)
      ? rawProg.startInversion
      : 'auto';

    return {
      enabled: Boolean(rawProg?.enabled),
      presetId,
      steps,
      currentStep,
      linkMode,
      startInversion,
      playChordOnStep:
        typeof rawProg?.playChordOnStep === 'boolean' ? rawProg.playChordOnStep : true
    };
  }

  function createDefaultAppState() {
    return {
      app: 'Guitar Trainer',
      schemaVersion: 5,
      updatedAt: new Date().toISOString(),
      chord: {
        rootPc: 0,
        triadType: 'major'
      },
      display: {
        mode: 'note', // 'note' | 'degree'
        accidentalPref: 'auto', // 'auto' | 'sharp' | 'flat'
        showCircleOfFifths: false,
        focusMode: false,
        largeChordTones: true,
        playChordOnChange: false
      },
      fretboard: {
        maxFrets: 15 // 總格數：15 | 22
      },
      filters: {
        stringSet: 'all', // 'all' | '1-2-3' | '2-3-4' | '3-4-5' | '4-5-6'
        inversion: 'all', // 'all' | 'root' | 'first' | 'second'
        minFret: 0,
        maxFret: 15
      },
      voicing: {
        drawerOpen: false,
        traversalEnabled: false,
        direction: 'up-down', // 'up' | 'down' | 'up-down'
        viewStyle: 'all', // 'all' | 'step'
        stepIndex: 0,
        autoplayMs: 2500
      },
      metronome: {
        bpm: 100,
        timeSignature: '4/4', // '2/4' | '3/4' | '4/4' | '6/8'
        subdivision: 'quarter', // 'quarter' | 'eighth' | 'triplet' | 'sixteenth'
        syncopation: 'straight', // 'straight' | 'offbeat' | 'dotted' | 'swing' | 'shuffle'
        soundMode: 'click', // 'click' | 'voice' | 'both'
        beatStates: ['strong', 'normal', 'normal', 'normal'],
        volumes: {
          note: 80,
          click: 85,
          voice: 90
        }
      },
      circle: {
        autoEnabled: false,
        direction: 'fourth', // 'fourth' (四度進行 -1) | 'fifth' (五度進行 +1)
        triggerMode: 'bars', // 'bars' (節拍器小節) | 'voicing' (行進循環)
        cyclesPerChange: 4
      },
      progression: sanitizeProgressionState(null),
      ui: {
        activeTab: 'view-hanon'
      },
      hanon: {
        book: 'hanon', // 'hanon' | 'classical'
        exercise: 'ex1',
        lastExerciseByBook: {
          hanon: 'ex1',
          classical: ''
        },
        posIndex: 0, // 0..7
        bars: 2, // 2 | 8
        showTab: true,
        showFingering: true,
        showFretboard: true,
        playNotes: true,
        scoreTheme: 'dark-hc',
        barsPerRow: 'auto', // 'auto' | '1' | '2' | '4'
        insertBlankBar: false,
        countIn: true,
        loopEnabled: false,
        loopStartBar: 1,
        loopEndBar: 17
      },
      extensions: {
        practiceLog: []
      },
      meta: {
        lastBackupAt: null,
        lastSyncAt: null
      }
    };
  }

  const TIME_SIGNATURE_META = {
    '2/2':  { beatsPerBar: 2, beatQuarterRatio: 2,   isCompound: false },
    '2/4':  { beatsPerBar: 2, beatQuarterRatio: 1,   isCompound: false },
    '3/4':  { beatsPerBar: 3, beatQuarterRatio: 1,   isCompound: false },
    '4/4':  { beatsPerBar: 4, beatQuarterRatio: 1,   isCompound: false },
    '3/8':  { beatsPerBar: 3, beatQuarterRatio: 0.5, isCompound: false },
    '6/8':  { beatsPerBar: 2, beatQuarterRatio: 1.5, isCompound: true },
    '9/8':  { beatsPerBar: 3, beatQuarterRatio: 1.5, isCompound: true },
    '12/8': { beatsPerBar: 4, beatQuarterRatio: 1.5, isCompound: true }
  };
  const TIME_SIGNATURE_BEATS = Object.fromEntries(
    Object.entries(TIME_SIGNATURE_META).map(([k, v]) => [k, v.beatsPerBar])
  );
  function getTimeSigTicksPerBeat(timeSig, tpq = 4) {
    const meta = TIME_SIGNATURE_META[timeSig] || TIME_SIGNATURE_META['4/4'];
    return Math.max(1, Math.round(tpq * meta.beatQuarterRatio));
  }
  function getTimeSigTicksPerBar(timeSig, tpq = 4) {
    const meta = TIME_SIGNATURE_META[timeSig] || TIME_SIGNATURE_META['4/4'];
    return Math.max(1, Math.round(meta.beatsPerBar * tpq * meta.beatQuarterRatio));
  }
  const VALID_BEAT_STATES = ['strong', 'normal', 'sync', 'rest'];

  function createDefaultBeatStates(timeSig) {
    const count = TIME_SIGNATURE_BEATS[timeSig] || 4;
    return Array.from({ length: count }, (_, idx) => {
      if (idx === 0) return 'strong';
      return 'normal';
    });
  }

  function sanitizeMetronomeState(rawMetro) {
    const timeSignature = TIME_SIGNATURE_BEATS[rawMetro?.timeSignature]
      ? rawMetro.timeSignature
      : '4/4';
    const beatCount = TIME_SIGNATURE_BEATS[timeSignature];
    const bpmNum = Number(rawMetro?.bpm);
    const bpm = Number.isFinite(bpmNum) ? Math.max(40, Math.min(240, Math.round(bpmNum))) : 100;
    const subdivision = ['quarter', 'eighth', 'triplet', 'sixteenth'].includes(rawMetro?.subdivision)
      ? rawMetro.subdivision
      : 'quarter';
    const syncopation = ['straight', 'offbeat', 'dotted', 'swing', 'shuffle'].includes(rawMetro?.syncopation)
      ? rawMetro.syncopation
      : 'straight';
    const soundMode = ['click', 'voice', 'both'].includes(rawMetro?.soundMode)
      ? rawMetro.soundMode
      : 'click';

    let beatStates = createDefaultBeatStates(timeSignature);
    if (Array.isArray(rawMetro?.beatStates) && rawMetro.beatStates.length === beatCount) {
      beatStates = rawMetro.beatStates.map((st, idx) =>
        VALID_BEAT_STATES.includes(st) ? st : idx === 0 ? 'strong' : 'normal'
      );
    }

    const rawVol = rawMetro?.volumes && typeof rawMetro.volumes === 'object' ? rawMetro.volumes : {};
    const clampVol = (v, def) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : def;
    };
    const volumes = {
      note: clampVol(rawVol.note, 80),
      click: clampVol(rawVol.click, 85),
      voice: clampVol(rawVol.voice, 90)
    };

    return { bpm, timeSignature, subdivision, syncopation, soundMode, beatStates, volumes };
  }

  function clampFretRange(minVal, maxVal, totalFrets) {
    let minF = Number.isFinite(Number(minVal)) ? Math.round(Number(minVal)) : 0;
    let maxF = Number.isFinite(Number(maxVal)) ? Math.round(Number(maxVal)) : totalFrets;
    minF = Math.max(0, Math.min(totalFrets, minF));
    maxF = Math.max(0, Math.min(totalFrets, maxF));
    if (minF > maxF) {
      maxF = minF;
    }
    return { minFret: minF, maxFret: maxF };
  }

  function sanitizeAppState(raw) {
    const base = createDefaultAppState();
    if (!raw || typeof raw !== 'object') return base;

    const totalFrets = Number(raw.fretboard?.maxFrets) === 22 ? 22 : 15;
    const rootPc = Number(raw.chord?.rootPc);
    const triadType = raw.chord?.triadType;
    const displayMode = raw.display?.mode;
    const accidentalPref = raw.display?.accidentalPref;
    const activeTab = raw.ui?.activeTab;

    // 向下相容舊版 schemaVersion 2 的 voicing.mode / voicing.stringSet
    const legacyCloseMode = raw.voicing?.mode === 'close';
    const rawStringSet =
      raw.filters?.stringSet ?? (legacyCloseMode ? raw.voicing?.stringSet : 'all');
    const validStringSet =
      rawStringSet === 'all' || Boolean(MusicTheory.STRING_SETS[rawStringSet])
        ? rawStringSet
        : 'all';

    const rawInversion = raw.filters?.inversion;
    const validInversion =
      rawInversion === 'all' || Boolean(MusicTheory.INVERSIONS[rawInversion])
        ? rawInversion
        : 'all';

    const range = clampFretRange(
      raw.filters?.minFret ?? 0,
      raw.filters?.maxFret ?? totalFrets,
      totalFrets
    );

    const traversalEnabled =
      typeof raw.voicing?.traversalEnabled === 'boolean'
        ? raw.voicing.traversalEnabled
        : legacyCloseMode;

    const direction = raw.voicing?.direction;
    const viewStyle = raw.voicing?.viewStyle;
    const stepIndex = Number(raw.voicing?.stepIndex);
    const autoplayMs = Number(raw.voicing?.autoplayMs);

    return {
      ...base,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt,
      chord: {
        rootPc: Number.isInteger(rootPc) && rootPc >= 0 && rootPc < 12 ? rootPc : base.chord.rootPc,
        triadType: MusicTheory.TRIAD_TYPES[triadType] ? triadType : base.chord.triadType
      },
      display: {
        mode: displayMode === 'degree' ? 'degree' : 'note',
        accidentalPref: ['auto', 'sharp', 'flat'].includes(accidentalPref)
          ? accidentalPref
          : 'auto',
        showCircleOfFifths: Boolean(raw.display?.showCircleOfFifths),
        focusMode: Boolean(raw.display?.focusMode),
        largeChordTones:
          typeof raw.display?.largeChordTones === 'boolean'
            ? raw.display.largeChordTones
            : base.display.largeChordTones,
        playChordOnChange: Boolean(raw.display?.playChordOnChange)
      },
      fretboard: {
        maxFrets: totalFrets
      },
      filters: {
        stringSet: validStringSet,
        inversion: validInversion,
        minFret: range.minFret,
        maxFret: range.maxFret
      },
      voicing: {
        drawerOpen: false,
        traversalEnabled: false,
        direction: 'up-down',
        viewStyle: 'all',
        stepIndex: 0,
        autoplayMs: 2500
      },
      metronome: sanitizeMetronomeState(raw.metronome),
      circle: sanitizeCircleState(raw.circle),
      progression: sanitizeProgressionState(raw.progression),
      ui: {
        activeTab: ['view-hanon', 'view-intervals', 'view-scales', 'view-fretboard', 'view-settings'].includes(activeTab)
          ? activeTab
          : 'view-hanon'
      },
      hanon: (() => {
        const rawHanon = raw.hanon || {};
        const rawEx = typeof rawHanon.exercise === 'string' ? rawHanon.exercise : '';
        const matchedBookFromEx = findBookByExerciseId(rawEx);
        let book = VALID_COURSE_BOOKS.includes(rawHanon.book)
          ? rawHanon.book
          : (matchedBookFromEx || 'hanon');
        const bookCourses = getBookCoursesMap(book);
        const bookOrder = getBookCourseOrder(book);
        let exercise = Object.prototype.hasOwnProperty.call(bookCourses, rawEx)
          ? rawEx
          : (matchedBookFromEx ? rawEx : (bookOrder[0] || 'ex1'));
        if (matchedBookFromEx && !Object.prototype.hasOwnProperty.call(bookCourses, rawEx)) {
          book = matchedBookFromEx;
        }

        const rawLastByBook =
          rawHanon.lastExerciseByBook && typeof rawHanon.lastExerciseByBook === 'object'
            ? rawHanon.lastExerciseByBook
            : {};
        const hanonOrder = getBookCourseOrder('hanon');
        const classicalOrder = getBookCourseOrder('classical');
        const lastExerciseByBook = {
          hanon: Object.prototype.hasOwnProperty.call(getBookCoursesMap('hanon'), rawLastByBook.hanon)
            ? rawLastByBook.hanon
            : (book === 'hanon' ? exercise : (hanonOrder[0] || 'ex1')),
          classical: Object.prototype.hasOwnProperty.call(getBookCoursesMap('classical'), rawLastByBook.classical)
            ? rawLastByBook.classical
            : (book === 'classical' ? exercise : (classicalOrder[0] || ''))
        };

        const courseBars = getCourseMaxBars(book, exercise);
        const loopCap = Math.max(MIN_LOOP_BARS_CAP, courseBars);
        const loopStartBar = Math.max(1, Math.min(loopCap, Math.floor(Number(rawHanon.loopStartBar) || 1)));
        const loopEndBar = Math.max(
          loopStartBar,
          Math.min(loopCap, Math.floor(Number(rawHanon.loopEndBar) || courseBars))
        );

        return {
          book,
          exercise,
          lastExerciseByBook,
          posIndex: Math.max(0, Math.min(10, Math.floor(Number(rawHanon.posIndex) || 0))),
          bars: Number(rawHanon.bars) === 8 ? 8 : 2,
          showTab: typeof rawHanon.showTab === 'boolean' ? rawHanon.showTab : true,
          showFingering:
            typeof rawHanon.showFingering === 'boolean' ? rawHanon.showFingering : true,
          showFretboard:
            typeof rawHanon.showFretboard === 'boolean' ? rawHanon.showFretboard : true,
          playNotes:
            typeof rawHanon.playNotes === 'boolean' ? rawHanon.playNotes : true,
          scoreTheme: ['dark-hc', 'paper', 'sepia'].includes(rawHanon.scoreTheme)
            ? rawHanon.scoreTheme
            : 'dark-hc',
          barsPerRow: ['auto', '1', '2', '4'].includes(String(rawHanon.barsPerRow))
            ? String(rawHanon.barsPerRow)
            : 'auto',
          insertBlankBar:
            typeof rawHanon.insertBlankBar === 'boolean' ? rawHanon.insertBlankBar : false,
          countIn:
            typeof rawHanon.countIn === 'boolean' ? rawHanon.countIn : true,
          loopEnabled:
            typeof rawHanon.loopEnabled === 'boolean' ? rawHanon.loopEnabled : false,
          loopStartBar,
          loopEndBar
        };
      })(),
      extensions:
        raw.extensions && typeof raw.extensions === 'object'
          ? { ...base.extensions, ...raw.extensions }
          : base.extensions,
      meta:
        raw.meta && typeof raw.meta === 'object'
          ? { ...base.meta, ...raw.meta }
          : base.meta
    };
  }

  const StateStore = (() => {
    let state = createDefaultAppState();
    const listeners = new Set();

    function load() {
      try {
        const rawText = localStorage.getItem(STORAGE_KEY);
        if (rawText) {
          state = sanitizeAppState(JSON.parse(rawText));
          // 冷啟動一律預設不自動換調，待使用者手動啟動，保留方向與循環次數設定
          state.circle.autoEnabled = false;
        } else {
          state = createDefaultAppState();
          persist();
        }
      } catch (err) {
        console.error('讀取本機 AppState 失敗，已改用預設值：', err);
        state = createDefaultAppState();
      }
      return state;
    }

    function persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        console.error('寫入 localStorage 失敗：', err);
      }
    }

    function getState() {
      return state;
    }

    function update(updater, options = {}) {
      const { touchTimestamp = true, source = 'local' } = options;
      updater(state);
      if (touchTimestamp) {
        state.updatedAt = new Date().toISOString();
      }
      persist();
      listeners.forEach((fn) => fn(state, { source, shouldSync: source === 'local' && touchTimestamp }));
    }

    function replaceState(nextRawState) {
      state = sanitizeAppState(nextRawState);
      state.updatedAt = new Date().toISOString();
      persist();
      listeners.forEach((fn) => fn(state, { source: 'local', shouldSync: true }));
    }

    // 套用來自雲端的最新狀態：保留遠端 updatedAt 與當前分頁，且不重複觸發上傳
    function applyRemoteState(remoteRawState) {
      const currentTab = state.ui.activeTab;
      const sanitized = sanitizeAppState(remoteRawState);
      sanitized.ui.activeTab = currentTab;
      state = sanitized;
      persist();
      listeners.forEach((fn) => fn(state, { source: 'remote', shouldSync: false }));
    }

    function reset() {
      state = createDefaultAppState();
      persist();
      listeners.forEach((fn) => fn(state, { source: 'local', shouldSync: true }));
    }

    function subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }

    return { load, getState, update, replaceState, applyRemoteState, reset, subscribe };
  })();

  /* ==========================================================================
   * 3. 瀏覽器永久儲存保護（StoragePersistence）與 GitHub Secret Gist 雲端同步（CloudSyncAdapter）
   * ========================================================================== */
  const StoragePersistence = (() => {
    let statusText = '檢查中...';

    async function requestPersistence() {
      if (!navigator.storage || typeof navigator.storage.persisted !== 'function') {
        statusText = '瀏覽器不支援自動偵測（從主畫面開啟可防清除）';
        return { supported: false, persisted: false, statusText };
      }

      try {
        let isPersisted = await navigator.storage.persisted();
        if (!isPersisted && typeof navigator.storage.persist === 'function') {
          isPersisted = await navigator.storage.persist();
        }

        let usageHint = '';
        if (typeof navigator.storage.estimate === 'function') {
          const est = await navigator.storage.estimate();
          if (est && Number.isFinite(est.usage)) {
            const kb = Math.max(1, Math.round(est.usage / 1024));
            usageHint = `（已用約 ${kb} KB）`;
          }
        }

        const isStandalone =
          window.matchMedia('(display-mode: standalone)').matches ||
          window.navigator.standalone === true;

        if (isPersisted) {
          statusText = `已啟用永久保護${usageHint}`;
        } else if (isStandalone) {
          statusText = `主畫面獨立模式（豁免 7 天清除）${usageHint}`;
        } else {
          statusText = `一般瀏覽器儲存（建議加入主畫面並啟用雲端同步）${usageHint}`;
        }

        return { supported: true, persisted: isPersisted, statusText };
      } catch (err) {
        console.warn('請求永久儲存權限時發生例外：', err);
        statusText = '一般本機儲存（建議啟用雲端同步）';
        return { supported: true, persisted: false, statusText };
      }
    }

    return {
      requestPersistence,
      getStatusText: () => statusText
    };
  })();

  const CloudSyncAdapter = (() => {
    // 同步金鑰獨立儲存，絕對不混入 AppState 或 JSON 備份檔
    const SYNC_CONFIG_KEY = 'guitar_triad_trainer_sync_config_v1';
    const GIST_FILENAME = 'guitar-triad-trainer-state.json';
    const GIST_DESCRIPTION = 'Guitar Triad Trainer - Offline-First AppState Sync';
    const API_BASE = 'https://api.github.com/gists';

    let config = {
      token: '',
      gistId: '',
      autoSync: true,
      lastSyncedAt: null,
      pendingPush: false
    };

    let runtimeState = {
      status: 'unconfigured', // 'unconfigured' | 'idle' | 'syncing' | 'synced' | 'pending' | 'error'
      message: '未設定'
    };

    let debounceTimer = null;
    let isSyncing = false;
    const statusListeners = new Set();

    function loadConfig() {
      try {
        const raw = localStorage.getItem(SYNC_CONFIG_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          config = {
            token: typeof parsed.token === 'string' ? parsed.token.trim() : '',
            gistId: typeof parsed.gistId === 'string' ? parsed.gistId.trim() : '',
            autoSync: parsed.autoSync !== false,
            lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null,
            pendingPush: Boolean(parsed.pendingPush)
          };
        }
      } catch (err) {
        console.error('讀取同步設定失敗：', err);
      }
      refreshRuntimeLabel();
      return { ...config };
    }

    function saveConfig(nextPartial) {
      config = {
        ...config,
        ...nextPartial,
        token: typeof (nextPartial.token ?? config.token) === 'string'
          ? (nextPartial.token ?? config.token).trim()
          : '',
        gistId: typeof (nextPartial.gistId ?? config.gistId) === 'string'
          ? (nextPartial.gistId ?? config.gistId).trim()
          : ''
      };
      try {
        localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(config));
      } catch (err) {
        console.error('儲存同步設定失敗：', err);
      }
      refreshRuntimeLabel();
      notifyListeners();
    }

    function clearConfig() {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = null;
      config = {
        token: '',
        gistId: '',
        autoSync: true,
        lastSyncedAt: null,
        pendingPush: false
      };
      try {
        localStorage.removeItem(SYNC_CONFIG_KEY);
      } catch (err) {
        console.error('清除同步設定失敗：', err);
      }
      setRuntimeStatus('unconfigured', '未設定');
    }

    function setRuntimeStatus(status, message) {
      runtimeState = { status, message };
      notifyListeners();
    }

    function refreshRuntimeLabel() {
      if (!config.token) {
        runtimeState = { status: 'unconfigured', message: '未設定' };
      } else if (config.pendingPush) {
        runtimeState = { status: 'pending', message: '待連線補同步' };
      } else if (config.lastSyncedAt) {
        runtimeState = { status: 'synced', message: '已連線同步' };
      } else {
        runtimeState = { status: 'idle', message: '已設定（尚未同步）' };
      }
    }

    function notifyListeners() {
      const snapshot = getStatus();
      statusListeners.forEach((fn) => fn(snapshot));
    }

    function subscribeStatus(fn) {
      statusListeners.add(fn);
      return () => statusListeners.delete(fn);
    }

    function buildHeaders(withJsonBody = false) {
      const headers = {
        Authorization: `Bearer ${config.token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      };
      if (withJsonBody) {
        headers['Content-Type'] = 'application/json';
      }
      return headers;
    }

    // 自動搜尋帳號下是否已有先前建立的 Secret Gist，讓換裝置只需貼 Token 即可無痛接軌
    async function discoverExistingGistId() {
      const res = await fetch(`${API_BASE}?per_page=30`, {
        method: 'GET',
        headers: buildHeaders(false)
      });

      if (res.status === 401 || res.status === 403) {
        throw new Error('Token 驗證失敗或缺少 gist 權限');
      }
      if (!res.ok) {
        throw new Error(`無法查詢 Gist 清單（HTTP ${res.status}）`);
      }

      const list = await res.json();
      if (!Array.isArray(list)) return null;

      const matched = list.find(
        (item) => item && item.files && Object.prototype.hasOwnProperty.call(item.files, GIST_FILENAME)
      );
      if (matched && matched.id) {
        saveConfig({ gistId: matched.id });
        return matched.id;
      }
      return null;
    }

    async function pullFromCloud() {
      if (!config.token) {
        return { ok: false, remoteState: null, reason: '尚未設定 GitHub Token' };
      }
      if (!navigator.onLine) {
        return { ok: false, remoteState: null, reason: '目前為離線狀態' };
      }

      try {
        let targetGistId = config.gistId;
        if (!targetGistId) {
          targetGistId = await discoverExistingGistId();
        }
        if (!targetGistId) {
          return { ok: true, remoteState: null, notFound: true, reason: '雲端尚無同步檔，準備首次建立' };
        }

        const res = await fetch(`${API_BASE}/${encodeURIComponent(targetGistId)}`, {
          method: 'GET',
          headers: buildHeaders(false),
          cache: 'no-store'
        });

        if (res.status === 401 || res.status === 403) {
          throw new Error('Token 驗證失敗或缺少 gist 權限');
        }
        if (res.status === 404) {
          // 若舊 Gist 已被刪除，清空 gistId 以便下次重新建立
          saveConfig({ gistId: '' });
          return { ok: true, remoteState: null, notFound: true, reason: '指定的 Gist 不存在，將重新建立' };
        }
        if (!res.ok) {
          throw new Error(`拉取雲端資料失敗（HTTP ${res.status}）`);
        }

        const gistData = await res.json();
        const fileObj = gistData.files?.[GIST_FILENAME];
        if (!fileObj) {
          return { ok: true, remoteState: null, notFound: true, reason: 'Gist 內尚無狀態檔案' };
        }

        let contentText = fileObj.content;
        if (fileObj.truncated && fileObj.raw_url) {
          const rawRes = await fetch(fileObj.raw_url, { cache: 'no-store' });
          contentText = await rawRes.text();
        }

        const parsed = JSON.parse(String(contentText || '{}'));
        if (!parsed || typeof parsed !== 'object' || !parsed.chord) {
          throw new Error('雲端同步檔案格式無效');
        }

        return { ok: true, remoteState: parsed, gistId: targetGistId, reason: '已取得雲端狀態' };
      } catch (err) {
        return { ok: false, remoteState: null, reason: err.message || '雲端拉取失敗' };
      }
    }

    async function pushToCloud(appState) {
      if (!config.token) {
        return { ok: false, syncedAt: null, reason: '尚未設定 GitHub Token' };
      }
      if (!navigator.onLine) {
        saveConfig({ pendingPush: true });
        return { ok: false, syncedAt: null, reason: '目前為離線狀態，已排隊待連線補傳' };
      }

      try {
        let targetGistId = config.gistId;
        if (!targetGistId) {
          targetGistId = await discoverExistingGistId();
        }

        // 建立要上傳的乾淨快照（絕不含任何 Token）
        const syncedAt = new Date().toISOString();
        const payloadState = {
          ...appState,
          meta: {
            ...(appState.meta || {}),
            lastSyncAt: syncedAt
          }
        };

        const body = JSON.stringify({
          description: GIST_DESCRIPTION,
          public: false,
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(payloadState, null, 2)
            }
          }
        });

        const url = targetGistId ? `${API_BASE}/${encodeURIComponent(targetGistId)}` : API_BASE;
        const method = targetGistId ? 'PATCH' : 'POST';

        const res = await fetch(url, {
          method,
          headers: buildHeaders(true),
          body
        });

        if (res.status === 401 || res.status === 403) {
          throw new Error('Token 驗證失敗或缺少 gist 權限');
        }
        if (!res.ok) {
          throw new Error(`上傳至 GitHub Gist 失敗（HTTP ${res.status}）`);
        }

        const result = await res.json();
        saveConfig({
          gistId: result.id || targetGistId || '',
          lastSyncedAt: syncedAt,
          pendingPush: false
        });

        StateStore.update(
          (s) => {
            s.meta.lastSyncAt = syncedAt;
          },
          { touchTimestamp: false, source: 'remote' }
        );

        return { ok: true, syncedAt, gistId: result.id, reason: '已上傳至私人 Secret Gist' };
      } catch (err) {
        return { ok: false, syncedAt: null, reason: err.message || '雲端上傳失敗' };
      }
    }

    /**
     * 執行雙向智慧同步（mode: 'auto' | 'force-pull' | 'force-push'）
     */
    async function syncNow(options = {}) {
      const { mode = 'auto', silent = false } = options;

      if (!config.token) {
        setRuntimeStatus('unconfigured', '未設定');
        return { ok: false, action: 'none', reason: '請先填入 GitHub Token' };
      }
      if (!navigator.onLine) {
        saveConfig({ pendingPush: mode !== 'force-pull' ? true : config.pendingPush });
        setRuntimeStatus('pending', '離線待同步');
        return { ok: false, action: 'offline', reason: '目前離線，恢復連線後將自動同步' };
      }
      if (isSyncing) {
        return { ok: false, action: 'busy', reason: '同步進行中，請稍候' };
      }

      isSyncing = true;
      setRuntimeStatus('syncing', '同步中...');

      try {
        const localState = StateStore.getState();

        if (mode === 'force-push') {
          const pushRes = await pushToCloud(localState);
          if (!pushRes.ok) throw new Error(pushRes.reason);
          setRuntimeStatus('synced', '已連線同步');
          return { ok: true, action: 'pushed', reason: '已將本機設定上傳至雲端' };
        }

        const pullRes = await pullFromCloud();
        if (!pullRes.ok) throw new Error(pullRes.reason);

        if (mode === 'force-pull') {
          if (!pullRes.remoteState) {
            setRuntimeStatus('idle', '雲端尚無資料');
            return { ok: false, action: 'empty', reason: '雲端尚無任何同步備份可還原' };
          }
          StateStore.applyRemoteState(pullRes.remoteState);
          saveConfig({ lastSyncedAt: new Date().toISOString(), pendingPush: false });
          setRuntimeStatus('synced', '已連線同步');
          return { ok: true, action: 'pulled', reason: '已從雲端還原最新設定' };
        }

        // auto 模式：依 updatedAt 時間戳自動雙向決策
        if (!pullRes.remoteState) {
          const pushRes = await pushToCloud(localState);
          if (!pushRes.ok) throw new Error(pushRes.reason);
          setRuntimeStatus('synced', '已連線同步');
          return { ok: true, action: 'created', reason: '已自動建立私人 Secret Gist 並完成首次同步' };
        }

        const localTime = Date.parse(localState.updatedAt || '') || 0;
        const remoteTime = Date.parse(pullRes.remoteState.updatedAt || '') || 0;

        if (remoteTime > localTime && !config.pendingPush) {
          StateStore.applyRemoteState(pullRes.remoteState);
          saveConfig({ lastSyncedAt: new Date().toISOString(), pendingPush: false });
          setRuntimeStatus('synced', '已連線同步');
          return { ok: true, action: 'pulled', reason: '已從雲端同步更新至最新狀態' };
        }

        if (localTime > remoteTime || config.pendingPush) {
          const pushRes = await pushToCloud(localState);
          if (!pushRes.ok) throw new Error(pushRes.reason);
          setRuntimeStatus('synced', '已連線同步');
          return { ok: true, action: 'pushed', reason: '已將最新設定背景備份至雲端' };
        }

        saveConfig({ lastSyncedAt: new Date().toISOString(), pendingPush: false });
        setRuntimeStatus('synced', '已連線同步');
        return { ok: true, action: 'up-to-date', reason: silent ? '' : '雲端與本機已是最新一致狀態' };
      } catch (err) {
        const msg = err.message || '雲端同步失敗';
        setRuntimeStatus('error', '同步異常');
        return { ok: false, action: 'error', reason: msg };
      } finally {
        isSyncing = false;
      }
    }

    // 使用者修改本機設定時呼叫：防抖 2 秒後自動背景推送
    function scheduleAutoPush() {
      if (!config.token || !config.autoSync) return;

      if (!navigator.onLine) {
        saveConfig({ pendingPush: true });
        setRuntimeStatus('pending', '離線待同步');
        return;
      }

      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        debounceTimer = null;
        syncNow({ mode: 'force-push', silent: true });
      }, 2000);
    }

    function getStatus() {
      return {
        provider: 'GitHub Secret Gist',
        configured: Boolean(config.token),
        gistId: config.gistId,
        autoSync: config.autoSync,
        lastSyncedAt: config.lastSyncedAt,
        pendingPush: config.pendingPush,
        status: runtimeState.status,
        message: runtimeState.message
      };
    }

    function getConfig() {
      return { ...config };
    }

    return {
      loadConfig,
      saveConfig,
      clearConfig,
      pushToCloud,
      pullFromCloud,
      syncNow,
      scheduleAutoPush,
      subscribeStatus,
      getStatus,
      getConfig
    };
  })();

  /* ==========================================================================
   * 3.4 螢幕防休眠管理器（WakeLockManager）
   *     節拍器播放或 Multi Timer 倒數時自動申請 Screen Wake Lock，避免 iPad 自動鎖屏
   * ========================================================================== */
  const WakeLockManager = (() => {
    let sentinel = null;
    let shouldHoldFn = () => false;

    async function acquire() {
      if (sentinel || !('wakeLock' in navigator) || document.visibilityState !== 'visible') {
        return;
      }
      try {
        const lock = await navigator.wakeLock.request('screen');
        sentinel = lock;
        lock.addEventListener('release', () => {
          if (sentinel === lock) sentinel = null;
        });
      } catch (_err) {
        // 低電量模式或瀏覽器不支援時靜默忽略
      }
    }

    async function release() {
      if (!sentinel) return;
      const prev = sentinel;
      sentinel = null;
      try {
        await prev.release();
      } catch (_err) {
        // 忽略重複釋放錯誤
      }
    }

    function syncWakeLock() {
      if (shouldHoldFn()) {
        acquire();
      } else {
        release();
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        syncWakeLock();
      }
    });

    return {
      setCondition: (fn) => {
        shouldHoldFn = typeof fn === 'function' ? fn : () => false;
      },
      syncWakeLock,
      isActive: () => Boolean(sentinel)
    };
  })();

  /* ==========================================================================
   * 3.5 高精度離線節拍器引擎（MetronomeEngine）
   *     採用 Web Audio API Lookahead 排程，支援 BPM、拍號、音符細分、切分與互動拍點
   *     並針對 iPadOS / Safari 鎖屏喚醒後 AudioContext interrupted 與時鐘飄移完整防護
   * ========================================================================== */
  const MetronomeEngine = (() => {
    let audioCtx = null;
    let isPlaying = false;
    let schedulerTimer = null;
    let recoveryCheckTimer = null;
    let nextBeatTime = 0;
    let currentBeatIndex = 0;
    const visualTimers = new Set();
    let onVisualBeatCb = null;
    let onPlayStateChangeCb = null;
    let onInterruptCb = null;
    let tapTimestamps = [];

    // iPadOS 鎖屏恢復狀態
    let ctxNeedsRebuild = false; // 曾進入背景／偵測到時鐘凍結，下次手勢強制重建全新 AudioContext
    let awaitingGestureResume = false; // 等待使用者點螢幕任一處後自動續播
    let gestureListenerInstalled = false;
    let stallGraceUntil = 0; // 啟動／恢復後的時鐘偵測寬限期
    let clockProbeCtx = 0;
    let clockProbePerf = 0;
    let voiceBuffers = new Map();
    let voiceDecodeCtx = null;
    let auditionMasterGain = null;
    let auditionOscs = [];

    function base64ToArrayBuffer(b64) {
      const binStr = window.atob(b64);
      const len = binStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binStr.charCodeAt(i);
      }
      return bytes.buffer;
    }

    function ensureVoiceBuffers(ctx) {
      if (!ctx || ctx.state === 'closed') return;
      if (voiceDecodeCtx === ctx && voiceBuffers.size > 0) return;
      const rawMap = window.TRIAD_VOICE_SAMPLES;
      if (!rawMap || typeof rawMap !== 'object') return;

      voiceDecodeCtx = ctx;
      voiceBuffers = new Map();

      Object.entries(rawMap).forEach(([key, b64]) => {
        if (typeof b64 !== 'string' || !b64) return;
        try {
          const arrayBuf = base64ToArrayBuffer(b64);
          ctx.decodeAudioData(
            arrayBuf,
            (decoded) => {
              if (voiceDecodeCtx === ctx) {
                voiceBuffers.set(key, decoded);
              }
            },
            () => {}
          );
        } catch (_err) {
          // 忽略單一取樣解碼失敗，自動退回木魚音色
        }
      });
    }

    const LOOKAHEAD_MS = 25;
    const SCHEDULE_AHEAD_SEC = 0.12;
    const STALL_GRACE_MS = 1500;
    const STALL_LIMIT_MS = 700;
    // 這些按鈕自己會處理啟動，點它們時不觸發「點任一處續播」，避免啟動後又被按鈕立刻關掉
    const GESTURE_RESUME_EXCLUDE = '#btn-metro-play, #btn-circle-auto-toggle';

    function clearVisualTimers() {
      visualTimers.forEach((id) => clearTimeout(id));
      visualTimers.clear();
    }

    // 播放 1 sample 靜音緩衝，可靠喚醒 iOS / iPadOS WebKit 音訊硬體通道
    function playSilentUnlockBuffer(ctx) {
      if (!ctx || ctx.state === 'closed') return;
      try {
        const buf = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0);
      } catch (_err) {
        // 靜默忽略
      }
    }

    function bindAudioStateListener(ctx) {
      ctx.onstatechange = () => {
        if (ctx !== audioCtx) return;
        if (ctx.state === 'interrupted' || ctx.state === 'suspended') {
          ctxNeedsRebuild = true;
        } else if (isPlaying && ctx.state === 'running') {
          if (nextBeatTime < ctx.currentTime - 0.5 || nextBeatTime > ctx.currentTime + 2) {
            nextBeatTime = ctx.currentTime + 0.05;
          }
        }
      };
    }

    function resetClockProbe() {
      clockProbeCtx = audioCtx ? audioCtx.currentTime : 0;
      clockProbePerf = performance.now();
    }

    function createFreshAudioContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      // Safari 16.4+ Audio Session API：宣告為播放類音訊，降低被系統中斷機率（不支援時自動略過）
      try {
        if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
          navigator.audioSession.type = 'playback';
        }
      } catch (_err) {
        // 忽略
      }

      const oldCtx = audioCtx;
      let freshCtx = null;
      try {
        freshCtx = new AudioCtx();
      } catch (err) {
        console.warn('建立 AudioContext 失敗，沿用舊體：', err);
        return audioCtx;
      }

      // 先建立新體再非同步關閉舊體，避免建立失敗時完全沒有可用音訊
      if (oldCtx && oldCtx.state !== 'closed') {
        try {
          oldCtx.onstatechange = null;
          oldCtx.close().catch(() => {});
        } catch (_err) {
          // 忽略關閉例外
        }
      }

      audioCtx = freshCtx;
      hanonMasterGain = null;
      hanonMasterCtx = null;
      activeHanonVoices.clear();
      bindAudioStateListener(audioCtx);
      ensureVoiceBuffers(audioCtx);
      ctxNeedsRebuild = false;
      resetClockProbe();
      // 播放中重建（例如計時器觸發解鎖）時，轉換到新音訊時間軸，避免下一拍落在遠方永遠等不到
      if (isPlaying) {
        clearVisualTimers();
        nextBeatTime = audioCtx.currentTime + 0.06;
        stallGraceUntil = performance.now() + STALL_GRACE_MS;
      }
      if (window.TriadTrainer?.intervalTimerUI?.setAudioContext) {
        window.TriadTrainer.intervalTimerUI.setAudioContext(audioCtx);
      }
      return audioCtx;
    }

    function ensureAudioContext(fromUserGesture = false) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      // iPadOS 鎖屏喚醒後 AudioContext 可能卡在 'interrupted'／'suspended'，
      // 甚至回報 'running' 但音訊時鐘已凍結（殭屍狀態）。
      // 只要是使用者手勢且不確定健康，就直接重建全新 AudioContext，最可靠
      const needsRebuild =
        !audioCtx ||
        audioCtx.state === 'closed' ||
        (fromUserGesture && (ctxNeedsRebuild || audioCtx.state !== 'running'));

      if (needsRebuild) {
        createFreshAudioContext();
      }
      if (!audioCtx) return null;

      if (audioCtx.state !== 'running') {
        audioCtx.resume().catch(() => {});
      }
      ensureVoiceBuffers(audioCtx);

      if (fromUserGesture) {
        playSilentUnlockBuffer(audioCtx);
      }
      return audioCtx;
    }

    // 是否為「殭屍」音訊時鐘：currentTime 超過門檻時間未前進
    function isClockStalled() {
      if (!audioCtx) return true;
      const nowPerf = performance.now();
      const ctxT = audioCtx.currentTime;
      if (ctxT > clockProbeCtx + 0.002) {
        clockProbeCtx = ctxT;
        clockProbePerf = nowPerf;
        return false;
      }
      return nowPerf - clockProbePerf > STALL_LIMIT_MS;
    }

    function removeGestureResumeListener() {
      if (!gestureListenerInstalled) return;
      gestureListenerInstalled = false;
      document.removeEventListener('touchend', handleGestureResume, true);
      document.removeEventListener('click', handleGestureResume, true);
      document.removeEventListener('keydown', handleGestureResume, true);
    }

    // 使用者點螢幕任一處（pointerup / touchend 屬 iOS 合法音訊解鎖手勢）時，重建音訊並自動續播
    function handleGestureResume(e) {
      if (!awaitingGestureResume) {
        removeGestureResumeListener();
        return;
      }
      const target = e && e.target;
      const hitExcluded =
        target && typeof target.closest === 'function' && target.closest(GESTURE_RESUME_EXCLUDE);
      removeGestureResumeListener();
      awaitingGestureResume = false;
      if (hitExcluded) {
        // 交給該按鈕自己的 click 處理啟動（此時 ctxNeedsRebuild 仍為 true，會重建全新音訊）
        return;
      }
      start();
    }

    function installGestureResumeListener() {
      if (gestureListenerInstalled) return;
      gestureListenerInstalled = true;
      document.addEventListener('touchend', handleGestureResume, true);
      document.addEventListener('click', handleGestureResume, true);
      document.addEventListener('keydown', handleGestureResume, true);
    }

    // 系統不允許自動恢復音訊時：乾淨停止排程、按鈕復位，並等待下一次點擊任一處自動續播
    function enterAwaitGestureResume(message) {
      const wasPlaying = isPlaying;
      if (schedulerTimer) {
        clearInterval(schedulerTimer);
        schedulerTimer = null;
      }
      if (recoveryCheckTimer) {
        clearTimeout(recoveryCheckTimer);
        recoveryCheckTimer = null;
      }
      clearVisualTimers();
      isPlaying = false;
      ctxNeedsRebuild = true;

      if (wasPlaying) {
        awaitingGestureResume = true;
        installGestureResumeListener();
      }

      WakeLockManager.syncWakeLock();
      if (typeof onVisualBeatCb === 'function') onVisualBeatCb(-1);
      if (typeof onPlayStateChangeCb === 'function') onPlayStateChangeCb(false);
      if (wasPlaying && message && typeof onInterruptCb === 'function') {
        onInterruptCb(message);
      }
    }

    function unlockFromGesture() {
      ensureAudioContext(true);
    }

    function getVolumeScale(channel, fallback = 0.85) {
      try {
        const vols = StateStore?.getState?.()?.metronome?.volumes;
        const val = Number(vols?.[channel]);
        if (Number.isFinite(val)) {
          return Math.max(0, Math.min(1, val / 100));
        }
      } catch (_err) {
        // 忽略初始化期間存取
      }
      return fallback;
    }

    // 合成清脆木魚／機械節拍音色（純 Web Audio，完全離線）
    function playTone(time, kind) {
      if (!audioCtx || audioCtx.state === 'closed') return;
      const volScale = getVolumeScale('click', 0.85);
      if (volScale <= 0.001) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      let freq = 960;
      let peakGain = 0.42;
      let duration = 0.036;
      let wave = 'triangle';

      if (kind === 'strong') {
        freq = 1520;
        peakGain = 0.65;
        duration = 0.045;
        wave = 'triangle';
      } else if (kind === 'normal') {
        freq = 980;
        peakGain = 0.42;
        duration = 0.035;
        wave = 'triangle';
      } else if (kind === 'sync') {
        // 切分強調音：清亮高辨識度
        freq = 1280;
        peakGain = 0.56;
        duration = 0.04;
        wave = 'sine';
      } else if (kind === 'soft') {
        freq = 760;
        peakGain = 0.18;
        duration = 0.024;
        wave = 'sine';
      } else {
        // subdivision 弱細分音
        freq = 660;
        peakGain = 0.22;
        duration = 0.022;
        wave = 'sine';
      }

      osc.type = wave;
      osc.frequency.setValueAtTime(freq, time);
      // 極短的音高下墜包絡，模擬木頭敲擊瞬態
      osc.frequency.exponentialRampToValueAtTime(Math.max(120, freq * 0.68), time + duration);

      const finalPeak = Math.max(0.0001, peakGain * volScale);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(finalPeak, time + 0.0025);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(time);
      osc.stop(time + duration + 0.01);
    }

    function stopChordAudition() {
      if (auditionMasterGain && audioCtx && audioCtx.state !== 'closed') {
        try {
          const now = audioCtx.currentTime;
          auditionMasterGain.gain.cancelScheduledValues(now);
          auditionMasterGain.gain.setValueAtTime(auditionMasterGain.gain.value, now);
          auditionMasterGain.gain.linearRampToValueAtTime(0.0001, now + 0.02);
        } catch (_err) {
          // 忽略
        }
      }
      auditionOscs.forEach((osc) => {
        try {
          osc.stop((audioCtx?.currentTime || 0) + 0.025);
        } catch (_err) {
          // 忽略
        }
      });
      auditionOscs = [];
      auditionMasterGain = null;
    }

    let hanonMasterGain = null;
    let hanonMasterCtx = null;
    const activeHanonVoices = new Set();

    function ensureHanonMasterGain(ctx) {
      if (!ctx || ctx.state === 'closed') return null;
      if (!hanonMasterGain || hanonMasterCtx !== ctx) {
        hanonMasterGain = ctx.createGain();
        hanonMasterGain.gain.setValueAtTime(0.8 * getVolumeScale('note', 0.8), ctx.currentTime);
        hanonMasterGain.connect(ctx.destination);
        hanonMasterCtx = ctx;
      }
      return hanonMasterGain;
    }

    function stopHanonVoices() {
      const ctx = audioCtx;
      const now = ctx && ctx.state !== 'closed' ? ctx.currentTime : 0;
      const voices = Array.from(activeHanonVoices);
      activeHanonVoices.clear();
      voices.forEach((v) => {
        try {
          if (ctx && ctx.state !== 'closed') {
            v.noteGain.gain.cancelScheduledValues(now);
            v.noteGain.gain.setValueAtTime(Math.max(0.0001, v.noteGain.gain.value), now);
            v.noteGain.gain.linearRampToValueAtTime(0.0001, now + 0.018);
            v.oscMain.stop(now + 0.022);
            v.oscHarm.stop(now + 0.022);
          } else {
            v.cleanup();
          }
        } catch (_err) {
          v.cleanup();
        }
      });
    }

    function schedulePluckedTone(ctx, master, midi, startTime, durationSec, peakGain, options = {}) {
      const { trackInAudition = true, voiceRegistry = null } = options;
      const freq = 440 * Math.pow(2, (midi - 69) / 12);
      const oscMain = ctx.createOscillator();
      const oscHarm = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const noteGain = ctx.createGain();

      oscMain.type = 'triangle';
      oscMain.frequency.setValueAtTime(freq, startTime);

      oscHarm.type = 'sawtooth';
      oscHarm.frequency.setValueAtTime(freq, startTime);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.28, startTime);

      // 模擬吉他撥弦亮度自然衰減的低通濾波包絡（依總時長動態調整）
      const isLongNote = durationSec >= 0.75;
      filter.type = 'lowpass';
      filter.Q.setValueAtTime(1.2, startTime);
      filter.frequency.setValueAtTime(Math.min(6000, freq * 5), startTime);
      filter.frequency.exponentialRampToValueAtTime(
        Math.max(isLongNote ? 320 : 240, freq * (isLongNote ? 1.75 : 1.45)),
        startTime + (isLongNote ? Math.min(1.6, durationSec * 0.75) : Math.min(0.42, durationSec * 0.65))
      );

      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.008);
      if (isLongNote) {
        const fadeOutSec = 0.032;
        const decayEnd = startTime + Math.min(0.32, durationSec * 0.22);
        const sustainEnd = Math.max(decayEnd + 0.04, startTime + durationSec - fadeOutSec);
        noteGain.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain * 0.56), decayEnd);
        noteGain.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain * 0.24), sustainEnd);
        noteGain.gain.linearRampToValueAtTime(0.0001, startTime + durationSec);
      } else {
        noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);
      }

      oscMain.connect(filter);
      oscHarm.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(master);

      let cleaned = false;
      const voiceHandle = {
        oscMain,
        oscHarm,
        harmGain,
        filter,
        noteGain,
        cleanup() {
          if (cleaned) return;
          cleaned = true;
          if (voiceRegistry) voiceRegistry.delete(voiceHandle);
          try { oscMain.disconnect(); } catch (_e) {}
          try { oscHarm.disconnect(); } catch (_e) {}
          try { harmGain.disconnect(); } catch (_e) {}
          try { filter.disconnect(); } catch (_e) {}
          try { noteGain.disconnect(); } catch (_e) {}
        }
      };

      oscMain.onended = () => voiceHandle.cleanup();
      if (voiceRegistry) voiceRegistry.add(voiceHandle);

      oscMain.start(startTime);
      oscHarm.start(startTime);
      oscMain.stop(startTime + durationSec + 0.02);
      oscHarm.stop(startTime + durationSec + 0.02);
      if (trackInAudition) {
        auditionOscs.push(oscMain, oscHarm);
      }
    }

    /**
     * 依當前 BPM 彈奏 4 拍三和弦試聽樂句：
     * 第 1 拍：根音 (R)｜第 2 拍：三音 (3)｜第 3 拍：五音 (5)｜第 4 拍：三音同時齊奏
     */
    function playTriadAudition(triad, bpm, options = {}) {
      if (!triad || !triad.type || !Array.isArray(triad.type.intervals)) return;
      const { immediateOnCurrentBeat = false, fromUserGesture = true } = options;
      const ctx = ensureAudioContext(fromUserGesture);
      if (!ctx || ctx.state === 'closed') return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      stopChordAudition();

      const safeBpm = Math.max(40, Math.min(240, Number(bpm) || 100));
      const beatSec = 60 / safeBpm;
      const now = ctx.currentTime;

      let t0 = now + 0.015;
      if (isPlaying) {
        if (immediateOnCurrentBeat) {
          t0 = now + 0.005;
        } else if (nextBeatTime > now + 0.02 && nextBeatTime < now + beatSec + 0.25) {
          t0 = nextBeatTime;
        }
      }

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.85, t0);
      master.connect(ctx.destination);
      auditionMasterGain = master;

      // 鎖定於溫暖清晰的吉他中音域（G3 = 55 至 F#4 = 66，例如 C4=60, E4=64, G4=67）
      const rootMidi = 55 + ((triad.rootPc - 7 + 12) % 12);
      const midis = triad.type.intervals.map((iv) => rootMidi + iv);
      const arpDur = Math.max(0.28, Math.min(1.35, beatSec * 1.15));
      const chordDur = Math.max(0.45, Math.min(1.85, beatSec * 1.65));

      // 第 1、2、3 拍：依序單音琶音（R → 3 → 5）
      midis.forEach((midi, idx) => {
        schedulePluckedTone(ctx, master, midi, t0 + idx * beatSec, arpDur, 0.34);
      });

      // 第 4 拍：三個音同時齊奏完整三和弦
      const chordTime = t0 + 3 * beatSec;
      midis.forEach((midi) => {
        schedulePluckedTone(ctx, master, midi, chordTime, chordDur, 0.22);
      });
    }

    function playHanonPluck(midi, durationSec = 0.35, options = {}) {
      const volScale = getVolumeScale('note', 0.8);
      if (volScale <= 0.001) return;
      const fromUserGesture = Boolean(options?.fromUserGesture);
      const ctx = ensureAudioContext(fromUserGesture);
      if (!ctx || ctx.state === 'closed') return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const master = ensureHanonMasterGain(ctx);
      if (!master) return;
      master.gain.setTargetAtTime(0.8 * volScale, ctx.currentTime, 0.01);
      schedulePluckedTone(ctx, master, midi, ctx.currentTime + 0.005, durationSec, 0.34, {
        trackInAudition: false,
        voiceRegistry: activeHanonVoices
      });
    }

    // 單次觸發節拍器滴答音（供哈農空白節拍器小節獨立計數使用）
    function playClick(kind = 'normal') {
      const ctx = ensureAudioContext(false);
      if (!ctx || ctx.state === 'closed') return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      playTone(ctx.currentTime + 0.005, kind);
    }

    // 與音階譜面播放 100% 同步之單一細分節拍發聲（確保第 N 小節第 M 拍完全對齊）
    function playSyncedSubdivision(beatZeroIdx, subZeroIdx, subdivMode = 'quarter', soundMode = 'click', bpm = 72) {
      if (subZeroIdx < 0) return;
      const ctx = ensureAudioContext(false);
      if (!ctx || ctx.state === 'closed') return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const safeSub = ((subZeroIdx % 4) + 4) % 4;
      let kind = null;
      let voiceKey = null;
      if (safeSub === 0) {
        kind = beatZeroIdx === 0 ? 'strong' : 'normal';
        voiceKey = String((beatZeroIdx % 6) + 1);
      } else if (safeSub === 2 && (subdivMode === 'eighth' || subdivMode === 'sixteenth')) {
        kind = 'soft';
        voiceKey = 'and';
      } else if ((safeSub === 1 || safeSub === 3) && subdivMode === 'sixteenth') {
        kind = 'sub';
        voiceKey = safeSub === 1 ? 'e' : 'a';
      }

      if (!kind) return;

      const t = ctx.currentTime + 0.004;
      const useVoice = soundMode === 'voice' || soundMode === 'both';
      const useClick = soundMode === 'click' || soundMode === 'both';
      const slotDur = (60 / Math.max(40, bpm)) / (subdivMode === 'sixteenth' ? 4 : subdivMode === 'eighth' ? 2 : 1);

      let voiced = false;
      if (useVoice && voiceKey) {
        voiced = playVoice(t, voiceKey, kind, slotDur);
      }
      if (useClick || (useVoice && !voiced)) {
        playTone(t, kind);
      }
    }

    // 播放預先解碼的離線真人語音取樣（AudioBuffer 精準排程，高速時自動微調速率防重疊）
    function playVoice(time, voiceKey, kind, slotDurationSec) {
      if (!audioCtx || audioCtx.state === 'closed') return false;
      const volScale = getVolumeScale('voice', 0.9);
      if (volScale <= 0.001) return true;
      const buffer = voiceBuffers.get(voiceKey);
      if (!buffer) return false;

      const src = audioCtx.createBufferSource();
      src.buffer = buffer;

      const maxPlayDur = Math.max(0.08, slotDurationSec * 0.94);
      let rate = 1.0;
      if (buffer.duration > maxPlayDur) {
        rate = Math.min(1.35, buffer.duration / maxPlayDur);
      }
      src.playbackRate.setValueAtTime(rate, time);

      const playDur = Math.min(maxPlayDur, buffer.duration / rate);
      const gain = audioCtx.createGain();

      let peakGain = 0.78;
      if (kind === 'strong') peakGain = 0.96;
      else if (kind === 'normal') peakGain = 0.8;
      else if (kind === 'sync') peakGain = 0.86;
      else if (kind === 'soft') peakGain = 0.52;
      else peakGain = 0.58;

      const finalVoicePeak = Math.max(0.0001, peakGain * volScale);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(finalVoicePeak, time + 0.004);
      if (playDur > 0.025) {
        gain.gain.setValueAtTime(finalVoicePeak, time + playDur - 0.018);
      }
      gain.gain.exponentialRampToValueAtTime(0.0001, time + playDur);

      src.connect(gain);
      gain.connect(audioCtx.destination);

      src.start(time);
      src.stop(time + playDur + 0.01);
      return true;
    }

    // 計算單一拍內的所有音符與切分時間偏移（相對於該拍起始點 0..1 比例）及對應人聲數拍標籤
    function buildBeatEvents(beatState, subdivision, syncopation, beatIdx = 0) {
      if (beatState === 'rest') return [];

      const events = [];
      const baseKind = beatState === 'strong' ? 'strong' : 'normal';
      const beatNumKey = String((beatIdx % 6) + 1);

      if (syncopation === 'offbeat') {
        // 反拍切分：正拍輕底拍（強拍稍清亮），後半拍 50% 發出鮮明切分強調音
        events.push({ frac: 0, kind: beatState === 'strong' ? 'normal' : 'soft', voiceKey: beatNumKey });
        events.push({ frac: 0.5, kind: 'sync', voiceKey: 'and' });
        if (subdivision === 'sixteenth') {
          events.push({ frac: 0.25, kind: 'sub', voiceKey: 'e' });
          events.push({ frac: 0.75, kind: 'sub', voiceKey: 'a' });
        } else if (subdivision === 'triplet') {
          events.push({ frac: 1 / 3, kind: 'sub', voiceKey: 'trip' });
          events.push({ frac: 2 / 3, kind: 'sub', voiceKey: 'let' });
        }
        return events;
      }

      if (syncopation === 'dotted') {
        // 附點切分：0% 正拍 + 75%（附點八分後之十六分切分點）清脆強調
        events.push({ frac: 0, kind: baseKind, voiceKey: beatNumKey });
        events.push({ frac: 0.75, kind: 'sync', voiceKey: 'a' });
        if (subdivision === 'sixteenth') {
          events.push({ frac: 0.25, kind: 'sub', voiceKey: 'e' });
          events.push({ frac: 0.5, kind: 'sub', voiceKey: 'and' });
        } else if (subdivision === 'eighth') {
          events.push({ frac: 0.5, kind: 'soft', voiceKey: 'and' });
        }
        return events;
      }

      if (syncopation === 'swing') {
        // Swing 搖擺：2:1 三連音搖擺（0% + 66.67% 延後反拍）
        events.push({ frac: 0, kind: baseKind, voiceKey: beatNumKey });
        events.push({ frac: 2 / 3, kind: beatState === 'sync' ? 'sync' : 'normal', voiceKey: 'let' });
        if (subdivision === 'triplet') {
          events.push({ frac: 1 / 3, kind: 'soft', voiceKey: 'trip' });
        }
        return events;
      }

      if (syncopation === 'shuffle') {
        // Shuffle（藍調／搖滾跳動律動）：0% 沉穩正拍＋66.67% 鮮明切分強調反拍，帶出強烈推進感
        events.push({ frac: 0, kind: baseKind, voiceKey: beatNumKey });
        if (subdivision === 'triplet') {
          // 搭配三連音細分：1/3 補輕柔鬼音（Ghost note）
          events.push({ frac: 1 / 3, kind: 'soft', voiceKey: 'trip' });
          events.push({ frac: 2 / 3, kind: 'sync', voiceKey: 'let' });
        } else if (subdivision === 'sixteenth') {
          // 搭配十六分細分：加入細碎切分推進
          events.push({ frac: 1 / 3, kind: 'sub', voiceKey: 'trip' });
          events.push({ frac: 2 / 3, kind: 'sync', voiceKey: 'let' });
          events.push({ frac: 5 / 6, kind: 'soft', voiceKey: 'a' });
        } else {
          events.push({ frac: 2 / 3, kind: 'sync', voiceKey: 'let' });
        }
        return events;
      }

      // straight（直拍）：若個別拍點被設為「切分 (sync)」，則該拍正拍柔和＋後半拍 50% 強調
      if (beatState === 'sync') {
        events.push({ frac: 0, kind: 'soft', voiceKey: beatNumKey });
        events.push({ frac: 0.5, kind: 'sync', voiceKey: 'and' });
      } else {
        events.push({ frac: 0, kind: baseKind, voiceKey: beatNumKey });
      }

      if (subdivision === 'eighth') {
        if (beatState !== 'sync') events.push({ frac: 0.5, kind: 'sub', voiceKey: 'and' });
      } else if (subdivision === 'triplet') {
        events.push({ frac: 1 / 3, kind: 'sub', voiceKey: 'trip' });
        events.push({ frac: 2 / 3, kind: 'sub', voiceKey: 'let' });
      } else if (subdivision === 'sixteenth') {
        events.push({ frac: 0.25, kind: 'sub', voiceKey: 'e' });
        if (beatState !== 'sync') events.push({ frac: 0.5, kind: 'sub', voiceKey: 'and' });
        events.push({ frac: 0.75, kind: 'sub', voiceKey: 'a' });
      }

      return events;
    }

    function scheduleBeat(beatIdx, beatTime, metroState) {
      const beatDuration = 60 / metroState.bpm;
      const beatState = metroState.beatStates[beatIdx] || 'normal';
      const events = buildBeatEvents(beatState, metroState.subdivision, metroState.syncopation, beatIdx);
      const soundMode = metroState.soundMode || 'click';
      const wantClick = soundMode === 'click' || soundMode === 'both';
      const wantVoice = soundMode === 'voice' || soundMode === 'both';
      const subdivDivisor =
        metroState.subdivision === 'sixteenth' ? 4 :
        metroState.subdivision === 'triplet' ? 3 :
        metroState.subdivision === 'eighth' ? 2 : 1;
      const slotDurationSec = beatDuration / subdivDivisor;

      events.forEach((ev) => {
        const evTime = beatTime + ev.frac * beatDuration;
        let playedVoice = false;
        if (wantVoice && ev.voiceKey) {
          playedVoice = playVoice(evTime, ev.voiceKey, ev.kind, slotDurationSec);
        }
        if (wantClick || (wantVoice && !playedVoice)) {
          playTone(evTime, ev.kind);
        }
      });

      // 精準排程視覺拍點閃爍（對齊音訊時鐘）
      const delayMs = Math.max(0, (beatTime - audioCtx.currentTime) * 1000);
      const timerId = setTimeout(() => {
        visualTimers.delete(timerId);
        if (isPlaying && typeof onVisualBeatCb === 'function') {
          onVisualBeatCb(beatIdx);
        }
      }, delayMs);
      visualTimers.add(timerId);
    }

    function scheduler() {
      if (!isPlaying || !audioCtx) return;
      // 背景／鎖屏期間不排程，等回到前景再由 handleForegroundReturn 檢查健康度
      if (document.visibilityState === 'hidden') return;

      const inGrace = performance.now() < stallGraceUntil;

      // 音訊被系統暫停或中斷：寬限期內等待 resume，逾時則改為「點任一處續播」，絕不假播放卡死
      if (audioCtx.state !== 'running') {
        if (!inGrace) {
          enterAwaitGestureResume('節拍器音訊被系統暫停，點螢幕任一處即可繼續');
        }
        return;
      }

      // 殭屍時鐘看門狗：狀態顯示 running 但 currentTime 凍結 → 立即停止並等待手勢重建
      if (isClockStalled()) {
        if (!inGrace) {
          enterAwaitGestureResume('節拍器音訊時鐘已凍結，點螢幕任一處即可繼續');
        }
        return;
      }

      const now = audioCtx.currentTime;
      // 時間軸錯位保護：下一拍不可能超過 2 秒後（40 BPM 一拍也只有 1.5 秒），若發生則立即對齊
      if (nextBeatTime > now + 2) {
        nextBeatTime = now + 0.05;
      }
      // 鎖屏／切回前景後的時鐘飄移保護：若落後超過 0.5 秒直接對齊當前時間
      if (nextBeatTime < now - 0.5) {
        nextBeatTime = now + 0.05;
      }

      const metroState = StateStore.getState().metronome;
      const totalBeats = TIME_SIGNATURE_BEATS[metroState.timeSignature] || 4;
      const beatDuration = 60 / metroState.bpm;

      let guardCount = 0;
      while (nextBeatTime < now + SCHEDULE_AHEAD_SEC && guardCount < 8) {
        const safeBeat = currentBeatIndex % totalBeats;
        scheduleBeat(safeBeat, nextBeatTime, metroState);
        nextBeatTime += beatDuration;
        currentBeatIndex = (safeBeat + 1) % totalBeats;
        guardCount += 1;
      }
    }

    function handleForegroundReturn() {
      if (!isPlaying || !audioCtx) return;
      clearVisualTimers();

      if (recoveryCheckTimer) {
        clearTimeout(recoveryCheckTimer);
        recoveryCheckTimer = null;
      }

      // 先嘗試非手勢恢復（部分情況 iPadOS 允許），再用「時鐘是否真的有前進」驗證，而不是只看 state
      if (audioCtx.state !== 'running') {
        audioCtx.resume().catch(() => {});
      }
      ensureVoiceBuffers(audioCtx);

      const probeCtx = audioCtx;
      const t0 = probeCtx.currentTime;
      const p0 = performance.now();

      recoveryCheckTimer = setTimeout(() => {
        recoveryCheckTimer = null;
        if (!isPlaying || audioCtx !== probeCtx) return;

        const ctxAdvanced = probeCtx.currentTime - t0;
        const realElapsed = (performance.now() - p0) / 1000;
        const healthy =
          probeCtx.state === 'running' && realElapsed > 0 && ctxAdvanced > realElapsed * 0.5;

        if (healthy) {
          // 快速恢復成功：對齊音訊時鐘後繼續排程
          ctxNeedsRebuild = false;
          resetClockProbe();
          stallGraceUntil = performance.now() + STALL_GRACE_MS;
          nextBeatTime = probeCtx.currentTime + 0.05;
          scheduler();
        } else {
          // 系統不允許自動恢復（interrupted／suspended／殭屍時鐘）→ 等待點任一處自動重建續播
          enterAwaitGestureResume('螢幕已喚醒：點螢幕任一處即可繼續節拍');
        }
      }, 450);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        clearVisualTimers();
        // 一旦進入背景／鎖屏，下一次手動啟動一律重建全新 AudioContext（除非快速恢復驗證為健康）
        ctxNeedsRebuild = true;
        if (typeof onVisualBeatCb === 'function') onVisualBeatCb(-1);
      } else if (document.visibilityState === 'visible') {
        handleForegroundReturn();
      }
    });

    window.addEventListener('pageshow', (e) => {
      if (e && e.persisted) ctxNeedsRebuild = true;
      handleForegroundReturn();
    });

    // iPadOS 主畫面獨立 PWA 有時喚醒僅觸發 focus 未觸發 visibilitychange，一併納入恢復檢查
    window.addEventListener('focus', () => {
      if (isPlaying && !recoveryCheckTimer) {
        handleForegroundReturn();
      }
    });

    function start() {
      awaitingGestureResume = false;
      removeGestureResumeListener();

      const ctx = ensureAudioContext(true);
      if (!ctx) {
        return { ok: false, reason: '此瀏覽器不支援 Web Audio 節拍器' };
      }
      if (isPlaying) return { ok: true };

      if (schedulerTimer) {
        clearInterval(schedulerTimer);
        schedulerTimer = null;
      }

      isPlaying = true;
      currentBeatIndex = 0;
      resetClockProbe();
      stallGraceUntil = performance.now() + STALL_GRACE_MS;
      nextBeatTime = ctx.currentTime + 0.04;
      scheduler();
      schedulerTimer = setInterval(scheduler, LOOKAHEAD_MS);

      // 啟動後確認 iOS 音訊已進入 running（避免第一次點擊時仍在非同步 resume 中漏排第一拍）
      setTimeout(() => {
        if (!isPlaying || !audioCtx) return;
        if (audioCtx.state !== 'running') {
          audioCtx.resume().catch(() => {});
        } else if (nextBeatTime < audioCtx.currentTime - 0.3) {
          nextBeatTime = audioCtx.currentTime + 0.04;
        }
      }, 180);

      WakeLockManager.syncWakeLock();
      if (typeof onPlayStateChangeCb === 'function') onPlayStateChangeCb(true);
      return { ok: true };
    }

    function stop() {
      if (recoveryCheckTimer) {
        clearTimeout(recoveryCheckTimer);
        recoveryCheckTimer = null;
      }
      awaitingGestureResume = false;
      removeGestureResumeListener();
      if (!isPlaying) return;
      isPlaying = false;
      if (schedulerTimer) {
        clearInterval(schedulerTimer);
        schedulerTimer = null;
      }
      clearVisualTimers();
      stopChordAudition();
      WakeLockManager.syncWakeLock();
      if (typeof onVisualBeatCb === 'function') onVisualBeatCb(-1);
      if (typeof onPlayStateChangeCb === 'function') onPlayStateChangeCb(false);
    }

    function toggle() {
      if (isPlaying) {
        stop();
        return false;
      }
      start();
      return isPlaying;
    }

    function tapTempo() {
      ensureAudioContext(true);
      const now = performance.now();
      if (tapTimestamps.length > 0 && now - tapTimestamps[tapTimestamps.length - 1] > 2400) {
        tapTimestamps = [];
      }
      tapTimestamps.push(now);
      if (tapTimestamps.length > 6) {
        tapTimestamps.shift();
      }
      if (tapTimestamps.length < 2) return null;

      let totalInterval = 0;
      for (let i = 1; i < tapTimestamps.length; i++) {
        totalInterval += tapTimestamps[i] - tapTimestamps[i - 1];
      }
      const avgMs = totalInterval / (tapTimestamps.length - 1);
      if (avgMs <= 0) return null;
      return Math.max(40, Math.min(240, Math.round(60000 / avgMs)));
    }

    return {
      start,
      stop,
      toggle,
      tapTempo,
      unlockFromGesture,
      getAudioContext: (fromUserGesture = false) => ensureAudioContext(fromUserGesture),
      playTriadAudition,
      stopChordAudition,
      playHanonPluck,
      stopHanonVoices,
      playClick,
      playSyncedSubdivision,
      isPlaying: () => isPlaying,
      isAwaitingGestureResume: () => awaitingGestureResume,
      onVisualBeat: (fn) => {
        onVisualBeatCb = fn;
      },
      onPlayStateChange: (fn) => {
        onPlayStateChangeCb = fn;
      },
      onInterrupt: (fn) => {
        onInterruptCb = fn;
      }
    };
  })();

  WakeLockManager.setCondition(() => MetronomeEngine.isPlaying());

  /* ==========================================================================
   * 4. 輸入控制模組（inputModule）
   * ========================================================================== */
  const inputModule = (() => {
    const customInputs = new Map();

    function triggerChordAudition(options = {}) {
      const { source = 'manual', immediateOnCurrentBeat = false } = options;
      const latest = StateStore.getState();
      const shouldPlay =
        source === 'auto-circle'
          ? Boolean(latest.circle?.playChordOnAuto)
          : Boolean(latest.display?.playChordOnChange);
      if (!shouldPlay) return;

      const triad = MusicTheory.buildTriad(
        latest.chord.rootPc,
        latest.chord.triadType,
        latest.display.accidentalPref
      );
      MetronomeEngine.playTriadAudition(triad, latest.metronome.bpm, {
        immediateOnCurrentBeat,
        fromUserGesture: source !== 'auto-circle'
      });
    }

    function triggerProgressionChordAudition(options = {}) {
      const { immediateOnCurrentBeat = false, fromUserGesture = false } = options;
      const latest = StateStore.getState();
      if (!latest.progression?.enabled || !latest.progression?.playChordOnStep) return;
      const steps = latest.progression.steps || [];
      if (!steps.length) return;
      const idx = Math.max(0, Math.min(steps.length - 1, latest.progression.currentStep || 0));
      const resolved = MusicTheory.resolveRomanChord(
        latest.chord.rootPc,
        steps[idx].roman,
        latest.display.accidentalPref
      );
      MetronomeEngine.playTriadAudition(resolved.triad, latest.metronome.bpm, {
        immediateOnCurrentBeat,
        fromUserGesture
      });
    }

    function dispatchAction(actionType, payload) {
      switch (actionType) {
        case 'SET_ROOT':
          StateStore.update((s) => {
            s.chord.rootPc = ((Number(payload) || 0) % 12 + 12) % 12;
            s.voicing.stepIndex = 0;
          });
          triggerChordAudition({ source: 'manual' });
          break;
        case 'STEP_ROOT_SEMITONE':
          StateStore.update((s) => {
            s.chord.rootPc = ((s.chord.rootPc + (Number(payload) || 1)) % 12 + 12) % 12;
            s.voicing.stepIndex = 0;
          });
          triggerChordAudition({ source: 'manual' });
          break;
        case 'STEP_CIRCLE_OF_FIFTHS': {
          const isObj = payload && typeof payload === 'object';
          const stepVal = isObj ? Number(payload.step) || 1 : Number(payload) || 1;
          const source = isObj && payload.source === 'auto-circle' ? 'auto-circle' : 'manual';
          const immediateOnCurrentBeat = Boolean(isObj && payload.immediateOnCurrentBeat);
          StateStore.update((s) => {
            s.chord.rootPc = MusicTheory.stepCircleOfFifths(s.chord.rootPc, stepVal);
            s.voicing.stepIndex = 0;
          });
          triggerChordAudition({ source, immediateOnCurrentBeat });
          break;
        }
        case 'SET_TRIAD_TYPE':
          StateStore.update((s) => {
            s.chord.triadType = String(payload);
            s.voicing.stepIndex = 0;
          });
          triggerChordAudition({ source: 'manual' });
          break;
        case 'SET_DISPLAY_MODE':
          StateStore.update((s) => {
            s.display.mode = payload === 'degree' ? 'degree' : 'note';
          });
          break;
        case 'SET_ACCIDENTAL_PREF':
          StateStore.update((s) => {
            s.display.accidentalPref = String(payload);
          });
          break;
        case 'TOGGLE_CIRCLE_OF_FIFTHS':
          StateStore.update((s) => {
            s.display.showCircleOfFifths =
              typeof payload === 'boolean' ? payload : !s.display.showCircleOfFifths;
          });
          break;
        case 'TOGGLE_FOCUS_MODE':
          StateStore.update((s) => {
            s.display.focusMode =
              typeof payload === 'boolean' ? payload : !s.display.focusMode;
          });
          break;
        case 'TOGGLE_LARGE_CHORD_TONES':
          StateStore.update((s) => {
            s.display.largeChordTones =
              typeof payload === 'boolean' ? payload : !s.display.largeChordTones;
          });
          break;
        case 'TOGGLE_PLAY_CHORD_ON_CHANGE':
          StateStore.update((s) => {
            s.display.playChordOnChange =
              typeof payload === 'boolean' ? payload : !s.display.playChordOnChange;
          });
          if (StateStore.getState().display.playChordOnChange) {
            triggerChordAudition({ source: 'manual' });
          } else {
            MetronomeEngine.stopChordAudition();
          }
          break;
        case 'SET_MAX_FRETS':
          StateStore.update((s) => {
            const prevTotal = s.fretboard.maxFrets;
            const nextTotal = Number(payload) === 22 ? 22 : 15;
            const wasFullRange = s.filters.minFret === 0 && s.filters.maxFret === prevTotal;
            s.fretboard.maxFrets = nextTotal;
            if (wasFullRange) {
              s.filters.minFret = 0;
              s.filters.maxFret = nextTotal;
            } else {
              const clamped = clampFretRange(s.filters.minFret, s.filters.maxFret, nextTotal);
              s.filters.minFret = clamped.minFret;
              s.filters.maxFret = clamped.maxFret;
            }
            s.voicing.stepIndex = 0;
          });
          break;
        case 'SET_STRING_SET':
          StateStore.update((s) => {
            if (payload === 'all' || MusicTheory.STRING_SETS[payload]) {
              s.filters.stringSet = payload;
              s.voicing.stepIndex = 0;
            }
          });
          break;
        case 'SET_INVERSION':
          StateStore.update((s) => {
            if (payload === 'all' || MusicTheory.INVERSIONS[payload]) {
              s.filters.inversion = payload;
              s.voicing.stepIndex = 0;
            }
          });
          break;
        case 'SET_FRET_RANGE':
          StateStore.update((s) => {
            const total = s.fretboard.maxFrets;
            const { minFret, maxFret } = clampFretRange(payload.minFret, payload.maxFret, total);
            s.filters.minFret = minFret;
            s.filters.maxFret = maxFret;
            s.voicing.stepIndex = 0;
          });
          break;
        case 'NUDGE_MIN_FRET':
          StateStore.update((s) => {
            const total = s.fretboard.maxFrets;
            const nextMin = Math.max(0, Math.min(total, s.filters.minFret + Number(payload)));
            const nextMax = Math.max(nextMin, s.filters.maxFret);
            s.filters.minFret = nextMin;
            s.filters.maxFret = nextMax;
            s.voicing.stepIndex = 0;
          });
          break;
        case 'NUDGE_MAX_FRET':
          StateStore.update((s) => {
            const total = s.fretboard.maxFrets;
            const nextMax = Math.max(0, Math.min(total, s.filters.maxFret + Number(payload)));
            const nextMin = Math.min(s.filters.minFret, nextMax);
            s.filters.minFret = nextMin;
            s.filters.maxFret = nextMax;
            s.voicing.stepIndex = 0;
          });
          break;
        case 'TOGGLE_VOICING_DRAWER':
          StateStore.update((s) => {
            const nextOpen = typeof payload === 'boolean' ? payload : !s.voicing.drawerOpen;
            s.voicing.drawerOpen = nextOpen;
            if (nextOpen && s.progression.enabled) {
              s.progression.enabled = false;
            }
          });
          break;
        case 'TOGGLE_TRAVERSAL':
          StateStore.update((s) => {
            s.voicing.traversalEnabled =
              typeof payload === 'boolean' ? payload : !s.voicing.traversalEnabled;
            s.voicing.stepIndex = 0;
          });
          break;
        case 'SET_VOICING_DIRECTION':
          StateStore.update((s) => {
            if (['up', 'down', 'up-down', 'crossing'].includes(payload)) {
              s.voicing.direction = payload;
              s.voicing.traversalEnabled = true;
              s.voicing.stepIndex = 0;
            }
          });
          break;
        case 'SET_VOICING_VIEW_STYLE':
          StateStore.update((s) => {
            if (payload === 'off') {
              s.voicing.traversalEnabled = false;
            } else {
              s.voicing.traversalEnabled = true;
              s.voicing.viewStyle = payload === 'step' ? 'step' : 'all';
            }
          });
          break;
        case 'SET_VOICING_STEP_INDEX':
          StateStore.update((s) => {
            s.voicing.stepIndex = Math.max(0, Number(payload) || 0);
          });
          break;
        case 'SET_AUTOPLAY_MS':
          StateStore.update((s) => {
            const ms = Number(payload);
            s.voicing.autoplayMs = [1500, 2500, 4000].includes(ms) ? ms : 2500;
          });
          break;
        case 'SET_METRO_BPM':
          StateStore.update((s) => {
            const nextBpm = Math.max(40, Math.min(240, Math.round(Number(payload) || 100)));
            s.metronome.bpm = nextBpm;
          });
          break;
        case 'NUDGE_METRO_BPM':
          StateStore.update((s) => {
            const nextBpm = Math.max(40, Math.min(240, s.metronome.bpm + (Number(payload) || 0)));
            s.metronome.bpm = nextBpm;
          });
          break;
        case 'SET_METRO_TIMESIG':
          StateStore.update((s) => {
            if (TIME_SIGNATURE_BEATS[payload]) {
              s.metronome.timeSignature = payload;
              s.metronome.beatStates = createDefaultBeatStates(payload);
            }
          });
          break;
        case 'SET_METRO_SUBDIV':
          StateStore.update((s) => {
            if (['quarter', 'eighth', 'triplet', 'sixteenth'].includes(payload)) {
              s.metronome.subdivision = payload;
            }
          });
          break;
        case 'SET_METRO_SYNC':
          StateStore.update((s) => {
            if (['straight', 'offbeat', 'dotted', 'swing', 'shuffle'].includes(payload)) {
              s.metronome.syncopation = payload;
            }
          });
          break;
        case 'SET_METRO_SOUND_MODE':
          StateStore.update((s) => {
            if (['click', 'voice', 'both'].includes(payload)) {
              s.metronome.soundMode = payload;
            }
          });
          break;
        case 'SET_METRO_VOLUME':
          StateStore.update((s) => {
            const ch = payload?.channel;
            const val = Number(payload?.value);
            if (['note', 'click', 'voice'].includes(ch) && Number.isFinite(val)) {
              if (!s.metronome.volumes) {
                s.metronome.volumes = { note: 80, click: 85, voice: 90 };
              }
              s.metronome.volumes[ch] = Math.max(0, Math.min(100, Math.round(val)));
            }
          });
          break;
        case 'CYCLE_METRO_BEAT':
          StateStore.update((s) => {
            const idx = Number(payload);
            if (idx >= 0 && idx < s.metronome.beatStates.length) {
              const cur = s.metronome.beatStates[idx];
              const curPos = VALID_BEAT_STATES.indexOf(cur);
              const nextState = VALID_BEAT_STATES[(curPos + 1) % VALID_BEAT_STATES.length];
              s.metronome.beatStates[idx] = nextState;
            }
          });
          break;
        case 'SET_CIRCLE_DIRECTION':
          StateStore.update((s) => {
            s.circle.direction = payload === 'fifth' ? 'fifth' : 'fourth';
          });
          break;
        case 'SET_CIRCLE_TRIGGER_MODE':
          StateStore.update((s) => {
            s.circle.triggerMode = payload === 'voicing' ? 'voicing' : 'bars';
          });
          break;
        case 'NUDGE_CIRCLE_CYCLES':
          StateStore.update((s) => {
            const nextVal = Math.max(1, Math.min(32, s.circle.cyclesPerChange + (Number(payload) || 0)));
            s.circle.cyclesPerChange = nextVal;
          });
          break;
        case 'SET_CIRCLE_AUTO_ENABLED':
          StateStore.update(
            (s) => {
              const nextVal = typeof payload === 'boolean' ? payload : !s.circle.autoEnabled;
              s.circle.autoEnabled = nextVal;
              if (nextVal && s.progression.enabled) {
                s.progression.enabled = false;
              }
            },
            { touchTimestamp: false }
          );
          break;
        case 'SET_CIRCLE_PLAY_CHORD_ON_AUTO':
          StateStore.update((s) => {
            s.circle.playChordOnAuto =
              typeof payload === 'boolean' ? payload : !s.circle.playChordOnAuto;
          });
          break;
        case 'SET_ACTIVE_TAB':
          StateStore.update(
            (s) => {
              s.ui.activeTab = String(payload);
            },
            { touchTimestamp: false }
          );
          break;
        case 'SET_EXTENSION_STATE': {
          const extKey = payload && typeof payload.key === 'string' ? payload.key : '';
          if (!extKey) break;
          const touchTimestamp = payload.touchTimestamp !== false;
          StateStore.update(
            (s) => {
              if (!s.extensions || typeof s.extensions !== 'object') {
                s.extensions = {};
              }
              s.extensions[extKey] = payload.value;
            },
            { touchTimestamp }
          );
          break;
        }
        case 'SET_HANON_BOOK':
          StateStore.update((s) => {
            const nextBook = VALID_COURSE_BOOKS.includes(payload) ? payload : 'hanon';
            const prevBook = VALID_COURSE_BOOKS.includes(s.hanon.book) ? s.hanon.book : 'hanon';
            if (!s.hanon.lastExerciseByBook || typeof s.hanon.lastExerciseByBook !== 'object') {
              s.hanon.lastExerciseByBook = { hanon: 'ex1', classical: '' };
            }
            if (s.hanon.exercise) {
              s.hanon.lastExerciseByBook[prevBook] = s.hanon.exercise;
            }
            const nextMap = getBookCoursesMap(nextBook);
            const nextOrder = getBookCourseOrder(nextBook);
            const remembered = s.hanon.lastExerciseByBook[nextBook];
            const nextEx =
              remembered && Object.prototype.hasOwnProperty.call(nextMap, remembered)
                ? remembered
                : (nextOrder[0] || (nextBook === 'classical' ? '' : 'ex1'));

            s.hanon.book = nextBook;
            s.hanon.exercise = nextEx;
            s.hanon.lastExerciseByBook[nextBook] = nextEx;

            const nextCourse = getCourseById(nextBook, nextEx);
            const barCount = Math.max(1, Array.isArray(nextCourse?.bars) ? nextCourse.bars.length : 1);
            s.hanon.loopStartBar = 1;
            s.hanon.loopEndBar = barCount;

            const targetSig =
              nextCourse?.timeSignature && TIME_SIGNATURE_BEATS[nextCourse.timeSignature]
                ? nextCourse.timeSignature
                : '4/4';
            if (s.metronome.timeSignature !== targetSig) {
              s.metronome.timeSignature = targetSig;
              s.metronome.beatStates = createDefaultBeatStates(targetSig);
            }
          });
          break;
        case 'SET_HANON_EXERCISE':
          StateStore.update((s) => {
            const exId = typeof payload === 'string' ? payload : '';
            const detectedBook = findBookByExerciseId(exId);
            const targetBook = detectedBook || (VALID_COURSE_BOOKS.includes(s.hanon.book) ? s.hanon.book : 'hanon');
            const targetOrder = getBookCourseOrder(targetBook);
            const validEx = detectedBook ? exId : (targetOrder[0] || 'ex1');

            s.hanon.book = targetBook;
            s.hanon.exercise = validEx;
            if (!s.hanon.lastExerciseByBook || typeof s.hanon.lastExerciseByBook !== 'object') {
              s.hanon.lastExerciseByBook = { hanon: 'ex1', classical: '' };
            }
            s.hanon.lastExerciseByBook[targetBook] = validEx;

            const targetCourse = getCourseById(targetBook, validEx);
            const barCount = Math.max(1, Array.isArray(targetCourse?.bars) ? targetCourse.bars.length : 1);
            if (s.hanon.loopStartBar > barCount) s.hanon.loopStartBar = 1;
            if (s.hanon.loopEndBar > barCount || !s.hanon.loopEnabled) s.hanon.loopEndBar = barCount;

            const targetSig =
              targetCourse?.timeSignature && TIME_SIGNATURE_BEATS[targetCourse.timeSignature]
                ? targetCourse.timeSignature
                : '4/4';
            if (s.metronome.timeSignature !== targetSig) {
              s.metronome.timeSignature = targetSig;
              s.metronome.beatStates = createDefaultBeatStates(targetSig);
            }
          });
          break;
        case 'SET_HANON_POS_INDEX':
          StateStore.update((s) => {
            s.hanon.posIndex = Math.max(0, Math.min(10, Math.floor(Number(payload) || 0)));
          });
          break;
        case 'STEP_HANON_POS':
          StateStore.update((s) => {
            const delta = Number(payload) || 0;
            s.hanon.posIndex = (s.hanon.posIndex + delta + 11) % 11;
          });
          break;
        case 'SET_HANON_BARS':
          StateStore.update((s) => {
            s.hanon.bars = Number(payload) === 8 ? 8 : 2;
          });
          break;
        case 'TOGGLE_HANON_TAB':
          StateStore.update((s) => {
            s.hanon.showTab = typeof payload === 'boolean' ? payload : !s.hanon.showTab;
          });
          break;
        case 'TOGGLE_HANON_FINGERING':
          StateStore.update((s) => {
            s.hanon.showFingering =
              typeof payload === 'boolean' ? payload : !s.hanon.showFingering;
          });
          break;
        case 'TOGGLE_HANON_FRETBOARD':
          StateStore.update((s) => {
            s.hanon.showFretboard =
              typeof payload === 'boolean' ? payload : !s.hanon.showFretboard;
          });
          break;
        case 'TOGGLE_HANON_PLAY_NOTES':
          StateStore.update((s) => {
            s.hanon.playNotes =
              typeof payload === 'boolean' ? payload : s.hanon.playNotes === false;
          });
          break;
        case 'CYCLE_HANON_SCORE_THEME': {
          const order = ['dark-hc', 'paper', 'sepia'];
          StateStore.update((s) => {
            const cur = order.includes(s.hanon.scoreTheme) ? s.hanon.scoreTheme : 'dark-hc';
            s.hanon.scoreTheme = order[(order.indexOf(cur) + 1) % order.length];
          });
          break;
        }
        case 'SET_HANON_SCORE_THEME':
          StateStore.update((s) => {
            s.hanon.scoreTheme = ['dark-hc', 'paper', 'sepia'].includes(payload)
              ? payload
              : 'dark-hc';
          });
          break;
        case 'SET_HANON_BARS_PER_ROW':
          StateStore.update((s) => {
            const v = String(payload);
            s.hanon.barsPerRow = ['auto', '1', '2', '4'].includes(v) ? v : 'auto';
          });
          break;
        case 'TOGGLE_HANON_BLANK_BAR':
          StateStore.update((s) => {
            s.hanon.insertBlankBar =
              typeof payload === 'boolean' ? payload : !s.hanon.insertBlankBar;
          });
          break;
        case 'TOGGLE_HANON_COUNT_IN':
          StateStore.update((s) => {
            s.hanon.countIn =
              typeof payload === 'boolean' ? payload : !(s.hanon.countIn !== false);
          });
          break;
        case 'TOGGLE_HANON_LOOP':
          StateStore.update((s) => {
            s.hanon.loopEnabled =
              typeof payload === 'boolean' ? payload : !s.hanon.loopEnabled;
          });
          break;
        case 'TOGGLE_PROGRESSION_DRAWER':
          StateStore.update((s) => {
            const nextEnabled =
              typeof payload === 'boolean' ? payload : !s.progression.enabled;
            s.progression.enabled = nextEnabled;
            if (nextEnabled) {
              s.voicing.drawerOpen = false;
              s.voicing.traversalEnabled = false;
              s.circle.autoEnabled = false;
            }
          });
          break;
        case 'SET_PROGRESSION_PRESET': {
          const preset = MusicTheory.PROGRESSION_PRESETS.find((p) => p.id === payload);
          if (!preset) break;
          StateStore.update((s) => {
            s.progression.presetId = preset.id;
            s.progression.steps = preset.steps.map((item) => ({ ...item }));
            s.progression.currentStep = 0;
          });
          triggerProgressionChordAudition({ fromUserGesture: true });
          break;
        }
        case 'SET_PROGRESSION_STEP': {
          const isObj = payload && typeof payload === 'object';
          const targetIdx = isObj ? Number(payload.index) : Number(payload);
          const fromUserGesture = isObj ? payload.fromUserGesture !== false : true;
          const immediateOnCurrentBeat = Boolean(isObj && payload.immediateOnCurrentBeat);
          StateStore.update(
            (s) => {
              const len = s.progression.steps.length || 1;
              s.progression.currentStep = Math.max(0, Math.min(len - 1, Math.floor(targetIdx || 0)));
            },
            { touchTimestamp: false }
          );
          triggerProgressionChordAudition({ fromUserGesture, immediateOnCurrentBeat });
          break;
        }
        case 'STEP_PROGRESSION': {
          const isObj = payload && typeof payload === 'object';
          const delta = isObj ? Number(payload.delta) || 1 : Number(payload) || 1;
          const fromUserGesture = isObj ? payload.fromUserGesture !== false : true;
          const immediateOnCurrentBeat = Boolean(isObj && payload.immediateOnCurrentBeat);
          StateStore.update(
            (s) => {
              const len = s.progression.steps.length || 1;
              s.progression.currentStep = ((s.progression.currentStep + delta) % len + len) % len;
            },
            { touchTimestamp: false }
          );
          triggerProgressionChordAudition({ fromUserGesture, immediateOnCurrentBeat });
          break;
        }
        case 'SET_PROGRESSION_LINK_MODE':
          StateStore.update((s) => {
            if (['voice-leading', 'position-lock', 'all'].includes(payload)) {
              s.progression.linkMode = payload;
            }
          });
          break;
        case 'CYCLE_PROGRESSION_START_INVERSION': {
          const order = ['auto', 'root', 'first', 'second'];
          StateStore.update((s) => {
            const cur = order.includes(s.progression.startInversion)
              ? s.progression.startInversion
              : 'auto';
            s.progression.startInversion = order[(order.indexOf(cur) + 1) % order.length];
          });
          break;
        }
        case 'SET_PROGRESSION_UNIFORM_BARS': {
          const bars = [1, 2, 4].includes(Number(payload)) ? Number(payload) : 1;
          StateStore.update((s) => {
            s.progression.steps = s.progression.steps.map((item) => ({ ...item, bars }));
            s.progression.presetId = 'custom';
          });
          break;
        }
        case 'SET_PROGRESSION_SLOT_ROMAN': {
          const idx = Math.floor(Number(payload?.index));
          const roman = payload?.roman;
          if (!MusicTheory.ROMAN_DEGREE_MAP[roman]) break;
          StateStore.update((s) => {
            if (idx >= 0 && idx < s.progression.steps.length) {
              s.progression.steps[idx] = { ...s.progression.steps[idx], roman };
              s.progression.presetId = 'custom';
            }
          });
          break;
        }
        case 'SET_PROGRESSION_SLOT_BARS': {
          const idx = Math.floor(Number(payload?.index));
          const bars = [1, 2, 4].includes(Number(payload?.bars)) ? Number(payload.bars) : 1;
          StateStore.update((s) => {
            if (idx >= 0 && idx < s.progression.steps.length) {
              s.progression.steps[idx] = { ...s.progression.steps[idx], bars };
              s.progression.presetId = 'custom';
            }
          });
          break;
        }
        case 'ADD_PROGRESSION_SLOT':
          StateStore.update((s) => {
            if (s.progression.steps.length >= 12) return;
            const lastBars = s.progression.steps[s.progression.steps.length - 1]?.bars || 1;
            s.progression.steps.push({ roman: 'I', bars: lastBars });
            s.progression.presetId = 'custom';
          });
          break;
        case 'REMOVE_PROGRESSION_SLOT':
          StateStore.update((s) => {
            if (s.progression.steps.length <= 2) return;
            s.progression.steps.pop();
            if (s.progression.currentStep >= s.progression.steps.length) {
              s.progression.currentStep = s.progression.steps.length - 1;
            }
            s.progression.presetId = 'custom';
          });
          break;
        case 'SET_PROGRESSION_AUDITION':
          StateStore.update((s) => {
            s.progression.playChordOnStep =
              typeof payload === 'boolean' ? payload : !s.progression.playChordOnStep;
          });
          break;
        case 'SET_HANON_LOOP_RANGE':
          StateStore.update((s) => {
            const courseBars = getCourseMaxBars(s.hanon.book, s.hanon.exercise);
            const maxBars = Math.max(1, Math.floor(Number(payload?.maxBars) || courseBars || MIN_LOOP_BARS_CAP));
            let startB = Math.max(1, Math.min(maxBars, Math.floor(Number(payload?.startBar) || s.hanon.loopStartBar || 1)));
            let endB = Math.max(1, Math.min(maxBars, Math.floor(Number(payload?.endBar) || s.hanon.loopEndBar || maxBars)));
            if (startB > endB) {
              if (payload?.changed === 'start') endB = startB;
              else startB = endB;
            }
            s.hanon.loopStartBar = startB;
            s.hanon.loopEndBar = endB;
          });
          break;
        default:
          console.warn('未知的輸入動作：', actionType);
      }
    }

    function registerCustomInput(name, initializer) {
      if (!name || typeof initializer !== 'function') return false;
      customInputs.set(name, initializer({ dispatchAction, getState: StateStore.getState }));
      return true;
    }

    return {
      dispatchAction,
      registerCustomInput,
      listRegisteredInputs: () => Array.from(customInputs.keys())
    };
  })();

  /* ==========================================================================
   * 5. SVG 五度圈轉盤渲染器（CircleOfFifthsRenderer）
   *    旋轉轉盤概念：目前主音永遠平滑旋轉至 12 點鐘正上方，音名文字反向補償保持正向
   * ========================================================================== */
  const CircleOfFifthsRenderer = (() => {
    const SVG_NS = 'http://www.w3.org/2000/svg';

    function createEl(tag, attrs = {}) {
      const el = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      return el;
    }

    function polarToCartesian(cx, cy, radius, angleDeg) {
      const rad = (angleDeg * Math.PI) / 180;
      return {
        x: cx + radius * Math.cos(rad),
        y: cy + radius * Math.sin(rad)
      };
    }

    function describeRingWedge(cx, cy, rInner, rOuter, startDeg, endDeg) {
      const p1 = polarToCartesian(cx, cy, rOuter, startDeg);
      const p2 = polarToCartesian(cx, cy, rOuter, endDeg);
      const p3 = polarToCartesian(cx, cy, rInner, endDeg);
      const p4 = polarToCartesian(cx, cy, rInner, startDeg);

      return [
        `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
        `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
        `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
        `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
        'Z'
      ].join(' ');
    }

    // 計算最短路徑的累積旋轉角度，使目前主音平滑旋轉到 12 點鐘正上方
    function computeNextTurntableAngle(prevAngle, activeIdx) {
      const safeIdx = activeIdx >= 0 ? activeIdx : 0;
      const targetMod = (((-safeIdx * 30) % 360) + 360) % 360;
      if (!Number.isFinite(prevAngle)) {
        return -safeIdx * 30;
      }
      const currentMod = ((prevAngle % 360) + 360) % 360;
      let delta = targetMod - currentMod;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      return prevAngle + delta;
    }

    function createTurntableView(mode) {
      const isCompact = mode === 'compact';
      const size = isCompact ? 180 : 280;
      const cx = size / 2;
      const cy = isCompact ? 94 : 146;
      const outerR = isCompact ? 80 : 126;
      const midR = isCompact ? 38 : 83;
      const innerR = isCompact ? 38 : 50;

      const svg = createEl('svg', {
        viewBox: `0 0 ${size} ${size}`,
        class: isCompact ? 'mini-cof-svg' : 'circle-svg',
        role: 'group',
        'aria-label': isCompact ? '精簡主音五度圈轉盤' : '五度圈主音選擇轉盤'
      });

      const translateLayer = createEl('g', {
        transform: `translate(${cx}, ${cy})`
      });
      const wheelEl = createEl('g', { class: 'cof-wheel' });
      translateLayer.appendChild(wheelEl);

      const wedgeRefs = [];
      const uprightEls = [];

      MusicTheory.CIRCLE_OF_FIFTHS.forEach((entry, idx) => {
        const centerDeg = -90 + idx * 30;
        const startDeg = centerDeg - 15;
        const endDeg = centerDeg + 15;
        const shortMajor = isCompact && entry.pc === 6 ? 'F♯' : entry.majorLabel;

        const wedgeGroup = createEl('g', {
          class: isCompact ? 'mini-cof-wedge' : 'cof-wedge',
          role: 'button',
          tabindex: '0',
          'aria-label': isCompact
            ? `選擇主音 ${entry.majorLabel}`
            : `選擇主音 ${entry.majorLabel}（關係小調 ${entry.minorLabel}）`,
          'aria-pressed': 'false'
        });

        const outerPath = createEl('path', {
          d: describeRingWedge(0, 0, midR, outerR, startDeg, endDeg),
          class: 'cof-outer-path'
        });
        wedgeGroup.appendChild(outerPath);

        let innerPath = null;
        let innerText = null;
        if (!isCompact) {
          innerPath = createEl('path', {
            d: describeRingWedge(0, 0, innerR, midR - 2, startDeg, endDeg),
            stroke: '#0f172a',
            'stroke-width': 1.2
          });
          wedgeGroup.appendChild(innerPath);
        }

        const outerLabelPos = polarToCartesian(0, 0, (midR + outerR) / 2, centerDeg);
        const outerPosWrap = createEl('g', {
          transform: `translate(${outerLabelPos.x.toFixed(2)}, ${outerLabelPos.y.toFixed(2)})`
        });
        const outerUpright = createEl('g', { class: 'cof-label-upright' });
        const outerText = createEl('text', {
          x: 0,
          y: isCompact ? 4.5 : 5,
          'text-anchor': 'middle',
          'font-size': isCompact
            ? shortMajor.length > 1
              ? 12.5
              : 14
            : entry.majorLabel.length > 3
              ? 11
              : 14,
          'font-weight': 800,
          'pointer-events': 'none'
        });
        outerText.textContent = shortMajor;
        outerUpright.appendChild(outerText);
        outerPosWrap.appendChild(outerUpright);
        wedgeGroup.appendChild(outerPosWrap);
        uprightEls.push(outerUpright);

        if (!isCompact) {
          const innerLabelPos = polarToCartesian(0, 0, (innerR + midR - 2) / 2, centerDeg);
          const innerPosWrap = createEl('g', {
            transform: `translate(${innerLabelPos.x.toFixed(2)}, ${innerLabelPos.y.toFixed(2)})`
          });
          const innerUpright = createEl('g', { class: 'cof-label-upright' });
          innerText = createEl('text', {
            x: 0,
            y: 3.8,
            'text-anchor': 'middle',
            'font-size': 10,
            'pointer-events': 'none'
          });
          innerText.textContent = entry.minorLabel;
          innerUpright.appendChild(innerText);
          innerPosWrap.appendChild(innerUpright);
          wedgeGroup.appendChild(innerPosWrap);
          uprightEls.push(innerUpright);
        }

        wheelEl.appendChild(wedgeGroup);
        wedgeRefs.push({
          entry,
          idx,
          wedgeGroup,
          outerPath,
          innerPath,
          outerText,
          innerText
        });
      });

      // 外圈方向盤防滑刻度環（轉動時提供清楚的方向盤旋轉視覺回饋）
      const rimTicksGroup = createEl('g', { 'pointer-events': 'none', opacity: '0.55' });
      const tickCount = isCompact ? 12 : 24;
      for (let t = 0; t < tickCount; t++) {
        const deg = -90 + (360 / tickCount) * t;
        const pInner = polarToCartesian(0, 0, outerR + 1, deg);
        const pOuter = polarToCartesian(0, 0, outerR + (t % 2 === 0 ? 4.5 : 3), deg);
        rimTicksGroup.appendChild(
          createEl('line', {
            x1: pInner.x.toFixed(2),
            y1: pInner.y.toFixed(2),
            x2: pOuter.x.toFixed(2),
            y2: pOuter.y.toFixed(2),
            stroke: t % 2 === 0 ? '#64748b' : '#334155',
            'stroke-width': t % 2 === 0 ? 1.4 : 1,
            'stroke-linecap': 'round'
          })
        );
      }
      wheelEl.appendChild(rimTicksGroup);

      svg.appendChild(translateLayer);

      // 12 點鐘正上方固定指針（A+ 薄荷青綠標示 12 點鐘主音）
      const pointerHalfW = isCompact ? 5.5 : 7.5;
      const pointerTopY = isCompact ? 1.5 : 3;
      const pointerTipY = isCompact ? 11 : 16;
      svg.appendChild(
        createEl('polygon', {
          points: `${cx - pointerHalfW},${pointerTopY} ${cx + pointerHalfW},${pointerTopY} ${cx},${pointerTipY}`,
          fill: '#68dfc5',
          stroke: '#09221e',
          'stroke-width': isCompact ? 1 : 1.2,
          'pointer-events': 'none'
        })
      );

      // 中心資訊圓盤（清爽模式下點擊可快速開關自動換調）
      const centerGroup = createEl('g', { class: 'cof-center-hit' });
      const centerCircle = createEl('circle', {
        cx,
        cy,
        r: innerR - (isCompact ? 2 : 3),
        fill: '#0d141e',
        stroke: '#293746',
        'stroke-width': 1.5
      });
      centerGroup.appendChild(centerCircle);

      const centerChord = createEl('text', {
        x: cx,
        y: isCompact ? cy + 2 : cy - 3,
        'text-anchor': 'middle',
        fill: '#e6edf4',
        'font-weight': 800,
        'pointer-events': 'none'
      });
      centerGroup.appendChild(centerChord);

      const centerSub = createEl('text', {
        x: cx,
        y: isCompact ? cy + 16 : cy + 15,
        'text-anchor': 'middle',
        fill: '#96aabd',
        'font-size': isCompact ? 9.5 : 10.5,
        'font-weight': 700,
        'pointer-events': 'none'
      });
      centerGroup.appendChild(centerSub);

      svg.appendChild(centerGroup);

      const view = {
        mode,
        size,
        cx,
        cy,
        svg,
        wheelEl,
        wedgeRefs,
        uprightEls,
        centerGroup,
        centerCircle,
        centerChord,
        centerSub,
        angle: Number.NaN,
        isDragging: false,
        suppressNextClick: false,
        lastCommittedPc: null,
        onSelectRoot: null,
        onCenterClick: null
      };

      const applyAngleImmediate = (deg) => {
        view.angle = deg;
        view.wheelEl.style.transform = `rotate(${deg}deg)`;
        const counterRot = `rotate(${-deg}deg)`;
        view.uprightEls.forEach((el) => {
          el.style.transform = counterRot;
        });
      };

      const normalizeDeltaDeg = (d) => ((((d + 180) % 360) + 360) % 360) - 180;

      // 方向盤式觸控／滑鼠拖曳旋轉：手指按住五度圈直接轉動，即時切換 12 點鐘主音，放手磁吸對齊 30° 刻度
      let activePointerId = null;
      let dragStartWheelAngle = 0;
      let lastPointerAngle = 0;
      let totalDragDeg = 0;
      let centerClientX = 0;
      let centerClientY = 0;

      const getPointerAngle = (e) =>
        (Math.atan2(e.clientY - centerClientY, e.clientX - centerClientX) * 180) / Math.PI;

      wheelEl.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const rect = svg.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        centerClientX = rect.left + (cx / size) * rect.width;
        centerClientY = rect.top + (cy / size) * rect.height;

        activePointerId = e.pointerId;
        dragStartWheelAngle = Number.isFinite(view.angle) ? view.angle : 0;
        lastPointerAngle = getPointerAngle(e);
        totalDragDeg = 0;
        view.isDragging = false;
        view.suppressNextClick = false;
      });

      wheelEl.addEventListener('pointermove', (e) => {
        if (e.pointerId !== activePointerId) return;
        const curAngle = getPointerAngle(e);
        const stepDeg = normalizeDeltaDeg(curAngle - lastPointerAngle);
        lastPointerAngle = curAngle;
        totalDragDeg += stepDeg;

        if (!view.isDragging && Math.abs(totalDragDeg) >= 4.5) {
          view.isDragging = true;
          view.suppressNextClick = true;
          svg.classList.add('is-dragging');
          try {
            wheelEl.setPointerCapture(e.pointerId);
          } catch (_err) {
            // 忽略不支援 pointer capture 的情境
          }
        }

        if (view.isDragging) {
          e.preventDefault();
          const liveAngle = dragStartWheelAngle + totalDragDeg;
          applyAngleImmediate(liveAngle);

          const snappedIdx = ((-Math.round(liveAngle / 30)) % 12 + 12) % 12;
          const snappedPc = MusicTheory.CIRCLE_OF_FIFTHS[snappedIdx].pc;
          if (snappedPc !== view.lastCommittedPc) {
            view.lastCommittedPc = snappedPc;
            if (typeof view.onSelectRoot === 'function') {
              view.onSelectRoot(snappedPc);
            }
          }
        }
      });

      const finishWheelDrag = (e) => {
        if (e.pointerId !== activePointerId) return;
        activePointerId = null;
        try {
          wheelEl.releasePointerCapture(e.pointerId);
        } catch (_err) {
          // 忽略
        }
        if (view.isDragging) {
          view.isDragging = false;
          svg.classList.remove('is-dragging');
          const snappedAngle = Math.round(view.angle / 30) * 30;
          applyAngleImmediate(snappedAngle);
          const snappedIdx = ((-Math.round(snappedAngle / 30)) % 12 + 12) % 12;
          const snappedPc = MusicTheory.CIRCLE_OF_FIFTHS[snappedIdx].pc;
          if (snappedPc !== view.lastCommittedPc) {
            view.lastCommittedPc = snappedPc;
            if (typeof view.onSelectRoot === 'function') {
              view.onSelectRoot(snappedPc);
            }
          }
          setTimeout(() => {
            view.suppressNextClick = false;
          }, 80);
        }
      };

      wheelEl.addEventListener('pointerup', finishWheelDrag);
      wheelEl.addEventListener('pointercancel', finishWheelDrag);

      // iPadOS Safari 保底防捲動：拖曳方向盤期間阻止頁面跟隨滑動
      svg.addEventListener(
        'touchmove',
        (e) => {
          if (activePointerId !== null) e.preventDefault();
        },
        { passive: false }
      );

      // 額外支援滑鼠滾輪／觸控板微調旋轉方向盤
      let lastWheelStepTs = 0;
      svg.addEventListener(
        'wheel',
        (e) => {
          const now = Date.now();
          if (now - lastWheelStepTs < 110) return;
          if (Math.abs(e.deltaY) < 4 && Math.abs(e.deltaX) < 4) return;
          e.preventDefault();
          lastWheelStepTs = now;
          const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
          const step = delta > 0 ? 1 : -1;
          const curPc =
            view.lastCommittedPc !== null ? view.lastCommittedPc : MusicTheory.CIRCLE_OF_FIFTHS[0].pc;
          const nextPc = MusicTheory.stepCircleOfFifths(curPc, step);
          if (typeof view.onSelectRoot === 'function') {
            view.onSelectRoot(nextPc);
          }
        },
        { passive: false }
      );

      wedgeRefs.forEach((ref) => {
        const handleSelect = () => {
          if (view.suppressNextClick) {
            view.suppressNextClick = false;
            return;
          }
          if (typeof view.onSelectRoot === 'function') view.onSelectRoot(ref.entry.pc);
        };
        ref.wedgeGroup.addEventListener('click', handleSelect);
        ref.wedgeGroup.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSelect();
          }
        });
      });

      centerGroup.addEventListener('click', () => {
        if (typeof view.onCenterClick === 'function') view.onCenterClick();
      });

      return view;
    }

    function updateTurntableView(containerEl, mode, triad, onSelectRoot, options = {}) {
      let view = containerEl._cofView;
      if (!view || view.mode !== mode || view.svg.parentElement !== containerEl) {
        view = createTurntableView(mode);
        containerEl.innerHTML = '';
        containerEl.appendChild(view.svg);
        containerEl._cofView = view;
      }

      view.onSelectRoot = onSelectRoot;
      view.onCenterClick = options.onCenterClick || null;
      view.lastCommittedPc = triad.rootPc;

      const isCompact = mode === 'compact';
      const activeIdx = MusicTheory.CIRCLE_OF_FIFTHS.findIndex((item) => item.pc === triad.rootPc);

      // 拖曳旋轉期間讓轉盤 1:1 跟隨手指不強制回彈；放手或點選後平滑旋轉使主音對準 12 點鐘
      if (!view.isDragging) {
        const nextAngle = computeNextTurntableAngle(view.angle, activeIdx);
        view.angle = nextAngle;
        view.wheelEl.style.transform = `rotate(${nextAngle}deg)`;
        const counterRot = `rotate(${-nextAngle}deg)`;
        view.uprightEls.forEach((el) => {
          el.style.transform = counterRot;
        });
      }

      view.wedgeRefs.forEach(({ entry, idx, wedgeGroup, outerPath, innerPath, outerText, innerText }) => {
        const isActive = entry.pc === triad.rootPc;
        const isNeighbor =
          activeIdx !== -1 &&
          (idx === (activeIdx + 1) % 12 || idx === (activeIdx + 11) % 12);

        wedgeGroup.setAttribute('aria-pressed', String(isActive));
        outerPath.setAttribute('fill', isActive ? '#68dfc5' : isNeighbor ? '#1e3044' : '#141f2c');
        outerPath.setAttribute('stroke', isActive ? '#b2efce' : isNeighbor ? '#475d71' : '#0a1018');
        outerPath.setAttribute('stroke-width', String(isActive ? (isCompact ? 1.8 : 2) : isCompact ? 1.2 : 1.4));
        outerText.setAttribute('fill', isActive ? '#09221e' : isNeighbor ? '#e6edf4' : '#c2cfdb');

        if (innerPath) {
          innerPath.setAttribute('fill', isActive ? 'rgba(104, 223, 197, 0.18)' : '#0d141e');
        }
        if (innerText) {
          innerText.setAttribute('fill', isActive ? '#68dfc5' : '#96aabd');
          innerText.setAttribute('font-weight', isActive ? '700' : '500');
        }
      });

      const autoEnabled = Boolean(options.autoEnabled);
      const autoStatusText = options.autoStatusText || '';

      view.centerCircle.setAttribute('stroke', autoEnabled ? '#68dfc5' : '#293746');
      view.centerCircle.setAttribute('stroke-width', autoEnabled ? '2.2' : '1.5');
      view.centerChord.textContent = triad.shortSymbol;
      view.centerChord.setAttribute(
        'font-size',
        isCompact
          ? triad.shortSymbol.length > 4
            ? '12.5'
            : '15'
          : triad.shortSymbol.length > 4
            ? '16.5'
            : '19.5'
      );

      if (isCompact) {
        if (autoStatusText) {
          view.centerChord.setAttribute('y', String(94 - 2));
          view.centerSub.textContent = autoStatusText;
          view.centerSub.setAttribute('fill', '#68dfc5');
        } else {
          view.centerChord.setAttribute('y', String(94 + 5));
          view.centerSub.textContent = '';
        }
      } else {
        view.centerSub.textContent = autoStatusText || triad.type.nameZh;
        view.centerSub.setAttribute('fill', autoEnabled ? '#68dfc5' : '#96aabd');
      }
    }

    function render(containerEl, triad, onSelectRoot, options = {}) {
      updateTurntableView(containerEl, 'full', triad, onSelectRoot, options);
    }

    // 清爽模式專用：單環精簡五度圈轉盤（僅 12 主音，移除內圈小三度，主音永遠置頂）
    function renderCompactMajorOnly(containerEl, triad, onSelectRoot, options = {}) {
      updateTurntableView(containerEl, 'compact', triad, onSelectRoot, options);
    }

    return { render, renderCompactMajorOnly };
  })();

  /* ==========================================================================
   * 6. 響應式 SVG 6 弦吉他指板渲染器（FretboardRenderer）
   *    支援：弦組過濾淡化(0.12)、把位範圍框選色塊、轉位指型細線連接、Up & Down 步進聚焦
   * ========================================================================== */
  const FretboardRenderer = (() => {
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const SINGLE_INLAY_FRETS = new Set([3, 5, 7, 9, 15, 17, 19, 21]);
    const DOUBLE_INLAY_FRETS = new Set([12]);
    const ACCENT_FRET_NUMBERS = new Set([0, 3, 5, 7, 9, 12, 15, 17, 19, 21]);
    const DIMMED_OPACITY = 0.12;

    // A.css 石墨錄音室色碼：根音紅、三音藍、五音黃，實色音點文字用 --on-tone (#10151c)
    const ROLE_STYLES = {
      root: { fill: '#ff7977', stroke: '#ffc2b9', text: '#10151c' },
      third: { fill: '#67bfff', stroke: '#b2dfff', text: '#10151c' },
      fifth: { fill: '#ffc452', stroke: '#ffe2a5', text: '#10151c' }
    };

    // 轉位連線統一採淡紫色 (--voicing-accent #bba6ff)
    const INVERSION_LINE_COLORS = {
      root: '#bba6ff',
      first: '#bba6ff',
      second: '#bba6ff'
    };

    function createEl(tag, attrs = {}) {
      const el = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      return el;
    }

    function render(containerEl, triad, options) {
      const {
        totalFrets,
        displayMode,
        filters,
        voicingState,
        effectiveStringSet,
        activeColumnVoicingIds,
        allMatchedVoicings,
        inRangeVoicings,
        activeVoicingId,
        selectedCellKey,
        onNoteTap,
        onVoicingTap
      } = options;

      const resolvedStringSet = effectiveStringSet || filters.stringSet;
      const hasStringSetFilter = resolvedStringSet !== 'all';
      const hasInversionFilter = filters.inversion !== 'all';
      const hasFretRangeBox = filters.minFret > 0 || filters.maxFret < totalFrets;
      const isTraversalMode = Boolean(voicingState.traversalEnabled);
      const isCrossingMode = isTraversalMode && voicingState.direction === 'crossing';
      const shouldDrawShapeLines = hasStringSetFilter || hasInversionFilter || isTraversalMode;

      const activeStringSet = new Set(
        hasStringSetFilter
          ? (MusicTheory.STRING_SETS[resolvedStringSet]?.strings || [1, 2, 3])
          : [1, 2, 3, 4, 5, 6]
      );
      const activeColumnSet =
        isCrossingMode && Array.isArray(activeColumnVoicingIds)
          ? new Set(activeColumnVoicingIds)
          : null;

      // 幾何尺寸配置（修長比例，在 1024×768 iPad 橫向一頁內完整呈現指板與行進列）
      const labelColWidth = 54;
      const openColWidth = 56;
      const nutWidth = 8;
      const fretWidth = totalFrets === 22 ? 68 : 70;
      const rightPad = 24;
      const topPad = isTraversalMode || hasFretRangeBox || shouldDrawShapeLines ? 38 : 20;
      const bottomNumHeight = 30;
      const stringGap = 38;

      const boardTop = topPad;
      const boardHeight = stringGap * 5 + 32;
      const firstStringY = boardTop + 16;
      const nutX = labelColWidth + openColWidth;
      const boardStartX = nutX + nutWidth;
      const boardWidth = totalFrets * fretWidth;

      const totalWidth = boardStartX + boardWidth + rightPad;
      const totalHeight = boardTop + boardHeight + bottomNumHeight;

      const getFretCenterX = (fret) =>
        fret === 0
          ? labelColWidth + openColWidth / 2
          : boardStartX + fret * fretWidth - fretWidth / 2;

      const getFretLeftEdge = (fret) =>
        fret === 0 ? labelColWidth : boardStartX + (fret - 1) * fretWidth;

      const getFretRightEdge = (fret) =>
        fret === 0 ? nutX : boardStartX + fret * fretWidth;

      const getStringY = (stringNumber) => firstStringY + (stringNumber - 1) * stringGap;

      const svg = createEl('svg', {
        viewBox: `0 0 ${totalWidth} ${totalHeight}`,
        class: 'fretboard-svg',
        role: 'img',
        'aria-label': `${triad.displayName} 吉他指板圖（0 至 ${totalFrets} 格）`
      });

      // 漸層定義
      const defs = createEl('defs');
      const woodGrad = createEl('linearGradient', { id: 'fb-wood-grad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' });
      woodGrad.appendChild(createEl('stop', { offset: '0%', 'stop-color': '#231e1b' }));
      woodGrad.appendChild(createEl('stop', { offset: '50%', 'stop-color': '#1b1715' }));
      woodGrad.appendChild(createEl('stop', { offset: '100%', 'stop-color': '#241f1c' }));
      defs.appendChild(woodGrad);

      const nutGrad = createEl('linearGradient', { id: 'fb-nut-grad', x1: '0%', y1: '0%', x2: '100%', y2: '0%' });
      nutGrad.appendChild(createEl('stop', { offset: '0%', 'stop-color': '#cbd5e1' }));
      nutGrad.appendChild(createEl('stop', { offset: '50%', 'stop-color': '#f8fafc' }));
      nutGrad.appendChild(createEl('stop', { offset: '100%', 'stop-color': '#94a3b8' }));
      defs.appendChild(nutGrad);
      svg.appendChild(defs);

      // 開放弦區背景
      svg.appendChild(
        createEl('rect', {
          x: labelColWidth,
          y: boardTop,
          width: openColWidth,
          height: boardHeight,
          rx: 8,
          fill: '#131d30',
          stroke: '#273549',
          'stroke-width': 1
        })
      );

      // 指板主底板
      svg.appendChild(
        createEl('rect', {
          x: nutX,
          y: boardTop,
          width: nutWidth + boardWidth,
          height: boardHeight,
          rx: 6,
          fill: 'url(#fb-wood-grad)',
          stroke: '#3c342e',
          'stroke-width': 1.5
        })
      );

      // 弦組過濾背景高亮帶
      if (hasStringSetFilter) {
        const setNums = MusicTheory.STRING_SETS[resolvedStringSet].strings;
        const minStrY = getStringY(Math.min(...setNums)) - 17;
        const maxStrY = getStringY(Math.max(...setNums)) + 17;
        svg.appendChild(
          createEl('rect', {
            x: labelColWidth + 2,
            y: minStrY,
            width: openColWidth + nutWidth + boardWidth - 4,
            height: maxStrY - minStrY,
            rx: 6,
            fill: 'rgba(167, 139, 250, 0.08)',
            stroke: 'rgba(167, 139, 250, 0.28)',
            'stroke-width': 1
          })
        );
      }

      // 把位範圍框選半透明色塊與邊框
      if (hasFretRangeBox) {
        const boxX = getFretLeftEdge(filters.minFret);
        const boxRight = getFretRightEdge(filters.maxFret);
        const boxW = Math.max(24, boxRight - boxX);

        svg.appendChild(
          createEl('rect', {
            x: boxX,
            y: boardTop - 2,
            width: boxW,
            height: boardHeight + 4,
            rx: 7,
            fill: 'rgba(56, 189, 248, 0.11)',
            stroke: '#38bdf8',
            'stroke-width': 2,
            'stroke-dasharray': '6 4'
          })
        );

        // 若頂部無指型膠囊標籤時，於框選上方顯示把位區間文字避免重疊
        const willShowTopPills =
          shouldDrawShapeLines &&
          (isTraversalMode || hasStringSetFilter) &&
          inRangeVoicings.length > 0;
        if (!willShowTopPills) {
          const rangeLabel = createEl('text', {
            x: boxX + boxW / 2,
            y: boardTop - 12,
            'text-anchor': 'middle',
            fill: '#7dd3fc',
            'font-size': 12.5,
            'font-weight': 700
          });
          rangeLabel.textContent = `把位區間：第 ${filters.minFret}–${filters.maxFret} 格`;
          svg.appendChild(rangeLabel);
        }
      }

      // 上弦枕（Nut）
      svg.appendChild(
        createEl('rect', {
          x: nutX,
          y: boardTop,
          width: nutWidth,
          height: boardHeight,
          fill: 'url(#fb-nut-grad)'
        })
      );

      // 琴衍與品記圓點
      const midBoardY = boardTop + boardHeight / 2;
      for (let fret = 1; fret <= totalFrets; fret++) {
        const fretX = boardStartX + fret * fretWidth;
        const fretCenterX = fretX - fretWidth / 2;
        const inFretBox = fret >= filters.minFret && fret <= filters.maxFret;

        svg.appendChild(
          createEl('line', {
            x1: fretX,
            y1: boardTop + 1,
            x2: fretX,
            y2: boardTop + boardHeight - 1,
            stroke: fret === 12 ? '#94a3b8' : '#64748b',
            'stroke-width': fret === 12 ? 2.8 : 2,
            opacity: hasFretRangeBox && !inFretBox ? 0.45 : 1
          })
        );

        if (SINGLE_INLAY_FRETS.has(fret)) {
          svg.appendChild(
            createEl('circle', {
              cx: fretCenterX,
              cy: midBoardY,
              r: 7.5,
              fill: '#94a3b8',
              opacity: 0.25
            })
          );
        } else if (DOUBLE_INLAY_FRETS.has(fret)) {
          svg.appendChild(
            createEl('circle', {
              cx: fretCenterX,
              cy: firstStringY + stringGap * 1.5,
              r: 7.5,
              fill: '#cbd5e1',
              opacity: 0.3
            })
          );
          svg.appendChild(
            createEl('circle', {
              cx: fretCenterX,
              cy: firstStringY + stringGap * 3.5,
              r: 7.5,
              fill: '#cbd5e1',
              opacity: 0.3
            })
          );
        }
      }

      // 格數編號（0 ～ totalFrets）
      const fretNumY = boardTop + boardHeight + 23;
      for (let fret = 0; fret <= totalFrets; fret++) {
        const cx = getFretCenterX(fret);
        const isAccent = ACCENT_FRET_NUMBERS.has(fret);
        const inRange = fret >= filters.minFret && fret <= filters.maxFret;

        const numText = createEl('text', {
          x: cx,
          y: fretNumY,
          'text-anchor': 'middle',
          fill: hasFretRangeBox
            ? inRange
              ? '#7dd3fc'
              : '#475569'
            : isAccent
              ? '#e2e8f0'
              : '#64748b',
          'font-size': isAccent || (hasFretRangeBox && inRange) ? 14 : 12.5,
          'font-weight': isAccent || (hasFretRangeBox && inRange) ? 700 : 500
        });
        numText.textContent = String(fret);
        svg.appendChild(numText);
      }

      // 繪製 6 條弦（選定特定弦組時，其餘弦淡化至 opacity 0.12）
      MusicTheory.STANDARD_STRINGS.forEach((strInfo) => {
        const y = getStringY(strInfo.stringNumber);
        const isInSet = activeStringSet.has(strInfo.stringNumber);

        const strLabel = createEl('text', {
          x: labelColWidth - 12,
          y: y + 5,
          'text-anchor': 'end',
          fill: isInSet ? '#cbd5e1' : '#94a3b8',
          opacity: isInSet ? 1 : DIMMED_OPACITY + 0.13,
          'font-size': 13.5,
          'font-weight': 700
        });
        strLabel.textContent = `${strInfo.stringNumber} ${strInfo.label}`;
        svg.appendChild(strLabel);

        svg.appendChild(
          createEl('line', {
            x1: labelColWidth + 4,
            y1: y,
            x2: boardStartX + boardWidth,
            y2: y,
            stroke: strInfo.stringNumber >= 4 ? '#b8a99a' : '#cbd5e1',
            'stroke-width': strInfo.gauge,
            opacity: isInSet ? 0.88 : DIMMED_OPACITY
          })
        );
      });

      // 計算哪些 Close Voicing 指型與音點應高亮呈現
      const isStepFocus = isTraversalMode && voicingState.viewStyle === 'step';
      const highlightedCellKeys = new Set();
      const focusedCellKeys = new Set();
      const cellToVoicingMap = new Map();

      if (shouldDrawShapeLines) {
        inRangeVoicings.forEach((shape) => {
          const isFocusedShape = isTraversalMode && shape.id === activeVoicingId;
          const isInActiveColumn = !activeColumnSet || activeColumnSet.has(shape.id);
          const isShapeHighlighted = isStepFocus
            ? isFocusedShape
            : isInActiveColumn;

          shape.notes.forEach((n) => {
            const key = `${n.stringNumber}-${n.fret}`;
            if (isFocusedShape) {
              focusedCellKeys.add(key);
              cellToVoicingMap.set(key, shape);
            } else if (!cellToVoicingMap.has(key) && isInActiveColumn) {
              cellToVoicingMap.set(key, shape);
            }
            if (isShapeHighlighted) {
              highlightedCellKeys.add(key);
            }
          });
        });
      }

      // 繪製 Close Voicing 三音連線層（置於音點之下、弦線之上）
      if (shouldDrawShapeLines) {
        const linesLayer = createEl('g', { class: 'voicing-lines-layer' });

        // 先畫區間外或非聚焦的淡化連線，再畫高亮與聚焦連線，避免遮擋
        const sortedForDraw = [...allMatchedVoicings].sort((a, b) => {
          const score = (s) => {
            if (isTraversalMode && s.id === activeVoicingId) return 3;
            const inCol = !activeColumnSet || activeColumnSet.has(s.id);
            if (s.inFretRange && !isStepFocus && inCol) return 2;
            return 1;
          };
          return score(a) - score(b);
        });

        sortedForDraw.forEach((shape) => {
          const isFocused = isTraversalMode && shape.id === activeVoicingId;
          const inCol = !activeColumnSet || activeColumnSet.has(shape.id);
          const isActiveInView = shape.inFretRange && (!isStepFocus ? inCol : isFocused);
          const pointsStr = shape.notes
            .map((n) => `${getFretCenterX(n.fret).toFixed(1)},${getStringY(n.stringNumber).toFixed(1)}`)
            .join(' ');

          const lineColor = isFocused
            ? '#c4b5fd'
            : INVERSION_LINE_COLORS[shape.inversion.id] || '#94a3b8';

          linesLayer.appendChild(
            createEl('polyline', {
              points: pointsStr,
              fill: 'none',
              stroke: lineColor,
              'stroke-width': isFocused ? 4.2 : 2.8,
              'stroke-linecap': 'round',
              'stroke-linejoin': 'round',
              opacity: isFocused ? 0.92 : isActiveInView ? 0.62 : DIMMED_OPACITY
            })
          );
        });

        // 頂部把位標籤與方向箭頭（同弦組模式顯示各把位標籤；Crossing 跨弦模式僅於當前聚焦指型顯示單一清晰標籤）
        const showAllPills =
          !isCrossingMode &&
          inRangeVoicings.length > 0 &&
          (hasStringSetFilter || (isTraversalMode && inRangeVoicings.length <= 8));

        if (showAllPills) {
          const centers = inRangeVoicings.map((v) => {
            const xs = v.notes.map((n) => getFretCenterX(n.fret));
            return (Math.min(...xs) + Math.max(...xs)) / 2;
          });

          if (isTraversalMode && hasStringSetFilter) {
            for (let i = 0; i < centers.length - 1; i++) {
              const midX = (centers[i] + centers[i + 1]) / 2;
              const arrowSymbol =
                voicingState.direction === 'up'
                  ? '→'
                  : voicingState.direction === 'down'
                    ? '←'
                    : '⇄';
              const arrowText = createEl('text', {
                x: midX,
                y: 23,
                'text-anchor': 'middle',
                fill: '#a78bfa',
                'font-size': 14.5,
                'font-weight': 800,
                opacity: 0.8
              });
              arrowText.textContent = arrowSymbol;
              linesLayer.appendChild(arrowText);
            }
          }

          const totalCount = inRangeVoicings.length;
          inRangeVoicings.forEach((shape, idx) => {
            const isFocused = isTraversalMode && shape.id === activeVoicingId;
            const isDimmedPill = isStepFocus && !isFocused;
            const centerX = centers[idx];
            const displayNum =
              isTraversalMode && voicingState.direction === 'down'
                ? totalCount - idx
                : idx + 1;
            const shortInv =
              shape.inversion.id === 'root'
                ? '原位'
                : shape.inversion.id === 'first'
                  ? '一轉'
                  : '二轉';
            const pillLabel = isTraversalMode ? `#${displayNum} ${shortInv}` : shortInv;
            const pillWidth = isTraversalMode ? 68 : 48;

            const tagGroup = createEl('g', {
              opacity: isDimmedPill ? 0.25 : 1,
              cursor: isTraversalMode ? 'pointer' : 'default'
            });

            tagGroup.appendChild(
              createEl('rect', {
                x: centerX - pillWidth / 2,
                y: 6,
                width: pillWidth,
                height: 23,
                rx: 11.5,
                fill: isFocused ? '#7c3aed' : '#1e293b',
                stroke: isFocused ? '#ddd6fe' : '#475569',
                'stroke-width': isFocused ? 1.8 : 1.1
              })
            );

            const tagText = createEl('text', {
              x: centerX,
              y: 21.5,
              'text-anchor': 'middle',
              fill: isFocused ? '#ffffff' : '#cbd5e1',
              'font-size': 11.5,
              'font-weight': 700,
              'pointer-events': 'none'
            });
            tagText.textContent = pillLabel;
            tagGroup.appendChild(tagText);

            if (isTraversalMode) {
              tagGroup.addEventListener('click', () => {
                if (typeof onVoicingTap === 'function') onVoicingTap(idx);
              });
            }

            linesLayer.appendChild(tagGroup);
          });
        } else if (isTraversalMode) {
          // 全部弦組且把位較多時，僅於當前聚焦指型頂部顯示單一清晰標籤避免重疊
          const activeShape = inRangeVoicings.find((v) => v.id === activeVoicingId);
          if (activeShape) {
            const xs = activeShape.notes.map((n) => getFretCenterX(n.fret));
            const centerX = (Math.min(...xs) + Math.max(...xs)) / 2;
            const pillLabel = `${activeShape.stringSetId}弦 · ${activeShape.inversion.nameZh}`;
            const pillWidth = 112;

            linesLayer.appendChild(
              createEl('rect', {
                x: centerX - pillWidth / 2,
                y: 6,
                width: pillWidth,
                height: 23,
                rx: 11.5,
                fill: '#7c3aed',
                stroke: '#ddd6fe',
                'stroke-width': 1.8
              })
            );
            const tagText = createEl('text', {
              x: centerX,
              y: 21.5,
              'text-anchor': 'middle',
              fill: '#ffffff',
              'font-size': 11.5,
              'font-weight': 700
            });
            tagText.textContent = pillLabel;
            linesLayer.appendChild(tagText);
          }
        }

        svg.appendChild(linesLayer);
      }

      // 繪製音點層：依據弦組、把位範圍、轉位指型與單步聚焦決定高亮或淡化 (opacity: 0.12)
      const notesLayer = createEl('g', { class: 'fret-notes-layer' });

      MusicTheory.STANDARD_STRINGS.forEach((strInfo) => {
        const isInStringSet = activeStringSet.has(strInfo.stringNumber);

        for (let fret = 0; fret <= totalFrets; fret++) {
          const pc = (strInfo.openPc + fret) % 12;
          const tone = triad.toneByPc.get(pc);
          if (!tone) continue;

          const cellKey = `${strInfo.stringNumber}-${fret}`;
          const isInFretRange = fret >= filters.minFret && fret <= filters.maxFret;

          // 決定該音點是否高亮
          const isHighlighted = shouldDrawShapeLines
            ? highlightedCellKeys.has(cellKey)
            : isInStringSet && isInFretRange;

          const isFocusedNote = focusedCellKeys.has(cellKey);
          const isSelected = selectedCellKey === cellKey;
          const style = ROLE_STYLES[tone.role];
          const labelText = displayMode === 'degree' ? tone.degree : tone.noteName;
          const isOpenString = fret === 0;
          const cx = getFretCenterX(fret);
          const cy = getStringY(strInfo.stringNumber);

          const group = createEl('g', {
            class: 'fret-note-group',
            tabindex: isHighlighted ? '0' : '-1',
            role: 'button',
            opacity: isHighlighted ? 1 : DIMMED_OPACITY,
            'aria-label': `第 ${strInfo.stringNumber} 弦第 ${fret} 格：${tone.noteName}（${tone.roleName} ${tone.degree}）`
          });

          if (isSelected || isFocusedNote) {
            group.appendChild(
              createEl('circle', {
                cx,
                cy,
                r: 20,
                fill: 'none',
                stroke: isSelected ? '#e6edf4' : '#bba6ff',
                'stroke-width': isSelected ? 2.2 : 1.9,
                opacity: 0.92
              })
            );
          }

          // 根音雙環標記（對齊 A.css 規範：根音紅＋雙環）
          if (tone.role === 'root' && !isOpenString) {
            group.appendChild(
              createEl('circle', {
                cx,
                cy,
                r: 18.2,
                fill: 'none',
                stroke: '#ffc2b9',
                'stroke-width': 1.4,
                opacity: 0.78
              })
            );
          }

          group.appendChild(
            createEl('circle', {
              cx,
              cy,
              r: 15.2,
              fill: isOpenString ? '#0d141e' : style.fill,
              stroke: isOpenString ? style.fill : style.stroke,
              'stroke-width': isOpenString ? 3 : 1.8,
              class: 'note-circle'
            })
          );

          const textEl = createEl('text', {
            x: cx,
            y: cy + 5,
            'text-anchor': 'middle',
            fill: isOpenString ? style.stroke : style.text,
            'font-size': labelText.length >= 2 ? 13 : 14.5,
            'font-weight': 800,
            'pointer-events': 'none'
          });
          textEl.textContent = labelText;
          group.appendChild(textEl);

          const triggerSelect = () => {
            const matchedShape = cellToVoicingMap.get(cellKey) || null;
            if (isTraversalMode && matchedShape) {
              const matchedIdx = inRangeVoicings.findIndex((v) => v.id === matchedShape.id);
              if (matchedIdx !== -1 && typeof onVoicingTap === 'function') {
                onVoicingTap(matchedIdx, false);
              }
            }
            if (typeof onNoteTap === 'function') {
              onNoteTap({
                cellKey,
                stringNumber: strInfo.stringNumber,
                stringLabel: strInfo.label,
                fret,
                tone,
                voicing: matchedShape
              });
            }
          };

          group.addEventListener('click', triggerSelect);
          group.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerSelect();
            }
          });

          notesLayer.appendChild(group);
        }
      });

      svg.appendChild(notesLayer);
      containerEl.innerHTML = '';
      containerEl.appendChild(svg);

      // 回傳聚焦把位的水平比例（供 0-22 格模式平滑捲動）
      const activeShape = isTraversalMode
        ? inRangeVoicings.find((v) => v.id === activeVoicingId)
        : null;
      if (activeShape) {
        const avgX =
          activeShape.notes.reduce((sum, n) => sum + getFretCenterX(n.fret), 0) /
          activeShape.notes.length;
        return { focusRatio: avgX / totalWidth };
      }
      if (hasFretRangeBox) {
        const midRangeX =
          (getFretLeftEdge(filters.minFret) + getFretRightEdge(filters.maxFret)) / 2;
        return { focusRatio: midRangeX / totalWidth };
      }
      return { focusRatio: null };
    }

    return { render };
  })();

  /* ==========================================================================
   * 7. 應用程式主控制器
   * ========================================================================== */
  const elNetworkStatus = document.getElementById('network-status');
  const elNetworkStatusText = document.getElementById('network-status-text');
  const elHudNetworkStatus = document.getElementById('hud-network-status');
  const elBtnCircleCcw = document.getElementById('btn-circle-ccw');
  const elBtnCircleCw = document.getElementById('btn-circle-cw');
  const elCircleStage = document.getElementById('circle-stage');
  const elRailCofSlot = document.getElementById('rail-cof-slot');
  const elBtnRailCircleAutoToggle = document.getElementById('btn-rail-circle-auto-toggle');
  const elRailCircleNextPill = document.getElementById('rail-circle-next-pill');
  const elBtnRailCircleCyclesDec = document.getElementById('btn-rail-circle-cycles-dec');
  const elBtnRailCircleCyclesInc = document.getElementById('btn-rail-circle-cycles-inc');
  const elRailCircleCyclesValue = document.getElementById('rail-circle-cycles-value');
  const circleDirButtons = Array.from(document.querySelectorAll('.circle-dir-btn'));
  const elBtnCircleCyclesDec = document.getElementById('btn-circle-cycles-dec');
  const elBtnCircleCyclesInc = document.getElementById('btn-circle-cycles-inc');
  const elCircleCyclesValue = document.getElementById('circle-cycles-value');
  const elCircleAutoUnit = document.getElementById('circle-auto-unit');
  const elCircleAutoNextPill = document.getElementById('circle-auto-next-pill');
  const elToggleCircleAutoAudition = document.getElementById('toggle-circle-auto-audition');
  const elBtnCircleAutoToggle = document.getElementById('btn-circle-auto-toggle');
  const elBtnRailChordAudition = document.getElementById('btn-rail-chord-audition');
  const elRailChordAuditionText = document.getElementById('rail-chord-audition-text');

  const elRootSelector = document.getElementById('root-selector');

  // 左側直向工作欄、收合態大型節拍燈與底部懸浮 Dock DOM 參照
  const elBtnRailMetroPlay = document.getElementById('btn-rail-metro-play');
  const elRailMetroPlayIcon = document.getElementById('rail-metro-play-icon');
  const elRailMetroPlayText = document.getElementById('rail-metro-play-text');
  const elRailBpmValue = document.getElementById('rail-bpm-value');
  const elRailBpmSub = document.getElementById('rail-bpm-sub');
  const elRailMetroDots = document.getElementById('rail-metro-dots');
  const elBtnRailMetroMore = document.getElementById('btn-rail-metro-more');
  const elBtnRailFilter = document.getElementById('btn-rail-filter');
  const elRailFilterLabel = document.getElementById('rail-filter-label');

  const elBtnHudMetroPlay = document.getElementById('btn-hud-metro-play');
  const elHudMetroBpm = document.getElementById('hud-metro-bpm');
  const elHudMetroSub = document.getElementById('hud-metro-sub');
  const elHudBeatPads = document.getElementById('hud-beat-pads');

  const elBtnDockChord = document.getElementById('btn-dock-chord');
  const elDockChordLabel = document.getElementById('dock-chord-label');
  const elBtnDockFilter = document.getElementById('btn-dock-filter');
  const elBtnDockMetro = document.getElementById('btn-dock-metro');

  const elBtnToggleRail = document.getElementById('btn-toggle-rail');
  const elBtnToggleRailIcon = document.getElementById('btn-toggle-rail-icon');
  const elBtnToggleRailText = document.getElementById('btn-toggle-rail-text');

  // 統一聚合彈出視窗層
  const elPopoverOverlay = document.getElementById('popover-overlay');
  const elPopChord = document.getElementById('pop-chord');
  const elPopFilter = document.getElementById('pop-filter');
  const elPopMetro = document.getElementById('pop-metro');
  const elPopHanonCourses = document.getElementById('pop-hanon-courses');
  const elPopHanonToolbox = document.getElementById('pop-hanon-toolbox');
  const elPopProgression = document.getElementById('pop-progression');
  const popCloseButtons = Array.from(document.querySelectorAll('.pop-close-btn'));

  // 和弦進行串接（Voice Leading）DOM 參照
  const elBtnToggleProgressionDrawer = document.getElementById('btn-toggle-progression-drawer');
  const elProgressionDrawerBtnText = document.getElementById('progression-drawer-btn-text');
  const elBtnDockProgression = document.getElementById('btn-dock-progression');
  const elDockProgressionLabel = document.getElementById('dock-progression-label');
  const elProgRomanBadge = document.getElementById('prog-roman-badge');
  const elProgNextPill = document.getElementById('prog-next-pill');
  const elProgressionBar = document.getElementById('progression-bar');
  const elProgKeyTag = document.getElementById('prog-key-tag');
  const elSelectProgPreset = document.getElementById('select-prog-preset');
  const elBtnProgEditor = document.getElementById('btn-prog-editor');
  const elBtnProgStartInv = document.getElementById('btn-prog-start-inv');
  const elBtnProgPrev = document.getElementById('btn-prog-prev');
  const elBtnProgNext = document.getElementById('btn-prog-next');
  const elProgressionStrip = document.getElementById('progression-strip');
  const progLinkButtons = Array.from(document.querySelectorAll('.prog-link-btn'));
  const elProgModalKeyLabel = document.getElementById('prog-modal-key-label');
  const elProgEditorSlots = document.getElementById('prog-editor-slots');
  const elProgSelectedSlotLabel = document.getElementById('prog-selected-slot-label');
  const elProgPickerDiatonic = document.getElementById('prog-picker-diatonic');
  const elProgPickerBorrowed = document.getElementById('prog-picker-borrowed');
  const elBtnProgSlotAdd = document.getElementById('btn-prog-slot-add');
  const elBtnProgSlotRemove = document.getElementById('btn-prog-slot-remove');
  const elToggleProgAudition = document.getElementById('toggle-prog-audition');
  const elBtnProgModalDone = document.getElementById('btn-prog-modal-done');
  const progUniformBarsButtons = Array.from(document.querySelectorAll('.prog-uniform-bars-btn'));
  const progSlotBarsButtons = Array.from(document.querySelectorAll('.prog-slot-bars-btn'));

  // 進階節拍器彈窗內部 DOM 參照
  const elBtnMetroPlay = document.getElementById('btn-metro-play');
  const elMetroPlayIcon = document.getElementById('metro-play-icon');
  const elMetroPlayText = document.getElementById('metro-play-text');
  const elMetroBpmValue = document.getElementById('metro-bpm-value');
  const elBtnMetroTap = document.getElementById('btn-metro-tap');
  const elMetroBeatPads = document.getElementById('metro-beat-pads');
  const metroBpmButtons = Array.from(document.querySelectorAll('.metro-bpm-step'));
  const metroSigButtons = Array.from(document.querySelectorAll('.metro-sig-btn'));
  const metroSubdivButtons = Array.from(document.querySelectorAll('.metro-subdiv-btn'));
  const metroSyncButtons = Array.from(document.querySelectorAll('.metro-sync-btn'));
  const metroSoundButtons = Array.from(document.querySelectorAll('.metro-sound-btn'));
  const elMetroVoiceHint = document.getElementById('metro-voice-hint');

  const elBtnPresetFull = document.getElementById('btn-preset-full');
  const elBtnMinDec = document.getElementById('btn-min-dec');
  const elBtnMinInc = document.getElementById('btn-min-inc');
  const elBtnMaxDec = document.getElementById('btn-max-dec');
  const elBtnMaxInc = document.getElementById('btn-max-inc');
  const elLabelMinFret = document.getElementById('label-min-fret');
  const elLabelMaxFret = document.getElementById('label-max-fret');

  const elChordTitle = document.getElementById('chord-title');
  const elChordTypeZh = document.getElementById('chord-type-zh');
  const elChordFormula = document.getElementById('chord-formula');
  const elBtnFocusMode = document.getElementById('btn-focus-mode');
  const elBtnFocusModeText = document.getElementById('btn-focus-mode-text');
  const elBtnLargeTones = document.getElementById('btn-large-tones');
  const elChordTonesHero = document.getElementById('chord-tones-hero');
  const elChordTonesLegend = document.getElementById('chord-tones-legend');
  const elNoteInspector = document.getElementById('note-inspector');
  const elFretboardScroll = document.getElementById('fretboard-scroll');
  const elFretboardStage = document.getElementById('fretboard-stage');
  const elFretboardModeHint = document.getElementById('fretboard-mode-hint');
  const elScrollHint = document.getElementById('scroll-hint');

  const elSelectAccidental = document.getElementById('select-accidental');
  const elSummaryChord = document.getElementById('summary-chord');
  const elSummaryDisplay = document.getElementById('summary-display');
  const elSummaryUpdatedAt = document.getElementById('summary-updated-at');
  const elSummarySwStatus = document.getElementById('summary-sw-status');
  const elSummaryStoragePersist = document.getElementById('summary-storage-persist');
  const elSummaryLastBackup = document.getElementById('summary-last-backup');

  // 雲端自動同步（GitHub Secret Gist）控制項
  const elSyncStatusBadge = document.getElementById('sync-status-badge');
  const elInputGistToken = document.getElementById('input-gist-token');
  const elBtnToggleTokenVis = document.getElementById('btn-toggle-token-vis');
  const elInputGistId = document.getElementById('input-gist-id');
  const elToggleAutoSync = document.getElementById('toggle-auto-sync');
  const elSummaryLastSync = document.getElementById('summary-last-sync');
  const elBtnSyncSave = document.getElementById('btn-sync-save');
  const elBtnSyncPull = document.getElementById('btn-sync-pull');
  const elBtnSyncPush = document.getElementById('btn-sync-push');
  const elBtnSyncClear = document.getElementById('btn-sync-clear');

  const elBtnExportHeader = document.getElementById('btn-export-json');
  const elBtnExportPanel = document.getElementById('btn-export-json-panel');
  const elInputImport = document.getElementById('input-import-json');
  const elBtnReset = document.getElementById('btn-reset-state');
  const elToast = document.getElementById('toast');

  const typeButtons = Array.from(document.querySelectorAll('.type-btn'));
  const displayButtons = Array.from(document.querySelectorAll('.seg-btn[data-display]'));
  const fretButtons = Array.from(document.querySelectorAll('.seg-btn[data-frets]'));
  const stringSetButtons = Array.from(document.querySelectorAll('.seg-btn[data-stringset]'));
  const inversionButtons = Array.from(document.querySelectorAll('.seg-btn[data-inversion]'));
  const rangePresetButtons = Array.from(document.querySelectorAll('.seg-btn[data-range-preset]'));
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const tabViews = Array.from(document.querySelectorAll('.tab-view'));
  const tabModuleRegistry = new Map();
  let lastRenderedTabId = null;

  function registerTabModule(tabId, handlers = {}) {
    if (!tabId || typeof tabId !== 'string') return;
    tabModuleRegistry.set(tabId, handlers);
    const currentState = StateStore.getState();
    if (currentState?.ui?.activeTab === tabId) {
      if (typeof handlers.onEnter === 'function') handlers.onEnter(currentState);
      if (typeof handlers.onRender === 'function') handlers.onRender(currentState);
    }
  }

  function getTabModule(tabId) {
    return tabModuleRegistry.get(tabId) || null;
  }

  let selectedCellKey = null;
  let toastTimer = null;
  let lastAutoScrollKey = null;
  let activeVisualBeat = -1;
  let suppressFretboardTapUntil = 0;
  const circleAutoProgress = {
    seenFirstBeat: false,
    completedCycles: 0
  };
  const progBarProgress = {
    seenFirstBeat: false,
    completedBars: 0
  };
  let progEditorSelectedSlot = 0;

  function resetProgressionBarProgress(keepFirstBeat = false) {
    progBarProgress.completedBars = 0;
    if (!keepFirstBeat) {
      progBarProgress.seenFirstBeat = false;
    }
  }

  function resetCircleAutoProgress(keepFirstBeat = false) {
    circleAutoProgress.completedCycles = 0;
    if (!keepFirstBeat) {
      circleAutoProgress.seenFirstBeat = false;
    }
  }

  function getCircleNextKeyLabel(state) {
    const step = state.circle.direction === 'fourth' ? -1 : 1;
    const nextPc = MusicTheory.stepCircleOfFifths(state.chord.rootPc, step);
    const entry = MusicTheory.CIRCLE_OF_FIFTHS.find((item) => item.pc === nextPc);
    return entry ? entry.majorLabel : '';
  }

  function getCircleCenterAutoStatus(state) {
    if (!state.circle.autoEnabled) return '';
    const icon = state.circle.direction === 'fourth' ? '↺' : '↻';
    const total = state.circle.cyclesPerChange;
    const active = MetronomeEngine.isPlaying();
    if (!active) return `${icon} 待命`;
    const currentStepNum = Math.min(total, circleAutoProgress.completedCycles + 1);
    return `${icon} ${currentStepNum}/${total}`;
  }

  function renderCircleAutoUi(state) {
    const circle = state.circle;
    const isFourth = circle.direction === 'fourth';
    const nextKey = getCircleNextKeyLabel(state);

    circleDirButtons.forEach((btn) => {
      const active = btn.dataset.circleDir === circle.direction;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    if (elCircleCyclesValue) {
      elCircleCyclesValue.textContent = String(circle.cyclesPerChange);
    }
    if (elRailCircleCyclesValue) {
      elRailCircleCyclesValue.textContent = `${circle.cyclesPerChange}小節`;
    }
    if (elBtnCircleCyclesDec) {
      elBtnCircleCyclesDec.disabled = circle.cyclesPerChange <= 1;
    }
    if (elBtnRailCircleCyclesDec) {
      elBtnRailCircleCyclesDec.disabled = circle.cyclesPerChange <= 1;
    }
    if (elBtnCircleCyclesInc) {
      elBtnCircleCyclesInc.disabled = circle.cyclesPerChange >= 32;
    }
    if (elBtnRailCircleCyclesInc) {
      elBtnRailCircleCyclesInc.disabled = circle.cyclesPerChange >= 32;
    }
    if (elCircleAutoUnit) {
      elCircleAutoUnit.textContent = '小節換調';
    }
    if (elCircleAutoNextPill) {
      elCircleAutoNextPill.textContent = `下調 ${nextKey}`;
    }
    if (elRailCircleNextPill) {
      elRailCircleNextPill.textContent = `下調 ${nextKey}`;
    }
    if (elToggleCircleAutoAudition) {
      elToggleCircleAutoAudition.checked = Boolean(circle.playChordOnAuto);
    }

    const enabled = Boolean(circle.autoEnabled);
    const runningSource = MetronomeEngine.isPlaying();
    const curNum = Math.min(circle.cyclesPerChange, circleAutoProgress.completedCycles + 1);

    if (elBtnRailCircleAutoToggle) {
      elBtnRailCircleAutoToggle.classList.toggle('is-running', enabled);
      elBtnRailCircleAutoToggle.setAttribute('aria-pressed', String(enabled));
      elBtnRailCircleAutoToggle.textContent = enabled
        ? (runningSource ? `⏹ 換調中 ${curNum}/${circle.cyclesPerChange}` : '⏹ 換調中')
        : '▶ 自動換調';
    }

    if (elBtnCircleAutoToggle) {
      elBtnCircleAutoToggle.classList.toggle('is-running', enabled);
      elBtnCircleAutoToggle.setAttribute('aria-pressed', String(enabled));
      if (enabled) {
        elBtnCircleAutoToggle.textContent = runningSource
          ? `⏹ 停止換調 · 第 ${curNum}/${circle.cyclesPerChange} 小節 → ${nextKey}`
          : '⏹ 停止換調（請啟動節拍器）';
      } else {
        const dirText = isFourth ? '↺ 四度' : '↻ 五度';
        elBtnCircleAutoToggle.textContent = `▶ 啟動（每 ${circle.cyclesPerChange} 小節 ${dirText}）`;
      }
    }
  }

  let activePopoverName = null;

  function openPopover(name) {
    if (!elPopoverOverlay) return;
    const sheets = {
      chord: elPopChord,
      filter: elPopFilter,
      metro: elPopMetro,
      hanonCourses: elPopHanonCourses,
      hanonToolbox: elPopHanonToolbox,
      progression: elPopProgression
    };
    if (!sheets[name]) return;
    activePopoverName = name;
    elPopoverOverlay.hidden = false;
    Object.entries(sheets).forEach(([k, el]) => {
      if (el) el.hidden = k !== name;
    });
    if (name === 'chord') {
      refreshCircleTurntablesOnly(StateStore.getState());
    } else if (name === 'progression') {
      renderProgressionEditorModal(StateStore.getState());
    } else if (
      name === 'hanonCourses' &&
      typeof window.TriadTrainer?.HanonModule?.renderCourseList === 'function'
    ) {
      const hanonSt = StateStore.getState().hanon || {};
      window.TriadTrainer.HanonModule.renderCourseList(
        hanonSt.exercise || 'ex1',
        hanonSt.book || 'hanon'
      );
    }
  }

  function closePopover() {
    activePopoverName = null;
    if (elPopoverOverlay) elPopoverOverlay.hidden = true;
    if (elPopChord) elPopChord.hidden = true;
    if (elPopFilter) elPopFilter.hidden = true;
    if (elPopMetro) elPopMetro.hidden = true;
    if (elPopHanonCourses) elPopHanonCourses.hidden = true;
    if (elPopHanonToolbox) elPopHanonToolbox.hidden = true;
    if (elPopProgression) elPopProgression.hidden = true;
  }

  function refreshCircleTurntablesOnly(state) {
    const triad = MusicTheory.buildTriad(
      state.chord.rootPc,
      state.chord.triadType,
      state.display.accidentalPref
    );
    const cofOpts = {
      autoEnabled: Boolean(state.circle.autoEnabled),
      autoStatusText: getCircleCenterAutoStatus(state),
      onCenterClick: toggleCircleAutoCycle
    };
    const handleSelectRoot = (pc) => {
      selectedCellKey = null;
      resetCircleAutoProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('SET_ROOT', pc);
    };

    if (elRailCofSlot && state.ui.activeTab === 'view-fretboard') {
      CircleOfFifthsRenderer.renderCompactMajorOnly(
        elRailCofSlot,
        triad,
        handleSelectRoot,
        cofOpts
      );
    }
    if (elCircleStage && activePopoverName === 'chord') {
      CircleOfFifthsRenderer.render(
        elCircleStage,
        triad,
        handleSelectRoot,
        cofOpts
      );
    }
    renderCircleAutoUi(state);
  }

  function toggleCircleAutoCycle() {
    const state = StateStore.getState();
    const nextEnabled = !state.circle.autoEnabled;
    resetCircleAutoProgress(false);

    if (nextEnabled) {
      inputModule.dispatchAction('SET_CIRCLE_AUTO_ENABLED', true);
      const latest = StateStore.getState();
      const dirText = latest.circle.direction === 'fourth' ? '↺ 四度進行' : '↻ 五度進行';
      if (!MetronomeEngine.isPlaying()) {
        MetronomeEngine.start();
      } else {
        circleAutoProgress.seenFirstBeat = true;
      }
      showToast(`已啟動自動換調：每 ${latest.circle.cyclesPerChange} 小節 ${dirText}`);
      refreshCircleTurntablesOnly(StateStore.getState());
    } else {
      inputModule.dispatchAction('SET_CIRCLE_AUTO_ENABLED', false);
      showToast('已停止五度圈自動換調');
    }
  }

  const BEAT_STATE_LABELS = {
    strong: '強拍',
    normal: '正拍',
    sync: '切分',
    rest: '休止'
  };

  const SYNC_LABELS_SHORT = {
    straight: '直拍',
    offbeat: '反拍',
    dotted: '附點',
    swing: 'Swing',
    shuffle: 'Shuffle'
  };

  function updateMetronomePlayUi(playing) {
    const awaitingResume = !playing && MetronomeEngine.isAwaitingGestureResume();
    const metro = StateStore.getState()?.metronome;
    const bpmText = metro ? `${metro.bpm} BPM` : '100 BPM';

    if (elBtnMetroPlay) {
      elBtnMetroPlay.classList.toggle('is-playing', playing);
      elBtnMetroPlay.classList.toggle('is-awaiting-resume', awaitingResume);
      elBtnMetroPlay.setAttribute('aria-pressed', String(playing));
    }
    if (elMetroPlayIcon) elMetroPlayIcon.textContent = playing ? '⏹' : '▶';
    if (elMetroPlayText) {
      elMetroPlayText.textContent = playing ? '停止' : awaitingResume ? '續播' : '開始';
    }

    if (elBtnRailMetroPlay) {
      elBtnRailMetroPlay.classList.toggle('is-playing', playing);
      elBtnRailMetroPlay.classList.toggle('is-awaiting-resume', awaitingResume);
      elBtnRailMetroPlay.setAttribute('aria-pressed', String(playing));
    }
    if (elRailMetroPlayIcon) elRailMetroPlayIcon.textContent = playing ? '⏹' : '▶';
    if (elRailMetroPlayText) {
      elRailMetroPlayText.textContent = playing ? '停止節拍' : awaitingResume ? '點擊續播' : '開始節拍';
    }

    if (elBtnHudMetroPlay) {
      elBtnHudMetroPlay.classList.toggle('is-playing', playing);
      elBtnHudMetroPlay.classList.toggle('is-awaiting-resume', awaitingResume);
      elBtnHudMetroPlay.setAttribute('aria-pressed', String(playing));
    }
    if (elHudMetroBpm) {
      elHudMetroBpm.textContent = `${playing ? '⏹' : '▶'} ${bpmText}`;
    }

    if (elBtnDockMetro) {
      elBtnDockMetro.classList.toggle('is-playing', playing);
      elBtnDockMetro.innerHTML = `<span aria-hidden="true">${playing ? '⏹' : '▶'}</span><span>節拍器 ▴</span>`;
    }

    if (!playing) {
      resetCircleAutoProgress(false);
      resetProgressionBarProgress(false);
    }
    const latest = StateStore.getState();
    if (latest?.circle) {
      refreshCircleTurntablesOnly(latest);
    }
  }

  function highlightVisualBeatPad(beatIdx) {
    activeVisualBeat = beatIdx;
    if (elMetroBeatPads) {
      elMetroBeatPads.querySelectorAll('.sync-pad').forEach((pad, idx) => {
        pad.classList.toggle('is-beat-now', idx === beatIdx);
      });
    }
    if (elRailMetroDots) {
      elRailMetroDots.querySelectorAll('.rail-mdot').forEach((dot, idx) => {
        dot.classList.toggle('is-beat-now', idx === beatIdx);
      });
    }
    if (elHudBeatPads) {
      elHudBeatPads.querySelectorAll('.hud-beat-pad').forEach((pad, idx) => {
        pad.classList.toggle('is-beat-now', idx === beatIdx);
      });
    }
    if (window.TriadTrainer?.HanonModule && !window.TriadTrainer.HanonModule.getPlaybackState().isPlaying) {
      const hanonBeatDots = document.getElementById('hanon-beat-dots');
      if (hanonBeatDots) {
        hanonBeatDots.querySelectorAll('.hanon-beat-dot').forEach((dot, idx) => {
          dot.classList.toggle('is-beat-now', idx === beatIdx);
          dot.classList.remove('is-blank-beat');
        });
      }
    }

    // 節拍器小節推進：和弦進行串接（支援各格獨立小節數）或五度圈自動換調
    if (beatIdx === 0) {
      const state = StateStore.getState();
      if (state.ui.activeTab === 'view-fretboard' && state.progression?.enabled) {
        const steps = state.progression.steps || [];
        if (steps.length > 0) {
          const curIdx = Math.max(0, Math.min(steps.length - 1, state.progression.currentStep || 0));
          const targetBars = steps[curIdx]?.bars || 1;
          if (!progBarProgress.seenFirstBeat) {
            progBarProgress.seenFirstBeat = true;
            progBarProgress.completedBars = 0;
          } else {
            progBarProgress.completedBars += 1;
            if (progBarProgress.completedBars >= targetBars) {
              progBarProgress.completedBars = 0;
              selectedCellKey = null;
              inputModule.dispatchAction('STEP_PROGRESSION', {
                delta: 1,
                fromUserGesture: false,
                immediateOnCurrentBeat: true
              });
            }
          }
        }
      } else if (state.circle.autoEnabled && state.circle.triggerMode === 'bars') {
        if (!circleAutoProgress.seenFirstBeat) {
          circleAutoProgress.seenFirstBeat = true;
          refreshCircleTurntablesOnly(state);
        } else {
          circleAutoProgress.completedCycles += 1;
          if (circleAutoProgress.completedCycles >= state.circle.cyclesPerChange) {
            circleAutoProgress.completedCycles = 0;
            const step = state.circle.direction === 'fourth' ? -1 : 1;
            selectedCellKey = null;
            inputModule.dispatchAction('STEP_CIRCLE_OF_FIFTHS', {
              step,
              source: 'auto-circle',
              immediateOnCurrentBeat: true
            });
          } else {
            refreshCircleTurntablesOnly(state);
          }
        }
      }
    }
  }

  function renderMetronomeUi(metro) {
    const syncName = SYNC_LABELS_SHORT[metro.syncopation] || '直拍';
    if (elMetroBpmValue) elMetroBpmValue.textContent = String(metro.bpm);
    if (elRailBpmValue) elRailBpmValue.textContent = String(metro.bpm);
    if (elRailBpmSub) elRailBpmSub.textContent = `BPM · ${syncName}`;
    if (elHudMetroSub) elHudMetroSub.textContent = `${metro.timeSignature} · ${syncName}`;

    metroSigButtons.forEach((btn) => {
      const active = btn.dataset.timesig === metro.timeSignature;
      btn.classList.toggle('is-metro-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    metroSubdivButtons.forEach((btn) => {
      const active = btn.dataset.subdiv === metro.subdivision;
      btn.classList.toggle('is-metro-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    metroSyncButtons.forEach((btn) => {
      const active = btn.dataset.sync === metro.syncopation;
      btn.classList.toggle('is-metro-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    const curSoundMode = metro.soundMode || 'click';
    metroSoundButtons.forEach((btn) => {
      const active = btn.dataset.sound === curSoundMode;
      btn.classList.toggle('is-metro-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    if (elMetroVoiceHint) {
      const subdivCountLabels = {
        quarter: '目前：1 · 2 · 3 · 4（點 ♬ 切 16 分音符）',
        eighth: '目前：1 & 2 & 3 & 4 &',
        triplet: '目前：1 trip let 2 trip let...',
        sixteenth: '目前：1 e & a 2 e & a 3 e & a 4 e & a'
      };
      elMetroVoiceHint.textContent =
        curSoundMode === 'click'
          ? '切換「人聲數拍」可用語音數 1 e & a'
          : subdivCountLabels[metro.subdivision] || '1 e & a';
    }

    const vols = metro.volumes || { note: 80, click: 85, voice: 90 };
    ['note', 'click', 'voice'].forEach((ch) => {
      const val = Number.isFinite(Number(vols[ch])) ? Number(vols[ch]) : 85;
      const slider = document.getElementById(`slider-vol-${ch}`);
      const valEl = document.getElementById(`val-vol-${ch}`);
      if (slider) slider.value = String(val);
      if (valEl) valEl.textContent = `${val}%`;
    });

    const count = metro.beatStates.length;

    // 1. 進階彈窗內的互動拍點墊
    if (elMetroBeatPads) {
      elMetroBeatPads.className = `sync-pads beats-${count}`;
      elMetroBeatPads.innerHTML = '';

      metro.beatStates.forEach((beatState, idx) => {
        const pad = document.createElement('button');
        pad.type = 'button';
        pad.className = `btn sync-pad is-${beatState}${idx === activeVisualBeat ? ' is-beat-now' : ''}`;
        pad.dataset.beatIndex = String(idx);
        pad.setAttribute(
          'aria-label',
          `第 ${idx + 1} 拍：${BEAT_STATE_LABELS[beatState] || '正拍'}（點擊切換）`
        );

        const numSpan = document.createElement('span');
        numSpan.textContent = String(idx + 1);
        pad.appendChild(numSpan);

        const stateSmall = document.createElement('small');
        stateSmall.textContent = BEAT_STATE_LABELS[beatState] || '正拍';
        pad.appendChild(stateSmall);

        pad.addEventListener('click', () => {
          inputModule.dispatchAction('CYCLE_METRO_BEAT', idx);
        });

        elMetroBeatPads.appendChild(pad);
      });
    }

    // 2. 左側工作欄迷你拍點進度燈條
    if (elRailMetroDots) {
      elRailMetroDots.className = `rail-metro-dots beats-${count}`;
      elRailMetroDots.innerHTML = '';
      metro.beatStates.forEach((beatState, idx) => {
        const dot = document.createElement('span');
        dot.className = `rail-mdot is-${beatState}${idx === activeVisualBeat ? ' is-beat-now' : ''}`;
        elRailMetroDots.appendChild(dot);
      });
    }

    // 3. 收合態右上角大型視覺節拍燈格（點擊一樣可切換強拍／正拍／切分／休止）
    if (elHudBeatPads) {
      elHudBeatPads.className = `hud-beat-pads beats-${count}`;
      elHudBeatPads.innerHTML = '';
      metro.beatStates.forEach((beatState, idx) => {
        const pad = document.createElement('button');
        pad.type = 'button';
        pad.className = `hud-beat-pad is-${beatState}${idx === activeVisualBeat ? ' is-beat-now' : ''}`;
        pad.textContent = String(idx + 1);
        pad.title = `第 ${idx + 1} 拍：${BEAT_STATE_LABELS[beatState] || '正拍'}（點擊切換）`;
        pad.setAttribute('aria-label', pad.title);
        pad.addEventListener('click', () => {
          inputModule.dispatchAction('CYCLE_METRO_BEAT', idx);
        });
        elHudBeatPads.appendChild(pad);
      });
    }

    updateMetronomePlayUi(MetronomeEngine.isPlaying());
  }

  function showToast(message) {
    if (!elToast) return;
    elToast.textContent = message;
    elToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      elToast.hidden = true;
    }, 2600);
  }

  function formatDateTime(isoString) {
    if (!isoString) return '尚未紀錄';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return '尚未紀錄';
    return d.toLocaleString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  }

  function getFileTimestamp() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return (
      `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-` +
      `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
    );
  }

  function getPracticeContext(state) {
    const triad = MusicTheory.buildTriad(
      state.chord.rootPc,
      state.chord.triadType,
      state.display.accidentalPref
    );
    const effectiveStringSet = state.filters.stringSet;

    const allMatchedVoicings = MusicTheory.findCloseVoicings(triad, {
      stringSet: effectiveStringSet,
      inversion: state.filters.inversion,
      totalFrets: state.fretboard.maxFrets,
      minFret: state.filters.minFret,
      maxFret: state.filters.maxFret
    });
    const inRangeVoicings = allMatchedVoicings.filter((v) => v.inFretRange);

    return {
      triad,
      effectiveStringSet,
      isCrossingMode: false,
      allMatchedVoicings,
      inRangeVoicings,
      sequence: [],
      safeStep: 0,
      currentStepEntry: null,
      activeVoicing: null,
      activeColumnVoicingIds: null
    };
  }

  function buildRootSelectorButtons() {
    const fragment = document.createDocumentFragment();
    MusicTheory.ROOT_OPTIONS.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'root-btn';
      btn.dataset.rootPc = String(opt.pc);
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');

      const mainSpan = document.createElement('span');
      mainSpan.textContent = opt.primary;
      btn.appendChild(mainSpan);

      if (opt.alt) {
        const altSpan = document.createElement('span');
        altSpan.className = 'root-alt';
        altSpan.textContent = opt.alt;
        btn.appendChild(altSpan);
        btn.setAttribute('aria-label', `${opt.primary} 或 ${opt.alt}`);
      } else {
        btn.setAttribute('aria-label', opt.primary);
      }

      btn.addEventListener('click', () => {
        selectedCellKey = null;
        inputModule.dispatchAction('SET_ROOT', opt.pc);
      });

      fragment.appendChild(btn);
    });
    elRootSelector.appendChild(fragment);
  }

  function scrollFretboardToRatio(ratio) {
    if (ratio === null || !elFretboardScroll) return;
    const maxScroll = elFretboardScroll.scrollWidth - elFretboardScroll.clientWidth;
    if (maxScroll <= 0) return;
    const targetLeft = Math.max(
      0,
      Math.min(maxScroll, ratio * elFretboardScroll.scrollWidth - elFretboardScroll.clientWidth / 2)
    );
    elFretboardScroll.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }

  function buildProgressionPresetOptions() {
    if (!elSelectProgPreset) return;
    elSelectProgPreset.innerHTML = '';
    MusicTheory.PROGRESSION_PRESETS.forEach((preset) => {
      const opt = document.createElement('option');
      opt.value = preset.id;
      opt.textContent = preset.label;
      elSelectProgPreset.appendChild(opt);
    });
    const customOpt = document.createElement('option');
    customOpt.value = 'custom';
    customOpt.textContent = '★ 自訂進行';
    elSelectProgPreset.appendChild(customOpt);
  }

  function getProgressionContext(state) {
    const prog = state.progression;
    if (!prog || !prog.enabled || !Array.isArray(prog.steps) || prog.steps.length === 0) {
      return null;
    }
    const keyTriad = MusicTheory.buildTriad(state.chord.rootPc, 'major', state.display.accidentalPref);
    const computed = MusicTheory.computeProgressionRoute(state.chord.rootPc, prog.steps, {
      stringSet: state.filters.stringSet === 'all' ? '1-2-3' : state.filters.stringSet,
      totalFrets: state.fretboard.maxFrets,
      minFret: state.filters.minFret,
      maxFret: state.filters.maxFret,
      accidentalPref: state.display.accidentalPref,
      linkMode: prog.linkMode,
      startInversion: prog.startInversion
    });
    const safeStep = Math.max(0, Math.min(computed.route.length - 1, prog.currentStep || 0));
    const currentEntry = computed.route[safeStep];
    const nextIdx = (safeStep + 1) % computed.route.length;
    const nextEntry = computed.route[nextIdx];
    return {
      keyName: keyTriad.rootName,
      stringSet: computed.stringSet,
      lockMin: computed.lockMin,
      lockMax: computed.lockMax,
      route: computed.route,
      safeStep,
      currentEntry,
      nextIdx,
      nextEntry
    };
  }

  function renderProgressionBarUi(state, progCtx) {
    const isProgOpen = Boolean(state.progression?.enabled);
    if (elProgressionBar) elProgressionBar.hidden = !isProgOpen;

    if (elBtnToggleProgressionDrawer) {
      elBtnToggleProgressionDrawer.classList.toggle('is-open', isProgOpen);
      elBtnToggleProgressionDrawer.setAttribute('aria-expanded', String(isProgOpen));
    }
    if (elProgressionDrawerBtnText) {
      elProgressionDrawerBtnText.textContent = isProgOpen ? '進行中' : '進行';
    }
    if (elBtnDockProgression) {
      elBtnDockProgression.classList.toggle('is-open', isProgOpen);
    }
    if (elDockProgressionLabel) {
      elDockProgressionLabel.textContent = isProgOpen ? '進行中' : '進行';
    }

    if (!isProgOpen || !progCtx) {
      if (elProgRomanBadge) elProgRomanBadge.hidden = true;
      if (elProgNextPill) elProgNextPill.hidden = true;
      return;
    }

    const prog = state.progression;
    if (elProgRomanBadge) {
      elProgRomanBadge.hidden = false;
      elProgRomanBadge.textContent = progCtx.currentEntry.roman;
    }
    if (elProgNextPill) {
      const showNext = progCtx.route.length > 1;
      elProgNextPill.hidden = !showNext;
      if (showNext) {
        elProgNextPill.textContent = `下個：${progCtx.nextEntry.roman} · ${progCtx.nextEntry.triad.shortSymbol}`;
      }
    }
    if (elProgKeyTag) {
      elProgKeyTag.textContent = `${progCtx.keyName} 大調`;
    }
    if (elSelectProgPreset) {
      elSelectProgPreset.value = prog.presetId || 'custom';
    }

    progLinkButtons.forEach((btn) => {
      const active = btn.dataset.progLink === prog.linkMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    const START_INV_LABELS = {
      auto: '起手：自動',
      root: '起手：原位',
      first: '起手：一轉',
      second: '起手：二轉'
    };
    if (elBtnProgStartInv) {
      elBtnProgStartInv.textContent = START_INV_LABELS[prog.startInversion] || '起手：自動';
      elBtnProgStartInv.classList.toggle('is-active', prog.startInversion !== 'auto');
      elBtnProgStartInv.disabled = prog.linkMode === 'all';
    }

    if (elProgressionStrip) {
      elProgressionStrip.innerHTML = '';
      progCtx.route.forEach((entry, idx) => {
        const isCurrent = idx === progCtx.safeStep;
        const isNext = idx === progCtx.nextIdx && progCtx.route.length > 1;
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = `prog-cell${isCurrent ? ' is-current' : isNext ? ' is-next' : ''}`;
        cell.setAttribute('role', 'listitem');
        cell.setAttribute(
          'aria-label',
          `第 ${idx + 1} 格：${entry.roman} ${entry.triad.displayName}，${entry.bars} 小節`
        );

        const topRow = document.createElement('div');
        topRow.className = 'prog-cell-top';

        const romanEl = document.createElement('span');
        romanEl.className = 'prog-cell-roman';
        romanEl.textContent = entry.roman;

        const metaEl = document.createElement('span');
        metaEl.className = 'prog-cell-meta';
        const barHint = entry.bars > 1 ? `${entry.bars}小節` : '';
        metaEl.textContent = isCurrent
          ? barHint ? `● ${barHint}` : '●'
          : isNext
            ? barHint ? `NEXT · ${barHint}` : 'NEXT'
            : barHint || `#${idx + 1}`;

        topRow.appendChild(romanEl);
        topRow.appendChild(metaEl);

        const chordEl = document.createElement('div');
        chordEl.className = 'prog-cell-chord';
        chordEl.textContent = entry.triad.shortSymbol;

        cell.appendChild(topRow);
        cell.appendChild(chordEl);

        cell.addEventListener('click', () => {
          selectedCellKey = null;
          resetProgressionBarProgress(MetronomeEngine.isPlaying());
          inputModule.dispatchAction('SET_PROGRESSION_STEP', {
            index: idx,
            fromUserGesture: true
          });
        });

        elProgressionStrip.appendChild(cell);
      });
    }
  }

  function renderProgressionEditorModal(state) {
    if (!elPopProgression || elPopProgression.hidden) return;
    const prog = state.progression;
    const steps = prog.steps || [];
    if (progEditorSelectedSlot >= steps.length) {
      progEditorSelectedSlot = Math.max(0, steps.length - 1);
    }

    const keyTriad = MusicTheory.buildTriad(state.chord.rootPc, 'major', state.display.accidentalPref);
    if (elProgModalKeyLabel) {
      elProgModalKeyLabel.textContent = `${keyTriad.rootName} 大調`;
    }

    const allSameBars = steps.length > 0 && steps.every((s) => s.bars === steps[0].bars);
    progUniformBarsButtons.forEach((btn) => {
      const val = Number(btn.dataset.uniformBars);
      btn.classList.toggle('is-active', allSameBars && steps[0].bars === val);
    });

    if (elBtnProgSlotAdd) elBtnProgSlotAdd.disabled = steps.length >= 12;
    if (elBtnProgSlotRemove) elBtnProgSlotRemove.disabled = steps.length <= 2;

    if (elProgEditorSlots) {
      elProgEditorSlots.innerHTML = '';
      steps.forEach((stepObj, idx) => {
        const resolved = MusicTheory.resolveRomanChord(
          state.chord.rootPc,
          stepObj.roman,
          state.display.accidentalPref
        );
        const slotBtn = document.createElement('button');
        slotBtn.type = 'button';
        slotBtn.className = `prog-editor-slot${idx === progEditorSelectedSlot ? ' is-selected' : ''}`;
        slotBtn.setAttribute('role', 'option');
        slotBtn.setAttribute('aria-selected', String(idx === progEditorSelectedSlot));

        slotBtn.innerHTML = `
          <div class="prog-editor-slot-head">
            <span>第 ${idx + 1} 格</span>
            <span class="prog-editor-slot-bars-badge">${stepObj.bars} 小節</span>
          </div>
          <div class="prog-editor-slot-main">
            <span class="prog-editor-slot-roman">${resolved.roman}</span>
            <span class="prog-editor-slot-chord">${resolved.triad.shortSymbol}</span>
          </div>
        `;
        slotBtn.addEventListener('click', () => {
          progEditorSelectedSlot = idx;
          renderProgressionEditorModal(StateStore.getState());
        });
        elProgEditorSlots.appendChild(slotBtn);
      });
    }

    const activeSlot = steps[progEditorSelectedSlot] || { roman: 'I', bars: 1 };
    if (elProgSelectedSlotLabel) {
      elProgSelectedSlotLabel.textContent = `第 ${progEditorSelectedSlot + 1} 格（${activeSlot.roman}）`;
    }
    progSlotBarsButtons.forEach((btn) => {
      const active = Number(btn.dataset.slotBars) === activeSlot.bars;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    const renderPickerGroup = (container, groupName) => {
      if (!container) return;
      container.innerHTML = '';
      MusicTheory.ROMAN_DEGREES.filter((d) => d.group === groupName).forEach((deg) => {
        const resolved = MusicTheory.resolveRomanChord(
          state.chord.rootPc,
          deg.id,
          state.display.accidentalPref
        );
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `prog-picker-btn${groupName === 'borrowed' ? ' is-borrowed' : ''}`;
        btn.innerHTML = `
          <span class="prog-picker-roman">${deg.roman}</span>
          <span class="prog-picker-chord">${resolved.triad.shortSymbol}</span>
        `;
        btn.addEventListener('click', () => {
          inputModule.dispatchAction('SET_PROGRESSION_SLOT_ROMAN', {
            index: progEditorSelectedSlot,
            roman: deg.id
          });
          const latestLen = StateStore.getState().progression.steps.length;
          progEditorSelectedSlot = (progEditorSelectedSlot + 1) % latestLen;
          renderProgressionEditorModal(StateStore.getState());
        });
        container.appendChild(btn);
      });
    };

    renderPickerGroup(elProgPickerDiatonic, 'diatonic');
    renderPickerGroup(elProgPickerBorrowed, 'borrowed');

    if (elToggleProgAudition) {
      elToggleProgAudition.checked = Boolean(prog.playChordOnStep);
    }
  }

  function renderApp(state) {
    const progCtx = getProgressionContext(state);
    const isProgActive = Boolean(progCtx);
    const baseCtx = getPracticeContext(state);
    const {
      allMatchedVoicings: baseMatchedVoicings,
      inRangeVoicings: baseInRangeVoicings,
      sequence,
      safeStep,
      currentStepEntry,
      activeColumnVoicingIds
    } = baseCtx;

    // 進行模式啟用時，舞台顯示當前進行格子換算後的實際和弦與對應指型（只顯示新和弦，保持極簡）
    const triad = isProgActive ? progCtx.currentEntry.triad : baseCtx.triad;
    const isProgSingleFocus =
      isProgActive && state.progression.linkMode !== 'all' && Boolean(progCtx.currentEntry.shape);
    const effectiveStringSet = isProgActive ? progCtx.stringSet : baseCtx.effectiveStringSet;
    const isCrossingMode = isProgActive ? false : baseCtx.isCrossingMode;
    const focusedProgShape = isProgSingleFocus
      ? { ...progCtx.currentEntry.shape, inFretRange: true }
      : null;
    const allMatchedVoicings = isProgActive
      ? focusedProgShape
        ? [focusedProgShape]
        : progCtx.currentEntry.allShapes.map((s) => ({ ...s, inFretRange: true }))
      : baseMatchedVoicings;
    const inRangeVoicings = isProgActive
      ? focusedProgShape
        ? [focusedProgShape]
        : progCtx.currentEntry.allShapes.map((s) => ({ ...s, inFretRange: true }))
      : baseInRangeVoicings;
    const activeVoicing = isProgActive ? focusedProgShape : baseCtx.activeVoicing;

    const isTraversalMode = false;

    // 1. 分頁切換（若目標 view 尚未掛載於 DOM，安全退回視譜分頁）
    const hasTargetView = tabViews.some((view) => view.id === state.ui.activeTab);
    const effectiveActiveTab = hasTargetView ? state.ui.activeTab : 'view-hanon';
    if (lastRenderedTabId && lastRenderedTabId !== effectiveActiveTab) {
      const prevModule = tabModuleRegistry.get(lastRenderedTabId);
      if (prevModule && typeof prevModule.onLeave === 'function') {
        prevModule.onLeave();
      }
      const nextModule = tabModuleRegistry.get(effectiveActiveTab);
      if (nextModule && typeof nextModule.onEnter === 'function') {
        nextModule.onEnter(state);
      }
    }
    lastRenderedTabId = effectiveActiveTab;

    tabButtons.forEach((btn) => {
      const active = btn.dataset.target === effectiveActiveTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    tabViews.forEach((view) => {
      const active = view.id === effectiveActiveTab;
      view.classList.toggle('is-active', active);
      view.hidden = !active;
    });

    // 2. 提案 B+C 融合雙態（展開左側直向欄 ↔ 收合滿寬純淨譜架＋底部懸浮 Dock）
    const isFretboardTab = effectiveActiveTab === 'view-fretboard';
    const isHanonTab = effectiveActiveTab === 'view-hanon';
    const isIntervalsTab = effectiveActiveTab === 'view-intervals';
    const isScalesTab = effectiveActiveTab === 'view-scales';
    const isRailCollapsed = Boolean(state.display.focusMode) && isFretboardTab;
    const isFocusActive = isRailCollapsed;
    document.body.classList.toggle('is-fretboard-tab', isFretboardTab);
    document.body.classList.toggle('is-hanon-tab', isHanonTab);
    document.body.classList.toggle('is-intervals-tab', isIntervalsTab);
    document.body.classList.toggle('is-scales-tab', isScalesTab);
    document.body.classList.toggle('is-rail-collapsed', isRailCollapsed);
    document.body.classList.toggle('is-focus-mode', false);

    if (elBtnToggleRail) {
      elBtnToggleRail.classList.toggle('is-active', isRailCollapsed);
      elBtnToggleRail.setAttribute('aria-pressed', String(isRailCollapsed));
    }
    if (elBtnToggleRailIcon) {
      elBtnToggleRailIcon.textContent = isRailCollapsed ? '▶' : '◀';
    }
    if (elBtnToggleRailText) {
      elBtnToggleRailText.textContent = isRailCollapsed ? '展開側欄' : '收合側欄';
    }

    const isLargeTones = Boolean(state.display.largeChordTones) && isFretboardTab;
    document.body.classList.toggle('is-large-tones', isLargeTones);
    if (elBtnLargeTones) {
      elBtnLargeTones.classList.toggle('is-active', isLargeTones);
      elBtnLargeTones.setAttribute('aria-pressed', String(isLargeTones));
    }

    const isAuditionOn = Boolean(state.display.playChordOnChange);
    if (elBtnRailChordAudition) {
      elBtnRailChordAudition.classList.toggle('is-active', isAuditionOn);
      elBtnRailChordAudition.setAttribute('aria-pressed', String(isAuditionOn));
    }
    if (elRailChordAuditionText) {
      elRailChordAuditionText.textContent = isAuditionOn ? '換調試聽：開' : '換調試聽：關';
    }

    document.body.classList.toggle('has-bottom-drawer', isFretboardTab && isProgActive);

    renderProgressionBarUi(state, progCtx);
    if (activePopoverName === 'progression') {
      renderProgressionEditorModal(state);
    }

    if (elDockChordLabel) {
      elDockChordLabel.textContent = triad.displayName;
    }

    const hasActiveFilter =
      state.filters.stringSet !== 'all' ||
      state.filters.inversion !== 'all' ||
      state.filters.minFret > 0 ||
      state.filters.maxFret < state.fretboard.maxFrets;
    if (elBtnRailFilter) {
      elBtnRailFilter.classList.toggle('is-active', hasActiveFilter);
    }
    if (elRailFilterLabel) {
      elRailFilterLabel.textContent = hasActiveFilter ? '篩選中' : '篩選';
    }
    if (elBtnDockFilter) {
      elBtnDockFilter.classList.toggle('is-active', hasActiveFilter);
    }

    refreshCircleTurntablesOnly(state);

    // 3. 基本和弦與顯示控制列
    if (elRootSelector) {
      elRootSelector.querySelectorAll('.root-btn').forEach((btn) => {
        const active = Number(btn.dataset.rootPc) === state.chord.rootPc;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
      });
    }

    renderMetronomeUi(state.metronome);
    if (typeof HanonModule !== 'undefined' && effectiveActiveTab === 'view-hanon') {
      HanonModule.render(state);
    }
    const activeTabModule = tabModuleRegistry.get(effectiveActiveTab);
    if (activeTabModule && typeof activeTabModule.onRender === 'function') {
      activeTabModule.onRender(state);
    }

    typeButtons.forEach((btn) => {
      const active = btn.dataset.type === state.chord.triadType;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    displayButtons.forEach((btn) => {
      const active = btn.dataset.display === state.display.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    fretButtons.forEach((btn) => {
      const active = Number(btn.dataset.frets) === state.fretboard.maxFrets;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    // 4. 三大練習輔助模組控制狀態（弦組、轉位、把位範圍）
    stringSetButtons.forEach((btn) => {
      const active = btn.dataset.stringset === state.filters.stringSet;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    inversionButtons.forEach((btn) => {
      const active = btn.dataset.inversion === state.filters.inversion;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    const totalFrets = state.fretboard.maxFrets;
    const { minFret, maxFret } = state.filters;
    elBtnPresetFull.textContent = `0-${totalFrets} 全`;
    elLabelMinFret.textContent = String(minFret);
    elLabelMaxFret.textContent = String(maxFret);
    elBtnMinDec.disabled = minFret <= 0;
    elBtnMinInc.disabled = minFret >= totalFrets;
    elBtnMaxDec.disabled = maxFret <= 0;
    elBtnMaxInc.disabled = maxFret >= totalFrets;

    rangePresetButtons.forEach((btn) => {
      const preset = btn.dataset.rangePreset;
      let isMatch = false;
      if (preset === 'full') isMatch = minFret === 0 && maxFret === totalFrets;
      else if (preset === '0-4') isMatch = minFret === 0 && maxFret === 4;
      else if (preset === '5-9') isMatch = minFret === 5 && maxFret === 9;
      else if (preset === '9-13') isMatch = minFret === 9 && maxFret === 13;
      btn.classList.toggle('is-active', isMatch);
    });

    elSelectAccidental.value = state.display.accidentalPref;

    // 6. 極簡和弦標題與組成音圖例
    elChordTitle.textContent = triad.displayName;
    if (elChordTypeZh) {
      elChordTypeZh.hidden = true;
    }
    elChordFormula.textContent = triad.type.formula;

    elChordTonesLegend.innerHTML = '';
    triad.tones.forEach((tone) => {
      const pill = document.createElement('span');
      pill.className = `tone-pill tone-pill-${tone.role}`;

      const swatch = document.createElement('span');
      swatch.className = 'tone-swatch';
      swatch.setAttribute('aria-hidden', 'true');
      pill.appendChild(swatch);

      const text = document.createElement('span');
      text.textContent = isFocusActive
        ? `${tone.degree} · ${tone.noteName}`
        : `${tone.roleName} ${tone.noteName} (${tone.degree})`;
      pill.appendChild(text);

      elChordTonesLegend.appendChild(pill);
    });

    if (elChordTonesHero) {
      elChordTonesHero.hidden = !isLargeTones;
      elChordTonesHero.innerHTML = '';
      if (isLargeTones) {
        const HERO_INTERVAL_EN = {
          R: 'Root',
          '3': 'Major 3rd',
          '♭3': 'Minor 3rd',
          '5': 'Perfect 5th',
          '♭5': 'Dim 5th',
          '♯5': 'Aug 5th'
        };

        triad.tones.forEach((tone) => {
          const card = document.createElement('div');
          card.className = `tone-hero-card tone-hero-card-${tone.role}`;

          const dot = document.createElement('span');
          dot.className = 'tone-hero-dot';
          dot.setAttribute('aria-hidden', 'true');
          card.appendChild(dot);

          const noteEl = document.createElement('span');
          noteEl.className = 'tone-hero-note';
          const baseLetter = tone.noteName.slice(0, 1);
          const accidental = tone.noteName.slice(1);
          noteEl.appendChild(document.createTextNode(baseLetter));
          if (accidental) {
            const accEl = document.createElement('span');
            accEl.className = 'tone-hero-acc';
            accEl.textContent = accidental;
            noteEl.appendChild(accEl);
          }
          card.appendChild(noteEl);

          const metaEl = document.createElement('div');
          metaEl.className = 'tone-hero-meta';

          const roleEl = document.createElement('span');
          roleEl.className = 'tone-hero-role';
          roleEl.textContent = HERO_INTERVAL_EN[tone.degree] || tone.roleName;
          metaEl.appendChild(roleEl);

          const degreeEl = document.createElement('span');
          degreeEl.className = 'tone-hero-degree';
          degreeEl.textContent = `(${tone.degree})`;
          metaEl.appendChild(degreeEl);

          card.appendChild(metaEl);
          elChordTonesHero.appendChild(card);
        });
      }
    }

    if (!selectedCellKey) {
      if (isProgActive && activeVoicing) {
        const voicingDesc = activeVoicing.notes
          .map((n) => `${n.stringNumber}弦${n.fret}格(${n.tone.noteName})`)
          .join(' · ');
        elNoteInspector.textContent = `${progCtx.currentEntry.roman} · ${activeVoicing.inversion.nameZh}：${voicingDesc}`;
      } else if (isTraversalMode && activeVoicing) {
        const shortInvName =
          activeVoicing.inversion.id === 'root'
            ? '原位'
            : activeVoicing.inversion.id === 'first'
              ? '一轉'
              : '二轉';
        const voicingDesc = activeVoicing.notes
          .map((n) => `${n.stringNumber}弦${n.fret}(${n.tone.noteName})`)
          .join(' · ');
        elNoteInspector.textContent = isFocusActive
          ? `${shortInvName}：${voicingDesc}`
          : `${activeVoicing.inversion.nameZh}：${activeVoicing.notes
              .map((n) => `${n.stringNumber}弦${n.fret}格(${n.tone.noteName})`)
              .join(' · ')}`;
      } else if (state.filters.stringSet !== 'all' || state.filters.inversion !== 'all') {
        elNoteInspector.textContent = `符合條件：共 ${inRangeVoicings.length} 組 Close Voicing`;
      } else {
        elNoteInspector.textContent = '點擊指板音點查看弦格資訊';
      }
    }

    // 7. 渲染 6 弦吉他指板
    const isExtended = totalFrets === 22;
    elFretboardStage.classList.toggle('is-extended', isExtended);
    elFretboardStage.classList.toggle('is-standard', !isExtended);
    elScrollHint.hidden = !isExtended;

    const setDesc =
      state.filters.stringSet === 'all'
        ? isTraversalMode && !isCrossingMode
          ? '全部弦（行進鎖定 1-2-3 弦）'
          : '全部弦'
        : MusicTheory.STRING_SETS[state.filters.stringSet].label;
    const invDesc =
      state.filters.inversion === 'all'
        ? '全部轉位'
        : MusicTheory.INVERSIONS[state.filters.inversion].fullLabel;
    const rangeDesc = `第 ${minFret}–${maxFret} 格`;
    if (elFretboardModeHint) {
      if (isCrossingMode) {
        elFretboardModeHint.textContent = `跨弦行進（Crossing Board）：同把位垂直跨 4-5-6 ↔ 1-2-3 弦 · ${invDesc} · ${rangeDesc}`;
      } else {
        elFretboardModeHint.textContent =
          state.filters.stringSet !== 'all' ||
          state.filters.inversion !== 'all' ||
          minFret > 0 ||
          maxFret < totalFrets ||
          isTraversalMode
            ? `篩選中：${setDesc} · ${invDesc} · ${rangeDesc}（符合 ${inRangeVoicings.length} 組 Close Voicing，格差 ≤ 5）`
            : '由上至下：第 1 弦 (E) → 第 6 弦 (E)｜標準調弦';
      }
    }

    const effectiveFiltersForRender =
      isProgActive && state.progression.linkMode === 'position-lock'
        ? {
            ...state.filters,
            stringSet: progCtx.stringSet,
            inversion: 'all',
            minFret: progCtx.lockMin,
            maxFret: progCtx.lockMax
          }
        : isProgActive
          ? {
              ...state.filters,
              stringSet: progCtx.stringSet,
              inversion: 'all'
            }
          : state.filters;

    const effectiveVoicingForRender = isProgSingleFocus
      ? {
          ...state.voicing,
          traversalEnabled: true,
          viewStyle: 'step',
          direction: 'up'
        }
      : isProgActive
        ? { ...state.voicing, traversalEnabled: false }
        : state.voicing;

    const renderMeta = FretboardRenderer.render(elFretboardStage, triad, {
      totalFrets,
      displayMode: state.display.mode,
      filters: effectiveFiltersForRender,
      voicingState: effectiveVoicingForRender,
      effectiveStringSet,
      activeColumnVoicingIds: isProgActive ? null : activeColumnVoicingIds,
      allMatchedVoicings,
      inRangeVoicings,
      activeVoicingId: activeVoicing ? activeVoicing.id : null,
      selectedCellKey,
      onVoicingTap: (vIdx, shouldRerender = true) => {
        if (performance.now() < suppressFretboardTapUntil) return;
        const matchedStep = sequence.findIndex((item) => item.voicingIndex === vIdx);
        if (matchedStep !== -1 && matchedStep !== state.voicing.stepIndex) {
          if (shouldRerender) selectedCellKey = null;
          inputModule.dispatchAction('SET_VOICING_STEP_INDEX', matchedStep);
        }
      },
      onNoteTap: (hit) => {
        if (performance.now() < suppressFretboardTapUntil) return;
        selectedCellKey = hit.cellKey;
        const fretDesc = hit.fret === 0 ? '空弦（第 0 格）' : `第 ${hit.fret} 格`;
        const extra = hit.voicing
          ? ` [${hit.voicing.stringSetId}弦 · ${hit.voicing.inversion.nameZh}]`
          : '';
        elNoteInspector.textContent = `第 ${hit.stringNumber} 弦 (${hit.stringLabel}) ${fretDesc}：${hit.tone.noteName} · ${hit.tone.roleName} (${hit.tone.degree})${extra}`;
        renderApp(StateStore.getState());
      }
    });

    // 在 0-22 格模式自動捲動至框選區間或當前步進把位
    const scrollKey = `${isTraversalMode}-${state.filters.stringSet}-${minFret}-${maxFret}-${safeStep}`;
    if (scrollKey !== lastAutoScrollKey) {
      lastAutoScrollKey = scrollKey;
      if (renderMeta.focusRatio !== null) {
        scrollFretboardToRatio(renderMeta.focusRatio);
      }
    }

    // 8. 設定頁摘要
    elSummaryChord.textContent = `${triad.displayName}（${triad.tones.map((t) => t.noteName).join(' - ')}）`;
    elSummaryDisplay.textContent = `${setDesc} / ${invDesc} / ${rangeDesc}`;
    elSummaryUpdatedAt.textContent = formatDateTime(state.updatedAt);
    elSummaryLastBackup.textContent = state.meta.lastBackupAt
      ? `上次備份：${formatDateTime(state.meta.lastBackupAt)}`
      : '尚未備份';
  }

  function exportAppStateJson() {
    const exportedAt = new Date().toISOString();
    StateStore.update(
      (s) => {
        s.meta.lastBackupAt = exportedAt;
      },
      { touchTimestamp: false }
    );

    const snapshot = StateStore.getState();
    const jsonText = JSON.stringify(snapshot, null, 2);
    const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `guitar-triad-trainer-backup-${getFileTimestamp()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('已匯出 JSON 備份檔');
  }

  function importAppStateJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object' || !parsed.chord) {
          showToast('匯入失敗：這不是有效的吉他三和弦練習器備份檔');
          return;
        }
        selectedCellKey = null;
        StateStore.replaceState(parsed);
        showToast('已成功還原 JSON 備份設定');
      } catch (err) {
        console.error('匯入 JSON 備份失敗：', err);
        showToast('匯入失敗：JSON 檔案格式錯誤');
      } finally {
        elInputImport.value = '';
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  function getDetailedNetworkStatusText() {
    const isOnline = navigator.onLine;
    const syncInfo = CloudSyncAdapter.getStatus();
    if (!isOnline) return '離線模式（本機自動儲存正常運作）';
    if (syncInfo.status === 'syncing') return '雲端同步中...';
    if (syncInfo.configured && syncInfo.status === 'synced') {
      return '已連線 · GitHub Gist 已同步';
    }
    if (syncInfo.configured && syncInfo.status === 'error') {
      return '已連線 · 雲端同步異常（請至設定頁檢查 Token）';
    }
    return '已連線';
  }

  function updateNetworkStatus() {
    const isOnline = navigator.onLine;
    const syncInfo = CloudSyncAdapter.getStatus();
    const isSyncing = isOnline && syncInfo.status === 'syncing';
    const statusText = getDetailedNetworkStatusText();

    [elNetworkStatus, elHudNetworkStatus].forEach((el) => {
      if (!el) return;
      el.classList.toggle('status-online', isOnline && !isSyncing);
      el.classList.toggle('status-syncing', isSyncing);
      el.classList.toggle('status-offline', !isOnline);
      el.title = statusText;
      el.setAttribute('aria-label', statusText);
    });
    if (elNetworkStatusText) {
      elNetworkStatusText.textContent = statusText;
    }
  }

  function renderSyncUi(syncStatus) {
    if (!elSyncStatusBadge) return;
    elSyncStatusBadge.textContent = syncStatus.message;
    elSyncStatusBadge.className = 'badge';

    if (syncStatus.status === 'synced') {
      elSyncStatusBadge.classList.add('badge-success');
    } else if (syncStatus.status === 'syncing') {
      elSyncStatusBadge.classList.add('badge-info');
    } else if (syncStatus.status === 'pending') {
      elSyncStatusBadge.classList.add('badge-warn');
    } else if (syncStatus.status === 'error') {
      elSyncStatusBadge.classList.add('badge-error');
    }

    if (document.activeElement !== elInputGistId && syncStatus.gistId) {
      elInputGistId.value = syncStatus.gistId;
    }

    elSummaryLastSync.textContent = syncStatus.lastSyncedAt
      ? formatDateTime(syncStatus.lastSyncedAt)
      : '尚未同步';

    const busy = syncStatus.status === 'syncing';
    elBtnSyncSave.disabled = busy;
    elBtnSyncPull.disabled = busy || !syncStatus.configured;
    elBtnSyncPush.disabled = busy || !syncStatus.configured;
    elBtnSyncClear.disabled = busy || !syncStatus.configured;

    updateNetworkStatus();
  }

  function populateSyncFormFromConfig() {
    const cfg = CloudSyncAdapter.getConfig();
    elInputGistToken.value = cfg.token;
    elInputGistId.value = cfg.gistId;
    elToggleAutoSync.checked = cfg.autoSync;
    renderSyncUi(CloudSyncAdapter.getStatus());
  }

  async function initStoragePersistence() {
    const result = await StoragePersistence.requestPersistence();
    if (elSummaryStoragePersist) {
      elSummaryStoragePersist.textContent = result.statusText;
    }
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) {
      elSummarySwStatus.textContent = '瀏覽器不支援';
      return;
    }

    let hasReloadedForSw = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hasReloadedForSw) return;
      hasReloadedForSw = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./service-worker.js', { scope: './' })
        .then((reg) => {
          elSummarySwStatus.textContent = reg.active ? '已就緒（離線可用）' : '已註冊（啟用中）';
          if (typeof reg.update === 'function') {
            reg.update().catch(() => {});
          }
          reg.addEventListener('updatefound', () => {
            const installing = reg.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'activated') {
                elSummarySwStatus.textContent = '已更新至最新版';
              }
            });
          });
        })
        .catch((err) => {
          console.warn('Service Worker 註冊失敗（本機 file:// 開啟屬正常現象）：', err);
          elSummarySwStatus.textContent = '需 HTTPS / GitHub Pages';
        });
    });
  }

  function bindEvents() {
    window.addEventListener('online', () => {
      updateNetworkStatus();
      showToast('已恢復網路連線');
      const syncStatus = CloudSyncAdapter.getStatus();
      if (syncStatus.configured && syncStatus.autoSync) {
        CloudSyncAdapter.syncNow({ mode: 'auto', silent: true }).then((res) => {
          if (res.ok && res.action === 'pulled') {
            showToast('已從雲端自動同步最新設定');
          } else if (res.ok && (res.action === 'pushed' || res.action === 'created')) {
            showToast('離線變更已自動備份至雲端');
          }
        });
      }
    });

    window.addEventListener('offline', () => {
      updateNetworkStatus();
      showToast('目前為離線模式，仍可正常練習與自動儲存');
    });

    // GitHub Secret Gist 同步表單互動
    elBtnToggleTokenVis.addEventListener('click', () => {
      const isPassword = elInputGistToken.type === 'password';
      elInputGistToken.type = isPassword ? 'text' : 'password';
      elBtnToggleTokenVis.textContent = isPassword ? '隱藏' : '顯示';
    });

    elToggleAutoSync.addEventListener('change', () => {
      CloudSyncAdapter.saveConfig({ autoSync: elToggleAutoSync.checked });
      showToast(elToggleAutoSync.checked ? '已啟用變更後自動背景同步' : '已切換為手動同步');
    });

    elBtnSyncSave.addEventListener('click', async () => {
      const token = elInputGistToken.value.trim();
      const gistId = elInputGistId.value.trim();
      if (!token) {
        showToast('請先輸入具備 gist 權限的 GitHub Token');
        elInputGistToken.focus();
        return;
      }

      CloudSyncAdapter.saveConfig({
        token,
        gistId,
        autoSync: elToggleAutoSync.checked
      });

      const res = await CloudSyncAdapter.syncNow({ mode: 'auto', silent: false });
      if (res.reason) showToast(res.reason);
      populateSyncFormFromConfig();
    });

    elBtnSyncPull.addEventListener('click', async () => {
      if (!confirm('確定要從雲端 Secret Gist 還原設定並覆蓋目前本機狀態嗎？')) return;
      selectedCellKey = null;
      const res = await CloudSyncAdapter.syncNow({ mode: 'force-pull', silent: false });
      if (res.reason) showToast(res.reason);
    });

    elBtnSyncPush.addEventListener('click', async () => {
      const res = await CloudSyncAdapter.syncNow({ mode: 'force-push', silent: false });
      if (res.reason) showToast(res.reason);
      populateSyncFormFromConfig();
    });

    elBtnSyncClear.addEventListener('click', () => {
      if (!confirm('確定要清除此裝置的 GitHub Token 與同步綁定嗎？（不會刪除 GitHub 上的私人 Gist）')) {
        return;
      }
      CloudSyncAdapter.clearConfig();
      populateSyncFormFromConfig();
      showToast('已清除本機雲端同步設定');
    });

    // 提案 B+C 融合版：側欄收合切換、聚合彈窗與底部懸浮 Dock 互動
    elBtnToggleRail?.addEventListener('click', () => {
      closePopover();
      inputModule.dispatchAction('TOGGLE_FOCUS_MODE');
    });

    elBtnLargeTones?.addEventListener('click', () => {
      inputModule.dispatchAction('TOGGLE_LARGE_CHORD_TONES');
    });

    elBtnRailCircleAutoToggle?.addEventListener('click', toggleCircleAutoCycle);
    elRailCircleNextPill?.addEventListener('click', () => openPopover('chord'));
    elBtnRailCircleCyclesDec?.addEventListener('click', () => {
      resetCircleAutoProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('NUDGE_CIRCLE_CYCLES', -1);
    });
    elBtnRailCircleCyclesInc?.addEventListener('click', () => {
      resetCircleAutoProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('NUDGE_CIRCLE_CYCLES', 1);
    });
    elBtnRailFilter?.addEventListener('click', () => openPopover('filter'));
    elBtnRailMetroMore?.addEventListener('click', () => openPopover('metro'));

    elBtnDockChord?.addEventListener('click', () => openPopover('chord'));
    elBtnDockFilter?.addEventListener('click', () => openPopover('filter'));
    elBtnDockMetro?.addEventListener('click', () => openPopover('metro'));
    const handleToggleProgression = () => {
      selectedCellKey = null;
      resetProgressionBarProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('TOGGLE_PROGRESSION_DRAWER');
      const st = StateStore.getState();
      if (st.progression.enabled) {
        showToast('已開啟和弦進行串接（轉動五度圈可一鍵轉 12 調）');
      }
    };
    elBtnToggleProgressionDrawer?.addEventListener('click', handleToggleProgression);
    elBtnDockProgression?.addEventListener('click', handleToggleProgression);

    elSelectProgPreset?.addEventListener('change', () => {
      const val = elSelectProgPreset.value;
      if (val === 'custom') {
        openPopover('progression');
        return;
      }
      selectedCellKey = null;
      resetProgressionBarProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('SET_PROGRESSION_PRESET', val);
    });

    elBtnProgEditor?.addEventListener('click', () => openPopover('progression'));

    progLinkButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCellKey = null;
        inputModule.dispatchAction('SET_PROGRESSION_LINK_MODE', btn.dataset.progLink);
      });
    });

    elBtnProgStartInv?.addEventListener('click', () => {
      selectedCellKey = null;
      inputModule.dispatchAction('CYCLE_PROGRESSION_START_INVERSION');
      const labels = { auto: '自動', root: '原位', first: '一轉', second: '二轉' };
      const nextInv = StateStore.getState().progression.startInversion;
      showToast(`起手轉位：${labels[nextInv] || '自動'}`);
    });

    elBtnProgPrev?.addEventListener('click', () => {
      selectedCellKey = null;
      resetProgressionBarProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('STEP_PROGRESSION', { delta: -1, fromUserGesture: true });
    });

    elBtnProgNext?.addEventListener('click', () => {
      selectedCellKey = null;
      resetProgressionBarProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('STEP_PROGRESSION', { delta: 1, fromUserGesture: true });
    });

    progUniformBarsButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const bars = Number(btn.dataset.uniformBars) || 1;
        resetProgressionBarProgress(MetronomeEngine.isPlaying());
        inputModule.dispatchAction('SET_PROGRESSION_UNIFORM_BARS', bars);
        showToast(`整組已套用：每格 ${bars} 小節`);
      });
    });

    progSlotBarsButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const bars = Number(btn.dataset.slotBars) || 1;
        resetProgressionBarProgress(MetronomeEngine.isPlaying());
        inputModule.dispatchAction('SET_PROGRESSION_SLOT_BARS', {
          index: progEditorSelectedSlot,
          bars
        });
      });
    });

    elBtnProgSlotAdd?.addEventListener('click', () => {
      inputModule.dispatchAction('ADD_PROGRESSION_SLOT');
      const len = StateStore.getState().progression.steps.length;
      progEditorSelectedSlot = len - 1;
      renderProgressionEditorModal(StateStore.getState());
    });

    elBtnProgSlotRemove?.addEventListener('click', () => {
      inputModule.dispatchAction('REMOVE_PROGRESSION_SLOT');
      const len = StateStore.getState().progression.steps.length;
      if (progEditorSelectedSlot >= len) progEditorSelectedSlot = len - 1;
      renderProgressionEditorModal(StateStore.getState());
    });

    elToggleProgAudition?.addEventListener('change', () => {
      inputModule.dispatchAction('SET_PROGRESSION_AUDITION', Boolean(elToggleProgAudition.checked));
    });

    elBtnProgModalDone?.addEventListener('click', closePopover);

    popCloseButtons.forEach((btn) => {
      btn.addEventListener('click', closePopover);
    });
    elPopoverOverlay?.addEventListener('click', (e) => {
      if (e.target === elPopoverOverlay) closePopover();
    });

    elHudNetworkStatus?.addEventListener('click', () => {
      showToast(getDetailedNetworkStatusText());
    });

    // 進階互動節拍器事件（彈窗、左側工作欄、收合態大型節拍燈三處共用）
    const handleToggleMetronome = () => {
      const playing = MetronomeEngine.toggle();
      updateMetronomePlayUi(playing);
    };

    elBtnMetroPlay?.addEventListener('click', handleToggleMetronome);
    elBtnRailMetroPlay?.addEventListener('click', handleToggleMetronome);
    elBtnHudMetroPlay?.addEventListener('click', handleToggleMetronome);

    metroBpmButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        inputModule.dispatchAction('NUDGE_METRO_BPM', Number(btn.dataset.bpmDelta));
      });
    });

    elBtnMetroTap?.addEventListener('click', () => {
      const detected = MetronomeEngine.tapTempo();
      if (detected !== null) {
        inputModule.dispatchAction('SET_METRO_BPM', detected);
        showToast(`TAP 測速：${detected} BPM`);
      }
    });

    metroSigButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        inputModule.dispatchAction('SET_METRO_TIMESIG', btn.dataset.timesig);
      });
    });

    metroSubdivButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        inputModule.dispatchAction('SET_METRO_SUBDIV', btn.dataset.subdiv);
      });
    });

    document.querySelectorAll('.metro-volume-slider').forEach((slider) => {
      slider.addEventListener('input', () => {
        inputModule.dispatchAction('SET_METRO_VOLUME', {
          channel: slider.dataset.volChannel,
          value: Number(slider.value)
        });
      });
    });

    metroSyncButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        inputModule.dispatchAction('SET_METRO_SYNC', btn.dataset.sync);
      });
    });

    metroSoundButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        inputModule.dispatchAction('SET_METRO_SOUND_MODE', btn.dataset.sound);
      });
    });

    // 指板上下滑動快速切換相鄰弦組（1-2-3 ↔ 2-3-4 ↔ 3-4-5 ↔ 4-5-6）
    if (elFretboardScroll) {
      const SWIPE_STRING_SETS = ['1-2-3', '2-3-4', '3-4-5', '4-5-6'];
      const SWIPE_THRESHOLD_PX = 38;
      let swipePointerId = null;
      let swipeStartX = 0;
      let swipeStartY = 0;
      let swipeStartScrollLeft = 0;
      let swipeTriggered = false;
      let touchStartX = 0;
      let touchStartY = 0;

      const stepStringSetBySwipe = (delta) => {
        const state = StateStore.getState();
        const curRaw = state.filters.stringSet;
        const curEffective =
          curRaw === 'all' && state.voicing.traversalEnabled && state.voicing.direction !== 'crossing'
            ? '1-2-3'
            : curRaw;

        let nextSet = null;
        if (curEffective === 'all') {
          nextSet = delta > 0 ? '1-2-3' : '4-5-6';
        } else {
          const curIdx = SWIPE_STRING_SETS.indexOf(curEffective);
          if (curIdx === -1) {
            nextSet = '1-2-3';
          } else {
            const nextIdx = curIdx + delta;
            if (nextIdx < 0) {
              showToast('已達最上側 1-2-3 弦');
              return;
            }
            if (nextIdx >= SWIPE_STRING_SETS.length) {
              showToast('已達最下側 4-5-6 弦');
              return;
            }
            nextSet = SWIPE_STRING_SETS[nextIdx];
          }
        }

        if (nextSet && nextSet !== curRaw) {
          selectedCellKey = null;
          inputModule.dispatchAction('SET_STRING_SET', nextSet);
          const dirIcon = delta > 0 ? '↓' : '↑';
          showToast(`弦組：${MusicTheory.STRING_SETS[nextSet].label} ${dirIcon}`);
        }
      };

      const resetSwipe = () => {
        swipePointerId = null;
        swipeTriggered = false;
      };

      elFretboardScroll.addEventListener('pointerdown', (e) => {
        if (e.isPrimary === false) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        swipePointerId = e.pointerId;
        swipeStartX = e.clientX;
        swipeStartY = e.clientY;
        swipeStartScrollLeft = elFretboardScroll.scrollLeft;
        swipeTriggered = false;
      });

      elFretboardScroll.addEventListener('pointermove', (e) => {
        if (swipePointerId === null || e.pointerId !== swipePointerId || swipeTriggered) return;
        const dx = e.clientX - swipeStartX;
        const dy = e.clientY - swipeStartY;
        if (
          Math.abs(dy) >= SWIPE_THRESHOLD_PX &&
          Math.abs(dy) > Math.abs(dx) * 1.35 &&
          Math.abs(elFretboardScroll.scrollLeft - swipeStartScrollLeft) < 14
        ) {
          swipeTriggered = true;
          suppressFretboardTapUntil = performance.now() + 280;
          stepStringSetBySwipe(dy > 0 ? 1 : -1);
        }
      });

      elFretboardScroll.addEventListener('pointerup', (e) => {
        if (e.pointerId === swipePointerId) resetSwipe();
      });
      elFretboardScroll.addEventListener('pointercancel', (e) => {
        if (e.pointerId === swipePointerId) resetSwipe();
      });

      // iPadOS Safari：垂直滑動切換弦組時防止整頁跟隨上下彈動，同時保留水平滑動 22 格
      elFretboardScroll.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches.length === 1) {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
          }
        },
        { passive: true }
      );
      elFretboardScroll.addEventListener(
        'touchmove',
        (e) => {
          if (e.touches.length !== 1) return;
          const dx = e.touches[0].clientX - touchStartX;
          const dy = e.touches[0].clientY - touchStartY;
          if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx) * 1.2) {
            e.preventDefault();
          }
        },
        { passive: false }
      );
    }

    // 註冊 M-VAVE Chocolate Plus（固定 Bank 1 + 長按 C/D 鍵 0.6 秒雙向切換 Layer 1 / 2 / 3）與實體鍵盤控制模組
    inputModule.registerCustomInput('m-vave-chocolate-plus', ({ dispatchAction, getState }) => {
      const STRING_SET_CYCLE = ['all', '1-2-3', '2-3-4', '3-4-5', '4-5-6'];
      const LONG_PRESS_MS = 600;

      const LAYER_META = {
        1: { shortLabel: 'L1', toastLabel: 'Layer 1（主練習層）' },
        2: { shortLabel: 'L2', toastLabel: 'Layer 2（視譜進階層）' },
        3: { shortLabel: 'L3', toastLabel: 'Layer 3（預留空層）' }
      };

      const pedalSinkInputs = Array.from(document.querySelectorAll('.pedal-capture-input'));
      const pedalLayerButtons = Array.from(document.querySelectorAll('.btn-pedal-layer-badge'));

      let pedalLayer = 1; // 1 | 2 | 3
      let lastHandledKeydownEvent = null;
      let lastHandledKeyupEvent = null;
      let lastKeydownHandledAt = 0;
      let keepPedalSinkEl = null;
      let keepPedalFocusUntil = 0;
      let isRestoringPedalFocus = false;

      // Switch C（ArrowRight）與 Switch D（ArrowUp）各自獨立的短按／長按 600ms 狀態
      const createPressSlot = () => ({
        pressed: false,
        longPressTriggered: false,
        timer: null
      });
      const pressSlots = {
        right: createPressSlot(),
        up: createPressSlot()
      };

      const isEditableElement = (target) => {
        if (!target || !(target instanceof Element)) return false;
        if (target.classList.contains('pedal-capture-input')) return false;
        const tag = target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
        return Boolean(target.isContentEditable || target.closest('[contenteditable="true"]'));
      };

      const clearAllPedalSinks = () => {
        pedalSinkInputs.forEach((input) => {
          if (input.value) input.value = '';
        });
      };

      const clearPressSlot = (slot) => {
        if (slot.timer) {
          clearTimeout(slot.timer);
          slot.timer = null;
        }
        slot.pressed = false;
        slot.longPressTriggered = false;
      };

      const resetLongPressStates = () => {
        clearPressSlot(pressSlots.right);
        clearPressSlot(pressSlots.up);
      };

      const updatePedalLayerUi = () => {
        const meta = LAYER_META[pedalLayer] || LAYER_META[1];
        pedalLayerButtons.forEach((btn) => {
          btn.classList.remove('is-layer-1', 'is-layer-2', 'is-layer-3');
          btn.classList.add(`is-layer-${pedalLayer}`);
          btn.setAttribute('aria-label', `${meta.shortLabel}（點擊或長按踩釘 C／D 0.6 秒切換）`);
          const labelEl = btn.querySelector('.pedal-layer-text');
          if (labelEl) {
            labelEl.textContent = meta.shortLabel;
          } else {
            btn.textContent = meta.shortLabel;
          }
        });
      };

      const cyclePedalLayer = (delta = 1) => {
        pedalLayer = ((pedalLayer - 1 + delta + 3) % 3) + 1;
        updatePedalLayerUi();
        const dirIcon = delta < 0 ? '◀' : '▶';
        const layerDesc = LAYER_META[pedalLayer]?.toastLabel || `Layer ${pedalLayer}`;
        showToast(`踏板切換 ${dirIcon} ${layerDesc}`);
      };

      const ensureKeyboardFocus = () => {
        if (isEditableElement(document.activeElement)) return;
        if (
          document.activeElement &&
          document.activeElement.classList &&
          document.activeElement.classList.contains('pedal-capture-input')
        ) {
          return;
        }
        if (!document.body || typeof document.body.focus !== 'function') return;
        try {
          document.body.focus({ preventScroll: true });
        } catch (_err) {
          document.body.focus();
        }
      };

      const closeLegacyRootPopoverIfAny = () => {
        const legacyPop = document.getElementById('root-popover');
        if (legacyPop && !legacyPop.hidden) {
          legacyPop.hidden = true;
          return true;
        }
        return false;
      };

      const getCurrentRootName = () => {
        const s = getState();
        return MusicTheory.buildTriad(s.chord.rootPc, s.chord.triadType, s.display.accidentalPref)
          .rootName;
      };

      const formatVoicingLoopToast = () => {
        const ctx = getPracticeContext(getState());
        if (!ctx.activeVoicing || ctx.sequence.length === 0) {
          return '踏板 L1：目前條件無完整把位';
        }
        const fretsText = ctx.activeVoicing.notes.map((n) => n.fret).join('-');
        return `踏板 L1：把位行進 ${ctx.safeStep + 1}/${ctx.sequence.length} · ${ctx.activeVoicing.inversion.nameZh} (${ctx.activeVoicing.stringSetId}弦 · ${fretsText}格)`;
      };

      // === Layer 1 主練習層動作 ===
      const actionToggleMetronome = () => {
        const playing = MetronomeEngine.toggle();
        updateMetronomePlayUi(playing);
        showToast(playing ? '踏板 L1：節拍器開始' : '踏板 L1：節拍器停止');
      };

      const actionStepCircle = (step) => {
        selectedCellKey = null;
        resetCircleAutoProgress(MetronomeEngine.isPlaying());
        dispatchAction('STEP_CIRCLE_OF_FIFTHS', step);
        showToast(
          step < 0
            ? `踏板 L1：五度圈 ↺（主音 ${getCurrentRootName()}）`
            : `踏板 L1：五度圈 ↻（主音 ${getCurrentRootName()}）`
        );
      };

      const actionCycleStringSet = () => {
        const curSet = getState().filters.stringSet;
        const curIdx = STRING_SET_CYCLE.indexOf(curSet);
        const nextSet = STRING_SET_CYCLE[(curIdx + 1) % STRING_SET_CYCLE.length];
        selectedCellKey = null;
        dispatchAction('SET_STRING_SET', nextSet);
        const label = nextSet === 'all' ? '全部弦' : MusicTheory.STRING_SETS[nextSet].label;
        showToast(`踏板 L1：弦組 ${label}`);
      };

      const isHanonContext = () => getState().ui.activeTab === 'view-hanon';

      const getHanonApi = () => window.TriadTrainer?.HanonModule || null;

      // === 音階頁（view-hanon）踏板動作 ===
      const hanonActionTogglePlay = () => {
        const hanon = getHanonApi();
        if (!hanon || typeof hanon.togglePlay !== 'function') return;
        const playing = hanon.togglePlay();
        showToast(playing ? '踏板 L1：音階視譜開始' : '踏板 L1：音階視譜停止');
      };

      const hanonActionStepBar = (delta) => {
        const hanon = getHanonApi();
        if (!hanon || typeof hanon.stepBar !== 'function') return;
        const info = hanon.stepBar(delta);
        if (!info) {
          showToast('踏板 L1：目前課程無小節資料');
          return;
        }
        const dirArrow = delta < 0 ? '◀' : '▶';
        showToast(
          `踏板 L1：${dirArrow} 第 ${info.barNumber}/${info.totalBars} 小節（${info.minFret}–${info.maxFret} 格）`
        );
      };

      const hanonActionToggleLoop = () => {
        dispatchAction('TOGGLE_HANON_LOOP');
        const st = getState();
        const enabled = Boolean(st.hanon?.loopEnabled);
        if (enabled) {
          const startB = st.hanon?.loopStartBar || 1;
          const endB = st.hanon?.loopEndBar || startB;
          showToast(`踏板 L1：區間循環 開啟（第 ${startB}～${endB} 小節）`);
        } else {
          showToast('踏板 L1：區間循環 關閉（全曲播放）');
        }
      };

      const hanonActionCycleCourse = () => {
        const hanon = getHanonApi();
        if (!hanon || typeof hanon.cycleCourse !== 'function') return;
        const nextCourse = hanon.cycleCourse(1);
        if (nextCourse) {
          showToast(`踏板 L2：課程 ${nextCourse.code} · ${nextCourse.title}`);
        }
      };

      const hanonActionToggleBlankBar = () => {
        dispatchAction('TOGGLE_HANON_BLANK_BAR');
        const enabled = Boolean(getState().hanon?.insertBlankBar);
        showToast(enabled ? '踏板 L2：空小節計數 開啟' : '踏板 L2：空小節計數 關閉');
      };

      const hanonActionToggleFingering = () => {
        dispatchAction('TOGGLE_HANON_FINGERING');
        const enabled = getState().hanon?.showFingering !== false;
        showToast(enabled ? '踏板 L2：左手指法 顯示' : '踏板 L2：左手指法 隱藏');
      };

      const hanonActionToggleFretboard = () => {
        dispatchAction('TOGGLE_HANON_FRETBOARD');
        const enabled = Boolean(getState().hanon?.showFretboard);
        showToast(enabled ? '踏板 L2：底部指板 顯示' : '踏板 L2：底部指板 隱藏');
      };

      const showEmptyLayerToast = () => {
        showToast(`踏板 L${pedalLayer}：此按鍵尚未設定功能`);
      };

      const actionStepProgressionOrCircle = (step) => {
        const st = getState();
        if (st.progression?.enabled) {
          selectedCellKey = null;
          resetProgressionBarProgress(MetronomeEngine.isPlaying());
          dispatchAction('STEP_PROGRESSION', { delta: step, fromUserGesture: true });
          const nextCtx = getProgressionContext(getState());
          if (nextCtx) {
            showToast(
              `踏板 L1：進行 ${nextCtx.safeStep + 1}/${nextCtx.route.length} · ${nextCtx.currentEntry.roman} (${nextCtx.currentEntry.triad.shortSymbol})`
            );
          }
          return;
        }
        actionStepCircle(step);
      };

      const dispatchTabModulePedal = (switchKey) => {
        const activeTabId = getState()?.ui?.activeTab;
        const mod = tabModuleRegistry.get(activeTabId);
        if (mod && typeof mod.onPedal === 'function') {
          const handled = mod.onPedal(switchKey, pedalLayer);
          if (handled === false) {
            showEmptyLayerToast();
          }
          return true;
        }
        return false;
      };

      // Switch C（ArrowLeft）短按依目前分頁與層級執行
      const executeSwitchCShortPress = () => {
        if (dispatchTabModulePedal('C')) return;
        if (isHanonContext()) {
          if (pedalLayer === 1) hanonActionStepBar(1);
          else if (pedalLayer === 2) hanonActionToggleFingering();
          else showEmptyLayerToast();
          return;
        }
        if (pedalLayer === 1) {
          actionStepProgressionOrCircle(1);
        } else {
          showEmptyLayerToast();
        }
      };

      // Switch D（ArrowRight）短按依目前分頁與層級執行
      const executeSwitchDShortPress = () => {
        if (dispatchTabModulePedal('D')) return;
        if (isHanonContext()) {
          if (pedalLayer === 1) hanonActionToggleLoop();
          else if (pedalLayer === 2) hanonActionToggleFretboard();
          else showEmptyLayerToast();
          return;
        }
        if (pedalLayer === 1) {
          actionCycleStringSet();
        } else {
          showEmptyLayerToast();
        }
      };

      const isArrowLeftEvent = (key, code, keyCode) =>
        key === 'ArrowLeft' ||
        key === 'Left' ||
        key === 'UIKeyInputLeftArrow' ||
        code === 'ArrowLeft' ||
        keyCode === 37;

      const isArrowRightEvent = (key, code, keyCode) =>
        key === 'ArrowRight' ||
        key === 'Right' ||
        key === 'UIKeyInputRightArrow' ||
        code === 'ArrowRight' ||
        keyCode === 39;

      const isArrowUpEvent = (key, code, keyCode) =>
        key === 'ArrowUp' ||
        key === 'Up' ||
        key === 'UIKeyInputUpArrow' ||
        code === 'ArrowUp' ||
        keyCode === 38;

      const startLongPressSlot = (slot, layerDelta) => {
        if (slot.pressed) return;
        slot.pressed = true;
        slot.longPressTriggered = false;
        if (slot.timer) clearTimeout(slot.timer);
        slot.timer = setTimeout(() => {
          slot.timer = null;
          slot.longPressTriggered = true;
          cyclePedalLayer(layerDelta);
        }, LONG_PRESS_MS);
      };

      const executeShortcutCommand = ({ key, code, keyCode, repeat, rawEvent }) => {
        // 正規化不斷行空白 (\u00A0)、全形空白 (\u3000)、全形英數與標準注音鍵位（避免 Gboard／注音模式擋下按鍵）
        const ZHUYIN_TO_ASCII = {
          'ㄔ': 't',
          'ㄣ': 'p',
          'ㄏ': 'c'
        };
        let normKey = typeof key === 'string' ? key : '';
        if (normKey === '\u00a0' || normKey === '\u3000') {
          normKey = ' ';
        } else if (normKey.length === 1) {
          const cp = normKey.charCodeAt(0);
          if (cp >= 0xff01 && cp <= 0xff5e) {
            normKey = String.fromCharCode(cp - 0xfee0);
          } else if (ZHUYIN_TO_ASCII[normKey]) {
            normKey = ZHUYIN_TO_ASCII[normKey];
          }
        }

        const keyLower = normKey.toLowerCase();
        const safeCode = typeof code === 'string' ? code : '';
        const safeKeyCode = Number(keyCode) || 0;

        // 放寬 iPadOS / 藍牙 HID 鍵盤事件相容判斷（同步支援 e.code、e.key、UIKeyInput* 與 legacy keyCode）
        const isSpaceKey =
          safeCode === 'Space' ||
          normKey === ' ' ||
          normKey === 'Spacebar' ||
          safeKeyCode === 32 ||
          safeKeyCode === 160;
        const isArrowLeft = isArrowLeftEvent(key, safeCode, safeKeyCode);
        const isArrowRight = isArrowRightEvent(key, safeCode, safeKeyCode);
        const isArrowUp = isArrowUpEvent(key, safeCode, safeKeyCode);

        const preventIfPossible = (stopProp = false) => {
          if (rawEvent && typeof rawEvent.preventDefault === 'function') {
            rawEvent.preventDefault();
          }
          if (stopProp && rawEvent && typeof rawEvent.stopPropagation === 'function') {
            rawEvent.stopPropagation();
          }
        };

        // === 固定 Bank 1 四鍵（依目前分頁與 pedalLayer 1 / 2 / 3 派發） ===
        // Switch A（Space）
        if (isSpaceKey) {
          preventIfPossible(true);
          if (repeat) return true;
          if (dispatchTabModulePedal('A')) return true;
          if (isHanonContext()) {
            if (pedalLayer === 1) hanonActionTogglePlay();
            else if (pedalLayer === 2) hanonActionCycleCourse();
            else showEmptyLayerToast();
          } else if (pedalLayer === 1) {
            actionToggleMetronome();
          } else {
            showEmptyLayerToast();
          }
          return true;
        }

        // Switch B（ArrowLeft 左鍵）
        if (isArrowLeft) {
          preventIfPossible(true);
          if (repeat) return true;
          if (dispatchTabModulePedal('B')) return true;
          if (isHanonContext()) {
            if (pedalLayer === 1) hanonActionStepBar(-1);
            else if (pedalLayer === 2) hanonActionToggleBlankBar();
            else showEmptyLayerToast();
          } else if (pedalLayer === 1) {
            actionStepProgressionOrCircle(-1);
          } else {
            showEmptyLayerToast();
          }
          return true;
        }

        // Switch C（ArrowRight 右鍵）：短按於 keyup 執行；長按滿 600ms 逆向切換 Layer 1 → 3 → 2 → 1
        if (isArrowRight) {
          preventIfPossible(true);
          if (repeat) return true;
          startLongPressSlot(pressSlots.right, -1);
          return true;
        }

        // Switch D（ArrowUp 上鍵）：短按於 keyup 執行；長按滿 600ms 正向切換 Layer 1 → 2 → 3 → 1
        if (isArrowUp) {
          preventIfPossible(true);
          if (repeat) return true;
          startLongPressSlot(pressSlots.up, 1);
          return true;
        }

        // === 外接鍵盤輔助快捷鍵（不與 Bank 1 四鍵衝突） ===
        if (keyLower === 'c' || safeCode === 'KeyC') {
          preventIfPossible();
          if (repeat) return true;
          toggleCircleAutoCycle();
          return true;
        }

        if (
          normKey === '-' ||
          normKey === '_' ||
          safeCode === 'Minus' ||
          safeCode === 'NumpadSubtract' ||
          normKey === '=' ||
          normKey === '+' ||
          safeCode === 'Equal' ||
          safeCode === 'NumpadAdd'
        ) {
          preventIfPossible();
          const isDec =
            normKey === '-' ||
            normKey === '_' ||
            safeCode === 'Minus' ||
            safeCode === 'NumpadSubtract';
          dispatchAction('NUDGE_METRO_BPM', isDec ? -5 : 5);
          if (isHanonContext()) getHanonApi()?.restartIfPlaying?.();
          showToast(`節拍器速度：${getState().metronome.bpm} BPM`);
          return true;
        }

        if (
          normKey === '[' ||
          normKey === '{' ||
          safeCode === 'BracketLeft' ||
          normKey === ']' ||
          normKey === '}' ||
          safeCode === 'BracketRight'
        ) {
          preventIfPossible();
          const delta = normKey === '[' || normKey === '{' || safeCode === 'BracketLeft' ? -1 : 1;
          dispatchAction('NUDGE_METRO_BPM', delta);
          if (isHanonContext()) getHanonApi()?.restartIfPlaying?.();
          showToast(`節拍器速度：${getState().metronome.bpm} BPM`);
          return true;
        }

        return false;
      };

      const handleKeyDown = (e) => {
        // 同時監聽 window 與 document capture 階段時，避免同一事件重複處理兩次
        if (e === lastHandledKeydownEvent) return;
        lastHandledKeydownEvent = e;

        const keyCode = e.keyCode || e.which || 0;
        const code = typeof e.code === 'string' ? e.code : '';

        // 1. Escape 鍵最高優先權：關閉計時器彈窗 → 浮動面板 → 退出清爽放大模式
        if (
          e.key === 'Escape' ||
          e.key === 'Esc' ||
          e.key === 'UIKeyInputEscape' ||
          code === 'Escape' ||
          keyCode === 27
        ) {
          resetLongPressStates();
          if (closeLegacyRootPopoverIfAny()) {
            // 已關閉舊版根音浮層
          } else if (activePopoverName) {
            closePopover();
          } else if (getState().display.focusMode) {
            dispatchAction('TOGGLE_FOCUS_MODE', false);
            showToast('清爽放大模式：關閉');
          }
          return;
        }

        // 2. 防呆保護：系統組合鍵或輸入表單聚焦時，一律暫停練琴快捷鍵
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (isEditableElement(e.target) || isEditableElement(document.activeElement)) return;

        const matched = executeShortcutCommand({
          key: e.key,
          code,
          keyCode,
          repeat: Boolean(e.repeat),
          rawEvent: e
        });

        if (matched) {
          lastKeydownHandledAt = performance.now();
          clearAllPedalSinks();
          return;
        }

        // 3. 按鍵偵測診斷提示：未綁定按鍵立即顯示 key 與 code（若為 Unidentified 則交給 input 事件補接）
        if (!e.repeat && e.key !== 'Unidentified' && e.key !== 'Process') {
          showToast(`收到未綁定按鍵：key=${e.key}, code=${e.code}`);
        }
      };

      const handleKeyUp = (e) => {
        if (e === lastHandledKeyupEvent) return;
        lastHandledKeyupEvent = e;

        const keyCode = e.keyCode || e.which || 0;
        const code = typeof e.code === 'string' ? e.code : '';

        const isRight = isArrowRightEvent(e.key, code, keyCode);
        const isUp = isArrowUpEvent(e.key, code, keyCode);
        if (!isRight && !isUp) return;

        const slot = isRight ? pressSlots.right : pressSlots.up;
        if (!slot.pressed) return;

        e.preventDefault();
        e.stopPropagation();

        const wasLongPress = slot.longPressTriggered;
        clearPressSlot(slot);

        if (!wasLongPress) {
          if (isEditableElement(e.target) || isEditableElement(document.activeElement)) return;
          if (isRight) executeSwitchCShortPress();
          else executeSwitchDShortPress();
        }
      };

      // iPadOS 實體可見接收欄 input 備援：若 WebKit 未觸發標準 keydown 或送出 Unidentified，直接讀取輸入字元
      const handlePedalSinkInput = (e) => {
        const inputEl = e.currentTarget;
        if (!inputEl) return;
        const rawText = typeof e.data === 'string' && e.data.length > 0 ? e.data : inputEl.value;
        inputEl.value = '';
        if (!rawText) return;
        if (performance.now() - lastKeydownHandledAt < 80) return;

        const ch = rawText.slice(-1);
        const matched = executeShortcutCommand({
          key: ch,
          code: '',
          keyCode: ch.charCodeAt(0),
          repeat: false,
          rawEvent: null
        });
        if (!matched) {
          showToast(`收到未綁定輸入：char=${JSON.stringify(ch)}`);
        }
      };

      const handlePedalSinkFocus = (e) => {
        const inputEl = e.currentTarget;
        if (!inputEl) return;
        inputEl.value = '';
        if (!inputEl.dataset.defaultPlaceholder) {
          inputEl.dataset.defaultPlaceholder = inputEl.placeholder;
        }
        inputEl.placeholder =
          inputEl.id === 'pedal-key-sink-settings'
            ? '踏板接收中（請直接踩踏板測試）'
            : '踏板接收中';
        if (isRestoringPedalFocus) {
          isRestoringPedalFocus = false;
          return;
        }
        showToast(`已進入踏板接收狀態（目前 ${LAYER_META[pedalLayer].shortLabel}）`);
      };

      const handlePedalSinkBlur = (e) => {
        const inputEl = e.currentTarget;
        if (!inputEl) return;

        // iPadOS Safari 雙重保險：若剛點擊了譜面音符／按鈕／指板，立即無感歸還焦點
        if (
          keepPedalSinkEl === inputEl &&
          performance.now() < keepPedalFocusUntil &&
          document.visibilityState === 'visible'
        ) {
          setTimeout(() => {
            if (
              keepPedalSinkEl === inputEl &&
              performance.now() < keepPedalFocusUntil &&
              !isEditableElement(document.activeElement)
            ) {
              isRestoringPedalFocus = true;
              try {
                inputEl.focus({ preventScroll: true });
              } catch (_err) {
                inputEl.focus();
              }
            }
          }, 0);
          return;
        }

        inputEl.value = '';
        if (inputEl.dataset.defaultPlaceholder) {
          inputEl.placeholder = inputEl.dataset.defaultPlaceholder;
        }
      };

      const handleVisibilityFocus = () => {
        if (document.visibilityState === 'visible') {
          ensureKeyboardFocus();
        } else {
          resetLongPressStates();
        }
      };

      const handleLayerBadgeClick = () => {
        cyclePedalLayer(1);
      };

      // 全站防失焦保護：當已點擊「🦶 接踏板」時，點擊按鈕／指板／譜面音符等互動元件不搶走踏板接收焦點
      const handlePedalKeepFocusPointerDown = (e) => {
        const active = document.activeElement;
        if (!active || !active.classList || !active.classList.contains('pedal-capture-input')) {
          return;
        }
        const target = e.target;
        if (!(target instanceof Element)) return;
        if (target.closest('input, textarea, select, label, [contenteditable="true"]')) {
          keepPedalSinkEl = null;
          keepPedalFocusUntil = 0;
          return;
        }
        if (
          target.closest(
            'button, a, [role="button"], [role="radio"], [role="tab"], [role="listitem"], ' +
              '.hanon-note-group, .hanon-bar-card, .hanon-fb-svg, .iv-fb-hit, .popover-overlay, .iv-modal-backdrop'
          ) ||
          target.closest('#fretboard-stage svg, #iv-fretboard-svg-host svg')
        ) {
          keepPedalSinkEl = active;
          keepPedalFocusUntil = performance.now() + 650;
          e.preventDefault();
        }
      };

      pedalLayerButtons.forEach((btn) => {
        btn.addEventListener('click', handleLayerBadgeClick);
      });

      pedalSinkInputs.forEach((inputEl) => {
        inputEl.addEventListener('input', handlePedalSinkInput);
        inputEl.addEventListener('focus', handlePedalSinkFocus);
        inputEl.addEventListener('blur', handlePedalSinkBlur);
      });

      // 同時於 window 與 document 的 capture 階段監聽 keydown 與 keyup，避免被 iPadOS 獨立 PWA 預設行為吞掉
      document.addEventListener('pointerdown', handlePedalKeepFocusPointerDown, true);
      document.addEventListener('mousedown', handlePedalKeepFocusPointerDown, true);
      window.addEventListener('keydown', handleKeyDown, true);
      document.addEventListener('keydown', handleKeyDown, true);
      window.addEventListener('keyup', handleKeyUp, true);
      document.addEventListener('keyup', handleKeyUp, true);
      window.addEventListener('blur', resetLongPressStates);
      window.addEventListener('focus', ensureKeyboardFocus);
      window.addEventListener('pageshow', ensureKeyboardFocus);
      document.addEventListener('visibilitychange', handleVisibilityFocus);

      updatePedalLayerUi();

      return {
        ensureFocus: ensureKeyboardFocus,
        getLayer: () => pedalLayer,
        cycleLayer: cyclePedalLayer,
        destroy: () => {
          resetLongPressStates();
          pedalLayerButtons.forEach((btn) => {
            btn.removeEventListener('click', handleLayerBadgeClick);
          });
          pedalSinkInputs.forEach((inputEl) => {
            inputEl.removeEventListener('input', handlePedalSinkInput);
            inputEl.removeEventListener('focus', handlePedalSinkFocus);
            inputEl.removeEventListener('blur', handlePedalSinkBlur);
          });
          document.removeEventListener('pointerdown', handlePedalKeepFocusPointerDown, true);
          document.removeEventListener('mousedown', handlePedalKeepFocusPointerDown, true);
          window.removeEventListener('keydown', handleKeyDown, true);
          document.removeEventListener('keydown', handleKeyDown, true);
          window.removeEventListener('keyup', handleKeyUp, true);
          document.removeEventListener('keyup', handleKeyUp, true);
          window.removeEventListener('blur', resetLongPressStates);
          window.removeEventListener('focus', ensureKeyboardFocus);
          window.removeEventListener('pageshow', ensureKeyboardFocus);
          document.removeEventListener('visibilitychange', handleVisibilityFocus);
        }
      };
    });

    elBtnCircleCcw?.addEventListener('click', () => {
      selectedCellKey = null;
      resetCircleAutoProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('STEP_CIRCLE_OF_FIFTHS', -1);
    });

    elBtnCircleCw?.addEventListener('click', () => {
      selectedCellKey = null;
      resetCircleAutoProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('STEP_CIRCLE_OF_FIFTHS', 1);
    });

    circleDirButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        resetCircleAutoProgress(MetronomeEngine.isPlaying());
        inputModule.dispatchAction('SET_CIRCLE_DIRECTION', btn.dataset.circleDir);
      });
    });

    elBtnCircleCyclesDec?.addEventListener('click', () => {
      resetCircleAutoProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('NUDGE_CIRCLE_CYCLES', -1);
    });

    elBtnCircleCyclesInc?.addEventListener('click', () => {
      resetCircleAutoProgress(MetronomeEngine.isPlaying());
      inputModule.dispatchAction('NUDGE_CIRCLE_CYCLES', 1);
    });

    elBtnCircleAutoToggle?.addEventListener('click', toggleCircleAutoCycle);

    elBtnRailChordAudition?.addEventListener('click', () => {
      inputModule.dispatchAction('TOGGLE_PLAY_CHORD_ON_CHANGE');
      const enabled = StateStore.getState().display.playChordOnChange;
      showToast(enabled ? '已開啟換調試聽（4 拍琶音＋齊奏）' : '已關閉換調試聽');
    });

    elToggleCircleAutoAudition?.addEventListener('change', () => {
      inputModule.dispatchAction(
        'SET_CIRCLE_PLAY_CHORD_ON_AUTO',
        Boolean(elToggleCircleAutoAudition.checked)
      );
      showToast(
        elToggleCircleAutoAudition.checked
          ? '自動換調時將同步彈出新和弦'
          : '自動換調時已設為靜音'
      );
    });

    typeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCellKey = null;
        inputModule.dispatchAction('SET_TRIAD_TYPE', btn.dataset.type);
      });
    });

    displayButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        inputModule.dispatchAction('SET_DISPLAY_MODE', btn.dataset.display);
      });
    });

    fretButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCellKey = null;
        inputModule.dispatchAction('SET_MAX_FRETS', Number(btn.dataset.frets));
      });
    });

    stringSetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCellKey = null;
        inputModule.dispatchAction('SET_STRING_SET', btn.dataset.stringset);
      });
    });

    inversionButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCellKey = null;
        inputModule.dispatchAction('SET_INVERSION', btn.dataset.inversion);
      });
    });

    rangePresetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCellKey = null;
        const preset = btn.dataset.rangePreset;
        const total = StateStore.getState().fretboard.maxFrets;
        if (preset === 'full') {
          inputModule.dispatchAction('SET_FRET_RANGE', { minFret: 0, maxFret: total });
        } else {
          const [minS, maxS] = preset.split('-');
          inputModule.dispatchAction('SET_FRET_RANGE', {
            minFret: Number(minS),
            maxFret: Number(maxS)
          });
        }
      });
    });

    elBtnMinDec.addEventListener('click', () => {
      selectedCellKey = null;
      inputModule.dispatchAction('NUDGE_MIN_FRET', -1);
    });

    elBtnMinInc.addEventListener('click', () => {
      selectedCellKey = null;
      inputModule.dispatchAction('NUDGE_MIN_FRET', 1);
    });

    elBtnMaxDec.addEventListener('click', () => {
      selectedCellKey = null;
      inputModule.dispatchAction('NUDGE_MAX_FRET', -1);
    });

    elBtnMaxInc.addEventListener('click', () => {
      selectedCellKey = null;
      inputModule.dispatchAction('NUDGE_MAX_FRET', 1);
    });

    elNetworkStatus?.addEventListener('click', () => {
      showToast(getDetailedNetworkStatusText());
    });

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        inputModule.dispatchAction('SET_ACTIVE_TAB', btn.dataset.target);
      });
    });

    elSelectAccidental.addEventListener('change', () => {
      inputModule.dispatchAction('SET_ACCIDENTAL_PREF', elSelectAccidental.value);
      showToast('已更新升降記號顯示偏好');
    });

    elBtnExportHeader?.addEventListener('click', exportAppStateJson);
    elBtnExportPanel?.addEventListener('click', exportAppStateJson);

    elInputImport.addEventListener('change', (e) => {
      importAppStateJson(e.target.files?.[0]);
    });

    elBtnReset.addEventListener('click', () => {
      if (!confirm('確定要將和弦、篩選、節拍器與計時器課表重設為預設值嗎？')) {
        return;
      }
      MetronomeEngine.stop();
      selectedCellKey = null;
      StateStore.reset();
      showToast('已重設為預設值');
    });
  }

  window.TriadTrainer = {
    MusicTheory,
    CircleOfFifthsRenderer,
    FretboardRenderer,
    WakeLockManager,
    MetronomeEngine,
    StateStore,
    StoragePersistence,
    inputModule,
    CloudSyncAdapter,
    showToast,
    registerTabModule,
    getTabModule
  };

  /* ==========================================================================
   * 8. 吉他哈農與五線譜視譜模組（HanonModule）
   * ========================================================================== */
  const HanonModule = (() => {
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const NOTE_NAMES_BY_PC = {
      0: 'C', 1: 'C♯', 2: 'D', 3: 'E♭', 4: 'E', 5: 'F',
      6: 'F♯', 7: 'G', 8: 'A♭', 9: 'A', 10: 'B♭', 11: 'B'
    };
    const DIATONIC_PC_TO_STEP = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
    const DIATONIC_LETTER_TO_STEP = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
    const BOOK_LABELS = {
      hanon: '吉他哈農',
      classical: 'Classical'
    };
    const COURSE_META_FALLBACK = {
      ex1: { id: 'ex1', code: 'EX-1', title: 'C 大調音階把位練習', tempoHint: '♩=60~108', barCount: 17 },
      ex2: { id: 'ex2', code: 'EX-2', title: 'C 大調音階的標準哈農', tempoHint: '♩=60~108', barCount: 15 },
      ex3: { id: 'ex3', code: 'EX-3', title: '包含四度音程的變化練習', tempoHint: '♩=60~108', barCount: 15 },
      ex4: { id: 'ex4', code: 'EX-4', title: '從不同把位開始的指型', tempoHint: '♩=60~108', barCount: 15 },
      ex5: { id: 'ex5', code: 'EX-5', title: '十二個調的大調音階哈農', tempoHint: '♩=60~108', barCount: 15 },
      ex6: { id: 'ex6', code: 'EX-6', title: 'A 自然小音階哈農', tempoHint: '♩=60~108', barCount: 15 },
      ex7: { id: 'ex7', code: 'EX-7', title: '包含把位移動的哈農', tempoHint: '♩=60~108', barCount: 15 },
      ex8: { id: 'ex8', code: 'EX-8', title: '十二個調的自然小音階哈農', tempoHint: '♩=60~108', barCount: 15 },
      ex10: { id: 'ex10', code: 'EX-10', title: '調性和弦分解和弦哈農', tempoHint: '♩=60~108', barCount: 16 }
    };
    const DEFAULT_TICKS_PER_BAR = 16;
    const SUBDIVS_PER_BEAT = 4;
    const SCORE_THEMES = {
      'dark-hc': {
        id: 'dark-hc',
        shortLabel: '深黑',
        name: '石墨錄音室高對比',
        barNumber: '#96aabd',
        chord: '#68dfc5',
        staffLine: '#475d71',
        ledgerLine: '#5c748a',
        barLine: '#6e8499',
        clef: '#e6edf4',
        meter: '#e6edf4',
        tabLabel: '#c2cfdb',
        tabLine: '#384b5e',
        beam: '#e6edf4',
        stem: '#c2cfdb',
        picking: '#c2cfdb',
        accidental: '#e6edf4',
        noteNormal: '#ffc452',
        noteTonic: '#ff7977',
        hollowFill: '#0d141e',
        tabBg: '#0d141e',
        tabTextNormal: '#ffc452',
        tabTextTonic: '#ff7977',
        fingering: '#c2cfdb',
        circledFill: '#0d141e',
        circledStroke: '#96aabd',
        circledText: '#e6edf4'
      },
      paper: {
        id: 'paper',
        shortLabel: '白紙',
        name: '白紙黑字',
        barNumber: '#0369a1',
        chord: '#b45309',
        staffLine: '#475569',
        ledgerLine: '#475569',
        barLine: '#0f172a',
        clef: '#0f172a',
        meter: '#1e293b',
        tabLabel: '#334155',
        tabLine: '#64748b',
        beam: '#0f172a',
        stem: '#0f172a',
        picking: '#1e293b',
        accidental: '#0f172a',
        noteNormal: '#020617',
        noteTonic: '#dc2626',
        hollowFill: '#ffffff',
        tabBg: '#ffffff',
        tabTextNormal: '#020617',
        tabTextTonic: '#dc2626',
        fingering: '#1e293b',
        circledFill: '#ffffff',
        circledStroke: '#334155',
        circledText: '#0f172a'
      },
      sepia: {
        id: 'sepia',
        shortLabel: '暖紙',
        name: '暖紙墨色',
        barNumber: '#0f766e',
        chord: '#b45309',
        staffLine: '#57534e',
        ledgerLine: '#57534e',
        barLine: '#1c1917',
        clef: '#1c1917',
        meter: '#292524',
        tabLabel: '#44403c',
        tabLine: '#78716c',
        beam: '#1c1917',
        stem: '#1c1917',
        picking: '#292524',
        accidental: '#1c1917',
        noteNormal: '#1c1917',
        noteTonic: '#be123c',
        hollowFill: '#fdf6e3',
        tabBg: '#fdf6e3',
        tabTextNormal: '#1c1917',
        tabTextTonic: '#be123c',
        fingering: '#292524',
        circledFill: '#fdf6e3',
        circledStroke: '#44403c',
        circledText: '#1c1917'
      }
    };

    const elSubtitle = document.getElementById('hanon-subtitle');
    const bookButtons = Array.from(document.querySelectorAll('.hanon-book-btn'));
    const elBtnCourses = document.getElementById('btn-hanon-courses');
    const elCourseBtnLabel = document.getElementById('hanon-course-btn-label');
    const elCoursesPopTitle = document.getElementById('hanon-courses-pop-title');
    const elCourseList = document.getElementById('hanon-course-list');
    const elCourseToolbar = document.getElementById('hanon-course-toolbar');
    const elCourseSearch = document.getElementById('hanon-course-search');
    const elCourseUnitChips = document.getElementById('hanon-course-unit-chips');
    const elCourseCollapseAll = document.getElementById('hanon-course-collapse-all');
    let courseSearchQuery = '';
    let courseActiveUnit = 'ALL';
    const FAVORITES_STORAGE_KEY = 'gt_hanon_favorites_v1';
    const RECENT_STORAGE_KEY = 'gt_hanon_recent_v1';

    function getFavoriteSet() {
      try {
        const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return new Set(Array.isArray(arr) ? arr : []);
      } catch (_) {
        return new Set();
      }
    }

    function toggleFavoriteCourse(id) {
      const favs = getFavoriteSet();
      if (favs.has(id)) favs.delete(id);
      else favs.add(id);
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(favs)));
      } catch (_) {}
      return favs.has(id);
    }

    function getRecentCourseIds() {
      try {
        const raw = localStorage.getItem(RECENT_STORAGE_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.slice(0, 5) : [];
      } catch (_) {
        return [];
      }
    }

    function recordRecentCourse(id) {
      if (!id) return;
      const next = [id, ...getRecentCourseIds().filter((x) => x !== id)].slice(0, 5);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch (_) {}
    }
    const elBtnLessonNotes = document.getElementById('btn-hanon-lesson-notes');
    const elLessonNotesCard = document.getElementById('hanon-lesson-notes-card');
    const elLessonNotesTitle = document.getElementById('hanon-lesson-notes-title');
    const elLessonNotesList = document.getElementById('hanon-lesson-notes-list');
    const elBtnLessonNotesClose = document.getElementById('btn-hanon-lesson-notes-close');
    const elBtnToggleTab = document.getElementById('btn-hanon-toggle-tab');
    const elBtnToggleFingering = document.getElementById('btn-hanon-toggle-fingering');
    const elBtnToggleFb = document.getElementById('btn-hanon-toggle-fb');
    const elBtnToggleBlankBar = document.getElementById('btn-hanon-toggle-blank-bar');
    const elBtnToggleCountIn = document.getElementById('btn-hanon-toggle-count-in');
    const elBtnToggleNoteSound = document.getElementById('btn-hanon-toggle-note-sound');
    const elBtnScoreTheme = document.getElementById('btn-hanon-score-theme');
    const elBtnLoopToggle = document.getElementById('btn-hanon-loop-toggle');
    const elSelectLoopStart = document.getElementById('select-hanon-loop-start');
    const elSelectLoopEnd = document.getElementById('select-hanon-loop-end');
    const elNoteBubble = document.getElementById('hanon-note-bubble');
    const elBlankBanner = document.getElementById('hanon-blank-banner');
    const elBtnPlay = document.getElementById('btn-hanon-play');
    const elPlayIcon = document.getElementById('hanon-play-icon');
    const elPlayText = document.getElementById('hanon-play-text');
    const elBeatDots = document.getElementById('hanon-beat-dots');
    const elBpmValue = document.getElementById('hanon-bpm-value');
    const elBtnMetroPop = document.getElementById('btn-hanon-metro-pop');
    const elBtnToolbox = document.getElementById('btn-hanon-toolbox');
    const elBtnToTriads = document.getElementById('btn-hanon-to-triads');
    const elBtnToSettings = document.getElementById('btn-hanon-to-settings');
    const elBtnStageToHanon = document.getElementById('btn-stage-to-hanon');
    const elScoreCard = document.getElementById('hanon-score-card');
    const elScoreScroll = document.getElementById('hanon-score-scroll');
    const elScoreStage = document.getElementById('hanon-score-stage');
    const elFbCard = document.getElementById('hanon-fb-card');
    const elFbStage = document.getElementById('hanon-fb-stage');
    const bpmButtons = Array.from(document.querySelectorAll('.hanon-bpm-btn'));
    const bprButtons = Array.from(document.querySelectorAll('.hanon-bpr-btn'));

    // V3.0 A+ 雙態側欄與快控 DOM 參照
    const elHanonWorkspace = document.getElementById('hanon-workspace');
    const elBtnSidebarToggle = document.getElementById('btn-hanon-sidebar-toggle');
    const elSidebarToggleLabel = document.getElementById('hanon-sidebar-toggle-label');
    const elSidebarToggleArrow = document.getElementById('hanon-sidebar-toggle-arrow');
    const elCourseCodeBadge = document.getElementById('hanon-course-code-badge');
    const elCourseTitleText = document.getElementById('hanon-course-title-text');
    const elBtnPlayCollapsed = document.getElementById('btn-hanon-play-collapsed');
    const elPlayIconCollapsed = document.getElementById('hanon-play-icon-collapsed');
    const elPlayTextCollapsed = document.getElementById('hanon-play-text-collapsed');
    const elBtnCollapsedMetro = document.getElementById('btn-hanon-collapsed-metro');
    const elCollapsedBpm = document.getElementById('hanon-collapsed-bpm');
    const elCollapsedSig = document.getElementById('hanon-collapsed-sig');
    const elBtnSidebarMetro = document.getElementById('btn-hanon-sidebar-metro');
    const elSidebarMetroLabel = document.getElementById('hanon-sidebar-metro-label');
    const elLoopToggleText = document.getElementById('hanon-loop-toggle-text');
    const elBtnSidebarTab = document.getElementById('btn-hanon-sidebar-tab');
    const elBtnSidebarFingering = document.getElementById('btn-hanon-sidebar-fingering');
    const elBtnSidebarFb = document.getElementById('btn-hanon-sidebar-fb');
    const elSidebarFbText = document.getElementById('hanon-sidebar-fb-text');
    const elBtnQuickLoop = document.getElementById('btn-hanon-quick-loop');
    const elQuickLoopLabel = document.getElementById('hanon-quick-loop-label');
    const elBtnQuickNotes = document.getElementById('btn-hanon-quick-notes');
    const elBtnQuickTab = document.getElementById('btn-hanon-quick-tab');
    const elQuickTabLabel = document.getElementById('hanon-quick-tab-label');
    const elBtnQuickFb = document.getElementById('btn-hanon-quick-fb');
    const elQuickFbLabel = document.getElementById('hanon-quick-fb-label');
    const elBtnQuickToolbox = document.getElementById('btn-hanon-quick-toolbox');
    const elFbContext = document.getElementById('hanon-fb-context');
    const elFbRangeLabel = document.getElementById('hanon-fb-range-label');

    // 全站共用各頁獨立側欄收合記憶（V3.0）
    const SIDEBAR_STORAGE_KEY = 'gt_sidebar_state_v1';
    const SidebarStateStore = {
      load() {
        try {
          const raw = localStorage.getItem(SIDEBAR_STORAGE_KEY);
          const parsed = raw ? JSON.parse(raw) : {};
          return parsed && typeof parsed === 'object' ? parsed : {};
        } catch (_) {
          return {};
        }
      },
      isCollapsed(pageKey) {
        return Boolean(this.load()[pageKey]);
      },
      setCollapsed(pageKey, collapsed) {
        const next = this.load();
        next[pageKey] = Boolean(collapsed);
        try {
          localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(next));
        } catch (_) {}
      }
    };
    window.TriadTrainer.SidebarStateStore = SidebarStateStore;

    function applyHanonSidebarState(collapsed, { persist = true } = {}) {
      const isCollapsed = Boolean(collapsed);
      if (elHanonWorkspace) {
        elHanonWorkspace.classList.toggle('is-sidebar-collapsed', isCollapsed);
      }
      if (elBtnSidebarToggle) {
        elBtnSidebarToggle.setAttribute('aria-expanded', String(!isCollapsed));
        elBtnSidebarToggle.title = isCollapsed ? '展開右側控制欄' : '收合右側控制欄';
      }
      if (elSidebarToggleLabel) {
        elSidebarToggleLabel.textContent = isCollapsed ? '展開側欄' : '收合側欄';
      }
      if (elSidebarToggleArrow) {
        elSidebarToggleArrow.textContent = isCollapsed ? '‹' : '›';
      }
      if (persist) {
        SidebarStateStore.setCollapsed('hanon', isCollapsed);
      }
      // 收合／展開後觸發重排，確保 SVG 譜面、指板與捲動位置自動重算，且不中斷播放狀態
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event('resize'));
      });
    }

    let activeNoteIndex = -1;
    let activeNoteIndices = new Set();
    let activeOrnamentTimers = new Set();
    let activeOrnamentFbNotes = [];
    let playTimer = null;
    let isHanonPlaying = false;
    let inBlankBar = false;
    let blankTickIndex = -1;
    let blankBarIndex = 0;
    let blankBarsTotal = 1;
    let isCountIn = false;
    let anchorBarIndex = 0;
    let anchorCourseKey = '';
    let resumeNoteIndex = 0;
    let completedBarIndex = -1;
    let currentBarIndex = 0;
    let currentTickInBar = -1;
    let resumeBarIndex = 0;
    let playingExerciseId = null;
    let lastScoreSignature = '';
    let lastFbBaseSignature = '';
    let cachedCourseKey = '';
    let cachedCourseBase = null;
    let lastScrolledBarIndex = -1;
    let lastScrolledRowIndex = -1;
    let noteBubbleTimer = null;
    let lastRenderedLoopCount = 0;
    let lessonNotesOpen = false;
    let lastLessonNotesCourseId = '';
    let lastBeatDotCount = 4;

    function createSvg(tag, attrs = {}) {
      const node = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
      return node;
    }

    // 精確計算高音譜表音位（含 B♯ / C♭ 與 F𝄪 重升 / B𝄫 重降等跨八度同音異名）
    function midiToTrebleStaffStep(midi, noteName) {
      if (typeof noteName === 'string' && noteName.length > 0) {
        const letter = noteName.charAt(0).toUpperCase();
        if (Object.prototype.hasOwnProperty.call(DIATONIC_LETTER_TO_STEP, letter)) {
          const rest = noteName.slice(1);
          let accOffset = 0;
          if (rest.includes('𝄪') || rest.includes('##') || rest.includes('♯♯') || rest.includes('x')) accOffset = 2;
          else if (rest.includes('𝄫') || rest.includes('bb') || rest.includes('♭♭')) accOffset = -2;
          else if (rest.includes('♯') || rest.includes('#')) accOffset = 1;
          else if (rest.includes('♭') || rest.includes('b')) accOffset = -1;
          const naturalWrittenMidi = (midi + 12) - accOffset;
          const octave = Math.floor(naturalWrittenMidi / 12) - 1;
          return (octave - 4) * 7 + DIATONIC_LETTER_TO_STEP[letter];
        }
      }
      const writtenMidi = midi + 12;
      const octave = Math.floor(writtenMidi / 12) - 1;
      const pc = ((writtenMidi % 12) + 12) % 12;
      return (octave - 4) * 7 + (DIATONIC_PC_TO_STEP[pc] ?? 0);
    }

    function normalizeAccidentalSymbol(rawAcc) {
      if (!rawAcc) return '';
      const s = String(rawAcc).trim();
      if (s === '𝄪' || s === '##' || s === '♯♯' || s === 'x') return '𝄪';
      if (s === '𝄫' || s === 'bb' || s === '♭♭') return '𝄫';
      if (s === '#' || s === '♯') return '♯';
      if (s === 'b' || s === '♭') return '♭';
      if (s === '♮') return '♮';
      return s;
    }

    function parsePitchString(pitchStr) {
      if (typeof pitchStr !== 'string' || !pitchStr.trim()) {
        return { noteName: '', accidental: '', pitchLabel: '' };
      }
      const m = pitchStr.trim().match(/^([A-Ga-g])(##|♯♯|𝄪|x|bb|♭♭|𝄫|[#♯b♭])?(-?\d+)?$/u);
      if (!m) {
        return { noteName: pitchStr.trim(), accidental: '', pitchLabel: pitchStr.trim() };
      }
      const letter = m[1].toUpperCase();
      const acc = normalizeAccidentalSymbol(m[2] || '');
      return {
        noteName: `${letter}${acc}`,
        accidental: acc,
        pitchLabel: `${letter}${acc}${m[3] || ''}`
      };
    }

    function pitchStringToMidi(pitchStr) {
      if (typeof pitchStr !== 'string' || !pitchStr.trim()) return null;
      const m = pitchStr.trim().match(/^([A-Ga-g])(##|♯♯|𝄪|x|bb|♭♭|𝄫|[#♯b♭])?(-?\d+)$/u);
      if (!m) return null;
      const semiMap = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
      let semi = semiMap[m[1].toUpperCase()];
      const acc = normalizeAccidentalSymbol(m[2] || '');
      if (acc === '𝄪') semi += 2;
      else if (acc === '𝄫') semi -= 2;
      else if (acc === '♯') semi += 1;
      else if (acc === '♭') semi -= 1;
      return (Number(m[3]) + 1) * 12 + semi;
    }

    // 跨平台 SVG 臨時記號渲染（重升記號 𝄪 與重降記號 𝄫 採向量／雙符號繪製，避免系統字型缺字）
    function appendAccidentalSvg(parent, rawAcc, x, y, color, fontSize = 12, className = 'hanon-acc') {
      const acc = normalizeAccidentalSymbol(rawAcc);
      if (!acc) return;
      if (acc === '𝄪') {
        const scale = fontSize / 12;
        const r = 3.2 * scale;
        const g = createSvg('g', { class: className });
        g.appendChild(createSvg('line', {
          x1: x - r, y1: y - r, x2: x + r, y2: y + r,
          stroke: color, 'stroke-width': 1.25 * scale, 'stroke-linecap': 'round'
        }));
        g.appendChild(createSvg('line', {
          x1: x + r, y1: y - r, x2: x - r, y2: y + r,
          stroke: color, 'stroke-width': 1.25 * scale, 'stroke-linecap': 'round'
        }));
        [[-r, -r], [r, -r], [-r, r], [r, r]].forEach(([dx, dy]) => {
          g.appendChild(createSvg('circle', {
            cx: x + dx, cy: y + dy, r: 1.05 * scale, fill: color
          }));
        });
        parent.appendChild(g);
        return;
      }
      if (acc === '𝄫') {
        const scale = fontSize / 12;
        const offset = 2.6 * scale;
        const subSize = fontSize * 0.94;
        const g = createSvg('g', { class: className });
        [-offset, offset].forEach((dx) => {
          const fl = createSvg('text', {
            x: x + dx, y: y + (subSize * 0.33),
            'text-anchor': 'middle',
            fill: color,
            'font-size': subSize,
            'font-weight': 700
          });
          fl.textContent = '♭';
          g.appendChild(fl);
        });
        parent.appendChild(g);
        return;
      }
      const el = createSvg('text', {
        class: className,
        x, y: y + (fontSize * 0.33),
        'text-anchor': 'middle',
        fill: color,
        'font-size': fontSize,
        'font-weight': 700
      });
      el.textContent = acc;
      parent.appendChild(el);
    }

    function clearOrnamentTimers() {
      activeOrnamentTimers.forEach((tid) => clearTimeout(tid));
      activeOrnamentTimers.clear();
      activeOrnamentFbNotes = [];
    }

    function normalizeOrnamentNote(raw) {
      if (!raw || typeof raw !== 'object') return null;
      const s = Math.max(1, Math.min(6, Number(raw.string ?? raw.s) || 1));
      const f = Math.max(0, Math.min(22, Number(raw.fret ?? raw.f) || 0));
      const strInfo = MusicTheory.STANDARD_STRINGS[s - 1] || MusicTheory.STANDARD_STRINGS[5];
      const midi = strInfo.openMidi + f;
      const pc = ((midi % 12) + 12) % 12;
      const parsed = parsePitchString(raw.pitch);
      const noteName = raw.noteName || parsed.noteName || NOTE_NAMES_BY_PC[pc] || 'C';
      const accidental = raw.accidental != null ? normalizeAccidentalSymbol(raw.accidental) : parsed.accidental;
      const rhRaw = typeof raw.rh === 'string' ? raw.rh.trim().toLowerCase() : '';
      const rh = ['p', 'i', 'm', 'a'].includes(rhRaw) ? rhRaw : '';
      const lh = raw.lh != null ? String(raw.lh).trim() : '';
      return {
        s,
        f,
        midi,
        pc,
        noteName,
        accidental,
        rh,
        lh,
        step: midiToTrebleStaffStep(midi, noteName)
      };
    }

    function normalizeOrnament(rawOrn) {
      if (!rawOrn || typeof rawOrn !== 'object') return null;
      const type = String(rawOrn.type || '').trim().toLowerCase();
      if (type === 'grace') {
        const rawNotes = Array.isArray(rawOrn.notes) ? rawOrn.notes.slice(0, 4) : [];
        const gNotes = rawNotes.map(normalizeOrnamentNote).filter(Boolean);
        if (!gNotes.length) return null;
        return {
          type: 'grace',
          slash: rawOrn.slash !== false,
          style: rawOrn.style === 'pluck' ? 'pluck' : 'slur',
          notes: gNotes
        };
      }
      if (type === 'trill') {
        const aux = normalizeOrnamentNote(rawOrn.aux || rawOrn.upper);
        if (!aux) return null;
        return {
          type: 'trill',
          aux,
          speed: rawOrn.speed === '32nd' ? '32nd' : '16th',
          startOnUpper: Boolean(rawOrn.startOnUpper)
        };
      }
      if (type === 'mordent') {
        const aux = normalizeOrnamentNote(rawOrn.aux);
        if (!aux) return null;
        return {
          type: 'mordent',
          direction: rawOrn.direction === 'lower' ? 'lower' : 'upper',
          aux
        };
      }
      return null;
    }

    function normalizeArpeggio(rawArp) {
      if (!rawArp) return null;
      if (rawArp === true) return { direction: 'up', arrow: false, groupId: '' };
      if (typeof rawArp !== 'object') return null;
      const dirRaw = String(rawArp.direction || 'up').trim().toLowerCase();
      const direction = dirRaw === 'down' ? 'down' : 'up';
      const arrow = rawArp.arrow !== undefined ? Boolean(rawArp.arrow) : (direction === 'down');
      const groupId = rawArp.groupId != null ? String(rawArp.groupId).trim() : '';
      return { direction, arrow, groupId };
    }

    /**
     * 向下相容轉接器：將新版 `events[]`（支援弱起拍、多聲部、連結線、休止符、裝飾音）
     * 或舊版 `bars[]` 統一正規化為內部渲染與播放管線使用的小節陣列。
     */
    function normalizeRawCourse(rawCourse, defaultTicksPerBar) {
      if (!rawCourse) return [];
      if (Array.isArray(rawCourse.bars) && rawCourse.bars.length > 0 && !Array.isArray(rawCourse.events)) {
        return rawCourse.bars.map((bar, idx) => ({
          ...bar,
          barNumber: bar.barNumber !== undefined ? bar.barNumber : idx + 1,
          isPickup: Boolean(bar.isPickup) || Number(bar.barNumber) === 0
        }));
      }
      if (!Array.isArray(rawCourse.events) || rawCourse.events.length === 0) {
        return [];
      }

      const pickupTicks = Math.max(0, Math.round(Number(rawCourse.pickupTicks) || 0));
      const endingTicks = Math.max(0, Math.round(Number(rawCourse.endingTicks) || 0));
      const eventsByBar = new Map();
      let maxBarNum = 1;

      rawCourse.events.forEach((ev) => {
        if (!ev || typeof ev !== 'object') return;
        const barNum = Number.isFinite(Number(ev.bar)) ? Math.max(0, Math.round(Number(ev.bar))) : 1;
        if (barNum > maxBarNum) maxBarNum = barNum;
        if (!eventsByBar.has(barNum)) eventsByBar.set(barNum, []);
        eventsByBar.get(barNum).push(ev);
      });

      const hasBarZero = eventsByBar.has(0) || pickupTicks > 0;
      const startBarNum = hasBarZero ? 0 : 1;
      const normalizedBars = [];

      for (let b = startBarNum; b <= maxBarNum; b++) {
        const rawEvents = (eventsByBar.get(b) || []).slice().sort((a, c) => {
          const tickDiff = (Number(a.tick) || 0) - (Number(c.tick) || 0);
          if (tickDiff !== 0) return tickDiff;
          return (Number(a.string ?? a.s) || 6) - (Number(c.string ?? c.s) || 6);
        });
        const isPickup = b === 0;
        const isEndingBar = !isPickup && b === maxBarNum && endingTicks > 0 && endingTicks < defaultTicksPerBar;
        const barTicks = isPickup
          ? (pickupTicks > 0
            ? pickupTicks
            : Math.max(4, rawEvents.reduce((mx, ev) => Math.max(mx, (Number(ev.tick) || 0) + (Number(ev.duration ?? ev.durationTicks) || 4)), 0)))
          : (isEndingBar ? endingTicks : defaultTicksPerBar);

        let minF = 22;
        let maxF = 0;
        const barNotes = rawEvents.map((ev) => {
          const isRest = Boolean(ev.isRest) || (ev.string == null && ev.s == null && ev.fret == null && ev.f == null);
          const durationTicks = Math.max(1, Math.round(Number(ev.duration ?? ev.durationTicks) || 4));
          const startTickInBar = Math.max(0, Math.round(Number(ev.tick) || 0));
          const rawVoice = Number(ev.voice);
          const voice = rawVoice === 1 || rawVoice === 2 || rawVoice === 3 || rawVoice === 4 ? rawVoice : null;
          const ornament = !isRest ? normalizeOrnament(ev.ornament) : null;
          const arpeggio = !isRest ? normalizeArpeggio(ev.arpeggio) : null;
          if (ornament) {
            if (ornament.type === 'grace') {
              ornament.notes.forEach((gn) => {
                if (gn.f < minF) minF = gn.f;
                if (gn.f > maxF) maxF = gn.f;
              });
            } else if (ornament.aux) {
              if (ornament.aux.f < minF) minF = ornament.aux.f;
              if (ornament.aux.f > maxF) maxF = ornament.aux.f;
            }
          }
          const tuplet = ev.tuplet && Number(ev.tuplet.actual) >= 2
            ? {
                actual: Math.round(Number(ev.tuplet.actual)),
                normal: Math.round(Number(ev.tuplet.normal) || 2),
                groupId: ev.tuplet.groupId ? String(ev.tuplet.groupId) : ''
              }
            : null;
          if (isRest) {
            return {
              isRest: true,
              s: null,
              f: null,
              voice,
              durationTicks,
              playDurationTicks: durationTicks,
              startTickInBar,
              tuplet
            };
          }
          const s = Math.max(1, Math.min(6, Number(ev.string ?? ev.s) || 1));
          const f = Math.max(0, Math.min(24, Number(ev.fret ?? ev.f) || 0));
          if (f < minF) minF = f;
          if (f > maxF) maxF = f;
          const rawPlayDur = Number(ev.playDuration);
          const playDurationTicks = Number.isFinite(rawPlayDur) && rawPlayDur >= 1
            ? Math.min(durationTicks, Math.max(1, Math.round(rawPlayDur)))
            : durationTicks;
          const parsed = parsePitchString(ev.pitch);
          const lhRaw = ev.lh != null ? String(ev.lh).trim() : '';
          const harmonic = ev.harmonic && typeof ev.harmonic === 'object' && ev.harmonic.soundingPitch
            ? {
                type: ev.harmonic.type === 'artificial' ? 'artificial' : 'natural',
                soundingPitch: String(ev.harmonic.soundingPitch).trim(),
                touchFret: Number.isFinite(Number(ev.harmonic.touchFret))
                  ? Math.round(Number(ev.harmonic.touchFret))
                  : (ev.harmonic.type === 'artificial' ? f + 12 : f),
                notation: ev.harmonic.notation === 'harm' || ev.harmonic.type === 'artificial' ? 'harm' : 'diamond'
              }
            : null;
          if (harmonic && Number.isFinite(harmonic.touchFret)) {
            if (harmonic.touchFret < minF) minF = harmonic.touchFret;
            if (harmonic.touchFret > maxF) maxF = Math.min(22, harmonic.touchFret);
          }
          return {
            isRest: false,
            s,
            f,
            voice,
            fg: ev.fg != null ? String(ev.fg) : lhRaw,
            lh: lhRaw,
            rh: ev.rh || '',
            durationTicks,
            playDurationTicks,
            startTickInBar,
            tuplet,
            ornament,
            arpeggio,
            harmonic,
            writtenPitch: ev.pitch || '',
            noteName: ev.noteName || parsed.noteName || '',
            accidental: ev.accidental != null ? normalizeAccidentalSymbol(ev.accidental) : parsed.accidental,
            tieToNext: Boolean(ev.tieToNext),
            chord: ev.chord || '',
            circledString: ev.circledString
          };
        });

        const safeMinFret = minF <= maxF ? Math.max(0, minF > 0 ? minF - 1 : 0) : 0;
        const safeMaxFret = minF <= maxF ? Math.max(safeMinFret + 3, maxF + 1) : 4;

        normalizedBars.push({
          barNumber: b,
          isPickup,
          tonicPc: Number.isInteger(rawCourse.tonicPc) ? rawCourse.tonicPc : 0,
          ticksPerBar: barTicks,
          minFret: safeMinFret,
          maxFret: Math.min(22, safeMaxFret),
          notes: barNotes
        });
      }
      return normalizedBars;
    }

    function getCoursesMap(bookId = 'hanon') {
      return getBookCoursesMap(bookId);
    }

    function getActiveData(state, overrideBarIdx = null) {
      const h = state.hanon || { book: 'hanon', exercise: 'ex1', showTab: true, showFretboard: true };
      const book = VALID_COURSE_BOOKS.includes(h.book)
        ? h.book
        : (findBookByExerciseId(h.exercise) || 'hanon');
      const coursesMap = getCoursesMap(book);
      const bookOrder = getBookCourseOrder(book);
      const exId =
        typeof h.exercise === 'string' && Object.prototype.hasOwnProperty.call(coursesMap, h.exercise)
          ? h.exercise
          : (bookOrder[0] || (book === 'classical' ? '' : 'ex1'));
      const rawCourse = coursesMap?.[exId] || null;
      const cacheKey = `${book}|${exId}`;

      const attachActiveBar = (base) => {
        if (!base.bars.length) {
          return { ...base, minFret: 0, maxFret: 15, activeBarIndex: 0, activeBar: null };
        }
        let rawBarIdx = 0;
        if (Number.isInteger(overrideBarIdx)) {
          rawBarIdx = overrideBarIdx;
        } else if (isHanonPlaying) {
          rawBarIdx = inBlankBar ? resumeBarIndex : currentBarIndex;
        } else if (activeNoteIndex >= 0 && base.notes[activeNoteIndex]) {
          rawBarIdx = base.notes[activeNoteIndex].barIndex;
        }
        const activeBarIndex = Math.min(base.bars.length - 1, Math.max(0, rawBarIdx));
        const activeBar = base.bars[activeBarIndex] || base.bars[0];
        return {
          ...base,
          minFret: activeBar ? activeBar.minFret : 0,
          maxFret: activeBar ? activeBar.maxFret : 15,
          activeBarIndex,
          activeBar
        };
      };

      if (rawCourse && cachedCourseBase && cachedCourseKey === cacheKey) {
        return attachActiveBar(cachedCourseBase);
      }

      const fallbackMeta = COURSE_META_FALLBACK[exId] || { id: exId, code: exId.toUpperCase(), title: '', tempoHint: '' };

      const timeSignature =
        rawCourse?.timeSignature && TIME_SIGNATURE_BEATS[rawCourse.timeSignature]
          ? rawCourse.timeSignature
          : '4/4';
      const timeSigMeta = TIME_SIGNATURE_META[timeSignature] || TIME_SIGNATURE_META['4/4'];
      const ticksPerQuarter = Number(rawCourse?.ticksPerQuarter) === 12 ? 12 : SUBDIVS_PER_BEAT;
      const ticksPerBeat = getTimeSigTicksPerBeat(timeSignature, ticksPerQuarter);
      const isCompoundMeter = Boolean(timeSigMeta.isCompound);
      const defaultTicksBySig = getTimeSigTicksPerBar(timeSignature, ticksPerQuarter);
      const ticksPerBar =
        Number.isFinite(Number(rawCourse?.ticksPerBar)) && Number(rawCourse.ticksPerBar) > 0
          ? Math.round(Number(rawCourse.ticksPerBar))
          : defaultTicksBySig;
      const beatsPerBar = Math.max(1, Math.round(ticksPerBar / ticksPerBeat));
      const lessonNotes = Array.isArray(rawCourse?.lessonNotes)
        ? rawCourse.lessonNotes.filter((line) => typeof line === 'string' && line.trim().length > 0)
        : [];
      const rawBars = normalizeRawCourse(rawCourse, ticksPerBar);

      if (!rawCourse || rawBars.length === 0) {
        return {
          book,
          id: exId,
          code: fallbackMeta.code,
          title: fallbackMeta.title,
          label: `${fallbackMeta.code} · ${fallbackMeta.title}`,
          description: '',
          tempoHint: fallbackMeta.tempoHint || '',
          timeSignature,
          ticksPerBar,
          beatsPerBar,
          lessonNotes,
          minFret: 0,
          maxFret: 15,
          activeBarIndex: 0,
          activeBar: null,
          bars: [],
          rows: [],
          notes: []
        };
      }

      const bars = [];
      const notes = [];
      let globalIdx = 0;

      rawBars.forEach((rawBar, barIdx) => {
        const startNoteIndex = globalIdx;
        const tonicPc = Number.isInteger(rawBar.tonicPc)
          ? ((rawBar.tonicPc % 12) + 12) % 12
          : 0;
        const barTicks =
          Number.isFinite(Number(rawBar.ticksPerBar)) && Number(rawBar.ticksPerBar) > 0
            ? Math.round(Number(rawBar.ticksPerBar))
            : ticksPerBar;
        const barBeats = Math.max(1, Math.ceil(barTicks / ticksPerBeat));
        let tickCursor = 0;

        const barNotes = (Array.isArray(rawBar.notes) ? rawBar.notes : []).map((rawNt) => {
          const durationTicks = Math.max(1, Number(rawNt.durationTicks) || 1);
          const rawPlayDur = Number(rawNt.playDurationTicks ?? rawNt.playDuration);
          const playDurationTicks = Number.isFinite(rawPlayDur) && rawPlayDur >= 1
            ? Math.min(durationTicks, Math.max(1, Math.round(rawPlayDur)))
            : durationTicks;
          const durationBeats = durationTicks / ticksPerQuarter;
          const hasExplicitTick = Number.isFinite(Number(rawNt.startTickInBar));
          const startTickInBar = hasExplicitTick ? Math.max(0, Math.round(Number(rawNt.startTickInBar))) : tickCursor;
          const endTickInBar = startTickInBar + durationTicks;
          const endPlayTickInBar = startTickInBar + playDurationTicks;
          const rawVoice = Number(rawNt.voice);
          const voice = rawVoice === 1 || rawVoice === 2 || rawVoice === 3 || rawVoice === 4 ? rawVoice : null;
          const ornament = !rawNt.isRest && rawNt.ornament ? (rawNt.ornament.type ? rawNt.ornament : normalizeOrnament(rawNt.ornament)) : null;
          const arpeggio = !rawNt.isRest && rawNt.arpeggio ? normalizeArpeggio(rawNt.arpeggio) : null;
          if (!hasExplicitTick) {
            tickCursor = endTickInBar;
          } else if (endTickInBar > tickCursor) {
            tickCursor = endTickInBar;
          }

          const isRest = Boolean(rawNt.isRest) || (rawNt.s === null && rawNt.f === null);
          if (isRest) {
            const restItem = {
              isRest: true,
              s: null,
              f: null,
              voice,
              fg: '',
              rh: '',
              pk: '',
              midi: null,
              pc: null,
              noteName: '休止符',
              accidental: '',
              chord: rawNt.chord || '',
              circledString: null,
              tuplet: rawNt.tuplet || null,
              tieToNext: false,
              isTiedContinuation: false,
              voiceRole: voice === 1 ? 'upper' : (voice === 2 ? 'middle' : (voice === 3 ? 'lower' : (voice === 4 ? 'lower' : 'single'))),
              fgStackIndex: 0,
              noteheadDx: 0,
              durationTicks,
              playDurationTicks: durationTicks,
              durationBeats,
              startTickInBar,
              endTickInBar,
              endPlayTickInBar: endTickInBar,
              barIndex: barIdx,
              globalIdx,
              step: 6
            };
            notes.push(restItem);
            globalIdx += 1;
            return restItem;
          }

          const s = Math.max(1, Math.min(6, Number(rawNt.s) || 6));
          const f = Math.max(0, Math.min(22, Number(rawNt.f) || 0));
          const strInfo = MusicTheory.STANDARD_STRINGS[s - 1] || MusicTheory.STANDARD_STRINGS[5];
          const baseMidi = strInfo.openMidi + f;
          const harmonic = rawNt.harmonic && rawNt.harmonic.soundingPitch ? rawNt.harmonic : null;
          const soundingMidi = harmonic ? (pitchStringToMidi(harmonic.soundingPitch) ?? baseMidi) : baseMidi;
          const writtenMidi = harmonic && rawNt.writtenPitch ? (pitchStringToMidi(rawNt.writtenPitch) ?? baseMidi) : baseMidi;
          const midi = soundingMidi;
          const pc = ((midi % 12) + 12) % 12;

          const noteName = rawNt.noteName || NOTE_NAMES_BY_PC[pc] || 'C';
          const accidental = rawNt.accidental || '';
          const rhRaw = typeof rawNt.rh === 'string' ? rawNt.rh.trim().toLowerCase() : '';
          const rh = ['p', 'i', 'm', 'a'].includes(rhRaw) ? rhRaw : '';
          const pk = rh ? '' : (startTickInBar % 2 === 0 ? '⊓' : '∨');
          const initialVoiceRole = voice === 1 ? 'upper' : (voice === 2 ? 'middle' : (voice === 3 ? 'lower' : (voice === 4 ? 'lower' : 'single')));
          const enriched = {
            isRest: false,
            s,
            f,
            voice,
            fg: rawNt.fg !== undefined && rawNt.fg !== null ? String(rawNt.fg) : '空',
            lh: rawNt.lh !== undefined && rawNt.lh !== null ? String(rawNt.lh) : '',
            rh,
            pk,
            midi,
            pc,
            noteName,
            accidental,
            chord: rawNt.chord || '',
            circledString: rawNt.circledString !== undefined ? rawNt.circledString : null,
            tuplet: rawNt.tuplet || null,
            ornament,
            arpeggio,
            harmonic,
            isHarmonic: Boolean(harmonic),
            tieToNext: Boolean(rawNt.tieToNext),
            isTiedContinuation: false,
            tiedFromPrevBar: false,
            tiedToGlobalIdx: -1,
            voiceRole: initialVoiceRole,
            hasUpperAtSameTick: false,
            fgStackIndex: 0,
            noteheadDx: 0,
            durationTicks,
            playDurationTicks,
            durationBeats,
            startTickInBar,
            endTickInBar,
            endPlayTickInBar,
            barIndex: barIdx,
            globalIdx,
            step: midiToTrebleStaffStep(writtenMidi, noteName)
          };
          notes.push(enriched);
          globalIdx += 1;
          return enriched;
        });

        // 多聲部（1～4 聲部）／和弦同 tick 音符角色標記（若有明確 voice 則嚴格依 voice 決定角色、支援聲部交錯不互換；無 voice 則向下相容自動判斷）
        const hasExplicitVoices = barNotes.some((nt) => nt.voice !== null);
        const hasFourthVoice = barNotes.some((nt) => nt.voice === 4);
        if (hasFourthVoice) {
          barNotes.forEach((nt) => {
            if (nt.voice === 3) nt.voiceRole = 'middle-low';
            else if (nt.voice === 4) nt.voiceRole = 'lower';
          });
        }
        const notesByTick = new Map();
        barNotes.forEach((nt) => {
          if (nt.isRest) return;
          if (!notesByTick.has(nt.startTickInBar)) notesByTick.set(nt.startTickInBar, []);
          notesByTick.get(nt.startTickInBar).push(nt);
        });
        notesByTick.forEach((group) => {
          if (group.length < 2) return;
          const hasVoice1 = group.some((n) => n.voice === 1);
          group.sort((a, b) => {
            if (hasExplicitVoices && a.voice !== b.voice) {
              return (a.voice ?? 9) - (b.voice ?? 9);
            }
            return b.midi - a.midi;
          });
          group.forEach((nt, idx) => {
            if (nt.voice === null) {
              nt.voiceRole = idx === 0 ? 'upper' : 'lower';
            }
            nt.hasUpperAtSameTick = hasVoice1 && nt.voice !== 1;
            nt.fgStackIndex = idx;
            if (idx > 0 && Math.abs(group[idx - 1].step - nt.step) <= 1) {
              nt.noteheadDx = 9.5;
            }
          });
        });

        bars.push({
          barNumber: rawBar.barNumber !== undefined ? rawBar.barNumber : barIdx + 1,
          isPickup: Boolean(rawBar.isPickup) || Number(rawBar.barNumber) === 0,
          hasExplicitVoices,
          hasFourthVoice,
          chord: rawBar.chord || '',
          chords: Array.isArray(rawBar.chords) ? rawBar.chords : [],
          tonicPc,
          ticksPerBar: barTicks,
          beatsPerBar: barBeats,
          minFret: Number.isFinite(Number(rawBar.minFret)) ? Number(rawBar.minFret) : 0,
          maxFret: Number.isFinite(Number(rawBar.maxFret)) ? Number(rawBar.maxFret) : 15,
          startNoteIndex,
          notes: barNotes
        });
      });

      // 連結線（Tie）跨音／跨小節配對（若指定 voice 則優先同聲部配對，支援三聲部獨立連結線）
      for (let i = 0; i < notes.length; i++) {
        const src = notes[i];
        if (!src || src.isRest || !src.tieToNext) continue;
        let matchedDst = null;
        if (src.voice !== null) {
          for (let j = i + 1; j < notes.length; j++) {
            const dst = notes[j];
            if (!dst || dst.isRest) continue;
            if (dst.voice === src.voice && dst.midi === src.midi) {
              matchedDst = dst;
              break;
            }
          }
        }
        if (!matchedDst) {
          for (let j = i + 1; j < notes.length; j++) {
            const dst = notes[j];
            if (!dst || dst.isRest) continue;
            if (dst.midi === src.midi && (src.voice === null || dst.voice === null || dst.voice === src.voice)) {
              matchedDst = dst;
              break;
            }
          }
        }
        if (matchedDst) {
          src.tiedToGlobalIdx = matchedDst.globalIdx;
          matchedDst.isTiedContinuation = true;
          if (matchedDst.barIndex !== src.barIndex) {
            matchedDst.tiedFromPrevBar = true;
          }
        }
      }

      // 古典指彈課程（含 p/i/m/a 或 Classical 教材）及連結線延音目標音不自動補上撥片下撥記號 ⊓/∨
      const isFingerstyleCourse = book === 'classical' || notes.some((n) => !n.isRest && Boolean(n.rh));
      notes.forEach((nt) => {
        if (nt.isRest) return;
        if (nt.isTiedContinuation || isFingerstyleCourse) {
          nt.pk = '';
        }
      });

      const code = rawCourse.code || fallbackMeta.code;
      const title = rawCourse.title || fallbackMeta.title;

      cachedCourseKey = cacheKey;
      cachedCourseBase = {
        book,
        id: rawCourse.id || exId,
        code,
        title,
        label: `${code} · ${title}`,
        description: rawCourse.description || '',
        tempoHint: rawCourse.tempoHint || '',
        timeSignature,
        ticksPerQuarter,
        ticksPerBeat,
        isCompoundMeter,
        ticksPerBar,
        beatsPerBar,
        lessonNotes,
        bars,
        rows: bars,
        notes
      };
      return attachActiveBar(cachedCourseBase);
    }

    function ensureBeatDotsCount(beatsPerBar) {
      if (!elBeatDots) return;
      const count = Math.max(1, Math.min(6, Number(beatsPerBar) || 4));
      if (lastBeatDotCount === count && elBeatDots.querySelectorAll('.hanon-beat-dot').length === count) {
        return;
      }
      lastBeatDotCount = count;
      elBeatDots.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('span');
        dot.className = 'hanon-beat-dot';
        dot.dataset.beat = String(i);
        dot.textContent = String(i + 1);
        elBeatDots.appendChild(dot);
      }
    }

    function updateBeatDots(beatIdx, isBlank = false, beatsPerBar = lastBeatDotCount) {
      if (!elBeatDots) return;
      ensureBeatDotsCount(beatsPerBar);
      elBeatDots.querySelectorAll('.hanon-beat-dot').forEach((dot, idx) => {
        const isHit = beatIdx >= 0 && idx === beatIdx;
        dot.classList.toggle('is-beat-now', isHit && !isBlank);
        dot.classList.toggle('is-blank-beat', isHit && isBlank);
      });
    }

    function scrollToBar(barIdx, force = false) {
      if (!elScoreScroll || !elScoreStage) return;
      const region = elScoreStage.querySelector(`.hanon-bar-region[data-bar-index="${barIdx}"]`);
      const card = region ? region.closest('.hanon-row-card') : elScoreStage.querySelector(`.hanon-bar-card[data-bar-index="${barIdx}"]`);
      if (!card) return;
      const rowIdx = Number(card.dataset.rowIndex);
      if (!force && Number.isFinite(rowIdx) && rowIdx === lastScrolledRowIndex) return;
      if (!force && !Number.isFinite(rowIdx) && barIdx === lastScrolledBarIndex) return;
      lastScrolledBarIndex = barIdx;
      if (Number.isFinite(rowIdx)) lastScrolledRowIndex = rowIdx;
      const scrollRect = elScoreScroll.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const relativeTop = cardRect.top - scrollRect.top + elScoreScroll.scrollTop;
      const desiredOffset = Math.max(8, Math.round(elScoreScroll.clientHeight * 0.14));
      const targetTop = Math.max(0, relativeTop - desiredOffset);
      elScoreScroll.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    }

    function showNoteBubble(nt, targetEl) {
      if (!elNoteBubble || !nt) return;
      if (noteBubbleTimer) {
        clearTimeout(noteBubbleTimer);
        noteBubbleTimer = null;
      }
      if (nt.isRest) {
        elNoteBubble.textContent = '休止符（靜音停頓）';
      } else {
        const rhLabel = nt.rh ? ` · 右手 ${nt.rh}` : '';
        elNoteBubble.textContent = `音名：${nt.noteName} · ${nt.s}弦${nt.f}格${rhLabel}`;
      }
      const rect = targetEl?.getBoundingClientRect?.();
      if (rect && rect.width > 0) {
        const cx = Math.max(96, Math.min(window.innerWidth - 96, rect.left + rect.width / 2));
        const topY = Math.max(54, rect.top - 8);
        elNoteBubble.style.left = `${Math.round(cx)}px`;
        elNoteBubble.style.top = `${Math.round(topY)}px`;
      } else {
        elNoteBubble.style.left = '50%';
        elNoteBubble.style.top = '120px';
      }
      elNoteBubble.hidden = false;
      noteBubbleTimer = setTimeout(() => {
        elNoteBubble.hidden = true;
      }, 1700);
    }

    function getLoopBounds(h, totalBars) {
      const safeTotal = Math.max(1, totalBars || 1);
      const enabled = Boolean(h?.loopEnabled);
      if (!enabled) {
        return { enabled: false, startIdx: 0, endIdx: safeTotal - 1 };
      }
      let startBar = Math.max(1, Math.min(safeTotal, Number(h.loopStartBar) || 1));
      let endBar = Math.max(1, Math.min(safeTotal, Number(h.loopEndBar) || safeTotal));
      if (startBar > endBar) endBar = startBar;
      return { enabled: true, startIdx: startBar - 1, endIdx: endBar - 1 };
    }

    function renderLoopControls(h, totalBars) {
      const safeTotal = Math.max(1, totalBars || 1);
      const loopEnabled = Boolean(h?.loopEnabled);
      let startBar = Math.max(1, Math.min(safeTotal, Number(h?.loopStartBar) || 1));
      let endBar = Math.max(1, Math.min(safeTotal, Number(h?.loopEndBar) || safeTotal));
      if (startBar > endBar) endBar = startBar;

      if (elBtnLoopToggle) {
        elBtnLoopToggle.classList.toggle('is-active', loopEnabled);
        elBtnLoopToggle.setAttribute('aria-pressed', String(loopEnabled));
      }
      if (elLoopToggleText) {
        elLoopToggleText.textContent = loopEnabled ? '↻ 循環開啟' : '↻ 循環關閉';
      }
      if (elBtnQuickLoop) {
        elBtnQuickLoop.classList.toggle('is-active', loopEnabled);
        elBtnQuickLoop.setAttribute('aria-pressed', String(loopEnabled));
      }
      if (elQuickLoopLabel) {
        elQuickLoopLabel.textContent = loopEnabled
          ? `↻ 循環 ${startBar}–${endBar} 小節`
          : '↻ 循環 關';
      }

      if (elSelectLoopStart && elSelectLoopEnd) {
        if (lastRenderedLoopCount !== safeTotal) {
          lastRenderedLoopCount = safeTotal;
          const buildOpts = (sel) => {
            sel.innerHTML = '';
            for (let i = 1; i <= safeTotal; i++) {
              const opt = document.createElement('option');
              opt.value = String(i);
              opt.textContent = `${i} 節`;
              sel.appendChild(opt);
            }
          };
          buildOpts(elSelectLoopStart);
          buildOpts(elSelectLoopEnd);
        }
        elSelectLoopStart.value = String(startBar);
        elSelectLoopEnd.value = String(endBar);
      }
    }

    function computeEffectiveBarsPerRow(data, bprSetting) {
      const s = String(bprSetting || 'auto');
      if (s === '1') return 1;
      if (s === '2') return 2;
      if (s === '4') return 4;
      const bars = data.bars || [];
      const fullBars = bars.filter((b) => !b.isPickup);
      const hasDenseBar = bars.some((b) => {
        const notes = b.notes || [];
        if (notes.some((n) => !n.isRest && n.durationBeats <= 0.5 + 1e-6)) return true;
        if (notes.length >= 10) return true;
        const polyTicks = new Set();
        notes.forEach((n) => {
          if (!n.isRest && n.voiceRole === 'lower') polyTicks.add(n.startTickInBar);
        });
        return polyTicks.size >= 3;
      });
      if (fullBars.length > 0 && fullBars.length <= 4) {
        if (hasDenseBar && fullBars.length > 2) return 2;
        return Math.max(2, fullBars.length);
      }
      return hasDenseBar ? 2 : 4;
    }

    function buildScoreRows(bars, barsPerRow) {
      const indexed = bars.map((bar, barIdx) => ({ bar, barIdx }));
      if (barsPerRow <= 1) {
        return indexed.map((item) => [item]);
      }
      const rows = [];
      let cursor = 0;
      if (indexed[0]?.bar?.isPickup) {
        const pickupItem = indexed[0];
        const remaining = indexed.slice(1);
        let firstCount = Math.min(barsPerRow, remaining.length);
        // 防擠規則：第一行含八分／十六分音符且為 4 小節／行時，放寬為 弱 + 2
        if (barsPerRow >= 4 && firstCount > 2) {
          const candidateSlice = [pickupItem, ...remaining.slice(0, firstCount)];
          const hasShort = candidateSlice.some((it) =>
            (it.bar.notes || []).some((n) => !n.isRest && n.durationBeats <= 0.5 + 1e-6)
          );
          if (hasShort) firstCount = 2;
        }
        rows.push([pickupItem, ...remaining.slice(0, firstCount)]);
        cursor = 1 + firstCount;
      }
      while (cursor < indexed.length) {
        rows.push(indexed.slice(cursor, cursor + barsPerRow));
        cursor += barsPerRow;
      }
      return rows;
    }

    function syncScoreHighlights() {
      if (!elScoreStage) return;
      const st = StateStore.getState();
      const barRegions = elScoreStage.querySelectorAll('.hanon-bar-region[data-bar-index]');
      const totalBars = barRegions.length || elScoreStage.querySelectorAll('.hanon-bar-card').length || 17;
      const loop = getLoopBounds(st.hanon, totalBars);

      elScoreStage.querySelectorAll('.hanon-note-group.is-now').forEach((el) => {
        el.classList.remove('is-now');
      });
      const highlightSet = new Set(activeNoteIndices);
      if (activeNoteIndex >= 0) highlightSet.add(activeNoteIndex);
      highlightSet.forEach((gIdx) => {
        const activeGroup = elScoreStage.querySelector(`.hanon-note-group[data-global-idx="${gIdx}"]`);
        if (activeGroup) activeGroup.classList.add('is-now');
      });

      barRegions.forEach((region) => {
        const idx = Number(region.dataset.barIndex);
        region.classList.toggle('is-current-bar', isHanonPlaying && !inBlankBar && idx === currentBarIndex);
        region.classList.toggle('is-next-bar', isHanonPlaying && inBlankBar && idx === resumeBarIndex);
        region.classList.toggle('is-anchor-bar', !isHanonPlaying && idx === anchorBarIndex && anchorBarIndex > 0);
        const inLoop = loop.enabled && idx >= loop.startIdx && idx <= loop.endIdx;
        region.classList.toggle('is-loop-active', inLoop);
        region.classList.toggle('is-loop-dimmed', loop.enabled && !inLoop);
      });
      elScoreStage.querySelectorAll('.hanon-bar-label[data-bar-index]').forEach((lbl) => {
        const idx = Number(lbl.dataset.barIndex);
        const baseLabel = lbl.dataset.baseLabel || lbl.textContent || '';
        const showAnchor = !isHanonPlaying && anchorBarIndex > 0 && idx === anchorBarIndex;
        lbl.textContent = showAnchor ? `${baseLabel} · ▶ 起點` : baseLabel;
      });
    }

    function renderScore(state, data) {
      if (!elScoreStage) return;
      if (!data.bars || !data.bars.length) {
        lastScoreSignature = '';
        elScoreStage.innerHTML = '<p class="hanon-note-readout">課程資料載入中…</p>';
        return;
      }
      const showTab = Boolean(state.hanon?.showTab);
      const showFingering = state.hanon?.showFingering !== false;
      const scoreThemeId = SCORE_THEMES[state.hanon?.scoreTheme] ? state.hanon.scoreTheme : 'dark-hc';
      const theme = SCORE_THEMES[scoreThemeId];
      const bprSetting = state.hanon?.barsPerRow || 'auto';
      const effectiveBpr = computeEffectiveBarsPerRow(data, bprSetting);
      const signature = `${data.book}|${data.id}|${data.timeSignature}|${data.ticksPerBar}|${showTab ? 1 : 0}|${showFingering ? 1 : 0}|${data.bars.length}|${scoreThemeId}|${effectiveBpr}`;

      if (signature === lastScoreSignature && elScoreStage.querySelector('.hanon-score-grid')) {
        syncScoreHighlights();
        return;
      }
      lastScoreSignature = signature;
      lastScrolledBarIndex = -1;
      lastScrolledRowIndex = -1;
      lastScrolledRowIndex = -1;

      const w = 960;
      const rowLeftX = 64;
      const rightX = w - 16;
      const stepH = 4.6;
      const tabGap = 12;

      const grid = document.createElement('div');
      grid.className = 'hanon-score-grid';
      grid.setAttribute('aria-label', `${data.label} 五線譜與六線譜`);

      const rows = buildScoreRows(data.bars, effectiveBpr);

      rows.forEach((rowItems, rowIdx) => {
        const allRowNotes = rowItems.flatMap((it) => it.bar.notes);
        const pitchedNotes = allRowNotes.filter((n) => !n.isRest);
        const minStep = pitchedNotes.length ? Math.min(2, ...pitchedNotes.map((n) => n.step)) : 2;
        const maxStep = pitchedNotes.length ? Math.max(10, ...pitchedNotes.map((n) => n.step)) : 10;
        const aboveStaffSteps = Math.max(0, maxStep - 10);
        const belowStaffSteps = Math.max(0, 2 - minStep);

        const rowChordMarkersByBar = new Map();
        let hasRowChords = false;
        rowItems.forEach(({ bar, barIdx }) => {
          const markers = [];
          const seenTicks = new Set();
          if (Array.isArray(bar.chords) && bar.chords.length > 0) {
            bar.chords.forEach((ch) => {
              if (!ch || !ch.label) return;
              const t = Number(ch.tick) || 0;
              seenTicks.add(t);
              markers.push({ tick: t, label: ch.label });
            });
          } else if (bar.chord) {
            seenTicks.add(0);
            markers.push({ tick: 0, label: bar.chord });
          }
          bar.notes.forEach((nt) => {
            if (nt.chord && !seenTicks.has(nt.startTickInBar)) {
              seenTicks.add(nt.startTickInBar);
              markers.push({ tick: nt.startTickInBar, label: nt.chord });
            }
          });
          if (markers.length > 0) hasRowChords = true;
          rowChordMarkersByBar.set(barIdx, markers);
        });

        const hasCircledString = allRowNotes.some(
          (n) => n.circledString !== null && n.circledString !== undefined
        );

        const curY = 4;
        const topMargin = (hasRowChords ? 64 : 46) + aboveStaffSteps * stepH;
        const staffTop = curY + topMargin;
        const getStaffY = (step) => staffTop + (10 - step) * stepH;
        const staffBottomY = getStaffY(2);
        const lowestStaffVisualY = staffBottomY + belowStaffSteps * stepH + 24;

        const maxFgStack = showFingering
          ? Math.max(0, ...allRowNotes.map((n) => n.fgStackIndex || 0))
          : 0;
        const fgExtraH = maxFgStack * 13;
        const tabTop = lowestStaffVisualY + 8;
        const tabBottom = tabTop + 5 * tabGap;
        const fgY = showTab ? tabBottom + 18 : lowestStaffVisualY + 14;
        const circledY = showFingering
          ? fgY + 18 + fgExtraH
          : showTab
            ? tabBottom + 18
            : lowestStaffVisualY + 16;

        const baseBottom = showTab
          ? (showFingering ? fgY + 12 + fgExtraH : tabBottom + 10)
          : (showFingering ? fgY + 12 + fgExtraH : lowestStaffVisualY + 6);
        const rowVisualBottom = hasCircledString ? circledY + 12 : baseBottom;

        // 依各小節實際 ticks 比例分配本行 X 軸寬度（弱起拍自動依 pickupTicks/barTicks 縮窄）
        const totalRowTicks = rowItems.reduce(
          (acc, it) => acc + (it.bar.ticksPerBar || data.ticksPerBar || DEFAULT_TICKS_PER_BAR),
          0
        );
        const usableW = rightX - rowLeftX;
        const barGeoms = [];
        let xCursor = rowLeftX;
        rowItems.forEach(({ bar, barIdx }, localIdx) => {
          const barTicks = bar.ticksPerBar || data.ticksPerBar || DEFAULT_TICKS_PER_BAR;
          const barW = (barTicks / Math.max(1, totalRowTicks)) * usableW;
          const barLeftX = xCursor;
          const barRightX = localIdx === rowItems.length - 1 ? rightX : barLeftX + barW;
          const tickW = (barRightX - barLeftX) / barTicks;
          barGeoms.push({ bar, barIdx, localIdx, barTicks, barLeftX, barRightX, barW: barRightX - barLeftX, tickW });
          xCursor = barRightX;
        });

        // 預先建立本行所有音符的 X 座標查詢表，供同排跨小節連結線無縫相接
        const rowNoteCxMap = new Map();
        barGeoms.forEach(({ bar, barLeftX, tickW }) => {
          bar.notes.forEach((nt) => {
            if (!nt.isRest) {
              rowNoteCxMap.set(
                nt.globalIdx,
                barLeftX + nt.startTickInBar * tickW + tickW / 2 + (nt.noteheadDx || 0)
              );
            }
          });
        });

        const card = document.createElement('div');
        card.className = 'hanon-bar-card hanon-row-card';
        card.dataset.rowIndex = String(rowIdx);
        card.dataset.barIndex = String(rowItems[0].barIdx);

        const rowLabel = rowItems
          .map(({ bar, barIdx }) => (bar.isPickup ? '弱起拍' : `第 ${bar.barNumber || barIdx + 1} 小節`))
          .join(' ～ ');
        const svg = createSvg('svg', {
          viewBox: `0 0 ${w} ${rowVisualBottom + 4}`,
          class: 'hanon-bar-svg',
          role: 'img',
          'aria-label': rowLabel
        });

        // 各小節獨立 X 軸高亮與循環遮罩區段（置於五線譜底層，支援點擊指定起始小節）
        barGeoms.forEach(({ barIdx, localIdx, barLeftX, barRightX }) => {
          const segX = localIdx === 0 ? 12 : barLeftX;
          const segW = Math.max(12, barRightX - segX);
          const barRegion = createSvg('rect', {
            class: 'hanon-bar-region',
            'data-bar-index': barIdx,
            x: segX,
            y: curY,
            width: segW,
            height: rowVisualBottom - curY,
            rx: 6,
            fill: 'transparent',
            stroke: 'transparent',
            'stroke-width': 1.5
          });
          barRegion.addEventListener('click', () => {
            if (isHanonPlaying) {
              stopPlay();
            }
            anchorBarIndex = anchorBarIndex === barIdx && barIdx !== 0 ? 0 : barIdx;
            activeNoteIndex = -1;
            activeNoteIndices.clear();
            syncScoreHighlights();
            renderFretboard(StateStore.getState(), getActiveData(StateStore.getState(), anchorBarIndex));
          });
          svg.appendChild(barRegion);
        });

        // 連續五線譜 5 線（整行共用）
        [2, 4, 6, 8, 10].forEach((st) => {
          svg.appendChild(createSvg('line', {
            x1: 16, y1: getStaffY(st), x2: rightX, y2: getStaffY(st),
            stroke: theme.staffLine, 'stroke-width': 1.15
          }));
        });

        // 高音譜號（每行最左側繪製一次）
        const clef = createSvg('text', {
          x: 24, y: getStaffY(4) + 7,
          fill: theme.clef, 'font-size': 30, 'font-family': 'serif'
        });
        clef.textContent = '𝄞';
        svg.appendChild(clef);

        // 拍號（僅全曲第 1 行繪製一次；2/2 拍繪製割拍記號 alla breve，12/8 兩位數分子微調字體寬度）
        if (rowIdx === 0) {
          if (data.timeSignature === '2/2') {
            const cutC = createSvg('text', {
              x: 49, y: getStaffY(6) + 6,
              'text-anchor': 'middle',
              fill: theme.meter, 'font-size': 18, 'font-weight': 800, 'font-family': 'Georgia, serif'
            });
            cutC.textContent = 'C';
            svg.appendChild(cutC);
            svg.appendChild(createSvg('line', {
              x1: 49.5, y1: getStaffY(9) - 2, x2: 49.5, y2: getStaffY(3) + 2,
              stroke: theme.meter, 'stroke-width': 1.5
            }));
          } else {
            const [sigTop, sigBottom] = String(data.timeSignature || '4/4').split('/');
            const topFontSize = (sigTop || '').length >= 2 ? 12 : 13.5;
            const meterTop = createSvg('text', {
              x: 49, y: getStaffY(8) + 4,
              'text-anchor': 'middle',
              fill: theme.meter, 'font-size': topFontSize, 'font-weight': 800, 'font-family': 'serif'
            });
            meterTop.textContent = sigTop || '4';
            svg.appendChild(meterTop);

            const meterBottom = createSvg('text', {
              x: 49, y: getStaffY(4) + 4,
              'text-anchor': 'middle',
              fill: theme.meter, 'font-size': 13.5, 'font-weight': 800, 'font-family': 'serif'
            });
            meterBottom.textContent = sigBottom || '4';
            svg.appendChild(meterBottom);
          }
        }

        const endLineY = showTab ? tabBottom : staffBottomY;
        // 行首小節線
        svg.appendChild(createSvg('line', {
          x1: 16, y1: getStaffY(10), x2: 16, y2: endLineY,
          stroke: theme.barLine, 'stroke-width': 1.6
        }));

        // 連續 TAB 6 弦線與行首 TAB 字樣
        if (showTab) {
          ['T', 'A', 'B'].forEach((ch, idx) => {
            const t = createSvg('text', {
              x: 30, y: tabTop + 17 + idx * 17,
              'text-anchor': 'middle', fill: theme.tabLabel, 'font-size': 11.5, 'font-weight': 700
            });
            t.textContent = ch;
            svg.appendChild(t);
          });
          for (let s = 1; s <= 6; s++) {
            const y = tabTop + (s - 1) * tabGap;
            svg.appendChild(createSvg('line', {
              x1: 16, y1: y, x2: rightX, y2: y,
              stroke: theme.tabLine, 'stroke-width': s >= 4 ? 1.4 : 1
            }));
          }
        }

        // 逐小節繪製小節線、編號、和弦、橫樑與音符
        const tpq = data.ticksPerQuarter || SUBDIVS_PER_BEAT;
        const tpb = data.ticksPerBeat || tpq;
        barGeoms.forEach(({ bar, barIdx, localIdx, barLeftX, barRightX, tickW }) => {
          const barNotes = bar.notes;
          const barTicks = bar.ticksPerBar || data.ticksPerBar || (tpq * 4);
          // 連桿分組單位：複拍子(6/8,9/8,12/8)以附點四分音符(tpb=6/18)為一組；3/8拍整小節為一組；單拍子(2/4,3/4,4/4)以四分音符(tpq)為一組
          const beamGroupTicks = data.timeSignature === '3/8'
            ? Math.max(tpb, barTicks)
            : (data.isCompoundMeter ? tpb : tpq);
          const beamGroupCount = Math.max(1, Math.ceil(barTicks / beamGroupTicks));
          const leftX = barLeftX;
          const chordMarkers = rowChordMarkersByBar.get(barIdx) || [];

          // 小節右端分隔線（全曲末小節加粗）
          const isFinalBar = barIdx === data.bars.length - 1;
          svg.appendChild(createSvg('line', {
            x1: barRightX, y1: getStaffY(10), x2: barRightX, y2: endLineY,
            stroke: theme.barLine, 'stroke-width': isFinalBar ? 2.6 : 1.5
          }));

          // 小節編號標籤（多小節併行時弱起拍精簡為「弱」）
          const barDisplayLabel = bar.isPickup
            ? (rowItems.length > 1 ? '弱' : '弱起拍')
            : `第 ${bar.barNumber || barIdx + 1} 小節`;
          const barLblX = localIdx === 0 ? 16 : barLeftX + 6;
          const barLbl = createSvg('text', {
            class: 'hanon-bar-label',
            'data-bar-index': barIdx,
            'data-base-label': barDisplayLabel,
            x: barLblX,
            y: curY + 16,
            fill: theme.barNumber,
            'font-size': 11.5,
            'font-weight': 800,
            'pointer-events': 'none'
          });
          barLbl.textContent = barDisplayLabel;
          svg.appendChild(barLbl);

          // 和弦／調性標記
          chordMarkers.forEach((marker) => {
            const chX = Math.max(barLblX + 54, leftX + marker.tick * tickW);
            const chEl = createSvg('text', {
              x: chX,
              y: curY + 16,
              fill: theme.chord,
              'font-size': 13,
              'font-weight': 800
            });
            chEl.textContent = marker.label;
            svg.appendChild(chEl);
          });

        // 依聲部與拍子（0..barBeats-1）為短時值真實音符（!isRest && durationBeats <= 0.5，含八分三連音）建立獨立橫樑配置
        const beamLayoutByIdx = new Map();
        const drawnTupletGroups = new Set();
        const isTripletEvent = (n) =>
          Boolean(n.tuplet && n.tuplet.actual === 3) || (tpq === 12 && (n.durationTicks === 4 || n.durationTicks === 8));
        const getVoiceKey = (n) => (n.voice === 1 || n.voice === 2 || n.voice === 3 || n.voice === 4 ? `v${n.voice}` : 'auto');

        const shortNotesByVoice = new Map();
        barNotes.forEach((n) => {
          if (n.isRest || n.durationBeats > 0.5 + 1e-6) return;
          const vk = getVoiceKey(n);
          if (!shortNotesByVoice.has(vk)) shortNotesByVoice.set(vk, []);
          shortNotesByVoice.get(vk).push(n);
        });

        shortNotesByVoice.forEach((voiceShortNotes, voiceKey) => {
          for (let grpIdx = 0; grpIdx < beamGroupCount; grpIdx++) {
            const beatShorts = voiceShortNotes.filter((n) => Math.floor(n.startTickInBar / beamGroupTicks) === grpIdx);
            if (!beatShorts.length) continue;

            // 同聲部同 tick 和弦齊奏歸入同一個時間槽（slot），共用同一根符桿與橫樑
            const slotMap = new Map();
            beatShorts.forEach((n) => {
              if (!slotMap.has(n.startTickInBar)) slotMap.set(n.startTickInBar, []);
              slotMap.get(n.startTickInBar).push(n);
            });
            const slots = Array.from(slotMap.entries())
              .sort((a, b) => a[0] - b[0])
              .map(([tick, slotNotes]) => ({
                startTick: tick,
                endTick: Math.min(...slotNotes.map((n) => n.endTickInBar)),
                durationBeats: Math.min(...slotNotes.map((n) => n.durationBeats)),
                isTriplet: slotNotes.every((n) => isTripletEvent(n)),
                notes: slotNotes
              }));

            const runs = [];
            let curRun = [slots[0]];
            for (let i = 1; i < slots.length; i++) {
              const prev = slots[i - 1];
              const cur = slots[i];
              const sameTriplet = prev.isTriplet === cur.isTriplet;
              if (cur.startTick === prev.endTick && sameTriplet) {
                curRun.push(cur);
              } else {
                runs.push(curRun);
                curRun = [cur];
              }
            }
            runs.push(curRun);

            runs.forEach((runSlots) => {
              const flatNotes = runSlots.flatMap((sl) => sl.notes);
              const avgStep = flatNotes.reduce((acc, n) => acc + n.step, 0) / flatNotes.length;
              const hasUpperVoice = flatNotes.some((n) => n.voiceRole === 'upper');
              let stemUp;
              if (voiceKey === 'v1') {
                stemUp = true;
              } else if (voiceKey === 'v2' || voiceKey === 'v3' || voiceKey === 'v4') {
                stemUp = false;
              } else {
                stemUp = hasUpperVoice ? true : avgStep < 6;
              }
              const beamY = stemUp
                ? Math.min(...flatNotes.map((n) => getStaffY(n.step))) - 20
                : Math.max(...flatNotes.map((n) => getStaffY(n.step))) + 20;
              const bOff = stemUp ? 4.5 : -4.5;
              const getSlotStemX = (sl) => {
                const anchor = sl.notes[0];
                return leftX + sl.startTick * tickW + tickW / 2 + (anchor.noteheadDx || 0) + (stemUp ? 4.5 : -4.5);
              };
              const runIsTriplet = runSlots.length >= 2 && runSlots.every((sl) => sl.isTriplet);

              flatNotes.forEach((n) => {
                beamLayoutByIdx.set(n.globalIdx, { stemUp, beamY, hasTripletNumeral: runIsTriplet });
              });

              if (runSlots.length >= 2) {
                const xFirst = getSlotStemX(runSlots[0]);
                const xLast = getSlotStemX(runSlots[runSlots.length - 1]);
                svg.appendChild(createSvg('line', {
                  x1: xFirst,
                  y1: beamY,
                  x2: xLast,
                  y2: beamY,
                  stroke: theme.beam,
                  'stroke-width': 2.4
                }));

                if (runIsTriplet) {
                  const grpKey = `${voiceKey}:${runSlots[0].notes[0].tuplet?.groupId || `grp-${grpIdx}`}`;
                  drawnTupletGroups.add(grpKey);
                  const tLbl = createSvg('text', {
                    class: 'hanon-tuplet-num',
                    x: (xFirst + xLast) / 2,
                    y: stemUp ? beamY - 5 : beamY + 12,
                    'text-anchor': 'middle',
                    fill: theme.beam,
                    'font-size': 11,
                    'font-weight': 800,
                    'font-style': 'italic',
                    'font-family': 'Georgia, serif'
                  });
                  tLbl.textContent = String(runSlots[0].notes[0].tuplet?.actual || 3);
                  svg.appendChild(tLbl);
                }

                let idx = 0;
                while (idx < runSlots.length) {
                  if (runSlots[idx].durationBeats <= 0.25 + 1e-6) {
                    let endIdx = idx;
                    while (endIdx + 1 < runSlots.length && runSlots[endIdx + 1].durationBeats <= 0.25 + 1e-6) {
                      endIdx += 1;
                    }
                    if (endIdx > idx) {
                      svg.appendChild(createSvg('line', {
                        x1: getSlotStemX(runSlots[idx]),
                        y1: beamY + bOff,
                        x2: getSlotStemX(runSlots[endIdx]),
                        y2: beamY + bOff,
                        stroke: theme.beam,
                        'stroke-width': 2.4
                      }));
                    } else {
                      const sx = getSlotStemX(runSlots[idx]);
                      const stubDir = idx === 0 ? 1 : -1;
                      svg.appendChild(createSvg('line', {
                        x1: sx,
                        y1: beamY + bOff,
                        x2: sx + stubDir * 8,
                        y2: beamY + bOff,
                        stroke: theme.beam,
                        'stroke-width': 2.4
                      }));
                    }
                    idx = endIdx + 1;
                  } else {
                    idx += 1;
                  }
                }
              } else {
                const soloSlot = runSlots[0];
                const sx = getSlotStemX(soloSlot);
                const stubDir = soloSlot.startTick % beamGroupTicks >= beamGroupTicks / 2 ? -1 : 1;
                svg.appendChild(createSvg('line', {
                  x1: sx, y1: beamY, x2: sx + stubDir * 8, y2: beamY,
                  stroke: theme.beam, 'stroke-width': 2.4
                }));
                if (soloSlot.durationBeats <= 0.25 + 1e-6) {
                  svg.appendChild(createSvg('line', {
                    x1: sx, y1: beamY + bOff, x2: sx + stubDir * 8, y2: beamY + bOff,
                    stroke: theme.beam, 'stroke-width': 2.4
                  }));
                }
              }
            });
          }
        });

        // 未連桿的三連音群組（例如含休止符或四分＋八分三連音）：依聲部繪製方括號與數字 3
        const tupletGroupMap = new Map();
        barNotes.forEach((nt) => {
          if (!isTripletEvent(nt)) return;
          const vk = getVoiceKey(nt);
          const grpKey = `${vk}:${nt.tuplet?.groupId || `beat-${Math.floor(nt.startTickInBar / tpq)}`}`;
          if (drawnTupletGroups.has(grpKey)) return;
          if (!tupletGroupMap.has(grpKey)) tupletGroupMap.set(grpKey, []);
          tupletGroupMap.get(grpKey).push(nt);
        });
        tupletGroupMap.forEach((grp) => {
          if (grp.length < 2) return;
          const x1 = leftX + grp[0].startTickInBar * tickW + tickW / 2 - 4;
          const x2 = leftX + grp[grp.length - 1].startTickInBar * tickW + tickW / 2 + 4;
          const pitched = grp.filter((n) => !n.isRest);
          const topY = (pitched.length ? Math.min(...pitched.map((n) => getStaffY(n.step))) : getStaffY(10)) - 26;
          const midX = (x1 + x2) / 2;
          svg.appendChild(createSvg('path', {
            d: `M ${x1} ${topY + 4} L ${x1} ${topY} L ${midX - 7} ${topY} M ${midX + 7} ${topY} L ${x2} ${topY} L ${x2} ${topY + 4}`,
            fill: 'none', stroke: theme.beam, 'stroke-width': 1.1
          }));
          const tLbl = createSvg('text', {
            class: 'hanon-tuplet-num',
            x: midX, y: topY + 3.5,
            'text-anchor': 'middle', fill: theme.beam,
            'font-size': 11, 'font-weight': 800, 'font-style': 'italic', 'font-family': 'Georgia, serif'
          });
          tLbl.textContent = String(grp[0].tuplet?.actual || 3);
          svg.appendChild(tLbl);
        });

        const tonicPc = bar.tonicPc ?? 0;

        barNotes.forEach((nt) => {
          const cx = leftX + nt.startTickInBar * tickW + tickW / 2;

          // 休止符分支：繪製對應時值的 SVG 休止符，無 TAB／指法，點擊與播放皆靜音
          if (nt.isRest) {
            const hitGroup = createSvg('g', {
              class: 'hanon-note-group hanon-rest-group',
              'data-global-idx': nt.globalIdx,
              cursor: 'pointer'
            });

            hitGroup.appendChild(createSvg('rect', {
              class: 'hanon-hit-bg',
              x: leftX + nt.startTickInBar * tickW,
              y: curY,
              width: nt.durationTicks * tickW,
              height: rowVisualBottom - curY,
              fill: 'transparent'
            }));

            const restColor = theme.stem;
            const dBeats = nt.durationTicks / tpq;
            // 多聲部休止符垂直分層：支援 1～3 聲部(9/6/3)與 1～4 聲部(9/7/5/2)，避免遮擋他聲部音符
            const restBaseStep = bar.hasExplicitVoices && nt.voice !== null
              ? (bar.hasFourthVoice
                ? (nt.voice === 1 ? 9 : (nt.voice === 2 ? 7 : (nt.voice === 3 ? 5 : 2)))
                : (nt.voice === 1 ? 9 : (nt.voice === 3 ? 3 : 6)))
              : 6;
            const restMidY = getStaffY(restBaseStep);
            const restDotY = getStaffY(restBaseStep + 1);
            if (dBeats >= 4 - 1e-6) {
              // 全休止符：單聲部懸掛於第四線下方；多聲部隨聲部分層
              const wholeRestStep = bar.hasExplicitVoices && nt.voice !== null
                ? (bar.hasFourthVoice
                  ? (nt.voice === 1 ? 10 : (nt.voice === 2 ? 8 : (nt.voice === 3 ? 6 : 3)))
                  : (nt.voice === 1 ? 10 : (nt.voice === 3 ? 4 : 8)))
                : 8;
              hitGroup.appendChild(createSvg('rect', {
                class: 'hanon-rest-symbol',
                x: cx - 6, y: getStaffY(wholeRestStep), width: 12, height: 4.8, rx: 0.8,
                fill: restColor
              }));
            } else if (dBeats >= 2 - 1e-6) {
              // 二分休止符（含附點二分休止符 3 拍）：坐落於基準線上方
              hitGroup.appendChild(createSvg('rect', {
                class: 'hanon-rest-symbol',
                x: cx - 6, y: restMidY - 4.8, width: 12, height: 4.8, rx: 0.8,
                fill: restColor
              }));
              if (Math.abs(dBeats - 3) < 1e-6) {
                hitGroup.appendChild(createSvg('circle', {
                  class: 'hanon-rest-symbol',
                  cx: cx + 9.5, cy: restDotY, r: 1.9,
                  fill: restColor
                }));
              }
            } else if (dBeats >= 1 - 1e-6) {
              // 四分休止符（經典向量路徑，跨平台字型不缺字）
              const midY = restMidY;
              hitGroup.appendChild(createSvg('path', {
                class: 'hanon-rest-symbol',
                d: `M ${cx - 2.5} ${midY - 12} L ${cx + 3.8} ${midY - 4.5} L ${cx - 1.8} ${midY + 1.5} L ${cx + 3.5} ${midY + 7.5} C ${cx - 0.5} ${midY + 6.5} ${cx - 3.2} ${midY + 9} ${cx - 0.5} ${midY + 13}`,
                fill: 'none',
                stroke: restColor,
                'stroke-width': 2.2,
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round'
              }));
              if (Math.abs(dBeats - 1.5) < 1e-6) {
                hitGroup.appendChild(createSvg('circle', {
                  class: 'hanon-rest-symbol',
                  cx: cx + 8.5, cy: restDotY, r: 1.8,
                  fill: restColor
                }));
              }
            } else if (dBeats >= 0.3) {
              // 八分休止符（含八分三連音休止與附點八分休止）
              const midY = restMidY;
              hitGroup.appendChild(createSvg('circle', {
                class: 'hanon-rest-symbol',
                cx: cx - 2.2, cy: midY - 3.5, r: 2.3,
                fill: restColor
              }));
              hitGroup.appendChild(createSvg('path', {
                class: 'hanon-rest-symbol',
                d: `M ${cx - 1.2} ${midY - 2.5} Q ${cx + 2.5} ${midY - 1.5} ${cx + 4} ${midY - 5} L ${cx - 1.5} ${midY + 10}`,
                fill: 'none',
                stroke: restColor,
                'stroke-width': 1.8,
                'stroke-linecap': 'round'
              }));
              if (Math.abs(dBeats - 0.75) < 1e-6) {
                hitGroup.appendChild(createSvg('circle', {
                  class: 'hanon-rest-symbol',
                  cx: cx + 7.5, cy: restDotY, r: 1.7,
                  fill: restColor
                }));
              }
            } else {
              // 十六分休止符
              const midY = restMidY;
              hitGroup.appendChild(createSvg('circle', {
                class: 'hanon-rest-symbol',
                cx: cx - 1.5, cy: midY - 5.5, r: 2.1,
                fill: restColor
              }));
              hitGroup.appendChild(createSvg('circle', {
                class: 'hanon-rest-symbol',
                cx: cx - 3.2, cy: midY + 0.5, r: 2.1,
                fill: restColor
              }));
              hitGroup.appendChild(createSvg('path', {
                class: 'hanon-rest-symbol',
                d: `M ${cx - 0.5} ${midY - 4.5} Q ${cx + 2.5} ${midY - 3.5} ${cx + 4.2} ${midY - 6.5} L ${cx - 2} ${midY + 11}`,
                fill: 'none',
                stroke: restColor,
                'stroke-width': 1.7,
                'stroke-linecap': 'round'
              }));
            }

            hitGroup.addEventListener('click', (e) => {
              if (isHanonPlaying) {
                stopPlay();
              }
              anchorBarIndex = nt.barIndex;
              activeNoteIndex = nt.globalIdx;
              activeNoteIndices = new Set([nt.globalIdx]);
              showNoteBubble(nt, e.currentTarget);
              syncScoreHighlights();
              renderFretboard(StateStore.getState(), getActiveData(StateStore.getState()));
            });
            svg.appendChild(hitGroup);
            return;
          }

          const cy = getStaffY(nt.step);
          const isTonic = nt.pc === tonicPc;
          const baseColor = isTonic ? theme.noteTonic : theme.noteNormal;

          // 加線（繪製於符頭下方，避免穿透空心符頭）
          for (let ls = 0; ls >= nt.step; ls -= 2) {
            svg.appendChild(createSvg('line', {
              x1: cx - 8, y1: getStaffY(ls), x2: cx + 8, y2: getStaffY(ls),
              stroke: theme.ledgerLine, 'stroke-width': 1.15
            }));
          }
          for (let ls = 12; ls <= nt.step; ls += 2) {
            svg.appendChild(createSvg('line', {
              x1: cx - 8, y1: getStaffY(ls), x2: cx + 8, y2: getStaffY(ls),
              stroke: theme.ledgerLine, 'stroke-width': 1.15
            }));
          }

          const dBeats = nt.durationTicks / tpq;
          const isDottedWhole = Math.abs(dBeats - 6) < 1e-6;
          const isWhole = dBeats >= 4 - 1e-6;
          const isDottedHalf = Math.abs(dBeats - 3) < 1e-6;
          const isHalf = Math.abs(dBeats - 2) < 1e-6;
          const isDottedQuarter = Math.abs(dBeats - 1.5) < 1e-6;
          const isDottedEighth = Math.abs(dBeats - 0.75) < 1e-6;
          const isHollow = isWhole || isDottedHalf || isHalf;
          const hasDot = isDottedWhole || isDottedHalf || isDottedQuarter || isDottedEighth;
          const beamInfo = beamLayoutByIdx.get(nt.globalIdx);

          const hitGroup = createSvg('g', {
            class: 'hanon-note-group',
            'data-global-idx': nt.globalIdx,
            cursor: 'pointer'
          });

          hitGroup.appendChild(createSvg('rect', {
            class: 'hanon-hit-bg',
            x: leftX + nt.startTickInBar * tickW,
            y: curY,
            width: nt.durationTicks * tickW,
            height: rowVisualBottom - curY,
            fill: 'transparent'
          }));

          const noteCx = cx + (nt.noteheadDx || 0);
          let pkY;
          let rhX = noteCx;
          let rhY;
          const lowerRhMaxY = showTab
            ? (tabTop - 7) - 6
            : (showFingering ? (fgY - 11) : rowVisualBottom) - 6;

          const isDownVoice = nt.voiceRole === 'lower' || nt.voiceRole === 'middle' || nt.voiceRole === 'middle-low';
          if (beamInfo) {
            const stemUp = nt.voiceRole === 'upper'
              ? true
              : (isDownVoice ? false : beamInfo.stemUp);
            const sx = noteCx + (stemUp ? 4.5 : -4.5);
            hitGroup.appendChild(createSvg('line', {
              class: 'hanon-stem',
              x1: sx, y1: cy, x2: sx, y2: beamInfo.beamY,
              stroke: theme.stem, 'stroke-width': 1.35
            }));
            pkY = stemUp
              ? beamInfo.beamY - (beamInfo.hasTripletNumeral ? 17 : 8)
              : Math.min(getStaffY(10), cy) - 12;
          } else if (!isWhole) {
            const stemUp = nt.voiceRole === 'upper'
              ? true
              : (isDownVoice ? false : nt.step < 6);
            const sx = noteCx + (stemUp ? 4.5 : -4.5);
            const stemEndY = stemUp ? cy - 22 : cy + 22;
            hitGroup.appendChild(createSvg('line', {
              class: 'hanon-stem',
              x1: sx, y1: cy, x2: sx, y2: stemEndY,
              stroke: theme.stem, 'stroke-width': 1.35
            }));
            pkY = stemUp
              ? Math.min(getStaffY(10), stemEndY) - 8
              : Math.min(getStaffY(10), cy) - 12;
          } else {
            pkY = Math.min(getStaffY(10), cy) - 12;
          }

          if (nt.voiceRole === 'lower') {
            rhX = noteCx + 12;
            rhY = Math.min(cy + 14, lowerRhMaxY);
          } else if ((nt.voiceRole === 'middle' || nt.voiceRole === 'middle-low') && nt.hasUpperAtSameTick) {
            rhX = noteCx + 11;
            rhY = Math.min(cy - 6, lowerRhMaxY);
          } else {
            rhY = pkY;
          }

          // 右手撥弦標記（p/i/m/a，隨 showFingering 控制）或預設匹克撥弦符號（⊓/∨）；連結線延音目標音不顯示撥弦記號
          if (!nt.isTiedContinuation) {
            if (nt.rh) {
              if (showFingering) {
                const rhEl = createSvg('text', {
                  class: 'hanon-rh-text',
                  x: rhX, y: rhY,
                  'text-anchor': 'middle',
                  fill: theme.picking,
                  'font-size': 12.5,
                  'font-weight': 700,
                  'font-style': 'italic',
                  'font-family': 'Georgia, serif'
                });
                rhEl.textContent = nt.rh;
                hitGroup.appendChild(rhEl);
              }
            } else if (nt.pk) {
              const pk = createSvg('text', {
                x: noteCx, y: pkY,
                'text-anchor': 'middle', fill: theme.picking, 'font-size': 11
              });
              pk.textContent = nt.pk;
              hitGroup.appendChild(pk);
            }
          }

          if (nt.accidental) {
            const accX = nt.accidental === '𝄫' ? noteCx - 11.2 : noteCx - 9.5;
            appendAccidentalSvg(hitGroup, nt.accidental, accX, cy, theme.accidental, 12, 'hanon-acc');
          }

          if (nt.isHarmonic && nt.harmonic?.type === 'artificial') {
            const hLbl = createSvg('text', {
              class: 'hanon-ornament-symbol',
              x: noteCx, y: Math.min(getStaffY(10) - 10, pkY - 3),
              'text-anchor': 'middle', fill: '#38bdf8',
              'font-size': 9.5, 'font-weight': 700
            });
            hLbl.textContent = `Harm.${nt.harmonic.touchFret}`;
            hitGroup.appendChild(hLbl);
          }

          if (nt.isHarmonic && nt.harmonic?.notation !== 'harm') {
            const dx = isWhole ? 6.2 : 5.6;
            const dy = 4.2;
            const pts = `${noteCx},${cy - dy} ${noteCx + dx},${cy} ${noteCx},${cy + dy} ${noteCx - dx},${cy}`;
            hitGroup.appendChild(createSvg('polygon', {
              class: isHollow ? 'hanon-notehead-hollow' : 'hanon-notehead-solid',
              points: pts,
              fill: isHollow ? theme.hollowFill : baseColor,
              stroke: baseColor,
              'stroke-width': 1.8,
              'stroke-linejoin': 'round'
            }));
          } else if (isHollow) {
            hitGroup.appendChild(createSvg('ellipse', {
              class: 'hanon-notehead-hollow',
              cx: noteCx, cy,
              rx: isWhole ? 5.8 : 5.2,
              ry: isWhole ? 3.9 : 3.7,
              ...(isWhole ? {} : { transform: `rotate(-18 ${noteCx} ${cy})` }),
              fill: theme.hollowFill,
              stroke: baseColor,
              'stroke-width': 1.9
            }));
          } else {
            hitGroup.appendChild(createSvg('ellipse', {
              class: 'hanon-notehead-solid',
              cx: noteCx, cy, rx: 5.2, ry: 3.7,
              transform: `rotate(-18 ${noteCx} ${cy})`,
              fill: baseColor
            }));
          }

          if (hasDot) {
            const dotY = nt.step % 2 === 0 ? cy - 2.2 : cy;
            hitGroup.appendChild(createSvg('circle', {
              class: 'hanon-notehead-solid',
              cx: noteCx + 9.2,
              cy: dotY,
              r: 1.9,
              fill: baseColor
            }));
          }

          // 裝飾音渲染（v1.7：Grace Note 倚音、Trill 顫音、Mordent 波音，保留原主音記譜位置零偏移）
          if (nt.ornament) {
            const orn = nt.ornament;
            const ornY = Math.min(getStaffY(10) - 10, pkY - 4);
            if (orn.type === 'grace' && Array.isArray(orn.notes) && orn.notes.length > 0) {
              const gCount = orn.notes.length;
              const gStepX = 9.5;
              const gStartX = noteCx - 10 - (gCount - 1) * gStepX;
              const gCoords = orn.notes.map((gn, gi) => ({
                gn,
                gx: gStartX + gi * gStepX,
                gy: getStaffY(gn.step)
              }));
              const gBeamY = Math.min(...gCoords.map((c) => c.gy)) - 13;
              gCoords.forEach(({ gn, gx, gy }) => {
                for (let ls = 0; ls >= gn.step; ls -= 2) {
                  hitGroup.appendChild(createSvg('line', {
                    x1: gx - 5, y1: getStaffY(ls), x2: gx + 5, y2: getStaffY(ls),
                    stroke: theme.ledgerLine, 'stroke-width': 0.9
                  }));
                }
                for (let ls = 12; ls <= gn.step; ls += 2) {
                  hitGroup.appendChild(createSvg('line', {
                    x1: gx - 5, y1: getStaffY(ls), x2: gx + 5, y2: getStaffY(ls),
                    stroke: theme.ledgerLine, 'stroke-width': 0.9
                  }));
                }
                if (gn.accidental) {
                  appendAccidentalSvg(hitGroup, gn.accidental, gx - 6.5, gy, theme.accidental, 9.5, 'hanon-acc');
                }
                hitGroup.appendChild(createSvg('ellipse', {
                  class: 'hanon-ornament-grace',
                  cx: gx, cy: gy, rx: 3.1, ry: 2.2,
                  transform: `rotate(-18 ${gx} ${gy})`,
                  fill: theme.noteNormal
                }));
                const gsx = gx + 2.8;
                hitGroup.appendChild(createSvg('line', {
                  x1: gsx, y1: gy, x2: gsx, y2: gCount > 1 ? gBeamY : gy - 13,
                  stroke: theme.stem, 'stroke-width': 1
                }));
                if (gCount === 1) {
                  hitGroup.appendChild(createSvg('path', {
                    d: `M ${gsx} ${gy - 13} Q ${gsx + 4.5} ${gy - 10} ${gsx + 3.5} ${gy - 6}`,
                    fill: 'none', stroke: theme.stem, 'stroke-width': 1.1
                  }));
                  if (orn.slash) {
                    hitGroup.appendChild(createSvg('line', {
                      x1: gsx - 3, y1: gy - 7, x2: gsx + 5, y2: gy - 13,
                      stroke: theme.stem, 'stroke-width': 1.1
                    }));
                  }
                }
                if (showTab) {
                  const gty = tabTop + (gn.s - 1) * tabGap;
                  hitGroup.appendChild(createSvg('rect', {
                    x: gx - 5.5, y: gty - 5.5, width: 11, height: 11, rx: 2.5,
                    fill: theme.tabBg
                  }));
                  const gft = createSvg('text', {
                    x: gx, y: gty + 3,
                    'text-anchor': 'middle', fill: theme.tabTextNormal,
                    'font-size': 9.5, 'font-weight': 700, 'font-family': 'monospace'
                  });
                  gft.textContent = String(gn.f);
                  hitGroup.appendChild(gft);
                }
              });
              if (gCount > 1) {
                const bx1 = gCoords[0].gx + 2.8;
                const bx2 = gCoords[gCount - 1].gx + 2.8;
                hitGroup.appendChild(createSvg('line', {
                  x1: bx1, y1: gBeamY, x2: bx2, y2: gBeamY,
                  stroke: theme.stem, 'stroke-width': 1.8
                }));
              }
              const firstG = gCoords[0];
              const slurY1 = firstG.gy + 4;
              const slurY2 = cy + 4.5;
              const slurMidX = (firstG.gx + noteCx) / 2;
              const slurCtrlY = Math.max(slurY1, slurY2) + 5;
              hitGroup.appendChild(createSvg('path', {
                d: `M ${firstG.gx} ${slurY1} Q ${slurMidX} ${slurCtrlY} ${noteCx - 3.5} ${slurY2}`,
                fill: 'none', stroke: theme.stem, 'stroke-width': 1.1,
                'stroke-dasharray': orn.style === 'pluck' ? '2 1.5' : ''
              }));
            } else if (orn.type === 'trill') {
              const trText = createSvg('text', {
                class: 'hanon-ornament-symbol',
                x: noteCx - 2, y: ornY,
                'text-anchor': 'middle', fill: theme.picking,
                'font-size': 12.5, 'font-weight': 800, 'font-style': 'italic', 'font-family': 'Georgia, serif'
              });
              trText.textContent = orn.aux?.accidental ? `tr${orn.aux.accidental}` : 'tr';
              hitGroup.appendChild(trText);
              const waveW = Math.min(28, Math.max(12, nt.durationTicks * tickW * 0.55));
              hitGroup.appendChild(createSvg('path', {
                d: `M ${noteCx + 7} ${ornY - 3} q 2.5 -2.5 5 0 t 5 0 t ${Math.max(4, waveW - 10)} 0`,
                fill: 'none', stroke: theme.picking, 'stroke-width': 1.15
              }));
            } else if (orn.type === 'mordent') {
              const mx = noteCx;
              const my = ornY - 2;
              hitGroup.appendChild(createSvg('path', {
                class: 'hanon-ornament-symbol',
                d: `M ${mx - 8} ${my + 1} L ${mx - 4.5} ${my - 3} L ${mx - 1} ${my + 1} L ${mx + 2.5} ${my - 3} L ${mx + 6} ${my + 1} L ${mx + 8.5} ${my - 2}`,
                fill: 'none', stroke: theme.picking, 'stroke-width': 1.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
              }));
              if (orn.direction === 'lower') {
                hitGroup.appendChild(createSvg('line', {
                  x1: mx, y1: my - 5.5, x2: mx, y2: my + 3.5,
                  stroke: theme.picking, 'stroke-width': 1.3
                }));
              }
              if (orn.aux?.accidental) {
                appendAccidentalSvg(hitGroup, orn.aux.accidental, mx, my - 9, theme.accidental, 9.5, 'hanon-acc');
              }
            }
          }

          // 連結線（Tie）SVG 弧線（若目標音在同一行則直接跨小節線無縫相接）
          if (nt.tieToNext) {
            const targetCxInRow = rowNoteCxMap.get(nt.tiedToGlobalIdx);
            const tieCurveDir = isDownVoice
              ? 1
              : (nt.voiceRole === 'upper' ? -1 : (nt.step < 6 ? 1 : -1));
            const tieY = cy + tieCurveDir * 6.5;
            const x1 = noteCx + 5;
            const x2 = targetCxInRow !== undefined
              ? targetCxInRow - 5
              : Math.min(rightX - 2, noteCx + nt.durationTicks * tickW);
            const midX = (x1 + x2) / 2;
            const ctrlY = tieY + tieCurveDir * 10;
            hitGroup.appendChild(createSvg('path', {
              class: 'hanon-tie-arc',
              d: `M ${x1} ${tieY} Q ${midX} ${ctrlY} ${x2} ${tieY}`,
              fill: 'none',
              stroke: theme.stem,
              'stroke-width': 1.6,
              'stroke-linecap': 'round'
            }));
          }
          if (nt.tiedFromPrevBar) {
            const srcNote = data.notes.find((cand) => cand.tiedToGlobalIdx === nt.globalIdx);
            const srcInSameRow = srcNote && rowNoteCxMap.has(srcNote.globalIdx);
            if (!srcInSameRow) {
              const tieCurveDir = isDownVoice
                ? 1
                : (nt.voiceRole === 'upper' ? -1 : (nt.step < 6 ? 1 : -1));
              const tieY = cy + tieCurveDir * 6.5;
              const x2 = noteCx - 5;
              const x1 = Math.max(leftX - 10, x2 - 22);
              const midX = (x1 + x2) / 2;
              const ctrlY = tieY + tieCurveDir * 8;
              hitGroup.appendChild(createSvg('path', {
                class: 'hanon-tie-arc',
                d: `M ${x1} ${tieY} Q ${midX} ${ctrlY} ${x2} ${tieY}`,
                fill: 'none',
                stroke: theme.stem,
                'stroke-width': 1.6,
                'stroke-linecap': 'round'
              }));
            }
          }

          if (showTab) {
            const ty = tabTop + (nt.s - 1) * tabGap;
            hitGroup.appendChild(createSvg('rect', {
              class: 'hanon-tab-bg',
              x: cx - 9.5, y: ty - 7, width: 19, height: 14, rx: 3.5,
              fill: theme.tabBg
            }));
            const ft = createSvg('text', {
              class: 'hanon-tab-text',
              x: cx, y: ty + 4,
              'text-anchor': 'middle',
              fill: isTonic ? theme.tabTextTonic : theme.tabTextNormal,
              'font-size': 12, 'font-weight': 800, 'font-family': 'monospace'
            });
            ft.textContent = String(nt.f);
            hitGroup.appendChild(ft);
          }

          if (showFingering && nt.fg) {
            const fg = createSvg('text', {
              class: 'hanon-fg-text',
              x: cx, y: fgY + (nt.fgStackIndex || 0) * 13,
              'text-anchor': 'middle',
              fill: theme.fingering,
              'font-size': 12, 'font-weight': 600
            });
            fg.textContent = nt.fg;
            hitGroup.appendChild(fg);
          }

          if (nt.circledString !== null && nt.circledString !== undefined) {
            const csStr = String(nt.circledString);
            hitGroup.appendChild(createSvg('circle', {
              class: 'hanon-cs-circle',
              cx, cy: circledY,
              r: csStr.length >= 2 ? 9.5 : 8.2,
              fill: theme.circledFill,
              stroke: theme.circledStroke,
              'stroke-width': 1.3
            }));
            const csText = createSvg('text', {
              class: 'hanon-cs-text',
              x: cx, y: circledY + 3.6,
              'text-anchor': 'middle',
              fill: theme.circledText,
              'font-size': csStr.length >= 2 ? 9.5 : 10.5,
              'font-weight': 700
            });
            csText.textContent = csStr;
            hitGroup.appendChild(csText);
          }

          hitGroup.addEventListener('click', (e) => {
            if (isHanonPlaying) {
              stopPlay();
            }
            anchorBarIndex = nt.barIndex;
            activeNoteIndex = nt.globalIdx;
            activeNoteIndices = new Set([nt.globalIdx]);
            const curBpm = StateStore.getState().metronome.bpm || 72;
            const playDurTicks = nt.playDurationTicks || nt.durationTicks;
            const clickTickMs = (60 / curBpm / tpb) * 1000;
            if (nt.ornament) {
              clearOrnamentTimers();
              scheduleOrnamentedPluck(nt, playDurTicks, clickTickMs, StateStore.getState(), true);
            } else {
              const sustainSec = Math.max(0.45, (playDurTicks * clickTickMs / 1000) * 0.92);
              MetronomeEngine.playHanonPluck(nt.midi, sustainSec, { fromUserGesture: true });
            }
            showNoteBubble(nt, e.currentTarget);
            syncScoreHighlights();
            renderFretboard(StateStore.getState(), getActiveData(StateStore.getState()));
          });
          svg.appendChild(hitGroup);
          });

          // 繪製小節內琶音線（Arpeggiation）：垂直波浪線 + 選配方向箭頭
          const arpeggioGroups = new Map();
          bar.notes.forEach((nt) => {
            if (nt.isRest || !nt.arpeggio) return;
            const gKey = `${nt.startTickInBar}::${nt.arpeggio.groupId || 'default'}`;
            if (!arpeggioGroups.has(gKey)) arpeggioGroups.set(gKey, []);
            arpeggioGroups.get(gKey).push(nt);
          });
          arpeggioGroups.forEach((grp) => {
            if (grp.length < 2) return;
            const arpMeta = grp[0].arpeggio;
            const steps = grp.map((n) => n.step);
            const minStep = Math.min(...steps);
            const maxStep = Math.max(...steps);
            const topY = getStaffY(maxStep) - 5;
            const bottomY = getStaffY(minStep) + 5;
            const spanY = Math.max(12, bottomY - topY);

            const cxBase = leftX + grp[0].startTickInBar * tickW + tickW / 2;
            const minNoteX = Math.min(...grp.map((n) => cxBase + (n.noteheadDx || 0)));
            const hasAcc = grp.some((n) => Boolean(n.accidental));
            const hasWideAcc = grp.some((n) => n.accidental === '𝄫' || n.accidental === '𝄪');
            const arpX = minNoteX - (hasWideAcc ? 21.5 : (hasAcc ? 18.5 : 11.5));

            const halfWave = 3.5;
            const amp = 2.1;
            const segCount = Math.max(3, Math.round(spanY / halfWave));
            const actualStep = spanY / segCount;
            let pathD = `M ${arpX} ${topY}`;
            for (let i = 0; i < segCount; i++) {
              const y1 = topY + i * actualStep;
              const y2 = y1 + actualStep;
              const midY = (y1 + y2) / 2;
              const dir = i % 2 === 0 ? -1 : 1;
              pathD += ` Q ${arpX + dir * amp} ${midY} ${arpX} ${y2}`;
            }
            const arpColor = theme.stem || '#cbd5e1';
            svg.appendChild(createSvg('path', {
              class: 'hanon-arpeggio-wave',
              d: pathD,
              fill: 'none',
              stroke: arpColor,
              'stroke-width': 1.35,
              'stroke-linecap': 'round',
              'stroke-linejoin': 'round'
            }));

            if (arpMeta.arrow) {
              if (arpMeta.direction === 'down') {
                const tipY = bottomY + 3.8;
                const baseY = bottomY - 1.2;
                svg.appendChild(createSvg('polygon', {
                  class: 'hanon-arpeggio-arrow',
                  points: `${arpX},${tipY} ${arpX - 3},${baseY} ${arpX + 3},${baseY}`,
                  fill: arpColor
                }));
              } else {
                const tipY = topY - 3.8;
                const baseY = topY + 1.2;
                svg.appendChild(createSvg('polygon', {
                  class: 'hanon-arpeggio-arrow',
                  points: `${arpX},${tipY} ${arpX - 3},${baseY} ${arpX + 3},${baseY}`,
                  fill: arpColor
                }));
              }
            }
          });
        });

        card.appendChild(svg);
        grid.appendChild(card);
      });

      elScoreStage.innerHTML = '';
      elScoreStage.appendChild(grid);
      syncScoreHighlights();
    }

    function renderFretboard(state, data) {
      if (!elFbCard || !elFbStage) return;
      const showFb = Boolean(state.hanon?.showFretboard);
      elFbCard.hidden = !showFb;
      if (!showFb) return;

      const activeBar = data.activeBar;
      const minFret = activeBar ? activeBar.minFret : 0;
      const maxFret = activeBar ? activeBar.maxFret : 15;
      const tonicPc = activeBar ? (activeBar.tonicPc ?? 0) : 0;
      const fbNotes = activeBar ? activeBar.notes : [];

      const w = 960;
      const h = 138;
      const totalFrets = maxFret > 15 ? 22 : 15;
      const leftPad = 48;
      const openW = 40;
      const fretW = (w - leftPad - openW - 20) / totalFrets;
      const topY = 16;
      const strGap = 18;

      const getFretX = (f) => (f === 0 ? leftPad + openW / 2 : leftPad + openW + (f - 0.5) * fretW);

      if (elFbContext) {
        const chordText = activeBar?.chord || '';
        const barNum = (data.activeBarIndex ?? 0) + 1;
        elFbContext.textContent = chordText
          ? `${chordText} · 第 ${barNum} 小節把位（${minFret}–${maxFret} 格）`
          : `第 ${barNum} 小節把位（${minFret}–${maxFret} 格）`;
      }
      if (elFbRangeLabel) {
        elFbRangeLabel.textContent = `標準調弦 · 0–${totalFrets} 格`;
      }

      const fbBaseSignature = `${data.book}|${data.id}|${data.activeBarIndex}|${minFret}|${maxFret}|${tonicPc}|${totalFrets}`;
      let activeLayer = elFbStage.querySelector('.hanon-fb-active-layer');

      // 僅在換小節／換把位或首次渲染時重繪指板底圖，同小節內推進只更新高亮圓點層
      if (fbBaseSignature !== lastFbBaseSignature || !activeLayer) {
        lastFbBaseSignature = fbBaseSignature;
        const svg = createSvg('svg', {
          viewBox: `0 0 ${w} ${h}`,
          class: 'hanon-fb-svg',
          role: 'img',
          'aria-label': '把位 6 弦指板圖'
        });

        // 把位高亮框（A+ 薄荷青綠低眩光）
        const boxLeft = minFret === 0 ? leftPad : leftPad + openW + (minFret - 1) * fretW;
        const boxRight = leftPad + openW + maxFret * fretW;
        svg.appendChild(createSvg('rect', {
          x: boxLeft, y: topY - 4, width: Math.max(24, boxRight - boxLeft), height: 5 * strGap + 8,
          rx: 6, fill: 'rgba(104, 223, 197, 0.08)', stroke: 'rgba(104, 223, 197, 0.36)', 'stroke-width': 1.2
        }));

        // 上弦枕（第 0 格與第 1 格分界白線）
        const nutX = leftPad + openW;
        svg.appendChild(createSvg('line', {
          x1: nutX, y1: topY - 2, x2: nutX, y2: topY + 5 * strGap + 2,
          stroke: '#e6edf4', 'stroke-width': 3.2, 'stroke-linecap': 'round'
        }));

        // 品記圓點（3, 5, 7, 9, 12 雙點, 15, 17, 19, 21）
        const inlayFrets = [3, 5, 7, 9, 12, 15, 17, 19, 21].filter((f) => f <= totalFrets);
        inlayFrets.forEach((f) => {
          const ix = getFretX(f);
          if (f === 12) {
            svg.appendChild(createSvg('circle', { cx: ix, cy: topY + 1.5 * strGap, r: 3, fill: '#475d71' }));
            svg.appendChild(createSvg('circle', { cx: ix, cy: topY + 3.5 * strGap, r: 3, fill: '#475d71' }));
          } else {
            svg.appendChild(createSvg('circle', { cx: ix, cy: topY + 2.5 * strGap, r: 3, fill: '#475d71' }));
          }
        });

        // 琴衍與格數
        for (let f = 0; f <= totalFrets; f++) {
          if (f > 0) {
            const lx = leftPad + openW + f * fretW;
            svg.appendChild(createSvg('line', {
              x1: lx, y1: topY, x2: lx, y2: topY + 5 * strGap,
              stroke: f === 12 ? '#6e8499' : '#293746', 'stroke-width': f === 12 ? 2 : 1.3
            }));
          }
          const nt = createSvg('text', {
            x: getFretX(f), y: topY + 5 * strGap + 22,
            'text-anchor': 'middle',
            fill: f >= minFret && f <= maxFret ? '#68dfc5' : '#96aabd',
            'font-size': 12, 'font-weight': 700, 'font-family': 'monospace'
          });
          nt.textContent = String(f);
          svg.appendChild(nt);
        }

        // 6 條弦
        MusicTheory.STANDARD_STRINGS.forEach((strInfo) => {
          const y = topY + (strInfo.stringNumber - 1) * strGap;
          const lbl = createSvg('text', {
            x: leftPad - 10, y: y + 4.5,
            'text-anchor': 'end', fill: '#96aabd', 'font-size': 12, 'font-weight': 700
          });
          lbl.textContent = `${strInfo.stringNumber} ${strInfo.label}`;
          svg.appendChild(lbl);

          svg.appendChild(createSvg('line', {
            x1: leftPad, y1: y, x2: w - 20, y2: y,
            stroke: '#6e8499', 'stroke-width': strInfo.gauge * 0.62, opacity: 0.72
          }));
        });

        // 把位音點（A.css：主音 --tone-root #ff7977 雙環、其餘音 --tone-fifth #ffc452、實色音點文字 --on-tone #10151c）
        const seen = new Set();
        fbNotes.forEach((nt) => {
          if (nt.isRest || nt.s === null || nt.f === null) return;
          const key = `${nt.s}-${nt.f}`;
          if (seen.has(key)) return;
          seen.add(key);
          const cx = getFretX(nt.f);
          const cy = topY + (nt.s - 1) * strGap;
          const isTonic = nt.pc === tonicPc;
          const isMultiChar = nt.noteName.length >= 2;
          if (isTonic) {
            svg.appendChild(createSvg('circle', {
              cx, cy, r: 10.5, fill: 'none', stroke: '#ffc2b9', 'stroke-width': 1.2, opacity: 0.75
            }));
          }
          svg.appendChild(createSvg('circle', {
            cx, cy, r: 8.5,
            fill: isTonic ? '#ff7977' : '#ffc452',
            stroke: isTonic ? '#ffc2b9' : '#ffe2a5',
            'stroke-width': 1.4
          }));
          const tx = createSvg('text', {
            x: cx, y: cy + (isMultiChar ? 3.2 : 3.8), 'text-anchor': 'middle',
            fill: '#10151c',
            'font-size': isMultiChar ? 8.8 : 10.5, 'font-weight': 800
          });
          tx.textContent = nt.noteName;
          svg.appendChild(tx);
        });

        activeLayer = createSvg('g', { class: 'hanon-fb-active-layer' });
        svg.appendChild(activeLayer);
        elFbStage.innerHTML = '';
        elFbStage.appendChild(svg);
      }

      // 差異更新當前音高亮層（支援多聲部／和弦同時亮紅點；休止符不顯示紅點）
      activeLayer.innerHTML = '';
      const fbHighlightSet = new Set(activeNoteIndices);
      if (activeNoteIndex >= 0) fbHighlightSet.add(activeNoteIndex);
      fbHighlightSet.forEach((gIdx) => {
        const cur = data.notes[gIdx];
        if (!cur || cur.isRest || cur.s === null || cur.f === null) return;
        const cx = getFretX(cur.f);
        const cy = topY + (cur.s - 1) * strGap;
        const isArtificialHarm = cur.isHarmonic && cur.harmonic?.type === 'artificial';
        const labelText = cur.isHarmonic && !isArtificialHarm ? `◇${cur.noteName}` : cur.noteName;
        const isMultiChar = labelText.length >= 2;
        activeLayer.appendChild(createSvg('circle', {
          cx, cy, r: 10.5,
          fill: cur.isHarmonic && !isArtificialHarm ? '#0284c7' : '#ef4444',
          stroke: cur.isHarmonic && !isArtificialHarm ? '#bae6fd' : '#fecaca',
          'stroke-width': 2
        }));
        const tx = createSvg('text', {
          x: cx, y: cy + (isMultiChar ? 3.6 : 4.2),
          'text-anchor': 'middle', fill: '#ffffff',
          'font-size': labelText.length >= 3 ? 8.5 : (isMultiChar ? 10 : 12), 'font-weight': 800
        });
        tx.textContent = labelText;
        activeLayer.appendChild(tx);

        // 人工泛音：於同一弦額外提示右手輕觸格（青藍色 ◇ 標記）
        if (isArtificialHarm && Number.isFinite(cur.harmonic.touchFret)) {
          const tFret = Math.max(0, Math.min(totalFrets, cur.harmonic.touchFret));
          const tCx = getFretX(tFret);
          const tLabel = `◇${tFret}`;
          activeLayer.appendChild(createSvg('circle', {
            cx: tCx, cy, r: 10,
            fill: '#0284c7', stroke: '#bae6fd', 'stroke-width': 2
          }));
          const tTx = createSvg('text', {
            x: tCx, y: cy + 3.6,
            'text-anchor': 'middle', fill: '#ffffff',
            'font-size': tLabel.length >= 3 ? 8.5 : 10, 'font-weight': 800
          });
          tTx.textContent = tLabel;
          activeLayer.appendChild(tTx);
        }
      });

      // 裝飾音即時動態高亮點（橘金色，與主音紅點區分，隨倚音／顫音／波音同步切換）
      activeOrnamentFbNotes.forEach((ornNt) => {
        if (!ornNt || ornNt.s == null || ornNt.f == null) return;
        const cx = getFretX(ornNt.f);
        const cy = topY + (ornNt.s - 1) * strGap;
        const isMultiChar = String(ornNt.noteName || '').length >= 2;
        activeLayer.appendChild(createSvg('circle', {
          cx, cy, r: 9.5, fill: '#f59e0b', stroke: '#fef3c7', 'stroke-width': 2
        }));
        const tx = createSvg('text', {
          x: cx, y: cy + (isMultiChar ? 3.4 : 4),
          'text-anchor': 'middle', fill: '#0f172a',
          'font-size': isMultiChar ? 9.5 : 11, 'font-weight': 800
        });
        tx.textContent = ornNt.noteName || '';
        activeLayer.appendChild(tx);
      });
    }

    function scheduleOrnamentedPluck(hitNote, totalPlayTicks, liveTickMs, state, fromUserGesture = false) {
      const orn = hitNote.ornament;
      const totalMs = Math.max(180, totalPlayTicks * liveTickMs);
      const pluckOpt = fromUserGesture ? { fromUserGesture: true } : {};

      const scheduleTimer = (fn, delayMs) => {
        const tid = setTimeout(() => {
          activeOrnamentTimers.delete(tid);
          fn();
        }, Math.max(0, Math.round(delayMs)));
        activeOrnamentTimers.add(tid);
      };

      const setOrnamentFb = (noteObj) => {
        activeOrnamentFbNotes = noteObj ? [noteObj] : [];
        const liveSt = StateStore.getState();
        renderFretboard(liveSt, getActiveData(liveSt));
      };

      if (!orn) {
        const sustainSec = Math.max(0.28, (totalMs / 1000) * 0.94);
        MetronomeEngine.playHanonPluck(hitNote.midi, sustainSec, pluckOpt);
        return;
      }

      if (orn.type === 'grace' && Array.isArray(orn.notes) && orn.notes.length > 0) {
        const gNotes = orn.notes;
        const maxBorrowMs = totalMs * 0.42;
        const stepMs = Math.min(72, Math.max(38, maxBorrowMs / gNotes.length));
        gNotes.forEach((gn, idx) => {
          const triggerAt = idx * stepMs;
          const runGrace = () => {
            MetronomeEngine.playHanonPluck(gn.midi, Math.max(0.14, (stepMs * 1.15) / 1000), idx === 0 ? pluckOpt : {});
            setOrnamentFb(gn);
          };
          if (triggerAt <= 0) runGrace();
          else scheduleTimer(runGrace, triggerAt);
        });
        const mainStartMs = gNotes.length * stepMs;
        const mainRemainSec = Math.max(0.22, ((totalMs - mainStartMs) / 1000) * 0.94);
        scheduleTimer(() => {
          setOrnamentFb(null);
          MetronomeEngine.playHanonPluck(hitNote.midi, mainRemainSec);
        }, mainStartMs);
        return;
      }

      if (orn.type === 'trill' && orn.aux) {
        const baseStepMs = orn.speed === '32nd' ? 68 : 95;
        const stepMs = Math.min(130, Math.max(55, baseStepMs));
        const steps = Math.max(3, Math.floor((totalMs * 0.88) / stepMs));
        for (let i = 0; i < steps; i++) {
          const isLast = i === steps - 1;
          const useAux = isLast ? false : (orn.startOnUpper ? i % 2 === 0 : i % 2 === 1);
          const targetMidi = useAux ? orn.aux.midi : hitNote.midi;
          const segSec = isLast
            ? Math.max(0.2, ((totalMs - i * stepMs) / 1000) * 0.94)
            : Math.max(0.12, (stepMs * 1.15) / 1000);
          const fire = () => {
            MetronomeEngine.playHanonPluck(targetMidi, segSec, i === 0 ? pluckOpt : {});
            setOrnamentFb(useAux ? orn.aux : null);
          };
          if (i === 0) fire();
          else scheduleTimer(fire, i * stepMs);
        }
        scheduleTimer(() => setOrnamentFb(null), totalMs * 0.96);
        return;
      }

      if (orn.type === 'mordent' && orn.aux) {
        const stepMs = Math.min(72, Math.max(42, totalMs * 0.18));
        MetronomeEngine.playHanonPluck(hitNote.midi, Math.max(0.14, (stepMs * 1.15) / 1000), pluckOpt);
        scheduleTimer(() => {
          MetronomeEngine.playHanonPluck(orn.aux.midi, Math.max(0.14, (stepMs * 1.15) / 1000));
          setOrnamentFb(orn.aux);
        }, stepMs);
        scheduleTimer(() => {
          setOrnamentFb(null);
          const remainSec = Math.max(0.24, ((totalMs - stepMs * 2) / 1000) * 0.94);
          MetronomeEngine.playHanonPluck(hitNote.midi, remainSec);
        }, stepMs * 2);
        return;
      }

      const fallbackSec = Math.max(0.28, (totalMs / 1000) * 0.94);
      MetronomeEngine.playHanonPluck(hitNote.midi, fallbackSec, pluckOpt);
    }

    function scheduleArpeggioGroup(groupItems, liveTickMs, state, fromUserGesture = false) {
      if (!Array.isArray(groupItems) || groupItems.length === 0) return;
      if (groupItems.length === 1 || !groupItems[0].hitNote.arpeggio) {
        groupItems.forEach(({ hitNote, totalPlayTicks }) => {
          scheduleOrnamentedPluck(hitNote, totalPlayTicks, liveTickMs, state, fromUserGesture);
        });
        return;
      }

      const direction = groupItems[0].hitNote.arpeggio.direction || 'up';
      const sorted = [...groupItems].sort((a, b) => {
        if (direction === 'down') {
          return (b.hitNote.midi - a.hitNote.midi) || (a.hitNote.s - b.hitNote.s);
        }
        return (a.hitNote.midi - b.hitNote.midi) || (b.hitNote.s - a.hitNote.s);
      });

      const minPlayTicks = Math.min(...sorted.map((item) => item.totalPlayTicks));
      const minPlayMs = Math.max(80, minPlayTicks * liveTickMs);
      const maxSpanMs = Math.min(180, minPlayMs * 0.45);
      const stepDelayMs = Math.min(34, maxSpanMs / Math.max(1, sorted.length - 1));
      const safeTickMs = Math.max(1, liveTickMs);

      sorted.forEach(({ hitNote, totalPlayTicks }, idx) => {
        const delayMs = idx * stepDelayMs;
        const remPlayTicks = Math.max(0.5, totalPlayTicks - (delayMs / safeTickMs));
        if (idx === 0 || delayMs < 1) {
          scheduleOrnamentedPluck(hitNote, remPlayTicks, liveTickMs, state, fromUserGesture);
        } else {
          const tid = setTimeout(() => {
            activeOrnamentTimers.delete(tid);
            if (!isHanonPlaying) return;
            scheduleOrnamentedPluck(hitNote, remPlayTicks, liveTickMs, StateStore.getState(), false);
          }, Math.round(delayMs));
          activeOrnamentTimers.add(tid);
        }
      });
    }

    function renderCourseList(activeExId, bookId = 'hanon') {
      if (!elCourseList) return;
      const safeBook = VALID_COURSE_BOOKS.includes(bookId) ? bookId : 'hanon';
      const coursesMap = getCoursesMap(safeBook) || {};
      const courseOrder = getBookCourseOrder(safeBook);

      if (elCoursesPopTitle) {
        elCoursesPopTitle.textContent = '📚 視譜課程目錄';
      }

      // 強制同步目錄彈窗內教材分頁按鈕狀態
      if (elPopHanonCourses) {
        elPopHanonCourses.querySelectorAll('.hanon-book-btn').forEach((btn) => {
          const isActive = btn.dataset.book === safeBook;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-checked', String(isActive));
        });
      }

      const favSet = getFavoriteSet();
      const recentIds = getRecentCourseIds();

      const buildCourseButton = (id, c) => {
        const isActive = id === activeExId;
        const row = document.createElement('div');
        row.className = 'hanon-course-item-row';
        row.setAttribute('role', 'listitem');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = isActive ? 'btn btn-primary is-active' : 'btn btn-secondary';
        btn.dataset.courseId = id;
        if (isActive) {
          btn.setAttribute('aria-current', 'true');
        }
        btn.style.justifyContent = 'space-between';
        btn.style.textAlign = 'left';
        btn.style.padding = '10px 14px';

        const leftSpan = document.createElement('span');
        leftSpan.textContent = `${c.code || id.toUpperCase()} · ${c.title || ''}`;
        btn.appendChild(leftSpan);

        const cTpq = Number(c.ticksPerQuarter) === 12 ? 12 : SUBDIVS_PER_BEAT;
        const defTicks = getTimeSigTicksPerBar(c.timeSignature, cTpq);
        const barCount = Array.isArray(c.bars) && c.bars.length > 0
          ? c.bars.length
          : (Array.isArray(c.events) && c.events.length > 0
            ? normalizeRawCourse(c, defTicks).length
            : (c.barCount || 15));
        const sigTag = c.timeSignature && c.timeSignature !== '4/4' ? `${c.timeSignature} · ` : '';
        const rightSpan = document.createElement('span');
        rightSpan.style.fontSize = '12px';
        rightSpan.style.opacity = '0.85';
        rightSpan.textContent = c.tempoHint
          ? `${sigTag}${c.tempoHint} · ${barCount} 小節`
          : `${sigTag}${barCount} 小節`;
        btn.appendChild(rightSpan);

        btn.addEventListener('click', () => {
          stopPlay();
          recordRecentCourse(id);
          const prevSig = StateStore.getState().metronome?.timeSignature;
          inputModule.dispatchAction('SET_HANON_EXERCISE', id);
          const nextSig = StateStore.getState().metronome?.timeSignature;
          if (nextSig && nextSig !== prevSig) {
            showToast(`已切換課程並自動將節拍器設為 ${nextSig} 拍`);
          }
          closePopover();
        });
        row.appendChild(btn);

        if (safeBook === 'classical') {
          const isFav = favSet.has(id);
          const favBtn = document.createElement('button');
          favBtn.type = 'button';
          favBtn.className = isFav ? 'hanon-course-fav-btn is-fav' : 'hanon-course-fav-btn';
          favBtn.textContent = isFav ? '★' : '☆';
          favBtn.title = isFav ? '取消收藏' : '加入我的最愛';
          favBtn.setAttribute('aria-pressed', String(isFav));
          favBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const nowFav = toggleFavoriteCourse(id);
            showToast(nowFav ? `已加入我的最愛：${c.code || id}` : `已取消收藏：${c.code || id}`);
            renderCourseList(activeExId, safeBook);
          });
          row.appendChild(favBtn);
        }
        return row;
      };

      elCourseList.innerHTML = '';
      const frag = document.createDocumentFragment();

      if (elCourseToolbar) {
        elCourseToolbar.hidden = safeBook !== 'classical';
      }
      if (elCourseUnitChips) {
        elCourseUnitChips.hidden = safeBook !== 'classical';
      }
      if (safeBook === 'classical') {
        // Classical：寬版雙欄（左側垂直分類：我的最愛／最近練習／全部／各單元；右側搜尋＋可折疊清單）
        const allEntries = courseOrder
          .map((id, idx) => ({ id, c: coursesMap[id] || COURSE_META_FALLBACK[id], idx }))
          .filter((item) => Boolean(item.c))
          .sort((a, b) => {
            const oa = Number.isFinite(Number(a.c.order)) ? Number(a.c.order) : 1000 + a.idx;
            const ob = Number.isFinite(Number(b.c.order)) ? Number(b.c.order) : 1000 + b.idx;
            return oa - ob;
          });

        const favEntries = allEntries.filter(({ id }) => favSet.has(id));
        const recentEntries = recentIds
          .map((rid) => allEntries.find((item) => item.id === rid))
          .filter(Boolean);

        // 動態產生左側垂直分類欄
        if (elCourseUnitChips) {
          const unitCounts = new Map();
          allEntries.forEach(({ c }) => {
            const u = c.unit || '未分類單元';
            unitCounts.set(u, (unitCounts.get(u) || 0) + 1);
          });
          if (!['ALL', 'FAV', 'RECENT'].includes(courseActiveUnit) && !unitCounts.has(courseActiveUnit)) {
            courseActiveUnit = 'ALL';
          }
          elCourseUnitChips.innerHTML = '';
          const chipFrag = document.createDocumentFragment();
          const makeChip = (key, titleText, countNum) => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = courseActiveUnit === key ? 'hanon-course-chip is-active' : 'hanon-course-chip';
            const lbl = document.createElement('span');
            lbl.textContent = titleText;
            const cnt = document.createElement('span');
            cnt.style.opacity = '0.78';
            cnt.style.fontSize = '12px';
            cnt.textContent = String(countNum);
            chip.appendChild(lbl);
            chip.appendChild(cnt);
            chip.addEventListener('click', () => {
              courseActiveUnit = key;
              renderCourseList(activeExId, safeBook);
            });
            return chip;
          };
          chipFrag.appendChild(makeChip('FAV', '⭐ 我的最愛', favEntries.length));
          chipFrag.appendChild(makeChip('RECENT', '🕒 最近練習', recentEntries.length));
          chipFrag.appendChild(makeChip('ALL', '📚 全部課程', allEntries.length));
          const sep = document.createElement('div');
          sep.className = 'hanon-course-sidebar-sep';
          chipFrag.appendChild(sep);
          unitCounts.forEach((cnt, uName) => {
            chipFrag.appendChild(makeChip(uName, uName, cnt));
          });
          elCourseUnitChips.appendChild(chipFrag);
        }

        const q = courseSearchQuery.trim().toLowerCase();
        const basePool = courseActiveUnit === 'FAV'
          ? favEntries
          : (courseActiveUnit === 'RECENT' ? recentEntries : allEntries);
        const entries = basePool.filter(({ id, c }) => {
          const uName = c.unit || '未分類單元';
          if (!['ALL', 'FAV', 'RECENT'].includes(courseActiveUnit) && uName !== courseActiveUnit) return false;
          if (!q) return true;
          const haystack = `${c.code || id} ${c.title || ''} ${uName} ${c.timeSignature || ''}`.toLowerCase();
          return haystack.includes(q);
        });

        if (entries.length === 0) {
          const emptyMsg = document.createElement('p');
          emptyMsg.className = 'hanon-note-readout';
          emptyMsg.style.padding = '24px 12px';
          emptyMsg.style.textAlign = 'center';
          if (q) {
            emptyMsg.textContent = `找不到符合「${courseSearchQuery.trim()}」的課程`;
          } else if (courseActiveUnit === 'FAV') {
            emptyMsg.textContent = '目前尚未收藏任何課程，點擊曲目右側「☆」即可加入我的最愛';
          } else if (courseActiveUnit === 'RECENT') {
            emptyMsg.textContent = '尚無最近練習紀錄，點選任一課程後即會自動記錄最近 5 筆';
          } else {
            emptyMsg.textContent = `目前「${BOOK_LABELS[safeBook] || safeBook}」尚未匯入課程`;
          }
          frag.appendChild(emptyMsg);
        } else if (courseActiveUnit === 'FAV' || courseActiveUnit === 'RECENT') {
          entries.forEach(({ id, c }) => {
            frag.appendChild(buildCourseButton(id, c));
          });
        } else {
        const chapterMap = new Map();
        entries.forEach(({ id, c }) => {
          const chName = c.chapter || '未分類章節';
          const unitName = c.unit || '未分類單元';
          if (!chapterMap.has(chName)) chapterMap.set(chName, new Map());
          const unitMap = chapterMap.get(chName);
          if (!unitMap.has(unitName)) unitMap.set(unitName, []);
          unitMap.get(unitName).push({ id, c });
        });

        const isFiltering = Boolean(q) || courseActiveUnit !== 'ALL';
        chapterMap.forEach((unitMap, chName) => {
          const chDetails = document.createElement('details');
          chDetails.className = 'course-tree-chapter';
          const chContainsActive = Array.from(unitMap.values()).some((arr) =>
            arr.some((item) => item.id === activeExId)
          );
          if (isFiltering || chContainsActive || chapterMap.size === 1) chDetails.open = true;

          const chSummary = document.createElement('summary');
          chSummary.className = 'course-tree-chapter-title';
          const chTotal = Array.from(unitMap.values()).reduce((sum, arr) => sum + arr.length, 0);
          chSummary.textContent = `${chName}（${chTotal}）`;
          chDetails.appendChild(chSummary);

          const chBody = document.createElement('div');
          chBody.className = 'course-tree-chapter-body';

          unitMap.forEach((items, unitName) => {
            const unitDetails = document.createElement('details');
            unitDetails.className = 'course-tree-unit';
            const unitContainsActive = items.some((item) => item.id === activeExId);
            if (isFiltering || unitContainsActive) unitDetails.open = true;

            const unitSummary = document.createElement('summary');
            unitSummary.className = 'course-tree-unit-title';
            unitSummary.textContent = `${unitName}（${items.length}）`;
            unitDetails.appendChild(unitSummary);

            const unitBody = document.createElement('div');
            unitBody.className = 'course-tree-unit-body';
            items.forEach(({ id, c }) => {
              unitBody.appendChild(buildCourseButton(id, c));
            });
            unitDetails.appendChild(unitBody);
            chBody.appendChild(unitDetails);
          });

          chDetails.appendChild(chBody);
          frag.appendChild(chDetails);
        });
        }
      } else {
        // 吉他哈農：維持平鋪列表
        courseOrder.forEach((id) => {
          const c = coursesMap[id] || COURSE_META_FALLBACK[id];
          if (!c) return;
          frag.appendChild(buildCourseButton(id, c));
        });
      }

      elCourseList.appendChild(frag);
    }

    function renderLessonNotes(data) {
      const notesArr = Array.isArray(data.lessonNotes) ? data.lessonNotes : [];
      const hasNotes = notesArr.length > 0;
      if (data.id !== lastLessonNotesCourseId) {
        lastLessonNotesCourseId = data.id;
        lessonNotesOpen = false;
      }

      if (elBtnLessonNotes) {
        elBtnLessonNotes.hidden = !hasNotes;
        elBtnLessonNotes.classList.toggle('is-active', hasNotes && lessonNotesOpen);
        elBtnLessonNotes.setAttribute('aria-expanded', String(hasNotes && lessonNotesOpen));
      }
      if (elBtnQuickNotes) {
        elBtnQuickNotes.hidden = !hasNotes;
        elBtnQuickNotes.classList.toggle('is-active', hasNotes && lessonNotesOpen);
      }

      if (elLessonNotesCard) {
        elLessonNotesCard.hidden = !(hasNotes && lessonNotesOpen);
      }

      if (hasNotes && elLessonNotesTitle) {
        elLessonNotesTitle.textContent = `📖 ${data.code} 課前重點`;
      }

      if (hasNotes && elLessonNotesList) {
        elLessonNotesList.innerHTML = '';
        notesArr.forEach((line) => {
          const li = document.createElement('li');
          li.textContent = line;
          elLessonNotesList.appendChild(li);
        });
      }
    }

    function render(state) {
      const h = state.hanon || { book: 'hanon', exercise: 'ex1', showTab: true, showFretboard: true };
      const data = getActiveData(state);
      const courseKey = `${data.book}:${data.id}`;
      if (anchorCourseKey !== courseKey) {
        anchorCourseKey = courseKey;
        anchorBarIndex = 0;
      } else if (data.bars.length > 0 && anchorBarIndex >= data.bars.length) {
        anchorBarIndex = 0;
      }

      bookButtons.forEach((btn) => {
        const isActive = btn.dataset.book === data.book;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-checked', String(isActive));
      });

      const barCount = data.bars.length || (COURSE_META_FALLBACK[data.id]?.barCount ?? 15);
      const courseLabel = `${data.code} · ${data.title}`;
      if (elSubtitle) {
        elSubtitle.textContent = `${courseLabel}（${barCount} 小節）`;
      }
      if (elCourseCodeBadge) {
        elCourseCodeBadge.textContent = data.code;
      }
      if (elCourseTitleText) {
        elCourseTitleText.textContent = data.title || data.code;
        elCourseTitleText.title = courseLabel;
      }
      if (elCourseBtnLabel) {
        const elCode = elCourseBtnLabel.querySelector('.hanon-course-code');
        const elFull = elCourseBtnLabel.querySelector('.hanon-course-full');
        if (elCode && elFull) {
          elCode.textContent = data.code;
          elFull.textContent = data.title ? ` · ${data.title}` : '';
        }
      }
      if (elBtnCourses) {
        elBtnCourses.title = `目前課程：${courseLabel}（${data.timeSignature} · ${barCount} 小節）· 點擊切換課程`;
      }

      const tabOn = Boolean(h.showTab);
      if (elBtnToggleTab) {
        elBtnToggleTab.classList.toggle('is-active', tabOn);
        elBtnToggleTab.setAttribute('aria-pressed', String(tabOn));
      }
      if (elBtnSidebarTab) {
        elBtnSidebarTab.classList.toggle('is-active', tabOn);
        elBtnSidebarTab.setAttribute('aria-pressed', String(tabOn));
      }
      if (elBtnQuickTab) {
        elBtnQuickTab.classList.toggle('is-active', tabOn);
        elBtnQuickTab.setAttribute('aria-pressed', String(tabOn));
      }
      if (elQuickTabLabel) {
        elQuickTabLabel.textContent = tabOn ? '五線譜 + TAB' : '僅五線譜';
      }

      const fgOn = h.showFingering !== false;
      if (elBtnToggleFingering) {
        elBtnToggleFingering.classList.toggle('is-active', fgOn);
        elBtnToggleFingering.setAttribute('aria-pressed', String(fgOn));
      }
      if (elBtnSidebarFingering) {
        elBtnSidebarFingering.classList.toggle('is-active', fgOn);
        elBtnSidebarFingering.setAttribute('aria-pressed', String(fgOn));
      }

      const fbOn = Boolean(h.showFretboard);
      if (elBtnToggleFb) {
        elBtnToggleFb.classList.toggle('is-active', fbOn);
        elBtnToggleFb.setAttribute('aria-pressed', String(fbOn));
      }
      if (elBtnSidebarFb) {
        elBtnSidebarFb.classList.toggle('is-active', fbOn);
        elBtnSidebarFb.setAttribute('aria-pressed', String(fbOn));
      }
      if (elSidebarFbText) {
        elSidebarFbText.textContent = fbOn ? '指板 開' : '指板 關';
      }
      if (elBtnQuickFb) {
        elBtnQuickFb.classList.toggle('is-active', fbOn);
        elBtnQuickFb.setAttribute('aria-pressed', String(fbOn));
      }
      if (elQuickFbLabel) {
        elQuickFbLabel.textContent = fbOn ? '指板 開' : '指板 關';
      }
      const blankBarOn = Boolean(h.insertBlankBar);
      if (elBtnToggleBlankBar) {
        elBtnToggleBlankBar.classList.toggle('is-active', blankBarOn);
        elBtnToggleBlankBar.setAttribute('aria-pressed', String(blankBarOn));
      }
      const countInOn = h.countIn !== false;
      if (elBtnToggleCountIn) {
        elBtnToggleCountIn.classList.toggle('is-active', countInOn);
        elBtnToggleCountIn.setAttribute('aria-pressed', String(countInOn));
      }
      const playNotesOn = h.playNotes !== false;
      if (elBtnToggleNoteSound) {
        elBtnToggleNoteSound.classList.toggle('is-active', playNotesOn);
        elBtnToggleNoteSound.setAttribute('aria-pressed', String(playNotesOn));
        elBtnToggleNoteSound.innerHTML = playNotesOn ? '<span>🔊 譜音</span>' : '<span>🔇 譜音</span>';
      }
      const scoreThemeId = SCORE_THEMES[h.scoreTheme] ? h.scoreTheme : 'dark-hc';
      const activeScoreTheme = SCORE_THEMES[scoreThemeId];
      if (elScoreCard) {
        elScoreCard.dataset.scoreTheme = scoreThemeId;
      }
      if (elBtnScoreTheme) {
        elBtnScoreTheme.innerHTML = `<span>🎨 ${activeScoreTheme.shortLabel}</span>`;
        elBtnScoreTheme.title = `譜面高對比配色：${activeScoreTheme.name}（點擊切換：深黑／白紙／暖紙）`;
      }
      const curBpr = ['auto', '1', '2', '4'].includes(String(h.barsPerRow)) ? String(h.barsPerRow) : 'auto';
      bprButtons.forEach((btn) => {
        const isActive = btn.dataset.bpr === curBpr;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-checked', String(isActive));
      });

      if (!isHanonPlaying && elScoreStage) {
        elScoreStage.dataset.hanonPhase = 'idle';
        elScoreStage.dataset.hanonBlankBeat = '0';
      }

      const bpmStr = String(state.metronome.bpm);
      if (elBpmValue) {
        elBpmValue.textContent = bpmStr;
      }
      if (elCollapsedBpm) {
        elCollapsedBpm.textContent = bpmStr;
      }
      const sigStr = data.timeSignature || state.metronome.timeSignature || '4/4';
      if (elCollapsedSig) {
        elCollapsedSig.textContent = sigStr;
      }
      if (elSidebarMetroLabel) {
        const syncMap = { straight: '直拍', offbeat: '反拍', dotted: '附點', swing: 'Swing', shuffle: 'Shuffle' };
        const syncLabel = syncMap[state.metronome.syncopation] || '直拍';
        elSidebarMetroLabel.textContent = `${sigStr} · ${syncLabel}`;
      }

      ensureBeatDotsCount(data.beatsPerBar);
      renderLessonNotes(data);
      renderLoopControls(h, barCount);
      renderCourseList(data.id, data.book);
      renderScore(state, data);
      renderFretboard(state, data);
    }

    function updateBlankBanner(beatNum = 0, beatsPerBar = 4) {
      if (!elBlankBanner) return;
      if (!isHanonPlaying || !inBlankBar) {
        elBlankBanner.hidden = true;
        elBlankBanner.textContent = '';
        return;
      }
      const nextBarLabel = `準備接第 ${resumeBarIndex + 1} 小節`;
      const barPrefix = isCountIn
        ? '🔔 預備拍'
        : blankBarsTotal > 1
          ? `⏱ 空小節 ${blankBarIndex + 1} / ${blankBarsTotal}`
          : '⏱ 空小節';
      elBlankBanner.textContent = `${barPrefix} · 第 ${beatNum}/${beatsPerBar} 拍（${nextBarLabel}）`;
      elBlankBanner.hidden = false;
    }

    function stopPlay() {
      isHanonPlaying = false;
      if (playTimer) {
        clearTimeout(playTimer);
        playTimer = null;
      }
      clearOrnamentTimers();
      MetronomeEngine.stopHanonVoices();
      WakeLockManager.syncWakeLock();
      activeNoteIndex = -1;
      activeNoteIndices.clear();
      inBlankBar = false;
      blankTickIndex = -1;
      blankBarIndex = 0;
      blankBarsTotal = 1;
      isCountIn = false;
      resumeNoteIndex = 0;
      completedBarIndex = -1;
      currentBarIndex = anchorBarIndex;
      currentTickInBar = -1;
      resumeBarIndex = 0;
      playingExerciseId = null;
      lastScrolledBarIndex = -1;
      lastScrolledRowIndex = -1;
      if (elBtnPlay) {
        elBtnPlay.classList.remove('is-playing');
        elBtnPlay.setAttribute('aria-pressed', 'false');
      }
      if (elPlayIcon) elPlayIcon.textContent = '▶';
      if (elPlayText) elPlayText.textContent = '開始練習';
      if (elBtnPlayCollapsed) {
        elBtnPlayCollapsed.classList.remove('is-playing');
        elBtnPlayCollapsed.setAttribute('aria-pressed', 'false');
      }
      if (elPlayIconCollapsed) elPlayIconCollapsed.textContent = '▶';
      if (elPlayTextCollapsed) elPlayTextCollapsed.textContent = '開始';
      updateBeatDots(-1, false);
      updateBlankBanner(0, 4);
      if (elScoreStage) {
        elScoreStage.dataset.hanonPhase = 'idle';
        elScoreStage.dataset.hanonBlankBeat = '0';
      }
      render(StateStore.getState());
    }

    function startPlay() {
      stopPlay();
      const initState = StateStore.getState();
      const initData = getActiveData(initState);
      if (!initData.bars.length || !initData.notes.length) {
        return;
      }

      if (MetronomeEngine.isPlaying()) {
        MetronomeEngine.stop();
      }
      MetronomeEngine.unlockFromGesture();
      isHanonPlaying = true;
      WakeLockManager.syncWakeLock();
      playingExerciseId = initState.hanon?.exercise || 'ex1';
      const initLoop = getLoopBounds(initState.hanon, initData.bars.length);
      const startTargetIdx = Math.max(0, Math.min(initData.bars.length - 1, anchorBarIndex));
      const useCountIn = initState.hanon?.countIn !== false;
      if (useCountIn) {
        isCountIn = true;
        inBlankBar = true;
        blankBarIndex = 0;
        blankBarsTotal = 1;
        blankTickIndex = -1;
        currentBarIndex = startTargetIdx;
        currentTickInBar = -1;
        resumeBarIndex = startTargetIdx;
      } else {
        isCountIn = false;
        inBlankBar = false;
        currentBarIndex = startTargetIdx;
        currentTickInBar = -1;
        resumeBarIndex = startTargetIdx;
      }

      if (elBtnPlay) {
        elBtnPlay.classList.add('is-playing');
        elBtnPlay.setAttribute('aria-pressed', 'true');
      }
      if (elPlayIcon) elPlayIcon.textContent = '⏸';
      if (elPlayText) elPlayText.textContent = '暫停練習';
      if (elBtnPlayCollapsed) {
        elBtnPlayCollapsed.classList.add('is-playing');
        elBtnPlayCollapsed.setAttribute('aria-pressed', 'true');
      }
      if (elPlayIconCollapsed) elPlayIconCollapsed.textContent = '⏸';
      if (elPlayTextCollapsed) elPlayTextCollapsed.textContent = '暫停';

      const initTpq = initData.ticksPerQuarter || SUBDIVS_PER_BEAT;
      const initTpb = initData.ticksPerBeat || initTpq;
      let nextTargetPerfMs = performance.now();

      const toMetronomeSubIdx = (tickInBeat, tpb, isCompound) => {
        if (tickInBeat === 0) return 0;
        if (isCompound) {
          // 複拍子(6/8, 9/8, 12/8)：每大拍 = 附點四分音符（tpb=6 或 18），三等分為八分音符
          if (tpb === 6) {
            if (tickInBeat === 2 || tickInBeat === 4) return 2;
            if (tickInBeat === 1 || tickInBeat === 3 || tickInBeat === 5) return 1;
            return -1;
          }
          if (tpb === 18) {
            if (tickInBeat === 6 || tickInBeat === 12) return 2;
            if (tickInBeat === 3 || tickInBeat === 9 || tickInBeat === 15) return 1;
            return -1;
          }
          return -1;
        }
        // 3/8 拍（每拍 = 八分音符，tpb=2 或 6）
        if (tpb === 2) {
          return tickInBeat === 1 ? 2 : -1;
        }
        if (tpb === 6) {
          return tickInBeat === 3 ? 2 : -1;
        }
        // 2/2 拍（alla breve，每主拍 = 二分音符，tpb=8 或 24）
        if (tpb === 8) {
          if (tickInBeat === 2) return 1;
          if (tickInBeat === 4) return 2;
          if (tickInBeat === 6) return 3;
          return -1;
        }
        if (tpb === 24) {
          if (tickInBeat === 6) return 1;
          if (tickInBeat === 12) return 2;
          if (tickInBeat === 18) return 3;
          return -1;
        }
        // 2/4, 3/4, 4/4（每拍 = 四分音符，tpb=4 或 12）
        if (tpb === 4) return tickInBeat;
        if (tpb === 12) {
          if (tickInBeat === 3) return 1;
          if (tickInBeat === 6) return 2;
          if (tickInBeat === 9) return 3;
          return -1;
        }
        return -1;
      };

      const scheduleNextTick = () => {
        if (!isHanonPlaying) return;
        const liveBpm = StateStore.getState().metronome?.bpm || 72;
        const liveTickMs = (60 / liveBpm / initTpb) * 1000;
        nextTargetPerfMs += liveTickMs;
        const now = performance.now();
        if (nextTargetPerfMs < now - liveTickMs) {
          nextTargetPerfMs = now + liveTickMs;
        }
        const delayMs = Math.max(4, nextTargetPerfMs - now);
        playTimer = setTimeout(runTick, delayMs);
      };

      const stepTick = () => {
        const state = StateStore.getState();
        if (
          !isHanonPlaying ||
          state.ui.activeTab !== 'view-hanon' ||
          state.hanon?.exercise !== playingExerciseId
        ) {
          stopPlay();
          return;
        }
        const data = getActiveData(state);
        if (!data.bars.length || !data.notes.length) {
          stopPlay();
          return;
        }
        const tpq = data.ticksPerQuarter || SUBDIVS_PER_BEAT;
        const tpb = data.ticksPerBeat || tpq;
        const isCompound = Boolean(data.isCompoundMeter);
        const insertBlankBar = Boolean(state.hanon?.insertBlankBar);
        const loop = getLoopBounds(state.hanon, data.bars.length);
        const subdivMode = state.metronome?.subdivision || 'quarter';
        const soundMode = state.metronome?.soundMode || 'click';
        const curBpm = state.metronome?.bpm || 72;
        const activeBarObj = data.bars[currentBarIndex] || data.bars[0];
        const barTicks = activeBarObj?.ticksPerBar || data.ticksPerBar || (DEFAULT_TICKS_PER_BAR * (tpq / SUBDIVS_PER_BEAT));
        const blankBarTicks = data.ticksPerBar || (DEFAULT_TICKS_PER_BAR * (tpq / SUBDIVS_PER_BEAT));
        const beatsPerBar = data.beatsPerBar || activeBarObj?.beatsPerBar || 4;
        const getNextBarIdx = (barIdx) => {
          const next = barIdx + 1;
          if (loop.enabled) {
            if (barIdx < loop.startIdx) return next;
            if (next > loop.endIdx || next >= data.bars.length) return loop.startIdx;
            return next;
          }
          return next >= data.bars.length ? 0 : next;
        };

        if (inBlankBar) {
          if (!insertBlankBar && !isCountIn) {
            inBlankBar = false;
            isCountIn = false;
            blankTickIndex = -1;
            blankBarIndex = 0;
            blankBarsTotal = 1;
            updateBlankBanner(0, beatsPerBar);
            currentBarIndex = resumeBarIndex;
            currentTickInBar = 0;
          } else if (blankTickIndex < blankBarTicks - 1) {
            blankTickIndex += 1;
            activeNoteIndex = -1;
            const beatZeroIdx = Math.floor(blankTickIndex / tpb);
            const subZeroIdx = toMetronomeSubIdx(blankTickIndex % tpb, tpb, isCompound);
            const beatNum = beatZeroIdx + 1;
            MetronomeEngine.playSyncedSubdivision(beatZeroIdx, subZeroIdx, subdivMode, soundMode, curBpm);
            if (subZeroIdx === 0) {
              updateBeatDots(beatZeroIdx, true, beatsPerBar);
            }
            updateBlankBanner(beatNum, beatsPerBar);
            if (elScoreStage) {
              elScoreStage.dataset.hanonPhase = 'blank';
              elScoreStage.dataset.hanonBlankBeat = String(beatNum);
            }
            syncScoreHighlights();
            if (blankTickIndex === 0) {
              scrollToBar(resumeBarIndex);
              renderFretboard(state, getActiveData(state, resumeBarIndex));
            }
            return;
          } else if (blankBarIndex < blankBarsTotal - 1) {
            blankBarIndex += 1;
            blankTickIndex = 0;
            activeNoteIndex = -1;
            MetronomeEngine.playSyncedSubdivision(0, 0, subdivMode, soundMode, curBpm);
            updateBeatDots(0, true, beatsPerBar);
            updateBlankBanner(1, beatsPerBar);
            if (elScoreStage) {
              elScoreStage.dataset.hanonPhase = 'blank';
              elScoreStage.dataset.hanonBlankBeat = '1';
            }
            syncScoreHighlights();
            return;
          } else {
            inBlankBar = false;
            isCountIn = false;
            blankTickIndex = -1;
            blankBarIndex = 0;
            blankBarsTotal = 1;
            updateBlankBanner(0, beatsPerBar);
            currentBarIndex = resumeBarIndex;
            currentTickInBar = 0;
          }
        } else if (currentTickInBar >= barTicks - 1) {
          const nextBarIndex = getNextBarIdx(currentBarIndex);
          const isLoopCycleEnd = loop.enabled && currentBarIndex >= loop.endIdx;
          const shouldEnterBlank = insertBlankBar && (!loop.enabled || isLoopCycleEnd);
          if (shouldEnterBlank) {
            completedBarIndex = Math.min(data.bars.length - 1, Math.max(0, currentBarIndex));
            resumeBarIndex = nextBarIndex;
            resumeNoteIndex = data.bars[nextBarIndex]?.startNoteIndex ?? 0;
            blankBarsTotal = loop.enabled
              ? Math.max(1, loop.endIdx - loop.startIdx + 1)
              : 1;
            blankBarIndex = 0;
            isCountIn = false;
            inBlankBar = true;
            blankTickIndex = 0;
            activeNoteIndex = -1;
            activeNoteIndices.clear();
            MetronomeEngine.playSyncedSubdivision(0, 0, subdivMode, soundMode, curBpm);
            updateBeatDots(0, true, beatsPerBar);
            updateBlankBanner(1, beatsPerBar);
            if (elScoreStage) {
              elScoreStage.dataset.hanonPhase = 'blank';
              elScoreStage.dataset.hanonBlankBeat = '1';
            }
            syncScoreHighlights();
            scrollToBar(resumeBarIndex);
            renderFretboard(state, getActiveData(state, resumeBarIndex));
            return;
          }
          currentBarIndex = nextBarIndex;
          currentTickInBar = 0;
        } else {
          currentTickInBar += 1;
        }

        const bar = data.bars[currentBarIndex];
        const fullBarBeats = data.beatsPerBar || bar?.beatsPerBar || 4;
        const fullBarTicks = data.ticksPerBar || (fullBarBeats * tpb);
        const curBarTicks = bar?.ticksPerBar || fullBarTicks;
        // 弱起拍以完整小節尾端對齊，確保任意長度弱起（含複拍子單八分弱起）進入第 1 小節皆準確落於重音第 1 拍
        const virtualTickInFullBar = bar?.isPickup
          ? Math.max(0, fullBarTicks - curBarTicks) + currentTickInBar
          : currentTickInBar;
        const beatZeroIdx = Math.floor(virtualTickInFullBar / tpb);
        const subZeroIdx = toMetronomeSubIdx(virtualTickInFullBar % tpb, tpb, isCompound);
        MetronomeEngine.playSyncedSubdivision(beatZeroIdx, subZeroIdx, subdivMode, soundMode, curBpm);
        if (subZeroIdx === 0) {
          updateBeatDots(beatZeroIdx, false, fullBarBeats);
        }

        const hitNotes = bar.notes.filter((n) => n.startTickInBar === currentTickInBar);
        // 使用 endPlayTickInBar 決定實際發聲與指板亮燈範圍（支援 playDuration 提前消音，且休止符不中斷他聲部延音）
        const soundingNotes = bar.notes.filter(
          (n) => n.startTickInBar <= currentTickInBar && currentTickInBar < (n.endPlayTickInBar ?? n.endTickInBar)
        );
        if (soundingNotes.length > 0) {
          activeNoteIndices = new Set(soundingNotes.map((n) => n.globalIdx));
          activeNoteIndex = (hitNotes[0] || soundingNotes[0]).globalIdx;
        }
        if (hitNotes.length > 0 && state.hanon?.playNotes !== false) {
          // 同一時間、同弦同音的跨聲部事件合併為單次發聲（取較長實際發聲時值，避免重複觸發音訊）
          const mergedPlucks = new Map();
          hitNotes.forEach((hitNote) => {
            if (hitNote.isRest || hitNote.midi === null || hitNote.isTiedContinuation) return;
            let totalPlayTicks = hitNote.playDurationTicks ?? hitNote.durationTicks;
            let cursor = hitNote;
            while (cursor && cursor.tieToNext && cursor.tiedToGlobalIdx >= 0) {
              const nextNt = data.notes[cursor.tiedToGlobalIdx];
              if (!nextNt) break;
              totalPlayTicks += (nextNt.playDurationTicks ?? nextNt.durationTicks);
              cursor = nextNt;
            }
            const pluckKey = `${hitNote.s}-${hitNote.f}`;
            const prev = mergedPlucks.get(pluckKey);
            if (!prev || totalPlayTicks > prev.totalPlayTicks || (!prev.hitNote.ornament && hitNote.ornament)) {
              mergedPlucks.set(pluckKey, { hitNote, totalPlayTicks });
            }
          });
          const liveBpm = StateStore.getState().metronome?.bpm || curBpm || 72;
          const liveTickMs = (60 / liveBpm / tpb) * 1000;
          const arpBuckets = new Map();
          const immediatePlucks = [];
          mergedPlucks.forEach((item) => {
            const arp = item.hitNote.arpeggio;
            if (arp) {
              const key = `${currentTickInBar}::${arp.groupId || 'default'}`;
              if (!arpBuckets.has(key)) arpBuckets.set(key, []);
              arpBuckets.get(key).push(item);
            } else {
              immediatePlucks.push(item);
            }
          });
          immediatePlucks.forEach(({ hitNote, totalPlayTicks }) => {
            scheduleOrnamentedPluck(hitNote, totalPlayTicks, liveTickMs, state, false);
          });
          arpBuckets.forEach((grp) => {
            scheduleArpeggioGroup(grp, liveTickMs, state, false);
          });
        }

        if (elScoreStage) {
          elScoreStage.dataset.hanonPhase = 'score';
          elScoreStage.dataset.hanonBlankBeat = '0';
        }
        syncScoreHighlights();
        scrollToBar(currentBarIndex);
        renderFretboard(state, getActiveData(state, currentBarIndex));
      };

      const runTick = () => {
        if (!isHanonPlaying) return;
        stepTick();
        if (isHanonPlaying) scheduleNextTick();
      };

      runTick();
    }

    function bind() {
      if (elCourseSearch) {
        elCourseSearch.addEventListener('input', () => {
          courseSearchQuery = elCourseSearch.value || '';
          const st = StateStore.getState();
          renderCourseList(st.hanon?.exercise || 'ex1', st.hanon?.book || 'hanon');
        });
      }
      if (elCourseCollapseAll) {
        elCourseCollapseAll.addEventListener('click', () => {
          if (!elCourseList) return;
          elCourseList.querySelectorAll('details.course-tree-unit').forEach((d) => {
            d.open = false;
          });
        });
      }
      bookButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetBook = btn.dataset.book;
          if (!VALID_COURSE_BOOKS.includes(targetBook)) return;
          if (StateStore.getState().hanon?.book === targetBook) {
            // 若點擊已選中的分頁，仍強制重新渲染目錄確保同步
            renderCourseList(StateStore.getState().hanon?.exercise || 'ex1', targetBook);
            return;
          }
          stopPlay();
          const prevSig = StateStore.getState().metronome?.timeSignature;
          inputModule.dispatchAction('SET_HANON_BOOK', targetBook);
          const nextSt = StateStore.getState();
          const nextSig = nextSt.metronome?.timeSignature;
          const bookLabel = BOOK_LABELS[targetBook] || targetBook;
          if (nextSig && nextSig !== prevSig) {
            showToast(`已切換教材：${bookLabel}（節拍器自動切為 ${nextSig} 拍）`);
          } else {
            showToast(`已切換教材：${bookLabel}`);
          }
        });
      });

      bprButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.bpr;
          if (!['auto', '1', '2', '4'].includes(val)) return;
          inputModule.dispatchAction('SET_HANON_BARS_PER_ROW', val);
          const label = val === 'auto' ? '自動' : `${val} 小節／行`;
          showToast(`每行小節數：${label}`);
        });
      });

      elBtnLessonNotes?.addEventListener('click', () => {
        lessonNotesOpen = !lessonNotesOpen;
        renderLessonNotes(getActiveData(StateStore.getState()));
      });

      elBtnLessonNotesClose?.addEventListener('click', () => {
        lessonNotesOpen = false;
        renderLessonNotes(getActiveData(StateStore.getState()));
      });

      elBtnCourses?.addEventListener('click', () => {
        openPopover('hanonCourses');
      });

      elBtnToggleTab?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_TAB');
      });

      elBtnToggleFingering?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_FINGERING');
      });

      elBtnToggleFb?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_FRETBOARD');
      });

      elBtnToggleNoteSound?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_PLAY_NOTES');
        const enabled = StateStore.getState().hanon?.playNotes !== false;
        showToast(enabled ? '音階彈奏聲音：開啟' : '音階彈奏聲音：關閉（僅保留節拍器）');
      });

      elBtnScoreTheme?.addEventListener('click', () => {
        inputModule.dispatchAction('CYCLE_HANON_SCORE_THEME');
        const themeId = StateStore.getState().hanon?.scoreTheme || 'dark-hc';
        const theme = SCORE_THEMES[themeId] || SCORE_THEMES['dark-hc'];
        showToast(`譜面高對比配色：${theme.name}`);
      });

      elBtnToggleBlankBar?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_BLANK_BAR');
        const enabled = Boolean(StateStore.getState().hanon?.insertBlankBar);
        showToast(
          enabled
            ? '已開啟「空小節」：每小節結束後插入 1 小節純節拍器計數'
            : '已關閉「空小節」'
        );
      });

      elBtnToggleCountIn?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_COUNT_IN');
        const enabled = StateStore.getState().hanon?.countIn !== false;
        showToast(
          enabled
            ? '已開啟「預備拍」：按下開始後先數 1 小節預備拍'
            : '已關閉「預備拍」：按下開始立即演奏'
        );
      });

      elBtnLoopToggle?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_LOOP');
        const st = StateStore.getState();
        const enabled = Boolean(st.hanon?.loopEnabled);
        const total = getActiveData(st).bars.length || 17;
        const loop = getLoopBounds(st.hanon, total);
        showToast(
          enabled
            ? `已開啟循環：第 ${loop.startIdx + 1} ～ ${loop.endIdx + 1} 小節`
            : '已關閉區間循環（全曲播放）'
        );
      });

      const handleLoopRangeChange = (changedSide) => {
        const st = StateStore.getState();
        const total = getActiveData(st).bars.length || 17;
        inputModule.dispatchAction('SET_HANON_LOOP_RANGE', {
          startBar: Number(elSelectLoopStart?.value || 1),
          endBar: Number(elSelectLoopEnd?.value || total),
          maxBars: total,
          changed: changedSide
        });
        if (!st.hanon?.loopEnabled) {
          inputModule.dispatchAction('TOGGLE_HANON_LOOP', true);
        }
      };

      elSelectLoopStart?.addEventListener('change', () => handleLoopRangeChange('start'));
      elSelectLoopEnd?.addEventListener('change', () => handleLoopRangeChange('end'));

      elBtnPlay?.addEventListener('click', () => {
        if (isHanonPlaying) stopPlay();
        else startPlay();
      });

      elBtnPlayCollapsed?.addEventListener('click', () => {
        if (isHanonPlaying) stopPlay();
        else startPlay();
      });

      elBtnSidebarToggle?.addEventListener('click', () => {
        const nextCollapsed = !elHanonWorkspace?.classList.contains('is-sidebar-collapsed');
        applyHanonSidebarState(nextCollapsed, { persist: true });
      });

      elBtnSidebarMetro?.addEventListener('click', () => openPopover('metro'));
      elBtnCollapsedMetro?.addEventListener('click', () => openPopover('metro'));

      elBtnSidebarTab?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_TAB');
      });
      elBtnQuickTab?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_TAB');
      });

      elBtnSidebarFingering?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_FINGERING');
      });

      elBtnSidebarFb?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_FRETBOARD');
      });
      elBtnQuickFb?.addEventListener('click', () => {
        inputModule.dispatchAction('TOGGLE_HANON_FRETBOARD');
      });

      elBtnQuickLoop?.addEventListener('click', () => {
        elBtnLoopToggle?.click();
      });
      elBtnQuickNotes?.addEventListener('click', () => {
        elBtnLessonNotes?.click();
      });
      elBtnQuickToolbox?.addEventListener('click', () => openPopover('hanonToolbox'));

      // 初始化套用視譜頁上次記憶的側欄收合狀態
      applyHanonSidebarState(SidebarStateStore.isCollapsed('hanon'), { persist: false });

      bpmButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          inputModule.dispatchAction('NUDGE_METRO_BPM', Number(btn.dataset.bpmDelta));
        });
      });

      elBtnToolbox?.addEventListener('click', () => openPopover('hanonToolbox'));
      elBtnMetroPop?.addEventListener('click', () => openPopover('metro'));
      elBtnToTriads?.addEventListener('click', () => {
        closePopover();
        stopPlay();
        inputModule.dispatchAction('SET_ACTIVE_TAB', 'view-fretboard');
      });
      elBtnToSettings?.addEventListener('click', () => {
        closePopover();
        stopPlay();
        inputModule.dispatchAction('SET_ACTIVE_TAB', 'view-settings');
      });
      elBtnStageToHanon?.addEventListener('click', () => {
        inputModule.dispatchAction('SET_ACTIVE_TAB', 'view-hanon');
      });
    }

    function togglePlay() {
      if (isHanonPlaying) {
        stopPlay();
        return false;
      }
      startPlay();
      return isHanonPlaying;
    }

    function restartIfPlaying() {
      if (isHanonPlaying) {
        startPlay();
      }
    }

    function stepBar(delta = 1) {
      const state = StateStore.getState();
      const data = getActiveData(state);
      const totalBars = data.bars.length;
      if (!totalBars) return null;

      let rangeStart = 0;
      let rangeEnd = totalBars - 1;
      if (isHanonPlaying && state.hanon?.loopEnabled) {
        const loop = getLoopBounds(state.hanon, totalBars);
        rangeStart = loop.startIdx;
        rangeEnd = loop.endIdx;
      }

      const span = rangeEnd - rangeStart + 1;
      const curClamped = Math.max(rangeStart, Math.min(rangeEnd, data.activeBarIndex));
      const nextBarIdx = rangeStart + (((curClamped - rangeStart + delta) % span + span) % span);

      if (isHanonPlaying) {
        currentBarIndex = nextBarIdx;
        currentTickInBar = -1;
        inBlankBar = false;
        blankTickIndex = -1;
        resumeBarIndex = nextBarIdx;
      }

      activeNoteIndex = data.bars[nextBarIdx]?.startNoteIndex ?? 0;
      syncScoreHighlights();
      scrollToBar(nextBarIdx, true);
      renderFretboard(state, getActiveData(state));

      const targetBar = data.bars[nextBarIdx];
      return {
        barNumber: nextBarIdx + 1,
        totalBars,
        minFret: targetBar?.minFret ?? 0,
        maxFret: targetBar?.maxFret ?? 15
      };
    }

    function cycleCourse(delta = 1) {
      const curState = StateStore.getState();
      const curBook = VALID_COURSE_BOOKS.includes(curState.hanon?.book)
        ? curState.hanon.book
        : 'hanon';
      const order = getBookCourseOrder(curBook);
      const curId = curState.hanon?.exercise || order[0] || 'ex1';
      const curIdx = order.indexOf(curId);
      const safeIdx = curIdx >= 0 ? curIdx : 0;
      const nextId = order[(safeIdx + delta + order.length) % order.length];
      stopPlay();
      inputModule.dispatchAction('SET_HANON_EXERCISE', nextId);
      const coursesMap = getCoursesMap(curBook);
      const meta = coursesMap?.[nextId] || COURSE_META_FALLBACK[nextId] || { code: nextId, title: '' };
      return {
        id: nextId,
        code: meta.code,
        title: meta.title
      };
    }

    function getPlaybackState() {
      return {
        isPlaying: isHanonPlaying,
        activeNoteIndex,
        inBlankBar,
        blankTickIndex,
        blankBeat: inBlankBar && blankTickIndex >= 0
          ? Math.floor(blankTickIndex / SUBDIVS_PER_BEAT) + 1
          : 0,
        resumeNoteIndex,
        completedBarIndex,
        currentBarIndex,
        currentTickInBar
      };
    }

    return {
      render,
      renderCourseList,
      bind,
      stopPlay,
      togglePlay,
      restartIfPlaying,
      stepBar,
      cycleCourse,
      isPlaying: () => isHanonPlaying,
      getPlaybackState
    };
  })();

  window.TriadTrainer.HanonModule = HanonModule;
  WakeLockManager.setCondition(() => {
    if (MetronomeEngine.isPlaying() || HanonModule.isPlaying()) return true;
    for (const mod of tabModuleRegistry.values()) {
      if (typeof mod.isAudioActive === 'function' && mod.isAudioActive()) return true;
    }
    return false;
  });

  function init() {
    buildRootSelectorButtons();
    buildProgressionPresetOptions();
    const initialState = StateStore.load();
    CloudSyncAdapter.loadConfig();
    CloudSyncAdapter.subscribeStatus(renderSyncUi);
    MetronomeEngine.onVisualBeat(highlightVisualBeatPad);
    MetronomeEngine.onPlayStateChange(updateMetronomePlayUi);
    MetronomeEngine.onInterrupt((msg) => {
      if (msg) showToast(msg);
    });

    StateStore.subscribe((nextState, changeMeta) => {
      renderApp(nextState);
      if (changeMeta && changeMeta.shouldSync) {
        CloudSyncAdapter.scheduleAutoPush();
      }
    });

    bindEvents();
    HanonModule.bind();
    populateSyncFormFromConfig();
    updateNetworkStatus();
    renderApp(initialState);
    registerServiceWorker();
    initStoragePersistence();

    // iPadOS 獨立 PWA 啟動時主動取得頁面鍵盤焦點，讓藍牙腳踏板無需先點擊螢幕即可送入按鍵
    if (document.body && typeof document.body.focus === 'function') {
      try {
        document.body.focus({ preventScroll: true });
      } catch (_err) {
        document.body.focus();
      }
    }

    // 啟動時若已設定 Token 且在線，背景靜默執行雙向同步
    const syncStatus = CloudSyncAdapter.getStatus();
    if (syncStatus.configured && syncStatus.autoSync && navigator.onLine) {
      CloudSyncAdapter.syncNow({ mode: 'auto', silent: true }).then((res) => {
        if (res.ok && res.action === 'pulled') {
          showToast('已自動從雲端同步最新設定');
        }
      });
    }
  }

  init();
})();
