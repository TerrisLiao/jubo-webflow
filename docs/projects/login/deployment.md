# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 原 PR #10 已合併；保留登入頁與 Navbar 入口修正紀錄，文件是帶日期的來源證據。 |
| staging | 本輪未發布、未查證最新版本 | 以來源各日期驗證紀錄為參考 |
| production | 本輪未發布、未查證最新版本 | 不由 Git／staging 推定 |

## 2026-12-31 下架「i照護 AI 新功能上線」banner

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| Designer | 已修改 | Page `6a99351569935637f1888b69`、HtmlEmbed `7cefc74c-682e-ba57-c22b-862d71ba1fb9`，02:17 UTC 將 Visibility 設為 Hidden，讀回為 `false`。Embed 內容未改 |
| staging | 未發布 | 仍是 2026-12-31 00:04:05 UTC 的版本，還看得到 banner |
| production | 未發布 | 仍是 2026-12-29 08:44:49 UTC 的版本。banner 內建程式會在台灣時間 2027-01-01 00:00 後自動移除 |

沒有發布的原因：這個 workspace 不是 Enterprise 方案，無法只發布單一頁面；全站發布會公開內部頁「Jubo brand kit 2027 (internal)」（`6b34b5f49b935357467dc0c2`，2026-12-30 建立，非 Draft）。以 `lastUpdated` 查證，正式站上次發布後只有這一頁與 `/login` 有修改；CMS item 未逐一檢查。

檢查：在正式站頁面模擬移除 banner，以及把時間調到台灣時間 2027-01-01 00:00:05，兩種結果在 390、768、1024、1280 px 完全相同，banner 消失、無左右溢出，桌機三張登入卡回到原本位置。Hidden 發布後的實際 HTML 還沒有驗證。

回退：將同一 Embed 的 Visibility 改回 Visible。若要在 2027 年之後重新顯示，還要修改 Embed 內的到期時間。

下次部署另記時間、提交、Page／Embed ID、內容比對及回退方式。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。
