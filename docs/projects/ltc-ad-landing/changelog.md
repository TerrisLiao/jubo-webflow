# 變更歷程

按日期記錄範圍、結果與驗證，連結詳細稽核／研究；同步更新 current-state、tasks、deployment。

- 2026-12-08：接手 openbot 交接；比對 4 個 Mobbin 參考（Ease `a52a1f9a`、`062cf0bb`、`6695790f`，Function `2a0a617b`）；完成手機預覽與七項定義、元件對照，待 Terris 確認。Webflow 未變更。
- 2026-12-08：Terris 核可預覽並追加 Wrapped／資安頁動畫方向。v2 預覽完成；Draft 頁重建：移除舊骨架，以 WHTML 插入 7 區塊、換成 Section Tag／CTA Button 實例、既有表單移入新卡片、圖片綁 asset（松柏故事圖新上傳）、修正 box-shadow 被收斂成單一 Variable 的問題、加頁尾 script 與 4 個 IX3。頁面仍為 Draft，未發布。
- 2026-12-08：依 Terris 回饋做 v3。Draft 頁換上新 hero（實景照片輪播＋玻璃卡）與新故事區（緞帶開場卡、5 則新客戶故事、數字儀表卡、預約結尾卡）與影片 modal；佔位換成 Section Tag／CTA Button；處理 builder 產生的 `-1` 重複 class（新 class 取回原名，舊 class 改名 `ltc-demo-old_*`）；誤改到資安頁 `is-current` 後已立即還原（同 id，未影響元素）；更新頁尾 script 與 IX3（刪除舊故事卡 interaction）。DOM id 寫入遇同步衝突，script 加 fallback。頁面仍為 Draft，未發布。
- 2026-12-08：依 Terris 回饋做 v4 本機預覽（Webflow 尚未改）。Hero 改為滿版流動漸層＋置中文字（理念、服務三項）；機構選擇移到 hero 下方，改用 Webflow 原生 Tabs，Designer 預覽不需自訂程式碼也能切換；客戶故事配色改成靛藍、長春花藍、淡紫、玫瑰、蜜桃色系（不用綠），背景改成流動動畫；數字卡拿掉無意義的儀表盤，改成數字逐一跳動；新增「Jubo 的初衷」釘選滿版區（創辦人已核可的經歷文案＋Terris 提供的「長輩尊嚴、家人安心、照護輕省」）。預覽：`preview/mobile-preview.html`。
- 2026-12-09：v4 在 Webflow Draft 頁重建，並修正全頁文案。Hero 改回 Jubo 品牌青綠主色，紫色只做點綴色塊；文字依序為標籤、H1「找到適合機構的長照系統」、理念、說明、CTA、三項服務。機構選擇改用 Webflow 原生 Tabs（3 個 tab＋3 個 pane，綁既有 asset），目前 tab 外觀用一段 HtmlEmbed `<style>`。客戶故事開場卡改為長春花藍／玫瑰／蜜桃色系，背景用 IX3 流動循環；儀表盤改為數字清單（超過 2,700 家／約 33 萬名／超過 30 億筆，依 2026 對外數據）。新增「Jubo 的初衷」區（`#origin`），三個價值依官方順序「長輩尊嚴｜照護輕省｜家人安心」。「智齡是誰」改寫為 AI、雲端 SaaS、IoT 與真人顧問服務。頁尾 script 換成 v4（約 6.9 KB）；IX3 Hero 進場重新指向新元素，Flow 流動背景改名並加入 hero、故事與緞帶目標。DOM id 仍寫不進去，改用帶 `domId` 的錨點 div（`#top`、`#scenarios`、`#origin`）。頁面仍為 Draft，未發布。
- 2026-12-10：依 Terris 提供的五張資料視覺參考與客戶見面會頁風格，重新構想 v5 本機預覽（Webflow 未改）。七個區塊：首屏（滿版青綠、H1「把文書時間，還給照護」、軌道上的玻璃數字膠囊）、省下的時間（松柏日照核銷 2–3 天 → 1 天、交班 +50%、改善報告 −90%）、一次紀錄（紀錄→交班→核銷→評鑑循環環＋三種機構卡）、三層平台（Jubo AI／照護管理系統／IoT 圓盤）、IoT 串接（40+ 家廠商、60 項產品、設備跑馬燈、量測到交班四步）、機構的選擇（居服 65%／日照 46%／住宿 44%、2,800+／33 萬+／30 億+／95%、見證跑馬燈）、預約表單（照片＋玻璃卡、三步驟、ISO 認證）。數字出處整理於 `reference/v5-數據來源.md`。驗證：8 種寬度無錯誤、無橫向捲動，reduced-motion 正常，首屏對比修正後副標 ≥4.6:1。分支 `claude/exciting-bohr-1id5px`（由 `claude/relaxed-euler-hmfbm0` fast-forward）。
- 2026-12-10：依 Terris 指示重新架構 v6，在新的 Webflow Draft 頁建置，未發布。
  - Section Flow 由 Terris 指定：首屏「把時間／還給照顧」（白色 logo、四項服務、數字膠囊）→ 01 產品（五格 bento、導入後數字、IoT 跑馬燈）→ 02 機構類型（住宿／日照／居服分頁，含市佔環與常用模組）→ 03 認識智齡（台大起源、110+ 位夥伴、四項強項、創辦人引言）→ 04 顧問團隊（導入三階段、秉心三則引言）→ 05 服務（六項服務、卓越教育平台）→ 06 預約。
  - 標題全部兩行、不用逗號。版型參考 Mobbin（Ease、Headspace、Beside、Customer.io、Mistral、Intercom、Cake、Slash、Superhuman、Contractbook）。本機預覽：`preview/v6-preview.html`。
  - Webflow：新頁 `6b1a402d93e96b9d3e8d9012` 以 WHTML 插入 9 個區塊。builder 漏建的 5 個 combo（4 個 `is-dark`、`ltc6-book_field.is-full`）改用 style tool 補建。14 張圖已綁 asset，5 個 CTA Button 實例的連結都是 `#book-demo`。
  - 表單：v4 原有 Form 移入預約卡，換成 `ltc6-book_*` 外觀，並重建機構類型下拉（`org-type`）、送出鈕、成功與失敗訊息。頁面 head／footer 加上 v6 自訂碼。
  - 舊頁 `6b175d6e…` 原本已被改名為 slug `weconnectcare`。現在改成「【待刪除】…（v4 舊版）」，slug `weconnectcare-v4-old`，原標題與 slug 移給新頁。Data API 不能刪頁，待手動刪除。
  - 驗證：Data API 讀回元素樹、combo、狀態、圖片、CTA 連結、表單設定、頁面 metadata（兩頁皆 draft:true）與自訂碼；本機 1440／390 截圖目視通過。Designer 未連線，沒有快照；select 選項與 script 在 Webflow 中的行為未驗證。
- 2026-12-10：依 Terris 授權發布 staging，並錄製桌機與手機的慢速捲動影片。
  - 發布：新頁取消 Draft，只發布 `jubo-health.webflow.io`，之後恢復 Draft。兩個正式網域的 lastPublished 沒變（2026-12-09 09:01 UTC），正式網址仍是 404。
  - 錄影：桌機 1440×900 與 iPhone 13（輸出 780×1328），30fps 逐格錄製；逐段停留，機構類型分頁依序點日照、居服。錄製時擋掉分析請求，Cookie 橫幅只藏起來不按同意。影片檔不進 repo。
  - 交付：桌機影片 81 秒（1440×900）、手機影片 103 秒（780×1328），以及兩種寬度的整頁截圖。逐格檢查沒有跳格，手機三段接縫平順。截圖發現聯絡人、聯絡電話仍顯示 Webflow 預設 placeholder「Example Text」，已列為待辦。
- 2026-12-10：依 Terris 對 v6 錄影的回饋做 v7，先在本機預覽（commit `7f39743`），再套用到同一個 Draft 頁。沒有發布。
  - 版面：除頁尾外全部改白色或淺色底；拿掉背景漸層球、光暈、顆粒、環圈；03 認識智齡改淺色。首屏 logo 改青綠色，H1 第二行用 `gradient-headline`。
  - 產品：Jubo AI 卡放 N.Copilot 標誌；App／LINE／IoT 圓點只留漸層色並緩慢流動。機構類型分頁按鈕改成簡單的淺色樣式。
  - 見證：04 加入「機構夥伴怎麼說」跑馬燈，共 7 則（v5 四則＋秉心三則）；拿掉張麗君名片與三欄引言卡。
  - 服務：六張卡改成資安頁 Bento 式，上半照片、下半文字。
  - 手機：只留一顆按鈕，sticky 改成單一浮動按鈕；產品 chips、機構常用模組隱藏；bento 與強項卡改左右滑。
  - v7.1 照片更正：見面會照片只留在「實體客戶見面會」卡（v6 的 03、04、教育平台都用了見面會照片）；v7 預覽一度用的 AI 顧問示意圖與工程師開會照也換掉；04 顧問照換成 /internship 的 IMG_5168（顧問拿麥克風講解長照服務體系）；03 換成 /company 辦公室照「正式成立」；教育平台改用照護人員照。
  - Webflow：新建 19 個 class、更新 101 筆樣式；移除 v6 舊元素並以 WHTML 插入 N.Copilot 標誌、新 H1、見證區與 6 張服務卡；6 張服務卡圖片綁 asset（EP23 封面已在素材庫，同檔案 asset `6b0e60cc6d6938be626a9b09`，不必重傳）；設定替代文字；首屏與 sticky CTA 文字改「預約系統展示」；頁面 head／footer 自訂碼換成 v7；刪除 42 個不再使用的 v6 class。
  - 驗證：MCP 讀回圖片 asset、替代文字、CTA 文字、樣式與自訂碼一致；本機 1440／390 截圖目視通過。Designer 連線斷斷續續，元素快照失敗，四個斷點沒有在 Designer 目視。
- 2026-12-10：依 Terris 授權把 v7.1 發布到 staging，並錄製桌機與手機慢速捲動影片。
  - 發布：09:08:37 UTC，只發布 `jubo-health.webflow.io`；頁面取消 Draft 約 5 秒後恢復 Draft。兩個正式網域的 lastPublished 仍是 08:25:06 UTC（那次不是這次工作），正式網址仍是 404。
  - staging 讀回：頁面 script 沒有錯誤；5 個 CTA 文字正確；見證卡 14 張（含複製）；手機強項卡與服務卡可左右滑，沒有橫向溢出。
  - 錄影：沿用 v6 的逐格錄製（30fps，擋掉分析請求，Cookie 橫幅只藏起來）。v7 多停 5 秒在見證跑馬燈；手機示範強項卡與服務卡左右滑，錄影時暫停 scroll-snap 才能平順滑動。桌機 88.9 秒（1440×900），手機 110.4 秒（780×1328，三段平行錄製後合併）。逐格差異檢查沒有跳格，兩個接縫平順。影片檔不進 repo。
  - 目視：手機的浮動按鈕沒有外框，捲動時會短暫蓋住下面的文字；表單的「Example Text」佔位字仍在（Designer 待辦）。
- 2026-12-10：依 Terris 對 v7.1 的回饋做 v8，先在本機預覽（commit `26f39f7`），再套用到同一個 Draft 頁。沒有發布，staging 仍是 v7.1。
  - 首屏：v6 的環型設計用回來，改成淺色玻璃雙環，進場時放大浮現；底色換成青綠 → 長春花藍 → 淡紫的淺色漸層，和其他區塊稍微不同。
  - 01 產品：依 Terris 提供的兩張功能卡參考，5 張卡都改成白卡，上方漸層畫面、下方標題與說明，取代漸層小圓點。主卡放 System-UI-02 系統畫面與三個游標名牌（護理師／社工／照服員），標題改「住宿・日照・居服，三套專屬系統」；Jubo AI 放 N.Copilot 標誌、發光提問框與三個 AI 標籤；行動 App 放 Hi 居服 App 畫面；智齡安心寶放家屬 LINE 血壓趨勢；IoT 放玻璃量測面板（數值是示意）。桌機主卡跨 4 欄、Jubo AI 跨 2 欄，第二排三張各 2 欄；手機單欄。
  - Webflow：插入首屏雙環與 5 張新卡，移除舊的 5 張卡；N.Copilot 標誌移進 Jubo AI 卡；更新首屏底色與產品卡樣式，補平板、手機斷點；3 張產品畫面綁站內既有 asset 並改寫替代文字（WHTML 插入時沒帶 asset，App、LINE 兩張也漏了 class，已補上）；頁面 head code 換成 v8；刪除 8 個不再使用的 class。
  - 驗證：MCP 讀回元素、class、asset、替代文字、樣式與 head code 一致；本機 1440／820／390 截圖目視通過，桌機與手機截圖已交付。Designer 元素快照仍失敗，四個斷點沒有在 Designer 目視；Webflow 實際輸出沒有看過（未發布）。
