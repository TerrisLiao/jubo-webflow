# 通用組 Google Ads 落地頁（預約系統展示）

狀態：**v5 重新構想的本機預覽已完成，待 Terris 確認**；Webflow Draft 頁仍是 v4（未改動、未發布）。

- Webflow 頁面：「通用組｜預約系統展示」，slug `ltc-system-demo`，Page ID `6b175d6e6a9881cbf650f486`，Draft。
- v5 預覽：[preview/v5-preview.html](preview/v5-preview.html)（套正式站 shared CSS；新 class 為提案；頁尾有「審稿附註」，不上正式頁）。
- v4 預覽：[preview/mobile-preview.html](preview/mobile-preview.html)（Webflow Draft 頁的依據）。
- 數字出處：[reference/v5-數據來源.md](reference/v5-數據來源.md)。
- [現況](current-state.md)｜[待辦](tasks.md)｜[決策](decisions.md)｜[歷程](changelog.md)｜[部署](deployment.md)
- 工作分支：`claude/exciting-bohr-1id5px`（由 `claude/relaxed-euler-hmfbm0` 的 v4 紀錄 fast-forward 接續）。

## v5 七項定義（提案）

| 項目 | 內容 |
|---|---|
| 受眾 | Google Ads 通用關鍵字進站的長照機構負責人／主任／行政，手機為主 |
| 單一轉換目標 | 送出「預約展示」表單 |
| 價值主張 | 把文書時間還給照護：一次紀錄，交班、核銷、評鑑都用得到；AI、系統、IoT 在同一個平台 |
| 主要疑慮 | 真的能省時間嗎？功能夠不夠、適不適合我的機構類型？現有設備能不能串？別人在用嗎？資料安不安全？ |
| 信任證據 | 松柏日照核銷 2–3 天 → 1 天；交班效率 +50%、改善報告時間 −90%（產品頁說法）；居服 65%／日照 46%／住宿 44%；2,800+ 機構、33 萬+ 使用者、30 億+ 筆資料、95% 滿意度；40+ 家 IoT 廠商；首頁見證四則；ISO 27001／27701／29191 |
| Section Flow | 首屏 → 01 省下的時間 → 02 一次紀錄（模組循環＋三種機構）→ 03 三層平台 → 04 IoT 串接 → 05 機構的選擇 → 預約表單 → 精簡頁尾 |
| Primary／Secondary CTA | 預約展示（首屏玻璃膠囊內的 CTA Button、手機 sticky、表單）／頁內錨點「往下看，時間省在哪裡」；不放外連 |

風格：沿用 `/meetup` 的滿版 Jubo 青綠 Hero（品牌色光＋顆粒、白字置中）與下方淺灰底、白色毛玻璃卡；資料視覺參考 Terris 2026-12-10 提供的五張圖（漸層球、玻璃色票軌道、玻璃圓餅、3Re 循環環、三層圓盤），改成 Jubo 青綠為主、藍紫點綴。

## v5 Section Flow 與元件對照

| # | 區塊 | 參考圖 | Jubo 元件／新 class | Webflow 做法（確認後再建） |
|---|---|---|---|---|
| 首屏 | 滿版青綠、H1「把文書時間，還給照護」、玻璃膠囊 CTA、軌道上 5 顆數字膠囊＋住宿／日照／居服小方塊 | 玻璃色票軌道 | CTA Button 實例放進 `ltc-cover_cta`；`ltc-cover_wash／_glow／_grain`（顆粒沿用 meetup 資產 `6b1a0bbd…`）、`ltc-cover_orbit／_ring／_pill／_tile` | 全部原生 div；IX3 載入：圓環彈出、膠囊依序跳出、緩慢漂浮（yoyo）；平板以下文字在上、軌道在下 |
| 01 | 省下的時間：核銷前後長條＋兩個玻璃環圖 | 玻璃圓餅 | Section Tag、`gradient-headline`、`ltc5_glass`、`ltc-time_*`、`ltc5_ring` | 長條為原生 div（IX3 捲入時展開）；環圖為 HtmlEmbed SVG，進場由頁尾 script 加 `is-in`（IX3 能否動 SVG stroke 待 Designer 實測）；數字用站上既有 `fb-count-target` |
| 02 | 一次紀錄：紀錄→交班→核銷→評鑑循環環＋說明清單；三張機構卡 | 3Re 循環環 | `ltc-cycle_*`；機構卡沿用 v4 tab 照片資產 | 環為 HtmlEmbed SVG；節點與清單自動輪播需頁尾 script（約 1 KB）；三張卡取代 v4 原生 Tabs |
| 03 | AI、系統、IoT 三層圓盤 | 三層圓盤 | `ltc-layer_*` | 原生 Tabs（3 個 tab＝左側膠囊、3 個 pane＝右側說明）；圓盤用「淡色底＋彩色層」兩層，IX3 tab 點擊時切換彩色層不透明度；自動輪播可省略 |
| 04 | IoT：40+／60／4 數字卡、三排設備膠囊跑馬燈、量測→上傳→通知→交班四步 | 漸層球 | `ltc-iot_*` | 跑馬燈用 IX3 循環 translate −50%；數字用 `fb-count-target` |
| 05 | 機構的選擇：三個市佔環圖、四格數字、見證跑馬燈 | 玻璃圓餅、漸層球 | `ltc-share_*`、`ltc5_ring` | 同 01 環圖；見證跑馬燈同 04 |
| 表單 | 見面會照片＋壓在照片上的白色毛玻璃卡（meetup B 版語彙）、三步驟、v4 表單欄位、ISO 認證 | — | `ltc-book_*`；表單沿用 v4 既有 Form（`form-text_field`） | 把 v4 表單移入新卡片；送出鈕沿用 CTA Button 樣式 |
| — | 手機 sticky | — | 沿用 v4 `ltc-demo_sticky` 規則 | 首屏、表單可見或輸入聚焦時隱藏 |

v5 拿掉 v4 的客戶故事卡（5 則＋影片）、Jubo 的初衷、智齡是誰、原生 Tabs 機構選擇。核准前 Webflow Draft 頁不刪任何元素。落地頁一樣移除 Navbar、Footer、Announce Bar，保留 Global Style、Cookies。

## v4（Webflow Draft 現況）定義

受眾與轉換目標同上。價值主張「依機構類型提供長照管理系統，先看一件每天會做的事」；Section Flow 為首屏（理念＋服務）→ 機構選擇（原生 Tabs）→ 客戶故事 → Jubo 的初衷 → 智齡是誰 → 預約表單 → 精簡頁尾。元件與 IX3 細節見 [現況](current-state.md) 與 [部署](deployment.md)。
