# 客戶見面會 Welcome Pack 頁

狀態：**2026-12-09 晚改為漸層玻璃 Hero＋七張滑動故事卡；staging 已發布讀回，production 未發布，頁面 Draft、排除 sitemap**。[讀回 IX3](ix3-cards.json)。[設計與驗證](design-review.md)｜[現況](current-state.md)｜[待辦](tasks.md)｜[部署](deployment.md)。

新客戶從 Welcome Pack「03 STAY CONNECTED／客戶見面會」卡片掃 QR，以手機了解活動與現場氣氛。頁面不進全站導覽、不做報名表、不放固定日期、城市、講者或積分；下一場消息透過既有 LINE、Facebook、系統公告。

最新版照 Google Ads 一般組頁（`/weconnectcare`）的卡片滑動結構，加上使用者提供的毛玻璃漸層參考：Hero 一句話加兩個動作，活動內容一張卡一件事。

來源：[活動新聞](https://www.jubo-health.com/news/client-meetup-2026h2)、[教育資源](https://www.jubo-health.com/resources/education)、公司頁／實習頁／通用組展示草稿的原生結構，以及使用者提供的 [原圖資料夾](https://drive.google.com/drive/folders/1ArsftWyCWeWqkXUvXaTt1fZfcOLdmXyz)。[照片索引](photo-manifest.md)。

分支 `claude/elegant-hypatia-15nrwe`，[Draft PR #30](https://github.com/TerrisLiao/jubo-webflow/pull/30)。[本機動態審稿](preview/index.html) 是原生資料讀回後的重建與 GSAP 對照播放器，不是 staging 或 Designer Preview；[IX3 定義](ix3-interactions.json) 保存正式草稿讀回結果。
