# Jubo AI 頁（沉浸式影片敘事版，已寫入 Draft `/ai/jubo-ai-v2`，未發布）

Jubo AI 的總覽頁。2026-12-15 依 Terris 看過 Draft 後的回饋再改一版：

- 配色維持「Jubo 青」（Terris：目前的顏色很好）。
- **球不再跟著捲動逐格播放**（Terris：會卡、幀率低、逐捲動播放很怪）。改成四段各 4 秒、頭尾相接的循環，進到哪一幕就播哪一段，照時間播放。
- 進頁面時先把導覽列藏起來，首屏只有 **Jubo AI 標誌、標題與球**；沒有 eyebrow、沒有按鈕、沒有「往下捲」提示。
- 文字精簡成摘要：第二幕只留一句話與四個逐一彈出的標籤；球旁邊的說明改成「思考模式」，像對話式 AI 一樣一段一段打出來。
- 「同樣是 AI，Jubo 特別在哪？」從頁面下方搬進影片段，成為第三幕。
- 產品目錄與最新進展先不顯示（等 CMS 內容補齊再開）。

同日第二輪（Terris 回饋＋Codex 文案稿，見 [Codex 文案稿](../../docs/projects/jubo-ai/reference/Codex文案稿_2026-12-15.md)）：

- 導覽列在影片段全程隱藏（只有鍵盤 focus 時出現）；站上的平滑捲動恢復（影格等 `load` 之後才下載，Slater 的 Lenis 才能準時啟動）。
- 影片段改成七幕：比較幕加光束與附 Jubo AI 標誌的卡片；資料與運用兩幕放慢、狀態字輪替；產出後交給四位照護人員；最後一幕「把時間留給需要你的人」。
- 段落順序：影片段 → N.Copilot → Jubo AI Suite → CTA。
- 全頁文案依 Codex 稿；CMS 新增「卡片標題」欄位（slug `qia-pian-biao-ti`）。

> **2026-12-15 已寫入 Webflow Designer 的 Draft `/ai/jubo-ai-v2`，沒有 Publish（staging、production 都沒有）。** 頁尾固定在 commit `92cefd5`。
> Designer 畫布與 Webflow 的 IX3 執行環境還沒有人看過；驗收是在本機預覽上做的。
> 前一版（跟著捲動播放的影片敘事版）在 commit `3876628`；第一輪沉浸式循環版的頁尾是 `f50de48`。

狀態、待辦與部署紀錄以 [`docs/projects/jubo-ai/`](../../docs/projects/jubo-ai/README.md) 為準，這裡只說明這個資料夾怎麼用。

## 檔案

| 檔案 | 用途 |
|---|---|
| `sections.html` | 新增段落的原生元素來源，依 `<!-- section:name -->` 切成片段。`products`、`product`、`updates`、`update` 是目前不顯示的產品目錄與最新進展。 |
| `page.css` | Webflow class 樣式的來源，也就是一般捲動（手機、平板、減少動態、沒有 JS）的版面。只允許 `.class`、`.class:hover`、`.class.is-combo` 與 991／767／479 三個斷點。 |
| `head.html` | 頁面自訂程式碼（Inside `<head>`）：進頁面先藏導覽列、遮罩、狀態屬性、桌機釘住的舞台、打字與彈出的樣式、keyframes、減少動態。 |
| `motion.js` | 頁面自訂程式碼（Before `</body>`）：循環影格的載入與播放、場景切換、球的位置、每一幕的時間軸、導覽列何時回來。不載入任何函式庫。 |
| `frames.py` | 把 Blender 算好、`grade.py` 調過色的 PNG 轉成頁面要載入的影格（WebP）與靜態圖。產物不進 repo。 |
| `grade.py` | 配色：把算好的 PNG 的色相重新對應（OKLab），不必重算 3D。`python3 grade.py <配色> <png 資料夾> <輸出資料夾> [第一格 最後一格]`。 |
| `webflow-assets.json` | 影格與靜態圖傳到 Webflow Assets 之後的清單：每一段每一格的檔案 id、靜態圖與標誌的網址。`build.py --manifest` 讀它。 |
| `orb-frames.js` | 上面那份清單裡 `motion.js` 需要的部分（`window.JUBO_AI_ORB`），由 `build.py --manifest --frames-js` 產生，**不要手改**。頁面從 jsDelivr 載入它，排在 `motion.js` 前面。 |
| `features.json` | CMS「AI 功能」的種子資料，也是本機預覽模擬 Collection List 的來源。Webflow 上以 CMS 為準。 |
| `build.py` | 把新段落和已發布原頁的段落組成本機預覽，並做 class 與內容檢查；另產出 head、footer、IX3、CMS 欄位值，以及寫進 Designer 用的段落與樣式（`webflow.json`）。 |
| `orb.js`、`orb-demo.html` | 同一顆球的即時 WebGL 版（Three.js shader）。**這一版頁面沒有用它**，保留作為需要即時互動時的替代方案。 |

## 頁面結構（Section Flow）

```
all-sections-wrapper
├ section_ai-hub-film        新｜影片段：一個舞台、六幕（桌機釘住，約 6 個螢幕高）
│  ├ hero        Jubo AI 標誌＋「讓 AI 真正理解照護工作」＋球（待機）
│  ├ statement   一句話：「Jubo AI 為簡單而生／少一點文書，多一點照護。」＋彙整／分析／提醒／追蹤四個標籤逐一彈出
│  ├ compare     #ai-why        同樣是 AI，Jubo 特別在哪？左：通用型 AI 四項｜球｜右：Jubo AI 四項（玻璃卡），成對出現；下方四個標籤
│  ├ data        #ai-data       我們收集哪些資料：30 億筆計數、「讀取資料」逐段打字、五類資料的玻璃卡跟著打到的詞換張；球「讀取」
│  ├ think       #ai-abilities  資料變成什麼：五種能力的玻璃卡、「AI 正在思考」逐段打字；球「思考」
│  └ answer      產出：球迸發後收成品牌四芒星；「產出，交給人員確認」打字，「讀取的資料 → 產出 → 人員確認」三步依序亮起
├ section_ai-hub-products    停用｜產品目錄（CMS）。Webflow 上設為不顯示，元素還在
├ section_tab                原｜#ai-suite      Jubo AI Suite
├ section_product-features   原｜#ai-copilot    N-Copilot
├ section_ai-hub-updates     停用｜最新進展（CMS）。Webflow 上設為不顯示，元素還在
├ section_cta                原｜結尾 CTA
└ section_footer             原｜Footer
```

- 頁面順序寫在 `build.py` 的 `FLOW`；停用的段落列在 `PARKED`，要恢復時把它加回 `FLOW`，並在 Webflow 把該段落的顯示打開。
- 「原」的三段是已發布原頁的元素，一字不改。原頁的「同樣是 AI」段落在 Draft 上移到隱藏的 legacy archive（DOM id 改成 `ai-why-legacy`），內容改寫進第三幕。
- 這一版的文字是摘要，不再逐字保留原頁全部段落（Terris：字太多）。`build.py` 會回報有幾段原頁文字沒有出現在新頁（`dropped_copy`），只供對照，不擋建置。
- 兩個小標籤「我們收集哪些資料」「資料變成什麼」還在（它們是幕的標題的一部分）；被拿掉的 eyebrow 只有首屏那一個。

## 首屏與導覽列

- 進頁面時 `<head>` 的一行程式先在 `<html>` 設 `data-hub-nav="hide"`，導覽列（共用 Component，**沒有改它**）以 opacity／transform 隱藏。
- 導覽列回來的時機：捲下去之後回到頁面最上面、滑鼠移到畫面最上緣、或鍵盤 focus 進到導覽列。回來之後這次瀏覽就一直顯示。
  捲過影片段之後導覽列本來就已經離開畫面（它不是固定在畫面上的）。
- 沒有 JavaScript 時不會設那個屬性，導覽列照常顯示。
- 標誌：星芒圖形用 Terris 提供的 N.Copilot 原稿（`custom-code/brand/n-copilot/n-copilot-mark.svg`，不變形、不改色），旁邊的「Jubo AI」是 Poppins 文字。
  **「Jubo AI」字標的原稿還沒有拿到，這是暫代**；拿到原稿後換成一張圖即可。它是首屏的品牌標誌，不是 eyebrow 標籤。

## 泡泡球：四段循環＋一段迸發

球不是即時 3D，而是 Blender（Cycles）預先算好的影格，轉成 960×720 的 WebP，畫在 2D canvas 上，**照時間播放**。

| 段 | 格數 | 內容 | 用在 |
|---|---|---|---|
| `idle` | 96（4 秒循環） | 待機：內部光暈與細線緩慢流動 | hero、statement、compare |
| `read` | 96（4 秒循環） | 讀取：線條波紋在球裡流過 | data |
| `think` | 96（4 秒循環） | 思考：扭轉的環旋轉 | think |
| `answer` | 96（4 秒循環） | 產出：品牌四芒星與光芒輕輕脈動 | answer |
| `burst` | 44（播一次） | 思考的環收攏、光芒迸出、收成四芒星 | 從 think 進到 answer 時先播這段，再接 `answer` |

- 四段循環的每一個運動都剛好在 4 秒內走完整數圈（`orb_scene.py --loop`），所以頭尾相接；四段共用同一個相位，隨時可以互相疊化。
- 影格是 24 fps；螢幕更新率更高時，`motion.js` 把相鄰兩格依時間混合，換幕時兩段疊化，不會一格一格跳。
- 桌機與直向的手機、平板（釘住）：一個 canvas 疊在舞台上；捲動只決定「現在是第幾幕」，球滑到那一幕的球位（`[data-hub-slot]`），幕裡的動態全部照時間走。在同一幕裡繼續捲，畫面不會變。
- 橫向的手機、矮的視窗（一般捲動）：每一幕的球位各有一個小 canvas，看得到時播放自己那一段；看到哪一幕才載入哪一段。
- 減少動態、沒有 JS、影格還沒載完或載入失敗：每一幕顯示一張靜態圖（`orb-*.webp`，取自各段的第 0 格）。
- 影格帶著底色，用圓形遮罩讓邊緣融進頁面的漸層；天空的顏色（`jubo-ai-hub_sky`）是照影格底色調的，換配色時球和天空要一起換。

### 站上的頁面背景在舞台後面時休息

站上共用的頁面背景（Page Gradient BG，`.home-gradient-bg`）是固定滿版的一層：`filter: blur(50px)`，五個漸層的位置用 `@property` 持續變動。
舞台有自己不透明的天空（`jubo-ai-hub_sky`），所以影片段蓋滿畫面時這一層完全看不到，瀏覽器卻每一格都要重畫它，球因此掉格。

- `motion.js` 在舞台蓋滿畫面時於 `<html>` 設 `data-hub-cover`，離開就拿掉；`head.html` 的 CSS 在有這個屬性時把 `.home-gradient-bg` 設為
  `visibility:hidden` 並暫停動畫。**只在這一頁、只用頁面程式碼，沒有改共用元件。** 沒有 JS 時不會有這個屬性，背景照常。
- 量測（1440×900，無頭 Chromium，軟體繪製）：處理前每格 83–100 毫秒（約 10–12 格／秒）；球本身畫圖 3 秒合計約 1 毫秒；
  只藏這一層就回到每格 16.7 毫秒。真實裝置有 GPU，差距不會這麼大，**實際省多少沒有量過**。
- 驗收腳本會把這一層塗成兩種顏色、比對畫面四個角，確認舞台後面透不出來（藏起來不改變畫面），並確認影片段之後背景有回來。
- 之後如果把天空改成半透明，這個做法就不成立，要一起拿掉。

重新產生影格（每段約 25–30 分鐘，CPU 算圖）：

```bash
python3 custom-code/brand/jubo-ai/blender/orb_scene.py <png>/idle --loop idle --size 960x720 --samples 40
```

```bash
python3 custom-code/brand/jubo-ai/blender/orb_scene.py <png>/burst --film-range 172,216 --size 960x720 --samples 40
```

```bash
python3 custom-code/jubo-ai-hub/grade.py teal <png>/idle <graded>/idle 0 95
```

```bash
python3 custom-code/jubo-ai-hub/frames.py <graded> <media>
```

`read`、`think`、`answer` 同 `idle`；`burst` 調色時範圍是 `172 215`。

### 影格放在 Webflow Assets

影格、靜態圖與標誌放在 Webflow Assets 的根目錄，檔名 `jubo-ai-orb-loop-<段>-0000.webp`…、`jubo-ai-orb-loop-<狀態>.webp`、`jubo-ai-mark.svg`。
Webflow 會在每個檔名前加上各自的 id，網址無法用編號推出來，所以：

- `webflow-assets.json` 記下每一段每一格的 id；`build.py --manifest webflow-assets.json` 會把靜態圖與標誌換成 Webflow 的網址。
- 影格清單（`window.JUBO_AI_ORB={base,name,clips,files}`）放在 repo 的 `orb-frames.js`，和 `motion.js` 一樣由 jsDelivr 以固定 commit＋SRI 提供。
  這樣 Webflow 的頁尾程式碼只有兩個 `<script>`，不必把四百多個 id 手動貼進 Designer；重算影格後改 repo、換 commit 即可。
  本機預覽（沒有 `--cdn`）則把同一份清單直接寫在頁尾。
- `motion.js` 有這份清單時用 `base + id + '_' + name + 段 + '-' + 編號.webp` 組出網址；沒有時用 `data-hub-frames`（本機預覽的 `media/<段>/`）。
- **Webflow 會用檔案內容去重**：上傳一個內容跟既有檔案完全相同的檔，不會多一個檔，而是回傳既有的那一個
  （id 與網址上的檔名不變，只有 Assets 面板顯示的名稱改成新的）。`burst` 的 44 格跟前一版影片的第 172–215 格逐位元組相同，
  所以它們的網址仍是 `…_jubo-ai-orb-teal-0172.webp`…`0215.webp`，面板上則顯示為 `jubo-ai-orb-loop-burst-0000.webp`…`0043.webp`。
  這種段落在清單的 `files` 註明 `{段: [檔名前綴, 起始編號]}`，`motion.js` 照它組網址。
- Assets 資料夾一旦建立就不能用 API 刪除，所以沒有建資料夾；要不要整理進資料夾由 Terris 決定。
- 前一版留下、頁面已不使用的檔案：面板上仍叫 `jubo-ai-orb-teal-*` 的 190 個檔（183 格影格＋7 張靜態圖）。刪除要 Terris 確認。
  **不要用網址上的檔名判斷**：網址含 `jubo-ai-orb-teal-0172`–`0215` 的 44 個檔正是現在的 `burst`，刪了回答場景的光芒就會消失。

### 配色

目前是 **A Jubo 青**（Terris 2026-12-15 確認）。影格是原始算圖（淡紫）經 `grade.py teal` 重新對應色相。其他五組的天空設定留作紀錄：

| 配色 | `grade.py` 名稱 | 天空底（底色／疊色／不透明度） | 光暈 b（色／不透明度） | 光暈 c（色／不透明度） |
|---|---|---|---|---|
| A Jubo 青（定案） | `teal` | `--primary--accent`／`--gradient--blue`／.18 | `--gradient--blue`／.24 | `--gradient--light-teal`／.4 |
| B 官網青藍紫 | `azure` | `--gradient--blue`／`--gradient--teal`／.28 | `--gradient--purple`／.2 | `--gradient--light-teal`／.34 |
| C 青＋粉 | `prism` | `--primary--accent`／`--gradient--blue`／.17 | `--gradient--purple`／.14 | `--gradient--light-teal`／.4 |
| D 珍珠白 | `pearl` | `--primary--accent`／`--gradient--blue`／.11 | `--gradient--blue`／.1 | `--gradient--light-teal`／.22 |
| E 晨光 | `dawn` | `--primary--accent`／`--gradient--blue`／.08 | `--gradient--yellow`／1 | `--gradient--light-teal`／.4 |
| F 淡紫（原始算圖） | 不經 `grade.py` | `--gradient--purple`／`--gradient--blue`／.17 | `--gradient--purple`／.26 | `--gradient--blue`／.2 |

每一幕的光暈強弱在 `head.html` 的 `[data-hub-at="…"]`。

### 光：比較幕的接觸與產出幕的迸發（第四輪）

光束、光暈、閃光都是 `head.html` 的 CSS（偽元素＋keyframes），`motion.js` 只決定什麼時候開始一輪（`data-hub-run`、`data-hub-pulse` 在 `a`／`b` 之間切換，讓同一組動畫重新播放）。

- 光頭與尾巴是兩張直接畫的柔光（`jubo-ai-light-comet.webp`、`-thread.webp`，見 `../brand/jubo-ai/blender/README.md` 的 `--paint`），固定 16rem×6rem；光束元素的寬度就是要走的距離，寫在 `--jah-run`。
- **接觸點是看得到的球緣**：影格裡泡泡的可見邊緣是 slot 半徑的 1.02 倍（`motion.js` 的 `RIM`）。光束停在那裡，光頭加速接近、在動畫 72% 時抵達，同一刻球緣光暈亮起、canvas 脹大。
- 比較幕（第五輪，每 7.5 秒，一輪 3.2 秒）：1.5 秒射出 → 2.5 秒碰到左緣、左緣亮起、球脹到約 1.06 倍 → 光從左到右穿過球心（`jah-pass`），經過球心時球心亮起（`jah-core`）→ 3.36 秒到右緣、右緣亮起 → 3.4 秒細光送出 → 4.34 秒抵達：第一輪 Jubo AI 卡片彈出，之後每一輪卡片外框亮起（`jah-card`）。第四輪是光暈沿上緣繞到右邊，Terris 要求改成穿過球心。
- 產出幕（釘住時，四張卡都出來之後每 5.4 秒，`PULSE`）：0 秒星芒中心白色閃光（`jah-spark`，兩道光芒對齊星芒方向）→ 0.3–0.85 秒球緣亮起、球脹到約 1.08 倍 → 0.8 秒（`REPLAY_AT`）canvas 改播 `burst` 段、從第 8 格（`PULSE_FROM`，白色光核）開始 → 迸開 → 四道光（`jah-ray`，`aim()` 從球緣指向每張卡朝向球那一邊的中點）同時射出 → 約 1.6 秒四張卡同時亮起、人點頭 → 溶回 `answer` 循環。
- 手機的比較幕：兩張卡疊在球下面同一個位置。光從畫面左邊射進左緣、走到球心（`jah-pass-c`，停在 `--jah-stop`）、球心亮起 → 下緣亮起（`jah-catch-d`）→ 細光往下送進卡片（`beam.is-out` 轉 90°）→「自行使用 AI 工具」淡出、Jubo AI 卡彈出（`data-hub-revealed`）。第一張卡多留 1.2 秒（`PHONE_HOLD`），整段時間表一起往後移。
- 手機的產出幕：左邊兩張卡排在球上面、右邊兩張在下面；`aim()` 改指向卡片朝球那一邊（上緣或下緣）的中點，四道光斜斜往上、往下射。
- 一般捲動（橫向的手機、矮的視窗）：四道光與閃光的元素在，但 `display:none`（只有 `[data-hub-mode="pin"]` 才顯示），仍是一張一張輪流強調。

## 用到的官網 class 與元件

站上既有的：`padding-global`、`padding-section-large`、`container-large`、`section_tag`、`gradient-headline`、`category-tag`、`text-size-*`、
`icon-embed-large`（原頁的十個圖示）。沒有任何深色滿版區塊。首屏已沒有按鈕，所以這一版影片段沒有用到 `cta-button`。

自訂 class 一律 `jubo-ai-hub_*`（85 個，含三個 `section_ai-hub-*`），變體用 `is-` combo。顏色與間距綁站上變數；玻璃是
`--neutral--white-50` 加白色細邊與 `backdrop-filter`。例外是陰影的透明色（`rgba(8,72,78,.08)`、`rgba(31,36,44,.06)`），站上沒有對應的透明度變數。

和官網其他頁不同的地方（刻意的，Terris 要求這一頁「跟以往不一樣」、要沉浸）：進頁面先藏導覽列、置中的一屏一訊息排版、淡青的漸層天空、毛玻璃卡、泡泡球。
字體、標籤、漸層標題仍是官網的。

## 動態分工

| 做什麼 | 用什麼 | 原因 |
|---|---|---|
| 首屏進場（標誌浮現、標題逐行） | **IX3**（`data-ix-intro="logo"`、`"title"`） | 一般進場動畫，照站上慣例 |
| 影片段：場景切換、球的影格與位置、打字、標籤彈出、比較逐列出現、計數、玻璃卡換張 | `motion.js`＋CSS sticky，狀態寫成屬性與 CSS 變數，轉場在 `head.html` | 即時狀態機與 canvas 播放，IX3 做不到 |
| 導覽列隱藏與回來 | `head.html` 的一行程式與樣式、`motion.js` | 只在這一頁，而且不能改共用的 Navbar Component |

- 釘住：桌機（≥992 寬、≥660 高）與直向的手機、平板（≤991 寬、≥480 高、直向），都要未開啟減少動態。其餘（橫向的手機、矮的視窗）是一般捲動，每一幕進到畫面時把自己的文字動態播一次。
- 手機版面（2026-12-16，Terris：手機也要像電腦版只有一顆球）：`head.html` 寬 ≤991 的那一段，時間表與桌機相同，只換排法——每一幕由上往下排、球在中間。
  - 讀取、思考：球在左、數字或逐字的說明在右，下面一張玻璃卡（輪流換）；比較：球在上、兩張卡疊在下面；產出：兩張卡、球、兩張卡；結尾：三張照片一列。
  - **網址列**：手機瀏覽器的網址列收放時 `100vh` 不變、`innerHeight` 會變。舞台與球的畫布用 `100vh`（網址列收起時的高度），內容排在 `--jah-h`（`100svh`，網址列展開時看得到的高度）裡，
    所以網址列收放時版面不跳、內容不會被擋住，底下多出來的只是天空。`motion.js` 的位置一律用量到的舞台與畫布大小，不用 `innerHeight`；網址列收放觸發的 resize 若位置沒變就不動球。
  - 球的畫布在手機縮成 `--jah-h` 的 70%（桌機是 100vh），放大倍率接近 1，合成層比滿版小很多。
  - 每一幕是 size container：內容區矮於 560px（約 iPhone SE 加上網址列）時，產出幕卡片的說明與比較幕的四個標籤改成視覺隱藏（仍在無障礙樹裡）。
  - 字級、球的大小、間距都用 `min(vw, --jah-h)` 算，在 360×640、375×548、390×664、390×844、430×740、768×1024、820×1180 驗過每一幕都在畫面裡。
- 釘住時影片段高 695vh（七幕），舞台 `position: sticky`；每一幕佔 85vh 的捲動，換幕有一點遲滯，不會在邊界來回跳。不另外載入 GSAP、ScrollTrigger、Lenis，也不碰站上既有的那一份。
- 每一幕的時間軸（進到那一幕才開始）：一句話逐字亮起 → 標籤逐一彈出；比較逐列成對出現 → 標籤；計數從 0 數到 30；
  「思考模式」約每 50 毫秒打一段字、標點稍停，打到某一類資料或能力的名字時玻璃卡換成那一張，打完之後每 2.8 秒自動換下一張。
- 動畫只動 transform 與 opacity；canvas 只在看得到、分頁在前景時才畫。
- 沒有 JavaScript 時整頁仍可閱讀：六幕由上到下排開，每一幕一張靜態的球，文字與十張玻璃卡全部顯示，計數直接是 30，導覽列照常顯示。
- 開啟減少動態：不釘住、不載入影格、沒有任何動畫，其餘同上。
- 狀態寫在 `<html>`：`data-hub-mode`（`pin`／`flow`）、`data-hub-film`（canvas 已開始畫）、`data-hub-nav`（`hide`／`show`）；舞台上的 `data-hub-at` 是目前的幕。
  `window.__jahState`、`window.__jahClips` 供驗收讀取。

## CMS：「AI 功能」（目前頁面不顯示）

Collection ID `6b1fa17798f199ab3627c5b7`，slug `ai-features`，11 筆，全部 Draft。產品目錄與最新進展兩段在 Webflow 上設為不顯示，
等內容補齊後再打開；欄位與用途不變：

| 欄位 | slug | 類型 | 頁面用途 |
|---|---|---|---|
| Name | `name` | 文字 | 產品名稱 |
| 卡片標題 | `qia-pian-biao-ti` | 文字 | 產品卡大標（2026-12-15 依 Codex 文案新增，slug 是 Webflow 依中文欄名自動轉的拼音，建立後無法改；Webflow 上隱藏的產品清單尚未綁定這個欄位，恢復時把卡片 h3 改綁它） |
| 介紹 | `summary` | 文字（必填） | 產品卡介紹文案（原欄位名「一句話」） |
| 能力類型 | `capability` | 選項（必填） | 清單右側；也決定「資料變成什麼」各能力底下列出哪些產品 |
| 狀態 | `status` | 選項（必填） | 已上線／即將推出等標籤 |
| 上線日期 | `launch-date` | 日期 | 有填才進「最新進展」，新到舊，最多 5 筆 |
| 讀取的資料 | `reads` | 文字 | 流程左側「讀取的資料」，以頓號拆成標籤 |
| 人員確認 | `human-check` | 文字 | 流程右側「人員確認」 |
| 住宿型／日照型／居服型／專案導入 | `line-*` | 開關 | 產品線標籤與篩選 |
| 外部連結 | `link` | 連結 | 有填才顯示「了解這項產品」 |
| 排序 | `order` | 數字 | 清單順序，小的在前 |

恢復產品目錄時：五種能力的玻璃卡底下會自動列出對應的產品（`motion.js` 的產品總覽那一半沒有刪，只是頁面上沒有那一段時不執行）。

## 建置與預覽

```bash
python3 custom-code/jubo-ai-hub/build.py --out <輸出資料夾> --shell <已發布 /ai/jubo-ai 的 HTML> --site-css <站上樣式表> --media <frames.py 的輸出資料夾>
```

```bash
node tools/verify-jubo-ai-hub.js <輸出資料夾>/preview.html <截圖資料夾>
```

- `--shell` 必須是已發布的 `/ai/jubo-ai` 原始碼：導覽列、頁尾、站上 CSS／Lenis／Slater 和沿用的原有段落都從這裡來。原頁結構改變時 `build.py` 會停下來。
- `--media` 會把影格、靜態圖與標誌複製到預覽檔旁邊的 `media/`。不給 `--media` 時頁面只有靜態版面。
- `build.py` 的檢查：自訂 class 都有樣式、重用的站上 class 確實存在於站上樣式表、每個元素最多 4 個 class、combo 都有定義。
- IX3 由預覽內的模擬器用站上的 GSAP 播放，不是 Webflow 的執行環境。
- `--cdn <已推送的 commit>` 產出 Webflow 頁尾用的載入碼：jsDelivr 固定在該 commit，並附 SRI（有 `--manifest` 時是 `orb-frames.js` 與 `motion.js` 兩個）。
- `--manifest webflow-assets.json --frames-js` 重新產生 `orb-frames.js`。影格重傳後的順序：更新 `webflow-assets.json` → `--frames-js` → commit、push → 用新的 commit 跑 `--cdn` → 把 `footer.html` 貼到 Draft。`--cdn` 會檢查該 commit 裡的 `orb-frames.js` 和清單一致，不一致就停下來。
- `--manifest webflow-assets.json` 產出「影格在 Webflow Assets」的版本。Draft 上貼的就是 `--manifest webflow-assets.json --cdn <commit>` 的 `head.html` 與 `footer.html`。
- 光束與球緣光是 Blender 算的三張透明光影（`../brand/jubo-ai/blender/light_sprites.py`），`head.html` 裡寫成 `{{LIGHT:comet}}`、`{{LIGHT:thread}}`、`{{LIGHT:corona}}`。本機建置換成 `--media` 裡的 `jubo-ai-light-*.webp`；`--manifest` 版本換成 `webflow-assets.json` 的 `light` 網址，網址不在 Webflow Assets 上就停下來。
- 比較幕的時間軸（`motion.js`）：1.5 秒光進球、2.2 秒球進入讀取、3.6 秒 Jubo AI 卡片彈出、5.2 秒球回到待機，每 6 秒一輪；右欄每列在卡片之後 0.35 秒起每 0.2 秒出現一列。
- 比較列 `jubo-ai-hub_versus-row` 用 `word-break:keep-all`＋`overflow-wrap:anywhere`：中文只在標點處換行，放不下才任意換行（避免「紀／錄」「照／顧」）。
- `head.html` 的最後一段「帶變數的漸層」是 `build.py` 從 `page.css` 產生的（原因見下一節），不要手改；要改就改 `page.css`。
- 驗收腳本自己開一個本機 HTTP 伺服器來開預覽（要讀回 canvas 的像素），分六項：桌機六幕與球位、照時間播放（循環 4 秒後回到同一張圖、畫面更新間隔、
  在同一幕裡捲動不改變畫面）、每一幕的時間軸、內容與導覽列與各尺寸（桌機四種、直向平板與手機七種都要釘住、每一幕都在畫面裡，另驗手機的比較換卡與產出四道光的方向）、
  橫向手機與矮視窗的一般捲動、減少動態與沒有 JS。`STEPS=3,4` 可以只跑其中幾項。
- **頁面程式碼的字數上限**：Webflow 每一格頁面程式碼最多 50,000 字。`head.html` 的註解是說明文件，留在 repo；`build.py` 產出時拿掉 CSS 註解（只留一行指回 repo），
  超過 46,000 字就停下來。2026-12-16 加上手機版面後約 45,000 字，之後再加規則要先找地方省。
  畫面更新間隔是在這台機器的 headless Chromium 量的，不代表訪客的裝置。

## Webflow 上的實作（2026-12-15 寫入 Draft，未發布）

做了什麼、讀回的結果與元素 id 記在 [`docs/projects/jubo-ai/deployment.md`](../../docs/projects/jubo-ai/deployment.md)。這裡只留下次要重做時用得到的事：

- **段落與樣式**：影片段分成七段（外殼＋六幕）用 Webflow 的 HTML 匯入寫進頁面；已存在的 class 直接沿用（匯入不會改它），所以匯入時只附**新增** class 的樣式，
  改過的既有 class 要另外用樣式工具更新。
- **Webflow 會改寫的樣式**：
  - 漸層裡的 `var()` 會被換成當下的色碼（天空底、光暈、計量條、狀態點）。所以 `build.py` 把這些漸層再寫一份到 `head.html` 的最後，
    發布後以 head 為準、跟著變數走；Designer 畫布上看到的是 Webflow 存的色碼版本。
  - `-webkit-backdrop-filter` 不會存，但 Webflow 發布時會自己補。`overflow:clip`、`flex:none` 會被拆成等義的長寫法。`clamp()`、`min()`、`backdrop-filter` 都照存。
- **匯入後要手動補的**：`<img>` 要另外指定 Asset（匯入時只是外部網址）；元素的 `id` 不能用屬性設，要用「DOM id」設定。
- **原頁的十個圖示**：同一批 HtmlEmbed，從前一版的玻璃卡搬到這一版的玻璃卡上。
- **停用的段落**：產品目錄、最新進展用元素的「顯示」設定關掉（發布時不會輸出），位置不動；Terris 要開時在 Designer 把顯示打開，並把 `build.py` 的 `FLOW` 加回去重建程式碼。
- **在哪裡看得到動態**：Designer 的預覽模式（Preview）會在 `*.canvas.webflow.com` 執行頁面的自訂程式碼（Webflow 文件「Custom code in preview mode」），所以不必發布就能看到球與各幕的動態；設計畫布（非預覽）不執行，只看得到靜態版面。預覽模式比正式站多一層編輯器的負擔，流暢度以發布後的 staging 為準。
- **頁面程式碼**：head 貼 `head.html`、footer 貼 `footer.html`（都來自 `--manifest … --cdn <commit>` 的輸出）。改 `motion.js` 或 `orb-frames.js` 之後要 commit、push，重建並更新頁尾的 commit 與 integrity（兩個 `<script>` 用同一個 commit）。
- **IX3**：首屏進場（`i-aaaf8f07`）兩步：標誌（`[data-ix-intro="logo"]`）、標題逐行（`[data-ix-intro="title"]`）。另外兩個頁面互動（標題逐行、柔和浮現）只有停用的段落在用。

## 發布前要一起處理的事

- **2026-12-16 已上線**：新版在 production `/ai/jubo-ai`（整站發布 02:57:37Z）。下面「取代正式頁」「整站發布」「JSON-LD／OG」「封存區」幾項已處理，做法見 `docs/projects/jubo-ai/deployment.md`；其餘仍是待辦。
- Designer 畫布與 Webflow 的 IX3 還沒有人實際看過；Publish 到 staging 前先在 Designer 預覽走一遍。
- 影格在真實網路上的載入時間還沒量過；四段循環共約 430 個小檔案，上線前要在 staging 用一般網路與手機實測，並看 Safari 的流暢度。
- 「Jubo AI」字標是暫代的文字，要換成原稿。
- 取代正式 `/ai/jubo-ai` 時：不要用 `-v2` 上線。站內連結是「頁面連結」（記的是頁面 id `6a0d6565a5b081c97a4822d0`，不是網址；首頁三個分頁連結已確認，導覽列與頁尾在共用元件裡），所以只把舊頁改名的話，這些連結會跟著舊頁跑到新網址。要嘛把連結改指新頁（會動到首頁與共用元件），要嘛舊頁改名並設為 Draft、再加 301 從舊頁新網址轉到 `/ai/jubo-ai`。
- Webflow 是整站發布：正式網域上次發布是 2026-12-10，之後別人改過的頁面（含 2026-12-16 02:09–02:14 一批）會一起上線。發布前要確認那些修改都可以上線，或確認方案能不能只發布單頁。
- JSON-LD 與 OG 圖：2026-12-16 已在 Draft 更新（網址寫正式的 `/ai/jubo-ai`、新說明、新功能名稱、N.Copilot、BreadcrumbList；OG 沿用正式頁 1200×630 的圖）。
- 隱藏的舊頁封存區（`aria-hidden`、display:none）仍會輸出到 HTML，含舊 H1 與舊說法；上線前刪掉或在 Designer 設為 Visibility: Hidden。
- 頁尾的 jsDelivr 網址固定在功能分支的 commit；合併時不要 squash，或合併後改指 master 上的 commit 並重算 SRI。
- 手機影片段要用實機（iPhone Safari、Android Chrome）看一次：網址列收合時內容不跳、只有一顆球、比較幕的光往下送進卡片。
- 「自家訓練」在研發與資安確認前不寫上頁面。
- 要恢復產品目錄與最新進展時：CMS 的 11 筆都是 Draft，要和頁面一起發布；Collection 範本頁是空白的，項目一發布 `/ai-features/<slug>` 就是公開的空白頁，要先設計範本頁或加 noindex。
- 前幾版留下、已沒有元素使用的 class（約 140 個 `jubo-ai-film_*` 與舊 `jubo-ai-hub_*`，含這一版拿掉的 `_actions`、`_hint`、`_pill`、`_side-text` 等）要在 Style Manager 清掉。
- Assets 裡前一版留下、面板上仍叫 `jubo-ai-orb-teal-*` 的 190 個檔，確認後再刪（見上方「影格放在 Webflow Assets」的注意事項）。
