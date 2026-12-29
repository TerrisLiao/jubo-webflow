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

## 2026-12-29：`ai-in-care-work`

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| CMS | 已寫入 Draft | item `6b335f57652c63a3eb6e8b81`，lastUpdated 09:35:59 UTC；讀回與稿件逐字一致 |
| Designer | 未修改 | 樣式只在文章內的 Embed |
| staging | 未發布，404 | 08:09 UTC 曾由前一位製作者發布舊版；08:41 UTC 被改回 Draft，操作者不明 |
| production | 未發布，404 | 09:36 UTC 後查證 |

版面以 CMS 讀回內容套入正式模板在本機檢查（1280、768、390 px）：無左右溢出、無框線、封面可載入、FAQ 可開合、圖表手機改直式。這不等於 staging 驗證。

回退：依文章說明的版本表，將備份寫回同一 item 的 `content`，標題、摘要、封面與 FAQ schema 要一起改回。
