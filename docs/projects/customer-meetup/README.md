# 客戶見面會 Welcome Pack 頁

狀態：**2026-12-10 最新：網址與分享資訊定案、05 改品牌漸層＋玻璃卡片。網址被另一個工具改成 `/resources/customer-event`（之後不再改，QR 用這個）；頁面名稱、SEO 標題、meta description、分享標題與 1200×630 分享縮圖已更新；05 拿掉玻璃花，改成 Jubo 品牌色漸層加六張裁切的玻璃卡片（圓角卡、方塊、圓、膠囊，前後兩層捲動視差）；05 H2 改「一起共襄盛舉」、按鈕改回「加入智齡 LINE 官方帳號」。staging 與 production 已發布讀回（production 2026-12-10 08:25:06 GMT，整站發布），頁面非 Draft、仍排除 sitemap。前一輪：05 玻璃花綻放＋文案收尾（CTA 按鈕改「一起共襄盛舉」；05 的花瓣扇換成十二片玻璃花瓣圍成的整朵花，進場時花瓣長出、整朵轉正，和 Hero 同風格但不同設計，花瓣不用毛玻璃；03 卡片刪掉 01～04 編號只留 icon 與標題；開場鎖捲動最多 3 秒）。前一輪：文案與標題規範（03 改「IoT 合作廠商進駐」；Section Tag 拿掉編號；標題改用官網 h2／h3 樣式與全站漸層字；照護夥伴改智齡夥伴；03 卡片加漸層驚嘆號 icon；05 不再放重複大合照，改成像 Hero 的青色邀請區「等你來見面會！」；刪除舊 class）。前一輪：依使用者要求從 Drive 換三張照片（03 IoT 廠商改 QSHION 攤位、便當格智齡人員改 DSC_1463、直式格子的頒獎照改成扭蛋機）。同日前一輪：整頁改成一條連續漸層（拿掉 03 灰底與 05 白底，Hero 底部加一層霧接到下方，每區各有一層淡青／紫的流動光，捲動時緩緩位移），動畫加多加細（標題 Tag 彈出、H2 上浮、卡內文字依序進場、編號短線畫出、照片框與相簿照片捲動視差、Hero 文字捲出時上移淡出）。之前：滿版花瓣扇形 Hero（一個螢幕高、置中；開場暫停捲動，藍底升起 → 文字跳出 → 玻璃花瓣一片片慢慢翻起；標題後方是 Jubo 品牌色（藍、紫、淡青）漸層光加細顆粒；晶透示意第 04 款；底色 Jubo 主色 #00b2c0、白色英文 Jubo Logo 置中在標題正上方、文字全部置中）、使用者第三版文案、下方 B 版「左右交錯」（照片＋白色毛玻璃卡左右交錯，03 改四列；eyebrow 上方的花瓣細線標記已依使用者要求刪除）、六張照片便當格、無 header／footer、JP 同款回頂箭頭；staging 已發布讀回，production 未發布，頁面 Draft、排除 sitemap**。[讀回 IX3](ix3-cards.json)。[設計與驗證](design-review.md)｜[現況](current-state.md)｜[待辦](tasks.md)｜[部署](deployment.md)。

新客戶從 Welcome Pack「03 STAY CONNECTED／客戶見面會」卡片掃 QR，以手機了解活動與現場氣氛。頁面不進全站導覽、不做報名表、不放固定日期、城市、講者或積分；下一場消息透過既有 LINE、Facebook、系統公告。

最新版照使用者第三版文案分五段：Hero（客戶見面會）→ 02 活動初衷 → 03 活動內容（四列照片＋玻璃卡）→ 04 活動回顧（照片）→ 05 最新活動資訊（H2「一起共襄盛舉」，按鈕「加入智齡 LINE 官方帳號」連智齡官方 LINE）。

來源：[活動新聞](https://www.jubo-health.com/news/client-meetup-2026h2)、[教育資源](https://www.jubo-health.com/resources/education)、公司頁／實習頁／通用組展示草稿的原生結構，以及使用者提供的 [原圖資料夾](https://drive.google.com/drive/folders/1ArsftWyCWeWqkXUvXaTt1fZfcOLdmXyz)。[照片索引](photo-manifest.md)。

分支 `claude/elegant-hypatia-15nrwe`，[Draft PR #30](https://github.com/TerrisLiao/jubo-webflow/pull/30)。[本機動態審稿](preview/index.html) 是原生資料讀回後的重建與 GSAP 對照播放器，不是 staging 或 Designer Preview；[IX3 定義](ix3-interactions.json) 保存正式草稿讀回結果。
