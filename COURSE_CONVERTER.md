# Guitar Trainer 課程轉錄與 JSON 交付規範（COURSE_CONVERTER.md）

- **規範版本**：`v1.4`
- **更新日期**：`2026-12-19`
- **正式 JSON Schema**：[doc/course-schema.json](./doc/course-schema.json)（Draft 2020-12，v1.4）
- **適用對象**：Codex（課程轉錄與 JSON 產出端）與 Antigravity（主程式開發與匯入發布端）
- **修訂摘要**：
  - `v1.4 (2026-12-19)`：正式升級 **三連音（Triplets）支援**——新增選填課程欄位 `ticksPerQuarter`（`4` 預設｜`12` 三連音精度）與事件欄位 `tuplet: { actual: 3, normal: 2, groupId? }`；主程式同步升級三連音數字 `3` 連桿／括號繪製與零累積誤差 `performance.now()` 排程器；新增單聲部與多聲部三連音正式範例（範例 8、9），100% 向下相容既有 `v1.3` 課程。
  - `v1.3 (2026-12-19)`：支援 `♮` 還原記號、`endingTicks` 不完整尾小節、附點八分休止符、`%`／`／`／1st-2nd Ending／D.C. al Fine 直接展開授權與 5 級處理分類。
  - `v1.2 (2026-12-19)`：完成一致性修正（弱起拍 `tick >= 0`、範例排序、`course-schema.json`、分責進度檔、四層驗證狀態）。
  - `v1.1 (2026-12-19)`：新增 `course-inbox/` 本機交接目錄流轉機制、唯一 `id` 防重疊比對規則與進度表規格。
  - `v1.0 (2026-12-19)`：依據現行 `app.js` 實際程式碼完成全面技術複核，確立雙方分工、僅保留 `hanon` 與 `classical`、明確區分引擎支援邊界與提供 7 組範例。

---

## 一、正式工作分工與權限邊界

| 角色 | 負責項目 | 嚴格禁止項目 |
|---|---|---|
| **Codex** | 1. 原始樂譜影像／PDF 辨識<br>2. 課程資料轉錄與原譜核對<br>3. 獨立 JSON 交付檔輸出至 `course-inbox/ready/`（或 `pending/`）<br>4. JSON Schema 與音樂邏輯自動驗證<br>5. 寫入 `course-inbox/reports/` 與 `course-inbox/codex-progress.json` | ❌ 不得修改正式課程資料庫（`courses-classical.js`、`hanon-courses.js`）<br>❌ 不得修改主程式（`app.js`、`index.html`、`style.css`、`manifest.json`）<br>❌ 不得修改 `service-worker.js`<br>❌ 不得寫入 `course-inbox/ag-imported.json`<br>❌ 不得執行任何 `git commit` / `git push` |
| **Antigravity** | 1. 審核並匯入 `course-inbox/ready/` 之 JSON 至正式資料庫<br>2. 匯入完成後將 JSON 移至 `course-inbox/done/` 並寫入 `course-inbox/ag-imported.json`<br>3. 主程式引擎開發、渲染與音訊維護<br>4. `service-worker.js` 快取版號遞增<br>5. 實機功能測試、Git 提交與 GitHub Pages 發布 | ❌ 不得寫入 `course-inbox/codex-progress.json` |

---

## 二、現行引擎能力邊界總表（依實際 `app.js` 程式碼複核）

> [!IMPORTANT]
> 本節嚴格依據現行 `app.js` 程式碼撰寫。**凡列為「尚未支援」之項目，Codex 不得假設引擎能正確渲染或播放，須依本規範的零猜測／暫緩原則處理。**

### 1. 現行引擎「已支援」項目
- **教材分類（`book`）**：僅支援 `"hanon"`（平鋪目錄）與 `"classical"`（三層可折疊階層目錄：`chapter` → `unit` → 單曲）。
- **琴格範圍（`fret`）**：**`0 ～ 22`**（`getActiveData()` 與 `renderFretboard()` 上限皆為 22 格；超過 22 格會被自動截斷為 22）。
- **單拍子拍號（`timeSignature`）**：
  - `"2/4"`（每小節 `8 ticks`，2 拍）
  - `"3/4"`（每小節 `12 ticks`，3 拍）
  - `"4/4"`（每小節 `16 ticks`，4 拍，預設值）
- **Ticks 整數拍值基準（支援 `ticksPerQuarter: 4` 與 `ticksPerQuarter: 12`）**：
  - **`ticksPerQuarter: 4`（預設，可省略）**：`2/4`=8、`3/4`=12、`4/4`=16；合法 `duration` 為 `[1, 2, 3, 4, 6, 8, 12, 16]`（16分=1、8分=2、附點8分=3、4分=4、附點4分=6、2分=8、附點2分=12、全=16）。
  - **`ticksPerQuarter: 12`（含三連音課程專用）**：`2/4`=24、`3/4`=36、`4/4`=48；合法 `duration` 為 `[3, 4, 6, 8, 9, 12, 18, 24, 36, 48]`（16分=3、**8分三連音=4**、8分=6、**4分三連音=8**、附點8分=9、4分=12、附點4分=18、2分=24、附點2分=36、全=48）。
- **三連音群組標記（`tuplet`）**：
  - 於三連音事件（含三連音內的休止符）標註 `"tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q1" }`（`groupId` 選填但建議填寫，格式如 `"b1-q1"` 表示第 1 小節第 1 拍）。
  - 一拍內八分三連音起點精確為 `0, 4, 8`，下一拍準確從 `12` 開始；播放器以 `performance.now()` 零累積誤差排程，長曲播放無漂移。
- **弱起拍與不完整尾小節（`pickupTicks` / `endingTicks`）**：
  - 課程層級可設 `pickupTicks > 0`（`bar: 0` 為弱起拍）與 **`endingTicks > 0`**（最後一小節實際長度，須小於標準小節 ticks）。
  - 多小節排版自動依比例縮窄弱起拍與不完整尾小節；循環播放時尾小節播完直接無縫銜接 `bar: 0`，不再額外補休止符等待。
- **休止符（`isRest: true`）**：
  - 完整支援繪製 **`[1, 2, 3, 4, 6, 8, 12, 16]`** 全系列休止符（含附點八分休止符 `3`、附點四分 `6`、附點二分 `12`）；播放時靜音、不亮指板，且不會中斷另一聲部正在延音的指板高亮。
- **還原記號（`accidental: "♮"`）**：
  - 完整支援同小節內先升降、再還原之顯示（`pitch` 填自然音如 `"F4"`，並填 `"accidental": "♮"`）。

### 2. 五級能力與轉錄處理分類（v1.3 正式授權表）

| 分類 | 項目 | 規則與做法 |
|---|---|---|
| **① 現行引擎已支援** | 2/4・3/4・4/4 拍、0～22 格、`ticksPerQuarter`（`4`｜`12`）、**三連音（`tuplet: 3:2`）**、`pickupTicks`、`endingTicks`、`♮/♯/♭`、雙聲部、和弦齊奏、跨小節連結線、`rh`/`lh`/`chord`/`circledString`/`lessonNotes` | 依 Schema 直接轉錄交付至 `ready/` |
| **② Codex 可直接轉換處理（已授權）** | 1. **重複前一小節 `%`**<br>2. **和弦重複斜線 `／`**<br>3. **第一／第二結尾（1st & 2nd Endings）**<br>4. **D.C. al Fine** | Codex 直接展開為實際演奏順序與完整事件（第一結尾接弱起拍可自然合併成滿拍小節）；於 `report-<batchId>.json` 記錄展開小節對照即可，不需逐次請示 |
| **③ 需使用者授權才能轉換** | 1. **原譜未標示弦格且有多種合理把位**<br>2. **多聲部重疊休止符省略** | 預設先放 `pending/`；若使用者已於當次任務授權（如指定第 1 把位、授權省略重疊聲部休止符），方可處理並於報告 `authorizedOverrides` 記錄 |
| **④ 必須暫緩交付（放 `pending/`）** | 1. 琴格 23～24 格<br>2. `6/8`、`3/8`、`9/8`、`12/8` 拍<br>3. 五連音／七連音等非整數 ticks<br>4. 三聲部獨立節奏或聲部交錯 | 一律放入 `course-inbox/pending/` 並於報告說明原因，嚴禁放入 `ready/` |
| **⑤ 未來預計支援** | `voice` 獨立欄位、複拍子與三連音、原生反覆記號、圓滑線（Slur）、力度記號（`p/mf/f`）、保持按弦記號（`×----`） | 力度與保持按弦記號目前僅寫入 `lessonNotes` 與 `omittedNotations`（注意力度 `p` 不可混入右手拇指 `rh: "p"`） |
- **連結線（`tieToNext: true`）**：
  - 支援同小節與跨小節連結線弧線（同排跨小節無縫相接）；播放時自動累加延音時值（含長音動態衰減包絡），目標音不重複撥弦、不渲染撥弦記號、指板維持高亮。
  - **引擎實作註記**：現行 `app.js` 是依「後方第一顆相同 `midi` 音高的非休止符事件」進行連結線配對（不看 `voice`）；因此轉錄端須嚴格通過「時間連續性 ＋ 同弦同格」驗證以避免配對錯位。
- **雙聲部與和弦齊奏（Polyphony）**：
  - 同一 `(bar, tick)` 支援多顆音符同時發聲、同時亮顯 6 弦指板紅點、獨立計算各自 `startTick + duration`（長音低音不被短音高音切斷）。
  - 引擎自動依同 tick 音高排序：最高音設為上聲部（符幹朝上、`rh` 在譜上方），其餘設為下聲部（符幹朝下、`rh` 位於符幹右側並做 Y 軸安全上限防重疊），相鄰二度音自動水平錯開符頭。
- **音高與同音異名（`pitch` / `noteName` / `accidental`）**：
  - **實際發聲 MIDI 一律由 `string` + `fret` 計算**（標準調弦實際音高：`1=E4(64)`, `2=B3(59)`, `3=G3(55)`, `4=D3(50)`, `5=A2(45)`, `6=E2(40)`）。
  - `pitch` 須填寫**吉他實際發聲音高（Sounding Pitch）**（例：5 弦 3 格 `"C3"`、2 弦 1 格 `"C4"`、1 弦空弦 `"E4"`）；引擎繪製高音譜表時會自動移高八度（`midi + 12`），並依 `pitch` / `noteName` 字母與升降記號精確處理同音異名（如 `C♯` vs `D♭`、`B♯`、`C♭`）。
- **指法與輔助標記**：
  - `rh`：右手撥弦指法（`"p"`、`"i"`、`"m"`、`"a"`）。
  - `lh`：左手按弦指法（`"0"`、`"1"`、`"2"`、`"3"`、`"4"`）；`hanon` 舊格式亦相容 `fg`（`"空"`、`"食"`、`"中"`、`"無"`、`"小"`）。
  - `chord`：小節頂部和弦標記（例：`"CM7"`、`"Dm7"`）。
  - `circledString`：譜底圈號數字（例：`5`、`8`）。
  - `lessonNotes`：課前重點說明條列。

### 2. 現行引擎「尚未支援」項目與嚴格授權原則（方案 A）
| 項目 | 現行引擎實際行為 | Codex 轉錄處理原則（預設嚴格零猜測） |
|---|---|---|
| **琴格 23～24 格** | 會被截斷為 `22` 格，指板僅繪製至 22 格 | 嚴格限制 `0 <= fret <= 22`；若原譜出現 23～24 格須移入 `pending/` |
| **`voice` 欄位 / 三聲部獨立排版 / 聲部交錯** | 引擎不讀取 `voice`；同 tick 僅依 MIDI 音高分上下，若聲部交錯會自動對調符幹方向 | 僅保證雙聲部與和弦齊奏；三聲部獨立節奏或聲部交錯曲目須移入 `pending/` 或於報告標註限制 |
| **原譜未標示弦格且有多種把位選擇** | 發聲與指板依賴 `string` + `fret` | **未經使用者授權不得自行決定把位**：須先移入 `pending/` 並列出候選把位；**僅於使用者於當次任務明確授權指定把位（如第 1 把位 0～4 格）時**，方可自動編配並於報告標記 `inferredFingering: true` |
| **不完整尾小節** | 僅 `bar: 0` 支援自訂 `pickupTicks`，所有正拍小節（含尾小節）固定為標準拍數 | **未經使用者授權不得擅自補音或補休止符**：預設移入 `pending/`；**僅於使用者明確授權**（如同意於尾小節補齊休止符湊滿整小節）時方可降級處理並記錄於報告 |
| **多聲部重疊休止符** | 休止符統一繪製於五線譜中央（`step = 6`），不區分聲部上下 | **未經使用者授權不得擅自刪減原譜休止符**：預設移入 `pending/` 請使用者確認；授權後才可省略重疊聲部休止符並於報告記錄 |
| **6/8 複拍子標準模式** | 雖有 `'6/8': 6`，但引擎以 `6 × 4 = 24 ticks` 且 BPM = 八分音符運算，並非標準複拍子（12 ticks、附點四分 = 1 拍） | **暫不將 6/8 納入標準自動轉錄**；遇 6/8 曲目須移入 `pending/` |
| **3/8、9/8、12/8 拍** | `TIME_SIGNATURE_BEATS` 未定義，會 fallback 成 `4/4` | 一律移入 `pending/`，不得交付至 `ready/` |
| **三連音與非整數 ticks** | `tick` 與 `duration` 強制 `Math.round()` 取整數 | 含三連音或非整數拍值之曲目一律移入 `pending/` |
| **圓滑線（Slur / H / P）、反覆記號（Repeat / D.C. / D.S.）、力度（`p/mf/f`）、延長記號（Fermata）、裝飾音、琶音線** | 引擎皆無對應欄位與渲染／播放邏輯 | **不可偽造欄位或宣稱已支援**；須於報告 `omittedNotations` 詳列省略記號並可附註於 `lessonNotes`。含反覆記號者未經授權不得擅自展開小節 |
| **同弦音符時間重疊** | 播放不會自動消音前音，TAB 同 tick 同弦會重疊 | 驗證規則**強制禁止**同一 `(bar, string)` 發生時間重疊 |

### 3. 未來預計支援（預留設計方向）
- 獨立 `voice` 欄位（`1` / `2` / `3`）與跨聲部連結線精準配對。
- 複拍子（`6/8`、`9/8`、`12/8`、`3/8`）與三連音。
- 不完整尾小節自訂 `barTicks`。
- 反覆記號（Repeat / 1st & 2nd Ending）與圓滑線（Slur）視覺標記。

---

## 三、正式 JSON 資料結構與分類規則

### 1. Classical 正式結構（統一使用 `events[]`）
- **必填欄位**：`id`、`book`（強制 `"classical"`）、`chapter`、`unit`、`order`、`code`、`title`、`timeSignature`、`events`
- **選填欄位**：`description`、`tempoHint`、`bpm`、`pickupTicks`（預設 `0`）、`tonicPc`（預設 `0`）、`lessonNotes`
- **命名與排序規則**：
  - `id`：全小寫 kebab-case，全站唯一（例：`cl-c1-01`、`cl-p10-01`）。
  - `code`：大寫短代碼（例：`CL-01`、`CL-P10-1`）。
  - `order`：正整數，同 `book` 內依 `order` 由小到大排序。
- **事件排序規則（`events[]`）**：
  - 嚴格遵守 **`bar` 升冪 → `tick` 升冪 → `string` 升冪**（第 1 弦高音在前、第 6 弦低音在後；休止符 `isRest: true` 置於該 `(bar, tick)` 最後）。

### 2. Hanon 正式結構與缺少 `book` 欄位之分類規則
- 既有 `hanon-courses.js`（`EX-1`～`EX-10`）採 `bars[]` 舊結構且**未填寫 `book` 欄位**，維持 100% 向下相容。
- **分類與驗證規則**：
  - 凡課程物件含 `bars[]`（且無 `events[]`）而省略 `book` 欄位時，或位於 `book: "hanon"` 之批次檔中，驗證器與引擎一律將其歸類為 `"hanon"`，套用 `HanonCourse` Schema 驗證。
  - 若為新產出之 `Classical` 課程，則**禁止省略 `book`**，強制要求 `book: "classical"` 與 `events[]`。

---

## 四、JSON 交付目錄、進度分責與驗證標準

### 1. 本機交接目錄與分責進度檔（`course-inbox/`，已列入 `.gitignore`）
為徹底杜絕雙方同時寫入同一進度檔造成覆蓋衝突，採**分責分檔機制（方案 A）**：

| 路徑 | 寫入權限 | 用途 |
|---|---|---|
| `course-inbox/ready/` | Codex 寫入；AG 搬離 | 通過全部驗證、等待匯入的正式 JSON（單曲 `<id>.json` 或批次 `batch-<batchId>.json`） |
| `course-inbox/pending/` | Codex 寫入 | 待確認／含未支援記號或待授權把位之草稿（**嚴禁放進 `ready/`**） |
| `course-inbox/reports/` | Codex 寫入 | 批次轉換報告（`report-<batchId>.json`） |
| `course-inbox/done/` | Antigravity 寫入 | 匯入並推送至 GitHub 後，由 `ready/` 搬移至此封存 |
| `course-inbox/codex-progress.json` | **僅 Codex 可寫** | 記錄所有已轉錄課程的 `id`、`sourcePage`、`status`（`"ready"` / `"pending"`）與檔案路徑 |
| `course-inbox/ag-imported.json` | **僅 Antigravity 可寫** | 記錄所有已正式匯入上線的 `id`、`importedAt`、`gitCommit`、`engineTest` 狀態 |

- **零漏零重比對方式**：將 `codex-progress.json`（`status === "ready"`）與 `ag-imported.json`（已匯入 `id` 清單）取差集，即可立即確認是否有遺漏匯入；匯入前亦自動比對正式資料庫 `id`，若已存在則先請使用者確認覆蓋或跳過。

### 2. 交付檔案格式與輔助檔結構（須符合 [doc/course-schema.json](./doc/course-schema.json)）
- **單曲交付**：`course-inbox/ready/<id>.json`
- **批次交付**：`course-inbox/ready/batch-<batchId>.json`（外層 `book` 必須與內層所有課程分類一致，以下為可直接通過 Schema 的完整範例）：
```json
{
  "schemaVersion": "1.3",
  "batchId": "20261219-sample",
  "book": "classical",
  "generatedAt": "2026-12-19T13:30:00+08:00",
  "courses": {
    "cl-ex-natural": {
      "id": "cl-ex-natural",
      "book": "classical",
      "chapter": "DP",
      "unit": "半音階與還原記號",
      "order": 50,
      "code": "DP-50",
      "title": "升記號與還原記號範例",
      "timeSignature": "4/4",
      "events": [
        { "bar": 1, "tick": 0, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "i" },
        { "bar": 1, "tick": 4, "duration": 4, "string": 1, "fret": 2, "pitch": "F#4", "accidental": "♯", "rh": "m" },
        { "bar": 1, "tick": 8, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "accidental": "♮", "rh": "i" },
        { "bar": 1, "tick": 12, "duration": 4, "isRest": true }
      ]
    }
  }
}
```
- **輔助檔結構簡規**：
  - `course-inbox/codex-progress.json`（僅 Codex 寫入）：`{ schemaVersion, owner: "codex", updatedAt, items: [{ id, code, title, book, sourcePage, status: "ready"|"pending", file, notes }] }`
  - `course-inbox/ag-imported.json`（僅 AG 寫入）：`{ schemaVersion, owner: "antigravity", updatedAt, imported: [{ id, code, batchId, sourceFile, importedAt, gitCommit, cacheVersion, engineTest }] }`
  - `course-inbox/pending/<tempId>.json`（待確認草稿）：保留已辨識的課程欄位，並於外層或對應報告附註 `pendingReason` 與 `candidateOptions`（待使用者確認後再轉正式檔移入 `ready/`）。

### 3. 強制驗證規則（交付至 `ready/` 前 Codex 必須 100% 通過）
1. **JSON Schema 驗證**：完全符合 [doc/course-schema.json](./doc/course-schema.json)（無多餘未定義欄位、型別與枚舉皆合法）。
2. **ID 唯一性**：同一批次與目標既有資料庫中不得重複 `id`，且批次檔外層 key 須等於物件內 `id`。
3. **事件排序驗證**：`events[]` 嚴格遵守 `bar` 升冪 → `tick` 升冪 → `string` 升冪（休止符置末）。
4. **拍號、弱起拍與完整時間覆蓋驗證**：
   - `timeSignature` 僅允許 `"2/4"`（8）、`"3/4"`（12）、`"4/4"`（16）。
   - **弱起拍（`bar: 0`）與不完整尾小節（`endingTicks`）**：
     - `bar: 0` 僅於 `pickupTicks > 0` 時允許，`0 .. pickupTicks - 1` 須完整覆蓋。
     - 若設定 `endingTicks > 0`（且 `< barTicks`），最後一小節長度為 `endingTicks`，`0 .. endingTicks - 1` 須完整覆蓋。
     - 其餘正拍小節 `0 .. barTicks - 1` 須完整覆蓋，且音符與休止符之 `duration` 均須屬於 `[1, 2, 3, 4, 6, 8, 12, 16]`。
5. **同弦不重疊驗證**：同一 `bar` 內、相同 `string` 的任意兩事件，必須滿足 `prev.tick + prev.duration <= next.tick`。
6. **弦格與音高一致性驗證**：
   - `1 <= string <= 6`、`0 <= fret <= 22`。
   - `MIDI = openMidi[string] + fret` 必須與 `pitch`（Sounding Pitch）換算之 MIDI 100% 一致。
7. **連結線（`tieToNext`）嚴格驗證**：
   - 若事件標註 `tieToNext: true`，其後方必須存在連結目標音 `dst`，且同時滿足：
     - **時間連續性**：同小節須滿足 `src.tick + src.duration === dst.tick`；跨小節須滿足 `src.tick + src.duration === srcBarTicks` 且 `dst.bar === src.bar + 1 && dst.tick === 0`。
     - **同弦同格同音高**：`src.string === dst.string && src.fret === dst.fret && src.midi === dst.midi`。
     - **無重複撥弦標記**：`dst` 不得填寫 `rh`。

### 4. 四層驗證狀態區分與報告格式（`course-inbox/reports/report-<batchId>.json`）
轉換報告必須明確拆開以下 4 層驗證結果，不得混為一談：
- `scoreAudit`：`"passed" | "pending"`（原譜影像與轉錄內容之人工／視覺核對）
- `schemaValidation`：`"passed" | "failed"`（對應 `doc/course-schema.json` 之結構驗證）
- `musicValidation`：`"passed" | "failed"`（時間覆蓋、排序、同弦不重疊、音高一致、連結線連續性等音樂邏輯驗證）
- `engineTest`：`"not_run" | "passed" | "failed"`（由 Antigravity 匯入後於實際引擎播放與渲染測試之結果；Codex 交付時固定填 `"not_run"`）

```json
{
  "schemaVersion": "1.2",
  "batchId": "20261219-ch1",
  "updatedAt": "2026-12-19T12:00:00+08:00",
  "summary": {
    "total": 2,
    "ready": 1,
    "pending": 1
  },
  "readyCourses": [
    {
      "id": "cl-c1-01",
      "sourcePage": "P.10",
      "inferredFingering": false,
      "authorizedOverrides": [],
      "omittedNotations": ["crescendo (bar 4)"],
      "validation": {
        "scoreAudit": "passed",
        "schemaValidation": "passed",
        "musicValidation": "passed",
        "engineTest": "not_run"
      }
    }
  ],
  "pendingCourses": [
    {
      "tempId": "cl-p18-waltz",
      "sourcePage": "P.18",
      "reason": "含三連音與 6/8 複拍子，現行引擎尚未支援"
    }
  ]
}
```

---

## 五、正式 JSON 完整範例（全數通過 Schema 與音樂邏輯驗證）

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

### 範例 2：Classical 雙聲部（嚴格依 `bar → tick → string` 升冪排序）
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
    { "bar": 1, "tick": 0, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "lh": "0" },
    { "bar": 1, "tick": 0, "duration": 12, "string": 5, "fret": 3, "pitch": "C3", "rh": "p", "lh": "3" },
    { "bar": 1, "tick": 4, "duration": 4, "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "lh": "1" },
    { "bar": 1, "tick": 8, "duration": 4, "string": 3, "fret": 0, "pitch": "G3", "rh": "i", "lh": "0" },
    { "bar": 2, "tick": 0, "duration": 4, "string": 2, "fret": 0, "pitch": "B3", "rh": "m", "lh": "0" },
    { "bar": 2, "tick": 0, "duration": 12, "string": 6, "fret": 3, "pitch": "G2", "rh": "p", "lh": "3" },
    { "bar": 2, "tick": 4, "duration": 4, "string": 2, "fret": 3, "pitch": "D4", "rh": "m", "lh": "4" },
    { "bar": 2, "tick": 8, "duration": 4, "string": 1, "fret": 3, "pitch": "G4", "rh": "a", "lh": "4" }
  ]
}
```

### 範例 3：Classical 弱起拍與不完整尾小節（`pickupTicks: 4` + `endingTicks: 8` 無縫循環）
```json
{
  "id": "cl-ex-pickup",
  "book": "classical",
  "chapter": "Chapter Two：節奏變化",
  "unit": "單元 2：弱起拍練習",
  "order": 11,
  "code": "CL-11",
  "title": "3/4 拍一拍弱起與互補尾小節圓舞曲",
  "description": "從第 3 拍弱起進入，尾小節 2 拍（endingTicks: 8），循環播放無縫接回弱起拍。",
  "tempoHint": "♩=72",
  "timeSignature": "3/4",
  "pickupTicks": 4,
  "endingTicks": 8,
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    { "bar": 0, "tick": 0, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "lh": "0" },
    { "bar": 1, "tick": 0, "duration": 8, "string": 1, "fret": 3, "pitch": "G4", "rh": "a", "lh": "3" },
    { "bar": 1, "tick": 8, "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "rh": "m", "lh": "1" },
    { "bar": 2, "tick": 0, "duration": 8, "string": 2, "fret": 1, "pitch": "C4", "rh": "i", "lh": "1" }
  ]
}
```

### 範例 4：Classical 和弦（同 tick 三音齊奏，嚴格依 `string` 升冪）
```json
{
  "id": "cl-ex-chord",
  "book": "classical",
  "chapter": "Chapter Two：和弦齊奏",
  "unit": "單元 3：C 與 G7 和弦",
  "order": 12,
  "code": "CL-12",
  "title": "三音和弦同時撥奏練習",
  "description": "練習右手 p、m、a 同時撥響三音和弦。",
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

### 範例 5：Classical 跨小節連結線（`tieToNext: true`，時間連續且同弦同格）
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

### 範例 7：Hanon 課程（舊版 `bars[]` 向下相容結構，可省略 `book`）
```json
{
  "id": "ex-sample",
  "code": "EX-S",
  "title": "C 大調把位單音範例",
  "description": "維持 hanon-courses.js 原有 bars[] 結構，省略 book 時自動歸類為 hanon。",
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

### 範例 8：Classical 單聲部八分三連音（`ticksPerQuarter: 12`，4/4 拍 48 ticks，混用普通音符與休止符）
```json
{
  "id": "cl-ex-triplet-mono",
  "book": "classical",
  "chapter": "DP",
  "unit": "三連音練習（Triplets）",
  "order": 101,
  "code": "DP-T1",
  "title": "單聲部八分三連音與四分音符混用範例",
  "description": "每四分音符 12 ticks，八分三連音每音 4 ticks（起點 0、4、8），下一拍精準自 12 開始。",
  "tempoHint": "♩=66~84",
  "timeSignature": "4/4",
  "ticksPerQuarter": 12,
  "pickupTicks": 0,
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    { "bar": 1, "tick": 0,  "duration": 4,  "string": 1, "fret": 0, "pitch": "E4", "rh": "i", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q1" } },
    { "bar": 1, "tick": 4,  "duration": 4,  "string": 1, "fret": 1, "pitch": "F4", "rh": "m", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q1" } },
    { "bar": 1, "tick": 8,  "duration": 4,  "string": 1, "fret": 3, "pitch": "G4", "rh": "a", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q1" } },
    { "bar": 1, "tick": 12, "duration": 12, "string": 1, "fret": 0, "pitch": "E4", "rh": "i" },
    { "bar": 1, "tick": 24, "duration": 4,  "string": 2, "fret": 1, "pitch": "C4", "rh": "i", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q3" } },
    { "bar": 1, "tick": 28, "duration": 4,  "string": 2, "fret": 3, "pitch": "D4", "rh": "m", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q3" } },
    { "bar": 1, "tick": 32, "duration": 4,  "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q3" } },
    { "bar": 1, "tick": 36, "duration": 12, "isRest": true }
  ]
}
```

### 範例 9：Classical 多聲部三連音（持續低音 `duration: 48` 搭配連續 4 組高音八分三連音）
```json
{
  "id": "cl-ex-triplet-poly",
  "book": "classical",
  "chapter": "DP",
  "unit": "三連音練習（Triplets）",
  "order": 102,
  "code": "DP-T2",
  "title": "持續低音搭配連續四組八分三連音範例",
  "description": "4/4 拍共 48 ticks，低音 C3 持續整小節（48 ticks），上方連續 4 組八分三連音共 12 個音。",
  "tempoHint": "♩=60~80",
  "timeSignature": "4/4",
  "ticksPerQuarter": 12,
  "pickupTicks": 0,
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    { "bar": 1, "tick": 0,  "duration": 4,  "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q1" } },
    { "bar": 1, "tick": 0,  "duration": 48, "string": 5, "fret": 3, "pitch": "C3", "rh": "p", "lh": "3" },
    { "bar": 1, "tick": 4,  "duration": 4,  "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q1" } },
    { "bar": 1, "tick": 8,  "duration": 4,  "string": 3, "fret": 0, "pitch": "G3", "rh": "i", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q1" } },
    { "bar": 1, "tick": 12, "duration": 4,  "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q2" } },
    { "bar": 1, "tick": 16, "duration": 4,  "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q2" } },
    { "bar": 1, "tick": 20, "duration": 4,  "string": 3, "fret": 0, "pitch": "G3", "rh": "i", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q2" } },
    { "bar": 1, "tick": 24, "duration": 4,  "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q3" } },
    { "bar": 1, "tick": 28, "duration": 4,  "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q3" } },
    { "bar": 1, "tick": 32, "duration": 4,  "string": 3, "fret": 0, "pitch": "G3", "rh": "i", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q3" } },
    { "bar": 1, "tick": 36, "duration": 4,  "string": 1, "fret": 0, "pitch": "E4", "rh": "a", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q4" } },
    { "bar": 1, "tick": 40, "duration": 4,  "string": 2, "fret": 1, "pitch": "C4", "rh": "m", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q4" } },
    { "bar": 1, "tick": 44, "duration": 4,  "string": 3, "fret": 0, "pitch": "G3", "rh": "i", "tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q4" } }
  ]
}
```
