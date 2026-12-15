# Jubo AI 頁（Draft `/ai/jubo-ai-v2` 的下一版，本機預覽階段）

Jubo AI 的總覽頁，2026-12-15 第三次重做（影片敘事版）：回到早期「Quiet」草稿的安靜排版（置中、一屏一個訊息），
加上淡彩漸層、毛玻璃卡，以及一顆用 Blender 預先算好的玻璃泡泡思考球；桌機時整段像影片一樣釘在畫面上，跟著捲動播放。
原頁 `/ai/jubo-ai` 的內容全部保留，順序仍是「收集哪些資料 → 資料變成什麼 → 實際有哪些產品」。

> **目前只有本機預覽。** Webflow Draft 上仍是 2026-12-14 那一版 Hub（Terris 已退回）。
> 這一版要等 Terris 確認方向、Section Flow 與元件對照表之後才會進 Designer。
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
| `features.json` | CMS「AI 功能」的種子資料，也是本機預覽模擬 Collection List 的來源。Webflow 上以 CMS 為準。 |
| `build.py` | 把新段落和已發布原頁的段落組成本機預覽，並做 class 與內容檢查；另產出 head、footer、IX3、CMS 欄位值。 |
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
- 影格帶著算圖時的淡紫底色，用圓形遮罩讓邊緣融進頁面的漸層；天空的顏色（`jubo-ai-hub_sky`）是照影格底色調出來的。
- 影格解析度是 960×720，在 2 倍螢幕上放大顯示時略軟（球本來就帶景深與光暈）；定案後可以用同一支腳本以更高解析度重算。

重新產生影格：

```bash
python3 custom-code/brand/jubo-ai/blender/orb_scene.py <png 資料夾> --film-range 0,226
```

```bash
python3 custom-code/jubo-ai-hub/frames.py <png 資料夾> <media 資料夾>
```

**上線前要決定影格放哪裡**：227 張 WebP 加 7 張靜態圖。可以傳到 Webflow Assets（網址各自不同，要改成由清單載入），
或放進 repo 由 jsDelivr 提供（約 1.7 MB，需要 Terris 同意把這批素材放進 repo）。本機預覽是放在預覽檔旁邊的 `media/`。

## 用到的官網 class 與元件

站上既有的：`padding-global`、`padding-section-large`、`container-large`、`section_tag`、`gradient-headline`、`category-tag`、
`cta-button`（含 `cta-button_bg`、`btn-animate-chars__text` 與 `data-button-animate` 屬性）、`text-size-*`、`icon-embed-large`（原頁的十個圖示）。
沒有任何深色滿版區塊。

自訂 class 一律 `jubo-ai-hub_*`（85 個，含三個 `section_ai-hub-*`），變體用 `is-` combo。顏色與間距綁站上變數：天空的淡紫是
`--gradient--purple`、`--gradient--blue`、`--gradient--light-teal` 疊在白底上調低不透明度；玻璃是 `--neutral--white-50`／`--neutral--white-30`
加白色細邊與 `backdrop-filter`。例外是陰影的透明色（`rgba(8,72,78,.08)`、`rgba(31,36,44,.06)`），站上沒有對應的透明度變數。

和官網其他頁不同的地方（刻意的，Terris 要求這一頁「跟以往不一樣」）：置中的一屏一訊息排版、淡紫的漸層天空、毛玻璃卡、泡泡球。
字體、按鈕、標籤、漸層標題仍是官網的。

進 Designer 時：`section_tag`、`cta-button` 要用既有的 Component instance（Section Tag、CTA Button），不手刻。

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

## 確認後進 Webflow 的順序

1. 決定影格放哪裡（見上），把網址填進 `section_ai-hub-film` 的 `data-hub-frames` 與各張靜態圖。
2. 把隱藏的 legacy archive 裡的四段原有內容移回頁面，依上面的順序排好。
3. 新增三個新段落（原生元素＋既有 Component instance），兩個 Collection List 綁定「AI 功能」。
4. 寫入 `jubo-ai-hub_*` 樣式；移除前一版 Hub 的元素。用了 `clamp()` 的字級與 `backdrop-filter` 寫入後要讀回確認 Webflow 有照存；不行就移到 `head.html`。
5. `motion.js` commit 並 push，用 `--cdn <commit>` 產生頁尾載入碼；`head.html` 貼回頁面自訂程式碼。
6. 逐項讀回，紀錄寫回 `docs/projects/jubo-ai/deployment.md`。未取得明確授權不 Publish。

## 發布前要一起處理的事

- CMS 的 11 筆都是 Draft，要和頁面一起發布，否則兩個清單是空的。
- Collection 範本頁是空白的，而且不能設成 Draft；項目一發布，`/ai-features/<slug>` 就是公開的空白頁。要先設計範本頁，或關閉 Sitemap indexing 並加 noindex。
- 「自家訓練」在研發與資安確認前不寫上頁面。
- 「管理洞察」目前沒有對應的產品；自動化、評估、輸入三種能力類型只出現在產品總覽，不在五種能力裡。
- 前一版留下、已沒有元素使用的 `jubo-ai-film_*` 與舊 `jubo-ai-hub_*` class 要在 Style Manager 清掉。
- 影格在真實網路上的載入時間還沒量過（本機預覽是從磁碟讀）；上線前要在 staging 用一般網路與手機實測。
