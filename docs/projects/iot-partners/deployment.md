# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | 文件已提交於 `claude/zealous-mendel-9cs2kg`；未開 PR | 2026-12-10 | 本專案六份文件 |
| Webflow Designer | 已修改並讀回 | 2026-12-10 | `query_elements` 讀回：Link `3d116639-…1b01` 與 instance `240c128e-…33f6` 的 `CTA Links` 皆為 file → `6b1a4974de0433b140b58c77` |
| staging | 未發布 | — | 未取得發布授權 |
| production | 未發布；線上仍是 v1 | — | 未取得發布授權 |

## 回退方式

把上述兩處連結改回 file → `6a50907a4f25099aade0917f`（v1 asset 未刪），再發布。

## 注意

Webflow 發布是整站發布，會一併帶出其他頁面尚未發布的 Designer 修改；發布前先確認沒有不該上線的變更。
