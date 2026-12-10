# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | v6 預覽與文件已提交，無 PR | 2026-12-10 | 分支 `claude/exciting-bohr-1id5px`，commit `COMMIT_V6`（v5 為 `f4ea009`；v4 紀錄在 `claude/relaxed-euler-hmfbm0`） |
| Webflow Designer | v6 建在新 Draft 頁，draft:true，未發布；舊 v4 頁改名「【待刪除】」，slug `weconnectcare-v4-old`，待手動刪除 | 2026-12-10 | 新頁 `6b1a402d93e96b9d3e8d9012`（slug `weconnectcare`）；舊頁 `6b175d6e6a9881cbf650f486`；Data API 讀回 |
| staging | 未發布 | — | 未授權發布 |
| production | 未發布 | — | 未授權發布 |

## 新頁客製程式碼（只在本頁）

- head freeform code（約 3.6 KB）：
  - 一行 script：沒有 reduced-motion 時在 `<html>` 加 `is-motion`。
  - `<style>`：環圈 conic-gradient（`--ltc6-p`）、`[data-reveal]` 進場、跑馬燈循環、分頁淡入。只有在 `is-motion` 時才隱藏進場元素。
- footer freeform code（約 4.2 KB `<script>`，原始碼同 v6 預覽）：
  - 跑馬燈複製一份內容（`[data-dup]`）。
  - 數字跳動（`[data-count]`）與市佔環填色（`[data-ring]`）。
  - `[data-reveal]` 進場時加 `is-in`。
  - 機構類型分頁（`data-ltc-tabs`／`-tab`／`-pane`），支援點選、Enter、空白鍵、左右方向鍵。
  - 分頁 CTA 外層 `data-ltc-org` 帶入表單 `#org-type`。
  - 手機 sticky：首屏、表單可見、輸入框聚焦或 Cookie 橫幅顯示時隱藏。
- 不使用 IX3，不使用 HtmlEmbed。

## Asset（新頁）

- 產品截圖 `6a38bdbc83e3f7b26e1acb3d`。
- 機構分頁照片 `6a4364ef0bcbad6086e9e7df`、`6a4364f151250af4c2fe0f0a`、`6a4364f152c6cbd76b2a67df`，tab 與 pane 各用一次。
- 認識智齡 `6a2e51ce3c296e09310167da`、團隊 `6a2e51ceea05edc6fce71645`、教育平台 `6a2e51cdb835d8b66975cee0`、預約 `6a4364f151250af4c2fe0f11`。
- ISO 27001 `6ab0cdb6ca5f528a582cf986`、ISO 27701 `6ab0cdb6fce834217f61d177`、ISO 29191 `6af471398e5b13707f905cc1`。
- 沒有上傳新 asset。

## 舊頁（v4，待刪除）

- 頁尾 freeform code 約 6.9 KB，一個 HtmlEmbed（`.ltc-pick_tab.w--current` 樣式），元素未動。
- IX3 `i-c0aa029d` Hero 進場、`i-c30771ab` 柔和浮現、`i-f20c49ed` Flow 流動背景，都只套用在舊頁。刪頁後若還在，一併刪除。
