# 專案開發規範：Guitar Trainer（iPad 專用離線優先 PWA）

本專案定調為 **Guitar Trainer**，是專為 iPad 與桌機打造的純前端離線優先漸進式網頁應用程式（PWA），目前包含**音階練習**與**和弦練習**兩大核心練習模組（另含節拍器、間隔計時器、藍牙腳踏板控制與雲端設定備份）。所有協作與開發流程一律遵守以下規範：

## 1. 溝通與執行規範
- **語言**：一律使用**台灣繁體中文**回覆、撰寫介面文案與程式註解。
- **品牌定調**：所有對外文案、標題、說明與文件一律統稱為 **Guitar Trainer**，不再使用「吉他哈農視譜 & 三和弦練習器」或「吉他三和弦練習器」等舊稱。
- **修改流程**：修改檔案前直接執行變更，並在完成後清楚說明本次變更重點。
- **自動提交與推送 GitHub**：凡經過使用者確認的修改，在檢查 `git status` 並排除本地暫存、截圖或原始參考檔後，直接執行 `git add`、`git commit` 並推送（`git push`）至 GitHub 當前遠端分支。

## 2. 純前端靜態架構規範
- 維持純前端靜態架構（**Vanilla HTML / CSS / JavaScript + 響應式 SVG 指板與樂譜**），直接部署於 **GitHub Pages**。
- **相對路徑原則**：所有內部資源連結（CSS、JS、圖示、Manifest、Service Worker、快取清單等）一律使用相對路徑（`./`），禁止使用根目錄絕對路徑（`/`）。
- **零建置工具**：禁止導入任何需要 Node.js 編譯、打包或轉譯的框架與工具（例如 React、Vue、Vite、Webpack、Tailwind CLI、TypeScript 等）。

## 3. iPad 橫向與觸控鐵律
- **深色模式優先（Dark Mode）**：預設採用低眩光深色背景（如 `#080e1a` / `#0f172a`）與高對比音點色碼，適合長時間練琴。
- **橫向優先配置（Landscape）**：針對 iPad 橫向寬螢幕最佳化，最大化吉他指板橫向可視格數（支援 0–15 格全幅檢視與 0–22 格水平滑動）。
- **觸控目標尺寸**：所有可點擊按鈕、導覽項目與表單元件高度必須 `>= 44px`（建議 `44px`–`48px`）。
- **防止 iOS 自動放大**：所有 `input`、`select`、`textarea` 字體大小必須 `>= 16px`。
- **安全區域與動態視窗高度**：版面配置必須保留 `env(safe-area-inset-top)`、`env(safe-area-inset-right)`、`env(safe-area-inset-bottom)`、`env(safe-area-inset-left)` 與 `100dvh` 動態視窗高度（並於 `<meta name="viewport">` 啟用 `viewport-fit=cover`）。
- **畫布觸控防干擾**：凡專案中出現任何 `<canvas>` 元素，必須設定 `touch-action: none;` 以避免 Apple Pencil 或手指繪圖觸發瀏覽器捲動與縮放。

## 4. 架構擴充性鐵律
- **核心模組分離**：程式架構必須將以下職責清楚模組化分離，方便後續擴充新課程、音階、和弦、發聲、練習計時與筆記等功能：
  1. **樂理計算引擎（`MusicTheory`）**：獨立負責 12 半音、五度圈、和弦結構、同音異名解析與指板音位計算。
  2. **SVG 指板渲染器（`FretboardRenderer`）**：純視覺化渲染標準 6 弦指板、琴衍、品記與音點，並保留音點互動回呼掛鉤。
  3. **音階與課程視譜模組（`HanonModule` + `hanon-courses.js`）**：負責五線譜／六線譜（TAB）渲染、連動指板、空小節與區間循環播放。
  4. **高精度節拍器與共用音訊引擎（`MetronomeEngine`）**：管理全站唯一 `AudioContext` 實例（含 iPadOS 鎖屏喚醒防呆），所有發聲模組與間隔計時器皆須共用此實例。
  5. **輸入控制介面（`inputModule`）**：抽象化所有操作動作，預留 `registerCustomInput()`（已用於藍牙腳踏板與鍵盤快捷鍵）。
  6. **狀態管理與雲端同步（`StateStore` & `CloudSyncAdapter`）**：所有設定封裝於單一 `AppState` JSON 物件（含 `updatedAt` 時間戳）即時寫入 `localStorage`，並透過 GitHub Secret Gist 進行跨裝置同步；既有 `localStorage` 鍵名與 Gist 檔名須維持向下相容，切勿任意更名。

## 5. Service Worker 快取同步規範
- 每次修改 `index.html`、`style.css`、`app.js` 或任何靜態資源後，**必須同步遞增** `service-worker.js` 中的 `CACHE_NAME` 版號（例如由 `triads-pwa-v58` 遞增為 `triads-pwa-v59`），確保 iPad 離線快取能正確更新。
- 新增或移除靜態檔案時，必須同步更新 `service-worker.js` 的預先快取陣列 `PRECACHE_ASSETS`。

## 6. 專案里程碑提醒（待辦）
- **古典吉他教材 P.144 結案統計與註解提醒**：當本批古典吉他教材轉錄至 **P.144** 全部結束（或使用者告知已轉完 P.144）時，務必主動提醒使用者執行以下動作：
  1. 統計轉檔過程中「與原譜內容有出入」的全部課程（可掃描 `course-inbox/reports/` 內的調整／省略紀錄與 `courses-classical.js` 的 `lessonNotes`）。
  2. 與使用者討論如何在介面或資料上進行正式備註與註解。
  *(註：待完成此結案統計與討論後，即可將本待辦條目移除。)*
