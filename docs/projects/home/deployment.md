# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | 已提交於 `claude/wizardly-einstein-0iydxx`，未開 PR | 2026-12-09 | 本目錄文件 |
| Webflow Designer | 已修改：首頁 8 支輪播箭頭 embed 的 SVG id | 2026-12-09 | `get_settings` 讀回，element id 見 [現況](current-state.md) |
| staging | 未發布 | — | — |
| production | 未發布；線上仍是舊版（箭頭只在第 1 張出現） | 2026-12-09 實測 | Playwright 讀回 `mask0_9287_5721` ×8 |

回退方式：把 8 支 embed 的 `hs-arrow-<n><a|b>-mask`／`-grad` 改回 `mask0_9287_5721`／`paint0_linear_9287_5721`（會恢復原本的 bug）。
