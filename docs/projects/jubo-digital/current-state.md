# 智齡數位子品牌現況

現況驗證日期：2026-12-29（已讀回 Webflow 並實測正式頁）。詳見 [頁面檢視](reference/頁面檢視_2026-12-29.md)。

| 頁面 | 狀態 |
|---|---|
| 正式頁 `/ecosystem/jubo-digital`（`6a0d68268bcb665e0371bacd`） | 舊版結構，加上 9/24 的頁首動畫（`jubo-digital-hero.css`／`.js`）與彈窗腳本（`jubo-digital-modals.js`）。兩者都已在 production |
| 草稿 `/ecosystem/jubo-digital-v3`（`6b336d078c992bf16bacc47d`） | **現行新頁**，深色、像素與字元光影。Draft，目前只有頁面外殼；設計看[預覽](https://claude.ai/artifact/Dfg9zKVsocLSQTttsor7gg)（私人連結） |
| 草稿 `/ecosystem/jubo-digital-v2`（`6aa78d30529956dfd3908e0a`） | 舊的淺色改版，Draft，未發布。設計已由上一列取代，保留備查 |

- 正式頁的四項修正（背景卡頓、錯字含 99.91%、「下載 ios」按鈕、手機選單）與彈窗白框修正，已在 2026-12-29 08:44:57 UTC **發布到 production**。細節見 [部署紀錄](deployment.md)。
- 新頁與 Figma 共用[同一份規格](reference/新頁設計規格_Figma與Webflow共用.md)，分工待使用者確認。待辦見 [tasks.md](tasks.md)。
- 更正：10/13 版本寫「hero／modal 程式未部署」，與正式頁讀回不符。

詳細歷史見 [專案入口](README.md)。
