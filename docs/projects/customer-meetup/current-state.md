# 現況

## 本輪接續狀態（2026-12-08）

- 使用者否決第三版的視覺，要求符合官網規範並重新做 Mobbin／大型活動研究。
- 已完成 [改版提案與元件對照](design-review.md)、[手機優先靜態提案](preview/index.html) 及五個寬度的 Chromium 檢查。
- 即時讀回確認：現版黑底／Ocean 底違反一般 section 不用深色滿版的規範；hero／marquee 核心包層、H1 階梯及 SEO 舊文案也需處理。
- **尚未寫入 Webflow**：依設計矩陣 §1，先讓 Terris 確認 Section Flow 與元件對照。Designer 仍是下方第三版，不因本機提案而推定已更新。
- 尚未發布 staging／production。

## 既有 Designer 第三版（本輪讀回，尚未替換）

- 文件更新日期：2026-12-08
- Webflow 驗證日期與方式：2026-12-08，Webflow MCP（Designer 已連線）讀回元素樹、樣式與 IX3；`element_snapshot_tool` 截圖 hero、program、gallery、follow 四區（Designer 以手機寬度渲染）
- 頁面：`/meetup`，Page ID `6b17af538b547212ee505c1b`，title「客戶見面會（Welcome Pack QR 草稿）」，**Draft**、排除 sitemap
- 採用版本與範圍：Webflow 草稿（第三版），未 Publish
- 來源分支：`claude/elegant-hypatia-15nrwe`

## 頁面結構（Webflow，讀回確認）

`page-wrapper` > [Global Style] [Cookies] `main-wrapper` > 六個 section。沒有 Navbar、Footer、Announce Bar、Embed。

| # | Section | 背景 | 內容 |
|---|---|---|---|
| 1 | `section_meetup-hero` | 現場照片＋黑色漸層＋紫青光暈 | 「客戶見面會」大字、Jubo Client Meetup、一句介紹、三個常設事實（一年兩季／北・中・南／實體交流，議程依各場公告） |
| 2 | `section_meetup-intro` | 白 | 01 About：「好的產品，從現場的聲音開始。」＋說明＋四個標籤（新產品發表／專業交流／北中南實體場次／智齡客戶專屬） |
| 3 | `section_meetup-program` | Ocean | 02 Program：「每一場都不太一樣，但大致會有這些。」四類：產品新知、專業交流、實機體驗、夥伴交流；附註「實際議程以各場活動公告為準」 |
| 4 | `section_meetup-marquee` | 黑 | 大字跑馬燈：客戶見面會・We Connect Care.・台北・台中・高雄・一期一會・See you there. |
| 5 | `section_meetup-gallery` | bg-grey | 03 Moments：7 張現場照片 bento 格線（桌機 12 欄／平板 6 欄／手機 2 欄）＋說明卡 |
| 6 | `section_meetup-follow` | 黑 | 04 Next：下一場資訊看 Jubo 系統、FB、LINE；CTA Button 元件「加入 LINE 官方帳號」→ `https://lin.ee/Clf7lXr`；頁尾「前往 Jubo 官網」 |

- 新 class 都用 `meetup_*` / `meetup-*` 前綴；純色都綁既有 Jubo Variables（primary/accent、Ocean、neutral/*、gradient/*）。沒有新增 Variables、沒有改共用元件或 utility。
- 照片：全部來自 Webflow Assets 的見面會現場照（精選一～四、DSC_1435／1544、2025h2 團隊合照），**沒有使用 Welcome Pack 圖片**。
- 文案不寫確切議程、講者、時段或積分點數（Terris 2026-12-08：每場議程不同）。

## IX3 動畫（13 個，scope 皆限本頁）

| ID | 名稱 | 觸發 | 內容 | reduced-motion |
|---|---|---|---|---|
| `i-7c13021e` | Meetup Hero Intro | 頁面載入 | 照片 1.12→1 縮放、光暈淡入、標題逐行遮罩上推、漸層線由左畫出、三個事實依序浮現 | 直接到結尾 |
| `i-8a5d17c7` | Meetup Hero Glow Loop | 頁面載入 | 光暈 40 秒一圈緩慢旋轉 | 不播放 |
| `i-11931430` | Meetup Hero Parallax | 捲動 scrub | 背景 yPercent 0→12（small／tiny 不播放） | 不播放 |
| `i-82ad731b` | Meetup Marquee Loop | 捲動進出 | 跑馬燈 30 秒循環，離開視窗暫停 | 不播放 |
| `i-145080a1` | Meetup Intro Reveal | 捲動 top 85% | 標籤、標題逐行、內文、標籤 pop | 直接到結尾 |
| `i-c76880d7` | Meetup Program Header Reveal | 同上 | 標籤＋標題逐行 | 直接到結尾 |
| `i-9f4c28d6` | Meetup Program Rows Reveal | 每列各自捲動 | 該列淡入上浮 | 直接到結尾 |
| `i-4cbd307a` | Meetup Program Rule Draw | 每條線各自捲動 | 分隔線由左畫出 | 直接到結尾 |
| `i-2cf5b4e0` | Meetup Gallery Header Reveal | 捲動 | 標籤＋標題逐行 | 直接到結尾 |
| `i-bea146ca` | Meetup Gallery Items Reveal | 每張各自捲動 | 照片框上浮＋0.94→1 | 直接到結尾 |
| `i-aa15a44c` | Meetup Gallery Image Zoom | 每張各自捲動 | 照片 1.15→1 收焦 | 直接到結尾 |
| `i-01c1216e` | Meetup Gallery Caption Reveal | 捲動 | 說明卡上浮 | 直接到結尾 |
| `i-f057b9c3` | Meetup Follow Reveal | 捲動 | 標籤、標題逐行、內文、按鈕 pop、三個管道由左滑入 | 直接到結尾 |

## 未驗證／待確認

- **動畫只建立、未實際播放**：`element_snapshot_tool` 不執行 IX3。每列／每張照片各自觸發的 `wf:trigger-only` 行為、中文 splitText 逐行效果，需在 Designer Preview 或 staging 確認。
- **Designer 截圖的光暈呈灰色硬邊圓盤**：同一段 CSS 在 Chromium（Playwright）中為正常柔和漸層，判斷為截圖渲染問題；已移除 follow 光暈的 `filter: blur` 以降低手機負擔。hero 光暈仍保留 blur，需在 Preview 目視確認。
- 中文字型：whtml 建置只保留 `Poppins`，中文走系統字型 fallback（與站上其他頁相同狀況）。
- `noindex` 尚未設定（Webflow 無原生開關，需在頁面 head 加 meta，屬 custom code，待授權）。
