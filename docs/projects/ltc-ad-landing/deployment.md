# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | v5 預覽與文件已提交，無 PR | 2026-12-10 | 分支 `claude/exciting-bohr-1id5px`（v4 紀錄在 `claude/relaxed-euler-hmfbm0`） |
| Webflow Designer | Draft 頁仍是 v4，draft:true；v5 未建置 | 2026-12-09（2026-12-10 未變更） | Page `6b175d6e6a9881cbf650f486`；Data API 讀回 |
| staging | 未發布 | — | 未授權發布 |
| production | 未發布 | — | 未授權發布 |

客製程式碼：
- 頁面 footer freeform code 一段 `<script>`（約 6.9 KB，原始碼同 v4 預覽 page.js），負責：
  - 錨點平滑捲動。
  - 故事卡目前卡片、進度條與點擊下一張，數字卡跳動。
  - 初衷區捲動場景切換。
  - 影片 modal（點擊才載入 youtube-nocookie）。
  - sticky CTA：hero、初衷、表單可見時隱藏。
  - 流動背景交給 Webflow Interactions，不在 script 內。
- 機構選擇區一個 HtmlEmbed，內容只有 `.ltc-pick_tab.w--current` 的 `<style>`。

IX3（皆限本頁）：
- `i-c0aa029d` Hero 進場：標籤、標題、理念、說明、CTA、服務依序淡入上移。
- `i-c30771ab` 柔和浮現。
- `i-f20c49ed`「LTC Ad · Flow 流動背景 (IX3)」：hero 色塊 a–d、`ltc-flow_a`–`_d`、緞帶（旋轉＋縮放）、aura，皆為 yoyo 無限循環。

Asset：
- 機構 tab 照片 `6a4364ef0bcbad6086e9e7df`、`6a4364f151250af4c2fe0f0a`、`6a4364f152c6cbd76b2a67df`。
- 產品畫面 `6a38bdbcda8cdfb73e5136ad`、`6a38bdbc83e3f7b26e1acb3d`、`6a38bdbb5224b51b6fea5cb9`。
- 故事頭像與顆粒紋理同 v3。
