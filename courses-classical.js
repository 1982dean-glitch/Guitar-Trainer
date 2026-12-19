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
  },
  "cl-dp-47": {
    "id": "cl-dp-47",
    "book": "classical",
    "chapter": "DP",
    "unit": "C 大調與臨時記號",
    "order": 47,
    "code": "DP-47",
    "title": "The C Scale",
    "timeSignature": "4/4",
    "lessonNotes": [
      "C 大調的 E–F、B–C 為半音，其餘相鄰音為全音。"
    ],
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
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "string": 2,
        "fret": 0,
        "pitch": "B3"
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
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "string": 4,
        "fret": 3,
        "pitch": "F3"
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
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      }
    ]
  },
  "cl-dp-48": {
    "id": "cl-dp-48",
    "book": "classical",
    "chapter": "DP",
    "unit": "C 大調與臨時記號",
    "order": 48,
    "code": "DP-48",
    "title": "The Natural",
    "timeSignature": "4/4",
    "lessonNotes": [
      "還原記號取消先前的升降變化。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 1,
        "pitch": "Eb3",
        "accidental": "♭",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "accidental": "♮",
        "lh": "2"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 2,
        "pitch": "C#4",
        "accidental": "♯",
        "lh": "2"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "accidental": "♮",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 4,
        "pitch": "Ab4",
        "accidental": "♭",
        "lh": "2"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "accidental": "♮",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 2,
        "pitch": "F#4",
        "accidental": "♯",
        "lh": "2"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "accidental": "♮",
        "lh": "1"
      }
    ]
  },
  "cl-dp-49": {
    "id": "cl-dp-49",
    "book": "classical",
    "chapter": "DP",
    "unit": "雙聲部練習",
    "order": 49,
    "code": "DP-49",
    "title": "Minuetto",
    "timeSignature": "3/4",
    "pickupTicks": 4,
    "endingTicks": 8,
    "tempoHint": "Moderato",
    "lessonNotes": [
      "Gebaur，作品 10，Mel Bay 改編。",
      "符幹朝下的低音用右手拇指彈奏。"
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
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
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
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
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
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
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
        "string": 5,
        "fret": 0,
        "pitch": "A2",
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
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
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
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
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
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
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
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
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
        "bar": 6,
        "tick": 0,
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
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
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
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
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
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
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
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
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
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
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
        "isRest": true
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
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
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
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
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
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 0,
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
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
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
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 8,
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
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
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
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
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
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 19,
        "tick": 0,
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
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 19,
        "tick": 4,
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
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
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
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 4,
        "pitch": "F#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 24,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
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
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 26,
        "tick": 0,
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
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 32,
        "tick": 4,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-50": {
    "id": "cl-dp-50",
    "book": "classical",
    "chapter": "DP",
    "unit": "雙聲部練習",
    "order": 50,
    "code": "DP-50",
    "title": "Dawn",
    "timeSignature": "3/4",
    "pickupTicks": 4,
    "endingTicks": 8,
    "tempoHint": "Moderato",
    "lessonNotes": [
      "Mazas–Bay。",
      "符幹朝下的低音用右手拇指彈奏。"
    ],
    "events": [
      {
        "bar": 0,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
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
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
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
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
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
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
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
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "i"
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
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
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
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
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
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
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
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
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
        "bar": 8,
        "tick": 8,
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
        "string": 3,
        "fret": 0,
        "pitch": "G3",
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
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 0,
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
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 4,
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
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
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
        "fret": 3,
        "pitch": "F3",
        "rh": "m"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "i"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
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
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 3,
        "pitch": "Bb3",
        "accidental": "♭",
        "rh": "i"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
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
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 3,
        "pitch": "Bb3",
        "rh": "p"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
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
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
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
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 15,
        "tick": 8,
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
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "a"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 17,
        "tick": 8,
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
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "m",
        "tieToNext": true
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "rh": "p"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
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
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "rh": "p"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 24,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 24,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 3,
        "pitch": "Bb3",
        "accidental": "♭"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 3,
        "pitch": "Bb3",
        "rh": "p"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      }
    ]
  },
  "cl-dp-51": {
    "id": "cl-dp-51",
    "book": "classical",
    "chapter": "DP",
    "unit": "八分音符",
    "order": 51,
    "code": "DP-51",
    "title": "The Scale In Eighth Notes",
    "timeSignature": "4/4",
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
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
        "isRest": true
      }
    ]
  },
  "cl-dp-52": {
    "id": "cl-dp-52",
    "book": "classical",
    "chapter": "DP",
    "unit": "八分音符",
    "order": 52,
    "code": "DP-52",
    "title": "A Daily Scale Study",
    "timeSignature": "4/4",
    "lessonNotes": [
      "從慢速開始，逐步增至中速，每日練習。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 3,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 4,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 4,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 4,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 5,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 2,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 6,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 8,
        "tick": 6,
        "duration": 2,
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
        "tick": 12,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 9,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 9,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 9,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 9,
        "tick": 14,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 10,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 10,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 10,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 10,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 11,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 11,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 11,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 11,
        "tick": 14,
        "duration": 2,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 12,
        "tick": 2,
        "duration": 2,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 12,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 12,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 12,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 13,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 13,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 13,
        "tick": 10,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 13,
        "tick": 14,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 14,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 14,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 15,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 15,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 15,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 15,
        "tick": 14,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 16,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-53": {
    "id": "cl-dp-53",
    "book": "classical",
    "chapter": "DP",
    "unit": "八分音符",
    "order": 53,
    "code": "DP-53",
    "title": "A Study In Eights",
    "timeSignature": "4/4",
    "lessonNotes": [
      "第 7 小節拇指延續線。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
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
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 10,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 10,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 10,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 11,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 11,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 11,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 12,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      }
    ]
  },
  "cl-dp-54": {
    "id": "cl-dp-54",
    "book": "classical",
    "chapter": "DP",
    "unit": "A 小調音階",
    "order": 54,
    "code": "DP-54",
    "title": "The A Minor Scale — Natural (Pure)",
    "timeSignature": "4/4",
    "tonicPc": 9,
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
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
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      }
    ]
  },
  "cl-dp-55": {
    "id": "cl-dp-55",
    "book": "classical",
    "chapter": "DP",
    "unit": "A 小調音階",
    "order": 55,
    "code": "DP-55",
    "title": "The A Minor Scale — Harmonic",
    "timeSignature": "4/4",
    "tonicPc": 9,
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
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
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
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
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      }
    ]
  },
  "cl-dp-56": {
    "id": "cl-dp-56",
    "book": "classical",
    "chapter": "DP",
    "unit": "A 小調音階",
    "order": 56,
    "code": "DP-56",
    "title": "The A Minor Scale — Melodic",
    "timeSignature": "4/4",
    "tonicPc": 9,
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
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
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 4,
        "pitch": "F#3",
        "accidental": "♯"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "accidental": "♮"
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
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      }
    ]
  },
  "cl-dp-57": {
    "id": "cl-dp-57",
    "book": "classical",
    "chapter": "DP",
    "unit": "A 小調音階",
    "order": 57,
    "code": "DP-57",
    "title": "A Visit to the Relatives",
    "timeSignature": "4/4",
    "tonicPc": 9,
    "lessonNotes": [
      "第 1 小節 A 和聲小調，第 9 小節 A 旋律小調，第 17 小節轉 C 大調。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 4,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "G#4",
        "accidental": "♯"
      },
      {
        "bar": 4,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "G#4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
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
        "duration": 2,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 5,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "G#4",
        "accidental": "♯"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "G#4"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 6,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 6,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 8,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 2,
        "string": 6,
        "fret": 4,
        "pitch": "G#2",
        "accidental": "♯"
      },
      {
        "bar": 8,
        "tick": 14,
        "duration": 2,
        "string": 6,
        "fret": 4,
        "pitch": "G#2"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 9,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 9,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 9,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 9,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "F#3",
        "accidental": "♯"
      },
      {
        "bar": 10,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "F#3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 10,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 10,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 11,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 2,
        "string": 1,
        "fret": 2,
        "pitch": "F#4",
        "accidental": "♯"
      },
      {
        "bar": 12,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 2,
        "pitch": "F#4"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "G#4",
        "accidental": "♯"
      },
      {
        "bar": 12,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "G#4"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 2,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 13,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "accidental": "♮"
      },
      {
        "bar": 13,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "accidental": "♮"
      },
      {
        "bar": 13,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 13,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 14,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 14,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 14,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮"
      },
      {
        "bar": 15,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "accidental": "♮"
      },
      {
        "bar": 15,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 15,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 16,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 16,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "accidental": "♮"
      },
      {
        "bar": 16,
        "tick": 14,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 17,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 17,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 17,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 17,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 17,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 18,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 18,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 18,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 18,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 18,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 19,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 19,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 19,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 19,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 19,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 20,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 20,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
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
  "cl-dp-58": {
    "id": "cl-dp-58",
    "book": "classical",
    "chapter": "DP",
    "unit": "A 小調伴奏",
    "order": 58,
    "code": "DP-58",
    "title": "Accompaniment Styles in A Minor — 基本伴奏",
    "timeSignature": "4/4",
    "tonicPc": 9,
    "lessonNotes": [
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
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
        "fret": 2,
        "pitch": "A3"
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
        "fret": 2,
        "pitch": "A3"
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
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "chord": "Dm"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 0,
        "pitch": "E2",
        "chord": "E7"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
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
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "fret": 1,
        "pitch": "G#3"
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
        "fret": 0,
        "pitch": "E4"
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
        "fret": 1,
        "pitch": "G#3"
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
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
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
        "fret": 2,
        "pitch": "A3"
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
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-59": {
    "id": "cl-dp-59",
    "book": "classical",
    "chapter": "DP",
    "unit": "A 小調伴奏",
    "order": 59,
    "code": "DP-59",
    "title": "Accompaniment Styles in A Minor — 交替低音",
    "timeSignature": "4/4",
    "tonicPc": 9,
    "lessonNotes": [
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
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
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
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
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "chord": "Dm"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 0,
        "pitch": "A2"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 0,
        "pitch": "E2",
        "chord": "E7"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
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
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "fret": 1,
        "pitch": "G#3"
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
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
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
        "fret": 2,
        "pitch": "A3"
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
        "fret": 2,
        "pitch": "A3"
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
        "isRest": true
      }
    ]
  },
  "cl-dp-60": {
    "id": "cl-dp-60",
    "book": "classical",
    "chapter": "DP",
    "unit": "A 小調伴奏",
    "order": 60,
    "code": "DP-60",
    "title": "Accompaniment Styles in A Minor — 3/4",
    "timeSignature": "3/4",
    "tonicPc": 9,
    "lessonNotes": [
      "末小節琶音線以和弦齊奏呈現。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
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
        "fret": 2,
        "pitch": "A3"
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
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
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
        "fret": 2,
        "pitch": "A3"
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
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "chord": "Dm"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 0,
        "pitch": "A2"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 3,
        "pitch": "D4"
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
        "fret": 0,
        "pitch": "E2",
        "chord": "E7"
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
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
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
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "fret": 1,
        "pitch": "G#3"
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
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "chord": "E7"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "fret": 1,
        "pitch": "G#3"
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
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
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
        "fret": 2,
        "pitch": "A3"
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
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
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
  "cl-dp-61": {
    "id": "cl-dp-61",
    "book": "classical",
    "chapter": "DP",
    "unit": "A 小調伴奏",
    "order": 61,
    "code": "DP-61",
    "title": "Etude（A 小調）",
    "timeSignature": "4/4",
    "tonicPc": 9,
    "lessonNotes": [
      "保持指定和弦指型，以和弦內的音彈奏旋律。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "chord": "E7"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 4,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 4,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 5,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 6,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 8,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 8,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 9,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 9,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 10,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "chord": "Dm"
      },
      {
        "bar": 11,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 11,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 11,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 12,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 12,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 12,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 12,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
      },
      {
        "bar": 13,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 13,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "chord": "E7"
      },
      {
        "bar": 14,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
      },
      {
        "bar": 15,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 15,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2",
        "chord": "E7"
      },
      {
        "bar": 15,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 15,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 15,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "chord": "Am"
      },
      {
        "bar": 16,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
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
        "isRest": true
      }
    ]
  },
  "cl-dp-62": {
    "id": "cl-dp-62",
    "book": "classical",
    "chapter": "DP",
    "unit": "Carulli",
    "order": 62,
    "code": "DP-62",
    "title": "Waltz（Carulli）",
    "timeSignature": "3/4",
    "lessonNotes": [
      "Carulli",
      "力度 f、p、mf：首段強弱對比，後段中強與弱奏交替。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0",
        "rh": "i"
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
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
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
        "fret": 0,
        "pitch": "B3"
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
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "a",
        "lh": "4"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0",
        "rh": "i"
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
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "lh": "0"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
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
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m",
        "lh": "2"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3",
        "rh": "p"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0",
        "rh": "a"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1",
        "rh": "m"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0",
        "rh": "i"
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
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "lh": "0"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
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
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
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
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "a",
        "lh": "4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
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
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "lh": "0"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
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
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "lh": "3"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3",
        "rh": "p"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "4"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "lh": "2"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "4"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "bar": 19,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "lh": "0"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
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
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "4"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "lh": "2"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "4"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a",
        "lh": "1"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "lh": "0"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3",
        "rh": "p"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "4"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "lh": "2"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "4"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "lh": "0"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "4"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "lh": "2"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "4"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a",
        "lh": "1"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "lh": "0"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "lh": "0"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3",
        "rh": "p"
      },
      {
        "bar": 32,
        "tick": 8,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 33,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 33,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 33,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 33,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 34,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 34,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 34,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 34,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 35,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 35,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 35,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 35,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 36,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 36,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 36,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 36,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 37,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 37,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 37,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 37,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 38,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 38,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 38,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 38,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 39,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 39,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 39,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 39,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 40,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 40,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 40,
        "tick": 8,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 41,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 41,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 41,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 41,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 42,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 42,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 42,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 42,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 43,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 43,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 43,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 43,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 44,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 44,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 44,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 44,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 45,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 45,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 45,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 45,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 46,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 46,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 46,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 46,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 47,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "4"
      },
      {
        "bar": 47,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 47,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 47,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "lh": "0"
      },
      {
        "bar": 48,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 48,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 48,
        "tick": 8,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 49,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 49,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2",
        "rh": "p"
      },
      {
        "bar": 49,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 49,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 50,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 50,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 50,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 50,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 51,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 51,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 51,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 51,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 52,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 52,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 52,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 52,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 53,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 53,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 53,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 53,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 54,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 54,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 54,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 54,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 55,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 55,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 55,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 55,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 56,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 56,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 56,
        "tick": 8,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 57,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 57,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 57,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 57,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 58,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 58,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 58,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 58,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 59,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 59,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 59,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 59,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 60,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 60,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 60,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 60,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 61,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 61,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 61,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 61,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 62,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 62,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 62,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 62,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "lh": "0"
      },
      {
        "bar": 63,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 63,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 63,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 63,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 64,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 64,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 64,
        "tick": 8,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-63": {
    "id": "cl-dp-63",
    "book": "classical",
    "chapter": "DP",
    "unit": "雙聲部樂曲",
    "order": 63,
    "code": "DP-63",
    "title": "Playtime",
    "timeSignature": "3/4",
    "pickupTicks": 4,
    "endingTicks": 8,
    "tempoHint": "Moderato",
    "lessonNotes": [
      "Pleyel，Mel Bay 改編。"
    ],
    "events": [
      {
        "bar": 0,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "lh": "2"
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
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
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
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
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
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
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
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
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
        "string": 6,
        "fret": 0,
        "pitch": "E2"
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
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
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
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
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
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "string": 4,
        "fret": 3,
        "pitch": "F3"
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
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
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
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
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
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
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
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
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
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "bar": 9,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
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
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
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
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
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
        "string": 6,
        "fret": 3,
        "pitch": "G2"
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
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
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
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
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
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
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
        "string": 2,
        "fret": 0,
        "pitch": "B3"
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
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 4,
        "pitch": "C#3",
        "accidental": "♯"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "string": 4,
        "fret": 4,
        "pitch": "F#3",
        "accidental": "♯"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "accidental": "♮"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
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
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 1,
        "pitch": "F2"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 32,
        "tick": 4,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-64": {
    "id": "cl-dp-64",
    "book": "classical",
    "chapter": "DP",
    "unit": "雙聲部樂曲",
    "order": 64,
    "code": "DP-64",
    "title": "Balkan Nights",
    "timeSignature": "3/4",
    "tonicPc": 9,
    "pickupTicks": 4,
    "endingTicks": 8,
    "tempoHint": "Moderato",
    "lessonNotes": [
      "Mel Bay"
    ],
    "events": [
      {
        "bar": 0,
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
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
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
        "fret": 3,
        "pitch": "D4",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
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
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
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
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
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
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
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
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "isRest": true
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
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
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
        "fret": 2,
        "pitch": "A3"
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
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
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
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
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
        "bar": 15,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "p"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 2,
        "pitch": "C#4",
        "accidental": "♯"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮",
        "rh": "p"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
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
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "1"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 4,
        "pitch": "C#3",
        "accidental": "♯",
        "lh": "2"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "lh": "4"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "1"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 2,
        "pitch": "C#4",
        "accidental": "♯"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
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
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "1"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 4,
        "pitch": "C#3",
        "accidental": "♯",
        "lh": "2"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "lh": "4"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 25,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 26,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 12,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 29,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 30,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 32,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 32,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 32,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 33,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 33,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 33,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 33,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 34,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 34,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 34,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 34,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 35,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 35,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 35,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 35,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 36,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 36,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 36,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 36,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 36,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 36,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 37,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 37,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 37,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 37,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 38,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 38,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 38,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 38,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 39,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 39,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 39,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 40,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 40,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 40,
        "tick": 4,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 40,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 41,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 41,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 41,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 41,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 42,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 42,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 42,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 42,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 43,
        "tick": 0,
        "duration": 12,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 43,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 43,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 43,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 44,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 44,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 44,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 44,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 44,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 44,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 45,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 45,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 45,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 45,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 46,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 46,
        "tick": 0,
        "duration": 12,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 46,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 46,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 47,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 47,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 47,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 48,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 48,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 48,
        "tick": 4,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-65": {
    "id": "cl-dp-65",
    "book": "classical",
    "chapter": "DP",
    "unit": "旋律小調與雙聲部",
    "order": 65,
    "code": "DP-65",
    "title": "A Daily Scale Study in A Minor",
    "timeSignature": "4/4",
    "tonicPc": 9,
    "lessonNotes": [
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "F#3",
        "accidental": "♯"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "accidental": "♮",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 2,
        "tick": 14,
        "duration": 2,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "F#3",
        "accidental": "♯"
      },
      {
        "bar": 3,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 4,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮"
      },
      {
        "bar": 4,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "accidental": "♮"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 4,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 4,
        "tick": 14,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 5,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "F#3",
        "accidental": "♯"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 5,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "accidental": "♮"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "accidental": "♮"
      },
      {
        "bar": 6,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 2,
        "pitch": "F#4",
        "accidental": "♯"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "G#4",
        "accidental": "♯"
      },
      {
        "bar": 7,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 2,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 8,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "accidental": "♮"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "accidental": "♮"
      },
      {
        "bar": 8,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-66": {
    "id": "cl-dp-66",
    "book": "classical",
    "chapter": "DP",
    "unit": "旋律小調與雙聲部",
    "order": 66,
    "code": "DP-66",
    "title": "Rain Drops",
    "timeSignature": "4/4",
    "lessonNotes": [
      "Mel Bay",
      "第 7、15 小節第 4 拍的 B3 共用符頭，只彈一次並維持一拍。",
      "共用符頭的雙符幹以單一事件表示。第 4、12 小節省略與另一聲部重疊的休止。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p",
        "lh": "2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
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
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3",
        "rh": "p"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "rh": "p",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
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
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 2,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 2,
        "pitch": "B2",
        "lh": "2"
      },
      {
        "bar": 4,
        "tick": 2,
        "duration": 2,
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
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "4"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 4,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 5,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 5,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 6,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 6,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 6,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "4"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 8,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "string": 4,
        "fret": 2,
        "pitch": "E3"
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
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 9,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "lh": "2"
      },
      {
        "bar": 9,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "bar": 9,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 9,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 10,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 10,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 10,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "4"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 11,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 11,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 11,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 11,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 11,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "2"
      },
      {
        "bar": 12,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "F#3",
        "accidental": "♯",
        "lh": "4"
      },
      {
        "bar": 12,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "accidental": "♮"
      },
      {
        "bar": 12,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 12,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 12,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "lh": "2"
      },
      {
        "bar": 13,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 13,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 13,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "4"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 13,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 14,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 14,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 14,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 14,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 15,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "lh": "2"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 15,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 15,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "bar": 15,
        "tick": 14,
        "duration": 2,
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
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-67": {
    "id": "cl-dp-67",
    "book": "classical",
    "chapter": "DP",
    "unit": "旋律小調與雙聲部",
    "order": 67,
    "code": "DP-67",
    "title": "Cradle Song",
    "timeSignature": "3/4",
    "pickupTicks": 4,
    "endingTicks": 8,
    "tempoHint": "Andante",
    "lessonNotes": [
      "Johannes Brahms，Mel Bay 改編。"
    ],
    "events": [
      {
        "bar": 0,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 0,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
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
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "string": 2,
        "fret": 0,
        "pitch": "B3"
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
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "bar": 4,
        "tick": 0,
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
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 4,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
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
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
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
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 8,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 9,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 9,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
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
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 8,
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
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 12,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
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
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 16,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 17,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 18,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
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
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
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
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 20,
        "tick": 10,
        "duration": 2,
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
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 21,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 22,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 22,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 23,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 23,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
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
        "tick": 4,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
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
        "fret": 3,
        "pitch": "F3"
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
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 24,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 25,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 25,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 25,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 26,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 26,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 26,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 27,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 27,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 27,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 28,
        "tick": 0,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 28,
        "tick": 4,
        "duration": 4,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 28,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 28,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 29,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 29,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 29,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 30,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 30,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 30,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 31,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 31,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 31,
        "tick": 8,
        "duration": 4,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 32,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      }
    ]
  },
  "cl-dp-68": {
    "id": "cl-dp-68",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手與手指獨立練習",
    "order": 68,
    "code": "DP-68",
    "title": "Right Hand Study",
    "timeSignature": "4/4",
    "lessonNotes": [
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 3,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 4,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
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
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 5,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 6,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 7,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 8,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-69": {
    "id": "cl-dp-69",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手與手指獨立練習",
    "order": 69,
    "code": "DP-69",
    "title": "Finger Gymnastics — 第 1 弦",
    "timeSignature": "4/4",
    "lessonNotes": [
      "訓練手指獨立性與把位。另練 m i m i、m a m a、a m a m。",
      "× 虛線指示食指持續按弦。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "Ab4",
        "accidental": "♭",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "Ab4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "Ab4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 1,
        "fret": 4,
        "pitch": "Ab4",
        "rh": "m",
        "lh": "4"
      }
    ]
  },
  "cl-dp-70": {
    "id": "cl-dp-70",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手與手指獨立練習",
    "order": 70,
    "code": "DP-70",
    "title": "Finger Gymnastics — 第 2 弦",
    "timeSignature": "4/4",
    "lessonNotes": [
      "訓練手指獨立性與把位。另練 m i m i、m a m a、a m a m。",
      "× 虛線指示食指持續按弦。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 4,
        "pitch": "Eb4",
        "accidental": "♭",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 4,
        "pitch": "Eb4",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 4,
        "pitch": "Eb4",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 4,
        "pitch": "Eb4",
        "lh": "4"
      }
    ]
  },
  "cl-dp-71": {
    "id": "cl-dp-71",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手與手指獨立練習",
    "order": 71,
    "code": "DP-71",
    "title": "Finger Gymnastics — 第 3 弦",
    "timeSignature": "4/4",
    "lessonNotes": [
      "訓練手指獨立性與把位。另練 m i m i、m a m a、a m a m。",
      "× 虛線指示食指持續按弦。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 4,
        "pitch": "B3",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 3,
        "fret": 3,
        "pitch": "A#3",
        "accidental": "♯",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 4,
        "pitch": "B3",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 4,
        "pitch": "B3",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 3,
        "fret": 3,
        "pitch": "A#3",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 4,
        "pitch": "B3",
        "lh": "4"
      }
    ]
  },
  "cl-dp-72": {
    "id": "cl-dp-72",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手與手指獨立練習",
    "order": 72,
    "code": "DP-72",
    "title": "Finger Gymnastics — 第 4 弦",
    "timeSignature": "4/4",
    "lessonNotes": [
      "訓練手指獨立性與把位。另練 m i m i、m a m a、a m a m。",
      "× 虛線指示食指持續按弦。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 1,
        "pitch": "Eb3",
        "accidental": "♭",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "Gb3",
        "accidental": "♭",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "Gb3",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 1,
        "pitch": "Eb3",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "Gb3",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 4,
        "pitch": "Gb3",
        "lh": "4"
      }
    ]
  },
  "cl-dp-73": {
    "id": "cl-dp-73",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手與手指獨立練習",
    "order": 73,
    "code": "DP-73",
    "title": "Finger Gymnastics — 第 5 弦",
    "timeSignature": "4/4",
    "lessonNotes": [
      "訓練手指獨立性與把位。另練 m i m i、m a m a、a m a m。",
      "× 虛線指示食指持續按弦。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 5,
        "fret": 1,
        "pitch": "Bb2",
        "accidental": "♭",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 5,
        "fret": 4,
        "pitch": "Db3",
        "accidental": "♭",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 5,
        "fret": 4,
        "pitch": "Db3",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 1,
        "pitch": "Bb2",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 5,
        "fret": 4,
        "pitch": "Db3",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 5,
        "fret": 4,
        "pitch": "Db3",
        "lh": "4"
      }
    ]
  },
  "cl-dp-74": {
    "id": "cl-dp-74",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手與手指獨立練習",
    "order": 74,
    "code": "DP-74",
    "title": "Finger Gymnastics — 第 6 弦",
    "timeSignature": "4/4",
    "lessonNotes": [
      "訓練手指獨立性與把位。另練 m i m i、m a m a、a m a m。",
      "× 虛線指示食指持續按弦。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 6,
        "fret": 4,
        "pitch": "Ab2",
        "accidental": "♭",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 6,
        "fret": 4,
        "pitch": "Ab2",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 1,
        "pitch": "F2",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 6,
        "fret": 4,
        "pitch": "Ab2",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 6,
        "fret": 4,
        "pitch": "Ab2",
        "lh": "4"
      }
    ]
  },
  "cl-dp-75": {
    "id": "cl-dp-75",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手與手指獨立練習",
    "order": 75,
    "code": "DP-75",
    "title": "The Blue Tail Fly",
    "timeSignature": "4/4",
    "lessonNotes": [
      "Mel Bay 改編。"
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
        "duration": 16,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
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
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "string": 2,
        "fret": 3,
        "pitch": "D4"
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
        "duration": 16,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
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
        "duration": 8,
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
        "string": 5,
        "fret": 3,
        "pitch": "C3"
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
        "string": 2,
        "fret": 3,
        "pitch": "D4"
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
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "fret": 3,
        "pitch": "D4"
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
        "duration": 16,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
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
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "bar": 9,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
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
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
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
        "bar": 10,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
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
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 12,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 12,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "string": 1,
        "fret": 0,
        "pitch": "E4"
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
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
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
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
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
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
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
        "duration": 12,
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
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "cl-dp-76": {
    "id": "cl-dp-76",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法與樂曲",
    "order": 76,
    "code": "DP-76",
    "title": "Right Hand Studies — i m i",
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆練習至熟練。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      }
    ]
  },
  "cl-dp-77": {
    "id": "cl-dp-77",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法與樂曲",
    "order": 77,
    "code": "DP-77",
    "title": "Right Hand Studies — m i m",
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆練習至熟練。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      }
    ]
  },
  "cl-dp-78": {
    "id": "cl-dp-78",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法與樂曲",
    "order": 78,
    "code": "DP-78",
    "title": "Right Hand Studies — m a m",
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆練習至熟練。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      }
    ]
  },
  "cl-dp-79": {
    "id": "cl-dp-79",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法與樂曲",
    "order": 79,
    "code": "DP-79",
    "title": "Right Hand Studies — a m a",
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆練習至熟練。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      }
    ]
  },
  "cl-dp-80": {
    "id": "cl-dp-80",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法與樂曲",
    "order": 80,
    "code": "DP-80",
    "title": "Right Hand Studies — i m a",
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆練習至熟練。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      }
    ]
  },
  "cl-dp-81": {
    "id": "cl-dp-81",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法與樂曲",
    "order": 81,
    "code": "DP-81",
    "title": "Right Hand Studies — a m i",
    "timeSignature": "4/4",
    "lessonNotes": [
      "反覆練習至熟練。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      }
    ]
  },
  "cl-dp-82": {
    "id": "cl-dp-82",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法與樂曲",
    "order": 82,
    "code": "DP-82",
    "title": "Italian Air",
    "timeSignature": "4/4",
    "pickupTicks": 8,
    "endingTicks": 8,
    "tempoHint": "Andantino",
    "lessonNotes": [
      "Carcassi",
      "開頭兩拍為弱起。第一行末兩拍與第二行開頭兩拍合成第 4 小節，末小節兩拍。",
      "普通反覆記號未展開。"
    ],
    "events": [
      {
        "bar": 0,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 0,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "lh": "2"
      },
      {
        "bar": 0,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 0,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 0,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 0,
        "tick": 6,
        "duration": 2,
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
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 1,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 2,
        "tick": 6,
        "duration": 2,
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
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
      },
      {
        "bar": 2,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 2,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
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
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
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
        "bar": 3,
        "tick": 12,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 3,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "lh": "3"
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
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 4,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 5,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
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
        "duration": 2,
        "string": 2,
        "fret": 2,
        "pitch": "C#4",
        "accidental": "♯",
        "lh": "2"
      },
      {
        "bar": 5,
        "tick": 10,
        "duration": 2,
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
        "duration": 2,
        "string": 2,
        "fret": 2,
        "pitch": "C#4"
      },
      {
        "bar": 5,
        "tick": 14,
        "duration": 2,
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
        "pitch": "F4",
        "lh": "1"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "lh": "3"
      },
      {
        "bar": 6,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 6,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 2,
        "pitch": "F#4",
        "accidental": "♯",
        "lh": "2"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "accidental": "♮",
        "lh": "1"
      },
      {
        "bar": 6,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 2,
        "pitch": "F#4"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 2,
        "pitch": "F#4",
        "accidental": "♯",
        "lh": "2"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "lh": "1"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 2,
        "pitch": "F#4"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 14,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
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
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "p"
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
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3",
        "rh": "p"
      },
      {
        "bar": 8,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 8,
        "tick": 14,
        "duration": 2,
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
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 9,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 9,
        "tick": 6,
        "duration": 2,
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
        "tick": 8,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 9,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "bar": 9,
        "tick": 12,
        "duration": 2,
        "string": 4,
        "fret": 3,
        "pitch": "F3"
      },
      {
        "bar": 9,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      },
      {
        "bar": 10,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 10,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 2,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 10,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 11,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "duration": 2,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 11,
        "tick": 6,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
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
        "tick": 8,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 11,
        "tick": 10,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "a"
      },
      {
        "bar": 11,
        "tick": 12,
        "duration": 2,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 11,
        "tick": 14,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m"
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
        "duration": 8,
        "string": 4,
        "fret": 2,
        "pitch": "E3"
      }
    ]
  },
  "cl-dp-83": {
    "id": "cl-dp-83",
    "book": "classical",
    "chapter": "DP",
    "unit": "右手指法與樂曲",
    "order": 83,
    "code": "DP-83",
    "title": "Classic Dance",
    "timeSignature": "4/4",
    "tempoHint": "Andantino",
    "lessonNotes": [
      "Mel Bay",
      "D.C. al Fine：第 1～16 小節後回到 1～8（Fine），輸出 17～24。",
      "省略下聲部與旋律重疊的休止符。",
      "D.C. al Fine 依實際順序展開。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 1,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 1,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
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
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "rh": "a"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 3,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 3,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 5,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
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
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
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
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 7,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 7,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 7,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "tick": 4,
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
        "fret": 2,
        "pitch": "A3"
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
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 9,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 9,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 9,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 9,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 9,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 10,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 10,
        "tick": 4,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 1,
        "pitch": "F4"
      },
      {
        "bar": 10,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4"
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
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 10,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 11,
        "tick": 0,
        "duration": 4,
        "string": 6,
        "fret": 3,
        "pitch": "G2"
      },
      {
        "bar": 11,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 11,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 11,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "string": 1,
        "fret": 3,
        "pitch": "G4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 12,
        "tick": 0,
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3"
      },
      {
        "bar": 12,
        "tick": 4,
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
        "bar": 12,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 13,
        "tick": 0,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 13,
        "tick": 2,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 13,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 13,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 13,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 2,
        "pitch": "B2"
      },
      {
        "bar": 13,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 14,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 14,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 14,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 14,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 14,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 14,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 15,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 1,
        "pitch": "D#3",
        "accidental": "♯"
      },
      {
        "bar": 15,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 2,
        "pitch": "C#4",
        "accidental": "♯"
      },
      {
        "bar": 15,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 4,
        "pitch": "D#4",
        "accidental": "♯"
      },
      {
        "bar": 15,
        "tick": 6,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 2,
        "pitch": "F#4",
        "accidental": "♯"
      },
      {
        "bar": 15,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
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
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 16,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 16,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 4,
        "pitch": "Eb4",
        "accidental": "♭"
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
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 16,
        "tick": 8,
        "duration": 4,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 16,
        "tick": 12,
        "duration": 4,
        "isRest": true
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i"
      },
      {
        "bar": 17,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 17,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m"
      },
      {
        "bar": 17,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 17,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 17,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 17,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m"
      },
      {
        "bar": 18,
        "tick": 0,
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 18,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4",
        "rh": "a"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 18,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 19,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 19,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 19,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 19,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 19,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 19,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i"
      },
      {
        "bar": 20,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3"
      },
      {
        "bar": 20,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯",
        "rh": "i"
      },
      {
        "bar": 20,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 21,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 21,
        "tick": 2,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 21,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 21,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 21,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 21,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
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
        "duration": 8,
        "string": 4,
        "fret": 0,
        "pitch": "D3"
      },
      {
        "bar": 22,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 5,
        "pitch": "A4"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 22,
        "tick": 8,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 2,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 23,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 23,
        "tick": 2,
        "duration": 2,
        "string": 1,
        "fret": 0,
        "pitch": "E4"
      },
      {
        "bar": 23,
        "tick": 4,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 23,
        "tick": 6,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 2,
        "string": 3,
        "fret": 1,
        "pitch": "G#3",
        "accidental": "♯"
      },
      {
        "bar": 23,
        "tick": 8,
        "duration": 8,
        "string": 6,
        "fret": 0,
        "pitch": "E2"
      },
      {
        "bar": 23,
        "tick": 10,
        "duration": 2,
        "string": 2,
        "fret": 3,
        "pitch": "D4"
      },
      {
        "bar": 23,
        "tick": 12,
        "duration": 2,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 23,
        "tick": 14,
        "duration": 2,
        "string": 2,
        "fret": 0,
        "pitch": "B3"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 24,
        "tick": 0,
        "duration": 8,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 24,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3"
      },
      {
        "bar": 24,
        "tick": 8,
        "duration": 4,
        "string": 5,
        "fret": 0,
        "pitch": "A2"
      },
      {
        "bar": 24,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
