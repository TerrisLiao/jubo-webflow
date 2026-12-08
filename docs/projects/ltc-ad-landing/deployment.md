# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | 文件與預覽已提交，無 PR | 2026-12-08 | 分支 `claude/relaxed-euler-hmfbm0` |
| Webflow Designer | Draft 頁已依 v3 重建，draft:true | 2026-12-08 | Page `6b175d6e6a9881cbf650f486`；Data API 讀回 |
| staging | 未發布 | — | 未授權發布 |
| production | 未發布 | — | 未授權發布 |

客製程式碼：頁面 footer freeform code 一段 `<script>`（約 7.5 KB，原始碼同 v3 預覽 page.js）：DOM id fallback（`#top`、`#proof`）；入口→分頁切換；hero 照片輪播與分段控制同步；光點脈動與緞帶漂移（Web Animations，reduced-motion 時不播）；故事卡目前卡片（`is-ltc-on`／`is-ltc-zoom`）、進度條自動播放、點擊下一張、滑鼠視差；數字儀表；影片 modal（點擊才載入 youtube-nocookie）；sticky CTA 隱藏條件。

IX3（皆限本頁）：`i-c0aa029d` Hero 進場（照片、玻璃卡、標籤、標題逐字、說明、CTA、分段控制）、`i-c30771ab` 柔和浮現、`i-f20c49ed` Aura 飄動（只剩智齡是誰）。`i-f89cb8a2` 舊故事卡已刪除。

Asset：故事頭像 3 張新上傳（`6b17702606ae45b55b28ee7f`、`6b1770269179037db4965031`、`6b17702604c79116609bafb0`），另沿用 2 張既有頭像；顆粒紋理 `6b17713affafed0bf40378d9`（160px PNG）。
