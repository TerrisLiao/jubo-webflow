# 審稿用靜態提案

本目錄不是網站 build，也不是 Webflow Embed。`index.html` 引用原站公開 CSS、Logo SVG 和 Webflow Assets，`proposal.css` 僅說明要以原生 Designer class 落實的單頁排版。

本機檢視：從本目錄執行 `python -m http.server 3000 --bind 0.0.0.0`，開 `/`。需要連線至原站 CSS、字體與圖片 CDN。沒有新增依賴。不要將 CSS 整段寫進 production custom code。

版面、元件對照、來源與驗證限制見 [設計審查](../design-review.md)。圖片與檢查輸出是可重建產物，不提交 Git。
