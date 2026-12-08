# 決策

| 日期 | 決定／提案 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|---|
| 2026-12-08 | 見面會抽成獨立頁，不進 Navbar／Footer，只由 Welcome Pack QR code 進入 | 待審 | 使用者需求 | `/resources/education` 段落為唯一入口 |
| 2026-12-08 | QR code 指向**永久網址**，季節內容在頁內替換，不印季別網址 | 待審 | 卡片印刷後會用很多年，活動每半年換 | — |
| 2026-12-08 | 頁面有「報名中」「籌備中」兩種狀態，籌備中的主 CTA 改為加官方 LINE 開報名通知 | 待審 | 一年約有半年沒有可報名場次 | — |
| 2026-12-08 | 議程改成文字時間軸，不放圖片表格 | 待審 | 手機可讀性、無障礙、SEO | 新聞文的議程 PNG |

## 頁面七項定義（依[設計權威分層與頁面選擇矩陣](../../standards/設計權威分層與頁面選擇矩陣.md) §1）

1. **目標受眾**：剛簽約的機構窗口（主管、行政），手上拿著 Welcome Pack 卡片，用手機掃碼。
2. **單一轉換目標**：報名中 → 送出報名表；籌備中 → 加入官方 LINE（開報名時通知）。
3. **核心價值主張**：一年兩次、北中南就近參加的半天活動：搶先看新功能、拿長照積分、和同業交流。
4. **疑慮與阻力**：我能參加嗎？要錢嗎？離我近嗎？值得花半天嗎？現在沒場次怎麼辦？
5. **信任證據**：歷屆現場照片（座無虛席、IoT 實機諮詢）、具體議程、可申請長照積分。
6. **Section Flow**（手機）：
   1. Hero 卡片（延續實體卡：打孔點、右側「03 STAY CONNECTED」書籤、卡片插圖、狀態膠囊）
   2. 報名中：本季主題＋三城場次卡（日期大字、場地、地址、地圖）／籌備中：下一場籌備中＋春秋兩季節奏
   3. 每一場都有（新功能、積分課、IoT 諮詢、下午茶、扭蛋）
   4. 議程時間軸（主要時段＋「看完整時段」收合）
   5. 上次的現場（橫滑照片）
   6. 常見問題（4 題）
   7. Welcome Pack 其他卡片（LINE、FB、三三分享會、Jubo Story）
   8. 底部固定 CTA 列
7. **CTA**：Primary 立即報名／加入 LINE（底部固定列）；Secondary 每張場次卡的「地圖」。

## Webflow 實作建議（待確認後才動 Designer）

- **Slug**：建議 `/meetup`（短，好印、好打）。頁面設 `noindex`、排除 sitemap、不放導覽連結；`/resources/education` 段落可加「看本季場次」連到這頁（另議）。
- **QR 追蹤**：QR 印 `https://www.jubo-health.com/meetup?utm_source=welcome-pack&utm_medium=qr&utm_campaign=customer-meetup`，GA4 可分辨卡片流量。
- **每半年更新的成本**：建議新增小 CMS「客戶見面會場次」（城市、日期、星期、場地、地址、地圖連結、季別、排序），頁面頂部以一個頁面欄位或 CMS 開關切換「報名中／籌備中」，行銷只改 CMS，不必進 Designer。是否新增 Collection 需 Terris 決定。
- **Layout**：獨立頁做法依 [AI工作守則](../../standards/AI工作守則.md) §4（刪 Navbar／Footer／Announce Bar，保留 Global Style、Cookies、Page Gradient BG）；新 class 用 `meetup_*` folder。
- **色彩**：卡片的萊姆黃、長春花藍、紫不在 Jubo Variables 內；需 Terris 授權新增（建議 `welcome-pack/lime`、`welcome-pack/periwinkle`），或改用既有 `gradient/*`。
- **底部固定 CTA**：Webflow 原生 sticky／fixed 即可，不用 Embed。

## Mobbin 參考（2026-12-08 搜尋）

| 參考 | 借用的做法 |
|---|---|
| [Meetup 活動頁](https://mobbin.com/screens/3d563d0f-566e-4f8e-8ce3-60e6969c9873) | 底部固定「價格＋Attend」列 → 底部 CTA 列 |
| [Shazam 演唱會指南](https://mobbin.com/screens/daf2d82a-298b-454a-9cc8-43bfa616908a) | 日期、地點各一列，附地圖動作 → 場次卡 |
| [adidas Running 活動](https://mobbin.com/screens/644bbafd-ee76-4ae1-b017-95d40759f6a2) | 大日期＋標題的層級 |
| [DICE 售票通知](https://mobbin.com/screens/745838ed-c021-4cbf-bead-2f3b5971a138) | 未開賣時改成「通知我」→ 籌備中狀態 |
| [Sana 活動列表](https://mobbin.com/sites/sections/199ca363-50b6-46bd-bca0-129c0ed49114) | 城市標籤＋日期＋地址的列 |
| [Airtable 活動卡](https://mobbin.com/sites/sections/be52f1cf-3d85-4bc0-9d3d-f0bd75b48ba0) | In Person 標示、城市彩色字 |
