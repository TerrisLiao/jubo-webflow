# 通用組 Google Ads 落地頁（預約系統展示）

狀態：**v8.10（教育平台正式 logo、Terris 用 ChatGPT 改寫的文案）已套用到 Webflow Draft 頁並發布到 staging，待 Terris 確認；production 未發布**。v8.10：05 卓越教育平台的佔位換成卓越教育中心官網的正式 logo（去背 PNG）加「卓越教育中心」字樣；全頁文案與 meta／OG description 由 Terris 用 ChatGPT 在 Designer 改寫，預覽已同步。v8.9：電子郵件必填、拿掉電話與 /contact 連結（名單都走表單）、Google Ads 名單追蹤（utm 隱藏欄位、`generate_lead`）、頁面名稱與 slug `ltc-system`、SEO／OG，並刪除舊頁的三個 IX3。v8.8 重做 06 預約表單（欄位分兩組、選項膠囊、7 個資安與隱私認證標章、手機單欄）。v8.7 的手機首屏是文案在上、真實系統畫面卡片牆在下；v8.5 改了 Jubo AI 卡、IoT 卡（併入設備清單）、通知小卡動畫、官網切換鈕與手機排版。staging（僅 webflow.io）是 v8.10（2026-12-15 09:12:12 UTC），production 未發布，頁面是 Draft。舊的 v4 Draft 頁 2026-12-14 已不在頁面列表，應是 Terris 手動刪除；它的三個 IX3 2026-12-15 已刪除。

- Webflow 頁面（v8.10）：「長照管理系統｜Google Ads 落地頁」，slug `ltc-system`（2026-12-15 前是 `weconnectcare`），Page ID `6b1a402d93e96b9d3e8d9012`，Draft。staging（v8.10，2026-12-15 09:12:12 UTC）：`https://jubo-health.webflow.io/ltc-system`。正式網址會是 `https://www.jubo-health.com/ltc-system`（未發布）。
- 舊頁（v4）：「【待刪除】Google Ad 廣告 Landing Page（v4 舊版）」，Page ID `6b175d6e6a9881cbf650f486`。2026-12-14 已不在頁面列表（list_pages 共 69 頁，沒有這頁）。
- v8.9 預覽：[preview/v8-preview.html](preview/v8-preview.html)（v8 到 v8.9 共用同一個檔案，v8 版本在 commit `26f39f7`，v8.1 在 `896903e`，v8.2 在 `2a195df`，v8.3 在 `ad28cf7`，v8.4 在 `e52cdb3`，v8.5 在 `5144e4b`，v8.6 在 `1d80b27`（被取代），v8.7 在 `94e2bc2`，v8.8 表單在 `df83384`、`6674ac1`、`e78eb20`，v8.9 在 `f553dad`、`e967f6e`，v8.10 在其後的 commit）。這是 Webflow 頁的依據，套正式站 shared CSS；頁尾有「審稿附註」，不上正式頁。
- Jubo AI 卡設計選項（2026-12-14，參考用；v8.5 依 Terris 回饋放大標誌、縮小字標）：[preview/v8.2-jubo-ai-options.html](preview/v8.2-jubo-ai-options.html)。
- 舊預覽：[v7](preview/v7-preview.html)（v7.1）、[v6](preview/v6-preview.html)、[v5](preview/v5-preview.html)（未建置）、[v4](preview/mobile-preview.html)（舊 Draft 頁的依據）。
- 數字出處：[reference/v5-數據來源.md](reference/v5-數據來源.md)；v6 之後新增的出處列在 v8 預覽的「審稿附註」與[現況](current-state.md)。
- [現況](current-state.md)｜[待辦](tasks.md)｜[決策](decisions.md)｜[歷程](changelog.md)｜[部署](deployment.md)
- 工作分支：`claude/exciting-bohr-1id5px`。

## 七項定義（v6 訂定，v7、v8 沿用）

| 項目 | 內容 |
|---|---|
| 受眾 | Google Ads 通用關鍵字進站的長照機構負責人、主任、行政，以手機為主 |
| 單一轉換目標 | 送出「預約系統展示」表單 |
| 價值主張 | 把時間還給照顧：智齡科技為住宿、日照、居服打造照護管理平台，紀錄、交班、核銷到評鑑一次串起，並有顧問陪跑 |
| 主要疑慮 | 你們是誰、做什麼？適不適合我的機構類型？真的能省時間嗎？導入後有沒有人幫忙？別人在用嗎？資料安不安全？ |
| 信任證據 | 2,800+ 機構、33 萬+ 使用者、30 億+ 筆資料；居服 65%／日照 46%／住宿 44%；松柏日照核銷 2–3 天 → 1 天；交班 +50%、改善報告 −90%（產品功能說明）；台大智齡聯盟起源、110+ 位夥伴、PointClickCare／MDX；7 則機構夥伴見證（v5 四則＋秉心居家三則）；教育平台數字；ISO 27001／27701／29191 |
| Section Flow | 首屏 → 01 產品 → 02 機構類型 → 03 認識智齡 → 04 顧問團隊 → 05 服務 → 06 預約 → 精簡頁尾（加手機 sticky） |
| Primary／Secondary CTA | Primary 是「預約系統展示」，出現在首屏、三個機構 pane、手機 sticky、表單。手機上同一畫面只出現一顆按鈕。Secondary 是首屏的頁內錨點「看看智齡怎麼用在你的機構」。不放外連 |

文案規則（Terris，2026-12-10）：標題不用逗號，一律兩行。首屏左上與頁尾各放一次 Jubo 智齡科技 logo。

v7 視覺規則（Terris，2026-12-10）：
- 除了頁尾，全部用白色或淺色底；背景的漸層圓球拿掉。
- 內容要簡潔直覺，給第一次看到智齡的人看。手機只留一顆按鈕，不用框把按鈕包起來。
- Jubo AI 原本用完整的 N.Copilot 標誌（圖形加字標），v8.2 只留 N.Copilot 的幾何圖形，下方寫「Jubo AI」（見下方 v8.2 規則）。IoT 等其他產品不另做 logo。（漸層色圓點在 v8 改成上方畫面卡，見下方 v8 規則。）
- 照片以真實照片為主：客戶見面會的照片只用在見面會相關內容；顧問用 /internship 拿麥克風講解的照片；台大起源段用 /company 辦公室照片。
- 服務區參考資安頁的 Bento 卡：上半圖片、下半文字，搭配站內 gradient。

v8 視覺規則（Terris，2026-12-10）：
- 首屏的環型設計用回來（v6 的雙環），配合淺色底改成淺色玻璃環。
- 首屏顏色和其他區塊稍微不同：青綠 → 長春花藍 → 淡紫的淺色漸層，底部漸隱到頁面底色。
- （v8.1）首屏資訊要少：拿掉首屏下方那一排資訊，桌機是四項服務列，平板與手機是數字列。桌機的數字膠囊與機構小卡留在環上。
- （v8.1）串接的 IoT 要寫出明確的廠商與產品名稱，不用跑馬燈。
- 01 產品的每張功能卡都是白卡：上方是漸層底的畫面，下方是標題與說明。畫面放真實產品畫面（照護管理系統、Hi 居服 App、家屬 LINE）或 HTML 小畫面（Jubo AI 提問框、IoT 量測面板），不再用漸層小圓點。參考 Terris 提供的兩張功能卡圖。

v8.2 規則（Terris，2026-12-14）：
- 首屏三張機構小卡用官網原本的機構圖示（首頁選單的住宿型機構月亮、日照中心太陽、居服單位愛心手），圖示旁寫「住宿型／日照型／居服型」。
- 主卡三個游標（護理師／社工／照服員）要來回點擊，做成循環動畫。
- Jubo AI 的標誌就是 N.Copilot 的幾何圖形（星芒，品牌檔 `n-copilot-mark`），放在「Jubo AI」字樣上方，不寫 N.Copilot。卡片主標題就是「Jubo AI」，代表智齡的 AI 技術，不是單一產品；內文可以提到有哪些 AI 功能。「Jubo AI」字樣目前用 Jubo 字標加漸層「AI」，寫法待確認。

v8.5／v8.7 規則（Terris，2026-12-14）：

- 01 產品卡每一張都要有動畫。IoT 設備清單不單獨成區，併入 IoT 卡（「智齡 IoT 生態圈」），卡片最下方放按鈕連到官網 IoT 頁。
- 機構類型切換鈕要用官網規範（top-switcher），手機也要好看；手機數字卡不能佔太多空間；手機從機構類型到顧問團隊要好讀。
- 手機首屏參考 SaaS 首頁的手機版：文案在上，下方用真實系統畫面做卡片牆（Terris 選的 C）。

v8.4 規則（Terris，2026-12-14）：

- 這頁以手機為主要設計，手機版要像 app 一樣流暢、乾淨、有 SaaS 的 UI 感，並和桌機區隔（參考 Mobbin 的 app 歡迎頁與 Terris 提供的 Linktree 截圖）。
- 手機首屏：滿版一個螢幕高；主視覺用真實產品畫面；主要按鈕滿寬放在底部，捲動後由底部浮動按鈕在同一位置接手。

v8.3 規則（Terris，2026-12-14）：
- 整體設計要回到官網規範：官網已有的元件與 class 直接用，不另做外觀。區塊 eyebrow 用 Section Tag 元件，區塊標題用官網 section header；數字用官網 Stats 數字卡；客戶見證用官網 testimonial 疊卡。
- 03 用新辦公室的照片；「真人專屬顧問」用 /internship 戴耳機麥克風的顧問照；卓越教育平台要放 logo。
- 市佔環要精細：刻度、圓頭進度環、端點，數字跟著環一起跑。

## Section Flow 與元件對照（v8.7）

Section Flow 由 Terris 在 2026-12-10 直接指定，並要求直接建置。依[設計權威分層](../../standards/設計權威分層與頁面選擇矩陣.md) §1，這份指示就是 Section Flow 的確認依據。版型參考 Mobbin。

| # | 區塊（H1／H2） | 回答的問題 | Mobbin 參考 | Webflow 做法 |
|---|---|---|---|---|
| 首屏 | 「把時間／還給照顧」：淺色品牌漸層底、淺色玻璃雙環、青綠 logo、說明、CTA；桌機環上有數字膠囊與機構小卡（v8.2：小卡是機構圖示加「住宿型／日照型／居服型」；v8.1 拿掉下方四項服務列；平板、手機不放數字列）。v8.7 手機（767px 以下）：導覽列標誌靠左加黑底按鈕；文案在上（使用機構數標籤、主標、說明、滿寬按鈕、看產品介紹）；下方真實系統畫面卡片牆（8 張畫面兩欄斜放、反向慢捲）與三個數字；雙環與小卡收起（v8.4 的 app 歡迎頁已取代） | 我們是誰、做什麼、誰需要我們 | Ease 的首屏與產品膠囊；手機參考 Mobbin 上 Dovetail 的卡片牆首屏 | `section_ltc6-hero`；第二行用 `gradient-headline`；雙環 `ltc6-hero_rings`（進場放大寫在頁面 head code）；CTA Button 實例；手機卡片牆 `ltc6-hero_wall`（既有 asset，捲動動畫寫在頁面 head code）、數字列 `ltc6-hero_stats` |
| 01 | 產品「一個平台／串起每天的照護」（v8.3：官網 section header，導入成效改用官網 Stats 數字卡）：五張上方畫面卡，照護管理系統（主卡：系統畫面加護理師／社工／照服員游標）、Jubo AI（v8.2：N.Copilot 幾何圖形在上、「Jubo AI」字樣在下，標題「Jubo AI」，提問框與三個 AI 功能標籤）、行動 App（Hi 居服 App 畫面）、智齡安心寶（家屬 LINE 血壓趨勢）、IoT（v8.5：「智齡 IoT 生態圈」，方格上 8 張合作廠商 logo 輪流亮起、中央「40+ 家」，最下方 Glass Button「查看 IoT 設備列表」連到官網 IoT 頁；原本的四類設備卡併入這張）；加上導入後數字。v8.5 起每張卡都有動畫（App／安心寶通知小卡、Jubo AI 方格與標籤） | 有哪些產品 | Slash、Superhuman 的 bento；Terris 提供的功能卡圖 | `ltc6-product_*`；畫面底色用站內 `gradient-bg` 色 combo；產品畫面綁 asset；提問框流動與游標移動點擊循環寫在頁面 head code；IoT 卡 `ltc6-product_visual is-tiles` 加官網 Glass Button 實例 |
| 02 | 機構類型「選擇你的機構類型／看看日常怎麼變輕鬆」：住宿、日照、居服 | 適不適合我 | Headspace、Beside 的客群分流 | v8.5 起切換鈕用官網 top-switcher（`top-switcher_wrapper is-product`、`top-switcher_item`），按鈕加 `data-ltc-tab`、pane 加 `data-ltc-pane`，由頁面 footer script 切換按鈕的 `is-active` 與 pane 的 `is-ltc-on`，不用 Webflow Tabs 元件；三個 pane 各有市佔環、三項好處、常用模組、CTA；CTA 外層 `data-ltc-org` 會把機構類型帶入表單 |
| 03 | 認識智齡「從台大研究室出發／走進全台長照現場」：起源、新辦公室照片、數字（v8.3：官網 Stats 數字卡 2,800+／110+／33 萬+）、國際夥伴、四項強項、創辦人引言 | 團隊是誰、強項是什麼 | Customer.io、Mistral 的 about 加數字 | 淺色區；照片綁 asset；數字用官網 Stats 元件與 `_3col-grid`；強項四格（手機左右滑） |
| 04 | 顧問團隊「導入那天開始／顧問一路陪著你」：顧問照片、導入三階段 | 導入後有沒有人幫忙 | Intercom、Cake 的支援區 | 官網 section header；三階段卡 |
| 見證 | 「機構夥伴怎麼說」（v8.3 新增，取代 04 的跑馬燈）：3 則機構見證 | 別人用得怎樣 | 官網 testimonial cards | 官網 `section_testimonial_cards` 疊卡，`content-item-1／-2／-3`；左欄桌機黏住（頁面 head code） |
| 05 | 服務「不只一套系統／還有一整套服務」：六項服務、卓越教育平台（v8.3：logo 位置、官網 Stats 數字卡；v8.10：正式 logo） | 除了系統還有什麼 | 資安頁 Bento 卡 | 六張上圖下文 bento 卡（手機左右滑）加教育平台卡；數字用官網 Stats 元件與 `stats_grid` |
| 06 | 預約「預約一場展示／看看能省下多少時間」：三步驟、表單、ISO 認證 | 下一步怎麼做 | Contractbook、Customer.io 的 demo 表單 | 沿用 v4 原有 Form（表單名稱不變），新增機構類型下拉 |
| — | 精簡頁尾、手機 sticky | — | — | 頁尾放 logo 與隱私權政策；sticky 只有一顆浮動按鈕，在首屏、表單可見時隱藏（頁面 footer script） |

新 class 前綴：`section_ltc6-*`、`ltc6-*`、`ltc6_*`。

動畫分兩處：
- 頁面 head code 依 reduced-motion 決定是否加 `is-motion`。v8.1 起不在 `html` 加 `scroll-behavior:smooth`（平滑捲動與錨點交給全站 Lenis），並在本頁隱藏 Page Gradient BG，避免捲動延遲（見[決策](decisions.md)）。
- 頁面 footer script（v8.3，約 3.7 KB）負責 `[data-reveal]` 進場、SVG 市佔環、機構類型分頁、表單帶入與手機 sticky。數字跳動由官網 Stats 元件與站上 Flowbase countup 處理，v8.3 起沒有跑馬燈。

v6 之後都不用舊頁的三個 IX3。它們的範圍設定包含舊頁與現行頁，但動畫目標是舊頁元素、`data-ix-rise` 與 v4 class，現行頁沒有對應元素。舊頁已刪除；三個 IX3 2026-12-15 已刪除（Terris「舊的可以刪除」）。

落地頁不放 Navbar、Footer、Announce Bar，保留 Global Style、Cookies、page-wrapper、main-wrapper、Page Gradient BG。Page Gradient BG 元素保留，但 v8.1 起本頁用 head code 隱藏：各區塊都有底色，這一層本來就看不到，它的整頁模糊動畫會拖慢捲動。

## 舊版

- v8.6（2026-12-14，只在本機預覽，commit `1d80b27`）：手機首屏放大裁切單張真實交班畫面，配通知與 AI 交班摘要卡。Terris 回「hero還是不夠好」，改成 v8.7。
- v8.4（2026-12-14，同一個 Draft 頁，曾發布到 staging）：手機首屏是 Linktree 式 app 歡迎頁（標誌置中、微傾的 Hi 居服 APP 畫面加家屬血壓卡）；01 的 IoT 卡是量測面板，下面另有四類 16 項設備卡；機構類型是自製圖卡選單。Terris 反映首屏大圖不好看，並要求 IoT 併入卡片、切換鈕用官網規範、手機數字卡精簡，做 v8.5～v8.7。
- v8.3（2026-12-14，同一個 Draft 頁，沒有發布）：手機首屏約 460px 高、不是滿版，雙環擠在文字後面，機構小卡與數字膠囊在手機全部隱藏，按鈕依文字寬度置中。桌機與平板和 v8.4 相同。Terris 要求手機首屏滿版、有自己的設計，做 v8.4。
- v8.2（2026-12-14，同一個 Draft 頁，沒有發布）：區塊標題是自製的「01 — 標題」，數字是自製數字卡，04 裡有 7 則見證跑馬燈，市佔環是 CSS conic-gradient，03 是舊辦公室照「正式成立」。Terris 要求回到官網規範，做 v8.3。
- v8.1（2026-12-11，同一個 Draft 頁，曾發布到 staging）：首屏機構小卡只有文字「住宿／日照／居服」，主卡游標只上下浮動，Jubo AI 卡用 N.Copilot 標誌與標題。Terris 要求改回機構圖示並加上「住宿型／日照型／居服型」、游標來回點擊、改成 Jubo AI 標誌，做 v8.2。
- v8（2026-12-10，同一個 Draft 頁，曾發布到 staging）：首屏下方有四項服務列，平板與手機首屏有數字列；IoT 是設備類型的跑馬燈。Terris 看 staging 後反映捲動嚴重延遲、首屏資訊太多、IoT 沒有明確名稱且不好看，改成 v8.1。
- v7.1（2026-12-10，同一個 Draft 頁，曾發布到 staging）：淺色版面、首屏沒有環圈、01 功能卡用漸層小圓點與 N.Copilot 標誌，主卡左右排版。v8 依 Terris 回饋把環圈用回來，功能卡改成上方畫面。
- v6（2026-12-10，同一個 Draft 頁，曾發布到 staging）：深色首屏與白色 logo、背景漸層球、03 深色區、張麗君名片與秉心三則引言、六格服務。v7 依 Terris 回饋改成淺色、簡化、真實照片。
- v5（2026-12-10，只在 Git）：見面會風格首屏，加上省時數據、模組循環、三層平台、IoT、市佔環圖。v6 保留它的視覺語彙與數字，Section Flow 改依 Terris 的新指示。
- v4（2026-12-09，舊 Draft 頁）：首屏理念與服務 → 機構 Tabs → 客戶故事 → 初衷 → 智齡是誰 → 表單。細節見[歷程](changelog.md)。
