# 部署紀錄

## 2026-12-16 i照護 AI 新功能說明會文章

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git | 本紀錄 | 分支 `claude/focused-franklin-llfexc` | 本次只記錄，無程式 |
| CMS／Designer | 已修改：`isDraft` false、`publish-date` 2026-12-16 | 2026-12-16 01:57 UTC | API 讀回；item `6b1f7e1a6c940064f67bd86a` |
| staging | 未包含此修改 | staging 最後發布 01:15 UTC | — |
| production | 尚未發布 | — | 由使用者整站 Publish |

回退：改回草稿或 `unpublish_collection_items`。整站範圍見 [全站發布紀錄](../../workflows/全站發布紀錄.md)。

## 文件整理時的基準狀態（PR #20）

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
