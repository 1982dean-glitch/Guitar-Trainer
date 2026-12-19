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
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      }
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
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "isRest": true
      }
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
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-04": {
    "id": "cl-dp-04",
    "book": "classical",
    "chapter": "DP",
    "unit": "第二弦時值練習",
    "order": 4,
    "code": "DP-04",
    "title": "全音符（Whole Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      }
    ]
  },
  "cl-dp-05": {
    "id": "cl-dp-05",
    "book": "classical",
    "chapter": "DP",
    "unit": "第二弦時值練習",
    "order": 5,
    "code": "DP-05",
    "title": "二分音符（Half Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "isRest": true
      }
    ]
  },
  "cl-dp-06": {
    "id": "cl-dp-06",
    "book": "classical",
    "chapter": "DP",
    "unit": "第二弦時值練習",
    "order": 6,
    "code": "DP-06",
    "title": "四分音符（Quarter Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-07": {
    "id": "cl-dp-07",
    "book": "classical",
    "chapter": "DP",
    "unit": "第三弦與旋律",
    "order": 7,
    "code": "DP-07",
    "title": "第三弦練習（A Study on the Third String）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      }
    ]
  },
  "cl-dp-08": {
    "id": "cl-dp-08",
    "book": "classical",
    "chapter": "DP",
    "unit": "第三弦與旋律",
    "order": 8,
    "code": "DP-08",
    "title": "Sparkling Stella",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      }
    ]
  },
  "cl-dp-09": {
    "id": "cl-dp-09",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法",
    "order": 9,
    "code": "DP-09",
    "title": "右手練習（Right Hand Study）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ],
    "lessonNotes": [
      "反覆練習至熟練。原譜末尾有反覆記號，播放未自動展開。"
    ]
  },
  "cl-dp-10": {
    "id": "cl-dp-10",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法",
    "order": 10,
    "code": "DP-10",
    "title": "右手無名指入門（Introducing the Right Hand Third Finger (a)）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "a"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-11": {
    "id": "cl-dp-11",
    "book": "classical",
    "chapter": "DP",
    "unit": "旋律練習",
    "order": 11,
    "code": "DP-11",
    "title": "The Merry Men",
    "timeSignature": "3/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      }
    ]
  },
  "cl-dp-12": {
    "id": "cl-dp-12",
    "book": "classical",
    "chapter": "DP",
    "unit": "第四弦時值練習",
    "order": 12,
    "code": "DP-12",
    "title": "全音符（Whole Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      }
    ]
  },
  "cl-dp-13": {
    "id": "cl-dp-13",
    "book": "classical",
    "chapter": "DP",
    "unit": "第四弦時值練習",
    "order": 13,
    "code": "DP-13",
    "title": "二分音符（Half Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "isRest": true
      }
    ]
  },
  "cl-dp-14": {
    "id": "cl-dp-14",
    "book": "classical",
    "chapter": "DP",
    "unit": "第四弦時值練習",
    "order": 14,
    "code": "DP-14",
    "title": "四分音符（Quarter Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-15": {
    "id": "cl-dp-15",
    "book": "classical",
    "chapter": "DP",
    "unit": "第五弦時值練習",
    "order": 15,
    "code": "DP-15",
    "title": "全音符（Whole Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      }
    ]
  },
  "cl-dp-16": {
    "id": "cl-dp-16",
    "book": "classical",
    "chapter": "DP",
    "unit": "第五弦時值練習",
    "order": 16,
    "code": "DP-16",
    "title": "二分音符（Half Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "isRest": true
      }
    ]
  },
  "cl-dp-17": {
    "id": "cl-dp-17",
    "book": "classical",
    "chapter": "DP",
    "unit": "第五弦時值練習",
    "order": 17,
    "code": "DP-17",
    "title": "四分音符（Quarter Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-18": {
    "id": "cl-dp-18",
    "book": "classical",
    "chapter": "DP",
    "unit": "第六弦時值練習",
    "order": 18,
    "code": "DP-18",
    "title": "全音符（Whole Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      }
    ]
  },
  "cl-dp-19": {
    "id": "cl-dp-19",
    "book": "classical",
    "chapter": "DP",
    "unit": "第六弦時值練習",
    "order": 19,
    "code": "DP-19",
    "title": "二分音符（Half Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "isRest": true
      }
    ]
  },
  "cl-dp-20": {
    "id": "cl-dp-20",
    "book": "classical",
    "chapter": "DP",
    "unit": "第六弦時值練習",
    "order": 20,
    "code": "DP-20",
    "title": "四分音符（Quarter Notes）",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      }
    ]
  },
  "cl-dp-21": {
    "id": "cl-dp-21",
    "book": "classical",
    "chapter": "DP",
    "unit": "Two Solos",
    "order": 21,
    "code": "DP-21",
    "title": "How Can I Leave Thee",
    "timeSignature": "4/4",
    "tempoHint": "Slow",
    "lessonNotes": [
      "使用第 6、5、4 弦演奏。",
      "先慢練，盡量保持節拍均勻。",
      "左手手指只在必要時才離弦。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      }
    ]
  },
  "cl-dp-22": {
    "id": "cl-dp-22",
    "book": "classical",
    "chapter": "DP",
    "unit": "Two Solos",
    "order": 22,
    "code": "DP-22",
    "title": "Andantino",
    "timeSignature": "4/4",
    "lessonNotes": [
      "使用第 6、5、4 弦演奏。",
      "先慢練，盡量保持節拍均勻。",
      "左手手指只在必要時才離弦。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 17,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 18,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 19,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 20,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-23": {
    "id": "cl-dp-23",
    "code": "DP-23",
    "title": "The First String Waltz",
    "book": "classical",
    "chapter": "DP",
    "unit": "第一把位綜合練習",
    "order": 23,
    "timeSignature": "3/4",
    "lessonNotes": [
      "反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      }
    ]
  },
  "cl-dp-24": {
    "id": "cl-dp-24",
    "code": "DP-24",
    "title": "Sixpence",
    "book": "classical",
    "chapter": "DP",
    "unit": "第一把位綜合練習",
    "order": 24,
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-25": {
    "id": "cl-dp-25",
    "code": "DP-25",
    "title": "A Study Introducing the Pick-up Note",
    "book": "classical",
    "chapter": "DP",
    "unit": "弱起拍與旋律練習",
    "order": 25,
    "timeSignature": "4/4",
    "pickupTicks": 4,
    "lessonNotes": [
      "第 4 拍起奏。",
      "反覆記號未展開。",
      "尾小節補 1 拍靜音"
    ],
    "events": [
      {
        "bar": 0,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 17,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 18,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "rh": "a"
      },
      {
        "bar": 19,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 20,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 21,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 22,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 23,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 24,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 24,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-26": {
    "id": "cl-dp-26",
    "code": "DP-26",
    "title": "Etude",
    "book": "classical",
    "chapter": "DP",
    "unit": "弱起拍與旋律練習",
    "order": 26,
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "a"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-27": {
    "id": "cl-dp-27",
    "code": "DP-27",
    "title": "A Study By Aguado",
    "book": "classical",
    "chapter": "DP",
    "unit": "弱起拍與旋律練習",
    "order": 27,
    "timeSignature": "4/4",
    "bpm": 108,
    "tempoHint": "Moderato",
    "lessonNotes": [
      "依 p 後的橫線繼續使用拇指彈低音。",
      "反覆記號未展開。",
      "拇指延續指示線以文字提示。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      }
    ]
  },
  "cl-dp-28": {
    "id": "cl-dp-28",
    "code": "DP-28",
    "title": "雙音入門練習（Example）",
    "book": "classical",
    "chapter": "DP",
    "unit": "雙音練習",
    "order": 28,
    "timeSignature": "4/4",
    "lessonNotes": [
      "雙音同時彈，食指彈低音、中指彈高音。",
      "× 虛線指示保持左手按弦，必要時才抬指。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-29": {
    "id": "cl-dp-29",
    "code": "DP-29",
    "title": "雙音練習一：附點二分音符",
    "book": "classical",
    "chapter": "DP",
    "unit": "雙音練習",
    "order": 29,
    "timeSignature": "3/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-30": {
    "id": "cl-dp-30",
    "code": "DP-30",
    "title": "雙音練習二：二分音符",
    "book": "classical",
    "chapter": "DP",
    "unit": "雙音練習",
    "order": 30,
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-31": {
    "id": "cl-dp-31",
    "code": "DP-31",
    "title": "雙音練習三：四分音符",
    "book": "classical",
    "chapter": "DP",
    "unit": "雙音練習",
    "order": 31,
    "timeSignature": "4/4",
    "lessonNotes": [
      "上聲部另練 m i m i、m a m a、a m a m。",
      "依 p 後的橫線繼續使用拇指彈低音。",
      "反覆記號未展開。",
      "拇指延續指示線以文字提示。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      }
    ]
  },
  "cl-dp-32": {
    "id": "cl-dp-32",
    "code": "DP-32",
    "title": "Follow the Leader",
    "book": "classical",
    "chapter": "DP",
    "unit": "旋律與雙聲部",
    "order": 32,
    "timeSignature": "4/4",
    "pickupTicks": 12,
    "lessonNotes": [
      "第 2 拍起奏。",
      "Mel Bay",
      "反覆記號未展開。",
      "尾小節補 3 拍靜音",
      "省略與另一聲部重疊的休止符，保留音長及全休止拍"
    ],
    "events": [
      {
        "bar": 0,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 0,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 0,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 17,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 18,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 19,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 19,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 20,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 21,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 22,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 23,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 23,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 24,
        "tick": 4,
        "duration": 12,
        "isRest": true
      }
    ]
  },
  "cl-dp-33": {
    "id": "cl-dp-33",
    "code": "DP-33",
    "title": "Alpine Echoes",
    "book": "classical",
    "chapter": "DP",
    "unit": "旋律與雙聲部",
    "order": 33,
    "timeSignature": "3/4",
    "pickupTicks": 4,
    "lessonNotes": [
      "Mel Bay",
      "尾小節補 1 拍靜音"
    ],
    "events": [
      {
        "bar": 0,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-34": {
    "id": "cl-dp-34",
    "code": "DP-34",
    "title": "Waltz（3/4）",
    "book": "classical",
    "chapter": "DP",
    "unit": "旋律與雙聲部",
    "order": 34,
    "timeSignature": "3/4",
    "lessonNotes": [
      "Mel Bay",
      "原譜 Waltz 依拍號分課。",
      "反覆記號未展開。",
      "省略與另一聲部重疊的休止符，保留音長及全休止拍"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p",
        "lh": "2"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p",
        "lh": "1"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p",
        "lh": "2"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p",
        "lh": "3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      }
    ]
  },
  "cl-dp-35": {
    "id": "cl-dp-35",
    "code": "DP-35",
    "title": "Waltz（4/4）",
    "book": "classical",
    "chapter": "DP",
    "unit": "旋律與雙聲部",
    "order": 35,
    "timeSignature": "4/4",
    "lessonNotes": [
      "原譜 Waltz 依拍號分課。",
      "反覆記號未展開。",
      "省略與另一聲部重疊的休止符，保留音長及全休止拍"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-36": {
    "id": "cl-dp-36",
    "code": "DP-36",
    "title": "A Study",
    "book": "classical",
    "chapter": "DP",
    "unit": "節奏與延音",
    "order": 36,
    "timeSignature": "4/4",
    "lessonNotes": [
      "四組節奏練習依序從第 1、9、17、25 小節開始。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 25,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 26,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 27,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 28,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 29,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 30,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 31,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      }
    ]
  },
  "cl-dp-37": {
    "id": "cl-dp-37",
    "code": "DP-37",
    "title": "The Tie（連結線練習）",
    "book": "classical",
    "chapter": "DP",
    "unit": "節奏與延音",
    "order": 37,
    "timeSignature": "3/4",
    "lessonNotes": [
      "連結線連接同音高的兩音，只彈第一音並持續兩音的總時值。",
      "連結線後的目標音不再撥弦。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "tieToNext": true
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "tieToNext": true
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "tieToNext": true
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "tieToNext": true
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-38": {
    "id": "cl-dp-38",
    "code": "DP-38",
    "title": "The Tie Waltz",
    "book": "classical",
    "chapter": "DP",
    "unit": "節奏與延音",
    "order": 38,
    "timeSignature": "3/4",
    "lessonNotes": [
      "連結線後的目標音不再撥弦。",
      "反覆記號未展開。",
      "省略與另一聲部重疊的休止符，保留音長及全休止拍"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a",
        "lh": "4",
        "tieToNext": true
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a",
        "tieToNext": true
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "tieToNext": true
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "tieToNext": true
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "tieToNext": true
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-39": {
    "id": "cl-dp-39",
    "code": "DP-39",
    "title": "The Chord Waltz",
    "book": "classical",
    "chapter": "DP",
    "unit": "和弦練習",
    "order": 39,
    "timeSignature": "3/4",
    "lessonNotes": [
      "Mel Bay",
      "逐音彈出和弦音後保持按弦，再同時彈奏。",
      "× 虛線指示保持左手按弦，必要時才抬指。",
      "反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p",
        "lh": "3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      }
    ]
  },
  "cl-dp-40": {
    "id": "cl-dp-40",
    "code": "DP-40",
    "title": "The Builder",
    "book": "classical",
    "chapter": "DP",
    "unit": "和弦練習",
    "order": 40,
    "timeSignature": "3/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p",
        "lh": "2"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      }
    ]
  },
  "cl-dp-41": {
    "id": "cl-dp-41",
    "code": "DP-41",
    "title": "Small Chord Etude",
    "book": "classical",
    "chapter": "DP",
    "unit": "和弦練習",
    "order": 41,
    "timeSignature": "4/4",
    "lessonNotes": [
      "第二個和弦以左手食指同時按住 C、F，保持節拍連續。",
      "依斜線逐拍重彈同一和弦"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-42": {
    "id": "cl-dp-42",
    "code": "DP-42",
    "title": "Bass Solo With Chord Accompaniment",
    "book": "classical",
    "chapter": "DP",
    "unit": "低音獨奏與和弦伴奏",
    "order": 42,
    "timeSignature": "3/4",
    "lessonNotes": [
      "符幹向下為低音旋律，用拇指彈並保持三拍；第二、三拍以右手指彈伴奏和弦。",
      "Mel Bay",
      "低音使用右手拇指，和弦用食指、中指及無名指。",
      "省略與另一聲部重疊的休止符，保留音長及全休止拍"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      }
    ]
  },
  "cl-dp-43": {
    "id": "cl-dp-43",
    "code": "DP-43",
    "title": "Little Minuet",
    "book": "classical",
    "chapter": "DP",
    "unit": "低音獨奏與和弦伴奏",
    "order": 43,
    "timeSignature": "3/4",
    "pickupTicks": 4,
    "lessonNotes": [
      "改編自 Carcassi 旋律。",
      "低音使用右手拇指，和弦用食指、中指及無名指。",
      "反覆記號未展開。",
      "尾小節補 1 拍靜音",
      "省略與另一聲部重疊的休止符，保留音長及全休止拍"
    ],
    "events": [
      {
        "bar": 0,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-44": {
    "id": "cl-dp-44",
    "code": "DP-44",
    "title": "Accompaniment Styles",
    "book": "classical",
    "chapter": "DP",
    "unit": "C 大調伴奏型",
    "order": 44,
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆記號未展開。",
      "依斜線逐拍重彈同一和弦"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "chord": "C"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "chord": "F"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "chord": "G7"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "chord": "C"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-45": {
    "id": "cl-dp-45",
    "code": "DP-45",
    "title": "Alternate Basses",
    "book": "classical",
    "chapter": "DP",
    "unit": "C 大調伴奏型",
    "order": 45,
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "chord": "C"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "chord": "F"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "chord": "G7"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "chord": "C"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-46": {
    "id": "cl-dp-46",
    "code": "DP-46",
    "title": "In Three-Four Time",
    "book": "classical",
    "chapter": "DP",
    "unit": "C 大調伴奏型",
    "order": 46,
    "timeSignature": "3/4",
    "lessonNotes": [
      "反覆記號未展開。",
      "依斜線逐拍重彈同一和弦"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "chord": "C"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "chord": "F"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "chord": "G7"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "chord": "C"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "isRest": true
      }
    ]
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
