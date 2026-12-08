# 客戶見面會 Welcome Pack 頁

狀態：**照片拼貼、可滑動活動卡片與 10 組 IX3 已套用 `/meetup` 草稿；Draft、排除 sitemap，未 Publish**（2026-12-09；已取得手機版原生 snapshot，Preview mode 已確認）。[設計與驗證](design-review.md)｜[現況](current-state.md)｜[待辦](tasks.md)｜[部署](deployment.md)。

新客戶從 Welcome Pack「03 STAY CONNECTED／客戶見面會」卡片掃 QR，以手機了解活動與現場氣氛。頁面不進全站導覽、不做報名表、不放固定日期、城市、講者或積分；下一場消息透過既有 LINE、Facebook、系統公告。

使用者否決上一輪過於靜態的版本，要求參考官網其他頁面、Mobbin SaaS、更寬留白、swipe 與活動派對感。新版保留置中照片 Hero、開頭無 CTA、北中南與實體活動；五排圖文改橫向活動卡片，加入三張錯落現場照及原生動畫。

來源：[活動新聞](https://www.jubo-health.com/news/client-meetup-2026h2)、[教育資源](https://www.jubo-health.com/resources/education)、公司頁／實習頁／通用組展示草稿的原生結構，以及使用者提供的 [原圖資料夾](https://drive.google.com/drive/folders/1ArsftWyCWeWqkXUvXaTt1fZfcOLdmXyz)。[照片索引](photo-manifest.md)。

分支 `claude/elegant-hypatia-15nrwe`，[Draft PR #30](https://github.com/TerrisLiao/jubo-webflow/pull/30)。[本機動態審稿](preview/index.html) 是原生資料讀回後的重建與 GSAP 對照播放器，不是 staging 或 Designer Preview；[IX3 定義](ix3-interactions.json) 保存正式草稿讀回結果。
