# 待辦

| 優先級 | 工作 | 驗收條件 | 狀態／證據 |
|---|---|---|---|
| ✅ | 輪播箭頭修正上線並實測 | production 依序展開 4 張卡，每張右下都有 ↗；`mask0_9287_5721` 0 次 | 2026-12-09 完成，見 [部署](deployment.md) |
| P1 | 確認 `/weconnectcare` 下線的影響 | 若有 Google Ads 指向該網址，改指向或恢復頁面（改回 `draft: false` 後發布） | 2026-12-09 依 Terris 指示設 Draft，production 已 404 |
| P2 | 首頁新聞卡箭頭 `mask0_9341_472`（12 次，CMS `.home-news_cms-item`）與 FAQ 圖示 `mask0_9504_11443`（14 次，CMS FAQ 列表）也是重複 id | 目前第一份定義可見，畫面正常；但若第一張卡／題目被隱藏就會同樣消失。CMS 模板無法逐筆改 id，改法是拿掉 SVG 內不必要的 mask、把漸層改成不需 id 的寫法，或收成單一 icon | 未處理，僅登記風險 |
