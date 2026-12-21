# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 來源記錄已在 production，不再是繁中草稿；9/16 文件記錄日文 lang 上線驗證。10/04 三項修改在 10/05 的線上讀取已確認；10/05 手機斷行／排版調整仍記錄未 Publish。這是來源文件結論，本輪未讀回 Webflow／production，不能推定之後是否再次發布。 |
| staging | 本輪未發布、未查證最新版本 | 以來源各日期驗證紀錄為參考 |
| production | 本輪未發布、未查證最新版本 | 不由 Git／staging 推定 |

下次部署另記時間、提交、Page／Embed ID、內容比對及回退方式。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。

## 2026-12-21 機構數更新為 2,791

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| Designer／CMS | 已修改並讀回 | `/jp/overview`、`/jp/about-us` 的機構數改為 2,791（數字區單位 `+` → `施設`）；明細見[全站 Schema 檢查](../../audits/schema/全站Schema檢查_2026-10-13.md#官方數字更新機構數-2791-家2026-12-21terris-指示) |
| staging | 已發布 | 2026-12-21 Terris 授權後全站 Publish（含 webflow.io），頁尾 Last Published: Mon Dec 21 2026 05:22:14 UTC |
| production | 已發布並驗證 | 同一次 Publish（www.jubo-health.com、jubo-health.com）；發布後抓線上頁，2,800 為 0 處、2,791 已出現 |
