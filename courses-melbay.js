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
          {
            "s": 1,
            "f": 0,
            "fg": "空",
            "rh": "i",
            "durationTicks": 4,
            "noteName": "E",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 1,
            "fg": "食",
            "rh": "m",
            "durationTicks": 4,
            "noteName": "F",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 3,
            "fg": "無",
            "rh": "i",
            "durationTicks": 4,
            "noteName": "G",
            "accidental": ""
          },
          {
            "s": null,
            "f": null,
            "isRest": true,
            "durationTicks": 4
          }
        ]
      },
      {
        "barNumber": 2,
        "tonicPc": 0,
        "minFret": 0,
        "maxFret": 3,
        "notes": [
          {
            "s": 1,
            "f": 3,
            "fg": "無",
            "rh": "m",
            "durationTicks": 8,
            "noteName": "G",
            "accidental": ""
          },
          {
            "s": null,
            "f": null,
            "isRest": true,
            "durationTicks": 8
          }
        ]
      },
      {
        "barNumber": 3,
        "tonicPc": 0,
        "minFret": 0,
        "maxFret": 3,
        "notes": [
          {
            "s": 1,
            "f": 0,
            "fg": "空",
            "rh": "i",
            "durationTicks": 2,
            "noteName": "E",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 1,
            "fg": "食",
            "rh": "m",
            "durationTicks": 2,
            "noteName": "F",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 3,
            "fg": "無",
            "rh": "i",
            "durationTicks": 2,
            "noteName": "G",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 1,
            "fg": "食",
            "rh": "m",
            "durationTicks": 2,
            "noteName": "F",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 0,
            "fg": "空",
            "rh": "i",
            "durationTicks": 4,
            "noteName": "E",
            "accidental": ""
          },
          {
            "s": null,
            "f": null,
            "isRest": true,
            "durationTicks": 4
          }
        ]
      },
      {
        "barNumber": 4,
        "tonicPc": 0,
        "minFret": 0,
        "maxFret": 3,
        "notes": [
          {
            "s": 1,
            "f": 3,
            "fg": "無",
            "rh": "m",
            "durationTicks": 4,
            "noteName": "G",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 1,
            "fg": "食",
            "rh": "i",
            "durationTicks": 4,
            "noteName": "F",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 0,
            "fg": "空",
            "rh": "m",
            "durationTicks": 8,
            "noteName": "E",
            "accidental": ""
          }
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
          {
            "s": 1,
            "f": 0,
            "fg": "空",
            "rh": "i",
            "durationTicks": 4,
            "noteName": "E",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 3,
            "fg": "無",
            "rh": "m",
            "durationTicks": 4,
            "noteName": "G",
            "accidental": ""
          },
          {
            "s": 1,
            "f": 1,
            "fg": "食",
            "rh": "i",
            "durationTicks": 4,
            "noteName": "F",
            "accidental": ""
          }
        ]
      },
      {
        "barNumber": 2,
        "tonicPc": 0,
        "minFret": 0,
        "maxFret": 3,
        "notes": [
          {
            "s": 1,
            "f": 0,
            "fg": "空",
            "rh": "m",
            "durationTicks": 12,
            "noteName": "E",
            "accidental": ""
          }
        ]
      },
      {
        "barNumber": 3,
        "tonicPc": 0,
        "minFret": 0,
        "maxFret": 3,
        "notes": [
          {
            "s": 2,
            "f": 1,
            "fg": "食",
            "rh": "p",
            "durationTicks": 4,
            "noteName": "C",
            "accidental": ""
          },
          {
            "s": 2,
            "f": 3,
            "fg": "無",
            "rh": "i",
            "durationTicks": 4,
            "noteName": "D",
            "accidental": ""
          },
          {
            "s": null,
            "f": null,
            "isRest": true,
            "durationTicks": 4
          }
        ]
      },
      {
        "barNumber": 4,
        "tonicPc": 0,
        "minFret": 0,
        "maxFret": 3,
        "notes": [
          {
            "s": 2,
            "f": 1,
            "fg": "食",
            "rh": "p",
            "durationTicks": 12,
            "noteName": "C",
            "accidental": ""
          }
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
        "duration": 12,
        "string": 5,
        "fret": 3,
        "pitch": "C3",
        "rh": "p",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a",
        "lh": "4"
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
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "tieToNext": true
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
        "tick": 8,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "mb-p10-whole": {
    "id": "mb-p10-whole",
    "book": "melbay",
    "chapter": "Chapter One：C 大調",
    "unit": "P.10 第 1 弦（E／F／G）",
    "order": 10.0,
    "code": "MB-P10-1",
    "title": "第 1 弦－全音符",
    "description": "P.10 全音符視譜練習，依樂譜順序演奏。",
    "tempoHint": "♩=60~84",
    "timeSignature": "4/4",
    "pickupTicks": 0,
    "bpm": 72,
    "lessonNotes": [
      "1 弦空弦為 E4、1 格 F4（食指）、3 格 G4（無名指）。",
      "右手維持 i／m 嚴格交替；遇到休止符確實消音。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m",
        "lh": "1"
      }
    ]
  },
  "mb-p10-half": {
    "id": "mb-p10-half",
    "book": "melbay",
    "chapter": "Chapter One：C 大調",
    "unit": "P.10 第 1 弦（E／F／G）",
    "order": 10.1,
    "code": "MB-P10-2",
    "title": "第 1 弦－二分音符",
    "description": "P.10 二分音符視譜練習，依樂譜順序演奏。",
    "tempoHint": "♩=60~84",
    "timeSignature": "4/4",
    "pickupTicks": 0,
    "bpm": 72,
    "lessonNotes": [
      "1 弦空弦為 E4、1 格 F4（食指）、3 格 G4（無名指）。",
      "右手維持 i／m 嚴格交替；遇到休止符確實消音。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "isRest": true
      }
    ]
  },
  "mb-p10-quarter": {
    "id": "mb-p10-quarter",
    "book": "melbay",
    "chapter": "Chapter One：C 大調",
    "unit": "P.10 第 1 弦（E／F／G）",
    "order": 10.2,
    "code": "MB-P10-3",
    "title": "第 1 弦－四分音符",
    "description": "P.10 四分音符視譜練習，依樂譜順序演奏。",
    "tempoHint": "♩=60~84",
    "timeSignature": "4/4",
    "pickupTicks": 0,
    "bpm": 72,
    "lessonNotes": [
      "1 弦空弦為 E4、1 格 F4（食指）、3 格 G4（無名指）。",
      "右手維持 i／m 嚴格交替；遇到休止符確實消音。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "mb-p11-whole": {
    "id": "mb-p11-whole",
    "book": "melbay",
    "chapter": "Chapter One：C 大調",
    "unit": "P.11 第 2 弦（B／C／D）",
    "order": 11.0,
    "code": "MB-P11-1",
    "title": "第 2 弦－全音符",
    "description": "P.11 全音符視譜練習，依樂譜順序演奏。",
    "tempoHint": "♩=60~84",
    "timeSignature": "4/4",
    "pickupTicks": 0,
    "bpm": 72,
    "lessonNotes": [
      "2 弦空弦為 B3（第三線）、1 格 C4（第三間，食指）、3 格 D4（第四線，無名指）。",
      "左手按弦保持立指、指尖貼近琴衍後方，避免碰到第 1 弦。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 16,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      }
    ]
  },
  "mb-p11-half": {
    "id": "mb-p11-half",
    "book": "melbay",
    "chapter": "Chapter One：C 大調",
    "unit": "P.11 第 2 弦（B／C／D）",
    "order": 11.1,
    "code": "MB-P11-2",
    "title": "第 2 弦－二分音符",
    "description": "P.11 二分音符視譜練習，依樂譜順序演奏。",
    "tempoHint": "♩=60~84",
    "timeSignature": "4/4",
    "pickupTicks": 0,
    "bpm": 72,
    "lessonNotes": [
      "2 弦空弦為 B3（第三線）、1 格 C4（第三間，食指）、3 格 D4（第四線，無名指）。",
      "左手按弦保持立指、指尖貼近琴衍後方，避免碰到第 1 弦。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 7,
        "tick": 8,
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
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "isRest": true
      }
    ]
  },
  "mb-p11-quarter": {
    "id": "mb-p11-quarter",
    "book": "melbay",
    "chapter": "Chapter One：C 大調",
    "unit": "P.11 第 2 弦（B／C／D）",
    "order": 11.2,
    "code": "MB-P11-3",
    "title": "第 2 弦－四分音符",
    "description": "P.11 四分音符視譜練習，依樂譜順序演奏。",
    "tempoHint": "♩=60~84",
    "timeSignature": "4/4",
    "pickupTicks": 0,
    "bpm": 72,
    "lessonNotes": [
      "2 弦空弦為 B3（第三線）、1 格 C4（第三間，食指）、3 格 D4（第四線，無名指）。",
      "左手按弦保持立指、指尖貼近琴衍後方，避免碰到第 1 弦。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 1,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 2,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 8,
        "tick": 12,
        "duration": 4,
        "isRest": true
      }
    ]
  },
  "mb-p12-orig": {
    "id": "mb-p12-orig",
    "book": "melbay",
    "chapter": "Chapter One：C 大調",
    "unit": "P.12 第 3 弦（G／A）與跨弦",
    "order": 12,
    "code": "MB-P12",
    "title": "第 3 弦 G／A 與一二三弦跨弦原創練習",
    "description": "對應 P.12 進度：加入第 3 弦 G3、A3，並整合 1～3 弦跨弦移動與連續 i／m 交替。",
    "tempoHint": "♩=60~84",
    "timeSignature": "4/4",
    "pickupTicks": 0,
    "bpm": 72,
    "lessonNotes": [
      "3 弦空弦為 G3（第二線）、2 格 A3（第二間，中指）。",
      "跨弦時手腕維持穩定，全程維持 i／m 不重複同指。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 16,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 8,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m",
        "lh": "2"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 3,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 3,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 4,
        "tick": 8,
        "duration": 8,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 5,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "m",
        "lh": "2"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 6,
        "tick": 12,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "i",
        "lh": "1"
      },
      {
        "bar": 7,
        "tick": 4,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "i",
        "lh": "3"
      },
      {
        "bar": 7,
        "tick": 12,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 8,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "m",
        "lh": "0"
      },
      {
        "bar": 8,
        "tick": 8,
        "duration": 8,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "lh": "0"
      }
    ]
  },
  "mb-p13-orig": {
    "id": "mb-p13-orig",
    "book": "melbay",
    "chapter": "Chapter One：C 大調",
    "unit": "P.13 右手 a 指與 3/4 拍附點二分音符",
    "order": 13,
    "code": "MB-P13",
    "title": "右手 a／m／i 與 3/4 拍附點二分音符原創練習",
    "description": "對應 P.13 進度：整合右手無名指（a）負責第 1 弦撥弦，搭配 3/4 拍「強－弱－弱」律動與滿 3 拍的附點二分音符。",
    "tempoHint": "♩=66~90",
    "timeSignature": "3/4",
    "pickupTicks": 0,
    "bpm": 72,
    "lessonNotes": [
      "分配右手職責：第 1 弦交給無名指（a），第 2 弦中指（m），第 3 弦食指（i）。",
      "附點二分音符（12 ticks）需完整延音滿 3 拍。"
    ],
    "events": [
      {
        "bar": 1,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a",
        "lh": "3"
      },
      {
        "bar": 1,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 1,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 2,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 4,
        "duration": 4,
        "string": 3,
        "fret": 0,
        "pitch": "G3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 2,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a",
        "lh": "1"
      },
      {
        "bar": 3,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 4,
        "tick": 0,
        "duration": 12,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 5,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 3,
        "pitch": "G4",
        "rh": "a",
        "lh": "3"
      },
      {
        "bar": 5,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 5,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 0,
        "pitch": "B3",
        "rh": "i",
        "lh": "0"
      },
      {
        "bar": 6,
        "tick": 0,
        "duration": 4,
        "string": 1,
        "fret": 1,
        "pitch": "F4",
        "rh": "a",
        "lh": "1"
      },
      {
        "bar": 6,
        "tick": 4,
        "duration": 4,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      },
      {
        "bar": 6,
        "tick": 8,
        "duration": 4,
        "string": 3,
        "fret": 2,
        "pitch": "A3",
        "rh": "i",
        "lh": "2"
      },
      {
        "bar": 7,
        "tick": 0,
        "duration": 8,
        "string": 1,
        "fret": 0,
        "pitch": "E4",
        "rh": "a",
        "lh": "0"
      },
      {
        "bar": 7,
        "tick": 8,
        "duration": 4,
        "string": 2,
        "fret": 3,
        "pitch": "D4",
        "rh": "m",
        "lh": "3"
      },
      {
        "bar": 8,
        "tick": 0,
        "duration": 12,
        "string": 2,
        "fret": 1,
        "pitch": "C4",
        "rh": "m",
        "lh": "1"
      }
    ]
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
