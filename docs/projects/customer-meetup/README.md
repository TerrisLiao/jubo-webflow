# 客戶見面會 Welcome Pack 頁

狀態：**現有 Webflow 草稿視覺已被使用者否決；新版本機提案待確認，未寫入 Designer、未 Publish**（2026-12-08）。先看 [改版提案、規範問題與元件對照](design-review.md) 及 [審稿畫面](preview/index.html)。原 `/meetup`（Draft）仍保留第三版。

## 背景

新客戶 Welcome Pack 卡片第三章「03 STAY CONNECTED」有一張「客戶見面會」卡，要印 QR code 讓客戶掃描了解活動。站上原本沒有見面會專頁，只在 `/resources/education` 有一個介紹段落；每季活動細節以新聞文章發布（例 `/news/client-meetup-2026h2`）。

本專案把見面會抽成一個**不放在導覽、只由 QR code 進入**的手機優先介紹頁：說明活動是什麼、通常有哪些內容、放現場照片。**不做報名、不放確切議程、不需每季維護**；報名一律走 Microsoft Forms，由 FB、LINE 與系統公告導流（Terris 2026-12-08）。

先讀 [現況](current-state.md)、[決策](decisions.md)、[待辦](tasks.md)、[部署](deployment.md)。

## 來源

- 卡片設計：使用者 2026-12-08 上傳的 Welcome Pack 全卡 PDF；未入 repo。**頁面不得使用 Welcome Pack 上的圖片**（Terris 2026-12-08）。
- 活動內容：`/news/client-meetup-2026h2`、`/resources/education`（2026-12-08 讀取）。
- 版面與動態參考：天下雜誌大型活動頁（未能讀取，見 decisions）、Mobbin 研討會頁。
- 分支：`claude/elegant-hypatia-15nrwe`（平台指定，基底 `origin/master` @ `6b84235`）。
