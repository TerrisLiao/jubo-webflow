# Jubo AI 頁（Draft `/ai/jubo-ai-v2` 的下一版，本機預覽階段）

Jubo AI 的總覽頁，2026-12-15 重做：**官網既有的元件與配色**，加上參考站
[contentarchitecture.dev](https://www.contentarchitecture.dev/) 的捲動走讀敘事。
原頁 `/ai/jubo-ai` 的內容全部保留，順序改為「收集哪些資料 → 資料變成什麼 → 實際有哪些產品」。

> **目前只有本機預覽。** Webflow Draft 上仍是 2026-12-14 那一版 Hub（Terris 已退回：風格、顏色、元件不符官網規範，首屏不好）。
> 這一版要等 Terris 確認 Section Flow 與元件對照表之後才會進 Designer。

狀態、待辦與部署紀錄以 [`docs/projects/jubo-ai/`](../../docs/projects/jubo-ai/README.md) 為準，這裡只說明這個資料夾怎麼用。

## 檔案

| 檔案 | 用途 |
|---|---|
| `sections.html` | 新增段落的原生元素來源，依 `<!-- section:name -->` 切成片段。`product`、`update` 是 Collection List 單一項目的版型。 |
| `page.css` | Webflow class 樣式的來源。只允許 `.class`、`.class:hover`、`.class.is-combo` 與 991／767／479 三個斷點。 |
| `head.html` | 頁面自訂程式碼（Inside `<head>`）：樣式面板做不到的狀態、釘選版面、keyframes、減少動態。 |
| `motion.js` | 頁面自訂程式碼（Before `</body>`）：資料環的 2D canvas、潛入、計數與清單、產品總覽、章節導覽。不載入任何函式庫。 |
| `features.json` | CMS「AI 功能」的種子資料，也是本機預覽模擬 Collection List 的來源。Webflow 上以 CMS 為準。 |
| `build.py` | 把新段落和已發布原頁的段落組成本機預覽，並做 class 與內容檢查；另產出 head、footer、IX3、CMS 欄位值。 |

## 頁面結構（Section Flow）

```
all-sections-wrapper
├ section_ai-hub-hero        新｜左文右圖首屏；桌機往下捲時資料環展開、放大，潛入核心
├ section_ai-hub-data        新｜#ai-data       我們收集哪些資料：30 億筆計數＋五類資料逐列出現（桌機釘選）
├ section_ai-hub-abilities   新｜#ai-abilities  資料變成什麼：001–005 五種能力，各自標出對應的產品
├ section_ai-hub-products    新｜#ai-products   實際有哪些產品：CMS 清單，依產品線篩選；選一項看「讀取的資料 → Jubo AI → 產出／人員確認」
├ section_tab                原｜#ai-suite      Jubo AI Suite
├ section_product-features   原｜#ai-copilot    N-Copilot
├ section_product-features   原｜#ai-why        同樣是 AI，Jubo 特別在哪？
├ section_ai-hub-updates     新｜#ai-updates    Jubo AI 的最新進展（CMS，依上線日期）
├ section_cta                原｜結尾 CTA
└ section_footer             原｜Footer
＋ 右側章節導覽（桌機）
```

- 「原」的四段是已發布原頁的元素，一字不改；`build.py` 會檢查原頁每一段文字都還在。
- 首屏、資料、能力三段的文字取自原頁的首屏段落與「30 億筆」段落，只是拆開重排。
- 原頁首屏的四個大標籤（彙整／分析／提醒／追蹤）改成首屏文字下方的四個 `category-tag`。

## 用到的官網 class 與元件

版面骨架與元件一律用站上既有的：`padding-global`、`padding-section-large`、`container-large`、`section-header_wrapper`、
`section_tag`、`gradient-headline`、`category-tag`、`cta-button`（含 `cta-button_bg`、`btn-animate-chars__text` 與
`data-button-animate` 屬性）、`text-size-*`、`text-align-center`、`icon-embed-large`、`jubo-ai_item`／`jubo-ai_info`／`jubo-ai_image_wrap`。
背景是全站的 `home-gradient-bg`，沒有任何深色滿版區塊。

自訂 class 一律 `jubo-ai-hub_*`（81 個），變體用 `is-` combo。顏色與間距綁站上變數；例外是陰影與光暈的透明色
（`rgba(0,178,192,…)`、`rgba(8,72,78,.08)`、`rgba(31,36,44,…)`），站上沒有對應的透明度變數。

進 Designer 時：`section_tag`、`cta-button` 要用既有的 Component instance（Section Tag、CTA Button），不手刻。

## 動態分工

| 做什麼 | 用什麼 | 原因 |
|---|---|---|
| 首屏進場、標題逐行、區塊浮現 | **IX3**（`data-ix-intro`、`data-ix-split`、`data-ix-rise`） | 一般進場動畫，照站上慣例 |
| 資料環旋轉、潛入、30 億筆計數與逐列出現 | `motion.js`＋CSS sticky | 跟著捲動進度即時繪製，IX3 做不到 |
| 產品總覽的篩選、選取、「讀取資料 → AI 正在思考 → Jubo AI」 | `motion.js` 設狀態屬性，樣式在 `head.html` | 狀態機 |

- 桌機（≥992 寬、≥620 高、未開啟減少動態）才釘選；其餘是一般捲動，計數進場時播一次，產品總覽變成手風琴。
- 動畫只動 transform、opacity 與 clip-path；canvas 離開畫面就停。
- 沒有 JavaScript 時整頁仍可閱讀：計數直接是 30、五類資料全部顯示、每項產品的說明直接展開。
- 開啟減少動態：不釘選、資料環靜止、計數直接是 30。
- 狀態寫在 `<html>`：`data-hub-mode`（`pin`／`flow`）、`data-hub-canvas`、`data-hub-ready`。`window.__jahState` 供驗收讀取。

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
python3 custom-code/jubo-ai-hub/build.py --out <輸出資料夾> --shell <已發布 /ai/jubo-ai 的 HTML> --site-css <站上樣式表>
```

```bash
node tools/verify-jubo-ai-hub.js <輸出資料夾>/preview.html <截圖資料夾>
```

- `--shell` 必須是已發布的 `/ai/jubo-ai` 原始碼：導覽列、頁尾、站上 CSS／Lenis／Slater 和四段原有內容都從這裡來。原頁結構改變時 `build.py` 會停下來。
- `build.py` 的檢查：自訂 class 都有樣式、重用的站上 class 確實存在於站上樣式表、每個元素最多 4 個 class、combo 都有定義、原頁文字沒有遺漏。
- 預覽裡兩個 Collection List 由 `features.json` 產生，並模擬 Webflow 的輸出；IX3 由預覽內的模擬器用站上的 GSAP 播放，不是 Webflow 的執行環境。
- `--cdn <已推送的 commit>` 產出 Webflow 頁尾用的載入碼：jsDelivr 固定在該 commit，並附 SRI。

## 確認後進 Webflow 的順序

1. 把隱藏的 legacy archive 裡的四段原有內容移回頁面，依上面的順序排好。
2. 新增五個新段落（原生元素＋既有 Component instance），兩個 Collection List 綁定「AI 功能」。
3. 寫入 `jubo-ai-hub_*` 樣式；移除前一版 Hub 的元素。`jubo-ai-hub_hero-title` 與 `jubo-ai-hub_split-title` 的字級用了 `clamp()`，寫入後要讀回確認 Webflow 有照存；不行就把這兩條移到 `head.html`。
4. `motion.js` commit 並 push，用 `--cdn <commit>` 產生頁尾載入碼；`head.html` 貼回頁面自訂程式碼。
5. 逐項讀回，紀錄寫回 `docs/projects/jubo-ai/deployment.md`。未取得明確授權不 Publish。

## 發布前要一起處理的事

- CMS 的 11 筆都是 Draft，要和頁面一起發布，否則兩個清單是空的。
- Collection 範本頁是空白的，而且不能設成 Draft；項目一發布，`/ai-features/<slug>` 就是公開的空白頁。要先設計範本頁，或關閉 Sitemap indexing 並加 noindex。
- 「自家訓練」在研發與資安確認前不寫上頁面。
- 「管理洞察」目前沒有對應的產品；自動化、評估、輸入三種能力類型只出現在產品總覽，不在五種能力裡。
- 前一版留下、已沒有元素使用的 `jubo-ai-film_*` 與舊 `jubo-ai-hub_*` class 要在 Style Manager 清掉。
