# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | 已提交於 `claude/wizardly-einstein-0iydxx`，未開 PR | 2026-12-09 | 本目錄文件 |
| Webflow Designer | 已修改：首頁 8 支輪播箭頭 embed 的 SVG id | 2026-12-09 | `get_settings` 讀回，element id 見 [現況](current-state.md) |
| staging | 已發布（全站發布到 Webflow 子網域 `jubo-health.webflow.io`，未發布任何自訂網域），Terris 授權 | 2026-12-09，publishTaskId `7791949f-963c-45c0-84c1-66795e8b5866` | Playwright：`mask0_9287_5721` 0 次、16 個 `hs-arrow-*` id；依序展開 4 張卡，每張 `.is-1` 箭頭都有渲染（18×18），截圖確認 ↗ 可見 |
| production | 未發布（staging 發布不含自訂網域）；線上仍是舊版（箭頭只在第 1 張出現） | 2026-12-09 實測 | Playwright 讀回 `mask0_9287_5721` ×8 |

### 2026-12-09 發布嘗試（已中止）

- Terris 授權發布首頁。單頁發布（`publish_site` 帶 `pageId`）回 `400 Invalid parameter: pageId`：本站沒有 Single Page Publishing。
- 只剩全站發布。站點上次發布 2026-12-09 06:38:14 UTC；之後除了首頁（08:54:22），`/weconnectcare`（Google Ad 廣告 Landing Page，`draft: false`，SEO 標題寫「草稿，請勿發布」）也在 08:54:11 被修改。全站發布會把這頁未審的修改一起推上線，因此**未發布**，回報 Terris 決定。
- 頁面清單看不到 CMS item、樣式、Component、站點 custom code 的待發布變更；全站發布前需在 Designer 的 Publish 面板確認。

回退方式：把 8 支 embed 的 `hs-arrow-<n><a|b>-mask`／`-grad` 改回 `mask0_9287_5721`／`paint0_linear_9287_5721`（會恢復原本的 bug）。

- staging 是全站發布，`/weconnectcare` 08:54 的修改也一起出現在 staging；production 未受影響。
