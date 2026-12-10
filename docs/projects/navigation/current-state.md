# 現況

2026-10-14：Footer Component（`bf559d46-0de7-0e5d-3110-35684e2ba87f`）「其他」欄在「聯絡」之後新增「官方社群」，連到 `/community`（page `6acde90ba4c1734c0e94b297`），元素 `117fd5b6-9a6f-8898-71a8-cca7e6bb397e`，沿用 `footer-link`＋`data-underline-link` 結構；已讀回，並於 2026-10-14 06:47:55 UTC 由使用者發布、正式站驗證。全站 Navbar 定義未修改（使用者確認不在全站導覽列加入口）。

來源 PR #13 已包含在 master，記錄 Navbar 主導覽「客戶」改為「新聞」並已 Publish。這是來源紀錄，本輪未重新讀回 Designer／production，不從 Git 合併推定現在連結與文案。

## 2026-11-10 第二十一輪：Footer 與資源頁入口

- 使用者明確要求在 Footer「資源」新增三三分享會，並指定長照專業成長頁的 CTA 改為「了解更多三三分享會」、連到節目專區。
- 共用 Footer definition `bf559d46-0de7-0e5d-3110-35684e2ba87f`：在「長照專業成長」後新增 `88d97a56-e3b4-4044-a064-a371269ceb55`，文字「三三分享會」、`footer-link`、`data-underline-link`，URL `/resources/jubo-33-live-stream`。前後完整樹比對，扣除此新增子樹後完全一致。
- `/resources/education`（page `6a2e38cda77c1ee08c7f8ba1`）Glass Button instance `2179076d-4294-fc5f-f4b8-650f613dd46d`：只覆寫 CTA Text 與 CTA Links，不改 Glass Button definition、樣式與其他實例。
- 已正式發布 task `9de59f8f-6ad3-447f-8f72-041d614e48ef`，www／apex lastPublished 均 `2026-11-10T11:03:04.349Z`，並發布 staging。驗證見 `custom-code/monthly-sharing/2026-11-10-entrances-qa.json`。

## 2026-12-10：客戶見面會入口（Navbar 資源、手機選單、Footer 資源）

使用者要求把客戶見面會（`/resources/customer-event`，page `6b17af538b547212ee505c1b`）加進導覽「資源」與 Footer「資源」。**Designer 已改、已讀回；staging 與 production 都未發布**（共用元件，需整站發布）。

- Navbar definition `24d484de-b8de-0ddb-97f8-bf58fc68c6bf`（42 個實例）：
  - 桌機大選單 `mega-menu_wrapper is-resources`：右側在「IoT設備列表」後新增 `f5d1f00b-c9e1-6bcd-90c4-5ee25b33f8de`（`mm-single-text_wrapper is-5`，page link），Material Symbols `diversity_3` 圖示（同其他四項的 32px 青色圓底 HtmlEmbed `mm-text_icon`），標題「客戶見面會」，說明「每年春秋走訪北中南，與智齡夥伴面對面交流新功能、積分課程與 IoT 體驗」。左側在 `card-wrapper is-4` 後新增 `81eab207-6c86-c389-9a9a-1c0eb6099247`（`card-wrapper is-5`）＞`solution_content-wrapper`＞`menu-ui-card` 圖 `Resource-UI-05.webp`（資產 `6b1a6ce408ebbdf8166bc3e0`，1120×680 透明底、中間 864×466 圓角大合照，格式同 Resource-UI-01～04）＋`Mega Menu Gradient BG` 實例。
  - Slater `60292.js` 的大選單滑過切卡邏輯用 `is-\d+` 對應同號 `card-wrapper`，`is-5` 不用改程式。
  - 新 combo：`.card-wrapper.is-5`（同 `is-4`：absolute、padding 0）、`.mm-single-text_wrapper.is-5`（`grid-column` 跨兩欄）。原本是 2×2，第五項放第三列滿寬，避免單獨一格。
  - 手機選單「資源」accordion：在「IoT設備列表」後新增 `422f0940-080a-2c81-6f53-b0c07cc97b9e`（`mobile-sub_link`＞div「客戶見面會」，page link）。
- Footer definition `bf559d46-0de7-0e5d-3110-35684e2ba87f`（實例數 41→42）：「資源」欄在「三三分享會」後新增 `a6075235-ee66-ccc1-eeaa-b0ba8af02c00`（`footer-link`＋`data-underline-link`＞div「客戶見面會」，page link）。
- 前後完整樹比對：Navbar 290→304 節點、Footer 194→197，只有上述新增子樹與三個父層的子節點清單變動，其他節點與設定完全一致。
- 沒有改既有 class、Variables、Slater／GA4 依賴；Jubo-Digital-Navbar／Footer 沒有資源欄，未動。
