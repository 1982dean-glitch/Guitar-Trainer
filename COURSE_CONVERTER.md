# Guitar Trainer 課程轉錄與 JSON 交付規範（COURSE_CONVERTER.md）

- **規範版本**：`v1.1`
- **更新日期**：`2026-12-19`
- **適用對象**：Codex（課程轉錄與 JSON 產出端）與 Antigravity（主程式開發與匯入發布端）
- **修訂摘要**：
  - `v1.1 (2026-12-19)`：新增 `course-inbox/` 本機交接目錄流轉機制（`ready/`、`pending/`、`done/`、`reports/`）、唯一 `id` 防重疊比對規則與 `progress.json` 總進度表規格。
  - `v1.0 (2026-12-19)`：依據現行 `app.js` 實際程式碼完成全面技術複核，正式確立雙方分工、移除舊測試教材命名（僅保留 `hanon` 與 `classical`）、明確區分「已支援／尚未支援／未來預計支援」能力邊界、補齊 JSON 交付驗證標準與 7 組完整範例。

---

## 一、正式工作分工與權限邊界

| 角色 | 負責項目 | 嚴格禁止項目 |
|---|---|---|
| **Codex** | 1. 原始樂譜影像／PDF 辨識<br>2. 課程資料轉錄與音樂校對<br>3. 獨立 JSON 交付檔輸出<br>4. JSON Schema 與音樂邏輯自動驗證<br>5. 批次轉換報告與進度紀錄管理 | ❌ 不得修改正式課程資料庫（`courses-classical.js`、`hanon-courses.js`）<br>❌ 不得修改主程式（`app.js`、`index.html`、`style.css`、`manifest.json`）<br>❌ 不得修改 `service-worker.js`<br>❌ 不得執行任何 `git commit` / `git push` |
| **Antigravity** | 1. 審核並匯入 Codex 交付之 JSON 至正式資料庫<br>2. 主程式引擎開發、渲染與音訊維護<br>3. `service-worker.js` 快取版號遞增<br>4. iPad / 桌機端實機與功能測試<br>5. Git 提交與 GitHub Pages 發布 | — |

---

## 二、現行引擎能力邊界總表（依實際 `app.js` 程式碼複核）

> [!IMPORTANT]
> 本節嚴格依據現行 `app.js` 程式碼撰寫。**凡列為「尚未支援」之項目，Codex 不得假設引擎能正確渲染或播放，須依本規範的降級或暫緩原則處理。**

### 1. 現行引擎「已支援」項目
- **教材分類（`book`）**：僅支援 `"hanon"`（平鋪目錄）與 `"classical"`（三層可折疊階層目錄：`chapter` → `unit` → 單曲）。
- **琴格範圍（`fret`）**：**`0 ～ 22`**（`getActiveData()` 與 `renderFretboard()` 上限皆為 22 格；超過 22 格會被自動截斷為 22）。
- **單拍子拍號（`timeSignature`）**：
  - `"2/4"`（每小節 `8 ticks`，2 拍）
  - `"3/4"`（每小節 `12 ticks`，3 拍）
  - `"4/4"`（每小節 `16 ticks`，4 拍，預設值）
- **Ticks 整數拍值基準（16 分音符 = 1 tick）**：
  - `1`（十六分）、`2`（八分）、`3`（附點八分）、`4`（四分）、`6`（附點四分）、`8`（二分）、`12`（附點二分）、`16`（全音符）。
- **弱起拍（Pickup Measure）**：
  - 課程層級設定 `pickupTicks > 0` 且事件標記 `bar: 0`。
  - 多小節排版時自動依 `pickupTicks / barTicks` 比例縮窄併入第一行左側並標示「弱」，節拍器自動由尾拍起算對齊第 1 小節重音。
- **休止符（`isRest: true`）**：
  - 支援繪製全、二分、附點二分、四分、附點四分、八分、十六分休止符；播放時靜音、不亮指板，且不會中斷另一聲部正在延音的指板高亮。
- **連結線（`tieToNext: true`）**：
  - 支援同小節與跨小節連結線弧線（同排跨小節無縫相接）；播放時自動累加延音時值（含長音動態衰減包絡），目標音不重複撥弦、不渲染撥弦記號、指板維持高亮。
- **雙聲部與和弦齊奏（Polyphony）**：
  - 同一 `(bar, tick)` 支援多顆音符同時發聲、同時亮顯 6 弦指板紅點、獨立計算各自 `startTick + duration`（長音低音不被短音高音切斷）。
  - 引擎自動依同 tick 音高排序：最高音設為上聲部（符幹朝上、`rh` 在譜上方），其餘設為下聲部（符幹朝下、`rh` 位於符幹右側並做 Y 軸安全上限防重疊），相鄰二度音自動水平錯開符頭。
- **音高與同音異名（`pitch` / `noteName` / `accidental`）**：
  - **實際發聲 MIDI 一律由 `string` + `fret` 計算**（標準調弦實際音高：`1=E4(64)`, `2=B3(59)`, `3=G3(55)`, `4=D3(50)`, `5=A2(45)`, `6=E2(40)`）。
  - `pitch` 須填寫**吉他實際發聲音高（Sounding Pitch）**（例：5 弦 3 格為 `"C3"`、2 弦 1 格為 `"C4"`、1 弦空弦為 `"E4"`）；引擎繪製高音譜表時會自動移高八度（`midi + 12`），並依 `pitch` / `noteName` 字母與升降記號精確處理同音異名（如 `C♯` vs `D♭`、`B♯`、`C♭`）。
- **指法與輔助標記**：
  - `rh`：右手撥弦指法（`"p"`、`"i"`、`"m"`、`"a"`）。
  - `lh`：左手按弦指法（`"0"`、`"1"`、`"2"`、`"3"`、`"4"`）；`hanon` 舊格式亦相容 `fg`（`"空"`、`"食"`、`"中"`、`"無"`、`"小"`）。
  - `chord`：小節頂部和弦標記（例：`"CM7"`、`"Dm7"`）。
  - `circledString`：譜底圈號數字（例：`5`、`8`）。
  - `lessonNotes`：課前重點說明條列。

### 2. 現行引擎「尚未支援」項目
| 項目 | 現行引擎實際行為 | Codex 轉錄處理原則 |
|---|---|---|
| **琴格 23～24 格** | 會被截斷為 `22` 格，指板僅繪製至 22 格 | 嚴格限制 `0 <= fret <= 22`；若原譜出現 23～24 格須標記待確認 |
| **`voice` 欄位 / 三聲部獨立排版 / 聲部交錯** | 引擎不讀取 `voice`；同 tick 僅依 MIDI 音高分上下，若聲部交錯會自動對調符幹方向 | 僅保證雙聲部與和弦齊奏；三聲部獨立節奏或聲部交錯曲目須於轉換報告標註限制 |
| **多聲部休止符垂直分離** | 休止符統一繪製於五線譜中央（`step = 6`） | 同 tick 若一聲部有音符、另一聲部休止，通常可省略重疊休止符或僅在全休止拍放置休止符，並於報告註記 |
| **不完整尾小節** | 僅 `bar: 0` 支援自訂 `pickupTicks`，所有正拍小節（含尾小節）固定為標準拍數 | 若因弱起拍導致尾小節拍數不足，須於尾小節末尾**補上對應時值的休止符（`isRest: true`）**湊滿整小節 ticks，並於轉換報告說明 |
| **6/8 複拍子標準模式** | 雖有 `'6/8': 6`，但引擎以 `6 × 4 = 24 ticks` 且 BPM = 八分音符運算，並非標準複拍子（12 ticks、附點四分 = 1 拍） | **暫不將 6/8 納入標準自動轉錄**；遇到 6/8 曲目須列為待確認／待引擎升級 |
| **3/8、9/8、12/8 拍** | `TIME_SIGNATURE_BEATS` 未定義，會 fallback 成 `4/4` | 列為待確認，不得強行交付 |
| **三連音與非整數 ticks** | `tick` 與 `duration` 強制 `Math.round()` 取整數 | 含三連音或非整數拍值之曲目列為待確認／暫緩交付 |
| **圓滑線（Slur / H / P）、反覆記號（Repeat / D.C. / D.S.）、力度（`p/mf/f`）、延長記號（Fermata）、裝飾音、琶音線** | 引擎皆無對應欄位與渲染／播放邏輯 | **不可偽造欄位或宣稱已支援**；須保留原譜說明於 `lessonNotes`（供練琴參考），並於轉換報告列出省略記號。若原譜含反覆段，請於報告註明（未經確認不得擅自展開小節） |
| **同弦音符時間重疊** | 播放不會自動消音前音，TAB 同 tick 同弦會重疊 | 驗證規則**強制禁止**同一 `(bar, string)` 發生時間重疊 |

### 3. 未來預計支援（預留設計方向）
- 獨立 `voice` 欄位（`1` / `2` / `3`）與跨聲部連結線精準配對。
- 複拍子（`6/8`、`9/8`、`12/8`、`3/8`）與三連音（以 `12 ticks / 四分音符` 或分數拍值擴充）。
- 不完整尾小節自訂 `barTicks`。
- 反覆記號（Repeat / 1st & 2nd Ending）與圓滑線（Slur）視覺標記。

---

## 三、正式 JSON 資料結構

### 1. Classical 正式結構（統一使用 `events[]`）
- **必填欄位**：`id`、`book`（固定 `"classical"`）、`chapter`、`unit`、`order`、`code`、`title`、`timeSignature`、`events`
- **選填欄位**：`description`、`tempoHint`、`bpm`、`pickupTicks`（預設 `0`）、`tonicPc`（預設 `0`）、`lessonNotes`
- **命名與排序規則**：
  - `id`：全小寫 kebab-case，全站唯一，建議格式 `cl-<章節或單元>-<序號>`（例：`cl-c1-01`、`cl-p10-01`）。
  - `code`：大寫短代碼，用於工具列與目錄前綴（例：`CL-01`、`CL-P10-1`）。
  - `order`：正整數，同 `book` 內依 `order` 由小到大排序（建議以章節／頁碼區間編排，如 `101, 102, ...`）。
- **事件排序規則（`events[]`）**：
  - 必須依 `bar` 升冪 → `tick` 升冪 → `string` 升冪（第 1 弦高音在前、第 6 弦低音在後；休止符置於該 `(bar, tick)` 最後）嚴格排序。

### 2. Hanon 正式結構（舊版 `bars[]` 向下相容）
- 既有 `hanon-courses.js` 採用 `bars[]` 陣列（每小節含 `barNumber`、`tonicPc`、`minFret`、`maxFret`、選填 `chord`/`chords`、`notes[]`），維持 100% 向下相容。
- 若未來於 `hanon` 新增課程，可使用既有 `bars[]` 結構（每音 `s`, `f`, `fg`, `durationTicks`, `noteName`, `accidental`, 選填 `circledString`）。

---

## 四、JSON 交付目錄、驗證標準與防呆規則

### 1. 本機交接目錄結構（`course-inbox/`，已列入 `.gitignore`）
Codex 與 Antigravity 統一透過專案根目錄下的 `course-inbox/` 進行無衝突交接：
- **`course-inbox/ready/`**：Codex 轉錄完成且通過所有驗證、**等待 Antigravity 匯入**的正式 JSON（單曲 `<id>.json` 或批次 `batch-<batchId>.json`）。
- **`course-inbox/pending/`**：辨識信心不足、含未支援拍號（如 `6/8`、三連音）或弦格存疑的**待確認** JSON（嚴禁放入 `ready/`）。
- **`course-inbox/reports/`**：批次轉換報告（`report-<batchId>.json`）。
- **`course-inbox/done/`**：Antigravity 完成匯入並推送至 GitHub 後，**自動將已處理的 JSON 從 `ready/` 搬移至此封存**（確保 `ready/` 清空即代表零遺漏）。
- **`course-inbox/progress.json`**：總進度與防漏比對表（Codex 轉完填入 `status: "ready"` 或 `"pending"`；Antigravity 匯入上線後更新為 `status: "imported"`）。

#### `progress.json` 欄位格式
```json
{
  "schemaVersion": "1.1",
  "updatedAt": "2026-12-19T12:00:00+08:00",
  "items": [
    {
      "id": "cl-c1-01",
      "code": "CL-01",
      "title": "第 1 弦基礎視譜",
      "book": "classical",
      "sourcePage": "P.10",
      "status": "ready",
      "file": "ready/cl-c1-01.json",
      "notes": ""
    }
  ]
}
```

### 2. 交付檔案格式與防重疊機制
- **單曲交付**：`course-inbox/ready/<id>.json`（頂層為單一課程物件，例：`cl-c1-01.json`）。
- **批次交付**：`course-inbox/ready/batch-<batchId>.json`（例：`batch-20261219-ch1.json`），結構如下：
```json
{
  "schemaVersion": "1.1",
  "batchId": "20261219-ch1",
  "book": "classical",
  "generatedAt": "2026-12-19T12:00:00+08:00",
  "courses": {
    "cl-c1-01": { "...": "..." }
  }
}
```
- **防重疊比對（匯入前必檢）**：Antigravity 匯入 `ready/` 前會自動比對所有 `id` 與正式資料庫（`courses-classical.js` / `hanon-courses.js`）；若偵測到 `id` 已存在，會立即回報使用者確認要「覆蓋更新」或「跳過」，絕不產生重複課程。

### 3. 強制驗證規則（交付前 Codex 必須全數通過）
1. **ID 唯一性**：同一批次與目標既有資料庫中，不得有重複 `id`（且外層 key 必須等於物件內 `id`）。
2. **拍號與拍值總和**：
   - `timeSignature` 僅允許 `"2/4"`（8）、`"3/4"`（12）、`"4/4"`（16）。
   - `bar: 0`（僅在 `pickupTicks > 0` 時允許）：`tick` 與 `duration` 皆為正整數，且 `tick + duration <= pickupTicks`。
   - 正拍小節（`bar >= 1`）：每顆事件須滿足 `0 <= tick`、`duration >= 1`、`tick + duration <= barTicks`。
   - **時間覆蓋驗證**：每一小節從 `0` 到 `barTicks - 1` 的每個 tick，必須至少被 1 個事件（音符或休止符）覆蓋，不得出現無音也無休止符的時間空洞。
3. **同弦不重疊驗證**：同一 `bar` 內、相同 `string` 的任意兩事件，必須滿足 `prev.tick + prev.duration <= next.tick`。
4. **弦格與音高一致性驗證**：
   - `1 <= string <= 6`、`0 <= fret <= 22`。
   - 由標準調弦計算之 `MIDI = openMidi[string] + fret`，必須與 `pitch`（Sounding Pitch）換算之 MIDI 100% 一致。
5. **連結線驗證**：
   - 若事件標註 `tieToNext: true`，其後方（同小節或下一小節起始）必須存在一顆相同 `MIDI` 音高的目標音符，且該目標音符不得填寫 `rh`。
6. **未標示弦格／指法原則**：
   - `string`、`fret` 必填；原譜未標示時依把位邏輯推導（初級古典預設第 1 把位 0～4 格），並於轉換報告標記 `inferredFingering: true`。
   - `rh`、`lh` 原譜未標示時請直接省略，切勿自行臆測填寫。

### 4. 批次轉換報告與進度紀錄格式（`course-inbox/reports/report-<batchId>.json`）
```json
{
  "schemaVersion": "1.0",
  "batchId": "20261219-ch1",
  "updatedAt": "2026-12-19T12:00:00+08:00",
  "summary": {
    "total": 5,
    "ready": 3,
    "blocked": 2
  },
  "readyCourses": [
    {
      "id": "cl-c1-01",
      "sourcePage": "P.10",
      "inferredFingering": false,
      "omittedNotations": ["crescendo (bar 4)"],
      "notes": "尾小節補四分休止符湊滿 12 ticks"
    }
  ],
  "blockedCourses": [
    {
      "tempId": "cl-p18-waltz",
      "sourcePage": "P.18",
      "reason": "含三連音與 6/8 複拍子，現行引擎尚未支援"
    }
  ]
}
```

---

## 五、正式 JSON 完整範例（全數符合現行 `app.js` 引擎）

### 範例 1：Classical 單聲部（4/4 拍、全／二／四分音符）
```json
{
  "id": "cl-ex-monophonic",
  "book": "classical",
  "chapter": "Chapter One：C 大調",
  "unit": "單元 1：第 1 弦基礎",
  "order": 1,
  "code": "CL-01",
  "title": "第 1 弦基礎單聲部視譜",
  "description": "練習第 1 弦 E4、F4、G4 與右手 i／m 交替。",
  "tempoHint": "♩=60~80",
  "timeSignature": "4/4",
  "pickupTicks": 0,
  "bpm": 72,
  "tonicPc": 0,
  "lessonNotes": [
    "第 1 弦空弦為 E4、1 格 F4、3 格 G4，右手維持 i／m 交替。"
  ],
  "events": [
    { "bar": 1, "tick": 0, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "i", "lh": "0" },
    { "bar": 1, "tick": 4, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "m", "lh": "1" },
    { "bar": 1, "tick": 8, "duration": 8, "string": 1, "fret": 3, "pitch": "G4", "rh": "i", "lh": "3" },
    { "bar": 2, "tick": 0, "duration": 16, "string": 1, "fret": 0, "pitch": "E4", "rh": "m", "lh": "0" }
  ]
}
```

### 範例 2：Classical 雙聲部（低音長音 + 高音旋律並行）
```json
{
  "id": "cl-ex-two-voices",
  "book": "classical",
  "chapter": "Chapter Two：雙聲部基礎",
  "unit": "單元 1：拇指低音伴奏",
  "order": 10,
  "code": "CL-10",
  "title": "3/4 拍低音持續音與旋律雙聲部",
  "description": "練習低音 p 持續 3 拍，同時高音以 a／m／i 走四分音符。",
  "tempoHint": "♩=66~84",
  "timeSignature": "3/4",
  "pickupTicks": 0,
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    { "bar": 1, "tick": 0, "duration": 12, "string": 5, "fret": 3, "pitch": "C3", "rh": "p", "lh": "3" },
    { "bar": 1, "tick": 0, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "lh": "0" },
    { "bar": 1, "tick": 4, "duration": 4, "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "lh": "1" },
    { "bar": 1, "tick": 8, "duration": 4, "string": 3, "fret": 0, "pitch": "G3", "rh": "i", "lh": "0" },
    { "bar": 2, "tick": 0, "duration": 12, "string": 6, "fret": 3, "pitch": "G2", "rh": "p", "lh": "3" },
    { "bar": 2, "tick": 0, "duration": 4, "string": 2, "fret": 0, "pitch": "B3", "rh": "m", "lh": "0" },
    { "bar": 2, "tick": 4, "duration": 4, "string": 2, "fret": 3, "pitch": "D4", "rh": "m", "lh": "4" },
    { "bar": 2, "tick": 8, "duration": 4, "string": 1, "fret": 3, "pitch": "G4", "rh": "a", "lh": "4" }
  ]
}
```

### 範例 3：Classical 弱起拍（3/4 拍 1 拍弱起 + 尾小節補休止符）
```json
{
  "id": "cl-ex-pickup",
  "book": "classical",
  "chapter": "Chapter Two：節奏變化",
  "unit": "單元 2：弱起拍練習",
  "order": 11,
  "code": "CL-11",
  "title": "3/4 拍一拍弱起圓舞曲",
  "description": "從第 3 拍弱起進入，尾小節以四分休止符補滿 3 拍。",
  "tempoHint": "♩=72",
  "timeSignature": "3/4",
  "pickupTicks": 4,
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    { "bar": 0, "tick": 0, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "lh": "0" },
    { "bar": 1, "tick": 0, "duration": 8, "string": 1, "fret": 3, "pitch": "G4", "rh": "a", "lh": "3" },
    { "bar": 1, "tick": 8, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "m", "lh": "1" },
    { "bar": 2, "tick": 0, "duration": 8, "string": 2, "fret": 1, "pitch": "C4", "rh": "i", "lh": "1" },
    { "bar": 2, "tick": 8, "duration": 4, "isRest": true }
  ]
}
```

### 範例 4：Classical 和弦（同 tick 三音齊奏）
```json
{
  "id": "cl-ex-chord",
  "book": "classical",
  "chapter": "Chapter Two：和弦齊奏",
  "unit": "單元 3：C 與 G7 和弦",
  "order": 12,
  "code": "CL-12",
  "title": "三音和弦同時撥奏練習",
  "description": "練習右手 p、i、m、a 同時撥響和弦。",
  "tempoHint": "♩=60~76",
  "timeSignature": "4/4",
  "pickupTicks": 0,
  "bpm": 68,
  "tonicPc": 0,
  "events": [
    { "bar": 1, "tick": 0, "duration": 8, "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "lh": "0", "chord": "C" },
    { "bar": 1, "tick": 0, "duration": 8, "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "lh": "1" },
    { "bar": 1, "tick": 0, "duration": 8, "string": 5, "fret": 3, "pitch": "C3", "rh": "p", "lh": "3" },
    { "bar": 1, "tick": 8, "duration": 8, "string": 1, "fret": 1, "pitch": "F4", "rh": "a", "lh": "1", "chord": "G7" },
    { "bar": 1, "tick": 8, "duration": 8, "string": 2, "fret": 0, "pitch": "B3", "rh": "m", "lh": "0" },
    { "bar": 1, "tick": 8, "duration": 8, "string": 6, "fret": 3, "pitch": "G2", "rh": "p", "lh": "3" }
  ]
}
```

### 範例 5：Classical 跨小節連結線（`tieToNext: true`）
```json
{
  "id": "cl-ex-tie",
  "book": "classical",
  "chapter": "Chapter Two：連結線與延音",
  "unit": "單元 4：跨小節延音",
  "order": 13,
  "code": "CL-13",
  "title": "跨小節連結線延音練習",
  "description": "第 1 小節第 3 拍 G3 延音至第 2 小節第 2 拍（共 3 拍不重彈）。",
  "tempoHint": "♩=72",
  "timeSignature": "3/4",
  "pickupTicks": 0,
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    { "bar": 1, "tick": 0, "duration": 4, "string": 1, "fret": 3, "pitch": "G4", "rh": "a", "lh": "3" },
    { "bar": 1, "tick": 4, "duration": 4, "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "lh": "1" },
    { "bar": 1, "tick": 8, "duration": 4, "string": 3, "fret": 0, "pitch": "G3", "rh": "i", "lh": "0", "tieToNext": true },
    { "bar": 2, "tick": 0, "duration": 8, "string": 3, "fret": 0, "pitch": "G3" },
    { "bar": 2, "tick": 8, "duration": 4, "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "lh": "1" }
  ]
}
```

### 範例 6：Classical 含休止符（四分與二分休止符）
```json
{
  "id": "cl-ex-rests",
  "book": "classical",
  "chapter": "Chapter One：C 大調",
  "unit": "單元 2：休止符消音練習",
  "order": 2,
  "code": "CL-02",
  "title": "四分與二分休止符消音控制",
  "description": "練習遇休止符時右手輕觸琴弦確實消音。",
  "tempoHint": "♩=60~80",
  "timeSignature": "4/4",
  "pickupTicks": 0,
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    { "bar": 1, "tick": 0, "duration": 4, "string": 2, "fret": 1, "pitch": "C4", "rh": "i", "lh": "1" },
    { "bar": 1, "tick": 4, "duration": 4, "isRest": true },
    { "bar": 1, "tick": 8, "duration": 4, "string": 2, "fret": 3, "pitch": "D4", "rh": "m", "lh": "3" },
    { "bar": 1, "tick": 12, "duration": 4, "isRest": true },
    { "bar": 2, "tick": 0, "duration": 8, "string": 1, "fret": 0, "pitch": "E4", "rh": "i", "lh": "0" },
    { "bar": 2, "tick": 8, "duration": 8, "isRest": true }
  ]
}
```

### 範例 7：Hanon 課程（舊版 `bars[]` 向下相容結構）
```json
{
  "id": "ex-sample",
  "code": "EX-S",
  "title": "C 大調把位單音範例",
  "description": "維持 hanon-courses.js 原有 bars[] 結構，100% 向下相容。",
  "tempoHint": "♩=60~108",
  "bars": [
    {
      "barNumber": 1,
      "tonicPc": 0,
      "minFret": 0,
      "maxFret": 3,
      "chords": [
        { "tick": 0, "label": "CM7" }
      ],
      "notes": [
        { "s": 6, "f": 0, "fg": "空", "durationTicks": 2, "noteName": "E", "accidental": "" },
        { "s": 6, "f": 1, "fg": "食", "durationTicks": 2, "noteName": "F", "accidental": "" },
        { "s": 6, "f": 3, "fg": "無", "durationTicks": 2, "noteName": "G", "accidental": "" },
        { "s": 5, "f": 0, "fg": "空", "durationTicks": 2, "noteName": "A", "accidental": "" },
        { "s": 5, "f": 2, "fg": "中", "durationTicks": 2, "noteName": "B", "accidental": "" },
        { "s": 5, "f": 3, "fg": "無", "durationTicks": 2, "noteName": "C", "accidental": "" },
        { "s": 4, "f": 0, "fg": "空", "durationTicks": 2, "noteName": "D", "accidental": "" },
        { "s": 4, "f": 2, "fg": "中", "durationTicks": 2, "noteName": "E", "accidental": "" }
      ]
    }
  ]
}
```
