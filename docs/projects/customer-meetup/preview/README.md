# Webflow 草稿讀回審稿

`index.html` 與 `proposal.css` 依 2026-12-08 最終 MCP 元素樹及四斷點 style 重建，引用原站公開 CSS、Logo 與 Webflow Assets。它不是網站 build、Webflow Embed、staging 或原生 Designer Preview，不要貼進網站 custom code。

本機可執行 `python -m http.server 3000 --bind 0.0.0.0`，開 `/`；需要連線至原站 CSS、字體及圖片 CDN，沒有新增依賴。只有審稿檔案的 robots meta；不要誤認正式 Webflow 已設定 noindex。

共用 Global Style／Cookies／Page Gradient BG 僅保留註解，不模擬執行；CTA 依原實例文字與網址顯示靜態按鈕。截圖及 checks.json 為可重建產物，不提交 Git。[完整驗證與限制](../design-review.md)。
