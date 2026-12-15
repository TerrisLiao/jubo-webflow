# Jubo AI 頁（影片敘事版，已寫入 Draft `/ai/jubo-ai-v2`，未發布）

Jubo AI 的總覽頁，2026-12-15 第三次重做（影片敘事版）：回到早期「Quiet」草稿的安靜排版（置中、一屏一個訊息），
加上淡彩漸層、毛玻璃卡，以及一顆用 Blender 預先算好的玻璃泡泡思考球；桌機時整段像影片一樣釘在畫面上，跟著捲動播放。
球與天空目前是「Jubo 青」配色（見下方「配色」）。
原頁 `/ai/jubo-ai` 的內容全部保留，順序仍是「收集哪些資料 → 資料變成什麼 → 實際有哪些產品」。

> **2026-12-15 已寫入 Webflow Designer 的 Draft `/ai/jubo-ai-v2`，沒有 Publish（staging、production 都沒有）。**
> 前一版 Hub 的元素已從 Draft 移除。Designer 畫布與 Webflow 的 IX3 執行環境還沒有人看過；驗收是在本機預覽上做的。
> 前一版（走讀版，官網元件＋資料環）在 commit `7a961a9` 之前的歷史裡。

狀態、待辦與部署紀錄以 [`docs/projects/jubo-ai/`](../../docs/projects/jubo-ai/README.md) 為準，這裡只說明這個資料夾怎麼用。

## 檔案

| 檔案 | 用途 |
|---|---|
| `sections.html` | 新增段落的原生元素來源，依 `<!-- section:name -->` 切成片段。`product`、`update` 是 Collection List 單一項目的版型。 |
| `page.css` | Webflow class 樣式的來源，也就是一般捲動（手機、平板、減少動態、沒有 JS）的版面。只允許 `.class`、`.class:hover`、`.class.is-combo` 與 991／767／479 三個斷點。 |
| `head.html` | 頁面自訂程式碼（Inside `<head>`）：遮罩、狀態屬性、桌機釘住的舞台、keyframes、減少動態。 |
| `motion.js` | 頁面自訂程式碼（Before `</body>`）：影格載入與繪製、場景與步驟、球的位置、產品總覽。不載入任何函式庫。 |
| `frames.py` | 把 Blender 算好的影片 PNG 轉成頁面要載入的影格序列（WebP）與靜態圖。產物不進 repo。 |
| `grade.py` | 配色：把算好的影片 PNG 的色相重新對應（OKLab），不必重算 3D。`python3 grade.py <配色> <png 資料夾> <輸出資料夾>`，再交給 `frames.py`。 |
| `webflow-assets.json` | 影格與靜態圖傳到 Webflow Assets 之後的清單：每個影格的檔案 id（依順序）、七張靜態圖的網址與 asset id。`build.py --manifest` 讀它。 |
| `features.json` | CMS「AI 功能」的種子資料，也是本機預覽模擬 Collection List 的來源。Webflow 上以 CMS 為準。 |
| `build.py` | 把新段落和已發布原頁的段落組成本機預覽，並做 class 與內容檢查；另產出 head、footer、IX3、CMS 欄位值，以及寫進 Designer 用的段落與樣式（`webflow.json`）。 |
| `orb.js`、`orb-demo.html` | 同一顆球的即時 WebGL 版（Three.js shader）。**這一版頁面沒有用它**，保留作為需要即時互動時的替代方案。 |

## 頁面結構（Section Flow）

```
all-sections-wrapper
├ section_ai-hub-film        新｜影片段：一個舞台、五個場景（桌機釘住，約 8 個螢幕高）
│  ├ hero        讓 AI 真正理解照護工作＋按鈕；球待機
│  ├ statement   原頁首屏的說明段落，逐字亮起；彙整／分析／提醒／追蹤四個標籤；球縮小上移
│  ├ data        #ai-data       我們收集哪些資料：30 億筆計數＋五類資料的玻璃卡逐張出現；球「讀取」（線條波紋）
│  ├ think       #ai-abilities  資料變成什麼：五種能力的玻璃卡逐張出現，各自標出對應的產品；球「思考」（扭轉的環）
│  └ answer      產出：球迸發、收成品牌四芒星；一句話＋「讀取的資料 → 產出 → 人員確認」三個步驟
├ section_ai-hub-products    新｜#ai-products   實際有哪些產品：官網的段落標題（做進產品裡的 Jubo AI）＋玻璃面板裡的 CMS 產品目錄，依產品線篩選；選一項看「讀取的資料 → 球 → 產出／人員確認」
├ section_tab                原｜#ai-suite      Jubo AI Suite
├ section_product-features   原｜#ai-copilot    N-Copilot
├ section_product-features   原｜#ai-why        同樣是 AI，Jubo 特別在哪？
├ section_ai-hub-updates     新｜#ai-updates    Jubo AI 的最新進展（CMS，依上線日期）
├ section_cta                原｜結尾 CTA
└ section_footer             原｜Footer
```

- 「原」的四段是已發布原頁的元素，一字不改；`build.py` 會檢查原頁每一段文字都還在。
- 影片段的文字取自原頁的首屏段落與「30 億筆」段落，只是拆開重排成五個場景。
- 每個場景的版面都是「上：標籤＋標題｜中：左欄・球・右欄｜下：步驟列」，置中、留白多，一屏只講一件事。

## 泡泡球：預先算好的影格序列

球不是即時 3D，而是 Blender（Cycles）算好的 12 秒影片，取前 227 格，轉成 960×720 的 WebP（合計約 1.7 MB，單張最大約 10 KB），
畫在一個 2D canvas 上。做法參考 seasats.com 的捲動影片：捲動進度對應影格編號。

| 影格 | 狀態 | 用在 |
|---|---|---|
| 0–36 | 待機：內部光暈與細線緩慢流動 | hero、statement（不捲動時也會自己來回播放） |
| 37–97 | 讀取：細線展開成波紋 | data |
| 100–167 | 思考：扭轉的環旋轉 | think |
| 169–226 | 產出：迸發後收成品牌四芒星 | answer |

- 桌機：一個 canvas 疊在舞台上，`motion.js` 依捲動進度決定影格，並把球移到目前場景的「球位」（`[data-hub-slot]`）。停在某個場景時影格仍會小幅來回，球不會靜止。
- 手機、平板：每個場景的球位各有一個小 canvas，看得到時播放自己那一段（讀取、思考來回播放，產出播一次後停在星芒）；看到哪一段才載入哪一段的影格。
- 減少動態、沒有 JS、影格載入失敗：每個場景顯示一張靜態圖（`orb-*.webp`）。
- 影格帶著底色（算圖時是淡紫，配色後跟著變），用圓形遮罩讓邊緣融進頁面的漸層；天空的顏色（`jubo-ai-hub_sky`）是照影格底色調出來的，所以換配色時球和天空要一起換。
- 影格解析度是 960×720，在 2 倍螢幕上放大顯示時略軟（球本來就帶景深與光暈）；定案後可以用同一支腳本以更高解析度重算。

重新產生影格：

```bash
python3 custom-code/brand/jubo-ai/blender/orb_scene.py <png 資料夾> --film-range 0,226
```

```bash
python3 custom-code/jubo-ai-hub/frames.py <png 資料夾> <media 資料夾>
```

### 影格放在 Webflow Assets

227 張影格加 7 張靜態圖（Jubo 青配色）放在 Webflow Assets 的根目錄，檔名 `jubo-ai-orb-teal-0000.webp`…`0226.webp` 與 `jubo-ai-orb-teal-orb-*.webp`。
Webflow 會在每個檔名前加上各自的 id，網址無法用編號推出來，所以：

- `webflow-assets.json` 記下每一格的 id；`build.py --manifest webflow-assets.json` 會把靜態圖換成 Webflow 的網址，
  並在頁尾程式碼最前面放一行 `window.JUBO_AI_ORB={base,name,ids}`。
- `motion.js` 有這份清單時用 `base + id + '_' + name + 編號.webp` 組出網址；沒有時用 `data-hub-frames`（本機預覽的 `media/frames/`）。
- 234 個檔案都從 CDN 抓回來比對過，MD5 與本機檔案相同（2026-12-15）。
- Assets 資料夾一旦建立就不能用 API 刪除，所以沒有建資料夾；要不要整理進資料夾由 Terris 決定。
- 換配色或重算影格：重新上傳 234 個檔案、重寫 `webflow-assets.json`、重建並重貼頁尾程式碼。舊的那批要另外確認後才刪。

### 配色

2026-12-15 Terris 要球和動畫的顏色改成 Jubo 的顏色，並要幾個選項。六組都是同一支影片經 `grade.py` 重新對應色相（淡紫是原始算圖）；
定案後可以用 Blender 以該配色的材質直接重算（約 1 小時），顏色會比後製更乾淨。目前 repo 與 Draft 是 **A Jubo 青**。

| 配色 | `grade.py` 名稱 | 天空底（底色／疊色／不透明度） | 光暈 b（色／不透明度） | 光暈 c（色／不透明度） | 場景狀態 statement.c／data.d／data.b／think.b／think.c／answer.d／answer.c |
|---|---|---|---|---|---|
| A Jubo 青（目前） | `teal` | `--primary--accent`／`--gradient--blue`／.18 | `--gradient--blue`／.24 | `--gradient--light-teal`／.4 | .45／.3／.16／.38／.5／.2／.4 |
| B 官網青藍紫 | `azure` | `--gradient--blue`／`--gradient--teal`／.28 | `--gradient--purple`／.2 | `--gradient--light-teal`／.34 | .45／.3／.14／.34／.5／.2／.42 |
| C 青＋粉 | `prism` | `--primary--accent`／`--gradient--blue`／.17 | `--gradient--purple`／.14 | `--gradient--light-teal`／.4 | .5／.3／.1／.26／.55／.2／.46 |
| D 珍珠白 | `pearl` | `--primary--accent`／`--gradient--blue`／.11 | `--gradient--blue`／.1 | `--gradient--light-teal`／.22 | .3／.2／.08／.18／.34／.14／.28 |
| E 晨光 | `dawn` | `--primary--accent`／`--gradient--blue`／.08 | `--gradient--yellow`／1 | `--gradient--light-teal`／.4 | .5／.26／.8／1／.55／.18／.46 |
| F 淡紫（原始算圖） | 不經 `grade.py` | `--gradient--purple`／`--gradient--blue`／.17 | `--gradient--purple`／.26 | `--gradient--blue`／.2 | .28／.38／.16／.44／.32／.22／.26 |

- 「天空底」是 `jubo-ai-hub_sky-wash` 的 `background-color`、疊在上面的 `linear-gradient` 與 `opacity`；「光暈 b／c」是 `jubo-ai-hub_sky-blob.is-b`／`.is-c`（在 `page.css`）；
  「場景狀態」是 `head.html` 裡 `[data-hub-at="…"]` 那七條的 `opacity`。全部只用站上變數。
- E 晨光的暖色在站上沒有完全對應的變數，天空暫用 `--gradient--yellow`；選這組的話建議先新增一個暖色變數。
- 換配色的步驟：`grade.py <名稱>` → `frames.py` → 改 `page.css` 與 `head.html` 的天空（照上表）→ 上傳影格並更新 `webflow-assets.json` → 重建 → 更新 Webflow 樣式與頁面程式碼。

## 用到的官網 class 與元件

站上既有的：`padding-global`、`padding-section-large`、`container-large`、`section_tag`、`gradient-headline`、`category-tag`、
`cta-button`（含 `cta-button_bg`、`btn-animate-chars__text` 與 `data-button-animate` 屬性）、`text-size-*`、`icon-embed-large`（原頁的十個圖示）。
沒有任何深色滿版區塊。

自訂 class 一律 `jubo-ai-hub_*`（82 個，含三個 `section_ai-hub-*`），變體用 `is-` combo。顏色與間距綁站上變數：天空的淡青是
`--primary--accent`、`--gradient--blue`、`--gradient--light-teal` 疊在白底上調低不透明度；玻璃是 `--neutral--white-50`／`--neutral--white-30`
加白色細邊與 `backdrop-filter`。例外是陰影的透明色（`rgba(8,72,78,.08)`、`rgba(31,36,44,.06)`），站上沒有對應的透明度變數。

和官網其他頁不同的地方（刻意的，Terris 要求這一頁「跟以往不一樣」）：置中的一屏一訊息排版、淡青的漸層天空、毛玻璃卡、泡泡球。
字體、按鈕、標籤、漸層標題仍是官網的。

首屏最上面的標籤是文字的 `section_tag`（「Jubo AI」）。**Jubo AI 標誌不能當 eyebrow 用**（Terris，2026-12-15）。

## 動態分工

| 做什麼 | 用什麼 | 原因 |
|---|---|---|
| 首屏進場、標題逐行、區塊浮現（產品、最新進展） | **IX3**（`data-ix-intro`、`data-ix-split`、`data-ix-rise`） | 一般進場動畫，照站上慣例 |
| 影片段：場景切換、球的影格與位置、逐字亮起、計數、玻璃卡換張、步驟列 | `motion.js`＋CSS sticky，狀態寫成屬性與 CSS 變數，轉場在 `head.html` | 跟著捲動進度即時決定，IX3 做不到 |
| 產品總覽的篩選、選取、「讀取資料 → AI 正在思考 → Jubo AI」 | `motion.js` 設狀態屬性，樣式在 `head.html` | 狀態機 |

- 桌機（≥992 寬、≥660 高、未開啟減少動態）才釘住；其餘是一般捲動，產品總覽變成手風琴。
- 不用 GSAP pin：影片段本身很高（820vh），舞台用 `position: sticky`。不另外載入 GSAP、ScrollTrigger、Lenis，也不碰站上既有的那一份。
- 動畫只動 transform 與 opacity；canvas 只在看得到、分頁在前景時才畫。
- 沒有 JavaScript 時整頁仍可閱讀：五個場景由上到下排開，每個場景一張靜態的球，十張玻璃卡全部顯示，計數直接是 30，每項產品的說明直接展開。
- 開啟減少動態：不釘住、不載入影格、沒有任何動畫，其餘同上。
- 狀態寫在 `<html>`：`data-hub-mode`（`pin`／`flow`）、`data-hub-film`（canvas 已開始畫）、`data-hub-ready`；舞台上的 `data-hub-at` 是目前的場景。`window.__jahState` 供驗收讀取。

## CMS：「AI 功能」

Collection ID `6b1fa17798f199ab3627c5b7`，slug `ai-features`，11 筆，全部 Draft。

| 欄位 | slug | 類型 | 頁面用途 |
|---|---|---|---|
| Name | `name` | 文字 | 產品名稱 |
| 一句話 | `summary` | 文字（必填） | 產品說明 |
| 能力類型 | `capability` | 選項（必填） | 清單右側；也決定「資料變成什麼」各能力底下列出哪些產品 |
| 狀態 | `status` | 選項（必填） | 已上線／即將推出等標籤 |
| 上線日期 | `launch-date` | 日期 | 有填才進「最新進展」，新到舊，最多 5 筆 |
| 讀取的資料 | `reads` | 文字 | 流程左側「讀取的資料」，以頓號拆成標籤 |
| 人員確認 | `human-check` | 文字 | 流程右側「人員確認」 |
| 住宿型／日照型／居服型／專案導入 | `line-*` | 開關 | 產品線標籤與篩選 |
| 外部連結 | `link` | 連結 | 有填才顯示「了解這項產品」 |
| 排序 | `order` | 數字 | 清單順序，小的在前 |

新增一項 AI 功能：在 CMS 新增項目、填上表欄位、開啟適用的產品線。產品總覽、篩選數字、能力底下的產品標籤與「最新進展」都會自己更新。

已知限制：Collection List 的篩選無法用 MCP 設定，所以「最新進展」由 `head.html` 的 CSS 隱藏沒填日期的項目並只留前 5 筆；
Webflow 預設日期格式由 `motion.js` 改成 `2026.08`。

## 建置與預覽

```bash
python3 custom-code/jubo-ai-hub/build.py --out <輸出資料夾> --shell <已發布 /ai/jubo-ai 的 HTML> --site-css <站上樣式表> --media <frames.py 的輸出資料夾>
```

```bash
node tools/verify-jubo-ai-hub.js <輸出資料夾>/preview.html <截圖資料夾>
```

- `--shell` 必須是已發布的 `/ai/jubo-ai` 原始碼：導覽列、頁尾、站上 CSS／Lenis／Slater 和四段原有內容都從這裡來。原頁結構改變時 `build.py` 會停下來。
- `--media` 會把影格與靜態圖複製到預覽檔旁邊的 `media/`；`--media-url` 可以改成正式的素材網址。不給 `--media` 時頁面只有靜態版面。
- `build.py` 的檢查：自訂 class 都有樣式、重用的站上 class 確實存在於站上樣式表、每個元素最多 4 個 class、combo 都有定義、原頁文字沒有遺漏。
- 預覽裡兩個 Collection List 由 `features.json` 產生，並模擬 Webflow 的輸出；IX3 由預覽內的模擬器用站上的 GSAP 播放，不是 Webflow 的執行環境。
- `--cdn <已推送的 commit>` 產出 Webflow 頁尾用的載入碼：jsDelivr 固定在該 commit，並附 SRI。
- `--manifest webflow-assets.json` 產出「影格在 Webflow Assets」的版本：靜態圖用 Webflow 的網址，頁尾多一行影格清單。Draft 上貼的就是
  `--manifest webflow-assets.json --cdn <commit>` 的 `head.html` 與 `footer.html`。
- `head.html` 的最後一段「帶變數的漸層」是 `build.py` 從 `page.css` 產生的（原因見下一節），不要手改；要改就改 `page.css`。

## Webflow 上的實作（2026-12-15 寫入 Draft，未發布）

做了什麼、讀回的結果與元素 id 記在 [`docs/projects/jubo-ai/deployment.md`](../../docs/projects/jubo-ai/deployment.md)。這裡只留下次要重做時用得到的事：

- **段落與樣式**：`build.py` 產出的 `webflow.json`（段落的 HTML 與樣式規則）分成 11 段用 Webflow 的 HTML 匯入寫進頁面；class 由匯入時一併建立。
- **Webflow 會改寫的樣式**（讀回 95 個選擇器、730 條宣告比對過）：
  - 漸層裡的 `var()` 會被換成當下的色碼（7 處：天空底、四個光暈、計量條、狀態點）。所以 `build.py` 把這些漸層再寫一份到 `head.html` 的最後，
    發布後以 head 為準、跟著變數走；Designer 畫布上看到的是 Webflow 存的色碼版本。
  - `-webkit-backdrop-filter` 不會存，但 Webflow 發布時會自己補（站上既有樣式都是成對輸出）。
  - `overflow:clip`、`flex:none` 會被拆成等義的長寫法。`clamp()`、`min()`、`backdrop-filter` 都照存。
- **匯入後要手動補的**：`<img>` 要另外指定 Asset（匯入時只是外部網址）；連結的 `href` 會變成自訂屬性，要移除後改用連結設定；
  元素的 `id` 不能用屬性設，要用「DOM id」設定；Collection List 的來源、排序、筆數與每個欄位的綁定都要另外設。
- **原頁的十個圖示**：從隱藏的 legacy archive 裡的原卡片段落搬到新的玻璃卡上（同一批 HtmlEmbed）。archive 裡那一段因此沒有圖示了；已發布的 `/ai/jubo-ai` 不受影響。
- **Collection List 的篩選無法用 MCP 設定**，兩個清單都只排序，顯示哪幾筆由 `head.html` 的 CSS 決定。
- **頁面程式碼**：head 貼 `head.html`、footer 貼 `footer.html`（都來自 `--manifest … --cdn <commit>` 的輸出）。改 `motion.js` 之後要 commit、push，重建並更新頁尾的 commit 與 integrity。
- **IX3**：三個頁面互動（首屏進場、標題逐行、柔和浮現）照 `ix3.json`；首屏進場的第一步對準 `[data-ix-intro="tag"]`。

## 發布前要一起處理的事

- CMS 的 11 筆都是 Draft，要和頁面一起發布，否則兩個清單是空的。
- Collection 範本頁是空白的，而且不能設成 Draft；項目一發布，`/ai-features/<slug>` 就是公開的空白頁。要先設計範本頁，或關閉 Sitemap indexing 並加 noindex。
- 「自家訓練」在研發與資安確認前不寫上頁面。
- 「管理洞察」目前沒有對應的產品；自動化、評估、輸入三種能力類型只出現在產品總覽，不在五種能力裡。
- 前一版留下、已沒有元素使用的 `jubo-ai-film_*` 與舊 `jubo-ai-hub_*` class（約 130 個）要在 Style Manager 清掉。
- Designer 畫布與 Webflow 的 IX3 還沒有人實際看過；Publish 到 staging 前先在 Designer 預覽走一遍。
- 影格在真實網路上的載入時間還沒量過（驗收時是本機頁面向 Webflow CDN 抓影格，沒有模擬慢速網路）；上線前要在 staging 用一般網路與手機實測。
- 定案的配色若不是 Jubo 青，要重新上傳一批影格；舊的 234 個檔案確認後再刪。
