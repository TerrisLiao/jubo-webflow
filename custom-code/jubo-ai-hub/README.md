# Jubo AI Hub（Draft `/ai/jubo-ai-v2`）

Jubo AI 的總覽頁：前半是滿版敘事（首屏潛入星芒 → 四句話 → 示意操作），後半是持續更新的 AI 功能目錄（CMS）。
Terris 在 2026-12-14 決定以這一版覆蓋同一個 Draft 上的 `jubo-ai-film` 版本；舊版原始碼仍在 `custom-code/jubo-ai-film/`。

狀態、待辦與部署紀錄以 [`docs/projects/jubo-ai/`](../../docs/projects/jubo-ai/README.md) 為準，這裡只說明這個資料夾怎麼用。

## 檔案

| 檔案 | 用途 |
|---|---|
| `sections.html` | 頁面的原生元素來源，依 `<!-- section:name -->` 切成片段。`card`、`update` 是 Collection List 單一項目的版型。 |
| `page.css` | Webflow class 樣式的來源。只允許 `.class`、`.class:hover`、`.class.is-combo` 與 991／767／479 三個斷點。 |
| `head.html` | 頁面自訂程式碼（Inside `<head>`）：Webflow 樣式面板做不到的狀態、keyframes、釘選版面、減少動態。 |
| `motion.js` | 頁面自訂程式碼（Before `</body>`）：星芒層次的 WebGL、釘選敘事、示意操作狀態機、目錄篩選。 |
| `features.json` | CMS「AI 功能」的種子資料，也是本機預覽模擬 Collection List 的來源。Webflow 上以 CMS 為準。 |
| `build.py` | 產出 WHTML 片段、head、footer、IX3、CMS 欄位值與本機預覽。 |

品牌幾何在 [`../brand/jubo-ai/`](../brand/jubo-ai/README.md)，標誌與字標在 [`../brand/n-copilot/`](../brand/n-copilot/README.md)。

## 頁面結構

```
jubo-ai-hub_component [data-hub-root]
├ section_ai-hub-stage      首屏＋四句敘事（桌機釘選）
├ section_ai-hub-demo       按一下 → AI 正在思考 → 文字結果（桌機釘選）
├ section_ai-hub-why        為什麼不一樣
├ section_ai-hub-catalog    AI 功能目錄（Collection List，依產品線篩選）
├ section_ai-hub-flagship   旗艦應用 Amy／iBee／N.Copilot
├ section_ai-hub-updates    最新上線（Collection List，依上線日期）
├ section_ai-hub-trust      資安與隱私
└ section_ai-hub-close      結尾 CTA（Aurora＋白色星芒）
```

版面骨架用站上既有的 `padding-global`、`padding-section-large`、`container-large`、`section_tag`、`text-size-tiny`、`button`。
自訂 class 一律 `jubo-ai-hub_*`，變體用 `is-` combo。結尾的 Glass Button 是站上既有的 Component instance。

## 動態分工

| 做什麼 | 用什麼 | 原因 |
|---|---|---|
| 首屏進場、標題逐行、區塊浮現 | **IX3**（Designer 看得到，三個互動都以 `Jubo AI Hub ·` 開頭） | 一般進場動畫，照站上慣例 |
| 星芒層次、潛入、敘事切換 | `motion.js`：GSAP ScrollTrigger pin＋一個 WebGL canvas | 即時繪製與跟著捲動的時間軸，IX3 做不到 |
| 示意操作三個狀態 | `motion.js` 設 `data-hub-step`，樣式在 `head.html` | 狀態機；桌機跟著捲動，也可以直接按按鈕 |
| 目錄篩選 | `motion.js` 讀 Collection List 輸出的產品線標籤 | 不需要第三方套件，CMS 新增項目後數字自動更新 |

- 桌機（≥992 寬、≥640 高、未開啟減少動態）才釘選；其餘是一般捲動，內容完整。
- 一個 canvas、一次 draw call、DPR 上限 2 且有像素總量上限；離開畫面或分頁隱藏時停止繪製，靜止時約 30fps。
- 沒有 WebGL 時顯示同一構圖的靜態 SVG；沒有 JavaScript 時整頁仍可閱讀，示意畫面直接顯示結果。
- 開啟減少動態：不釘選、星芒只畫一張靜態圖、示意畫面直接顯示結果、IX3 直接到結尾。
- 使用站上已載入的 GSAP 與 Lenis，不重複載入，不動 Slater。

`window.__juboAiHub` 是驗收與除錯用的介面：`snapshot()` 看狀態，`goTo('stage'|'demo', 0–1)` 跳到釘選段落的進度。

## CMS：「AI 功能」

Collection ID `6b1fa17798f199ab3627c5b7`，slug `ai-features`。

| 欄位 | slug | 類型 | 頁面用途 |
|---|---|---|---|
| Name | `name` | 文字 | 卡片與清單的名稱 |
| 一句話 | `summary` | 文字（必填） | 卡片與清單的說明 |
| 能力類型 | `capability` | 選項（必填） | 卡片左上、清單右側 |
| 狀態 | `status` | 選項（必填） | 卡片右上；樣式由 `motion.js` 依文字加上 `data-status` |
| 上線日期 | `launch-date` | 日期 | 有填才進「最新上線」，新到舊，最多 5 筆 |
| 讀取的資料 | `reads` | 文字 | 卡片「讀取」 |
| 人員確認 | `human-check` | 文字 | 卡片「確認」 |
| 住宿型／日照型／居服型／專案導入 | `line-*` | 開關 | 卡片的產品線標籤（條件顯示）與篩選 |
| 外部連結 | `link` | 連結 | 有填才顯示「了解更多」 |
| 排序 | `order` | 數字 | 目錄順序，小的在前 |
| 旗艦、畫面、影片、內文 | — | — | 目前頁面未使用，保留給日後的功能介紹 |

新增一項 AI 功能：在 CMS 新增項目、填上表欄位、開啟適用的產品線。目錄卡片、篩選數字與「最新上線」都會自己更新，不用改頁面。

產品線用四個開關而不是關聯到共用的「產品類別」：原生的條件顯示與篩選可以直接用，也不必為了「專案」去動共用的 Collection。

Collection 的範本頁（`/ai-features/…`）目前是空白的，頁面上沒有連過去。要做功能介紹頁時再設計。

### 兩個 Collection List 在 Webflow 上怎麼設定

| 清單 | 元素 | 來源／排序／筆數 | 顯示哪些項目 |
|---|---|---|---|
| 功能目錄 | `jubo-ai-hub_catalog` 內的 Collection List，項目 class `jubo-ai-hub_catalog-item` | AI 功能／`排序` 小到大／100 | 全部 |
| 最新上線 | `jubo-ai-hub_updates` 內的 Collection List，清單 class `jubo-ai-hub_updates-list` | AI 功能／`上線日期` 新到舊／100 | 由 `head.html` 的 CSS 決定：隱藏沒填上線日期的項目，只留前 5 筆 |

- **「最新上線」沒有設 Collection List 篩選。** 2026-12-14 用 Webflow MCP 設定篩選時，每一種寫法都被伺服器拒絕，所以改成清單輸出全部、由 CSS 收斂（不靠 JavaScript）。在 Designer 手動加上篩選「上線日期 is set」並把筆數改成 5 也可以，兩者不衝突，CSS 留著當保險。
- **日期格式**：Webflow 預設輸出 `August 1, 2026`，`motion.js` 的 `initUpdates()` 統一改成 `2026.08`。沒有 JavaScript 時會看到預設格式。Designer 的日期格式選項如果手動改過，只要輸出仍含英文月份或 `YYYY-MM-DD` 就會被轉換。
- **「了解更多」**：連結綁定「外部連結」。沒填的項目 Webflow 仍會輸出連結元素，由 `head.html` 的 CSS 隱藏（`href="#"` 或沒有 `href`）。
- **產品線標籤**：四個標籤各自綁定對應開關的條件顯示。`motion.js` 依實際輸出的標籤計算篩選數字。
- 卡片與清單列的版型在 `sections.html` 的 `card`、`update` 片段；綁定是在 Webflow 上設的，repo 裡以 `data-hub-bind` 標出每個綁定點對應的欄位。

## 建置與預覽

```bash
python3 custom-code/jubo-ai-hub/build.py --out <輸出資料夾> \
  --shell <已發布頁面的 HTML> --cta <Glass Button 的 HTML> --site-css <站上樣式表>
```

```bash
node tools/verify-jubo-ai-hub.js <輸出資料夾>/preview.html <截圖資料夾>
```

- `--shell` 是任一已發布頁面的原始碼（導覽列、頁尾、站上 CSS／GSAP／Lenis 都是真的）。
- 預覽裡的 IX3 由模擬器播放，兩個 Collection List 由 `features.json` 產生，並模擬 Webflow 的輸出（預設日期格式、空欄位的 `w-dyn-bind-empty`、清單輸出全部項目）；Webflow 上以 Designer 與 CMS 為準。
- `build.py` 會把 `../brand/jubo-ai/star-flare.json` 的輪廓寫進 `motion.js`（`profiles:start`～`profiles:end` 之間），不要手改那一段。
- `--cdn <已推送的 commit>` 產出 Webflow 頁尾用的載入碼：jsDelivr 固定在該 commit，並附 SRI。

## 更新 Webflow 的順序

1. 改 repo 的檔案 → 建置 → 跑驗收。
2. 版面或樣式有改：用 `data_whtml_builder`／`data_style_tool` 更新對應元素與 class，回讀確認。
3. `motion.js` 有改：commit 並 push，再用 `--cdn <commit>` 產生新的頁尾載入碼，貼回頁面自訂程式碼。
4. `head.html` 有改：貼回頁面自訂程式碼（Inside `<head>`）。
5. 紀錄寫回 `docs/projects/jubo-ai/deployment.md`。未取得明確授權不 Publish。

用 `data_whtml_builder` 寫入時 Webflow 會做的轉換（比對回讀結果時不算差異）：`id` 存成元素的 ID 設定；SVG 的 `focusable` 會被丟掉；全形空白變成一般空白；`overflow` 拆成 `overflow-x`／`overflow-y`；`gap` 拆成 row／column；`font-family: Poppins,sans-serif` 只存 `Poppins`。

IX3 三個互動的 ID：首屏進場 `i-aaaf8f07`、標題逐行 `i-36b86400`、柔和浮現 `i-266dec8e`（沿用舊版三個互動改寫，範圍只有這一頁）。定義在 `build.py` 產出的 `ix3.json`。

## 發布前要一起處理的事

- CMS「AI 功能」的 11 筆都是 Draft。頁面發布時要一起發布這些項目，否則兩個清單會是空的（顯示「功能資料整理中。」「新功能上線後會出現在這裡。」）。
- Collection 範本頁「AI 功能 Template」是空白的，而且 Webflow 不允許把範本頁設成 Draft。CMS 項目一發布，`/ai-features/<slug>` 就會是 11 個公開的空白頁。發布前要先決定：設計範本頁，或在範本頁設定關閉 Sitemap indexing 並加上 noindex。
- 頁面連到的 `/ai/amy`、`/security`、`/contact` 都是已發布頁面（2026-12-14 讀回）。`/ai/ibee` 仍是 Draft，所以 iBee 的卡片連到 `/contact`；iBee 頁發布後把 CMS 的「外部連結」改成 `/ai/ibee` 即可。
- 舊版 `jubo-ai-film_*` class 已沒有元素使用，留在樣式清單裡沒有刪。確認不回舊版後可以在 Designer 的 Style Manager 清掉。

## 尚未有 Variable 的品牌色

Teal Air 與 Aurora 的黃綠端在站上沒有 Variable，這一頁先以色碼寫在下列位置。Variable 建立後要回來換掉：

| 顏色 | 出現位置 |
|---|---|
| Teal Air `#20EDF1` | 星芒標誌的 SVG、`motion.js` 的色階、`head.html` 的思考中狀態 |
| Aurora `#20EDF1 → #00B2C0 → #AED353 → #D3D730` | `page.css` 的 `jubo-ai-hub_close`、`head.html` 的思考中邊框、`motion.js` 最後兩句的外圈 |
