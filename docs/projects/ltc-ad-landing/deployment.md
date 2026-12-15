# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | v8.9 預覽與文件已提交（2026-12-15），無 PR | 2026-12-15 | 分支 `claude/exciting-bohr-1id5px`。v8.9（必填 Email、拿掉直接聯絡、名單追蹤、頁面設定）在 `e78eb20` 之後的 commit；v8.8 拿掉縣市與套用、staging 紀錄 `e78eb20`。v8.8 預約表單預覽 `df83384`、`6674ac1`；拿掉所在縣市的預覽、Webflow 套用與 staging 紀錄在其後的 commit。v8.5 預覽 `2961c18`、`94175e8`、`0dcf987`、`1e7d715`、`920ad71`、`5144e4b`；v8.6 預覽 `1d80b27`（被取代）；v8.7 預覽 `94e2bc2`；套用 Webflow 時的預覽修正與 v8.5～v8.7 文件、staging 紀錄在其後的 commit。v8.4 文件與 staging 紀錄 `11bf48f`。以下是更早的紀錄：分支 `claude/exciting-bohr-1id5px`。v8.4 預覽 `e52cdb3`，審稿附註與文件 `6fd0274`，v8.4 staging 紀錄在其後的 commit；v8.3 預覽與文件 `ad28cf7`（在 v8.2 `2a195df` 之後）。v8.2 預覽與文件在 v8.1 staging 紀錄（`896903e`）之後的 commit。v8.1 預覽 commit `cf89ea1`（覆蓋 `preview/v8-preview.html`），v8.1 文件 `87dac32`；staging 實測後再拿掉預覽 head 的 smooth 捲動，與 staging 紀錄在其後的 commit；v8 預覽 commit `26f39f7`；v7 預覽 commit `7f39743`；v7.1 換照、Webflow 套用紀錄與文件在其後的 commit。v6 為 `05fe42e`、v5 為 `f4ea009`；v4 紀錄在 `claude/relaxed-euler-hmfbm0` |
| Webflow Designer | v8.9 已套用到現行頁，draft:true（2026-12-15）：電子郵件 input 設 required、標籤改必填星號；刪除「想直接聊聊？」區塊與 7 個 `ltc6-book_direct*` class；footer v8.9（5,774 字元，加 utm 隱藏欄位、`demo_form_start`、`generate_lead`）；頁面名稱「長照管理系統｜Google Ads 落地頁」、slug `ltc-system`、SEO title／description、OG title／description／image；刪除舊頁三個 IX3。MCP 讀回一致。以下是 v8.8：v8.8 已套用到現行頁，draft:true（2026-12-15）：06 預約表單用 WHTML 重建（介紹與三步驟、兩組欄位、7 個 Radio 選項膠囊、select、同意勾選、7 個標章、右欄照片與說明），沿用原 FormForm；新 class／combo 依預覽設定，舊值移除；5 個欄位 label 補 `for` 屬性；同意框的自動標籤隱藏；head v8.8（16,702 字元）、footer v8.8（3,627 字元）。MCP 讀回一致。以下是 v8.7：v8.7（含 v8.5）已套用到現行頁，draft:true（2026-12-14）：手機首屏改成文案在上、真實系統畫面卡片牆（16 張 img，8 個既有 asset）與數字列，刪除 v8.4 的手機畫面與血壓卡；Jubo AI 卡 14 個方格；App／安心寶通知小卡；IoT 卡改成方格加 8 張 logo 卡與 Glass Button（實例 `6aeb0690-…65ca`，文字用不換行空格，連到 IoT 合作夥伴頁）；刪除舊 IoT 設備卡區塊；機構類型改用官網 top-switcher（`ltc6-type_switch`）；small 斷點樣式；刪除 37 個 class；head v8.7、footer v8.5。MCP 讀回一致。以下是 v8.4：v8.4 已套用到現行頁，draft:true（2026-12-14）：手機首屏改成 app 歡迎頁，在 `ltc6-hero_orbit` 插入 `ltc6-hero_device`、`ltc6-hero_card`（綁既有 asset），新建 4 個 class，更新 13 個本頁 class 的 small 斷點（staging 讀回後再補 `ltc6-hero_pill` small `display:none`），head code v8.4；桌機與平板沒變，MCP 讀回一致。以下是 v8.3：官網 section header 與 Section Tag、Stats 元件、testimonial 疊卡（3 則）、SVG 市佔環、新辦公室與顧問照片、教育平台 logo 位置、head／footer code v8.3，刪除 34 個舊 class 與 2 個 inline combo，MCP 讀回一致。以下是 v8.2：機構小卡圖示與文字、Jubo AI 標誌（N.Copilot 幾何圖形在「Jubo AI」字樣上方）與文字、head code 游標循環，刪除 `ltc6-product_logo`，MCP 讀回一致。舊 v4 頁 2026-12-14 已不在頁面列表；它的三個 IX3 還在，待清除。以下是 v8.1：2026-12-11 head code 再改一次（拿掉 `html:not(.lenis){scroll-behavior:smooth}`），讀回一致；舊 v4 頁改名「【待刪除】」，slug `weconnectcare-v4-old`，待手動刪除 | 2026-12-15（v8.9） | 現行頁 `6b1a402d93e96b9d3e8d9012`（slug 2026-12-15 由 `weconnectcare` 改成 `ltc-system`）；舊頁 `6b175d6e6a9881cbf650f486`；MCP 讀回。Designer 快照失敗，四個斷點未目視 |
| staging | v8.8 已發布，僅 `jubo-health.webflow.io`；網址 `https://jubo-health.webflow.io/weconnectcare`。頁面已恢復 Draft。v8.9 未發布（未授權）；下次發布後網址變成 `/ltc-system` | 2026-12-15 02:20:09 UTC（v8.8 最終；同輪先在 02:18:11 UTC 發布一次）；先前 2026-12-14 09:14:37 UTC（v8.7，同輪先在 09:10:04 UTC）、 2026-12-14 07:34:58 UTC（v8.4）、2026-12-11 06:09:06 UTC（v8.1）、2026-12-10 10:58:42 UTC（v8）、09:08:37 UTC（v7.1）、06:41 UTC（v6） | v8.8 由 Terris 授權（「不需要填縣市 現在這一版差不多了 放不到staging 然後給我連接我檢查」，「放不到」視為「放到」的筆誤）。第一次發布後 curl 讀到 5 個文字欄位 label 輸出 `for=""`，補上 for 屬性後同輪重發；兩次都在 curl 讀到新內容後恢復 Draft（02:18:19、02:20:20 UTC）。curl 與 Playwright（1440、820、iPhone 13、SE）讀回通過，見 current-state 的「v8.8：預約表單」。以下是 v8.7：v8.7 由 Terris 授權（「okay go staging」）。第一次發布後 IoT 按鈕顯示成「查看IoT設備列表」（Glass Button 拆字後一般空格寬度 0），prop 改成不換行空格後同輪重發；兩次都在 curl 讀到新內容後恢復 Draft（09:10:13、09:14:46 UTC）。curl 與 Playwright（iPhone 13、SE、Pixel 7、820、1440）讀回通過，見 current-state 的 Staging 一節。以下是 v8.4：v8.4 由 Terris 授權（「go staging and give me links」）。第一次發布後用 Playwright 讀回，手機首屏露出三個數字膠囊疊在手機畫面後：預覽的 small 斷點有 `.ltc6-hero_pill{display:none}`，套用 Webflow 時漏設（v8.3 以前整個 orbit 在手機隱藏，所以沒有這條也看不出來）。補上 `ltc6-hero_pill` small `display:none` 後同輪重發：07:34:40 取消 Draft → 07:35:00 curl 讀到新的 shared CSS（`a952ab393`）→ 07:35:06 恢復 Draft。第一次發布：07:32:06 取消 Draft → 07:32:23 curl 讀到 `ltc6-hero_device` → 07:32:33 恢復 Draft。讀回細節見 current-state 的 Staging 段。以下是先前紀錄：四輪都由 Terris 授權（v8.1 與 v8：「go staging and give me links」；v7.1：「可以，發布到 staging 然後錄影片給我看」）。v8.1 這輪：第一次在 publish 還沒編譯完時就恢復 Draft，staging 變成 404；重新取消 Draft、發布，curl 輪詢到 200 且含新內容後才恢復 Draft（06:03:17 UTC）。實測捲動仍延遲（ScrollTrigger 把 smooth 寫回 html），改 head code 後同輪再發布一次（06:08:50 取消 Draft → 06:09:10 curl 讀到新 head → 06:09:15 恢復 Draft）。curl 讀回：200、`data-wf-page` 是現行頁、含 `ltc6-iot_grid` 與「Jubo 智慧行動量測推車」，沒有 `ltc6-hero_rail`、`ltc6-product_marquee`、`html:not(.lenis)`。v8 這次取消 Draft 到恢復 Draft 約 8 秒，curl 讀回 HTML 含 `ltc6-hero_rings`、5 個 `ltc6-product_visual`。做法：頁面取消 Draft → `publish_site`（`publishToWebflowSubdomain: true`、`customDomains: []`）→ curl 輪詢 staging，直到回 200 且 HTML 含新內容 → 才恢復 Draft（不能發布後立刻恢復，編譯可能還沒完成）。恢復 Draft 不會撤下已發布的 staging 頁。curl 讀回 staging 200，HTML 含 v7 見證區，`data-wf-page` 是現行頁 |
| production | 未發布本頁 | — | 未授權發布。兩個正式網域的 lastPublished 在 2026-12-10 08:25:06 UTC 有一次更新，不是這次工作，當時本頁是 Draft；v7.1 staging 發布後讀回仍是 08:25:06 UTC。之後在 09:38:59 UTC 又有一次正式網域發布，也不是這次工作，當時本頁是 Draft；v8 staging 發布後、v8.1、v8.4、v8.7 各兩次 staging 發布後讀回都仍是 09:38:59 UTC（v8.7 是 2026-12-14 09:14 後 get_site 讀回）。`https://www.jubo-health.com/weconnectcare` 回 404（2026-12-14 讀回）。v8.8 兩次 staging 發布後（2026-12-15 02:20 後 get_site）讀回仍是 09:38:59 UTC，正式網址仍回 404。v8.9 新網址會是 `https://www.jubo-health.com/ltc-system`，Terris 說「可以準備上線了」，但 production 發布仍待明確授權 |

## 新頁客製程式碼（只在本頁，v8.9）

- footer freeform code v8.9（5,774 字元）：v8.8 加上 Google Ads 名單追蹤：表單加 utm_source／utm_medium／utm_campaign／utm_term／utm_content 隱藏欄位（網址優先，其次同分頁 sessionStorage `ltc_utm`）；第一次輸入推 `demo_form_start`；`.w-form-done` 顯示時推一次 `generate_lead`（solution_interest、org_size 代碼）。只送代碼，不送個資與自由文字，不收 gclid。head 沒有改（仍是 v8.8）。寫入前讀回是 v8.8 footer，寫入後讀回與原文一致；原文是預覽頁尾 C 附錄。以下是 v8.8：
- head freeform code v8.8（16,702 字元）：v8.7 加上預約表單的選項膠囊選取狀態與圓點（`:has(input:checked)`）、鍵盤焦點框、下拉自訂箭頭與未選字色、placeholder 顏色、勾選框 accent-color，並取消 `.ltc6-book_chip`／`.ltc6-book_consent` 的 ::before／::after（Webflow 的 `.w-radio`／`.w-checkbox` 預設）。
- footer freeform code v8.8（3,627 字元）：分頁裡的預約按鈕改成勾選機構類型 radio（原本是設定下拉）。
- 寫入前讀回是 v8.7 head、v8.5 footer；staging 讀到的內容與原文一致。以下是 v8.7：
- head freeform code v8.7（14,940 字元）：在 v8.4 上加 01 卡片動畫（App／安心寶通知小卡 `ltc6Toast`、IoT 方格與 logo 輪流亮起 `ltc6LogoOn`、Jubo AI 方格 `ltc6CellA`／`ltc6CellB` 與標籤 `ltc6ChipOn`）、手機卡片牆（`ltc6WallIn`、`ltc6WallUp`、`ltc6WallDown`，上下淡出）、使用機構數標籤圓點（`ltc6ProofDot`）、top-switcher 在手機平分一排、手機區塊間距 2.5rem、手機 Stats 緊湊排版（只在本頁，不改元件）；拿掉 v8.4 手機畫面與血壓卡的動畫。仍不設 `html` 的 smooth 捲動。reduced-motion 時全部停在靜態樣子。
- footer freeform code v8.5（3,673 字元）：和 v8.3 只差分頁切換的 class，按鈕改切官網的 `is-active`，pane 仍切 `is-ltc-on`。
- 寫入前讀回是 v8.4 head、v8.3 footer，寫入後讀回與原文一致；原文就是預覽頁尾的 B、C 附錄。以下是 v8.4 以前的說明：

- head freeform code v8.4（6,866 字元）：在 v8.3 上加三段：矮螢幕手機（`max-width:767px` 且 `max-height:600px`）收起標籤、主標 2.5rem、縮小首屏主視覺；`ltc6Lift` keyframes；手機畫面（`ltc6-hero_device`）上浮進場、血壓卡（`ltc6-hero_card`）彈出後緩慢浮動。其他不變。footer code 仍是 v8.3。
- head freeform code v8.3（6,273 字元）：在 v8.2 上拿掉 conic 市佔環（`@property --ltc6-p`、`.ltc6_ring` 的 `--ltc6-a` 規則與兩個色 combo、`.ltc6_ring::before`）與見證跑馬燈（`ltc6Marq` 與三行樣式）；加上 SVG 環的樣式（`.ltc6_ring-svg`、`-ticks`、`-track`、`-bar`、`-head`，初始為空環），以及見證左欄在桌機黏住（`.section_testimonial_cards .testimonial_cards_content-left`，`min-width:768px`，只是加在本頁，沒有改共用 class）。其他不變。
- footer freeform code v8.3（3,673 字元）：拿掉跑馬燈複製（`[data-dup]`）與數字跳動（`[data-count]`，數字卡改由官網 Stats 元件與站上 Flowbase countup 處理）；市佔環改成 `ring()` 畫 SVG：進場與切換分頁時重播，1.6 秒 ease-out，端點與數字同一個畫格更新，reduced-motion 時直接顯示終值。進場、分頁、表單帶入、手機 sticky 不變。
- 兩段寫入前讀回與 v8.2 head、v7 footer 一致，寫入後讀回與原始碼一致；原始碼與預覽頁尾的 B、C 附錄逐行相同。以下是 v8.2 以前的說明：

- head freeform code v8.2（約 6.6 KB）：在 v8.1 上改三處。SVG 尺寸規則改給 Jubo AI 標誌的幾何圖形與字標（`.ltc6-product_ai-icon svg`、`.ltc6-product_ai-mark svg`）；主卡游標的上下浮動換成移動點擊循環（`ltc6CurMove`、`ltc6CurPress`、`ltc6CurRipple`，9 秒一輪、三人錯開 3 秒，位置用 cqw，漣漪是游標的 `::before`）；加一行手機游標位置。原始碼與預覽 head 的 `<style>` 逐行相同。以下是 v8.1 的說明：
- head freeform code（約 4.7 KB）：v8.1 拿掉 `html` 的 smooth 捲動（只留一行註解說明不要加回來），加上 `.home-gradient-bg{display:none}`（只在本頁隱藏共用漸層背景），拿掉 IoT 跑馬燈與首屏服務列的 CSS，手機滑動對齊加上 IoT 設備卡。其餘如下：
  - 一行 script：沒有 reduced-motion 時在 `<html>` 加 `is-motion`。
  - `<style>`：環圈 conic-gradient（`--ltc6-p`，機構分頁市佔環）、`[data-reveal]` 進場、見證跑馬燈（v8.1 拿掉產品區的 IoT 跑馬燈）、分頁淡入、`ltc6Flow` 流動（首屏膠囊圓點、顧問區圓點、v8 的 Jubo AI 提問框；v8 拿掉產品圓點）、v8 首屏雙環進場放大（`ltc6Pop`）與產品卡游標浮動（`ltc6Float`）、N.Copilot SVG 尺寸、手機 bento 與強項卡的滑動對齊。只有在 `is-motion` 時才隱藏進場元素；reduced-motion 時停掉全部動畫。
- footer freeform code（約 4.2 KB `<script>`，v8 沒有改，原始碼同 v7／v8 預覽）：
  - 跑馬燈複製一份內容（`[data-dup]`）；v8.1 起只剩見證跑馬燈使用。
  - 數字跳動（`[data-count]`）與市佔環填色（`[data-ring]`）。
  - `[data-reveal]` 進場時加 `is-in`。
  - 機構類型分頁（`data-ltc-tabs`／`-tab`／`-pane`），支援點選、Enter、空白鍵、左右方向鍵。
  - 分頁 CTA 外層 `data-ltc-org` 帶入表單 `#org-type`。
  - 手機 sticky：首屏、表單可見、輸入框聚焦或 Cookie 橫幅顯示時隱藏。
- 不使用 IX3，不使用 HtmlEmbed。Jubo AI 標誌（N.Copilot 幾何圖形加 Jubo 字標）與首屏機構圖示是 WHTML 插入的 inline SVG（v8.2；之前的完整 N.Copilot 標誌也是）。

## Asset（現行頁，v8.7）

- 01 產品畫面（v8）：照護管理系統 System-UI-02 `6a38bdbc83e3f7b26e1acb3d`（v7 已用，移到新主卡）、Hi 居服 App `6a3cdfb1e0fdd27ee9a6a37d`、家屬 LINE 血壓趨勢 `6af52b0a82e1b1efb1d5c0e2`。都是素材庫既有的 asset，v8 沒有上傳新檔。替代文字依畫面內容改寫，不用 asset 預設文字。
- 首屏手機卡片牆（v8.7）：UI Card 異常事件即時推播 `6a1f897046e8747387c79a7f`、System-UI-02 `6a38bdbc83e3f7b26e1acb3d`、UI-03 `6a38bbb71e1c5a2daff30c72`、UI Card 住民動態即時掌握 `6a1f896fd6495d11f5149c20`、UI Card 生理數值隨時查看 `6af52b0f27313a861de80587`、ProductPage-UI-01 `6a3cde5f5734620cf3d9687f`、UI Card 交班重點自動整理 `6a1f896f886fc3dfa01268bf`、UI Card 外診紀錄不漏接 `6af52b0a28a9c0c1625ac40a`，每張放兩次（第二份 lazy）。都是官網既有 asset，沒有上傳新檔。
- IoT 卡 8 張合作廠商 logo（v8.5）：官網 IoT 合作夥伴頁既有的 logo asset，沒有上傳新檔。
- （已拿掉）首屏手機版產品畫面（v8.4）：Hi 居服 App `6a3cdfb1e0fdd27ee9a6a37d`、家屬 LINE 血壓趨勢 `6af52b0a82e1b1efb1d5c0e2`，和 01 用的是同兩張，CSS 裁切出手機畫面與小卡，沒有上傳新檔。
- 02 機構分頁照片 `6a4364ef0bcbad6086e9e7df`、`6a4364f151250af4c2fe0f0a`、`6a4364f152c6cbd76b2a67df`，tab 與 pane 各用一次。
- 03 辦公室照：v8.3 起是新辦公室照 `6a42225819368178f7ee4d13`（藍色主牆，Jubo 標誌與 Connect Care 字樣）；之前是「正式成立」`6a4214570f8b718ed79b20b7`（/company），asset 沒有刪除。
- 04 顧問照 IMG_5168 `6a83b037dfda9c9b17fc7100`（/internship）。
- 05 服務卡：系統教學 Resource-UI-02 `6a38dac01cc38736b110cefd`、真人專屬顧問 v8.3 起是 /internship 輪播圖的戴耳機麥克風顧問 `6a41d65aaec03e8e4d9ec33b`（Terris 指定；檔名「ChatGPT Image…」，是否為真人照片待確認），之前是 `6a38e32bf092e143fbf0ebae`（/contact，AI 示意圖）、生理量測 vitaltrolley-ksp-03 `6a38fd5ece24c9008af76974`、每月線上講座 EP23 封面 `6b0e60cc6d6938be626a9b09`、實體客戶見面會 DSC_1222 `6a2e51cdb835d8b66975cee0`、雲端訂閱制 System-UI-01 `6a38bdbcda8cdfb73e5136ad`。
- 05 教育平台：照護人員照 `6a4341957865a7f0ca027d52`。logo 位置目前是佔位，沒有 asset。
- 06 預約 `6a4364f151250af4c2fe0f11`；ISO 27001 `6ab0cdb6ca5f528a582cf986`、ISO 27701 `6ab0cdb6fce834217f61d177`、ISO 29191 `6af471398e5b13707f905cc1`。
- EP23 封面：Data API 建立 asset 時以檔案 MD5 對到素材庫既有的同一檔案（2026-12-01 建立），沒有上傳新檔。v7 沒有上傳新 asset。
- v6 用過、v7 不再使用：03 的 DSC_1512 `6a2e51ce3c296e09310167da`、04 的 DSC_1544 `6a2e51ceea05edc6fce71645`，兩張都是客戶見面會照片。v7 本機預覽一度改用 /company 的工程師開會照與 /contact 的 AI 顧問示意圖，v7.1 依 Terris 回饋換成上列照片，這兩張沒有進 Webflow。asset 本身沒有刪除。

## 舊頁（v4，已刪除）

- 2026-12-14 已不在頁面列表（應是 Terris 手動刪除），以下是刪除前的紀錄。三個 IX3 2026-12-15 已刪除（Terris「舊的可以刪除」）。

- 頁尾 freeform code 約 6.9 KB，一個 HtmlEmbed（`.ltc-pick_tab.w--current` 樣式），元素未動。
- IX3 `i-c0aa029d` Hero 進場、`i-c30771ab` 柔和浮現、`i-f20c49ed` Flow 流動背景，都只套用在舊頁。刪頁後若還在，一併刪除。
