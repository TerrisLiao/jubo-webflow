# 現況

- 文件更新日期：2026-12-15
- 採用版本：v8.9（v8.8 加上必填 Email、拿掉直接聯絡區塊、Google Ads 名單追蹤、上線用的頁面名稱／slug／meta），已套用到 v6 建立的同一個 Draft 頁，2026-12-15 發布到 staging（僅 webflow.io），頁面已恢復 Draft。依據 [preview/v8-preview.html](preview/v8-preview.html)（v8 版本在 commit `26f39f7`，v8.1 在 `896903e`，v8.2 在 `2a195df`，v8.3 在 `ad28cf7`，v8.4 在 `e52cdb3`，v8.5 最後一版在 `5144e4b`，v8.6 在 `1d80b27`（被取代，沒有套用），v8.7 在 `94e2bc2`，v8.8 表單在 `df83384`、`6674ac1`，拿掉所在縣市與套用紀錄在 `e78eb20`，v8.9 在 `f553dad`、`e967f6e`，v8.10 在其後的 commit）；v7 預覽是 v7.1 的依據。Section Flow 與定義見 [README](README.md)。
- staging 是 v8.9（2026-12-15 08:52:32 UTC，Terris 授權：「go staging and give me links」；同輪先在 08:48:59、08:49:56 UTC 各發布一次，修分享圖格式與追蹤碼）。網址 `https://jubo-health.webflow.io/ltc-system`。前一次是 v8.8（2026-12-15 02:20:09 UTC，Terris 授權：「不需要填縣市 現在這一版差不多了 放不到staging 然後給我連接我檢查」，「放不到」視為「放到」的筆誤；同輪先在 02:18:11 UTC 發布一次，補上欄位標籤的 `for` 後重發）。頁面是 Draft。production 沒有發布（兩個正式網域的 lastPublished 仍是 2026-12-10 09:38:59 UTC）。前一次 staging 是 v8.7（2026-12-14 09:14:37 UTC，「okay go staging」）。
- v8.10（2026-12-15）：05 卓越教育平台的 logo 佔位換成正式 logo（卓越教育中心官網的 logo，去背上傳成 asset），名稱定為「卓越教育中心」；加上 Terris 用 ChatGPT 在 Designer 改寫的全頁文案（93 段文字、meta／OG description）。2026-12-15 09:12:12 UTC 發布到 staging（僅 webflow.io），頁面已恢復 Draft。預覽已同步成 Webflow 文案。見下方「v8.10：教育平台 logo 與文案改寫」。
- v8.9（2026-12-15）：電子郵件改必填；拿掉「想直接聊聊？」（電話與 /contact 連結），名單都走表單；footer 加 UTM 隱藏欄位與 `generate_lead` 事件；頁面名稱、slug `ltc-system`、SEO 與 OG 更新；舊頁的三個 IX3 刪除。見下方「v8.9：上線準備」。
- v8.8（2026-12-15）：重做 06 預約表單，欄位依官網表單補齊並分兩組（Terris 說「03 可以先不用製作」，第三組不做；「不需要填縣市」，所在縣市拿掉），放上資安頁的 7 個認證標章，手機版重排。見下方「v8.8：預約表單」。

## Webflow 頁面

| 頁面 | Page ID | 標題／slug | 狀態 |
|---|---|---|---|
| 現行頁（v8.9） | `6b1a402d93e96b9d3e8d9012` | 「長照管理系統｜Google Ads 落地頁」／`ltc-system`；SEO title「長照管理系統｜住宿、日照、居服系統展示｜Jubo 智齡科技」（v8.8 以前是「Google Ad 廣告 Landing Page」／`weconnectcare`） | draft:true；Designer 與 staging 都是 v8.10（教育平台 logo、Terris 用 ChatGPT 改寫的文案；staging 網址 `/ltc-system`）；production 未發布 |
| v4（已刪除） | `6b175d6e6a9881cbf650f486` | 「【待刪除】Google Ad 廣告 Landing Page（v4 舊版）」／`weconnectcare-v4-old` | 2026-12-14 已不在頁面列表（list_pages 共 69 頁，get_page_metadata 回 404），應是 Terris 手動刪除；未曾發布 |

- slug 異動：本 session 開始前，舊頁已被改名為「Google Ad 廣告 Landing Page」，slug 改為 `weconnectcare`。文件原本寫的 `ltc-system-demo` 已過時。v6 建好後，舊頁改成上表名稱，原標題與 slug 移給新頁。
- 舊頁刪除：2026-12-14 確認舊頁已不在。舊頁專用的三個 IX3（`i-c0aa029d` Hero 進場、`i-c30771ab` 柔和浮現、`i-f20c49ed` Flow 流動背景）讀回都還在，範圍設定包含舊頁與現行頁。它們的目標是舊頁元素、`[data-ix-rise]`、`ltc-hero_blob-a～d`、`ltc-flow_a～d`、`ltc-demo_ribbon`；現行頁沒有任何元素符合（查過屬性與 class，唯一含 `ltc-` 的是 `is-ltc-on` combo）。2026-12-14 嘗試刪除被工作環境的權限檢查擋下；2026-12-15 Terris 說「舊的可以刪除」後已刪除，三個都回 deleted:true。

## v8.10：教育平台 logo 與文案改寫（2026-12-15，已套用並上 staging）

Terris 2026-12-15：「你好像還沒找到卓越平台的logo」；名稱確認：「用卓越教育中心 go staging and give me links」。

- 來源：官網 `/resources/education` 的「前往卓越教育中心」連到 `https://www.potec.tw`。該站 header 是 `/imgs/logo.jpg`（500×499，藍色漸層圓形加白色「p」）加文字「卓越教育中心」。沒有 SVG、透明 PNG 或 touch icon（都是 404），favicon 只有 16px。
- 網路：沙箱原本擋 `www.potec.tw`，本輪在 personal 環境 `jubo_webflow` 的允許清單加上這個 host（經 Terris 環境核准畫面）。
- 處理：把圓形外的白底去掉、圓形內保留，縮成 192×192 透明 PNG（顯示 48px，2 倍以上解析度），上傳為 asset `6b21029fa2a4688de9ae60ea`（`potec-education-center-mark.png`），CDN 讀回 200、MD5 一致。原圖與處理檔留在 scratchpad，不進 repo。
- Designer：`ltc6-service_edu-logo`（`04592967-bb9a-5325-d963-9c62399d83dd`）拿掉佔位子元素與 `role`／`aria-label`，放入 Image（`69722a34-9d3a-7b48-e085-eb37aff31028`，綁 asset、alt 設為裝飾）與文字「卓越教育中心」（`2f19e064-7e4f-a880-43e3-16251548950a`）。字樣照對方官網 header 寫法，圖示設為裝飾，讀屏只念一次名稱。
- class：新建 `ltc6-service_edu-logo-mark`（3rem 見方、不縮）、`ltc6-service_edu-logo-name`（1.125rem、500、顏色用 Variable 黑）；`ltc6-service_edu-logo` 加 column-gap .75rem。`ltc6-service_edu-logo-ph` 確認本頁沒有元素使用後刪除（v8.3 只為本頁建立，head／footer、Slater、IX3 都沒有引用）。
- 驗證：MCP 讀回元素樹、asset 綁定、alt、樣式一致；本機預覽 1440 與 iPhone 13 截圖，圖載入 192px、顯示 48px、無橫向溢出。Designer 快照失敗，四個斷點沒有在 Designer 目視。
- 名稱：www.potec.tw 的 title 與 header 都是「卓越教育中心」，全站沒有「教育平台」；官網 /resources/education 兩者混用。Terris 確認用「卓越教育中心」。官網教育資源頁是全站共用頁，沒有改。

### 文案改寫（Terris 用 ChatGPT，直接在 Designer 改）

- 時間：v8.9 staging（08:52:32 UTC）之後、這次發布之前。發布後比對兩次 staging 才發現；Terris 確認：「這是我叫Cｈａｔｇｐｔ modify」。
- 範圍：只有文字，元素結構與 class 沒變。93 段文字，涵蓋首屏、01 產品、成效、02 機構類型（「市佔」改「使用」、「使用智齡」改「使用 Jubo」）、03 認識智齡（拿掉「史丹佛博士、前台大副教務長」）、04 顧問、05 服務（教育平台標題改「支持團隊進修／持續累積照護專業」）、06 預約（標題、說明、時段標籤、成功／失敗訊息、標章標題、展示內容清單）。語氣改成「您」，較少口語與絕對說法。
- 頁面設定：meta description 改成「Jubo 智齡科技依住宿型機構、日照中心與居服單位的需求，提供專屬照護系統，整合照護紀錄與營運流程，減少重複作業。預約系統展示，由顧問協助了解適用功能與導入方式。」；OG description 改成「為住宿型機構、日照中心與居服單位提供專屬照護系統，整合日常紀錄與營運作業，讓照護更輕省。預約系統展示，了解適合機構的功能與導入方式。」；SEO title、OG title、OG image 沒變。
- 預覽同步：依兩次 staging 的差異把 93 段文字寫回 `preview/v8-preview.html`，頁面本體文字與 staging 完全一致（只差全站 Cookie 橫幅）。審稿附註沒有逐條改寫，附註裡引用的舊句以 Webflow 為準。

### staging（v8.10）

- 發布：Terris 授權「用卓越教育中心 go staging and give me links」。09:12:12 UTC 發布，僅 `jubo-health.webflow.io`；curl 讀到新內容後 09:12:21 UTC 恢復 Draft。兩個正式網域的 lastPublished 仍是 2026-12-10 09:38:59 UTC；`https://www.jubo-health.com/ltc-system` 仍是 404。
- curl：logo 區塊是 asset 圖（alt 空）加「卓越教育中心」；沒有「教育平台」「待提供」與佔位 class；電子郵件等 6 個 required；footer 與 v8.9 完全一致。
- Playwright：1440、820、iPhone 13、SE 的 logo 都是 48px、文字黑色、間距 12px、無溢出；表單測試同 v8.9（utm 隱藏欄位、6 個必填、`demo_form_start`／`generate_lead`（home_care、100_199）、無個資、utm 沿用、分頁帶入）全部通過。沒有送出測試資料，GTM 與 Turnstile 被沙箱擋住沒有測。

## v8.9：上線準備（2026-12-15，已套用並上 staging）

Terris 2026-12-15：「email一定要有，然後都請他蠻填單 我想要刻意追蹤這個google ad 成效 舊的可以刪除 然後幫我更新這個頁面的slug meta 等等資訊 還有名稱可以準備上線了」。「都請他蠻填單」解讀為「都請他們填單」：所有名單都走表單，才能追到 Google Ads 成效。「準備上線」不是發布授權；staging 與 production 都要另外明確授權。

### 表單

- 電子郵件改必填：input 設定 required；標籤的「選填」改成必填星號（同一個 span 改 class `ltc6-book_req`，文字 `*`）。
- 拿掉右欄「想直接聊聊？」（代表號 (02) 5568-6435 與 `/contact`「各區客戶經理 →」），訪客只能透過表單留資料。
- 這個區塊的 7 個 class（`ltc6-book_direct`、`-text`、`-title`、`-sub`、`-links`、`-tel`、`-link`）一併刪除：都是 v8.8 只為本頁建立；head／footer 程式碼沒有引用；刪元素後查過沒有其他元素使用；Slater 與 IX3 沒有引用。
- 必填：機構類型、機構名稱、聯絡人、聯絡電話、電子郵件、個資同意。選填：床數／人數、職稱、方便聯絡時段。
- 頁面上仍會離開本頁的連結：IoT 卡「查看 IoT 設備列表」（`/resources/iot-partners`，同分頁）、同意文字的隱私權政策（新分頁）、頁尾隱私權政策。

### Google Ads 追蹤（只在本頁 footer）

- 表單加 5 個隱藏欄位：utm_source、utm_medium、utm_campaign、utm_term、utm_content（name 與 data-name 相同）。值先讀網址；網址沒有就讀同一分頁 sessionStorage `ltc_utm` 存的值；都沒有就空白；每個值最多 120 字。Webflow 表單紀錄與通知信會多這 5 欄，看得到名單從哪個廣告活動來。
- dataLayer 事件：

| 事件 | 時機 | 參數 |
|---|---|---|
| `demo_form_start` | 第一次在表單輸入 | `form_type: demo_request`、`form_id: ltc_demo_form`、`page_type: landing_page` |
| `generate_lead` | Webflow 顯示成功訊息（`.w-form-done`，用 MutationObserver 偵測，一次載入只送一次） | 同上，加 `solution_interest`（residential_care／day_care／home_care／other／not_specified）、`org_size`（under_50／50_99／100_199／200_plus／multi_site／not_specified） |

- 依全站 analytics 規則只送代碼，不送姓名、電話、Email、機構名稱或自由文字。沒有收 gclid（Google Ads 自動標記仍會在網址帶 gclid，GA4 與 Google Ads 標記自己會讀）。
- 全站 head 的 analytics 介面只追蹤合作表單（`partner_inquiry_submit`），本頁表單原本送出成功不會推任何事件。本頁程式直接 `dataLayer.push`，沒有改全站 head。全站的 `pageType()` 會把新 slug 歸成 `other`，所以事件自己帶 `page_type: landing_page`。
- 還要在 GTM（`GTM-WMQG6WS`）設定才會計到轉換（GTM 不在本 repo，要由管理 GTM 的人做）：
  - 觸發條件：自訂事件 `generate_lead`。
  - 代碼：GA4 事件 `generate_lead`（可帶 solution_interest、org_size 資料層變數），在 GA4 標成關鍵事件後匯入 Google Ads；或直接建 Google Ads 轉換追蹤代碼（轉換 ID 與標籤由 Google Ads 提供）。
  - 全站是 Consent Mode v2、預設拒絕（Finsweet 選擇加入）。訪客沒有同意時，轉換只能由 Google 模型推估。
  - Google Ads 帳戶或活動層級的「最終到達網址尾碼」設定 UTM，例如 `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={creative}`，隱藏欄位才有值。
- 本機預覽測試（Playwright，外部網路全擋）：網址帶 `utm_source=google&utm_medium=cpc&utm_campaign=ltc_brand`，5 個隱藏欄位值正確，sessionStorage 存入；不帶參數重開會沿用。電子郵件 required，空白時 invalid。填完、送出前只有 `demo_form_start`；模擬 Webflow 顯示 `.w-form-done` 後推一次 `generate_lead`（day_care、100_199），再切一次不重送；dataLayer 裡沒有測試用的姓名、電話、Email、機構名稱。1440、820、iPhone 13、SE 沒有橫向溢出。
- staging 驗證見「Staging」一節 v8.9；Webflow 實際送出與 GTM 沒有測（沙箱擋 GTM 與 Turnstile）。

### 頁面設定

| 項目 | 原本 | 現在 |
|---|---|---|
| Webflow 頁面名稱 | Google Ad 廣告 Landing Page | 長照管理系統｜Google Ads 落地頁 |
| slug | `weconnectcare` | `ltc-system` |
| SEO title | 草稿，請勿發布｜智齡科技 長照管理系統展示 | 長照管理系統｜住宿、日照、居服系統展示｜Jubo 智齡科技 |
| meta description | 智齡科技 Jubo 長照管理系統：住宿、日照、居服三套系統，整合 AI 與 IoT，從紀錄、交班、核銷到評鑑一次串起。預約系統展示。 | （v8.10 Terris 用 ChatGPT 改寫，見「v8.10：教育平台 logo 與文案改寫」）v8.9：Jubo 長照管理系統整合住宿、日照、居服三種機構，AI 交班與 IoT 量測自動上傳，從紀錄、交班、核銷到評鑑一次串起。留下資料，顧問依機構類型安排系統展示。 |
| OG title | 空 | Jubo 長照管理系統｜預約住宿、日照、居服系統展示 |
| OG description | 空 | （v8.10 改寫，同上）v8.9：整合住宿、日照、居服的長照管理系統：AI 交班、IoT 量測自動上傳，紀錄到評鑑一次串起。留下資料，顧問依機構類型安排展示。 |
| OG image | 空 | 全站預設分享圖 png 網址（asset `6a82c57be33c51d36b51d332`，其他頁也用這張）。用 imageUrl 設定，不用 imageAssetId：後者發布後輸出 `.avif` |

- SEO title 依站上「X｜Y｜Jubo 智齡科技」格式。
- slug 避開 demo、app、login、smc：全站 `pageType()` 會把路徑含這些字的頁歸成 `login_demo`，連到 `/demo`、`/login` 的連結還會被算成 `login_click`。`ltc-system` 沒有和現有頁面重複。canonical 依 slug 自動產生（`https://www.jubo-health.com/ltc-system`）。
- 頁面仍是 draft:true。staging 已換成 `/ltc-system`，`/weconnectcare` 回 404（production 從未發布，沒有外部連結要轉址）。
- 表單名稱維持「通用落地頁｜預約系統展示」。

### IX3

- 舊頁專用的三個 IX3 已刪除（`i-c0aa029d` LTC Ad · Hero 進場、`i-c30771ab` LTC Ad · 柔和浮現、`i-f20c49ed` LTC Ad · Flow 流動背景，三個都回 deleted:true）。
- 另有 11 個「Community Hero · …」IX3 的範圍也列了本頁；目標是社群頁元素，本頁沒有對應元素。它們是社群頁在用的，沒有動。

### Webflow 讀回

- 電子郵件 input `isRequired: true`；標籤星號 class `ltc6-book_req`、文字 `*`；頁面上找不到「5568」與「各區客戶經理」；7 個 `ltc6-book_direct*` class 查不到。
- footer 寫入後讀回與原文一致（5,774 字元；staging 讀回後修正下拉選擇器，變 5,799 字元）；head 沒有改（仍是 v8.8，16,702 字元）。
- 頁面設定讀回如上表，draft:true，`publishedPath` 是 `/ltc-system`。

## v8.8：預約表單（2026-12-15，已套用並上 staging）

Terris 看 v8.7 staging 的表單後回饋（之後又補充「03 可以先不用製作」「各項資安認證都可以放上去」）：「最後的表單我覺得內容不夠豐富 幫我檢查一下contact 我們都是留什麼資訊 然後再重新調整 同時手機版的頁面這個表格設計不良 不太好看 請你重新過查」。先改本機預覽；Terris 再回「不需要填縣市 現在這一版差不多了 放不到staging 然後給我連接我檢查」，拿掉所在縣市後套用到 Draft 頁並發布 staging。

### 官網現在收的資訊（2026-12-15 讀取）

- `/contact`：先選機構類型。居服單位導向 Microsoft Forms（「立即預約居服展示」；沙箱連不到 forms.cloud.microsoft，欄位未讀到）。住宿・日照依所在區域列出 5 位客戶經理（北北基桃、台北宜花東離島、竹苗中、彰投雲嘉、南高屏），附 Email、手機、LINE。頁面下方的「聯絡表單」是合作表單（`data-ga-form-type="partnership"`）：姓氏、名字、公司名稱、職稱、電子郵件、電話號碼、合作內容，全部必填。
- 服務據點：台北研發總部 (02) 5568-6435、info@jubo.health；台南辦公室；北美與國際業務信箱。
- Webflow 表單清單（`list_forms`，170 筆，多數是每頁的 Cookie 偏好表單）：
  - 本頁「通用落地頁｜預約系統展示」：機構類型、機構名稱、聯絡人、聯絡電話、個資同意。
  - 「三三分享會簡報索取」：機構名稱、姓名、職稱、Email、電話、建議或提問；多選欄位命名成「得知管道：…」。
  - Jubo Japan 表單：公司名稱、姓名、電子郵件、電話（選填）、詢問內容。
- 首頁、三個 solutions 頁、產品頁、Jubo AI、生態圈、教育、教學報名、公司頁都沒有預約表單（只有 Cookie 表單）。

### 新表單欄位

| 組 | 欄位（name） | 型態 | 必填 | 理由 |
|---|---|---|---|---|
| 01 機構資訊 | 機構類型 | 4 個選項膠囊（radio），值沿用原本的住宿型機構／日間照顧中心／居家服務單位／其他，畫面顯示住宿型機構／日照中心／居服單位／其他 | 是 | 原有欄位；/contact 依機構類型分流 |
| | 機構名稱 | 文字 | 是 | 原有欄位 |
| | 機構規模（標示「床數／人數」） | 下拉：49 以下、50–99、100–199、200 以上、多據點／集團 | 否 | 業務評估規模 |
| 02 聯絡方式 | 聯絡人 | 文字 | 是 | 原有欄位 |
| | 職稱 | 文字 | 否 | 合作表單、三三分享會表單都有 |
| | 聯絡電話 | tel | 是 | 原有欄位；顧問先打電話 |
| | 電子郵件 | email | 否（v8.9 改必填） | 合作表單有；v8.8 先不設必填，v8.9 依 Terris「email 一定要有」改必填 |
| | 方便聯絡時段 | 3 個選項膠囊：平日上午、平日下午、都可以 | 否 | 顧問回電用 |
| — | 個資同意 | 勾選 | 是 | 原有欄位；文字加上 `/privacy` 連結（新分頁） |

- 所在縣市（下拉 22 縣市、必填，理由是 /contact 依區域分給客戶經理）曾放在預覽，依 Terris「不需要填縣市」拿掉。

### 版面

- 「03 想先了解什麼」（8 個「想了解：…」勾選與「其他需求」文字框）曾做在預覽裡，Terris 說先不做，已整組拿掉，相關樣式也刪除。
- 認證標章：改放 `/security` 認證區的 7 個標章（ISO 27001、27701、29191、13485、HIPAA、PDPA、PIPEDA，都是站上既有素材，與資安頁同一份檔案），標題「國際資安與隱私認證」，說明「資訊安全、個資管理與隱私法規，通過國際驗證與遵循」。資安頁另有 Bluetooth 標章，它是藍牙連線認證，不是資安認證，沒有放。
- 桌機：左欄是標籤、標題、說明（「告訴我們機構的狀況…」）、三步驟（留下資料／顧問來電／系統展示，數字圓點加連接線）、照片、「展示時會帶你看」三點與「想直接聊聊？」（代表號與各區客戶經理連結）；右欄是白色表單卡，標題「預約資料」與「* 為必填，約 1 分鐘完成」，兩組欄位、同意、送出鈕、「送出後，顧問會先打電話確認你的需求與展示時間。」與認證標章。
- 平板：單欄，介紹 → 表單（含標章）→ 照片與說明兩欄並排。
- 手機：單欄，介紹與步驟（步驟放進半透明卡）→ 表單（含標章，iPhone 13 一列放得下 7 個，SE 分兩列）→ 照片 → 說明與聯絡。機構類型 2×2，時段 3 格；機構名稱／床數、聯絡人／職稱、電話／Email 成對兩欄，≤479 時只有聯絡人／職稱維持兩欄，其餘單欄。輸入框字級 16px（iOS 不會放大）。v8.7 的照片疊卡片做法拿掉。
- 選項膠囊選取後變青綠框與淡底，機構類型有圓點；鍵盤可用方向鍵切換，有焦點框。下拉改自訂箭頭，未選時字色變淡。
- 成功／失敗訊息加 `role="status"`／`role="alert"`（全站無障礙稽核列的問題，本頁先做）。

### 程式碼

- class：沿用 `ltc6-book_*` 的 grid、card、h2、steps、step、step-no、form、field、label、input、consent、check、submit、done、fail、trust、badge、photo；新增 intro、lead、step-line、step-title、step-sub、card-head、card-title、card-note、req、opt、group、group-title、group-no、chips（is-type、is-time）、chip（is-plain）、chip-input、chip-text、end、note、consent-link、badges、trust-title、trust-text、aside、info、info-title、list、item、item-icon、direct、direct-text、direct-title、direct-sub、direct-links、direct-tel、direct-link；input 加 is-select，field 加 is-tiny-full。
- 正式站 shared CSS 裡仍存著 v8 這些 class 的舊值（例如 card 的 `margin-left:-7rem`、玻璃背景，step 的膠囊底色，手機 field 全寬）。新 CSS 明寫了要蓋掉的屬性（margin、background-image、backdrop-filter、padding、border、grid-column 等）；套用 Webflow 時也要逐一確認舊值被覆寫。
- head 加約 1.9 KB（選項膠囊選取狀態與圓點、下拉箭頭、placeholder 顏色、取消 `.w-checkbox` 的 ::before／::after），版本註解改 v8.8。
- footer：分頁按鈕帶入改成勾選機構類型的 radio（原本是設定下拉），版本註解改 v8.8。

### 驗證（本機預覽，Playwright，拿掉縣市後重測）

- 1440、820、iPhone 13、iPhone SE：沒有橫向溢出，選項文字沒有被截。
- iPhone 13 互動：點「預約日照系統展示」後機構類型勾在日間照顧中心；點選項膠囊可切換；空白送出時擋在機構名稱、聯絡人、聯絡電話、個資同意與機構類型；方向鍵可在機構類型間移動並有焦點框；表單可見時手機 sticky 隱藏。
- 沒有測 Webflow 實際送出（預覽 `onsubmit="return false"`）。

### Webflow 套用（2026-12-15）

- Designer（同一個 Draft 頁 `6b1a402d93e96b9d3e8d9012`）：
  - 用 WHTML 重建 06 的介紹、表單卡與右欄；表單沿用原本的 FormForm（id `ltc-demo-form`，表單名稱「通用落地頁｜預約系統展示」）。成功／失敗訊息保留 `.w-form-done`／`.w-form-fail`（站上 GA4 讀這兩個 class），加 `role="status"`（含 tabindex -1）／`role="alert"`。
  - class 與 combo 依預覽 A 段設定各斷點。舊 class 留在 shared CSS 的舊值已移除並讀回確認：card 的 margin-left、background-image、backdrop-filter 與平板／手機 margin；step 的膠囊 padding、圓角、底色、間距；steps 的換行；form 的 grid；field、consent、submit 的 grid-column；trust 的上框線與換行。
  - 新 combo：`ltc6-book_chips.is-type`、`ltc6-book_chips.is-time`、`ltc6-book_chip.is-plain`、`ltc6-book_field.is-tiny-full`、`ltc6-book_input.is-select`。`is-plain` 的 justify-content:center 與 `is-tiny-full` 在 main 的 min-width:0 沒有實際作用，是 combo 至少要有一個屬性才建得起來。
  - 7 個標章都綁既有 asset，替代文字照預覽；照片的 `data-reveal` 拿掉（外層 aside 已有）。
  - head（16,702 字元）、footer（3,627 字元）寫入；staging 讀到的內容與原文一字不差。原文就是預覽頁尾 B、C 附錄（head 不含「以下只用在本機預覽」那段）。
- WHTML 轉換表單元素時試出來的行為：
  - Radio 要寫成 `<label class="w-radio X"><input type="radio" class="w-radio-input Y"><span class="w-form-label Z">`，才會轉成 FormRadioWrapper／FormRadioInput／FormInlineLabel；少了 `w-radio` 會變成一般 label 加 span。name、value、required 都會保留；`w-*` 不會被建成自訂 class（查過沒有 `w-radio`、`w-checkbox`、`w-form-label` 樣式）。
  - Checkbox 會多包一層 FormBlockLabel，並自動產生一個顯示 name（「個資同意」）的 FormInlineLabel。這個自動標籤刪不掉（remove_element 兩次回 internal error），所以把同意文字移進 FormCheckboxWrapper、拿掉外層 label，自動標籤設成隱藏，Navigator 名稱「隱藏：Webflow 自動標籤（不可刪）」；staging 不會輸出它。
  - Select 的 name 會變成「Field」，用 set_settings 改成「機構規模」。發布後 `id`、`name` 是 `field`，`data-name` 是「機構規模」（Webflow 送出用 data-name），label 的 `for` 自動是 `field`。6 個選項與「請選擇」都有保留。
  - 文字欄位：name、type、required、autocomplete、placeholder、maxlength 都保留；但 label 的 `for` 沒有保留，第一次發布輸出 `for=""`。設定裡沒有 for 可改，改用自訂屬性 `for` 補上 5 個 label，重發後輸出正確（只有一個 for）。
  - 連結會多一個原始 `href` 自訂屬性，用 `attributes []` 清掉；`target="_blank"` 不會保留，隱私權政策連結改用 set_settings 的 link 設定開新分頁。
  - 先試轉換時建出一個空 class `ltc6-book_req`，後來直接拿來當必填星號的樣式。

### 驗證（staging，2026-12-15）

- curl：200，`data-wf-domain` 是 `jubo-health.webflow.io`；沒有「所在縣市」「Example Text」；placeholder 是「例：○○護理之家」「你的稱呼」「例：主任」「手機或市話」「name@example.com」；select 6 個選項；機構類型 4 個、時段 3 個 radio 的 name 與 value 正確，機構類型第一個 required；6 個欄位 label 的 for 都對到 input；隱私權政策連 `/privacy` 開新分頁；done／fail 的 role 正確；7 個標章 img 與替代文字；自動標籤沒有輸出；head／footer 與原文一致。`https://www.jubo-health.com/weconnectcare` 回 404。
- Playwright（1440、820、iPhone 13、iPhone SE，2x 截圖）：沒有橫向溢出，選項文字沒被截；點選項膠囊後變青綠框與淡底，機構類型的圓點填色，時段沒有圓點；點「聯絡電話」標籤會聚焦輸入框；下拉是自訂箭頭，未選時字色變淡；placeholder 顏色正確；必填檢查擋在機構名稱、聯絡人、聯絡電話、個資同意（機構類型已點選）；輸入框字級 16px 以上；最小點擊高度 44px；7 個標章都載入；表單可見時手機 sticky 隱藏。iPhone 13 在居服分頁點預約按鈕後，機構類型勾在「居家服務單位」。SE 寬度的標章分兩列。
- 沒有送出測試資料。沙箱擋 Turnstile 與 Google Tag Manager 主機，實際送出與 GA4 事件沒有測。

## v8.5–v8.7 異動（2026-12-14）

Terris 看 v8.4 staging 後陸續回饋，先在本機預覽改了 v8.5、v8.6、v8.7，最後授權「okay go staging」，把 v8.5 與 v8.7 一起套用到同一個 Draft 頁並發布 staging。v8.6 被 v8.7 取代，沒有套用。

### 預覽過程

- v8.5（commit `2961c18`、`94175e8`、`0dcf987`、`1e7d715`、`920ad71`、`5144e4b`）：
  - Jubo AI 卡：依 Terris「logo可以大一點 文字小一點」放大幾何圖形、縮小字標；卡片格線上的方格輪流亮起、閃一下、換色再淡出（14 格），三個 AI 標籤輪流亮起外框。
  - Terris 五點回饋：「IOT區塊移除整合到 IOT下面 可以是智齡IOT生態圈用語等等 然後在卡片裡最下面新增按鈕讓他可以去看我們的ＩＯＴ頁面 / 手機版的數字畫面好醜很難懂 幫我修改 很佔空間 / 這所有的畫面都必須要會有動畫 你可以想辦法設計 IOT移除並入bento區塊 / 系統選擇按鈕並非符合官網規範 並且整體在手機上顯示不佳 重新檢查 / 你的機構類型到顧問團隊這區間的手機都不好觀看 請重新調整」。
    - IoT：拿掉 v8.1 的四類設備卡，併入 01 的 IoT 卡。卡片上方是淡色方格，8 張合作廠商 logo 卡輪流亮起，中央「40+ 家 IoT 設備廠商已串接」；kicker「智齡 IoT 生態圈」，標題「量完就上傳，不必再抄寫」，最下方用官網 Glass Button「查看 IoT 設備列表」連到 `/resources/iot-partners`。
    - 動畫：App 卡彈出「簽到成功／服務紀錄將自動回傳」、智齡安心寶卡彈出「智齡安心寶／今天的活動照片已傳給家屬」通知小卡，7 秒一輪、錯開 3.5 秒。主卡游標與 Jubo AI 卡本來就有動畫。
    - 手機數字卡：只在本頁把官網 Stats 元件排得緊湊（01、03 左邊數字、右邊標題與說明；05 三格並排），不改元件本身。
    - 機構類型切換：自製的三張圖卡選單換成官網 top-switcher（`top-switcher_wrapper is-product`、`top-switcher_item`、`tab-switcher_item-text`），手機三個按鈕平分一排。
    - 手機 02～04：各區標題與內容的間距在本頁收到 2.5rem；03 辦公室照最小高度 14rem；04 顧問照比例 4:3。
  - 手機首屏：Terris 選了 D（數據小工具），要求「D 你可以截圖一些我們真正的ＵＩ然後重做成類似 並且變成動畫」；之後又回饋「我覺得顏色有點太醜……有沒有看起來更厲害的feature」「我覺得還是不夠好」「你這樣排版有點笨 參考mobbin的app refenrce」。這幾版首屏小工具都在預覽，沒有套用。
- v8.6（commit `1d80b27`，被取代）：依「然後還是可以擺一個真的畫面嗎？ 大一點的可以有一點cut out」，手機首屏放大裁切真實的交班畫面（UI-03），配量測通知與 AI 交班摘要卡。Terris 回「hero還是不夠好」。
- v8.7（commit `94e2bc2`）：依「再去研究更多SAAS 公司的首頁mobile怎麼設計」，在 Mobbin 找 SaaS 首頁的手機版，做三個「文案在上」的方向：A 桌機加手機畫面（incident.io）、B 置中手機（Superpower、Railway）、C 真實畫面卡片牆（Dovetail）。Terris 回「C的排版不錯看」，定案 C。

### 定案版面

- 手機首屏（767px 以下，v8.7）：
  - 導覽列：標誌靠左，右邊黑底「預約系統展示」小按鈕（`ltc6-hero_bar-link` small）。
  - 文案在上：使用機構數標籤「2,800+ 家長照機構正在使用」（`ltc6-hero_proof`，圓點閃動；桌機標籤 `ltc6-hero_tag` 在手機隱藏）、主標「把時間／還給照顧」、說明、滿寬主要按鈕，下面一行「看產品介紹 ↓」（`ltc6-hero_more`，連到 01）。
  - 卡片牆（`ltc6-hero_wall`）：8 張官網既有的真實系統畫面，兩欄斜放（-6deg）、上下淡出；每欄卡片放兩次，一欄往上、一欄往下慢慢捲（`ltc6WallUp`／`ltc6WallDown`），接縫看不出來。共 16 張 img，每張畫面的第一份（8 張）eager 載入，重複的那份 lazy。素材：UI Card 異常事件即時推播 `6a1f897046e8747387c79a7f`、System-UI-02 `6a38bdbc83e3f7b26e1acb3d`、UI-03 `6a38bbb71e1c5a2daff30c72`、UI Card 住民動態即時掌握 `6a1f896fd6495d11f5149c20`、UI Card 生理數值隨時查看 `6af52b0f27313a861de80587`、ProductPage-UI-01 `6a3cde5f5734620cf3d9687f`、UI Card 交班重點自動整理 `6a1f896f886fc3dfa01268bf`、UI Card 外診紀錄不漏接 `6af52b0a28a9c0c1625ac40a`，沒有上傳新檔。外層 aria-hidden。
  - 數字列（`ltc6-hero_stats`）：2,800+ 長照機構、33 萬+ 專業使用者、30 億+ 筆照護資料。
  - 卡片牆、標籤、看產品介紹、數字列在平板與桌機都是 `display:none`；桌機首屏和 v8.3 相同（雙環、數字膠囊、機構小卡）。v8.4 的手機畫面與血壓卡拿掉。
- 01 產品、02 機構類型、03、04 依 v8.5（見上）。

### Webflow（同一個 Draft 頁）

- 首屏：在 `ltc6-hero_stage` 加上卡片牆與數字列，首屏文案加上標籤、看產品介紹；刪除 v8.4 的 `ltc6-hero_device`、`ltc6-hero_card` 元素。
- 01：Jubo AI 卡加 14 個方格（`ltc6-product_cell`）；App 與安心寶卡加通知小卡（`ltc6-product_toast`）；IoT 卡改成 `ltc6-product_visual is-tiles`（方格、8 張 logo 卡、中央數字）加文字與按鈕區（kicker、標題、說明、`ltc6-product_more`）。
- IoT 按鈕：官網 Glass Button 實例 `6aeb0690-ee68-9880-8e3e-32394a9465ca`，CTA Text「查看 IoT 設備列表」、CTA Links 是頁面連結 `/resources/iot-partners`（page `6a0d678258d4b8144cde729a`）。元件的逐字拆字 script 會把每個字包成 inline-block，一般空格寬度變成 0（staging 上顯示成「查看IoT設備列表」），所以 prop 文字的空格改成不換行空格（U+00A0），沒有改元件。
- 刪除舊的 IoT 設備卡區塊 `ae2a7265-11d6-5850-51ab-6dc127d532f3`（含「只列部分廠商」註記，v8.5 不再需要）。
- 機構類型：在三個 pane 前插入 `ltc6-type_switch`（`2a48389c-cfaa-9f22-ee82-df6cd7fb1dc8`）> 官網 `top-switcher_wrapper is-product` > 三個 `top-switcher_item`（第一個 `is-active`），文字用 `tab-switcher_item-text`，`data-ltc-tab`、`role="tab"`、`aria-selected` 保留；再刪除舊選單 `7bc21c71-e9b2-f7ec-19b0-70e9f3d4347d`。官網 class 只套用，沒有建立重複的 class。`ltc6-type_switch`：base flex 置中、下距 1.5rem；small block、下距 1rem。
- small 斷點：`ltc6-about_photo` 最小高度 14rem（medium 24rem 不變）、`ltc6-team_photo` 比例 4/3（medium 16/11 不變），以及首屏、卡片牆、數字列、toast、方格、logo 卡、`ltc6-hero_bar-link`（含 hover 黑底綁 Variable）等本頁 class。
- 刪除不再使用的 37 個 class：combo `ltc6-iot_item.is-last`、`ltc6-type_tab.is-ltc-on`、`ltc6-product_visual.is-center`；`ltc6-hero_device`、`-img`、`ltc6-hero_card`、`-img`；`ltc6-product_panel` 與 10 個子 class；`ltc6-iot_grid`／`col`／`top`／`cat`／`desc`／`list`／`item`／`name`／`vendor`；`ltc6-product_iot`、`-head`、`-title`、`-src`；`ltc6-type_menu`、`ltc6-type_tab`、`-img`、`-text`、`-name`、`-sub`。刪除前查過：現行頁沒有元素使用；repo 只有文件與舊預覽提到，Slater 沒有引用；三個 IX3 的目標 class 都不是這些。`ltc6-type_pane.is-ltc-on` 仍在使用，保留。
- 頁面自訂碼：
  - head v8.7（14,940 字元）：在 v8.4 上加上 01 卡片動畫（toast、IoT 方格與 logo 輪流亮起、Jubo AI 方格與標籤）、手機卡片牆、top-switcher 手機排版、手機區塊間距、手機 Stats 緊湊排版；拿掉 v8.4 手機畫面與血壓卡的動畫。仍不設 `html` 的 smooth 捲動。
  - footer v8.5（3,673 字元）：和 v8.3 只差一處，分頁切換改成切 `is-active`（官網 top-switcher 的 combo），不再切 `is-ltc-on`；pane 仍用 `is-ltc-on`。
  - 寫入前讀回是 v8.4 head 與 v8.3 footer（沒有被別人改過），寫入後讀回與原始碼一致。
- 預覽同步：套用時把預覽的 Glass Button 文字改成 `查看&nbsp;IoT&nbsp;設備列表`，補上 `ltc6-hero_bar-link` small hover，刪掉沒用到的 `.ltc6-product_visual.is-center`，head／footer 註解改成 v8.7／v8.5。預覽頁尾 B、C 附錄就是寫進 Webflow 的原文。

## v8.4 異動（2026-12-14，只改手機首屏）

Terris 看手機版截圖後回饋：「手機版本不是滿版的hero 而且設計幾乎不見了 我覺得不太好，幫我微調一下 還是需要一些設計 跟風格 可以跟電腦板區隔開來」。做的過程中又補了兩次：「請你還是要記得這個是為了手機頁面主要設計 整體的設計還是要像是參考app設計這樣流暢 你可以再去多加參考 mobbin app 相關的設計」，以及附上 Linktree 歡迎頁截圖：「你的hero有辦法像是這樣那麼乾淨嗎？ 有一些UI 然後充滿SAAS的風格」。

- 改之前（v8.3，iPhone 13）：首屏只有 460px 高，不是滿版，下一區直接露出來；雙環擠在文字後面，機構小卡與數字膠囊在手機全部隱藏。
- 過程：先做「文字在上、雙環在底部只露上半圓、三張機構小卡排成 V 字」，再改成 app 歡迎頁（雙環主視覺在上、文案靠左、滿寬按鈕在底）。Terris 傳 Linktree 截圖後，定案為下面的版本。Mobbin 參考：Apple Health、Linktree、Starling、Mesh、Splitwise 的歡迎頁（主視覺在上、文案在下、主要按鈕滿寬放在拇指好按的底部）。
- 定案版面（767px 以下）：
  - 首屏滿版 `100svh`，漸層一路到底。
  - 標誌置中（`ltc6-hero_bar` small `justify-content:center`）。
  - 主視覺：一支微傾的 Jubo App 手機畫面（Hi 居服 APP「今天班表」），右側浮著一張家屬 LINE 的血壓趨勢卡。兩張都是正式站產品頁既有的素材，用 CSS 從原圖裁出（原圖 1120×680；手機區 x 483、y 76、385×564；小卡區 x 318、y 271、483×314），沒有上傳新圖。手機用 `perspective(60rem) rotateY(14deg) rotate(-3deg)` 微傾，小卡反向傾斜並緩慢浮動。
  - 雙環與三張機構小卡在手機隱藏（平板本來就隱藏小卡）；下一區「機構類型」分頁就是住宿／日照／居服。桌機的雙環、數字膠囊、機構小卡不變。
  - 文案置中：標籤、主標（行高 1.1）、說明（行高 1.7）、間距 .875rem。
  - 主要按鈕滿寬（`ltc6_btn-wrap.is-hero` small `flex-grow:1`、`min-height:3.25rem`），放在首屏底部，距底 1.25rem。底部浮動按鈕（`ltc6-sticky`、`ltc6_btn-wrap.is-sticky`）也改成滿寬、左右底各 1.25rem，首屏離開畫面後在同一個位置接手。
  - 高度自動分配：`ltc6-hero_stage` 上方留白是 `max(13rem,calc(100svh - 25.5rem))`（首屏扣掉文案的高度），主視覺高度 `clamp(10rem,calc(100svh - 28.5rem),20rem)`，高螢幕時在剩餘空間垂直置中（`top:max(1.25rem,calc(50svh - 23rem))`）。站台現有樣式已經在用 calc()／min()／max()，Webflow 寫入與讀回都正常。
  - 矮螢幕（高度 600px 以下，例如 iPhone SE 在 Safari 的可視高度約 548px）：頁面 head code 加一條 media query，收起標籤、主標 2.5rem、主視覺縮小，讓主要按鈕留在第一屏。依螢幕高度判斷這件事 Webflow class 做不到。
- Webflow（Draft，沒有發布）：
  - 新元素插在 `ltc6-hero_orbit`（`fec28d08-e9e5-4ac5-b3be-fa1b4747fe1a`，aria-hidden）裡：`ltc6-hero_device`（`783a62e7-dbe8-d08c-45db-90174bb5a0c9`）> 圖片 `ltc6-hero_device-img`（`cb0d7efe-83ad-fabc-2c4d-b199c51f3a09`，asset `6a3cdfb1e0fdd27ee9a6a37d`）；`ltc6-hero_card`（`3fc39bf0-95ee-ec72-472d-1a28fc5b0f00`）> 圖片 `ltc6-hero_card-img`（`6c415b0c-032e-7cea-b804-985d8f23c560`，asset `6af52b0a82e1b1efb1d5c0e2`）。替代文字沿用素材庫預設；外層 aria-hidden，螢幕報讀不會讀到。
  - 新 class：`ltc6-hero_device`、`ltc6-hero_device-img`、`ltc6-hero_card`、`ltc6-hero_card-img`（base `display:none`，small 才顯示；白底綁 Variable）。
  - 改 small 斷點：`section_ltc6-hero`（min-height auto → 100svh）、`ltc6-hero_wash`、`ltc6-hero_bar`、`ltc6-hero_stage`、`ltc6-hero_content`、`ltc6-hero_h1`、`ltc6-hero_sub`、`ltc6-hero_cta`、`ltc6_btn-wrap.is-hero`、`ltc6_btn-wrap.is-sticky`、`ltc6-sticky`、`ltc6-hero_rings`（加 display:none）、`ltc6-hero_orbit`。都是本頁 `ltc6` class，沒有改官網共用 class、元件、Variables 或 tag selector。
  - 頁面 head code v8.4（6,866 字元）：比 v8.3 多三段：矮螢幕 media query、`ltc6Lift` 進場動畫、手機畫面與小卡的進場和浮動。footer code 沒變。
- 預覽專用的修正：站台 shared CSS 還是 v8.1 發布時產生的，裡面有 `.ltc6-hero_tile{width:4.75rem;height:4.75rem}` 與 `.ltc6-hero_tile-in{width:3.25rem;height:3.25rem}` 等舊值，讓預覽裡的小卡被壓成正方形（桌機也是）。Webflow v8.2 起已經沒有這些寬高，所以只在預覽的 class 樣式加上 `width:auto;height:auto` 蓋掉，並加註解。

## v8.3 異動（2026-12-14）

Terris 看 v8.2 後附 6 張截圖回饋：「你的eybrow要用同樣官網規範 你現在有諸多內容都不是原生我們的設計客戶成功卡片 還有辦公室的圖片要用別張那不是新的辦公室還有市佔率的動畫很棒 但不夠精細……卓越教育平台要有logo 真人顧問有一個在實習計劃裡面的圖片是拿著耳機麥克風的女生……數字呈現的layout 我覺得不符合我們官網我們已經有類似的設計 請參考 現在這個邏輯很棒 但是整體設計偏離原來的官網規範 請正視」。

原則改成：官網已有的元件與 class 就直接用，`ltc6` 只補官網沒有的部分；官網 class 只套用，不改 CSS。先改本機預覽，再套用到同一個 Draft 頁。沒有發布。

- 區塊標題（01～05）：自製的 `ltc6_head`（「01 — 標題」index、h2、lead）換成官網 section header：`section-header_wrapper`（`data-reveal`）> Section Tag 元件 > h2（`text-align-center`，第二行 `gradient-headline`）> p（`text-size-medium text-align-center max-width-large align-center`，字重 400；只用前兩個 class 會是 600）。
  - 外層：01 `307cd192-00ee-7c28-51f6-cd970ae6e9ed`、02 `bef2a528-5cb5-9da4-39eb-1e4a5b253ff4`、03 `0c4a8ecc-f17e-1e91-971c-eeb817f643ef`、04 `07ebbfd2-76fb-394a-23c8-e95cee4b8c13`、05 `d8f7698c-0065-1674-463b-0f9554453f3c`。
  - Section Tag（元件 `d7f8ec62-5aab-2d51-89d6-cbdddcf80ff7`，Text prop）：「我們的產品」`7d9e3ffa-216d-308b-3baa-5d05efa0ab0a`、「你的機構類型」`ac68332b-9fcc-391f-58e7-f96046fee28b`、「認識智齡科技」`7d368f69-2396-62a4-d4d2-a601ccb34958`、「顧問團隊」`27b38289-9338-8aa7-197f-f763a2dfdf4a`、「我們的服務」`a87a9a6d-e764-372e-5971-48c86c2ee645`。
  - 06 預約：`ltc6_index` 換成 Section Tag「預約展示」（`3a034d83-3587-fd91-d5ff-a4496a012f44`），外層新 class `ltc6-book_tag`（`bd5c4707-3fae-a35f-0089-fcb4d6a4e1b6`，display:flex）。
- 數字：自製數字卡全部換成官網 Stats Headline UI Card 元件（`c861de73-c0f9-44b2-94d9-045ae1d8cc8f`：Big Stats、Units、H3、Description、Target Number、Parallax Start／End）。數字跳動是站上 Flowbase `fb-count`，視差是 Slater `data-parallax`，頁面 script 不再做數字跳動。排版用官網 `_3col-grid`、`stats_grid`。
  - 01「導入之後，時間省在這裡」（`ltc6-product_proof` 改成直排、置中標題，拿掉卡片底；`_3col-grid` `523b2657-8e8e-5d1c-d207-c508db83b5a6`）：1 天「每月核銷」（宜蘭松柏日照中心，2–3 天 → 1 天）、50%「交班效率提升」、90%「報告撰寫時間縮短」（兩者是產品功能說明）。
  - 03（新外層 `ltc6-about_numbers` `d42fe05c-9212-95d4-7040-ebd916d69788` > `_3col-grid`，放在強項之前）：2,800+「長照機構客戶」、110+「團隊成員」、33 +萬「專業使用者」。拿掉舊的四格數字（含「2018 成立」）。
  - 05 卓越教育平台（新外層 `ltc6-service_edu-numbers` `967c40e1-af00-4f24-b397-61b204a447bc` > `stats_grid`，H3 隱藏）：70 ＋位「專業講師陣容」、100 ＋堂「每年更新積分課程」、4.6 萬堂「已送出完課證明」。拿掉 6.3 千與舊的 kicker。
- 市佔環（02 三個分頁）：CSS conic-gradient 換成 SVG 圓環，畫得更細：刻度環（`ltc6_ring-ticks`）、底環（`ltc6_ring-track`）、漸層進度環（`ltc6_ring-bar`，`pathLength=100`，圓頭、發光）、白色端點（`ltc6_ring-head`）。進場時 1.6 秒 ease-out 畫到數值，端點與數字在同一個畫格更新；切換分頁時重播。數字改成 Poppins 300，下方加「市佔」（`ltc6_ring-cap`，手機隱藏）。SVG 由 WHTML 插入：44% `fb73674e-…bbb4`、46% `814808c9-…2477`、65% `2331308d-…c82a`。數字 span 改成 `data-ring-num`，拿掉 `data-count`。
- 客戶見證：04 裡的見證跑馬燈（`ltc6-voice`）刪除，在 04 之後新增官網 testimonial cards 區塊 `section_testimonial_cards`（`a00012f4-88a2-e81f-a6bc-363f7c5eef4a`）：左欄是標題「機構夥伴怎麼說」與說明（沒有 Section Tag），桌機黏住；右欄是官網的疊卡，3 張卡依序用 `content-item-1`、`-2`、`-3`（桌機 sticky 在 45px、288px、306px，往下捲時後一張蓋上前一張；手機三張停在同一高度依序疊上）。每張卡有五顆星、引言、職稱、機構：
  - 「現在十幾份文書，一小時就能完成！」護理師，新北金山老拾光日照中心（`a00012f4-…eef45`）
  - 「導入系統後，我們終於順利通過評鑑！」主任，臺北精英國際長照中心（`b5ed2598-d710-fea4-6c78-91aef6ce917d`）
  - 「他們回應非常快……」業務負責人，秉心居家長照機構（`19053e0e-761e-ea47-afa6-52072758b00d`）
  - 第一版放了 4 張，第二張也用 `content-item-1`，會停在和第一張相同的位置、把老拾光那張整張蓋住（Playwright 量到兩張的位置相同）。官網疊卡就是 3 個 combo，所以改回 3 張：刪除秉心督導那則（`a35e51bf-…6de6`，資料轉換的內容在 04「資料搬好再上線」已經講過），精英那張改成 `content-item-2`。
  - 沒有頭像：這幾則沒有官方照片。秉心督導、淨覺、興穀與秉心試用那幾則不放。
- 照片：03 換成新辦公室照（藍色主牆上有 Jubo 標誌與 Connect Care 字樣，asset `6a42225819368178f7ee4d13`），替代文字改寫。「真人專屬顧問」服務卡換成 /internship 輪播圖裡戴耳機麥克風的顧問（asset `6a41d65aaec03e8e4d9ec33b`，Terris 指定），替代文字「戴著耳機麥克風的智齡顧問在電腦前回覆機構問題」。這張的檔名是「ChatGPT Image Jun 26, 2026…」，可能是 AI 生成，見「待確認的內容」。
- 卓越教育平台 logo：加上 logo 位置 `ltc6-service_edu-logo`（`04592967-bb9a-5325-d963-9c62399d83dd`），目前是佔位（`ltc6-service_edu-logo-ph`）。正式 logo 不在素材庫、repo、Notion，教育平台網站被沙箱網路擋下，待提供檔案。（v8.10 已換成正式 logo，佔位 class 已刪除，見「v8.10：教育平台 logo」。）
- 新建 class：`ltc6-book_tag`、`ltc6-about_numbers`、`ltc6-service_edu-numbers`、`ltc6-service_edu-logo`、`ltc6-service_edu-logo-ph`、`ltc6_ring-svg`、`ltc6_ring-ticks`、`ltc6_ring-track`、`ltc6_ring-bar`、`ltc6_ring-head`、`ltc6_ring-cap`。更新 `ltc6_ring`（徑向底色、陰影）、`ltc6_ring-core`、`ltc6_ring-num`、`ltc6_ring-unit`、`ltc6-product_proof`（含 `-head`、`-title`、`-text`）、`ltc6-about_grid`、`ltc6-about_photo`、`ltc6-about_side`、`ltc6-about_text`，顏色用 Variables。官網 class（`section-header_wrapper`、`_3col-grid`、`stats_grid`、testimonial 系列）只套用，沒有改 CSS，也沒有建立重複的 class。
- 刪除不再使用的 34 個 class（32 個 base、2 個 combo）：`ltc6_head`、`ltc6_head-main`、`ltc6_index`、`ltc6_index-no`、`ltc6_index-line`、`ltc6_h2`、`ltc6_lead`、`ltc6-product_stat`（含 `is-first`）、`-num`、`-unit`、`-label`、`-src`、`ltc6-about_stats`、`ltc6-about_stat`（含 `is-right`）、`ltc6-about_num`、`ltc6-about_num-unit`、`ltc6-about_label`、`ltc6-service_edu-stats`、`-stat`、`-num`、`-unit`、`-label`、`ltc6-voice`、`ltc6-voice_marquee`、`_row`、`_card`、`_text`、`_org`、`_who`、`_head`、`_title`、`_sub`。刪除前查過：現行頁沒有元素使用（舊頁已刪除），repo 只有本機的 v8.2 選項預覽引用，Slater 與 IX3 沒有引用。另外刪除 WHTML 自動產生的 `ltc6_ring-bar.inline-circle-0`、`ltc6_ring-head.inline-g-0`（插入第一個環時 SVG 帶了 style 屬性，已改用 class）。
- 頁面自訂碼：
  - head v8.3（6,273 字元）：拿掉 conic 環（`@property --ltc6-p`、`.ltc6_ring::before` 等）與見證跑馬燈；加上 SVG 環的樣式（初始是空環）與見證左欄黏住（`min-width:768px`）。其他不變。
  - footer v8.3（3,673 字元）：拿掉跑馬燈複製（`data-dup`）與數字跳動（`data-count`）；市佔環改成畫 SVG（`ring()`），進場與切換分頁時重播，reduced-motion 時直接顯示終值。分頁、表單帶入、手機 sticky 不變。
  - 兩段寫入前讀回與 v8.2 head、v7 footer 一致（沒有被別人改過），寫入後讀回與原始碼一致；預覽頁尾的 B、C 附錄與 Webflow 逐行相同。

## v8.2 異動（2026-12-14）

依 Terris 兩則回饋修改，先改本機預覽，再套用到 Webflow Draft 頁。沒有發布。

- 首屏機構小卡（桌機才顯示；平板以下沿用 v8.1 的 `display:none`）：
  - 每張小卡換成新的內層 `ltc6-hero_tile-in`：左邊是官網機構圖示，右邊是文字。圖示取自正式站首頁選單（`mm-text_icon`，32×32，#00B2C0 青綠圓底、#F0FEFF 線條）：住宿型機構是月亮、日照中心是太陽、居服單位是愛心手。WHTML 插入 inline SVG。
  - 文字：「住宿型」「日照型」「居服型」。
  - 元素：is-1 `fec28d08-…fe13` 內層 `fbbc4b09-4968-bc08-285e-a9fdac69adfe`；is-2 `…fe16` 內層 `28f2d463-b75e-5820-8f14-2bdc9d5a1e56`；is-3 `…fe19` 內層 `97d651d1-c578-6ed0-6f54-3bc4eaa794ad`。舊內層 `…fe12`、`…fe15`、`…fe18` 已刪除。
  - 新 class：`ltc6-hero_tile-icon`（2rem 正方形，不縮放）、`ltc6-hero_tile-text`（不換行）。`ltc6-hero_tile` 拿掉固定寬高，改成 padding .375rem、圓角 1.25rem；`ltc6-hero_tile-in` 改成橫排、間距 .5rem、白底、文字 .9375rem／500。
- Jubo AI 卡（`15c38ea5-0ca7-a1a6-5772-6e78a14cee0d`）：
  - 完整 N.Copilot 標誌（`b98cf823-…0382`，圖形加字標）已刪除，換成 Jubo AI 標誌 `ltc6-product_ai-logo`（`0ced7369-88dd-0f00-01e7-22a51a9657a0`，`role="img"`、`aria-label="Jubo AI"`），上下兩層，置中：
    - 上：Jubo AI 的標誌，也就是 N.Copilot 的幾何圖形（Terris 2026-12-14 指正：「Jubo AI 的Logo就是N-copilot 那個幾何圖形 所以他會在Jubo AI 字樣的上面」）。用 repo 品牌檔 `custom-code/brand/n-copilot/n-copilot-mark.svg`（分支 `claude/jubo-ai-agentic-redesign`，由原稿 .ai 重建）的兩條 #20EDF1 path，viewBox 0 0 247.84 119.69，WHTML 插入 inline SVG。外層 `ltc6-product_ai-icon`（`6083232b-ffb9-626c-1568-21aa7ba82513`），寬 5rem，手機 4rem（品牌規範網頁最小 20px）。
    - 下：「Jubo AI」字樣 `ltc6-product_ai-name`（`af60788d-1e86-bb1c-432a-b6bef194788b`，橫排、底部對齊、間距 .5rem）：正式站首屏 logo 的「Jubo」字標向量（4 條 path，viewBox 0 0 110 29，fill currentColor；`ltc6-product_ai-mark`，寬 7.5rem，顏色綁 Variable `primary--accent`）加「AI」（站內 `gradient-headline`，`ltc6-product_ai-word`，2.5rem）。
    - 第一版（同日稍早）只有下面的字樣，沒有幾何圖形，Terris 指正後補上。
  - `ltc6-product_ai-logo` 改成直排置中、間距 .625rem。手機（small）`ltc6-product_ai` 間距改 .875rem、內距改 1rem，讓 16rem 高的畫面放得下（預覽量測：內容 208px／畫面 256px）。
  - kicker「照護 AI 技術」，標題「Jubo AI」，說明「建立在長照實務資料上的 AI，用在每一套系統裡：智慧交班 AI 彙整各班重點，家庭聯絡簿 AI 協助寫給家屬的話，Amy 透鏡幫主管看見照護趨勢。」提問框與三個標籤不變。全頁文字搜尋「Copilot」為 0 筆。
  - 刪除不再使用的 `ltc6-product_logo` class：現行頁沒有元素使用，舊頁已刪除，repo 沒有引用（Slater 鎖定清單沒有），IX3 沒有引用。
- 主卡游標（只改頁面 head code）：
  - 9 秒一輪：移到第一個位置點一下 → 移到第二個位置點一下 → 回原位點一下。點擊時箭頭縮小到 0.7，並從箭頭尖端擴散一個圓圈（`::before`，顏色依名牌：青綠、深青、紫）。三人錯開 3 秒，同一時間只有一人在點。
  - 位移用 container query 單位：主卡畫面 `ltc6-product_visual:has(>.ltc6-product_cursor)` 設 `container-type:inline-size`，位置寫成 cqw，畫面縮放時仍點在同一個位置。三人各點系統畫面上的兩個位置（日常紀錄總表、今天生命徵象等區塊）；照服員的兩個點避開護理師，在生命徵象圖例「緊急 12人」與圓餅圖中間。手機另設一組位置（max-width 767px），避免名牌重疊。
  - reduced-motion 時沒有 `is-motion`，游標停在原位。Designer 畫布不會執行 head code，畫布上游標不會動。
- head code v8.2（約 6.6 KB／6,279 字元）：在 v8.1 上改三處：SVG 尺寸規則的 `.ltc6-product_logo svg` 換成 `.ltc6-product_ai-icon svg`、`.ltc6-product_ai-mark svg`；兩行游標浮動（`ltc6Float`）換成上面的點擊循環（`ltc6CurMove`、`ltc6CurPress`、`ltc6CurRipple`）；加一行手機位置。`ltc6Float` 仍給首屏膠囊與機構小卡使用。

## v8.1 結構

main-wrapper 內依序為 Page Gradient BG，加上以下 9 個元素。Global Style、Cookies 仍在 page-wrapper。除頁尾外全部是白色或淺色底。

| 區塊 | 元素 ID | 狀態（v8、v8.1 異動另外標註） |
|---|---|---|
| 首屏 `section_ltc6-hero` | `fec28d08-…fe4f` | DOM id `top`、`data-ltc-hide-sticky`。淺色底，logo 改成青綠色（可改回白色）。H1 `270b4d71-…585f`「把時間／還給照顧」，第二行用站內 `gradient-headline`。CTA 外層 `ltc6_btn-wrap is-hero`，不再包框。v8：底色 `ltc6-hero_wash` 改成 #bff3f7 → #d7ecff → #e6e0ff → #f3edff 的淺色漸層，底部漸隱到 #f8f8f8；環圈用回來，淺色玻璃雙環 `ltc6-hero_rings`（`e22967de-8b23-be73-8a41-9cf5aa37e85c`，外環 `…e85a`、內環 `…e85b`）插在數字膠囊與住宿／日照／居服小卡的軌道 `fec28d08-…fe1a` 之前，畫面上位在膠囊後面。背景球體、光暈、顆粒仍不放。v8.1：刪除下方四項服務列 `ltc6-hero_rail-wrap`（`fec28d08-…fe4e`）；數字膠囊軌道在平板與手機設為 `display:none`，所以平板、手機首屏只有標籤、H1、說明、CTA 與雙環；平板的首屏內容改成垂直置中，雙環 top 50% |
| 01 產品 | `ae2a7265-11d6-5850-51ab-6dc127d532f6` | v8：bento `ae2a7265-…53286` 換成 5 張白色功能卡，上方漸層畫面，下方 kicker、標題、說明。桌機第一排主卡跨 4 欄、Jubo AI 跨 2 欄，第二排 App／LINE／IoT 各跨 2 欄；平板主卡滿版、其餘各半；手機單欄。舊的 5 張卡、漸層小圓點、主卡 chips 已移除。N.Copilot 標誌（`b98cf823-…0382`，inline SVG）移進 Jubo AI 卡的畫面。v8.1：IoT 面板底部改寫「Jubo 智慧行動量測推車」；「已串接的 IoT 設備」的跑馬燈（`ae2a7265-…532f2`）刪除，換成四類設備卡 `ltc6-iot_grid`（`59d470e6-acf0-ece2-73cd-a94b2ab3038c`）與出處註記（`4500e4b2-765c-e8d7-e1a1-c35b766c4398`），說明文字改「40+ 家廠商・4 大類設備，量測與感測資料直接寫進照護紀錄」 |
| 02 機構類型 | `7bc21c71-e9b2-f7ec-19b0-70e9f3d43527` | `data-ltc-tabs`；分頁按鈕改成簡單的淺色樣式。常用模組在手機隱藏 |
| 03 認識智齡 | `77f5da4a-9cdc-ec24-a181-20a53fc1dc8d` | 改成淺色區，`is-dark` combo 已拿掉，強調字用 `gradient-headline`。照片換成 /company 辦公室照「正式成立」（`0addc754-…c6c6`）。v8.3：照片換成新辦公室照；數字改用官網 Stats 元件（`ltc6-about_numbers`），區塊標題改官網 section header |
| 04 顧問團隊 | `144cec2f-59cb-6c8a-5f84-af1c2f5c0e98` | 顧問照換成 /internship 真實照片 IMG_5168（`b231b3b6-…e30d`，object-position 78% 50%）。張麗君名片與三則引言卡移除。三階段標為「01　導入前／02　導入時／03　上線後」。新增「機構夥伴怎麼說」見證跑馬燈（`3f64b95e-…e5bd`，7 則）。v8.3：跑馬燈刪除，04 之後新增官網 testimonial cards 區塊（`a00012f4-…eef4a`，3 則） |
| 05 服務 | `bce32c28-1d4e-2ef1-16b0-86632099a7a0` | 6 張 bento 卡：上半照片、下半文字，白卡加站內 gradient 色塊。手機改成左右滑動。v8.3：真人專屬顧問改用戴耳機麥克風的顧問照；教育平台加 logo 位置（佔位），數字改用官網 Stats 元件（`stats_grid`）。v8.10：logo 換成卓越教育中心正式 logo |
| 06 預約 | `dc3a4be8-a477-ab7a-2919-9f5b4f1ad502` | DOM id `book-demo`、`data-ltc-hide-sticky` |
| 頁尾 | `f8a4d84a-b559-3849-f223-6966674ab09e` | `footer` tag；唯一的深色區 |
| 手機 sticky | `b55fc13a-e0e7-9da1-b9d7-0614497f5579` | 只留一顆浮動 CTA Button（外層 `ltc6_btn-wrap is-sticky`），說明文字已移除 |

- 01 功能卡元素（v8）：
  - 照護管理系統 `514a00fa-c393-802d-55cf-3812a5b881b3`：`gradient-bg is-bento-color-1` 底，System-UI-02 畫面（`4addc24d-…32f7`），三個游標名牌「護理師／社工／照服員」。
  - Jubo AI `15c38ea5-0ca7-a1a6-5772-6e78a14cee0d`：淡紫底加白色格線，Jubo AI 標誌（v8.2，原本是 N.Copilot 標誌）、發光提問框「✦ 幫我整理今天的交班重點」、三個標籤「智慧交班 AI／家庭聯絡簿 AI／Amy 透鏡」。
  - 行動 App `95e50535-779c-6c27-5cd7-33bd5963636d`：`gradient-bg is-bento-ai is-deck-flat` 底，Hi 居服 App 畫面（`3282c44e-…3b63`）。
  - 智齡安心寶 `058f7486-31db-ebca-cf0f-ae23aa7fe629`：`gradient-bg is-bento-color-2` 底，家屬 LINE 血壓趨勢畫面（`8dbcf34c-…ce65`）。
  - IoT `fe94142b-1ad2-b4e0-e800-2f3fa67105d1`：`gradient-bg is-sansan-line` 底，玻璃量測面板「今日量測／已上傳」，血壓 118/76、血氧 98%、額溫 36.5°C、血糖 105 mg/dL，底部「智慧照護推車｜4 項自動上傳」。數值是示意。
  - 標題：主卡「住宿・日照・居服，三套專屬系統」；其餘四張沿用 v7 標題。主卡說明改寫為護理、社工、照服員同時看到同一份紀錄。
- 服務卡元素：系統教學 `02965a61-…191f`、真人專屬顧問 `94130bd9-…6333`、生理量測 `59bf780a-…36a3`、每月線上講座 `664e9e9a-…3ab2`、實體客戶見面會 `f716116e-…8870`、雲端訂閱制 `3efc064f-…7152`。
- class 前綴：`section_ltc6-*`、`ltc6-*`、`ltc6_*`。沒有改動共用 Components、utility、Variables、tag selector。顏色使用既有 Variables。站內既有 class（`gradient-bg` 的 bento 色 combo、`gradient-headline`、`cta-button`）只套用，沒有改。
- 01「已串接的 IoT 設備」（v8.1）：名稱取自官網 `/resources/iot-partners`（2026-12-10 讀取：44 家廠商、69 筆廠商×產品、4 大類）。每類列 4 項：
  - 照護支援（生理量測、離床與久臥監測）：Jubo 智慧行動量測推車／智齡科技、Acusense 智慧量測推車／翔安生醫、Qubeo 巡房用生理監視器／良琦科技、iProtek 智慧床墊／嘉碩生醫。
  - 行動感知（跌倒偵測、走失預警與定位）：Vigil-X 非接觸式跌倒偵測器／蘊域科技、LiveMore Sense 跌倒偵測器／宏貿、人臉辨識走失預警系統／永扶科技、EzCare AI 智慧看護服務系統／宇亨智能。
  - 移動支援（復健、肌力與步態訓練）：oplate 小黑盤／頑趣、TurtleGym 智慧等速肌力訓練設備／明根、益達肌肉評估握力儀／益達生醫、智慧懸吊步態訓練機／全能照護。
  - 排泄支援（排泄處理與尿量監測）：阿嫂排泄處理機器人／慶生健康、睿建滴護寶 尿袋液面感測／歐格電子、尿滿監測器／科技城、智能穿戴式護理機／碩享科技。
  - 產品名稱有縮短：拿掉括號內的說明，Vigil-X 拿掉「Edge-AI」，TurtleGym 修正原列表的「設 備」斷字。不放聯絡人與電話。
  - 卡片上方用站內 `gradient-bg` 色 combo（`is-bento-color-1`、`is-bento-ai is-deck-flat`、`is-bento-color-2`、`is-sansan-line`），桌機 4 欄、平板 2 欄、手機左右滑。
- v8.1 新建 class：`ltc6-iot_grid`、`_col`、`_top`、`_cat`、`_desc`、`_list`、`_item`（含 `is-last`）、`_name`、`_vendor`。更新 `ltc6-hero_orbit`、`ltc6-hero_stage`、`ltc6-hero_rings` 的平板斷點；`ltc6-product_proof`、`ltc6-type_pane`、`ltc6-about_card` 拿掉 `backdrop-filter`（背後是純色，模糊看不出來）。刪除不再使用的 18 個 class：首屏服務列 `ltc6-hero_rail-wrap`、`ltc6-hero_rail`、`ltc6-hero_service`（含 `is-first`、`is-3`、`is-4`）、`_service-no`、`_service-text`、`_service-name`、`_service-sub`；IoT 跑馬燈 `ltc6-product_marquee`、`ltc6-product_row`（含 `is-rev`）、`ltc6-product_chip`、`ltc6-product_chip-dot`（含 `is-b`、`is-c`、`is-d`）。刪除前查過兩頁都沒有元素使用、Slater 沒有引用；同名的 `ltc6-hero_pill.is-3`、`ltc6-hero_tile.is-3` 仍在。
- v8 新建 class：首屏 `ltc6-hero_rings`、`ltc6-hero_ring`（`is-outer`、`is-inner`）；01 的 `ltc6-product_visual`（`is-center`、`is-ai`）、`_cursor*`、`_grid`、`_prompt*`、`_ai-tags`、`_img`（`is-app`、`is-line`、`is-system`）、`_panel*`。更新 `ltc6-hero_wash`、`ltc6-product_card`（含 `is-main`）、`_body`、`_title`、`_logo`，並補上平板與手機斷點。刪除 v8 不再使用的 8 個 class：`ltc6-product_orb`（含 `is-light`、`is-violet`）、`ltc6-product_shot`、`ltc6-product_shot-img`、`ltc6-product_card.is-ai`／`.is-iot`、`ltc6-product_title.is-small`。刪除前查過兩頁都沒有元素使用，不在 Slater 鎖定清單，也沒有 IX3 引用。
- v7 新建 19 個 class，更新 101 筆樣式（四個斷點）。v6 專用、v7 不再使用的 42 個 class 已刪除（30 個 base、12 個 combo）。刪除前查過本頁與舊頁都沒有元素使用；它們是 2026-12-10 為本頁建立的，沒有列在 Slater 鎖定清單，也沒有 IX3 引用。
- 標題：1 個 h1，每區 1 個 h2，全部兩行、沒有逗號。
- CTA Button 實例 5 個（首屏、三個機構 pane、sticky），連結都是 `#book-demo`。首屏與 sticky 文字改成「預約系統展示」，三個 pane 是「預約住宿型／日照／居服系統展示」。
- 圖片：全部 Image 都綁了站內 asset，對照見[部署](deployment.md)。v8 在 01 拿掉原本主卡的 1 張系統截圖，換成 3 張產品畫面；WHTML 插入時沒有帶 asset，也漏了 App、LINE 兩張的 class，已用 MCP 補上並讀回。
- 表單：沿用 v4 原有 Form，表單名稱「通用落地頁｜預約系統展示」不變。
  - FormWrapper `5c5dd602-…791c` 在預約卡內，FormForm `…791d` 的 DOM id 是 `ltc-demo-form`。
  - 欄位依序為：機構類型下拉（name `機構類型`、DOM id `org-type`、必填，選項為請選擇／住宿型機構／日間照顧中心／居家服務單位／其他）、機構名稱、聯絡人、聯絡電話（tel），以及同意勾選。
  - 送出鈕文字「送出預約」，送出中顯示「送出中…」。成功訊息「已收到你的預約資料。」，失敗訊息「送出未成功，請稍後再試。」
- 頁面自訂碼（只在本頁）：
  - head／footer（v8.3）：SVG 市佔環、見證左欄黏住；footer 拿掉跑馬燈與數字跳動，見上方「v8.3 異動」。
  - head（v8.2，約 6.6 KB）：游標改成移動點擊循環，SVG 尺寸規則改給 Jubo AI 字標，見上方「v8.2 異動」。
  - head（v8.1，約 4.7 KB）：v8.1 改兩處捲動效能，並拿掉跑馬燈與服務列的 CSS、加上 IoT 卡手機滑動對齊。
    - 拿掉 `html{scroll-behavior:smooth}`，只留註解說明不要加回來。全站用 Lenis 平滑捲動（Slater 初始化，duration 1.1），它每一格直接設定 `scrollTop`；html 是 smooth 時，每一格都會再啟動一次原生平滑捲動，畫面要等約 1.2 秒才跟上。錨點 CTA 由 Lenis 平滑捲動，不需要原生 smooth。
    - 第一版改成 `html:not(.lenis){scroll-behavior:smooth}`，在 staging 實測無效：GSAP ScrollTrigger 在 Lenis 加上 `lenis` class 之前就記下 html 是 smooth，之後每次 refresh 都把 `scroll-behavior: smooth` 寫回 html 的 inline style，蓋過這條規則。2026-12-11 改成完全不設。
    - `.home-gradient-bg{display:none}`：只在本頁隱藏站台共用的整頁漸層背景（元素仍在）。
  - head（v8 之前）：reduced-motion 判斷加 `is-motion`，加上 `<style>`。v7 新增 `ltc6Flow` 漸層流動、見證跑馬燈、N.Copilot SVG 尺寸、手機 bento 滑動對齊。v8 拿掉產品圓點的流動，加上首屏雙環進場放大（`ltc6Pop`）、Jubo AI 提問框流動（`ltc6Flow`）、三個游標錯開浮動（`ltc6Float`）。
  - footer（v8.2 以前，約 4.2 KB）：`<script>`，功能與 v6 相同，見證跑馬燈沿用 `[data-dup]` 複製。

## Staging（2026-12-10、12-11、12-14、12-15）

- v8.9 staging（2026-12-15，Terris 授權：「go staging and give me links」）：程序同 v8.7，同一輪發布三次，每次都在 curl 讀到新內容後恢復 Draft。三次發布後兩個正式網域的 lastPublished 都仍是 2026-12-10 09:38:59 UTC。
  - 第一次 08:48:59 UTC（08:49:06 恢復 Draft）：curl 讀到 og:image 是 `.avif`。用 imageAssetId 設定時 Webflow 輸出優化後的 AVIF；其他頁（首頁、/contact、正式站首頁）都是同一張圖的 `.png`。Facebook、LINE 對 AVIF 分享圖支援不穩，改用 imageUrl 指定 png 網址。
  - 第二次 08:49:56 UTC（08:50:04 恢復 Draft）：og:image 是 png。Playwright 發現 `generate_lead` 的 org_size 一律是 not_specified：發布後下拉的 `name` 是 `field`，「機構規模」只在 `data-name`（v8.8 已記錄的 WHTML 行為），footer 用 `select[name="機構規模"]` 找不到。改成 `select[data-name="機構規模"],select[name="機構規模"]`，footer 變 5,799 字元。
  - 第三次 08:52:32 UTC（08:52:40 恢復 Draft）：footer 與原文一致、og:image 是 png。
  - curl 讀回：title、description、og:title／description／image、canonical `https://www.jubo-health.com/ltc-system` 都正確；電子郵件 input `required`、標籤有星號；沒有「5568」「各區客戶經理」「想直接聊聊」「ltc6-book_direct」「weconnectcare」。`/weconnectcare` 在 staging 與正式站都回 404，正式站 `/ltc-system` 也是 404。
  - Playwright（1440、820、iPhone 13、iPhone SE，網址帶 utm_source=google、utm_medium=cpc、utm_campaign=ltc_test、utm_term=長照系統）：5 個隱藏欄位值正確（name 與 data-name 相同）；空白送出時擋在機構類型、機構名稱、聯絡人、聯絡電話、電子郵件、個資同意；右欄說明卡只剩標題與三點；沒有橫向溢出。點居服單位、選 100–199、填機構名稱後推 `demo_form_start`；觸發 submit 事件並把 `.w-form-done` 設成顯示（沒有真的送出）後推一次 `generate_lead`（home_care、100_199），再切一次不重送；dataLayer 沒有填入的機構名稱。同分頁不帶參數重開，utm 沿用。日照分頁的預約按鈕帶入「日間照顧中心」。
  - 沒有送出測試資料；GTM、Cloudflare Turnstile 被沙箱擋，實際送出與 GTM 觸發沒有測。
- v8.8 staging（2026-12-15，Terris 授權：「不需要填縣市 現在這一版差不多了 放不到staging 然後給我連接我檢查」）：程序同 v8.7。第一次發布 02:18:11 UTC（02:18:19 恢復 Draft），讀回發現 5 個文字欄位 label 輸出 `for=""`，補上 for 屬性後同輪重發 02:20:09 UTC（curl 讀到後 02:20:20 恢復 Draft）。兩次發布後兩個正式網域的 lastPublished 都仍是 2026-12-10 09:38:59 UTC。讀回細節見「v8.8：預約表單」的 staging 驗證。
- 網址：`https://jubo-health.webflow.io/weconnectcare`。Terris 六次授權發布 staging：2026-12-10 06:41 UTC 是 v6，09:08 UTC 是 v7.1（兩次都錄影），10:58 UTC 是 v8；2026-12-11 06:09 UTC 是 v8.1；2026-12-14 07:34 UTC 是 v8.4，09:14 UTC 是 v8.7（v8 以後只給連結，沒有錄影）。都只發布 Webflow 子網域，兩個正式網域沒有動。每次授權只涵蓋那一輪。
- v8.7 staging（2026-12-14，Terris 授權：「okay go staging」）：
  - 程序：頁面改 draft:false → 只發布 `jubo-health.webflow.io`（customDomains 空）→ curl 讀到新內容 → 恢復 Draft → get_site 確認兩個正式網域的 lastPublished 沒變。
  - 第一次發布（09:10:04 UTC，09:10:13 恢復 Draft）後讀回，IoT 按鈕顯示成「查看IoT設備列表」：Glass Button 元件的拆字 script 把每個字包成 inline-block，一般空格的寬度量到 0px。把實例 prop 的空格改成不換行空格，沒有改元件；同輪重發（09:14:37 UTC，09:14:46 恢復 Draft），空格量到 4.3px。
  - 兩次發布後，兩個正式網域的 lastPublished 都仍是 2026-12-10 09:38:59 UTC。
  - curl 讀回（第二次）：head v8.7 與 footer v8.5 原文完整出現；刪除的舊 class 都不在；卡片牆 16 張 img（8 張 eager）、Jubo AI 方格 14 個、IoT logo 卡 8 張；`top-switcher_item is-active` 與 `/resources/iot-partners` 連結都在；按鈕文字是 `查看\xa0IoT\xa0設備列表`。
  - Playwright 讀回（iPhone 13、iPhone SE、Pixel 7、820 平板、1440 桌機）：都沒有橫向溢出、沒有破圖。卡片牆只在手機顯示（display:block，`ltc6WallUp` 動畫在跑），平板與桌機隱藏。點機構類型切換鈕會切 `is-active`、`aria-selected` 與對應 pane（grid／none）。Glass Button 的 href 是 `/resources/iot-partners`。console 錯誤只來自沙箱擋下的網域（Cloudflare Turnstile、Google Tag Manager、Webflow 檔案 CDN）。
  - 截圖時全站 Cookie 橫幅蓋住第一屏，點「拒絕全部」後再截。首屏卡片牆與數字列、IoT 卡（40+ 方格與按鈕）、Jubo AI 卡、機構類型切換的手機截圖目視正常。
  - 首屏數字列到「我們的產品」之間的距離，staging 與本機預覽相同（同一裝置下兩邊都是首屏高 953px、產品區標題 top 1029px），不是套用造成的落差。
- v8.4 staging（2026-12-14）：
  - 第一次發布（07:32:20 UTC）後讀回，手機首屏的手機畫面後面露出三個數字膠囊（「2,800+ 家長照機構使用」等）。原因：預覽的 small 斷點有 `.ltc6-hero_pill{display:none}`，套用 Webflow 時漏設；v8.3 以前整個 `ltc6-hero_orbit` 在手機隱藏，所以看不出來。補上 `ltc6-hero_pill` small `display:none`（MCP 讀回確認），同輪重發（07:34:58 UTC），兩次都在 curl 讀到新內容後才恢復 Draft。
  - Playwright 讀回（第二次發布後）：iPhone 13 首屏 664＝螢幕高、按鈕 [20,592,350,52]，捲到 1500px 後底部浮動按鈕在同一位置；13 mini 629＝629；Pixel 7 839＝839；舊款 SE（320×568）578，多 10px，按鈕完整可見，和預覽相同。手機畫面與血壓卡的兩張圖都載入（naturalWidth 1120）；數字膠囊、機構小卡、雙環在手機都是 `display:none`。1440 桌機雙環 756、機構小卡 121×58、數字膠囊在；820 平板只有雙環。所有寬度沒有橫向捲動，`html` 的 `scroll-behavior` 是 auto，頁面 script 沒有錯誤（只有被沙箱擋下的 GTM 與 Cloudflare Turnstile 請求失敗）。
  - 和本機預覽逐區比對：文字內容相同（只有空白差異，和 Stats 元件內嵌的 style 文字）。區塊高度只有三處不同：01 產品區（桌機 3,092 對 2,986、手機 4,969 對 4,875）、見證區（桌機 1,332 對 1,300）。01 的差異來自本機預覽：預覽引用舊版 shared CSS（`2e089b1f8`），主卡的產品畫面在預覽裡寬度是 0，staging 正常顯示，以 staging 為準；其餘是間距差異，目視版面相同。01 的 Stats 數字跳動在 staging 會執行，最後停在 1 天、50%、90%。
  - staging 截圖：首屏與底部浮動按鈕（截圖時用 CSS 隱藏全站 cookie 提示）已交付。
- v8.1 staging 讀回（Playwright，1440×900 與 iPhone 13，不注入任何 CSS）：
  - 捲動：滾輪後 46ms 內開始移動，頁面與 Lenis 落差 0（發布前 713px、約 1.1 秒才動）；手動觸發 ScrollTrigger refresh 後仍是 0。html 計算後 `scroll-behavior: auto`，沒有 inline style。
  - 錨點：點「預約系統展示」約 2 秒平滑捲到表單（發布前要等約 2.2 秒才開始動）。
  - 每格約 16.7ms；`.home-gradient-bg` 是 `display:none`。
  - 內容：沒有首屏服務列；IoT 4 欄 16 項；平板以下首屏軌道 `display:none`；手機 IoT 卡可左右滑（scroll-snap x mandatory）。沒有橫向溢出，頁面 script 沒有錯誤。頁高：桌機 10,818px，手機 12,214px。首屏與 IoT 截圖目視正常。
- v8 staging 讀回（Playwright，1440×900 與 iPhone 13）：頁面 script 沒有錯誤，只有被擋的 Cloudflare Turnstile 請求失敗。首屏雙環顯示（桌機 756px、手機 448px）；01 的 5 張卡與 5 個上方畫面都在，3 張產品畫面都載入；沒有橫向溢出。頁高：桌機 10,490px，手機 11,917px。首屏與 01 截圖目視和本機預覽一致。
- 發布後頁面立刻恢復 Draft，避免之後有人發布 production 時把未核可的頁面一起上線。staging 頁會保留到下次 staging 發布。
- v7.1 staging 讀回（Playwright，1440×900 與 iPhone 13）：頁面 script 沒有錯誤；只有被擋的 GTM 與 Cloudflare Turnstile 請求失敗。5 個 CTA 文字正確；見證跑馬燈複製後 14 張卡；手機強項卡與服務卡可左右滑（scroll-snap），沒有橫向溢出（page-wrapper `overflow-x: clip`）。頁高：桌機 10,186px，手機 11,266px。
- v6 staging 實測（Playwright，1440×900 與 iPhone 13）：頁面 script 沒有錯誤；唯一失敗的請求是表單的 Cloudflare Turnstile，被沙箱網路擋下。分頁、市佔環、數字跳動、跑馬燈、手機 sticky 在錄影中逐格檢查正常。
- 站台共用的 Page Gradient BG（`home-gradient-bg`）在沒有 GPU 的瀏覽器裡讓畫面只有約 10fps，所以影片改成逐格錄製。

## 捲動延遲（v8.1）

Terris 看 v8 staging 反映「scroll 會有嚴重 delay」。在 staging 用 Playwright（1440×900，沙箱沒有 GPU）量測，結果如下。

| 情況 | 結果 |
|---|---|
| v8 現況，滾輪捲動 | 頁面約 1.2 秒都不動，接著一次跳到 Lenis 的位置（最大落差 714px，平均 247px） |
| 只把 `html` 的 `scroll-behavior` 改成 auto | 頁面每一格都跟上 Lenis（落差 0） |
| v8.1 第一版 `html:not(.lenis){scroll-behavior:smooth}`（staging 實測） | 仍延遲（落差 713px）：ScrollTrigger 把 smooth 寫回 html 的 inline style |
| v8.1 拿掉 smooth（staging 實測） | 落差 0，46ms 內開始移動 |
| v8 現況的每格時間 | 約 91ms（約 11fps） |
| 隱藏 Page Gradient BG | 約 17ms（60fps） |
| 只停掉 Page Gradient BG 的動畫、拿掉 backdrop-filter | 沒有明顯改善 |

- 第一個是本頁自己造成的（head code 的 smooth），是延遲的主因。第二個是全站共用元件的成本：首頁量到約 105ms → 20ms，所以其他頁面可能也有，但不在這次範圍。
- 沒有 GPU 的瀏覽器會放大繪製成本，實際裝置的數字會不同；兩個原因的方向在實機上一樣成立。
- 改成 auto 後，點「預約系統展示」仍會平滑捲到表單（Lenis 處理，約 2 秒）。
- Page Gradient BG 在本頁被各區塊底色蓋住，隱藏前後的整頁截圖差異只來自進場動畫的時間點。

## 驗證

- 已驗證（v8.5／v8.7，2026-12-14，Webflow MCP 讀回）：
  - Glass Button 實例的 CTA Text 與 CTA Links（頁面連結到 IoT 合作夥伴頁）讀回正確。
  - 機構類型：`ltc6-type_tabs` 的子元素是 `ltc6-type_switch`、pane 外層；切換鈕結構、`data-ltc-tab`、`role`、`aria-selected` 正確，官網 top-switcher class 沒有重複建立。
  - IoT 卡依序是 `ltc6-product_visual is-tiles`（方格、8 張 logo 卡、中央數字）、文字區（kicker、標題、說明、`ltc6-product_more`）；首屏 stage 依序是雙環、軌道、文案、卡片牆、數字列。
  - 方格、logo 卡、toast、卡片牆、數字列、看產品介紹、CTA、`ltc6-hero_bar-link`（small hover 綁 `neutral--black`）的樣式值與預覽一致。
  - 37 個刪除的 class 已不存在；`ltc6-type_pane.is-ltc-on` 還在。
  - 頁面 head／footer code 寫入後讀回與 v8.7 head、v8.5 footer 原文一致。
  - staging 讀回見上方 Staging 一節。Designer 四個斷點沒有目視。

- 已驗證（v8.4，2026-12-14，Webflow MCP 讀回）：
  - 13 個既有 class 的 small 斷點值與預覽一致，calc()／max()／clamp() 與 3D transform 原樣保存；4 個新 class 的 base 值正確，`ltc6-hero_device`、`ltc6-hero_card` 白底綁 Variable。
  - `ltc6-hero_orbit` 的子元素依序是 3 個數字膠囊、3 張機構小卡、`ltc6-hero_device`、`ltc6-hero_card`；兩張圖片綁的是 `6a3cdfb1e0fdd27ee9a6a37d`、`6af52b0a82e1b1efb1d5c0e2`。全站沒有 `inline-*` class。
  - 頁面 head code 寫入後讀回與 v8.4 原始碼一致；預覽頁尾 B 附錄與 Webflow 相同。
- 已驗證（v8.4 本機預覽，Playwright）：
  - 首屏高度等於螢幕高度、主要按鈕在第一屏底部：iPhone 13（390×664）、13 mini（375×629）、Pixel 7（412×839）、15 Pro Max（430×739）；iPhone SE 第三代以 Safari 可視高度 375×548 測，標籤收起後剛好一屏；舊款 SE（320×568）首屏 578px，多 10px，但按鈕完整在第一屏內。
  - 1440 桌機與 820 平板和 v8.3 相同（桌機雙環、機構小卡 121×58；平板只有雙環），手機畫面與小卡在兩者都是 `display:none`；600px 寬顯示手機版。
  - reduced-motion 時直接顯示；所有寬度都沒有橫向捲動；沒有 script 錯誤。截圖已交付。
- 已驗證（v8.3，2026-12-14，Webflow MCP 讀回）：
  - 5 個 section header 與 06 的 Section Tag：class 是官網原有的（`section-header_wrapper`；h2 `text-align-center`；p 四個 class），Section Tag 的 Text prop 正確；舊的 `ltc6_head`、`ltc6_index` 元素已刪除。
  - 01、03、05 的 Stats 元件 prop（數字、單位、H3、說明、Target Number、視差）設定後讀回正確；舊數字卡已刪除。
  - 見證區結構：`section_testimonial_cards` > `padding-global padding-section-large` > `container-large` > `testimonial_cards_component` > 左欄、右欄 3 張卡（`content-item-1`、`-2`、`-3` 各一）；testimonial 系列、`_3col-grid`、`stats_grid`、`section-header_wrapper` 都沒有重複建立（沒有「-2」或「 2」的 class）。
  - 三個市佔環都有 SVG 與「市佔」；全頁 `data-count`、`data-dup`、`inline-*` class 都是 0；`data-ring-num` 3 個。
  - 03、真人專屬顧問的圖片 asset 與替代文字；34 個舊 class 與 2 個 inline combo 刪除後已不存在，仍在使用的 `ltc6-about_numbers`、`ltc6-service_edu-*` 還在。
  - 頁面 head／footer code 讀回與 v8.3 原始碼一致。
- 已驗證（v8.3 本機預覽，Playwright）：1440 與 iPhone 13 整頁截圖目視通過（區塊標題、Stats 卡「2,800」逗號格式與官網一致、見證卡、市佔環）。見證卡改成 3 張後，三張的 sticky 位置各不相同（桌機 45／288／306px）。手機的 Stats 卡沿用官網元件的高度，數字與標題之間留白較多（教育平台三張隱藏 H3，留白更明顯）。市佔環：進場前三個環都是空環（opacity 0、dashoffset 100）；進場後 44% 畫到 dashoffset 56、數字 44；切到日照、居服分頁，數字從 0 開始跳（中途 16、25），最後 46／65、dashoffset 54／35；reduced-motion 時直接顯示終值。沒有 script 錯誤。
- 已驗證（v8.2，2026-12-14，Webflow MCP 讀回）：
  - 三張機構小卡的內層、圖示 SVG 與文字「住宿型／日照型／居服型」都在；舊內層已刪除；`ltc6-hero_tile` 平板斷點仍是 `display:none`。
  - Jubo AI 卡依序是標誌、提問框、三個標籤；kicker、標題、說明是新文字；全頁搜尋「Copilot」0 筆。`ltc6-product_ai-mark` 顏色綁 Variable；`gradient-headline` 只有一個（沒有重複建立）。
  - `ltc6-product_logo` 刪除後已不存在，其他 `ltc6-product_*` class 都還在。
  - 補上幾何圖形後：Jubo AI 標誌依序是 `ltc6-product_ai-icon`（SVG 兩條 path、viewBox 不變）、`ltc6-product_ai-name`（Jubo 字標、AI）；`ltc6-product_ai-logo` 直排置中；`ltc6-product_ai-icon` 與 `ltc6-product_ai` 的 small 斷點樣式正確；head code 再寫一次（SVG 尺寸規則加上 `.ltc6-product_ai-icon svg`），讀回一致。
  - 頁面 head code 寫入前讀回與 v8.1 一致（沒有被別人改過），寫入後讀回與 v8.2 原始碼一致；游標漣漪用的 `--primary--ocean`、`--gradient--announce-bar-purple` 在站台 shared CSS 裡有定義。footer code 沒變。
- 已驗證（v8.2 本機預覽，Playwright）：首屏 1440／1200／1024 截圖目視通過，小卡 121×58px，沒有橫向溢出；游標在桌機與手機各暫停 4 個時間點截圖，點擊位置在畫面內且三人不重疊；桌機錄一段 13 秒影片確認循環。Jubo AI 卡補上幾何圖形後，1440、820、iPhone 13 截圖目視通過，三種寬度內容都沒有超出畫面。
- 已驗證（v8.1，2026-12-10，Webflow MCP 讀回）：
  - 首屏服務列與 IoT 跑馬燈已刪除；IoT 區的子元素依序是標題列、設備卡、出處註記。
  - 設備卡 4 欄、16 項，每欄最後一項是 `is-last`，四個 `gradient-bg` combo 正確；新 class 的顏色與框線用 Variables。
  - 平板與手機斷點樣式、`ltc6-hero_orbit` 平板 `display:none`、三個 class 已拿掉 `backdrop-filter`。
  - 18 個 class 刪除後已不存在；頁面 head code 讀回與 v8.1 原始碼一致；footer code 沒變。
- 已驗證（v8.1 本機預覽，Playwright）：1440、820、390 首屏與 IoT 截圖目視通過；`.home-gradient-bg` 計算後是 `display:none`；沒有橫向溢出，沒有 script 錯誤。
- 已驗證（v8，2026-12-10，Webflow MCP 讀回）：
  - 首屏雙環插在數字膠囊軌道前面，`ltc6-hero_wash` 漸層與平板、手機斷點的雙環位置正確。
  - 01 的 5 張新卡元素樹、class、kicker、標題、說明正確；舊的 5 張卡已移除；N.Copilot 標誌移入後 SVG viewBox 不變。
  - 3 張產品畫面都綁了 asset（System-UI-02、Hi 居服 App、家屬 LINE），替代文字已改成描述畫面內容，不用 asset 預設文字。
  - 8 個刪除的 class 已不存在；仍在使用的 `ltc6-product_visual.is-ai` 還在。
  - 頁面 head code 讀回與 v8 原始碼一致；footer code 沒變。
- 已驗證（v8 本機預覽，Playwright）：1440、820、390 三種寬度的首屏與 01 截圖目視通過，桌機與手機截圖已交付。手機首屏下方一道淡淡的橫帶是外環下緣與陰影，不是錯誤。
- 已驗證（v7.1，2026-12-10，Webflow MCP 讀回）：
  - 6 張服務卡圖片都綁了 asset，替代文字正確；03、04、教育平台的圖片與替代文字已更新。
  - `ltc6-team_photo-img` 的 object-position 是 78% 50%。
  - 首屏與 sticky CTA 的 Text prop 是「預約系統展示」。
  - 42 個 v6 class 刪除後，仍在使用的 combo（`ltc6-hero_pill-dot.is-light`、`ltc6-product_orb.is-light`／`is-violet`、`ltc6-product_card.is-ai`）都還在。
  - 頁面 head／footer code 寫入後讀回內容一致。
- 已驗證（本機預覽，Playwright）：v7 在 1440 與 390 的全頁與分區截圖目視通過；v7.1 換照後 03、04 的裁切在 1440 與 390 正常。沙箱擋 Poppins 字型主機，截圖用的是替代字型。
- 未驗證：
  - v8.4：staging 已用 Playwright（Chromium 模擬手機）讀回；實機 Safari 的 `svh` 高度與工具列收合時的表現沒有在真機上看過。Designer 畫面沒有目視。
  - v8.3：2026-12-14 隨 v8.4 上 staging；01 的 Stats 數字跳動已確認，03、05 的數字跳動、視差與市佔環動畫沒有逐一檢查。Designer 元素快照在見證區、市佔環都逾時，Designer 裡沒有目視。
  - v8.2：2026-12-14 隨 v8.4 上 staging；Jubo AI 標誌與桌機機構小卡（121×58）已在 staging 看到，主卡游標來回點擊的循環沒有逐格檢查。
  - v8.1 在實機（有 GPU 的手機與電腦）的捲動手感：沙箱量測已無延遲，待 Terris 在 staging 實際操作確認。
  - v8.1、v8 與 v7 的 Designer 畫面與四個斷點：元素快照一直失敗（回傳 status false）。
  - production：沒有發布。
  - select 的選項：API 讀不到也寫不了 option；v8.8 在 staging 讀到 6 個選項（WHTML 建立時保留）。
  - 輸入框 placeholder：v8.7 以前聯絡人、聯絡電話是 Webflow 預設「Example Text」；v8.8 用 WHTML 重建後 staging 已是正確文字。
  - 表單實際送出：沒有送出測試資料（v8.8 也沒有）。
- Designer 畫布不會執行頁面 head code，所以 `[data-reveal]` 的隱藏只在預覽與正式頁生效，畫布上會全部顯示。機構分頁在畫布上只顯示 pane 0。

## 待確認的內容

- 機構數：頁面用 2,800+（正式站首頁），v4 用 2,700（Playbook），需要統一。
- 「交班 +50%」「改善報告 −90%」：投放廣告前需要 PM 提供量測依據。
- 市佔註腳的寫法：v8.10 改成「＊機構數與使用比例依智齡科技 2026 年統計，數字經四捨五入。」
- 顧問照片 IMG_5168（/internship 既有照片）用在廣告頁，需要確認照片中的顧問同意。
- 「真人專屬顧問」服務卡仍用 /contact 的顧問諮詢圖，看起來是 AI 生成，待 Terris 提供真實團隊照片後替換。
- 每月線上講座卡用三三分享會 EP23 封面，上面印有日期，正式上線前換成不帶日期的主視覺。
- 創辦人引言原句有逗號，改成兩行後的斷句需要確認。
- 個資同意文案「我同意智齡科技依隱私權政策蒐集並使用以上資料，用於聯繫系統展示。」（v8.8 起「隱私權政策」連到 `/privacy`，開新分頁），以及頁尾的隱私權政策連結 `https://www.jubo-health.com/privacy`。
- 見證（v8.3 起 3 則）只放機構與職稱，不放姓名與頭像；出處見 v8 預覽的審稿附註。要放頭像需要機構提供照片與同意。
- v8.3「真人專屬顧問」照片：Terris 指定 /internship 戴耳機麥克風的顧問照，但素材檔名是「ChatGPT Image Jun 26, 2026…」，可能是 AI 生成（v7 時 Terris 說過 /contact 的 AI 顧問圖「是假的」）。需要確認這張是真人照片，或接受用在廣告頁。
- v8.7 手機首屏卡片牆用的是官網既有的系統畫面與 UI Card（見 v8.5–v8.7 異動），裡面有示意的住民與數值；ProductPage-UI-01 是家屬 LINE 畫面。投放前需要確認這些畫面可以用在廣告頁，或換成較新的截圖。（v8.4 用的 2022-03-25 Hi 居服 APP 畫面已經拿掉。）
- v8.10 卓越教育平台 logo：用卓越教育中心官網（www.potec.tw）header 的 logo 去背，字樣照對方官網寫「卓越教育中心」（v8.3 佔位寫「卓越教育平台」）。2026-12-15 查證：www.potec.tw 的 title 與 header 都是「卓越教育中心」，全站沒有「教育平台」；官網 /resources/education 兩者混用（卡片標題「卓越教育平台」，內文與按鈕「卓越教育中心」）。Draft 頁目前只剩「卓越教育中心」一處；staging（v8.9）還是舊佔位「卓越教育平台 logo（待提供）」。需要確認名稱用哪一個，以及對方有沒有更高解析度的 SVG／透明 PNG；原圖只有 500px JPG，目前顯示 48px 足夠。
- v8.3 數字：03「110+ 團隊成員」「33 萬+ 專業使用者」、05「4.6 萬堂完課證明」與正式站一致（2026-12 讀取），數字會隨時間更新。
- v8.5 IoT 卡的 8 張合作廠商 logo（Humetrics 維思感創、歐格電子 AHOKU、益達生醫、慶生健康、大昌電子、真茂科技、滙嘉健康、睿德 iRedHealthTech）與「40+ 家」：logo 取自官網 IoT 合作夥伴頁，投放前需要確認廠商同意在廣告頁露出 logo，以及家數寫法。（v8.1 的 16 項設備清單已經拿掉。）
- v8.2「Jubo AI」字樣：標誌（N.Copilot 幾何圖形）已依 Terris 指定；下方字樣目前用 Jubo 字標（青綠）加漸層「AI」。需要確認字樣寫法，例如改成 N.Copilot 直式標誌的 Jubo Grey（#373A36），或提供正式的 Jubo AI 直式標誌檔。
- v8 01 的示意內容：Jubo AI 提問框文字、主卡游標名牌（護理師／社工／照服員）、v8.5 App 與安心寶的通知小卡文字都是示意，不是真實畫面。投放前需要確認可以這樣呈現。（v8 的 IoT 量測面板 v8.5 已經拿掉。）
- 表單欄位與必填（見「v8.8：預約表單」「v8.9：上線準備」）：床數／人數選項、方便來電時段需要業務確認；提交資料多了職稱、機構規模、電子郵件、方便聯絡時段與 5 個 utm 欄位，通知信與後續處理名單也要業務確認。v8.9 電子郵件已改必填、代表號與 /contact 連結已拿掉。
- 「都請他蠻填單」解讀成「都請他們填單」（名單都走表單）。若原意是每個欄位都必填，職稱、床數／人數、方便聯絡時段也要改必填。
- Google Ads 轉換：GTM 要建 `generate_lead` 自訂事件觸發條件與 GA4／Google Ads 轉換代碼；Google Ads 要設最終到達網址尾碼帶 UTM。是否收 gclid（離線轉換匯入用）要先決定 Cookie 同意的處理。
- 上線前：production 要另外明確授權；production 發布會把全站其他尚未發布的變更一起上線。
