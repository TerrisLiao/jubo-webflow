# 變更歷程

## 2026-12-09 解決方案輪播箭頭消失

- 回報：首頁解決方案輪播「大型整合」右下圓鈕沒有 icon。
- 實測 production：第 2–4 張卡展開時箭頭都不顯示，只有第 1 張正常；根因見 [現況](current-state.md)。
- Designer：8 支 `.gradient-icon` embed 的 SVG 內部 id 改唯一（`hs-arrow-*`），讀回確認。
- 未發布：Terris 授權後嘗試單頁發布，本站不支援；全站發布會連帶上線 `/weconnectcare` 的未審修改，因此中止。
- 同日 Terris 授權 staging：全站發布到 `jubo-health.webflow.io`，四張卡箭頭皆正常；production 仍未發布。
- 同日 Terris 指示：`/weconnectcare` 設為 Draft 後全站發布 production；`/weconnectcare` 自 production 下線（404）。
