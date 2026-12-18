// Mel Bay 古典吉他視譜教材資料庫（Phase 1 測試課程：MB-1 ～ MB-2）
// 純前端靜態資料，掛載於 window.MELBAY_COURSES（於 app.js 之前以 defer 載入）
(function (global) {
  'use strict';

  global.MELBAY_COURSES = {
    "mb1": {
      "id": "mb1",
      "book": "melbay",
      "chapter": "Chapter One：C 大調",
      "unit": "P.10 第 1 弦基礎",
      "order": 1,
      "code": "MB-1",
      "title": "第 1 弦基礎視譜與休止符",
      "description": "練習第 1 弦 E、F、G 三音的高音譜表識譜、四分／二分休止符停頓，以及右手食指（i）與中指（m）交替撥弦。",
      "tempoHint": "♩=60~84",
      "timeSignature": "4/4",
      "ticksPerBar": 16,
      "lessonNotes": [
        "第 1 弦開放弦為高音 E（第四間）、第 1 格為 F（第五線，食指按弦）、第 3 格為 G（上加一間，無名指按弦）。",
        "右手請使用食指（i）與中指（m）嚴格交替撥弦，避免同一指連續撥弦。",
        "遇到四分休止符與二分休止符時，可用右手輕觸琴弦消音，確實空出拍子再進入下一音。"
      ],
      "bars": [
        {
          "barNumber": 1,
          "tonicPc": 0,
          "minFret": 0,
          "maxFret": 3,
          "notes": [
            { "s": 1, "f": 0, "fg": "空", "rh": "i", "durationTicks": 4, "noteName": "E", "accidental": "" },
            { "s": 1, "f": 1, "fg": "食", "rh": "m", "durationTicks": 4, "noteName": "F", "accidental": "" },
            { "s": 1, "f": 3, "fg": "無", "rh": "i", "durationTicks": 4, "noteName": "G", "accidental": "" },
            { "s": null, "f": null, "isRest": true, "durationTicks": 4 }
          ]
        },
        {
          "barNumber": 2,
          "tonicPc": 0,
          "minFret": 0,
          "maxFret": 3,
          "notes": [
            { "s": 1, "f": 3, "fg": "無", "rh": "m", "durationTicks": 8, "noteName": "G", "accidental": "" },
            { "s": null, "f": null, "isRest": true, "durationTicks": 8 }
          ]
        },
        {
          "barNumber": 3,
          "tonicPc": 0,
          "minFret": 0,
          "maxFret": 3,
          "notes": [
            { "s": 1, "f": 0, "fg": "空", "rh": "i", "durationTicks": 2, "noteName": "E", "accidental": "" },
            { "s": 1, "f": 1, "fg": "食", "rh": "m", "durationTicks": 2, "noteName": "F", "accidental": "" },
            { "s": 1, "f": 3, "fg": "無", "rh": "i", "durationTicks": 2, "noteName": "G", "accidental": "" },
            { "s": 1, "f": 1, "fg": "食", "rh": "m", "durationTicks": 2, "noteName": "F", "accidental": "" },
            { "s": 1, "f": 0, "fg": "空", "rh": "i", "durationTicks": 4, "noteName": "E", "accidental": "" },
            { "s": null, "f": null, "isRest": true, "durationTicks": 4 }
          ]
        },
        {
          "barNumber": 4,
          "tonicPc": 0,
          "minFret": 0,
          "maxFret": 3,
          "notes": [
            { "s": 1, "f": 3, "fg": "無", "rh": "m", "durationTicks": 4, "noteName": "G", "accidental": "" },
            { "s": 1, "f": 1, "fg": "食", "rh": "i", "durationTicks": 4, "noteName": "F", "accidental": "" },
            { "s": 1, "f": 0, "fg": "空", "rh": "m", "durationTicks": 8, "noteName": "E", "accidental": "" }
          ]
        }
      ]
    },
    "mb2": {
      "id": "mb2",
      "book": "melbay",
      "chapter": "Chapter One：C 大調",
      "unit": "3/4 拍與附點二分音符",
      "order": 2,
      "code": "MB-2",
      "title": "3/4 拍圓舞曲與附點二分音符",
      "description": "體會 3/4 拍「強－弱－弱」三拍子律動與附點二分音符（滿 3 拍），切換本課時節拍器將自動切換為 3/4 拍。",
      "tempoHint": "♩=72~96",
      "timeSignature": "3/4",
      "ticksPerBar": 12,
      "lessonNotes": [
        "本課為 3/4 拍，每小節共 3 拍（12 個十六分音符 tick），請感受第一拍重音的圓舞曲律動。",
        "附點二分音符（空心符頭加右側附點）時值為 3 拍，請讓音色自然延續至整小節結束。",
        "第 2 弦 1 格為 C、第 2 弦 3 格為 D，注意跨弦時手指維持放鬆並保持音色連貫。"
      ],
      "bars": [
        {
          "barNumber": 1,
          "tonicPc": 0,
          "minFret": 0,
          "maxFret": 3,
          "notes": [
            { "s": 1, "f": 0, "fg": "空", "rh": "i", "durationTicks": 4, "noteName": "E", "accidental": "" },
            { "s": 1, "f": 3, "fg": "無", "rh": "m", "durationTicks": 4, "noteName": "G", "accidental": "" },
            { "s": 1, "f": 1, "fg": "食", "rh": "i", "durationTicks": 4, "noteName": "F", "accidental": "" }
          ]
        },
        {
          "barNumber": 2,
          "tonicPc": 0,
          "minFret": 0,
          "maxFret": 3,
          "notes": [
            { "s": 1, "f": 0, "fg": "空", "rh": "m", "durationTicks": 12, "noteName": "E", "accidental": "" }
          ]
        },
        {
          "barNumber": 3,
          "tonicPc": 0,
          "minFret": 0,
          "maxFret": 3,
          "notes": [
            { "s": 2, "f": 1, "fg": "食", "rh": "p", "durationTicks": 4, "noteName": "C", "accidental": "" },
            { "s": 2, "f": 3, "fg": "無", "rh": "i", "durationTicks": 4, "noteName": "D", "accidental": "" },
            { "s": null, "f": null, "isRest": true, "durationTicks": 4 }
          ]
        },
        {
          "barNumber": 4,
          "tonicPc": 0,
          "minFret": 0,
          "maxFret": 3,
          "notes": [
            { "s": 2, "f": 1, "fg": "食", "rh": "p", "durationTicks": 12, "noteName": "C", "accidental": "" }
          ]
        }
      ]
    },
    "melbay-test-polyphony": {
      "id": "melbay-test-polyphony",
      "book": "melbay",
      "chapter": "測試與驗證",
      "unit": "雙聲部／連結線／弱起拍測試",
      "order": 99,
      "code": "MB-TEST",
      "title": "測試：3/4拍 + 弱起 + 雙聲部 + 連結線 + 休止符",
      "description": "驗證擴充版 events 時間軸格式：包含 3/4 拍、第 0 小節弱起拍、低音＋旋律雙聲部同時發聲、跨小節連結線延音與四分休止符。",
      "tempoHint": "♩=72",
      "timeSignature": "3/4",
      "pickupTicks": 4,
      "bpm": 72,
      "events": [
        { "bar": 0, "tick": 0, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "a" },
        { "bar": 1, "tick": 0, "duration": 12, "string": 5, "fret": 3, "pitch": "C3", "rh": "p", "lh": "3" },
        { "bar": 1, "tick": 0, "duration": 4, "string": 1, "fret": 3, "pitch": "G4", "rh": "a", "lh": "4" },
        { "bar": 1, "tick": 4, "duration": 4, "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "lh": "1" },
        { "bar": 1, "tick": 8, "duration": 4, "string": 3, "fret": 0, "pitch": "G3", "rh": "i", "tieToNext": true },
        { "bar": 2, "tick": 0, "duration": 8, "string": 3, "fret": 0, "pitch": "G3" },
        { "bar": 2, "tick": 8, "duration": 4, "isRest": true }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
