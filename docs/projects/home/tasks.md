# 待辦

| 優先級 | 工作 | 驗收條件 | 狀態／證據 |
|---|---|---|---|
| P0 | 發布 production，讓輪播箭頭修正上線（staging 已驗證） | Terris 授權後 publish；production 依序展開 4 張卡，每張右下都有 ↗ 箭頭；頁面上 `mask0_9287_5721` 出現 0 次 | 單頁發布不可用；全站發布會一併推上 `/weconnectcare` 08:54 的修改，等 Terris 決定（見 [部署](deployment.md)） |
| P2 | 首頁新聞卡箭頭 `mask0_9341_472`（12 次，CMS `.home-news_cms-item`）與 FAQ 圖示 `mask0_9504_11443`（14 次，CMS FAQ 列表）也是重複 id | 目前第一份定義可見，畫面正常；但若第一張卡／題目被隱藏就會同樣消失。CMS 模板無法逐筆改 id，改法是拿掉 SVG 內不必要的 mask、把漸層改成不需 id 的寫法，或收成單一 icon | 未處理，僅登記風險 |
