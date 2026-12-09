# 客戶見面會 Welcome Pack 頁

狀態：**2026-12-09 最新：使用者五段文案、拼貼字型 Hero（散排大字＋玻璃板＋漸層長條＋顆粒）、瑞士切鎖屏卡、六張照片便當格、無 header／footer、JP 同款回頂箭頭；staging 已發布讀回，production 未發布，頁面 Draft、排除 sitemap**。[讀回 IX3](ix3-cards.json)。[設計與驗證](design-review.md)｜[現況](current-state.md)｜[待辦](tasks.md)｜[部署](deployment.md)。

新客戶從 Welcome Pack「03 STAY CONNECTED／客戶見面會」卡片掃 QR，以手機了解活動與現場氣氛。頁面不進全站導覽、不做報名表、不放固定日期、城市、講者或積分；下一場消息透過既有 LINE、Facebook、系統公告。

最新版照使用者提供的文案分五段：Hero（客戶見面會）→ Our Purpose → The Experience（五張卡）→ Our Moments（照片）→ See You Soon（CTA「探索最新活動消息」）。

來源：[活動新聞](https://www.jubo-health.com/news/client-meetup-2026h2)、[教育資源](https://www.jubo-health.com/resources/education)、公司頁／實習頁／通用組展示草稿的原生結構，以及使用者提供的 [原圖資料夾](https://drive.google.com/drive/folders/1ArsftWyCWeWqkXUvXaTt1fZfcOLdmXyz)。[照片索引](photo-manifest.md)。

分支 `claude/elegant-hypatia-15nrwe`，[Draft PR #30](https://github.com/TerrisLiao/jubo-webflow/pull/30)。[本機動態審稿](preview/index.html) 是原生資料讀回後的重建與 GSAP 對照播放器，不是 staging 或 Designer Preview；[IX3 定義](ix3-interactions.json) 保存正式草稿讀回結果。
