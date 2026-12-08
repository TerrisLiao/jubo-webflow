# Webflow 草稿讀回與動態對照

`index.html`、`proposal.css` 來自最終 MCP 原生元素與四斷點 styles，引用原站公開 CSS、Logo 與 Webflow Assets；`motion-preview.js` 讀取上一層的 `ix3-interactions.json`，用 GSAP 3.15／ScrollTrigger／SplitText 對照播放已存檔的原生動作。

從專案目錄（此目錄的上一層）執行 `python -m http.server 3000 --bind 0.0.0.0`，開 `/preview/`。需要網路載入原站字體、圖片與同版本 GSAP。沒有新增 production 依賴。

這不是 Webflow Embed、staging 或正式 Designer Preview；不要將整份 HTML／CSS／JS 貼入網站 custom code。播放器只處理本頁使用的 IX3 子集；共用 Global Style／Cookies／Page Gradient BG 保留註解，CTA 依原 props 靜態表示。原生與對照的差異明記於 design-review，不以本機播放證明 Designer 播放。

只有審稿檔含 robots meta；正式 Webflow 未因此新增 noindex。截圖、錄影與 checks.json 為可重建產物，不提交 Git。


2026-12-09 重新讀回元素與四斷點 styles，套入原生照片牆 flex-wrap 修正及活動標題換行。`get_styles` 對含 Variable 的 calc 寬度僅回傳 Variable reference，故三個 gallery figure class 的 main／small width 共六處保留實際 update_style 送出的 calc／100% 值；這不是完整無損 CSS 匯出。原生 Designer snapshot 已另外對照，證據與限制見 design-review。
