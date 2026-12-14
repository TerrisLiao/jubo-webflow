# 部署紀錄

| 層次 | 狀態 | 證據 |
|---|---|---|
| Git／PR | 原分支續作；本次提交見 Git 歷史；Draft PR #30 | 本輪前 head `ede7fe08084ac84444e680ffd4ddd55a316a74ee` |
| 本機動態審稿 | 最終原生元素／四斷點 style／IX3 定義重建，GSAP 對照播放 | preview/index.html、proposal.css、motion-preview.js；不是正式網站 code |
| Webflow Designer | **2026-12-10 最新：05 品牌漸層＋玻璃卡片、H2「一起共襄盛舉」、按鈕「加入智齡 LINE 官方帳號」；網址 `/resources/customer-event`、名稱與分享資訊更新；頁面已取消 Draft**（各輪內容見下方與 current-state） | Page ID `6b17af538b547212ee505c1b`；`get_page_metadata`、`get_interaction` 讀回 |
| 原生手機視覺 | MCP snapshot 已取得；Preview mode 已確認 | Hero、拼貼、活動卡片、修正後照片牆；詳見 design-review |
| staging | **2026-12-10 08:14:23 GMT 已用新網址發布並讀回**（只發 Webflow 子網域；頁面已取消 Draft，不再發布後改回） | `https://jubo-health.webflow.io/resources/customer-event`；1440／768／390／320 無橫向溢出、無 JS 錯誤；舊 `/meetup` 已 404 |
| production | **2026-12-10 08:25:06 GMT 已整站發布並讀回**（使用者確認整站發布；一併帶上其他頁面待發修改，見下方） | www／apex lastPublished `2026-12-10T08:25:06.170Z`；`https://www.jubo-health.com/resources/customer-event` 200，apex 301 到 www；四種寬度無溢出、無錯誤 |

日期：2026-12-09。頁面維持 Draft、排除 sitemap；原共用元件實例與 CTA props 保留。Designer 已連線，桌機與約 390px 手機原生 snapshot 已目視，照片牆分欄已修正；使用者已進入 Preview，MCP mode 讀回確認。動畫時序及觸發過程無法由 snapshot 驗證，待使用者播放觀察；本機動態對照不等於原生 runtime。

QR 建議（2026-12-10 起）：`https://www.jubo-health.com/resources/customer-event?utm_source=welcome-pack&utm_medium=qr`（原 `/meetup` 建議已取代）。2026-12-10 正式站已上線，帶 UTM 的網址 HTTP 200；印刷前請實際用手機掃一次。舊 Claude artifact、第三版與前輪純靜態置中版本已取代。

## 2026-12-09 staging 發布紀錄

使用者授權「go staging and read」，production 未授權。

- 流程：`draft:false` → `publish_site`（`customDomains: []`、`publishToWebflowSubdomain: true`）→ 輪詢 staging 直到新 class 出現 → `draft:true`。Webflow 發布時會把 Draft 頁從 staging 移除，所以之後任何一次 staging 發布前都要先暫時取消 Draft，否則 `/meetup` 會變 404；正式發布同理，Draft 狀態可避免他人正式發布時把本頁帶上線。
- 本日共五次 staging 發布，最後一次同時帶上三三分享會專區修改；每次發布後都已改回 Draft（最後讀回 `draft: true`）。
- 讀回：staging `/meetup` HTTP 200；360／390／820／1440px 無橫向溢出、無 JS pageerror；1440 頁高 5736px、390 約 4446px。

## 2026-12-09 全螢幕 Hero＋鎖屏敘事 staging 讀回

- 三次 staging 發布（15:56、15:59、16:02 UTC），流程同上；每次輪詢 `Last Published` 或新 class 確認後立刻改回 Draft，最後讀回 `draft: true`。
- Playwright 以滑鼠滾輪逐段捲動（讓 Lenis／ScrollTrigger 正常運作），在每幕滑入一半與鎖住後各截一張：1440×900、390×844、360×740 三種尺寸，五幕鎖住時 `.meetup_scene` 的 `top` 皆為 0（sticky 生效），`scrollWidth` 等於視窗寬（無橫向溢出）。
- Console 只有沙箱擋掉第三方網域（Cloudflare challenge、GTM）的 `ERR_TUNNEL_CONNECTION_FAILED`，沒有頁面 JS 錯誤。
- 已目視：Hero Logo 置中、H1 單行、往下滑提示；01–05 每幕標題、說明、膠囊與照片；03／05 兩行標題修正後正確斷行；360px 說明文字 balance 後不落單字。
- staging CSS 讀回 `.meetup_scene-sub{…text-wrap:balance…}` 確認最後一次發布生效。
- 截圖存於本次 session scratchpad（不提交二進位）。
- production 未發布、未授權。

## 2026-12-09 玻璃 Hero＋滑動卡片 staging 讀回

- 兩次 staging 發布（16:20:18、16:22:19 GMT），流程同上；第二次帶上手機修正。每次確認 `Last Published` 後立刻改回 Draft，最後讀回 `draft: true`。
- Playwright 1440×900、390×844、360×740：先接受 Cookie，截 Hero，滾輪捲到卡片區截圖，再把軌道捲到最後一張截圖，最後截底部。`scrollWidth` 分別為 1440／390／360（無橫向溢出），沒有頁面 JS 錯誤。
- 第一次讀回發現並修正：手機卡片被頁面左右內距切掉（改負邊距延伸到螢幕邊）；「多一點驚喜」最後一字落單（改「扭蛋抽獎，多點驚喜」並加 balance）；360px 結尾卡按鈕換行（nowrap、縮內距）；360px「回到官網」蓋到 Logo（Hero 上方留 3rem）。
- 第二次讀回已目視 1440 Hero 與 360 Hero／卡片開頭／卡片結尾，上述問題都已解決。
- production 未發布、未授權。

## 2026-12-09 照片 Hero＋團隊＋鎖屏堆疊卡 staging 讀回

- 三次 staging 發布（16:46:02、16:49:27、16:51:44 GMT），流程同上；每次確認 `Last Published` 與新內容後立刻改回 Draft，最後讀回 `draft: true`。
- Playwright 1440×900、390×844、360×740：接受 Cookie，截 Hero，滾輪逐段捲到團隊區、角色卡、活動區，再逐張捲到五張卡，最後截底部。`scrollWidth` 等於視窗寬（無橫向溢出），沒有頁面 JS 錯誤；三個區段各有 1／6／1 個 Section Tag。
- 手機量到的堆疊卡 `top`：16、26、36、46、51px（390）。桌機截圖可見上一張卡的上緣露出，堆疊成立。
- 第一次讀回發現並修正：Hero Section Tag 白字白底；手機 Hero CTA 被拉成 110px 高；桌機卡片標題斷兩行。第二次讀回確認 CTA 為 40px（390）／50px（1440）。第三次只改 360px 事實卡文字。
- 截圖存於本次 session scratchpad（不提交二進位）。
- production 未發布、未授權。

## 2026-12-09 夜 文案／瑞士切卡／便當格／拼貼 Hero staging 讀回

- staging 發布 17:09、17:15、17:21、17:23 GMT（子網域，`customDomains: []`），每次發布前暫時取消 Draft，輪詢 `https://jubo-health.webflow.io/meetup` 出現新 class 後改回 Draft；最後讀回 `draft: true`。
- Playwright 1440×900、390×844、360×740 全頁逐段捲動：`scrollWidth` 等於視窗寬、無頁面 JS 錯誤、9 個 Section Tag（Our Purpose、The Experience、01–05、Our Moments、See You Soon）、masthead 與署名不存在、點回頂箭頭後 `scrollY` 為 0。
- Hero 量測：H1 文字讀回「客戶見面會」；五字在 4×4 格線的位置三種寬度一致；顆粒 SVG 有渲染；載入動畫取樣（0.4／0.9／1.4／2.2s）可見玻璃板 yPercent −45→0、五字依序淡入上浮，2.2s 後全部歸位。
- 便當格量測：桌機大合照 978×504、黃金獎 310×504、其餘 310×240；手機大合照與空會場 366×160、其餘 177×160；六張圖都載入完成。
- 截圖存於本次 session scratchpad（不提交二進位）。
- production 未發布、未授權。

## 2026-12-10 拱形層 Hero＋第二版文案 staging 讀回

- staging 發布 00:37、00:40 GMT（子網域，`customDomains: []`），每次發布前暫時取消 Draft，讀回後改回 Draft；最後讀回 `draft: true`。
- Playwright 1440×900、390×844、360×740：`scrollWidth` 等於視窗寬、無頁面 JS 錯誤、Section Tag「02 — 活動初衷」「03 — 活動體驗」「01」–「04」「04 — 精彩回顧」「05 — 下次見面」、四張卡、CTA「加入智齡 LINE 官方帳號」連 https://lin.ee/Clf7lXr、回頂後 `scrollY` 0。
- 截圖存於本次 session scratchpad（不提交二進位）。
- production 未發布、未授權。

## 2026-12-10 花瓣扇形 Hero＋第三版文案 staging 讀回

- staging 發布兩次（約 01:10、01:14 GMT，子網域，`customDomains: []`），每次發布前暫時取消 Draft，讀回後改回 Draft；最後讀回 `draft: true`。
- Playwright 1440×900、991×800、390×844、360×740：`scrollWidth` 等於視窗寬、無頁面 JS 錯誤、0 個 `meetup_hero-arch`、七片花瓣停在設定角度；Section Tag「02 — 活動初衷」「03 — 活動內容」「01」–「04」「04 — 活動回顧」「05 — 最新活動資訊」；H2 為第三版文案；回頂後 `scrollY` 0。
- 第一次發布後發現花瓣接縫，刪除顆粒 HtmlEmbed 後重新發布，第二次讀回接縫消失。
- 截圖存於本次 session scratchpad（不提交二進位）。
- production 未發布、未授權。

## 2026-12-10 下方區塊 B 版＋Hero #00b2c0 staging 讀回

- staging 發布三次（約 01:29、01:33、01:37 GMT，子網域，`customDomains: []`），每次發布前暫時取消 Draft，輪詢共用 CSS 出現新規則（如 `.meetup_next-title` 的新字級）後讀回，再改回 Draft；最後讀回 `draft: true`。
- Playwright 1440×900、991×800、390×844、360×740：`scrollWidth` 等於視窗寬、無頁面 JS 錯誤、Hero 底色 `rgb(0, 178, 192)`、0 個 `product-scroll-card_list`、4 個 `meetup_row`、6 張 `meetup_glass` 不透明度 1、兩組花瓣細線標記展開；LINE 按鈕仍連 https://lin.ee/Clf7lXr。
- 第一、二次讀回修正標題與引言換行（見 design-review），第三次讀回通過。
- agent 網路擋掉 challenges.cloudflare.com 與 googletagmanager.com 的請求，屬第三方資源，與頁面無關。
- 截圖存於本次 session scratchpad（不提交二進位）。
- production 未發布、未授權。

## 2026-12-10 滿版 Hero＋開場鎖捲動 staging 讀回

- Designer：Hero 結構與樣式、`meetup_hero-wash`、IX3 `i-2e3e2c6e` 改寫；頁面設定 Before `</body>` 寫入 [`custom-code/meetup/intro-scroll-lock.html`](../../../custom-code/meetup/intro-scroll-lock.html)，`get_page_freeform_code` 讀回與 repo 檔案一致（頁面原本沒有任何自訂程式碼）。
- staging 發布一次（約 02:08 GMT，子網域，`customDomains: []`），發布前暫時取消 Draft，輪詢到 `meetup_hero-wash` 與 `data-meetup-intro` 出現後改回 Draft；最後讀回 `draft: true`。
- Playwright 讀回結果見 design-review（開場逐格、鎖捲動、九種尺寸）。開場影片與截圖存於本次 session scratchpad（不提交二進位）。
- 頁面層 custom code 只在發布後的網站執行，Designer 畫布不會鎖捲動。
- production 未發布、未授權。

## 2026-12-10 品牌色顆粒光＋花瓣放慢 staging 讀回

- Designer：上傳資產 `meetup-hero-grain.webp`（`6b1a0bbd5f0ad39742e87521`，CDN 200）；改 `meetup_hero-glow.is-1`、`meetup_hero-grain`；新增顆粒元素（`meetup_hero-art` 內、光暈之後）；IX3 `i-2e3e2c6e` 整條時間軸替換並讀回。頁面 footer 改寫 [`custom-code/meetup/intro-scroll-lock.html`](../../../custom-code/meetup/intro-scroll-lock.html)（上限 6 秒），`get_page_freeform_code` 讀回與 repo 一致。
- staging 發布兩次（約 02:20、02:27 GMT，子網域，`customDomains: []`），每次發布前暫時取消 Draft，輪詢到新內容（顆粒資產網址與 `t > 6000`；第二次是共用 CSS 出現 `at 52% 88%`）後改回 Draft；最後讀回 `draft: true`。
- Playwright 讀回結果見 design-review。開場影片與截圖存於本次 session scratchpad（不提交二進位）。
- production 未發布、未授權。

## 2026-12-10 刪除花瓣細線標記 staging 讀回

- Designer：先改 IX3 `i-ce239908`、`i-fa0b11ac` 拿掉花瓣動作，再刪兩個 `meetup_petal-mark` 元素；`query_elements` 讀回 0 個。
- staging 發布一次（約 02:39 GMT，子網域，`customDomains: []`），發布前暫時取消 Draft，輪詢到 HTML 不再有 `meetup_petal-mark` 後改回 Draft；最後讀回 `draft: true`。
- production 未發布、未授權。

## 2026-12-10 整頁連續漸層＋動畫加多加細 staging 讀回

- Designer：新增 `meetup_hero-copy`、`meetup_hero-mist`、`meetup_flow`（四個 combo）與對應元素，Logo、H1、副標移入文字外框；改四個區塊 class 與 `meetup_hero-wash`、`meetup_row-no-line`。IX3 改寫 9 組（`i-bcaa9bcd`、`i-ce239908`、`i-4e805994`、`i-61e469ff`、`i-dcf5972f`、四組 03 列、`i-fa0b11ac`），新增 15 組捲動視差；`list_interactions` 讀回本頁 26 組。
- staging 發布三次（子網域，`customDomains: []`）：
  - 約 05:32 GMT：送出發布後立刻改回 Draft，發布結果把頁面當草稿處理，staging `/meetup` 變 404。教訓：一定要輪詢到新內容出現後才改回 Draft。
  - 約 05:34 GMT：重新取消 Draft、發布，輪詢到 `meetup_hero-mist` 出現（HTTP 200）後改回 Draft。
  - 約 05:38 GMT：帶上文字高度壓暗帶，輪詢到共用 CSS 的 `.meetup_hero-wash` 出現 `#0b6f7842` 後改回 Draft。
- 最後讀回 `draft: true`。Playwright 讀回結果見 design-review；截圖與影片存於本次 session scratchpad（不提交二進位）。
- agent 網路擋掉 challenges.cloudflare.com 與 googletagmanager.com 的請求，屬第三方資源，與頁面無關。
- production 未發布、未授權。

## 2026-12-10 從 Drive 換三張照片 staging 讀回

- Designer：上傳 3 個 WebP 資產（`6b1a40ff94ea293dbd7d445f`、`6b1a40ffd4265697b177b649`、`6b1a40ffae4f9f736976fab3`，S3 201、CDN 200 大小一致）；`set_image_asset` 換 03 第 3 列、便當格第 2、5 格，`altText` 改寫；`get_settings` 讀回新資產 ID 與 alt。
- staging 發布一次（約 06:06 GMT，子網域，`customDomains: []`）：先取消 Draft、發布，輪詢到 HTML 同時出現三個新資產網址後才改回 Draft；最後讀回 `draft: true`。
- Playwright（1440×900、390×844）讀回：三張新圖都載入、alt 正確、舊的三個資產不再出現在頁面；`scrollWidth` 等於視窗寬；無頁面 JS 錯誤（agent 網路擋 challenges.cloudflare.com、googletagmanager.com，屬第三方）。截圖存於本次 session scratchpad（不提交二進位）。
- production 未發布、未授權。
- 第二輪（約 06:19 GMT）：上傳 `6b1a4437b31214ff0f9f3cdb`（DSC_2920）、`6b1a4437ec207174d882b0c8`（DSC_1463），S3 201、CDN 200；換 03 第 3 列與便當格第 5 格、改 alt 並讀回。取消 Draft、發布（子網域，`customDomains: []`），輪詢到兩個新資產出現、DSC_1340 資產消失後改回 Draft，再確認 staging 仍 200；最後讀回 `draft: true`。Playwright 1440／390 讀回：新圖載入、alt 正確、舊圖都不在頁面上、無溢出、無頁面 JS 錯誤。production 未發布。
- 使用者同意後 `delete_asset` 刪除 `6b1a40ffd4265697b177b649`（DSC_1340）：`get_asset` 回 404；直接網址 CDN／S3 仍回 200（Webflow 軟刪除），staging HTML 不含此資產。

## 2026-12-10 文案、標題規範與 05 邀請區 staging 讀回

- Designer：改 03 第 3 列 H3 與說明、05 第二段文字；四個 Section Tag 文字 prop；四個 H2 重建為 span（`gradient-headline`、`meetup_phrase`）；03 四個 H3 拿掉 class；四張卡 `meetup_row-no` 加 Icon-! 實例、刪 `meetup_row-no-line`；三張照片 alt；新增 `meetup_invite`（藍底、裝飾層、七片花瓣，玻璃卡移入），刪除 `meetup_next-grid` 與大合照。IX3：四組列進場改寫、`i-fa0b11ac` 改寫、`i-ad560ed7` 刪除，`list_interactions` 讀回本頁 25 組。新增 class `meetup_invite`、`meetup_phrase`；刪除舊 class（清單見 current-state）。`query_elements` 讀回頁面沒有「照護夥伴」「設備展示」與 `meetup_row-no-line`。
- staging 發布兩次（子網域，`customDomains: []`）：
  - 約 06:47 GMT：取消 Draft、發布，輪詢到 4 個 `gradient-headline` span、0 個 `meetup_row-no-line` 後讀回；發現 390 寬 03 標題「會」落單、一張 alt 還寫照護夥伴。頁面保持 `draft: false` 等第二次發布。
  - 約 06:53 GMT：修正後發布，輪詢到 HTML 有 9 個 `meetup_phrase`、沒有舊 alt 後讀回，改回 Draft；`get_page_metadata` 讀回 `draft: true`，staging `/meetup` 仍 HTTP 200。
- Playwright 讀回與效能量測見 design-review；截圖存於本次 session scratchpad（不提交二進位）。
- agent 網路擋掉 challenges.cloudflare.com、googletagmanager.com（第三方）與 production 網域，production 無法從這裡讀取。
- production 未發布、未授權。

## 2026-12-10 05 玻璃花與文案收尾 staging 讀回

- Designer：新增 class `meetup_invite-bloom`、`meetup_invite-petal`（combo `is-1`～`is-12`）與花、十二片花瓣元素（`97460e83` 等）；刪除 05 花瓣扇 `a1038663` 與七片花瓣、03 四個編號元素；改 `meetup_invite` 內距、05 第二段文字、CTA Button 實例 Text prop「一起共襄盛舉」（讀回一致，連結不變）；刪除 class `meetup_row-no-text`。IX3：`i-fa0b11ac` 與四組列進場改寫，`get_interaction` 讀回；`list_interactions` 本頁仍 25 組。
- 頁面 Before `</body>`：`set_page_freeform_code` 寫入 3 秒上限版本，`get_page_freeform_code` 讀回與 repo 檔一致。
- staging 發布兩次（子網域，`customDomains: []`）：
  - 約 07:17 GMT：取消 Draft、發布，輪詢到 HTML 有 `meetup_invite-bloom`、「一起共襄盛舉」、`MAX = 3000`，`meetup_row-no-text` 0 個後改回 Draft（`draft: true` 讀回、staging 200）。讀回發現平板與手機花偏右。
  - 約 07:21 GMT：`meetup_invite-bloom` 改 `left: 50%`＋負 margin 後再取消 Draft、發布，輪詢到共用 CSS 出現 `margin:auto 0 auto -32rem` 後改回 Draft；`get_page_metadata` 讀回 `draft: true`，staging `/meetup` 仍 HTTP 200。
- Playwright 讀回與效能量測見 design-review；截圖存於本次 session scratchpad（不提交二進位）。
- agent 網路擋掉 challenges.cloudflare.com、googletagmanager.com（第三方），與頁面無關。
- production 未發布、未授權。

## 2026-12-10 05 品牌漸層＋玻璃卡片 staging 讀回

- Designer：新增 class `meetup_invite-gradient`、`meetup_invite-tiles`、`meetup_invite-tile`（combo `is-1`～`is-6`）與對應元素；刪除 05 藍底、光、整朵花與十二片花瓣，以及 class `meetup_invite-bloom`、`meetup_invite-petal`；H2 改「一起共襄盛舉」；CTA Button Text prop 改回「加入智齡 LINE 官方帳號」（讀回一致，連結不變）。IX3：`i-fa0b11ac` 改寫（version 6）、新增 `i-16f87fe0`，`get_interaction` 讀回；`list_interactions` 本頁 26 組＋全站 4 組。
- staging 發布約 08:02 GMT（子網域）：取消 Draft、發布，輪詢到漸層 1 個、花 0 個、按鈕文字、玻璃卡 6 張後改回 Draft（`draft: true` 讀回、staging `/meetup` 200）。
- 讀回與效能見 design-review。

## 2026-12-10 網址、名稱與分享資訊；staging 新網址讀回；production 待確認

- 網址：另一個工具（使用者請 ChatGPT）把 slug 改成 `customer-event`、放進 resources 資料夾（parent `6a029bfad88e65b84b9a8e10`），`publishedPath` `/resources/customer-event`。本 repo 的 agent 沒有改 slug。
- `update_page_settings`：名稱、SEO 標題與 description、og:title／og:description（不再複製 SEO）、og:image 資產 `6b1a5e9d96bfff748823e015`；`get_page_metadata` 讀回一致。縮圖由 Playwright 拍 staging Hero（1200×630、裝置像素比 2 縮回 1200 寬），上傳後 CDN 讀回 200、image/jpeg、121,842 bytes。
- 正式發布嘗試：`draft:false`（讀回）後呼叫 `publish_site` 帶 `pageId` 與兩個自訂網域，Webflow 回 400 `Invalid parameter: pageId`，本站方案不支援單頁發布，正式站沒有變動。
- 整站發布會帶上的其他修改（比對 staging 與正式站 HTML、共用 CSS）：導覽「每日每日活動」錯字、`/resources/education`「。。」、媒合平台「媒和」、`/internship` 手機 grid、`/ecosystem/jubo-digital` 頁首 `display: flow-root`（以上見全站稽核紀錄）；`/resources/iot-partners` 廠商申請表換 v2（見 iot-partners 紀錄）；三三分享會第 26 輪排版（`sansan-*`）；未上線草稿用的 `ltc6-*` 樣式與 `.is-y`、`.is-dark` combo（已上線頁面沒有元素使用）。這些在 repo 都記為 Designer 已改、未取得正式發布授權。
- staging 整站發布 08:14:23 GMT（子網域，`customDomains: []`）：輪詢到 `/resources/customer-event` 200 且 HTML 有新縮圖。讀回 `<title>`、description、og:title、og:description、og:image、twitter 標籤都是新值；canonical `https://www.jubo-health.com/resources/customer-event`；`robots: noindex`（排除 sitemap 造成）。四種寬度整頁讀回見 design-review。頁面維持 `draft: false`。
- production 未發布：www／apex lastPublished 仍 `2026-12-09T09:01:33Z`。

## 2026-12-10 production 整站發布

- 使用者：「好，整站發布上正式站」。
- 發布前檢查：頁面 `draft: false`、metadata 讀回一致。網站 `lastUpdated` 08:23:30 晚於上次比對（08:14），所有頁面 `lastUpdated` 都早於 08:14，所以先再發一次 staging（08:24 GMT）比對共用 CSS：`a8d86ed25` → `d320410db`，差異全部是 `ltc6-*`／`section_ltc6-*`（另一個 session 的 ltc 落地頁草稿，頁面仍 Draft；已上線頁面沒有元素使用），沒有其他頁面內容變動。
- `publish_site`（兩個自訂網域＋Webflow 子網域，整站）：第一次 429（每分鐘一次），等待後成功，2026-12-10 08:25:06 GMT。
- 讀回：
  - `https://www.jubo-health.com/resources/customer-event` 200；`<title>`、description、og:title、og:image（新縮圖，CDN 200、121,842 bytes）、canonical 正確；`robots: noindex`（排除 sitemap）。
  - `https://jubo-health.com/resources/customer-event` 301 → www；帶 `?utm_source=welcome-pack&utm_medium=qr` 200。
  - Playwright 1440／768／390／320：無橫向溢出、無頁面錯誤；H2「一起共襄盛舉」、按鈕連 https://lin.ee/Clf7lXr 新分頁、`data-meetup-line-slot` 在；玻璃卡角度與手機隱藏正確；舊元素 0。
  - 正式站與 staging 比對 9 頁（首頁、IoT 設備列表、三三分享會、長照專業成長、媒合平台、實習、智齡數位、公司、本頁）文字與 meta 0 差異；正式站共用 CSS `d320410db` 與 staging 相同；「每日每日」0 個；IoT 頁下載連結為 v2 docx。
- 一併上線的其他修改：全站稽核錯字與實習、智齡數位頁首修正（見稽核與 jubo-digital 紀錄）、IoT 廠商申請表 v2（紀錄在分支 `claude/zealous-mendel-9cs2kg`，不在本分支）、三三分享會第 26 輪排版（見 monthly-sharing）、ltc 草稿用的未使用樣式。

## 2026-12-10 Footer 與長照專業成長頁入口：已整站發布

- 本頁 `main-wrapper` 子節點讀回：Page Gradient BG → 內容包 `d7e20acb-…ed09` → Footer `7d1820e9-c27b-ae06-0e9b-e90243ad4e26`；沒有 Navbar。
- Footer、長照專業成長頁按鈕與 Navbar 還原的讀回見 [導覽部署](../navigation/deployment.md)。
- 預覽：在正式站本頁用 Playwright 插入正式站 Footer HTML（加上新連結）模擬：1440／768／390 無橫向溢出，回頂箭頭區下接 Footer，Footer「資源」欄順序正確。這是模擬，不是 staging。
- 發布：使用者回覆「ok」授權。staging（task `ab759139-73cf-4939-8e1f-13eee322ff15`）先發布，和正式站比對 40 頁，文字差異只有 Footer「客戶見面會」、長照專業成長頁按鈕與本頁 Footer；共用 CSS 另有草稿頁 `weconnectcare` 的 `ltc6-*` 規則，公開頁面都沒用到。production task `31292bbf-2a12-4007-b40a-276f4c39b9ed`，www／apex 2026-12-10 09:38:59 GMT。
- 正式站讀回（[讀回紀錄](../../../custom-code/meetup/2026-12-10-entrances-qa.json)）：本頁 1440／768／390／320 都有 Footer、沒有 Navbar、無橫向溢出、無頁面錯誤，LINE 連結 `data-meetup-line-slot` 還在；Footer「資源」的「客戶見面會」連到本頁；長照專業成長頁按鈕「了解更多客戶見面會」連到本頁。
- 回退：見 [導覽部署](../navigation/deployment.md)「回退」。

## 2026-12-14 打開搜尋收錄：Designer 已改、未發布

- Designer：`update_page_sitemap_status` 把 page `6b17af538b547212ee505c1b` 改成 `includeInSitemap: true`，`get_page_sitemap_status` 讀回 true（原本 false）。
- staging／production：都未發布，兩邊頁面仍是 `<meta name="robots" content="noindex">`。
- 為什麼還沒發布：本站只能整站發布。上次正式發布（2026-12-10 09:38:59 GMT）之後，另一個工作階段在 Designer 直接改了正式頁 `/ai/amy`（i照護 12/22 上線改版：文案、額度卡、SEO、刪除與隱藏元素），那邊的紀錄寫「待審、production 未發布」（分支 `claude/upbeat-goodall-cy54e4`）。現在整站發布會把這些一起推上正式站。首頁 2026-12-11 也有修改，staging 與正式站文字相同，只差共用 CSS。
- 發布後要讀回：`https://www.jubo-health.com/sitemap.xml` 有 `/resources/customer-event`、頁面沒有 robots noindex、title／description／og 不變。
- 回退：`update_page_sitemap_status` 改回 false 後整站發布。
