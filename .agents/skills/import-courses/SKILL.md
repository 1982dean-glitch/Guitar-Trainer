---
name: import-courses
description: >-
  Use this skill when validating, importing, archiving, and publishing transcribed
  Guitar Trainer courses from course-inbox/ready/ (or re-checked files from
  course-inbox/pending/) into the official course database, or when adding a new
  textbook/course module to the import pipeline.
---

# Guitar Trainer 課程驗收與匯入發布技能

本技能規範 Antigravity 如何將 Codex 交付至 `course-inbox/ready/` 的課程 JSON 驗收、匯入正式課程資料庫、完成交接歸檔、更新離線快取版號並推送至 GitHub。

> [!CAUTION]
> **權限紅線**：
> - **絕對不可修改** `course-inbox/codex-progress.json`（該檔僅限 Codex 維護）。
> - 任何正式庫或靜態檔案變動，**必須同步遞增** `service-worker.js` 的 `CACHE_NAME` 版號。

---

## 1. 教材路由對照表（未來新增教材只需微調此區）

匯入時依課程 JSON 內的 `book` 欄位決定目標資料庫與全域變數：

| `book` 值 | 目標課程檔 | 全域變數 / 結構 | 備註 |
|---|---|---|---|
| `"classical"` | `courses-classical.js` | `window.CLASSICAL_COURSES`（Object，鍵為課程 `id`） | 三層階層目錄：`chapter` → `unit` → 單曲 |
| `"hanon"` | `hanon-courses.js` | 依既有 `hanon-courses.js` 結構 | 平鋪目錄 |

### 未來新增教材擴充步驟
若要導入全新教材系列（例如指彈、爵士或獨立練習本）：
1. 若沿用 `"classical"` 結構：直接給予新的 `chapter` 與 `unit`，**無須修改本技能**。
2. 若建立獨立新教材 JS 檔（例如 `courses-jazz.js`）：
   - 在上方對照表新增一筆 `book` → 目標檔案對應。
   - 在 `index.html` 引入該 JS 檔。
   - 將該檔路徑（`./courses-jazz.js`）加入 `service-worker.js` 的 `PRECACHE_ASSETS` 陣列。

---

## 2. 標準執行流程（SOP）

### 步驟一：盤點待匯入檔案
1. 檢查 `course-inbox/ready/` 目錄下是否有待處理的 `.json` 檔案。
2. 若使用者明確指定覆核 `course-inbox/pending/` 中的特定檔案（例如已解決疑點的曲目），先確認其問題已排除再納入本次驗收。
3. 若 `ready/` 為空且無指定檔案，回報目前無待匯入課程並結束。

### 步驟二：執行格式與防呆驗證
1. 先執行輔助驗證腳本進行快速初篩（於專案根目錄執行）：
   ```powershell
   python .agents/skills/import-courses/scripts/validate_inbox.py
   ```
2. 依據現行 [doc/course-schema.json](../../../doc/course-schema.json) 與 [COURSE_CONVERTER.md](../../../COURSE_CONVERTER.md) 複核以下關鍵項目：
   - **唯一性**：課程 `id` 不得與目標 JS 檔或 `course-inbox/ag-imported.json` 既有紀錄重複（除非明確執行「覆寫修訂」）。
   - **琴格範圍**：所有 `fret`（含 `harmonic.touchFret` 若有）須符合引擎範圍 `0–22`。
   - **拍號與時值**：`timeSignature` 須為已支援拍號（`2/2`、`2/4`、`3/4`、`4/4`、`3/8`、`6/8`、`9/8`、`12/8`），`ticksPerQuarter` 為 `4`（預設）或 `12`（三連音）。
   - **聲部與記號**：檢查 `voice`（`1..4`）、`tuplet`、`ornament`、`harmonic` 是否符合最新規範版本。
3. 若發現異常或原譜疑點：將檔案移回（或保留於）`course-inbox/pending/`，記錄原因並回報使用者，**不可強行匯入**。

### 步驟三：寫入正式課程資料庫
1. 依「教材路由對照表」開啟對應的課程 JS 檔（例如 `courses-classical.js`）。
2. 將通過驗證的課程物件寫入對應位置（維持既有縮排、欄位順序與結構）。
3. 更新檔案頂端註解的「最後更新日期」與「總堂數」。

### 步驟四：交接歸檔與紀錄更新
1. 將本次已成功匯入的 JSON 檔案從 `course-inbox/ready/`（或 `pending/`）搬移至 `course-inbox/done/`。
2. 更新 `course-inbox/ag-imported.json`：
   - 更新頂層 `updatedAt`（ISO 8601 `+08:00` 格式）。
   - 於 `imported` 陣列新增本次匯入之每筆課程紀錄（包含 `id`、`code`、`batchId`、`sourceFile`、`importedAt`、`gitCommit`、`cacheVersion`、`engineTest`）。
   - 註：若先更新紀錄再執行 Git commit，可於 commit 後補填最終短 hash，或於同次紀錄中標註對應版本。

### 步驟五：遞增 Service Worker 快取版號
1. 開啟 `service-worker.js`，將 `CACHE_NAME` 版號遞增（例如 `'guitar-trainer-pwa-v2.42'` → `'guitar-trainer-pwa-v2.43'`）。
2. 若本次有新增靜態檔案，確認已同步加入 `PRECACHE_ASSETS`（使用 `./` 相對路徑）。

### 步驟六：檢查與 Git 推送
1. 執行 `git status` 確認異動範圍正確，排除任何本地暫存、截圖或無關檔案。
2. 確認 JS 語法無誤（例如以 Node 或瀏覽器檢查無 syntax error）。
3. 依專案規範執行 `git add`、`git commit` 並 `git push` 至 `main` 分支。
4. 向使用者簡要回報：本次匯入的課程 `id`/`code`、更新後的總堂數、新的 `CACHE_NAME` 版號與 commit hash。
5. **結案里程碑檢查哨（P.144）**：檢查本次匯入批次（檔名、`sourcePage` 或 `course-inbox/reports/`）是否已到達 **P.144**（本批古典吉他教材終點）；若已達 P.144，務必在回報結尾明顯提醒使用者進行「轉檔與原譜內容出入之全體課程統計及註解討論」。
