# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 分類整理、客戶故事入口與 CMS 程式紀錄已在 master；News 盤點、內容清理與 9/17 稿件已集中保存。9/22 封面 Image／效能改動來自未合併 PR #16，來源 staging 驗證不等於 production 完成。 |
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
| Designer／CMS | 已修改並讀回 | 新聞 `ai-transformation-culture`、`ltc-guide`、`icare01`（草稿）內文的機構數改為 2,791；明細見[全站 Schema 檢查](../../audits/schema/全站Schema檢查_2026-10-13.md#官方數字更新機構數-2791-家2026-12-21terris-指示) |
| staging | 已發布 | 2026-12-21 Terris 授權後全站 Publish（含 webflow.io），頁尾 Last Published: Mon Dec 21 2026 05:22:14 UTC |
| production | 已發布並驗證 | 同一次 Publish（www.jubo-health.com、jubo-health.com）；發布後抓線上頁，2,800 為 0 處、2,791 已出現 |
