# Guitar Trainer 課程轉錄與 JSON 交付規範（COURSE_CONVERTER.md）

- **規範版本**：`v1.12`
- **更新日期**：`2026-12-20`
- **正式 JSON Schema**：[doc/course-schema.json](./doc/course-schema.json)（Draft 2020-12，v1.12）
- **適用對象**：Codex（課程轉錄與 JSON 產出端）與 Antigravity（主程式開發與匯入發布端）
- **修訂摘要**：
  - `v1.12 (2026-12-20)`：正式新增 **琶音線（Arpeggiation，`arpeggio`）** 支援——支援同小節同拍和弦（含跨聲部齊奏）標記為同一琶音組；未標箭頭預設為 `"direction": "up"`（由低音到高音、純垂直波浪線），`"down"` 由高音到低音並於底端顯示向下箭頭（亦可用 `arrow: true/false` 顯式控制）；播放時於同一拍內依序短延遲觸發，嚴格限制總展開時間不超出和弦有效發聲區間且零偏移後續拍點與節拍器；新增範例 24。
  - `v1.11 (2026-12-20)`：正式新增 **重降記號（Double Flat，`𝄫`／`bb`）** 支援——**正式交付格式統一使用 `𝄫`**（如 `pitch: "B𝄫2"`、`pitch: "B𝄫3"`、`accidental: "𝄫"`），引擎與 Schema 亦向下相容 ASCII 寫法（`Bbb2`、`Bbb3`、`accidental: "bb"`）；五線譜保留原音名音位（如 `B`）並以跨平台雙降 SVG 繪製 `𝄫`，發聲按自然音降兩個半音計算（`B𝄫2` = A2 / MIDI 45，`B𝄫3` = A3 / MIDI 57），完整支援同小節內由重降改為單降、再還原之顯示與播放；新增範例 23。
  - `v1.9 (2026-12-20)`：正式新增 **自然泛音（Natural Harmonics，`harmonic`）** 支援——保留原譜記譜音高（`pitch`）、弦號（`string`）與輕觸格（`fret` / `touchFret`），並以 `harmonic.soundingPitch` 控制實際發聲 MIDI（如第 6 弦輕觸 12 格發音 `E3`）；五線譜繪製菱形符頭 `◇`、指板提示輕觸格位 `◇`；同時明訂「無拍號表例」以 `4/4` 等距格呈現之規則，新增範例 21。
  - `v1.8 (2026-12-20)`：正式新增 **2/2 拍（alla breve / 割拍記號）** 與 **重升記號（`𝄪` / `##` / `x`）**——`2/2` 以二分音符為主拍（`TPQ=4` 每主拍 8／每小節 16 ticks，`TPQ=12` 每主拍 24／每小節 48 ticks），譜面顯示割拍記號，節拍器與速度依二分音符計算並完整支援弱起拍與不完整尾小節；重升記號保留原譜音名拼音（如 `F𝄪4` 繪於 F 音位並以跨平台向量繪製 `𝄪`，發聲 MIDI 同 G4）；新增範例 19（2/2 拍）、範例 20（重升記號）。
  - `v1.7 (2026-12-19)`：正式升級 **第四聲部（`voice: 1 | 2 | 3 | 4`）** 與 **三種裝飾音（`ornament`：`grace` 倚音、`trill` 顫音、`mordent` 波音）**——採記譜與實際演奏分離設計，完整保留原譜裝飾音符號、臨時記號與主音時值，播放與指板動態同步且零小節時間偏移；新增範例 15～18。
  - `v1.6 (2026-12-19)`：正式升級 **3/8、6/8、9/8、12/8 拍支援**——沿用 `ticksPerQuarter`（`4`｜`12`）架構，`3/8` 支援三個八分音符拍點、`6/8`／`9/8`／`12/8` 支援附點四分音符複拍子分組與節拍器重音；同步支援弱起拍、不完整尾小節、三聲部、連結線、提前消音與十六分音符；新增範例 13（3/8 拍）、範例 14（6/8 複拍子）。
  - `v1.5 (2026-12-19)`：正式升級 **三聲部獨立節奏（`voice: 1 | 2 | 3`）** 與 **記譜／實際發聲時值分離（`playDuration`）**——支援三聲部獨立符桿／連桿／休止符垂直分層、聲部交錯不互換、同聲部跨小節連結線、同聲部和弦齊奏、同弦提前消音與跨聲部同弦同音合併發聲；清除舊版文件殘留之三連音與不完整尾小節矛盾條文；新增範例 10～12。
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
- **完整拍號支援（`timeSignature`，沿用 `ticksPerQuarter: 4 | 12` 架構）**：

| 拍號 | 主拍單位（BPM 對應拍點） | 每小節主拍數 | `TPQ = 4` 每小節 ticks | `TPQ = 12` 每小節 ticks | 連桿分組與節拍器重音 |
|---|---|---:|---:|---:|---|
| `"2/2"` | 二分音符（`𝅗𝅥`，alla breve） | 2 | `16`（每拍 `8`） | `48`（每拍 `24`） | 譜面繪割拍記號；短音每四分（4/12 ticks）連桿；2 大拍（強－弱） |
| `"2/4"` | 四分音符（`♩`） | 2 | `8` | `24` | 每拍 4/12 ticks；強－弱 |
| `"3/4"` | 四分音符（`♩`） | 3 | `12` | `36` | 每拍 4/12 ticks；強－弱－弱 |
| `"4/4"` | 四分音符（`♩`，預設） | 4 | `16` | `48` | 每拍 4/12 ticks；強－弱－次強－弱 |
| `"3/8"` | 八分音符（`♪`） | 3 | `6` | `18` | 整小節 3 個八分音符連桿；3 個八分拍點（強－弱－弱） |
| `"6/8"` | 附點四分音符（`♩.`，複二拍） | 2 | `12` | `36` | 每組 3 個八分音符（6/18 ticks）；2 大拍（強－弱），細分三等分八分 |
| `"9/8"` | 附點四分音符（`♩.`，複三拍） | 3 | `18` | `54` | 每組 3 個八分音符（6/18 ticks）；3 大拍（強－弱－弱），細分三等分八分 |
| `"12/8"` | 附點四分音符（`♩.`，複四拍） | 4 | `24` | `72` | 每組 3 個八分音符（6/18 ticks）；4 大拍（強－弱－次強－弱），細分三等分八分 |

- **Ticks 整數拍值基準（支援 `ticksPerQuarter: 4` 與 `ticksPerQuarter: 12`）**：
  - **`ticksPerQuarter: 4`（預設，可省略）**：合法 `duration` 為 `[1, 2, 3, 4, 6, 8, 12, 16, 18, 24]`（16分=1、8分=2、附點8分=3、4分=4、附點4分=6、2分=8、附點2分=12、全=16、9/8滿小節休止=18、12/8附點全音符／滿小節休止=24）。
  - **`ticksPerQuarter: 12`（含三連音課程專用）**：合法 `duration` 為 `[3, 4, 6, 8, 9, 12, 18, 24, 36, 48, 54, 72]`（16分=3、**8分三連音=4**、8分=6、**4分三連音=8**、附點8分=9、4分=12、附點4分=18、2分=24、附點2分=36、全=48、9/8滿小節休止=54、12/8附點全音符／滿小節休止=72）。
- **三連音群組標記（`tuplet`）**：
  - 於三連音事件（含三連音內的休止符）標註 `"tuplet": { "actual": 3, "normal": 2, "groupId": "b1-q1" }`（`groupId` 選填但建議填寫，格式如 `"b1-q1"` 表示第 1 小節第 1 拍）。
  - 一拍內八分三連音起點精確為 `0, 4, 8`，下一拍準確從 `12` 開始；播放器以 `performance.now()` 零累積誤差排程，長曲播放無漂移。
- **弱起拍與不完整尾小節（`pickupTicks` / `endingTicks`）**：
  - 課程層級可設 `pickupTicks > 0`（`bar: 0` 為弱起拍）與 **`endingTicks > 0`**（最後一小節實際長度，須小於標準小節 ticks）。
  - 多小節排版自動依比例縮窄弱起拍與不完整尾小節；循環播放時尾小節播完直接無縫銜接 `bar: 0`，不再額外補休止符等待。
- **休止符（`isRest: true`）**：
  - 完整支援繪製 **`[1, 2, 3, 4, 6, 8, 12, 16]`** 全系列休止符（含附點八分休止符 `3`、附點四分 `6`、附點二分 `12`）；播放時靜音、不亮指板，且不會中斷另一聲部正在延音的指板高亮。
- **自然泛音與八度人工泛音（`harmonic` 物件，v1.9／v1.10）**：
  - **自然泛音（`type: "natural"`）**：`{ "type": "natural", "soundingPitch": "E3", "touchFret": 12, "notation": "diamond" }`（`touchFret` 選填預設等於 `fret`，`notation` 選填預設 `"diamond"`）。
    - 外層 `pitch` 填原譜記譜音高（決定五線譜音位）、`string` 與 `fret` 填輕觸弦號與格數（指板提示 `◇` 輕觸位置）、`harmonic.soundingPitch` 填實際發聲音高（**自然泛音不套用 `MIDI(string, fret) === MIDI(pitch)` 之實音押弦檢查**）。
    - **無拍號表例之呈現規則**：如 P.93 上半部「30 個自然泛音表例」原譜未印拍號時，請使用 `"timeSignature": "4/4"` 作為等距展示格（湊滿 16 ticks），並於 `lessonNotes` 註明「原譜為無拍號泛音表例，本譜以 4/4 等距格呈現」。
  - **八度人工泛音（`type: "artificial"`，v1.10 新增）**：`{ "type": "artificial", "touchFret": 14, "soundingPitch": "B3", "notation": "harm" }`（`notation` 預設 `"harm"`）。
    - 外層 `string`、`fret`、`pitch` 分別記錄**弦號、左手按格、原譜記譜音高**（`MIDI(string, fret) === MIDI(pitch)` 必須一致）。
    - `harmonic.touchFret` 記錄右手輕觸格（八度人工泛音為 `fret + 12`），`harmonic.soundingPitch` 記錄實際播放音高（比按弦音高一個八度，`MIDI(soundingPitch) === MIDI(string, fret) + 12`）。
    - 譜面保留普通符頭並標示 `Harm.<touchFret>`，指板同時提示左手按格（紅點）與右手輕觸格（青藍 `◇<touchFret>`），播放只觸發一次泛音實音。
- **還原記號（`accidental: "♮"`）、重升記號（`accidental: "𝄪"`）與重降記號（`accidental: "𝄫"`）**：
  - 完整支援同小節內先升降／重升／重降、再單升單降或還原之顯示：`pitch` 須保留原譜拼音（如 `"F𝄪4"`／`"B𝄫3"`，亦相容 ASCII `"F##4"`／`"Bbb3"`，**正式交付格式請統一使用 `𝄪` 與 `𝄫`**；同小節改為單升／單降時填 `"F#4"`＋`"♯"` 或 `"Bb3"`＋`"♭"`，還原時填 `"F4"`／`"B3"`＋`"accidental": "♮"`）。
  - 重升記號發聲 MIDI 為自然音 `+2` 半音（例：`F𝄪4` = MIDI 67，與 `G4` 同音高，對應 1 弦 3 格）；重降記號發聲 MIDI 為自然音 `-2` 半音（例：`B𝄫2` = MIDI 45 與 `A2` 同音高，對應 5 弦 0 格；`B𝄫3` = MIDI 57 與 `A3` 同音高，對應 3 弦 2 格）。五線譜音符頭精準繪製於原字母音位並於左側以跨平台向量／雙符號繪製 `𝄪` 或 `𝄫`。
- **琶音線（`arpeggio`）**：
  - 欄位寫法：於 `ClassicalNoteEvent` 加入 `"arpeggio": { "direction": "up" | "down", "arrow"?: boolean, "groupId"?: string }`（若無特別選項可簡寫為 `{}`）。
  - **未標箭頭的預設方向**：未指定 `direction`（或僅設 `{}`／`{ "direction": "up" }`）時，預設為 **`"up"`（由低音到高音）** 且不繪製箭頭（純垂直波浪線）；設 `"direction": "down"` 時由高音到低音，並預設於波浪線底端繪製向下箭頭（若需顯示向上箭頭可設 `{ "direction": "up", "arrow": true }`）。
  - **跨聲部和弦標記方式**：同一小節、同一 `tick` 欲參與同一個琶音組的各聲部事件（例如 `voice: 1` 的高音群與 `voice: 3` 的低音），**各自加上相同的 `arpeggio` 物件**即可；省略 `groupId` 時同拍所有具 `arpeggio` 的音符會自動合併為同一組，若不參與琶音的聲部則不加 `arpeggio`（若同拍需拆兩組，可指定不同 `groupId`）。
  - **時值與節拍器邊界**：各音符保留原本 `tick`、`duration`、`playDuration` 與休止符不變；播放時僅在該拍內產生短延遲撥奏（單步 `<= 34ms`、總展開不超過最短有效發聲的 `45%` 且上限 `180ms`），絕不影響後續音符、他聲部或節拍器拍點。

### 2. 五級能力與轉錄處理分類（v1.12 正式授權表）

| 分類 | 項目 | 規則與做法 |
|---|---|---|
| **① 現行引擎已支援** | **2/2・2/4・3/4・4/4・3/8・6/8・9/8・12/8 拍**、0～22 格、`ticksPerQuarter`（`4`｜`12`）、**三連音（`tuplet: 3:2`）**、**四聲部獨立節奏（`voice: 1\|2\|3\|4`）與聲部交錯**、**三種裝飾音（`ornament`：`grace` 倚音、`trill` 顫音、`mordent` 波音）**、**琶音線（`arpeggio`：上行／下行／跨聲部）**、**重升記號（`𝄪`／`##`／`x`）與重降記號（`𝄫`／`bb`）**、**跨聲部獨立休止符與跨小節連結線**、**同弦提前消音（`playDuration`）與跨聲部同弦同音合併發聲**、`pickupTicks`、`endingTicks`、`♮/♯/♭/𝄪/𝄫`、和弦齊奏、`rh`/`lh`/`chord`/`circledString`/`lessonNotes` | 依 Schema 直接轉錄交付至 `ready/` |
| **② Codex 可直接轉換處理（已授權）** | 1. **重複前一小節 `%`**<br>2. **和弦重複斜線 `／`**<br>3. **第一／第二結尾（1st & 2nd Endings）**<br>4. **D.C. al Fine** | Codex 直接展開為實際演奏順序與完整事件（第一結尾接弱起拍可自然合併成滿拍小節）；於 `report-<batchId>.json` 記錄展開小節對照即可，不需逐次請示 |
| **③ 需使用者授權才能轉換** | 1. **原譜未標示弦格且有多種合理把位**<br>2. **省略原譜多聲部休止符**（註：v1.5+ 已支援用 `voice` 保留多聲部休止符，應優先完整保留，僅於使用者明確指示省略時才省略）<br>3. **使用 `playDuration` 縮短實際發聲時間**（僅於核對原譜確認無合理替代弦格、且符合本規範第 二.3 節同弦重疊處理原則或獲使用者授權時使用，並須於報告列明位置） | 未獲授權且無法依原譜確定者先放 `pending/`；符合授權條件者於 `report-<batchId>.json` 記錄 `authorizedOverrides` 與 `earlyMutePositions` |
| **④ 必須暫緩交付（放 `pending/`）** | 1. 琴格 23～24 格<br>2. 非常規拍號（如 `5/4`、`7/8` 等未列於 Schema 者）<br>3. 五連音／七連音等非整數 ticks<br>4. 同一時間、同一條弦出現**不同音高**（物理上無法演奏之錯誤） | 一律放入 `course-inbox/pending/` 並於報告說明原因，嚴禁放入 `ready/` |
| **⑤ 未來預計支援** | 原生反覆記號（Repeat / 1st-2nd Ending）、獨立圓滑線（Slur / H / P）、力度記號（`p/mf/f`）、保持按弦記號（`×----`）、延長記號（Fermata）與迴音（Turn） | 力度、保持按弦記號等目前僅寫入 `lessonNotes` 與 `omittedNotations`（注意力度 `p` 不可混入右手拇指 `rh: "p"`） |

### 3. 四聲部獨立節奏（`voice`）、裝飾音（`ornament`）與同弦提前消音（`playDuration`）（v1.7 更新）
- **四聲部獨立節奏（`voice: 1 | 2 | 3 | 4`）**：
  - 支援最多 4 個獨立聲部（`1`=高音旋律、`2`=中高內聲部、`3`=中低／低音聲部、`4`=第四聲部持續低音）；100% 向下相容既有 1～3 聲部與無 `voice` 課程。
  - 在 1～3 聲部小節中，`voice: 3` 維持低音角色（`rh` 右移安全下限、休止符偏下）；在含 `voice: 4` 的四聲部小節中，`voice: 4` 接手低音角色，休止符自動四層垂直分佈（`9 / 7 / 5 / 2`），各聲部獨立連桿、獨立跨小節連結線且聲部交錯絕不互換。
- **三種裝飾音（`ornament` 選填物件，僅非休止符事件；記譜與演奏分離、零小節時間偏移）**：
  - 主音維持原譜 `bar`、`tick`、`duration`（記譜時間覆蓋一律只看主音 `duration`，絕不造成小節偏移）：
  - **1. Grace Notes 倚音（`type: "grace"`）**：
    - `notes`（必填，1～4 個 `{ string, fret, pitch, accidental?, rh?, lh? }`）：依序於主音左側繪製縮小倚音符頭、斜線（`slash`，預設 `true`）、臨時記號、小弧線與小號 TAB 格數。
    - `style`（選填，`"slur"` 預設｜`"pluck"`）：`"slur"` 為同弦圓滑奏（實線弧線），`"pluck"` 為跨弦分撥（虛線弧線）。
    - 播放時從主音開頭借用極短演奏時間（總長不超過主音時值 42%），指板即時亮起橘金色倚音格位，隨即切回主音紅點。
  - **2. Trill 顫音（`type: "trill"`）**：
    - `aux`（必填，`{ string, fret, pitch, accidental? }`）：上方輔助音（若有 `accidental` 則繪製如 `tr♯` / `tr♮`）。
    - `speed`（選填，`"16th"` 預設｜`"32nd"`）與 `startOnUpper`（選填，預設 `false`，自該主音開始交替）。
    - 播放時於主音總發聲時間（含 `tieToNext` 累加）內快速交替主音與 `aux`，最後穩收於主音，指板同步閃動輔助音與主音。
  - **3. Mordente 波音（`type: "mordent"`）**：
    - `aux`（必填，`{ string, fret, pitch, accidental? }`）：輔助音。
    - `direction`（選填，`"upper"` 預設上波音｜`"lower"` 下波音加豎線）。
    - 播放時於主音開頭快速演奏「主音 → 輔助音 → 主音（持續至結束）」，總長 100% 等於主音原時值。
  - **裝飾音驗證規則**：`ornament.notes[]` 與 `ornament.aux` 的每顆音皆須通過 `1 <= string <= 6`、`0 <= fret <= 22` 與 `MIDI(string, fret) === MIDI(pitch)` 一致性檢查；**嚴禁將教材的「演奏示範譜」疊加成同時發聲的額外聲部**，應直接轉錄記譜譜面並掛上 `ornament`。
- **記譜時值與實際發聲時間分離（`playDuration`）**：
  - `duration`：完整保留原譜記譜時值（用於五線譜繪製與小節記譜時間覆蓋驗證）。
  - `playDuration`（選填，僅非休止符事件）：控制實際 Web Audio 發聲秒數與 6 弦指板亮燈結束點；省略時預設等於 `duration`；必填為正整數且 **`1 <= playDuration <= duration`**。
- **同弦重疊處理原則（7 點優先順序，嚴禁全面解除同弦重疊檢查）**：
  1. 優先核對原譜音高、時值、指法與聲部是否辨識正確。
  2. 如有符合原譜把位的合理替代弦格，**優先改用替代弦格**。
  3. 確定必須於同弦提前消音時，才使用 `playDuration` 縮短前音實際發聲時間（保留 `duration` 記譜時值）。
  4. **同一時間、同一條弦出現不同音高**，一律視為錯誤，不得交付至 `ready/`。
  5. **同一時間、同弦同音的跨聲部事件**（如 Voice 1 與 Voice 2 在同一 `(bar, tick)` 指向相同 `string` 與 `fret`）：引擎會自動**合併為單次 Web Audio 發聲**（取較長之有效發聲時值），避免重複觸發音訊造成相位失真。
  6. **`tieToNext` 與提前消音不得互相矛盾**：凡標註 `tieToNext: true` 之起始音，禁止設定 `playDuration < duration`（必須完整延音至下一個連結目標音）。
  7. 轉錄端凡使用 `playDuration` 之小節與拍點，必須於 `report-<batchId>.json` 明確列出（`earlyMutePositions`）。
- **連結線（`tieToNext: true`）**：
  - 支援同小節與跨小節連結線弧線（同排跨小節無縫相接）；播放時自動累加實際發聲時值（含長音動態衰減包絡），目標音不重複撥弦、不渲染撥弦記號、指板維持高亮。
  - **同聲部配對**：當事件指定 `voice` 時，引擎優先配對後方第一顆「同 `voice` 且同 `midi`」之非休止符事件；未指定 `voice` 時退回既有「後方第一顆同 `midi`」配對。
- **音高與同音異名（`pitch` / `noteName` / `accidental`）**：
  - **實際發聲 MIDI 一律由 `string` + `fret` 計算**（標準調弦實際音高：`1=E4(64)`, `2=B3(59)`, `3=G3(55)`, `4=D3(50)`, `5=A2(45)`, `6=E2(40)`）。
  - `pitch` 須填寫**吉他實際發聲音高（Sounding Pitch）**（例：5 弦 3 格 `"C3"`、2 弦 1 格 `"C4"`、1 弦空弦 `"E4"`）；引擎繪製高音譜表時會自動移高八度（`midi + 12`），並依 `pitch` / `noteName` 字母與升降還原記號（`♯/♭/♮`）精確處理同音異名。
- **指法與輔助標記**：
  - `rh`：右手撥弦指法（`"p"`、`"i"`、`"m"`、`"a"`）。
  - `lh`：左手按弦指法（`"0"`、`"1"`、`"2"`、`"3"`、`"4"`）；`hanon` 舊格式亦相容 `fg`（`"空"`、`"食"`、`"中"`、`"無"`、`"小"`）。
  - `chord`：小節頂部和弦標記（例：`"CM7"`、`"Dm7"`）。
  - `circledString`：譜底圈號數字（例：`5`、`8`）。
  - `lessonNotes`：課前重點說明條列。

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
3. **事件排序驗證**：`events[]` 嚴格遵守 `bar` 升冪 → `tick` 升冪 → `string` 升冪（同 `(bar, tick, string)` 跨聲部同音時依 `voice` 升冪；休止符置末並依 `voice` 升冪）。
4. **拍號、弱起拍、不完整尾小節與完整記譜時間覆蓋驗證**：
   - `timeSignature` 允許 `"2/2"`、`"2/4"`、`"3/4"`、`"4/4"`、`"3/8"`、`"6/8"`、`"9/8"`、`"12/8"`；`ticksPerQuarter` 僅允許 `4`（預設）或 `12`。
   - **記譜完整性一律依 `duration` 核對**（不受 `playDuration` 影響）：
     - `bar: 0` 僅於 `pickupTicks > 0` 時允許，`0 .. pickupTicks - 1` 須完整覆蓋。
     - 若設定 `endingTicks > 0`（且 `< barTicks`），最後一小節長度為 `endingTicks`，`0 .. endingTicks - 1` 須完整覆蓋。
     - 其餘正拍小節 `0 .. barTicks - 1` 須完整覆蓋，且音符與休止符之 `duration` 均須符合所屬 `ticksPerQuarter` 之合法拍值集合。
5. **同弦實際發聲不重疊驗證（依 `playDuration ?? duration` 核對）**：
   - 凡填寫 `playDuration` 時，必須滿足 `1 <= playDuration <= duration`（正整數）。
   - 同一 `bar` 內、相同 `string` 的任意兩非休止符事件：
     - 若起點不同（`prev.tick < next.tick`）：必須滿足 **`prev.tick + (prev.playDuration ?? prev.duration) <= next.tick`**。
     - 若起點相同（`prev.tick === next.tick`）：
       - **不同音高（`prev.fret !== next.fret`）**：一律視為錯誤，禁止交付！
       - **同弦同音跨聲部齊奏（`prev.fret === next.fret && prev.voice !== next.voice`）**：允許記譜，由引擎合併為單次發聲（取較長 `playDuration ?? duration`），且須確保該音結束前不被同弦後續音符重疊。
6. **弦格與音高一致性驗證**：
   - `1 <= string <= 6`、`0 <= fret <= 22`。
   - `MIDI = openMidi[string] + fret` 必須與 `pitch`（Sounding Pitch）換算之 MIDI 100% 一致。
7. **連結線（`tieToNext`）嚴格驗證**：
   - 若事件標註 `tieToNext: true`，必須滿足：
     - **不得與提前消音矛盾**：不得設定 `playDuration < duration`。
     - **時間連續性**：同小節須滿足 `src.tick + src.duration === dst.tick`；跨小節須滿足 `src.tick + src.duration === srcBarTicks` 且 `dst.bar === src.bar + 1 && dst.tick === 0`。
     - **同聲部、同弦同格同音高**：若指定 `voice`，須 `src.voice === dst.voice`；且必須 `src.string === dst.string && src.fret === dst.fret && src.midi === dst.midi`。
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

### 範例 10：Classical 三聲部獨立節奏（3/4 拍，持續低音 `voice: 3` ＋ 八分內聲部 `voice: 2` ＋ 四分旋律 `voice: 1`）
```json
{
  "id": "cl-ex-three-voices",
  "book": "classical",
  "chapter": "DP",
  "unit": "三聲部獨立節奏",
  "order": 110,
  "code": "DP-V3",
  "title": "三聲部獨立節奏範例（Giuliani Moderato 織體）",
  "description": "3/4 拍三聲部織體：低音 C3 持續 3 拍（voice 3）、中音 G3 走各拍後半拍（voice 2）、高音 G4／E4 走第 2 與第 3 拍（voice 1）。",
  "tempoHint": "♩=72~96",
  "timeSignature": "3/4",
  "bpm": 80,
  "tonicPc": 0,
  "events": [
    { "bar": 1, "tick": 0,  "duration": 12, "string": 5, "fret": 3, "pitch": "C3", "voice": 3, "rh": "p", "lh": "3" },
    { "bar": 1, "tick": 0,  "duration": 4,  "isRest": true, "voice": 1 },
    { "bar": 1, "tick": 2,  "duration": 2,  "string": 3, "fret": 0, "pitch": "G3", "voice": 2, "rh": "i" },
    { "bar": 1, "tick": 4,  "duration": 4,  "string": 1, "fret": 3, "pitch": "G4", "voice": 1, "rh": "a", "lh": "4" },
    { "bar": 1, "tick": 6,  "duration": 2,  "string": 3, "fret": 0, "pitch": "G3", "voice": 2, "rh": "i" },
    { "bar": 1, "tick": 8,  "duration": 4,  "string": 1, "fret": 0, "pitch": "E4", "voice": 1, "rh": "a" },
    { "bar": 1, "tick": 10, "duration": 2,  "string": 3, "fret": 0, "pitch": "G3", "voice": 2, "rh": "i" }
  ]
}
```

### 範例 11：Classical 同弦提前消音 `playDuration`（同弦同音重彈與同弦換格）
```json
{
  "id": "cl-ex-play-duration",
  "book": "classical",
  "chapter": "DP",
  "unit": "多聲部同弦提前消音",
  "order": 111,
  "code": "DP-PD",
  "title": "記譜時值與實際發聲時值分離範例（playDuration）",
  "description": "保留原譜完整記譜時值 duration，透過 playDuration 提前結束同弦前音，讓同弦後續同音重彈（第 1 小節）與換格音（第 2 小節）正常接續發聲。",
  "tempoHint": "♩=66~80",
  "timeSignature": "4/4",
  "bpm": 72,
  "tonicPc": 4,
  "events": [
    { "bar": 1, "tick": 0,  "duration": 4, "string": 1, "fret": 1, "pitch": "F4", "accidental": "♮", "voice": 1, "rh": "a" },
    { "bar": 1, "tick": 0,  "duration": 4, "string": 6, "fret": 0, "pitch": "E2", "voice": 3, "rh": "p" },
    { "bar": 1, "tick": 4,  "duration": 2, "string": 1, "fret": 0, "pitch": "E4", "voice": 1, "rh": "a" },
    { "bar": 1, "tick": 4,  "duration": 4, "playDuration": 2, "string": 2, "fret": 0, "pitch": "B3", "voice": 2, "rh": "m" },
    { "bar": 1, "tick": 4,  "duration": 4, "string": 3, "fret": 1, "pitch": "G#3", "accidental": "♯", "voice": 2, "rh": "i" },
    { "bar": 1, "tick": 6,  "duration": 2, "string": 2, "fret": 0, "pitch": "B3", "voice": 1, "rh": "m" },
    { "bar": 1, "tick": 8,  "duration": 8, "string": 2, "fret": 3, "pitch": "D4", "voice": 1, "rh": "m" },
    { "bar": 1, "tick": 8,  "duration": 8, "string": 5, "fret": 0, "pitch": "A2", "voice": 3, "rh": "p" },
    { "bar": 2, "tick": 0,  "duration": 8, "string": 5, "fret": 0, "pitch": "A2", "voice": 3, "rh": "p" },
    { "bar": 2, "tick": 0,  "duration": 8, "isRest": true, "voice": 1 },
    { "bar": 2, "tick": 8,  "duration": 8, "playDuration": 4, "string": 2, "fret": 1, "pitch": "C4", "voice": 2, "rh": "m", "lh": "1" },
    { "bar": 2, "tick": 12, "duration": 4, "string": 2, "fret": 3, "pitch": "D4", "voice": 1, "rh": "m", "lh": "3" }
  ]
}
```

### 範例 12：Classical 跨聲部休止符與跨小節獨立連結線（含聲部交錯）
```json
{
  "id": "cl-ex-cross-voice-tie",
  "book": "classical",
  "chapter": "DP",
  "unit": "跨聲部休止符與連結線",
  "order": 112,
  "code": "DP-VT",
  "title": "三聲部跨小節連結線、休止符與聲部交錯範例",
  "description": "示範 voice 3 低音與 voice 2 中音跨小節各自獨立連結延音，voice 1 休止符不中斷他聲部發聲，且聲部交錯時維持原聲部符桿方向。",
  "tempoHint": "♩=66~84",
  "timeSignature": "3/4",
  "bpm": 72,
  "tonicPc": 4,
  "events": [
    { "bar": 1, "tick": 0, "duration": 4, "string": 2, "fret": 0, "pitch": "B3", "voice": 1, "rh": "m" },
    { "bar": 1, "tick": 0, "duration": 12, "string": 6, "fret": 0, "pitch": "E2", "voice": 3, "rh": "p", "tieToNext": true },
    { "bar": 1, "tick": 4, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "voice": 1, "rh": "a" },
    { "bar": 1, "tick": 4, "duration": 8, "string": 3, "fret": 0, "pitch": "G3", "voice": 2, "rh": "i", "tieToNext": true },
    { "bar": 1, "tick": 8, "duration": 4, "isRest": true, "voice": 1 },
    { "bar": 2, "tick": 0, "duration": 4, "string": 3, "fret": 0, "pitch": "G3", "voice": 2 },
    { "bar": 2, "tick": 0, "duration": 12, "string": 6, "fret": 0, "pitch": "E2", "voice": 3 },
    { "bar": 2, "tick": 0, "duration": 4, "isRest": true, "voice": 1 },
    { "bar": 2, "tick": 4, "duration": 8, "string": 2, "fret": 0, "pitch": "B3", "voice": 1, "rh": "m" },
    { "bar": 2, "tick": 4, "duration": 8, "string": 3, "fret": 2, "pitch": "A3", "voice": 2, "rh": "i", "lh": "2" }
  ]
}
```

### 範例 13：Classical 3/8 拍（含八分弱起拍、不完整尾小節、十六分音符與雙聲部）
```json
{
  "id": "cl-ex-meter-3-8",
  "book": "classical",
  "chapter": "DP",
  "unit": "三八拍（3/8）",
  "order": 113,
  "code": "DP-38",
  "title": "3/8 拍弱起、十六分音符與雙聲部範例",
  "description": "3/8 拍每小節 6 ticks（三個八分音符拍點），含 2 ticks 八分弱起拍、十六分音符與 4 ticks 互補不完整尾小節。",
  "tempoHint": "♪=108~132",
  "timeSignature": "3/8",
  "pickupTicks": 2,
  "endingTicks": 4,
  "bpm": 116,
  "tonicPc": 0,
  "events": [
    { "bar": 0, "tick": 0, "duration": 2, "string": 3, "fret": 0, "pitch": "G3", "voice": 1, "rh": "i" },
    { "bar": 0, "tick": 0, "duration": 2, "isRest": true, "voice": 3 },
    { "bar": 1, "tick": 0, "duration": 4, "string": 5, "fret": 3, "pitch": "C3", "voice": 3, "rh": "p" },
    { "bar": 1, "tick": 0, "duration": 1, "isRest": true, "voice": 1 },
    { "bar": 1, "tick": 1, "duration": 1, "string": 1, "fret": 0, "pitch": "E4", "voice": 1, "rh": "a" },
    { "bar": 1, "tick": 2, "duration": 1, "string": 2, "fret": 1, "pitch": "C4", "voice": 1, "rh": "m" },
    { "bar": 1, "tick": 3, "duration": 1, "string": 1, "fret": 0, "pitch": "E4", "voice": 1, "rh": "a" },
    { "bar": 1, "tick": 4, "duration": 2, "string": 3, "fret": 0, "pitch": "G3", "voice": 1, "rh": "i" },
    { "bar": 1, "tick": 4, "duration": 2, "isRest": true, "voice": 3 },
    { "bar": 2, "tick": 0, "duration": 4, "string": 2, "fret": 1, "pitch": "C4", "voice": 1, "rh": "m" },
    { "bar": 2, "tick": 0, "duration": 4, "string": 5, "fret": 3, "pitch": "C3", "voice": 3, "rh": "p" }
  ]
}
```

### 範例 14：Classical 6/8 複拍子（附點四分 2 大拍分組、三聲部與跨小節連結線）
```json
{
  "id": "cl-ex-meter-6-8",
  "book": "classical",
  "chapter": "DP",
  "unit": "複拍子（6/8・9/8・12/8）",
  "order": 114,
  "code": "DP-68",
  "title": "6/8 複拍子船歌織體範例",
  "description": "6/8 拍每小節 12 ticks（2 個附點四分音符大拍，每大拍 6 ticks 連桿分組），低音持續附點二分音符（12 ticks）並跨小節連結。",
  "tempoHint": "♩.=56~72",
  "timeSignature": "6/8",
  "bpm": 64,
  "tonicPc": 0,
  "events": [
    { "bar": 1, "tick": 0,  "duration": 2,  "string": 1, "fret": 0, "pitch": "E4", "voice": 1, "rh": "a" },
    { "bar": 1, "tick": 0,  "duration": 12, "string": 5, "fret": 3, "pitch": "C3", "voice": 3, "rh": "p", "tieToNext": true },
    { "bar": 1, "tick": 2,  "duration": 2,  "string": 2, "fret": 1, "pitch": "C4", "voice": 1, "rh": "m" },
    { "bar": 1, "tick": 4,  "duration": 2,  "string": 3, "fret": 0, "pitch": "G3", "voice": 1, "rh": "i" },
    { "bar": 1, "tick": 6,  "duration": 2,  "string": 1, "fret": 3, "pitch": "G4", "voice": 1, "rh": "a" },
    { "bar": 1, "tick": 8,  "duration": 2,  "string": 2, "fret": 1, "pitch": "C4", "voice": 1, "rh": "m" },
    { "bar": 1, "tick": 10, "duration": 2,  "string": 3, "fret": 0, "pitch": "G3", "voice": 1, "rh": "i" },
    { "bar": 2, "tick": 0,  "duration": 6,  "string": 1, "fret": 0, "pitch": "E4", "voice": 1, "rh": "a" },
    { "bar": 2, "tick": 0,  "duration": 12, "string": 5, "fret": 3, "pitch": "C3", "voice": 3 },
    { "bar": 2, "tick": 6,  "duration": 6,  "isRest": true, "voice": 1 }
  ]
}
```

### 範例 15：Classical 第四聲部獨立節奏（`voice: 1..4`，含跨小節持續低音連結線）
```json
{
  "id": "cl-ex-four-voices",
  "book": "classical",
  "chapter": "DP",
  "unit": "四聲部對位",
  "order": 115,
  "code": "DP-V4",
  "title": "四聲部獨立時值與跨小節持續低音範例（Sor Prelude in B Minor 織體）",
  "description": "3/4 拍四聲部織體：voice 1 高音 D4、voice 2 內聲部八分 B3、voice 3 次低音 F♯3、voice 4 持續低音 B2 跨小節連結。",
  "tempoHint": "♩=72~96",
  "timeSignature": "3/4",
  "bpm": 80,
  "tonicPc": 11,
  "events": [
    { "bar": 1, "tick": 0,  "duration": 8,  "string": 2, "fret": 3, "pitch": "D4",  "voice": 1, "lh": "2" },
    { "bar": 1, "tick": 0,  "duration": 12, "string": 5, "fret": 2, "pitch": "B2",  "voice": 4, "rh": "p", "lh": "1", "tieToNext": true },
    { "bar": 1, "tick": 2,  "duration": 2,  "string": 3, "fret": 4, "pitch": "B3",  "voice": 2, "lh": "4" },
    { "bar": 1, "tick": 4,  "duration": 8,  "string": 4, "fret": 4, "pitch": "F#3", "accidental": "♯", "voice": 3, "lh": "3" },
    { "bar": 1, "tick": 6,  "duration": 2,  "string": 3, "fret": 4, "pitch": "B3",  "voice": 2 },
    { "bar": 1, "tick": 8,  "duration": 4,  "string": 2, "fret": 3, "pitch": "D4",  "voice": 1 },
    { "bar": 1, "tick": 10, "duration": 2,  "string": 3, "fret": 4, "pitch": "B3",  "voice": 2 },
    { "bar": 2, "tick": 0,  "duration": 12, "string": 1, "fret": 2, "pitch": "F#4", "accidental": "♯", "voice": 1, "lh": "1" },
    { "bar": 2, "tick": 0,  "duration": 12, "string": 5, "fret": 2, "pitch": "B2",  "voice": 4 }
  ]
}
```

### 範例 16：Classical 裝飾音 — Grace Notes 倚音（同弦圓滑奏 `slur` 與跨弦分撥 `pluck`）
```json
{
  "id": "cl-ex-orn-grace",
  "book": "classical",
  "chapter": "DP",
  "unit": "裝飾音（Ornaments）",
  "order": 116,
  "code": "DP-GR",
  "title": "倚音範例（同弦圓滑奏與跨弦分撥）",
  "description": "第 1 小節為同弦圓滑倚音（style: slur），第 2 小節為跨弦分別撥奏倚音（style: pluck），均不改變主音小節時間。",
  "tempoHint": "♩=66~84",
  "timeSignature": "4/4",
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    {
      "bar": 1, "tick": 0, "duration": 4, "string": 1, "fret": 0, "pitch": "E4", "rh": "a",
      "ornament": {
        "type": "grace", "slash": true, "style": "slur",
        "notes": [{ "string": 1, "fret": 1, "pitch": "F4", "lh": "1" }]
      }
    },
    {
      "bar": 1, "tick": 4, "duration": 4, "string": 1, "fret": 5, "pitch": "A4", "rh": "a",
      "ornament": {
        "type": "grace", "slash": true, "style": "slur",
        "notes": [{ "string": 1, "fret": 3, "pitch": "G4", "lh": "1" }]
      }
    },
    { "bar": 1, "tick": 8, "duration": 8, "string": 1, "fret": 0, "pitch": "E4", "rh": "a" },
    {
      "bar": 2, "tick": 0, "duration": 8, "string": 3, "fret": 2, "pitch": "A3", "rh": "m",
      "ornament": {
        "type": "grace", "slash": true, "style": "pluck",
        "notes": [{ "string": 4, "fret": 0, "pitch": "D3", "rh": "p" }]
      }
    },
    { "bar": 2, "tick": 8, "duration": 8, "isRest": true }
  ]
}
```

### 範例 17：Classical 裝飾音 — Trill 顫音（`type: "trill"`）
```json
{
  "id": "cl-ex-orn-trill",
  "book": "classical",
  "chapter": "DP",
  "unit": "裝飾音（Ornaments）",
  "order": 117,
  "code": "DP-TR",
  "title": "顫音範例（F♯4 與 G♯4 快速交替）",
  "description": "保留全音符 F♯4 記譜時值，上方標註 tr 並於原時值內快速交替 F♯4 與 G♯4，最後收於 F♯4。",
  "tempoHint": "♩=66~80",
  "timeSignature": "4/4",
  "bpm": 72,
  "tonicPc": 4,
  "events": [
    {
      "bar": 1, "tick": 0, "duration": 16, "string": 1, "fret": 2, "pitch": "F#4", "accidental": "♯", "rh": "i", "lh": "1",
      "ornament": {
        "type": "trill",
        "aux": { "string": 1, "fret": 4, "pitch": "G#4", "accidental": "♯" },
        "speed": "16th",
        "startOnUpper": false
      }
    }
  ]
}
```

### 範例 18：Classical 裝飾音 — Mordente 波音（`type: "mordent"`）
```json
{
  "id": "cl-ex-orn-mordent",
  "book": "classical",
  "chapter": "DP",
  "unit": "裝飾音（Ornaments）",
  "order": 118,
  "code": "DP-MD",
  "title": "波音範例（主音 → 上方輔助音 → 主音）",
  "description": "保留原主音記譜時值與臨時記號，播放時於開頭快速演奏主音、輔助音、主音三音型。",
  "tempoHint": "♩=66~84",
  "timeSignature": "4/4",
  "bpm": 72,
  "tonicPc": 0,
  "events": [
    {
      "bar": 1, "tick": 0, "duration": 8, "string": 1, "fret": 0, "pitch": "E4", "rh": "a",
      "ornament": {
        "type": "mordent",
        "direction": "upper",
        "aux": { "string": 1, "fret": 1, "pitch": "F4" }
      }
    },
    {
      "bar": 1, "tick": 8, "duration": 8, "string": 2, "fret": 3, "pitch": "D4", "rh": "m",
      "ornament": {
        "type": "mordent",
        "direction": "upper",
        "aux": { "string": 2, "fret": 4, "pitch": "D#4", "accidental": "♯" }
      }
    }
  ]
}
```

### 範例 19：Classical 2/2 拍（alla breve，二分音符為主拍，含弱起拍與不完整尾小節）
```json
{
  "id": "cl-ex-meter-2-2",
  "book": "classical",
  "chapter": "DP",
  "unit": "二二拍（alla breve）",
  "order": 119,
  "code": "DP-22",
  "title": "2/2 割拍範例（二分音符主拍、弱起與尾小節互補）",
  "description": "2/2 拍每小節 2 個二分音符主拍（TPQ=4 時每拍 8 ticks、每小節 16 ticks），譜面顯示割拍記號，弱起 4 ticks 與尾小節 12 ticks 互補。",
  "tempoHint": "𝅗𝅥=56~72",
  "timeSignature": "2/2",
  "pickupTicks": 4,
  "endingTicks": 12,
  "bpm": 60,
  "tonicPc": 9,
  "events": [
    { "bar": 0, "tick": 0,  "duration": 4,  "string": 1, "fret": 0, "pitch": "E4",  "voice": 1, "rh": "a" },
    { "bar": 0, "tick": 0,  "duration": 4,  "isRest": true, "voice": 3 },
    { "bar": 1, "tick": 0,  "duration": 8,  "string": 1, "fret": 5, "pitch": "A4",  "voice": 1, "rh": "a", "lh": "4" },
    { "bar": 1, "tick": 0,  "duration": 16, "string": 5, "fret": 0, "pitch": "A2",  "voice": 3, "rh": "p" },
    { "bar": 1, "tick": 4,  "duration": 4,  "string": 2, "fret": 2, "pitch": "C#4", "accidental": "♯", "voice": 2, "rh": "m", "lh": "1" },
    { "bar": 1, "tick": 8,  "duration": 8,  "string": 1, "fret": 4, "pitch": "G#4", "accidental": "♯", "voice": 1, "rh": "a", "lh": "3" },
    { "bar": 1, "tick": 12, "duration": 4,  "string": 2, "fret": 0, "pitch": "B3",  "voice": 2, "rh": "m" },
    { "bar": 2, "tick": 0,  "duration": 12, "string": 1, "fret": 5, "pitch": "A4",  "voice": 1, "rh": "a", "lh": "4" },
    { "bar": 2, "tick": 0,  "duration": 12, "string": 5, "fret": 0, "pitch": "A2",  "voice": 3, "rh": "p" }
  ]
}
```

### 範例 20：Classical 重升記號 `𝄪`（保留原譜拼音 `F𝄪` 與同小節臨時記號還原）
```json
{
  "id": "cl-ex-double-sharp",
  "book": "classical",
  "chapter": "DP",
  "unit": "重升記號（𝄪）",
  "order": 120,
  "code": "DP-DS",
  "title": "重升記號 F𝄪 與同小節還原範例（E 大調 3/4 拍）",
  "description": "保留原譜音名 F𝄪4（1 弦 3 格，MIDI 67 與 G4 同音高），譜面繪於 F 音位並顯示 𝄪，同小節後續還原為 F♯4 或 F♮4。",
  "tempoHint": "♩=72~96",
  "timeSignature": "3/4",
  "bpm": 80,
  "tonicPc": 4,
  "events": [
    { "bar": 1, "tick": 0, "duration": 4,  "string": 1, "fret": 2, "pitch": "F#4", "accidental": "♯", "voice": 1, "rh": "a", "lh": "1" },
    { "bar": 1, "tick": 0, "duration": 12, "string": 6, "fret": 0, "pitch": "E2",  "voice": 3, "rh": "p" },
    { "bar": 1, "tick": 4, "duration": 4,  "string": 1, "fret": 3, "pitch": "F𝄪4", "accidental": "𝄪", "voice": 1, "rh": "m", "lh": "2" },
    { "bar": 1, "tick": 8, "duration": 4,  "string": 1, "fret": 4, "pitch": "G#4", "accidental": "♯", "voice": 1, "rh": "a", "lh": "3" },
    { "bar": 2, "tick": 0, "duration": 4,  "string": 1, "fret": 3, "pitch": "F𝄪4", "accidental": "𝄪", "voice": 1, "rh": "a", "lh": "2" },
    { "bar": 2, "tick": 0, "duration": 12, "string": 5, "fret": 2, "pitch": "B2",  "voice": 3, "rh": "p" },
    { "bar": 2, "tick": 4, "duration": 4,  "string": 1, "fret": 2, "pitch": "F#4", "accidental": "♯", "voice": 1, "rh": "m", "lh": "1" },
    { "bar": 2, "tick": 8, "duration": 4,  "string": 1, "fret": 1, "pitch": "F4",  "accidental": "♮", "voice": 1, "rh": "i", "lh": "1" }
  ]
}
```

### 範例 21：Classical 自然泛音（`harmonic`，含第 6 弦 12/7/5 格實音對應）
```json
{
  "id": "cl-ex-natural-harmonics",
  "book": "classical",
  "chapter": "DP",
  "unit": "自然泛音（Natural Harmonics）",
  "order": 121,
  "code": "DP-H1",
  "title": "第 6 弦自然泛音範例（12／7／5 格）",
  "description": "保留原譜記譜音高與輕觸格，指板以 ◇ 提示輕觸位置，播放使用泛音實際音高（12 格 E3、7 格 B3、5 格 E4）。",
  "tempoHint": "♩=60~80",
  "timeSignature": "4/4",
  "bpm": 72,
  "tonicPc": 4,
  "lessonNotes": [
    "原譜為無拍號泛音表例，本譜以 4/4 等距格呈現。",
    "左手手指輕觸琴衍正上方琴弦（不壓實），右手撥弦後立即輕放。"
  ],
  "events": [
    {
      "bar": 1, "tick": 0, "duration": 4, "string": 6, "fret": 12, "pitch": "E2", "rh": "p",
      "harmonic": { "type": "natural", "soundingPitch": "E3", "touchFret": 12, "notation": "diamond" }
    },
    {
      "bar": 1, "tick": 4, "duration": 4, "string": 6, "fret": 7, "pitch": "E2", "rh": "p",
      "harmonic": { "type": "natural", "soundingPitch": "B3", "touchFret": 7, "notation": "diamond" }
    },
    {
      "bar": 1, "tick": 8, "duration": 4, "string": 6, "fret": 5, "pitch": "E2", "rh": "p",
      "harmonic": { "type": "natural", "soundingPitch": "E4", "touchFret": 5, "notation": "diamond" }
    },
    {
      "bar": 1, "tick": 12, "duration": 4, "isRest": true }
  ]
}
```

### 範例 22：Classical 八度人工泛音（`harmonic.type: "artificial"`，左手按格＋右手輕觸格＋高八度實音）
```json
{
  "id": "cl-ex-artificial-harmonics",
  "book": "classical",
  "chapter": "DP",
  "unit": "人工泛音（Artificial Harmonics）",
  "order": 122,
  "code": "DP-H2",
  "title": "八度人工泛音範例（左手按格＋右手觸格＋高八度實音）",
  "description": "外層 string/fret/pitch 記錄左手按格與原譜音高，harmonic.touchFret 記錄右手輕觸格（fret + 12），harmonic.soundingPitch 記錄實際高八度實音。",
  "tempoHint": "♩=60~80",
  "timeSignature": "3/4",
  "bpm": 72,
  "tonicPc": 4,
  "events": [
    {
      "bar": 1, "tick": 0, "duration": 4, "string": 6, "fret": 0, "pitch": "E2", "rh": "p",
      "harmonic": { "type": "artificial", "touchFret": 12, "soundingPitch": "E3", "notation": "harm" }
    },
    {
      "bar": 1, "tick": 4, "duration": 4, "string": 5, "fret": 2, "pitch": "B2", "rh": "p", "lh": "1",
      "harmonic": { "type": "artificial", "touchFret": 14, "soundingPitch": "B3", "notation": "harm" }
    },
    {
      "bar": 1, "tick": 8, "duration": 4, "string": 4, "fret": 2, "pitch": "E3", "rh": "p", "lh": "1",
      "harmonic": { "type": "artificial", "touchFret": 14, "soundingPitch": "E4", "notation": "harm" }
    }
  ]
}
```

### 範例 23：Classical 重降記號 `𝄫`（`B𝄫2`／`B𝄫3` 與同小節重降 → 單降 → 還原範例）
```json
{
  "id": "cl-ex-double-flat",
  "book": "classical",
  "chapter": "DP",
  "unit": "重降記號（𝄫）",
  "order": 123,
  "code": "DP-DF",
  "title": "重降記號 B𝄫 與同小節單降／還原範例（G♭m 4/4 拍）",
  "description": "正式輸出格式統一使用 𝄫（亦相容 ASCII bb）。B𝄫2 實音同 A2（MIDI 45，5 弦 0 格），B𝄫3 實音同 A3（MIDI 57，3 弦 2 格），譜面保留 B 音位並顯示 𝄫；同小節示範 B𝄫3 → B♭3 → B♮3 變化。",
  "tempoHint": "♩=60~80",
  "timeSignature": "4/4",
  "bpm": 72,
  "tonicPc": 6,
  "events": [
    { "bar": 1, "tick": 0,  "duration": 8, "string": 5, "fret": 0, "pitch": "B𝄫2", "accidental": "𝄫", "voice": 3, "rh": "p", "chord": "G♭m" },
    { "bar": 1, "tick": 0,  "duration": 4, "string": 3, "fret": 2, "pitch": "B𝄫3", "accidental": "𝄫", "voice": 1, "rh": "i", "lh": "2" },
    { "bar": 1, "tick": 4,  "duration": 4, "string": 3, "fret": 3, "pitch": "B♭3", "accidental": "♭", "voice": 1, "rh": "m", "lh": "3" },
    { "bar": 1, "tick": 8,  "duration": 8, "string": 2, "fret": 0, "pitch": "B3",  "accidental": "♮", "voice": 1, "rh": "a" }
  ]
}
```

### 範例 24：Classical 琶音線 `arpeggio`（跨聲部上行預設 ＋ 下行箭頭範例）
```json
{
  "id": "cl-ex-arpeggio",
  "book": "classical",
  "chapter": "DP",
  "unit": "琶音線（Arpeggiation）",
  "order": 124,
  "code": "DP-ARP",
  "title": "跨聲部雙向琶音線範例（A 大調 3/4 拍）",
  "description": "第 1 小節第 1 拍示範跨 voice 1/3 未標箭頭之預設上行琶音（E2 → G#3 → B3）；第 2 小節第 1 拍示範下行琶音（A4 → E4 → C#4 → A2）與後續拍點不偏移。",
  "tempoHint": "♩=60~80",
  "timeSignature": "3/4",
  "bpm": 72,
  "tonicPc": 9,
  "events": [
    { "bar": 1, "tick": 0, "duration": 8, "string": 6, "fret": 0, "pitch": "E2",  "voice": 3, "rh": "p", "arpeggio": { "direction": "up", "groupId": "b1-p1" } },
    { "bar": 1, "tick": 0, "duration": 8, "string": 3, "fret": 1, "pitch": "G#3", "accidental": "♯", "voice": 1, "rh": "i", "lh": "1", "arpeggio": { "direction": "up", "groupId": "b1-p1" } },
    { "bar": 1, "tick": 0, "duration": 8, "string": 2, "fret": 0, "pitch": "B3",  "voice": 1, "rh": "m", "arpeggio": { "direction": "up", "groupId": "b1-p1" } },
    { "bar": 1, "tick": 8, "duration": 4, "string": 1, "fret": 2, "pitch": "F#4", "accidental": "♯", "voice": 1, "rh": "a", "lh": "2" },
    { "bar": 1, "tick": 8, "duration": 4, "isRest": true, "voice": 3 },
    { "bar": 2, "tick": 0, "duration": 8, "string": 5, "fret": 0, "pitch": "A2",  "voice": 3, "rh": "p", "arpeggio": { "direction": "down", "groupId": "b2-p1" } },
    { "bar": 2, "tick": 0, "duration": 8, "string": 2, "fret": 2, "pitch": "C#4", "accidental": "♯", "voice": 1, "rh": "i", "lh": "2", "arpeggio": { "direction": "down", "groupId": "b2-p1" } },
    { "bar": 2, "tick": 0, "duration": 8, "string": 1, "fret": 0, "pitch": "E4",  "voice": 1, "rh": "m", "arpeggio": { "direction": "down", "groupId": "b2-p1" } },
    { "bar": 2, "tick": 0, "duration": 8, "string": 1, "fret": 5, "pitch": "A4",  "voice": 1, "rh": "a", "lh": "4", "arpeggio": { "direction": "down", "groupId": "b2-p1" } },
    { "bar": 2, "tick": 8, "duration": 4, "string": 1, "fret": 0, "pitch": "E4",  "voice": 1, "rh": "m" },
    { "bar": 2, "tick": 8, "duration": 4, "isRest": true, "voice": 3 }
  ]
}
```
