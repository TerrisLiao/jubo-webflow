# 待辦

| 優先級 | 工作 | 驗收條件 | 狀態／證據 |
|---|---|---|---|
| P0 | Terris 在 staging 審 v8.9：`https://jubo-health.webflow.io/ltc-system` | 回覆核可或修改意見 | 待審；2026-12-15 08:52:32 UTC 發布（Terris 授權：「go staging and give me links」），同輪修正分享圖格式（avif → png）與追蹤碼下拉選擇器；curl 與 Playwright 讀回通過，頁面已恢復 Draft |
| P0 | 上線（production）：發布 www.jubo-health.com 與 jubo-health.com | Terris 明確授權；待確認清單處理完或接受 | 待授權；「可以準備上線了」不是發布授權。production 發布會帶上全站其他未發布的變更 |
| P0 | GTM（`GTM-WMQG6WS`）設定 Google Ads 轉換：自訂事件 `generate_lead` 觸發條件、GA4 事件或 Google Ads 轉換代碼 | GTM 預覽模式送出一次測試表單看到代碼觸發；Google Ads 轉換動作狀態正常 | 待 Terris 或 GTM 負責人；頁面端 dataLayer 已就緒（v8.9 footer） |
| P0 | Google Ads 設定最終到達網址尾碼帶 UTM（例 `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={creative}`），最終網址用 `https://www.jubo-health.com/ltc-system` | 點廣告進站後表單的 utm 隱藏欄位有值 | 待 Terris |
| — | v8.9：電子郵件必填、拿掉「想直接聊聊？」、footer 名單追蹤、頁面名稱／slug／SEO／OG、刪除舊頁三個 IX3 | Terris 指示 | 已完成（2026-12-15）：「email一定要有，然後都請他蠻填單 我想要刻意追蹤這個google ad 成效 舊的可以刪除 然後幫我更新這個頁面的slug meta 等等資訊 還有名稱可以準備上線了」。Designer 與頁面設定 MCP 讀回一致；本機預覽 Playwright 通過；未發布 |
| P0 | Terris 在 staging 審 v8.8 預約表單：欄位分兩組（機構資訊、聯絡方式）、選項膠囊、7 個資安與隱私認證標章、桌機兩欄、手機單欄重排 | 回覆核可或修改意見 | 待審；2026-12-15 依回饋拿掉第三組「想先了解什麼」、放上資安頁的認證標章、拿掉所在縣市；Designer 已套用，staging 已發布（02:20:09 UTC），連結與截圖已交付 |
| P0 | 業務確認表單欄位：床數／人數選項、方便來電時段，提交資料多出的欄位（含 5 個 utm 欄位）與通知信；確認「都請他們填單」是否也要職稱、床數、時段必填 | 業務回覆 | 待確認；v8.9 電子郵件已改必填、代表號與 /contact 連結已拿掉；欄位來源見 current-state「v8.8：預約表單」「v8.9：上線準備」 |
| — | v8.8 套用到 Draft 頁並發布 staging：選項膠囊（Radio）、7 個認證標章、placeholder、覆寫舊樣式值、head／footer | Terris 授權 | 已完成（2026-12-15）：Terris 授權「不需要填縣市 現在這一版差不多了 放不到staging 然後給我連接我檢查」。僅 webflow.io，頁面已恢復 Draft；第一次發布（02:18:11 UTC）後發現 5 個文字欄位 label 的 for 是空的，補上後同輪重發（02:20:09 UTC），curl 與 Playwright 讀回通過 |
| P0 | Terris 審 v8.7（含 v8.5）：手機首屏文案在上、真實系統畫面卡片牆在下與三個數字；Jubo AI 方格動畫；IoT 卡（logo 方格、40+ 家、查看 IoT 設備列表按鈕）；App／安心寶通知小卡；機構類型官網切換鈕；手機數字卡與 02～04 間距 | 回覆核可或修改意見 | 待審；Designer 已套用、staging 已發布（2026-12-14 09:14:37 UTC）；staging 手機截圖已交付。2026-12-15 Terris 回饋表單內容不夠、手機表單不好看 → v8.8 預覽 |
| — | 發布 v8.7 到 staging | Terris 明確授權 | 已完成（2026-12-14）：Terris 授權「okay go staging」。僅 webflow.io，頁面已恢復 Draft；第一次發布（09:10:04）後發現 IoT 按鈕空格不見，改成不換行空格後同輪重發（09:14:37），Playwright 讀回通過 |
| P0 | 確認 IoT 卡露出 8 家合作廠商 logo 與「40+ 家」寫法 | 負責人確認廠商同意、家數正確 | 待確認；logo 取自官網 IoT 合作夥伴頁，清單見 current-state |
| P0 | 確認手機首屏卡片牆的 8 張系統畫面可以用在廣告頁 | 負責人確認，或換成新截圖 | 待確認；都是官網既有素材，內含示意住民與數值 |
| — | v8.5：Jubo AI 卡、IoT 併入 bento、通知小卡動畫、手機數字卡、官網切換鈕、手機 02～04 | 先做預覽，再套用到 Draft | 已完成（2026-12-14）：預覽 `2961c18`～`5144e4b`，隨 v8.7 套用並上 staging |
| — | v8.6：手機首屏放大真實畫面 | — | 不需要：被 v8.7 取代，沒有套用 |
| — | v8.7：研究 SaaS 首頁手機版，做三個方向給 Terris 挑 | Terris 選定後套用 | 已完成（2026-12-14）：Terris 選 C（「C的排版不錯看」），預覽 `94e2bc2`，已套用並上 staging |
| — | Terris 審 v8.4 手機首屏：Linktree 式 SaaS 歡迎頁（標誌置中、微傾的 Jubo App 手機加家屬血壓卡、文案置中、滿寬底部按鈕，捲動後由底部浮動按鈕接手）；雙環與機構小卡在手機收起 | 回覆核可或修改意見 | 已回饋（2026-12-14）：Terris 要求重做首屏大圖（「你選的大圖有點醜」），經 v8.5、v8.6 定案為 v8.7 的卡片牆 |
| — | 發布 v8.4 到 staging 並給 Terris 連結 | Terris 明確授權 | 已完成（2026-12-14）：Terris 授權「go staging and give me links」。07:34:58 UTC 發布，僅 webflow.io，頁面已恢復 Draft；第一次發布後發現手機數字膠囊漏隱藏，補上後同輪重發，Playwright 讀回通過 |
| P2 | 本機預覽改引用目前的 shared CSS，或補上 01 主卡的覆寫 | 預覽 01 主卡的產品畫面正常顯示，和 staging 一致 | 未做；預覽引用舊版 shared CSS（`2e089b1f8`），主卡畫面在預覽寬度是 0；staging 正常（2026-12-14 比對發現） |
| — | v8.4 手機版首屏：滿版、有自己的設計與風格，和桌機區隔 | 先做本機預覽並截圖給 Terris，再套用到 Draft；不發布 | 已完成（2026-12-14）：依 Terris 補充的「參考 app 設計」「像 Linktree 那麼乾淨、有一些 UI、SaaS 風格」定案，預覽與 Draft 都已更新，見 current-state 的 v8.4 異動 |
| P0 | Terris 審 v8.3：官網 section header 與 Section Tag、官網 Stats 數字卡、官網 testimonial 疊卡（3 則）、SVG 市佔環、新辦公室照、戴耳機麥克風的顧問照、教育平台 logo 位置 | 回覆核可或修改意見 | 待審；Designer 已套用（2026-12-14），已隨 v8.4 上 staging；預覽截圖已交付 |
| — | 發布 v8.3 到 staging | Terris 明確授權 | 不需要單獨發布：已隨 v8.4 上 staging（2026-12-14） |
| — | 提供卓越教育平台正式 logo（SVG 或透明 PNG），或允許沙箱連到教育平台網站 | logo 換掉佔位，Webflow 讀回 | 已完成（2026-12-15，v8.10）：環境允許 `www.potec.tw` 後取得官網 logo，去背上傳為 asset `6b21029fa2a4688de9ae60ea`，Draft 頁已套用並讀回；未發布 |
| — | Terris 審 v8.10 教育平台 logo（卓越教育中心圖示加字樣） | 回覆核可或修改意見；要上 staging 需另外授權 | 已處理（2026-12-15）：Terris 確認名稱用「卓越教育中心」並授權 staging |
| — | 發布 v8.10 到 staging 並給 Terris 連結 | Terris 明確授權 | 已完成（2026-12-15）：「用卓越教育中心 go staging and give me links」。09:12:12 UTC 發布，僅 webflow.io，已恢復 Draft；同時帶上 Terris 用 ChatGPT 改寫的文案 |
| P0 | Terris 審 v8.10 staging（教育平台 logo、ChatGPT 改寫後的全頁文案） | 回覆核可或修改意見；production 另外授權 | 待審；連結與截圖已交付 |
| P2 | 審稿附註依 v8.10 文案更新引用句 | 附註與頁面文字一致 | 未做；頁面本體已同步，附註仍引用部分舊句 |
| P0 | 確認「真人專屬顧問」卡的顧問照（/internship 輪播圖，asset `6a41d65aaec03e8e4d9ec33b`）是真人照片 | 負責人確認可用在廣告頁，或換成真人照片 | 待確認；Terris 指定這張，但檔名是「ChatGPT Image Jun 26, 2026…」，可能是 AI 生成 |
| — | Terris 從 Jubo AI 卡四個設計選項（A 置中直式、B 橫式、C 光暈、D 左對齊）挑一個 | Terris 選定後套用到 Webflow Draft 頁，MCP 讀回一致 | 已處理（2026-12-14，v8.5）：依「logo可以大一點 文字小一點」放大標誌、縮小字標並加方格動畫，已套用並上 staging；四個選項頁保留作參考 |
| — | Terris 審 v8.2：首屏機構小卡改回官網機構圖示並加上「住宿型／日照型／居服型」、主卡三個游標來回點擊的循環、Jubo AI 標誌（N.Copilot 幾何圖形在「Jubo AI」字樣上方）與標題 | 回覆核可或修改意見 | 已回饋（2026-12-14）：Terris 要求 eyebrow、數字、客戶見證改用官網設計，換辦公室與顧問照片，市佔環更精細，教育平台加 logo，做 v8.3。小卡、游標、Jubo AI 標誌沒有另外提出修改 |
| — | 發布 v8.2 到 staging | Terris 明確授權 | 不需要：被 v8.3 取代，v8.2 沒有發布 |
| P0 | 確認 Jubo AI 標誌下方「Jubo AI」字樣的寫法（目前 Jubo 字標青綠＋漸層「AI」），或提供正式的 Jubo AI 直式標誌檔 | 負責人確認，或換成正式檔 | 待確認；上方標誌已依 Terris 指定改用 N.Copilot 幾何圖形（2026-12-14） |
| — | Terris 審 v8.1：捲動延遲修正、首屏拿掉下方資訊列、IoT 改成四類設備卡並寫出廠商與產品名稱 | 回覆核可或修改意見；在 staging 實際捲動確認不再延遲 | 已回饋（2026-12-14）：Terris 要求機構小卡改回圖示、游標來回點擊、改用 Jubo AI 標誌，做 v8.2。捲動延遲在實機是否解決，Terris 沒有另外回覆 |
| — | 發布 v8.1 到 staging，確認捲動不再延遲 | Terris 明確授權；staging 上滾輪捲動畫面即時跟上 | 已完成（2026-12-11）：06:09:06 UTC 發布，僅 webflow.io，頁面已恢復 Draft；第一版捲動修正在 staging 無效，改 head code 後同輪重發，Playwright 量測落差 0 |
| — | 確認 IoT 設備卡列出的 16 項廠商與產品 | 負責人確認挑選合適，廠商同意在廣告頁露出名稱 | 不需要：v8.5 拿掉 16 項設備清單，改成 IoT 卡的 8 家 logo（見上方 P0） |
| P1 | 評估全站 Page Gradient BG 的捲動成本（其他頁面） | 決定是否改成靜態或較輕的做法 | 建議；不在本專案範圍。本頁量測：v8 每格約 91ms，隱藏後約 17ms；首頁約 105ms → 20ms（沙箱無 GPU） |
| — | Terris 審 v8：首屏雙環用回來、首屏淺色品牌漸層、01 功能卡改成上方畫面 | 回覆核可或修改意見 | 已完成（2026-12-10）：Terris 反映捲動嚴重延遲、首屏資訊太多、IoT 要有明確名稱，做 v8.1 |
| — | 發布 v8 到 staging 並給 Terris 連結 | Terris 明確授權 | 已完成（2026-12-10）：10:58 UTC 發布，僅 webflow.io，頁面已恢復 Draft；這次沒有錄影 |
| P0 | 確認 01 的示意內容：IoT 量測面板數值、Jubo AI 提問框文字、主卡游標名牌與點擊位置（v8.2） | 負責人確認可以這樣呈現，或換成真實產品畫面 | 待確認 |
| — | Terris 審 v7.1：淺色版面、見證卡、手機單一按鈕、N.Copilot 標誌、服務 bento、照片 | 回覆核可或修改意見 | 已完成（2026-12-10）：Terris 要求環圈用回來、首屏換色、功能卡改上方畫面，做 v8 |
| — | 發布 v7.1 到 staging 並錄影給 Terris 看 | Terris 明確授權 | 已完成（2026-12-10）：09:08 UTC 發布，僅 webflow.io，頁面已恢復 Draft；桌機 89 秒、手機 110 秒影片已交付 |
| — | Terris 看 v7.1 錄影，回覆整體設計意見 | 回覆核可或修改意見 | 已完成（2026-12-10）：回饋見「Terris 審 v7.1」那一列，做 v8 |
| P0 | 確認顧問照片 IMG_5168（/internship）中的顧問同意用在廣告頁 | 本人同意，或改用其他真實照片 | 待確認 |
| — | 換掉「真人專屬顧問」服務卡的 AI 示意圖（/contact 的顧問諮詢圖） | 換成真實的團隊照片 | 已換（2026-12-14，v8.3）：改用 Terris 指定的 /internship 戴耳機麥克風顧問照；是否為真人照片見上方 P0 |
| — | 手機首屏的 App 畫面換成較新的直式截圖（目前是 Hi 居服 APP 2022-03-25 的畫面） | 新截圖上傳素材庫並換掉裁切來源 | 不需要：v8.7 拿掉 v8.4 的手機畫面，改成卡片牆（見上方 P0） |
| P1 | 每月線上講座卡換成不帶日期的三三分享會主視覺 | 卡片圖片不含特定日期 | 待素材；目前用 EP23 封面（asset `6b0e60cc6d6938be626a9b09`） |
| P0 | 手動刪除舊頁「【待刪除】Google Ad 廣告 Landing Page（v4 舊版）」（`weconnectcare-v4-old`，Page ID `6b175d6e…`） | 頁面列表中已不存在；新頁不受影響 | 已完成（2026-12-14 確認）：list_pages 共 69 頁，沒有這頁；get_page_metadata 回 404；現行頁正常 |
| — | 舊頁刪除後，檢查並刪除舊頁專用的三個 IX3：`i-c0aa029d`、`i-c30771ab`、`i-f20c49ed` | Interactions 列表中已不存在 | 已完成（2026-12-15）：Terris「舊的可以刪除」，三個都回 deleted:true。2026-12-14 曾被工作環境的權限檢查擋下 |
| P0 | 在 Designer 確認機構類型下拉的 5 個選項 | 選項為請選擇機構類型／住宿型機構／日間照顧中心／居家服務單位／其他；分頁 CTA 帶入正常 | 待 Designer；API 讀不到 option |
| P0 | 統一機構數 2,800+ 或 2,700 | 行銷／產品負責人確認，全站一致 | 待確認；v6 用 2,800+；見 reference/v5-數據來源.md |
| P0 | 取得「交班 +50%」「改善報告 −90%」的依據或改寫 | PM 提供量測方式，或改為不含數字的說法 | 待確認；頁上已註明「實際成效依機構流程與使用方式而異」 |
| P0 | 確認市佔註腳寫法（年份、統計方式） | 負責人確認 | 待確認 |
| — | 取得顧問張麗君同意，在廣告頁放上姓名與經歷 | — | 不需要：v7 已拿掉名片 |
| P0 | 確認創辦人引言改成兩行後的斷句 | 負責人確認 | 待確認 |
| P0 | 確認個資同意文案與隱私權政策連結 | 有負責人確認 | 待確認 |
| — | Terris 看 v6 桌機／手機錄影，回覆整體設計意見 | 回覆核可或修改意見 | 已完成（2026-12-10）：Terris 回饋後做 v7 |
| P0 | 發布 production | Terris 明確授權後才發布；發布前需先取消 Draft、改掉 SEO title 的「草稿，請勿發布」 | 未授權，未發布 |
| — | 發布 staging | Terris 授權 | 已完成（2026-12-10，僅 webflow.io；頁面已恢復 Draft） |
| P0 | 在 Designer 清掉聯絡人、聯絡電話的預設 placeholder「Example Text」（或改成「你的稱呼／手機或市話」；機構名稱可加「例：○○護理之家」） | staging 與 Designer 都不再顯示「Example Text」 | 待 Designer；API 不能設定 `placeholder`；2026-12-10 staging 截圖發現 |
| P1 | 在 staging 測試頁面 script：分頁切換與鍵盤操作、CTA 帶入機構類型、數字跳動、市佔環、跑馬燈、sticky 隱藏 | staging 截圖正常，console 沒有頁面 script 錯誤 | 大部分完成（2026-12-10）：staging 沒有 script 錯誤；分頁點選、市佔環、數字跳動、跑馬燈、手機 sticky 在錄影中逐格檢查正常；鍵盤操作與 CTA 帶入機構類型未測 |
| P1 | 在 staging 實際送出一次表單 | 送出成功，Webflow 表單後台收到；通知信正常 | 未測；需決定用哪組測試資料 |
| P1 | v6 依 Terris 指定的 Section Flow 在新 Draft 頁建置 | Data API 讀回一致；仍為 Draft | 已完成（2026-12-10，Data API 讀回） |
| P1 | v7／v7.1 套用到同一個 Draft 頁：樣式、元素、圖片、CTA 文字、頁面自訂碼，刪除不再使用的 v6 class | MCP 讀回一致；仍為 Draft | 已完成（2026-12-10）；Designer 快照與四個斷點未目視 |
| P1 | v8 套用到同一個 Draft 頁：首屏雙環與漸層、01 的 5 張功能卡、產品畫面 asset 與替代文字、head code，刪除不再使用的 8 個 class | MCP 讀回一致；仍為 Draft | 已完成（2026-12-10）；Designer 快照與四個斷點未目視 |
| P1 | v8.3 套用到同一個 Draft 頁：section header 與 Section Tag、Stats 元件、testimonial 疊卡、SVG 市佔環、照片、教育平台 logo 位置、head／footer code，刪除 34 個舊 class 與 2 個 inline combo | MCP 讀回一致；仍為 Draft | 已完成（2026-12-14）；Designer 快照逾時，四個斷點未目視 |
| P1 | v8.2 套用到同一個 Draft 頁：機構小卡圖示與文字、Jubo AI 標誌與文字、head code 游標循環，刪除 `ltc6-product_logo` | MCP 讀回一致；仍為 Draft | 已完成（2026-12-14）；Designer 快照與四個斷點未目視 |
| P1 | v8.1 套用到同一個 Draft 頁：刪除首屏服務列與 IoT 跑馬燈、插入 IoT 設備卡、斷點樣式、head code、刪除 18 個 class | MCP 讀回一致；仍為 Draft | 已完成（2026-12-10）；Designer 快照與四個斷點未目視 |
| P1 | 在 Designer 目視 v8.7 四個斷點 | 桌機、平板、手機橫／直都正常；Stats 卡、見證疊卡、top-switcher、Glass Button 和官網一致 | 待 Designer；v8.3 起元素快照逾時；staging 已用 Playwright 看過五種裝置 |
| P1 | 表單：機構類型選項、送出鈕 | 不使用 /contact | 已完成（2026-12-10）；選項待 Designer 目視 |
| P2 | Designer「Clean up」未使用的 class：舊頁刪除後 v4 的 `ltc-demo*`、`ltc-hero2*`、`ltc-pick*` 等，以及 v4 之前的 `ltc-demo-old_*` | 未使用 class 已清除；資安頁 `is-current` 不受影響 | 舊頁已刪除，可以進行；先清掉上面三個 IX3（Flow 流動背景引用 `ltc-hero_blob-*`、`ltc-flow_*`、`ltc-demo_ribbon`） |
| — | v5 審核、v5 在 Webflow 重建 | — | 被 v6 取代 |
