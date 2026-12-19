// Classical 古典吉他視譜教材資料庫
// 純前端靜態資料，掛載於 window.CLASSICAL_COURSES（於 app.js 之前以 defer 載入）
(function (global) {
  'use strict';

  global.CLASSICAL_COURSES = {
    "cl-dp-01": {
      "id": "cl-dp-01",
      "book": "classical",
      "chapter": "DP",
      "unit": "基本音符時值",
      "order": 1,
      "code": "DP-01",
      "title": "全音符（Whole Notes）",
      "timeSignature": "4/4",
      "tempoHint": "Slow",
      "lessonNotes": [
        "全音符佔四拍，慢速數 1、2、3、4。"
      ],
      "events": [
        { "bar": 1, "tick": 0, "duration": 16, "string": 1, "fret": 0, "pitch": "E4", "rh": "i" },
        { "bar": 2, "tick": 0, "duration": 16, "string": 1, "fret": 0, "pitch": "E4", "rh": "m" },
        { "bar": 3, "tick": 0, "duration": 16, "string": 1, "fret": 1, "pitch": "F4", "rh": "i" },
        { "bar": 4, "tick": 0, "duration": 16, "string": 1, "fret": 1, "pitch": "F4", "rh": "m" },
        { "bar": 5, "tick": 0, "duration": 16, "string": 1, "fret": 3, "pitch": "G4", "rh": "i" },
        { "bar": 6, "tick": 0, "duration": 16, "string": 1, "fret": 3, "pitch": "G4", "rh": "m" },
        { "bar": 7, "tick": 0, "duration": 16, "string": 1, "fret": 1, "pitch": "F4", "rh": "i" },
        { "bar": 8, "tick": 0, "duration": 16, "string": 1, "fret": 1, "pitch": "F4", "rh": "m" }
      ]
    },
    "cl-dp-02": {
      "id": "cl-dp-02",
      "book": "classical",
      "chapter": "DP",
      "unit": "基本音符時值",
      "order": 2,
      "code": "DP-02",
      "title": "二分音符（Half Notes）",
      "timeSignature": "4/4",
      "tempoHint": "Slow",
      "lessonNotes": [
        "二分音符佔兩拍，末小節第 3、4 拍休止。"
      ],
      "events": [
        { "bar": 1, "tick": 0, "duration": 8, "string": 1, "fret": 0, "pitch": "E4", "rh": "i" },
        { "bar": 1, "tick": 8, "duration": 8, "string": 1, "fret": 0, "pitch": "E4", "rh": "m" },
        { "bar": 2, "tick": 0, "duration": 8, "string": 1, "fret": 3, "pitch": "G4", "rh": "i" },
        { "bar": 2, "tick": 8, "duration": 8, "string": 1, "fret": 3, "pitch": "G4", "rh": "m" },
        { "bar": 3, "tick": 0, "duration": 8, "string": 1, "fret": 1, "pitch": "F4", "rh": "i" },
        { "bar": 3, "tick": 8, "duration": 8, "string": 1, "fret": 1, "pitch": "F4", "rh": "m" },
        { "bar": 4, "tick": 0, "duration": 8, "string": 1, "fret": 0, "pitch": "E4", "rh": "i" },
        { "bar": 4, "tick": 8, "duration": 8, "isRest": true }
      ]
    },
    "cl-dp-03": {
      "id": "cl-dp-03",
      "book": "classical",
      "chapter": "DP",
      "unit": "基本音符時值",
      "order": 3,
      "code": "DP-03",
      "title": "四分音符（Quarter Notes）",
      "timeSignature": "4/4",
      "lessonNotes": [
        "四分音符佔一拍，末小節第 4 拍休止。"
      ],
      "events": [
        { "bar": 1, "tick": 0, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "i" },
        { "bar": 1, "tick": 4, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "m" },
        { "bar": 1, "tick": 8, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "i" },
        { "bar": 1, "tick": 12, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "m" },
        { "bar": 2, "tick": 0, "duration": 4, "string": 1, "fret": 3, "pitch": "G4", "rh": "i" },
        { "bar": 2, "tick": 4, "duration": 4, "string": 1, "fret": 3, "pitch": "G4", "rh": "m" },
        { "bar": 2, "tick": 8, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "i" },
        { "bar": 2, "tick": 12, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "m" },
        { "bar": 3, "tick": 0, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "i" },
        { "bar": 3, "tick": 4, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "m" },
        { "bar": 3, "tick": 8, "duration": 4, "string": 1, "fret": 3, "pitch": "G4", "rh": "i" },
        { "bar": 3, "tick": 12, "duration": 4, "string": 1, "fret": 3, "pitch": "G4", "rh": "m" },
        { "bar": 4, "tick": 0, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "i" },
        { "bar": 4, "tick": 4, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "m" },
        { "bar": 4, "tick": 8, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "i" },
        { "bar": 4, "tick": 12, "duration": 4, "isRest": true }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
