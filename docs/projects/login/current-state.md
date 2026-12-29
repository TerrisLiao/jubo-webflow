# 系統登入頁現況

文件整理日期：2026-10-13；本輪未讀回 Webflow。

原 PR #10 已合併；保留登入頁與 Navbar 入口修正紀錄，文件是帶日期的來源證據。

頁面範圍：`/login`。

詳細歷史與數值見 [專案入口](README.md)，發生差異時先即時讀回再更新，不從舊段落復原網站。

## 2026-12-28 讀回與修改：教學與活動區塊

- 正式站現況（修改前讀回）：住宿型卡片沒有登入按鈕，只有洽 Line 顧問群組／客戶經理的文字。原因：舊架構下每家客戶的登入網址不同（Terris，2026-12-28）。日照／居服與 i照護卡片有登入按鈕，格線內另有 i照護 新功能橫幅（HtmlEmbed）。
- Designer 已新增、2026-12-29 已發布到 staging、**正式站尚未發布**：系統卡片正下方的「教學與活動」區塊，兩張整張可點的卡片。

| 卡片 | 連到 | element id | `data-content-id` |
|---|---|---|---|
| 系統教學報名 | `/resources/training`（page 連結） | `01add2f5-2d85-6264-8960-7f9fcafb54b0` | `training` |
| 三三分享會 | `/resources/jubo-33-live-stream`（page 連結） | `01add2f5-2d85-6264-8960-7f9fcafb54bf` | `monthly_sharing` |

- 區塊根元素：`01add2f5-2d85-6264-8960-7f9fcafb54c1`，位於 `section_login-hub-options` 的 `container-large` 內、`login-hub_grid` 之後。
- 新 class：`login-hub_resource-wrapper`、`-heading`、`-grid`、`-card`、`-content`、`-title`、`-link`。沿用 `heading-style-h3`、`login-hub_service-icon`、`text-color-60`。沒有改共用 Component、utility 或 Variable。
- 追蹤：沿用全站事件程式的宣告屬性，送出 `content_cta_click`，`cta_location=login_resources`。
