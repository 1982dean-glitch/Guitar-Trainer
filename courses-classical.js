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
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
