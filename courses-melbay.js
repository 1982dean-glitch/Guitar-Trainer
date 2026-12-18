// Mel Bay 古典吉他視譜教材資料庫（Phase 1 測試課程：MB-1 ～ MB-2）
// 純前端靜態資料，掛載於 window.MELBAY_COURSES（於 app.js 之前以 defer 載入）
(function (global) {
  'use strict';

  global.MELBAY_COURSES = {
    "mb1": {
      "id": "mb1",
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
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
