# 變更歷程

## 2026-12-08 — 提案與手機原型

- 讀 Welcome Pack 卡片 PDF；確認見面會卡在第三章「03 STAY CONNECTED」。
- 讀發布站 `/resources/education`、`/news`、`/news/client-meetup-2026h2`，整理現況（見 current-state）。
- Mobbin 搜尋活動詳情、活動列表、「開放時通知我」模式（見 decisions）。
- 完成手機優先 HTML 原型（報名中／籌備中兩態），發布為私人 Claude artifact；Playwright 360／390／1280px 截圖無水平溢出。
- 未動 Webflow；未 Publish。

## 2026-12-08 — 第二版：研討會風格常設介紹頁

- Terris 回饋：報名已有 Microsoft Forms、FB、系統等入口，這頁幾乎無人使用，不想維護；改成介紹活動與照片的頁面，要像 Google Cloud／Salesforce 研討會一樣好玩。
- 移除雙狀態、場次卡、議程時段、報名列、FAQ。
- 新版：深藍 Hero 拼貼、萊姆跑馬燈、六張彩色活動卡、春秋票根＋三城、照片牆、頁尾 FB／LINE。
- 新增素材來源：`/resources/education` 見面會段落 10 張照片（400px）、Welcome Pack PDF 另三張插圖。
- 更新同一個 Claude artifact；Playwright 360／390／1280px 無水平溢出。未動 Webflow。

## 2026-12-08 — 第三版：Webflow 草稿

- Terris 指示：不能用 Welcome Pack 圖片；先在 Webflow 做 draft；要有簡單描述、符合 Jubo 顏色；善用 IX3 動畫；參考天下雜誌大型活動的設計與質感。
- 建立 `/meetup` 草稿頁（Page ID `6b17af538b547212ee505c1b`，Draft、排除 sitemap），以 whtml 建置六個 section；補上 Global Style、Cookies 元件與 CTA Button 元件。
- 修正 whtml 建置副作用：空白 combo class（`is-light`、照片牆 `is-1`～`is-7` 三斷點格線位置）、漸層中的 Variables 被轉成錯誤靜態色、5 張照片未連到 Assets。
- 建立 13 個 IX3 動畫（清單見 current-state）。
- Terris 追加：議程每場不同，不要放確切議程 → Program 改為四類通用內容、刪除兩列、hero 時間改為「議程依各場公告」、intro 標籤「長照積分課程」改「專業交流」。
- 天下雜誌活動頁因 Cloudflare／403 無法讀取。
- 未 Publish。

## 2026-12-08 — 符合官網規範的改版提案

- 接續已驗證遠端 head `cc613dd`，保留原分支。
- 實際讀回 meetup 元素、相關四斷點 style、Variables、正式頁面結構，確認深色 section 違規、核心包層與 SEO 舊文案問題。
- Mobbin 實際查看活動 hero、議程、活動資訊等 sections；記錄採用及捨棄的決定。天下雜誌指定活動頁仍回傳 403。
- 新增 `design-review.md`，完成七項策略、Section Flow、元件對照及審稿用 HTML/CSS。
- Chromium 檢查 360／390／767／991／1440px：無水平溢出、一個 H1、圖片解碼及觸控範圍通過。
- 本輪只完成本機提案，依設計矩陣停在 Terris 確認點；未寫入 Webflow、未 Publish。
