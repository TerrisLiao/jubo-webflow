# 決策

| 日期 | 決定／提案 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|---|
| 2026-12-08 | 見面會抽成獨立頁，不進 Navbar／Footer，只由 Welcome Pack QR code 進入 | 待審 | 使用者需求 | `/resources/education` 段落為唯一入口 |
| 2026-12-08 | **頁面不做報名、不放季別場次，內容常設不需維護**；只在頁尾導向官方 FB／LINE 看下一場消息 | 採用（Terris 指示） | 報名入口已有 Microsoft Forms、FB、系統公告；這頁流量低，不值得每季維護 | 第一版的「報名中／籌備中」雙狀態、場次卡、底部報名列、場次 CMS |
| 2026-12-08 | 視覺走研討會官網風格（參考 Google Cloud Next、Dreamforce 的熱鬧感），配色取自見面會背板（深藍＋萊姆）與 Welcome Pack 卡片 | 待審 | Terris：「make it look fun」 | 第一版的卡片延伸式淡色版面 |
| 2026-12-08 | QR code 指向永久短網址（建議 `/meetup`） | 待審 | 卡片印刷後會用很多年 | — |

## 頁面七項定義（依[設計權威分層與頁面選擇矩陣](../../standards/設計權威分層與頁面選擇矩陣.md) §1）

1. **目標受眾**：剛簽約的機構窗口（主管、行政），拿著 Welcome Pack 卡片用手機掃碼。
2. **單一轉換目標**：讓客戶記得「一年兩次有見面會、值得去」，並追蹤官方 FB 或 LINE 以收到下一場消息。
3. **核心價值主張**：一年兩季、北中南就近參加的半天活動：搶先看新功能、拿長照積分、IoT 實機、和同業交流。
4. **疑慮與阻力**：這是什麼活動？值得花半天嗎？離我近嗎？什麼時候辦？
5. **信任證據**：歷屆現場照片（座無虛席、IoT 諮詢、團隊、背板），具體的活動內容。
6. **Section Flow**（手機）：
   1. Hero（深藍）：「客戶見面會」大字＋Jubo Customer Meetup＋傾斜的卡片插圖與現場照片拼貼；三個數字：2 季／3 城市／½ 天
   2. 萊姆色斜跑馬燈：新功能搶先看・長照積分課程・IoT 實機體驗・午茶交流・歡樂扭蛋
   3. 「一個下午，六種收穫」：主題演講、產品專場、長照積分課程、IoT 實機體驗、午茶交流、歡樂扭蛋（彩色卡，照片或卡片插圖）
   4. 「一年兩季，北中南走一圈」：春季場／秋季場票根＋台北・台中・高雄
   5. 「見面會的現場」：照片牆（9 張）
   6. 頁尾（青綠）：下一場消息看官方 FB／LINE
7. **CTA**：只有頁尾的「追蹤官方 FB」「加入官方 LINE」；不放報名表連結。

## Webflow 實作建議（待確認後才動 Designer）

- **Slug**：`/meetup`；`noindex`、排除 sitemap、不放導覽連結。QR 印 `https://www.jubo-health.com/meetup?utm_source=welcome-pack&utm_medium=qr` 以便 GA4 分辨流量。
- **全靜態**：不需 CMS；內容不寫年份、日期、場地，只寫常設事實（春秋兩季、北中南、半天）。
- **Layout**：依 [AI工作守則](../../standards/AI工作守則.md) §4 做獨立頁（刪 Navbar／Footer／Announce Bar，保留 Global Style、Cookies）；新 class 用 `meetup_*` folder。
- **色彩**：萊姆 `#d6e03a`、深藍 `#0f2a44`、紫 `#6a3fb5`、長春花藍 `#8aa5e3`、青綠 `#5fcfcb` 都不在 Jubo Variables；需 Terris 授權新增（如 `meetup/lime`、`meetup/navy`…），或對應到最接近的既有變數。
- **動態**：只有跑馬燈一個（可用 Webflow IX 或 CSS keyframes，reduced-motion 時停止）。
- **素材**：現場照片 `/resources/education` 的 10 張只有 400px 寬，手機 2x 顯示偏糊；建議向活動窗口要原圖。卡片插圖需設計提供原檔（PNG 透明底或 SVG）。

## 參考

研討會風格（Mobbin，2026-12-08）：[Maze Disco Conf 跑馬燈](https://mobbin.com/sites/sections/f1932dd7-d181-45e1-a395-1b42541895d6)、[Eventbrite Reconvene 大字主視覺](https://mobbin.com/sites/sections/d2ac77c3-af65-4cfb-9f59-227d98a51578)、[Stripe Sessions 現場照 Hero](https://mobbin.com/sites/sections/a258f377-b240-4343-a509-2f8244634404)、[Mural 彩色色塊](https://mobbin.com/sites/sections/9a2d0906-73c2-42c0-ac01-f44a4cf3c8ee)。

第一版（已取代）參考：Meetup、Shazam、DICE、Sana 的活動詳情與「開放時通知我」模式。
