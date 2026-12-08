# 客戶見面會 Welcome Pack 頁

狀態：**提案階段**（2026-12-08）。第二版原型（研討會風格的常設介紹頁）已完成，等 Terris 確認；Webflow 尚未建立頁面，未 Publish。

## 背景

新客戶 Welcome Pack 卡片第三章「03 STAY CONNECTED」有一張「客戶見面會」卡，要印 QR code 讓客戶掃描了解活動。目前站上沒有見面會專頁，只在 `/resources/education` 有一個介紹段落（無日期、無報名按鈕），每季活動細節則以新聞文章發布（例 `/news/client-meetup-2026h2`）。

本專案把見面會抽成一個**不放在導覽、只由 QR code 進入**的手機優先介紹頁：說明活動是什麼、現場有什麼、放照片。**不做報名、不需每季維護**；報名一律走 Microsoft Forms，由 FB、LINE 與系統公告導流（Terris 2026-12-08）。

先讀 [現況](current-state.md)、[決策](decisions.md)（含七項定義與 Section Flow）、[待辦](tasks.md)、[部署](deployment.md)。

## 來源

- 卡片設計：使用者 2026-12-08 上傳的 Welcome Pack 全卡 PDF（封面、三章共 15 張卡）；未入 repo。
- 活動內容：`www.jubo-health.com/news/client-meetup-2026h2`（2026-12-08 讀取），議程原為圖片，已轉成文字。
- 版面參考：Mobbin（Meetup、Shazam、DICE、Airtable、Sana 等），見 [decisions.md](decisions.md)。
- 原型：Claude artifact「客戶見面會 · Welcome Pack」（私人，Terris 可分享）。
- 分支：`claude/elegant-hypatia-15nrwe`（平台指定，基底 `origin/master` @ `6b84235`）。
