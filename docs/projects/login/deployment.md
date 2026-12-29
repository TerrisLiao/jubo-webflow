# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 原 PR #10 已合併；保留登入頁與 Navbar 入口修正紀錄，文件是帶日期的來源證據。 |
| staging | 本輪未發布、未查證最新版本 | 以來源各日期驗證紀錄為參考 |
| production | 本輪未發布、未查證最新版本 | 不由 Git／staging 推定 |

下次部署另記時間、提交、Page／Embed ID、內容比對及回退方式。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。

## 2026-12-28 「教學與活動」區塊

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| Designer | 已修改 | 元素樹、四斷點樣式、連結與追蹤屬性已讀回；`element_snapshot_tool` 兩次失敗，沒有 Designer 截圖 |
| 本機預覽 | 已驗證 | 把同一份 HTML／CSS 注入正式站頁面，於 1440／834／640／390 px 無水平捲動；模擬點擊送出兩筆 `content_cta_click` 到 dataLayer（未驗證 GA4 收數） |
| staging | 已發布 | 2026-12-29 03:08 UTC 整站發布到 `jubo-health.webflow.io`（Terris 要求提供 staging 連結；會一併帶上其他頁面當時未發布的修改）。已在 staging `/login` 以 1440／390 px 讀回兩張卡片、連結與版面，無水平捲動 |
| production | 未發布 | 2026-12-29 讀回仍為 2026-12-24 08:29 UTC 版本；發布須另行授權 |

回退方式：在 Designer 刪除元素 `01add2f5-2d85-6264-8960-7f9fcafb54c1`，再清掉 `login-hub_resource-*` class。
