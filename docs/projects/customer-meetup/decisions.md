# 決策

## 現行決策（2026-12-10 稍晚：滿版 Hero＋開場鎖捲動）

- 使用者直接描述效果並問能不能做，這次直接建在 staging 給影片，沒有另出示意。
- 滿版用結構調整：把面板移出 `container-large`，而不是改共用 `padding-global`／`container-large` 的值或加負邊距。
- 高度用 `100svh`：手機以工具列展開時的可視高度計，第一眼剛好是整個 Hero，工具列收合時也不會被裁到。
- 「置中」做成視覺中心：文字群比幾何正中略高 2～4rem，讓花瓣扇在底部不壓到副標。
- 「藍底進來」用新增的 `meetup_hero-wash` 圖層由下往上升起，而不是移動整個面板：面板是捲動視差 `i-bcaa9bcd` 的觸發元素，移動它會讓 ScrollTrigger 起點算錯。IX3 在啟動前會把動畫目標設成 `visibility: hidden`，所以不會先閃出藍底。
- 花瓣「翻上來」用 rotationX 90°→0°（以底邊為軸、每片自己的 1000px 透視），保留 combo 上的扇形角度；由左到右依序，比原本的中間往兩側更像「一片一片」。
- 「鎖住」必須用頁面層 JS：站上的 Lenis 會攔截滾輪，IX3 只能改 overflow 擋不住；`lenis.stop()` 會對滾輪與觸控 `preventDefault`。只擋滾輪與觸控、不設 overflow（不會因捲軸消失造成版面跳動），也不擋鍵盤（無障礙）。以 `data-*` 屬性當鉤子（依 GSAP 規範，不用 class）。放開條件綁在最後一片花瓣的不透明度，與 IX3 實際播放時間同步；另有 4.5 秒上限與 IX3 沒啟動時 2 秒放開的保底。

## 前一版決策（2026-12-10 深夜：下方 B 版＋Hero 改 Jubo 青色）

- 使用者從 A／B／C 選 B「左右交錯＋花瓣細線標記」，說「試試看 B」，因此直接在 Designer 建，沒有再出單獨示意。
- 一張照片只配一張玻璃卡，卡片用負邊距壓住照片邊緣（不用 absolute），手機改成照片下方往上疊，版面仍是正常文件流，IX3 的 `y` 位移不會和定位衝突。
- 線條只當點綴：02、05 各一個五片細線花瓣標記（呼應 Hero 花瓣扇），03 每列一條 1px 編號短線；不加連結線、不加浮動膠囊。
- 03 原本的瑞士切卡 scrub 動畫刪除，改每列一次性進場：使用者覺得下方凌亂，捲動中一直變化的效果先拿掉。
- Hero 底色用變數 `primary/accent`（#00b2c0），疊深青 rgba 漸層讓花瓣與白字有層次；白字在 #00b2c0 上的對比約 2.6:1，低於 WCAG AA（大字 3:1），已告知使用者，維持使用者指定的顏色。
- 05 照片用全體大合照（B 示意用的同一張），和 04 便當格第一張重複；已告知使用者，可再換。
- 中文標題與引言用 `word-break: keep-all`＋`overflow-wrap: anywhere`：只在標點後換行，過長時仍可斷開，不會溢出。內文段落維持一般中文換行。
- 全部是本頁 class 與 combo，沒有改共用 Component、utility、Variable，沒有自訂 CSS 或 HTML Embed。

## 前一版決策（2026-12-10 晚：花瓣扇形 Hero＋第三版文案，Hero 沿用、下方已改 B 版）

- 取代下方第 10 款拱形層 Hero。使用者要文字全部置中、Logo 在標題正上方，並偏好較早的玻璃拼貼氣質；先做五款晶透動態示意，使用者選第 04 款「花瓣扇形」。
- 花瓣用原生 Div＋本頁 class（旋轉寫在 combo 的 `transform`），動畫用 IX3；不用 HTML Embed 畫花瓣（AI 工作守則鐵律 4）。
- 花瓣保留 `backdrop-filter: blur(6px)`：拿掉後交疊處變成清楚的線框，玻璃感變弱。為了消除 blur 與顆粒混色造成的接縫，刪除 Hero 的 SVG 顆粒。
- 花瓣扇用 IX3 一次性的「由 −3° 擺正」取代示意稿的無限呼吸擺動：IX3 API 沒有可用的 repeat／yoyo 設定，避免寫入不會生效的欄位。
- 文案以使用者第三版原樣上線；第三版沒有 05 的說明與按鈕文字，沿用第二版並告知使用者。
- 下方區塊（02、03、05）的玻璃卡新版型先出 A／B／C 示意，使用者選定前 Designer 不動版型（之後選 B，見上方）。

## 更早決策（2026-12-10：第 10 款拱形層 Hero＋第二版文案，Hero 已取代）

- 取代下方拼貼字型 Hero。使用者要求白字、注意字重、用真的 Logo，並先看十款示意再做；選定第 10 款。
- Logo 用官網 header SVG 的英文字標部分（Jubo 四個 path），不用整套中英 Logo、不用文字模擬；內嵌 SVG 以 `currentColor` 吃白色變數，桌機 12rem 寬（使用者要求放大）。
- 標題字重 500：白字配飽和藍漸層，700 太重、400 在手機偏細。
- 拱形用 CSS 邊框橢圓，沒有新增圖片資產；手機改較寬較矮的比例，避免變成細長的線。
- 文案以使用者 2026-12-10 版本原樣上線；活動卡改四張，原抽獎卡併入「午茶交流與活動抽獎」。
- Section Tag 照使用者文案帶編號（「02 — 活動初衷」等）。
- CTA 已確定連 LINE 官方帳號，取代先前「LINE 或 /news」的待決事項。
- 這次直接建在 staging 後給桌機／手機截圖，沒有先另出手機示意圖。

## 現行決策（2026-12-09 夜：使用者文案＋拼貼字型 Hero）

- 文案以使用者提供版本為準，原樣上線（含「積分課程」），取代先前「不放積分」的限制與團隊角色卡。
- 不要 header、不要 footer：使用者明確要求，只保留 JP 頁同款回頂箭頭。
- Hero 不再用照片：使用者給七張參考圖要求「排列文字」並「用這些元素拼湊」。選黑字配淺色漸層（抖音參考的配色），而不是白字配飽和綠：黑字對比高，也符合「區塊不用深色背景」。
- H1 拆成五個 span，用 `display: contents` 讓字落在面板格線上；螢幕閱讀器仍讀到完整「客戶見面會」，不另加 aria-label。
- 裝飾全用 CSS（漸層、blur、backdrop-filter）與一段 SVG 顆粒，沒有新增圖片資產；顏色用漸層與 rgba，文字色用 Jubo 變數。
- 照片區改便當格，讓大合照當主角；不同比例的照片用固定列高＋`object-fit` 裁切，不依賴每張照片的原始比例。
- CTA「探索最新活動消息」暫時仍連 LINE；是否改連 /news 待使用者決定。

## 現行決策（2026-12-09 最終：照片 Hero＋團隊格線＋鎖屏堆疊卡）

- 取代下方「簡潔玻璃＋滑動卡片」。使用者指出前版違反設計規範、卡片沒鎖屏、少了真實照片。
- Hero 照 Mobbin 的 [Altitude](https://mobbin.com/api/mcp/short/p42YE8em)（使用者從十品牌中選定）：圓角照片面板、置中 Tag／標題／說明／按鈕、底部毛玻璃資訊列。照片用現場滿座照，遮罩用 teal 漸層，讓深色只在面板內。
- 新增「現場有誰」：PM、客戶成功、業務、設備夥伴。使用者明確要求，這也是見面會和線上課程最大的差別。
- 活動內容改成鎖屏堆疊卡，照 Mobbin 的 [VEED](https://mobbin.com/api/mcp/short/U7csDzRc)：用站上既有 Tier B `product-scroll-card`，加本頁 combo 做 sticky 與遞增 `top`。不用 JS，reduced-motion 下仍是可讀的靜態卡片。
- 全頁用 Tier A 元件：Section Tag、CTA Button、`img-mask`、`section-header_wrapper`；不改共用元件，只加本頁 combo。共用 `cta-button` 在直向 flex 會被 `flex-grow` 拉高，用本頁包層解決，不改元件。
- 順序照活動頁規範：活動價值 → 現場有誰 → 議程 → 報名。
- 本頁不再有 ambient loop，動畫只剩進場。

## 現行決策（2026-12-09 晚：簡潔玻璃＋滑動卡片）

- 取代下方「全螢幕＋鎖屏敘事」。使用者認為鎖屏敘事與小照片卡不夠好，要求簡潔的軟體公司風格。
- 卡片結構照 `/weconnectcare`（Google Ads 一般組頁）：一張卡講一件事，橫向滑動，開場卡＋內容卡＋結尾 CTA 卡。視覺照使用者四張參考圖：淺色漸層、毛玻璃、漸層字、膠囊按鈕。
- Hero 加入 LINE 按鈕（之前決定開頭不放 CTA）：使用者要的是像軟體產品頁的動作入口；底部仍保留原 LINE CTA 元件。
- 滑動用原生 CSS scroll-snap，不加 JS 或輪播套件；手機卡片延伸到螢幕邊，露出下一張提示可滑。
- 文案只保留一句一事，事實範圍不變（春秋兩季、北中南、地點與議程依各場公告、產品新知、專業交流、IoT、午茶、扭蛋抽獎）。
- 動畫減為 5 組頁面限定 IX3，光暈漂移是唯一 ambient loop。

## 現行決策（2026-12-09 晚：全螢幕＋鎖屏敘事）

- Hero 改全螢幕、無卡片外框；現場照當背景；Logo 置中在最上方；只留中文標題，刪英文副標。取代「外側圓角留白 Hero」。
- 三張資訊卡（一年兩季／北中南／實體活動）不放 Hero，改成鎖屏敘事的第 01、02 幕，並補 03–05 幕；內容仍只用既有事實（春秋各一輪、北中南、地點與議程依各場公告、產品新知、專業交流、IoT、扭蛋、午茶），不新增場次、日期、獎品承諾。
- 「鎖住螢幕」用原生 CSS sticky 疊幕＋停留空間做，而不是 ScrollTrigger pin 或自訂 JS：不需 custom code、不與 Slater 的 Lenis 衝突、reduced-motion 時仍是可讀的靜態疊幕。
- 每幕兩段觸發（零高度 sentinel 進場、dwell 鎖住後），避免直接量測 sticky 元素造成觸發位置漂移。
- 每幕動畫各不相同（逐字彈起、逐字放大、上升、收焦、旋轉彈入）；手機保留動畫（使用者要的就是手機滑動體驗，且是 play-on-enter 不是 scrub）。
- 光暈漂移是本頁唯一 ambient loop。

## 前一版決策（2026-12-09）

使用者否決前輪純靜態版本，要求參考其他官網頁面、Mobbin SaaS、更寬 margin、swipe、更多動畫及派對感，並再指示「繼續完成工作」。已依此套用草稿。[設計紀錄](design-review.md) 與 [現況](current-state.md) 為目前權威。

- 維持置中照片 Hero、開頭無 CTA、北中南、實體活動及底部原 LINE CTA。
- Hero 換有人群的現場照；加寬本頁 section 留白，不改共用 utility／container。
- 五項常見內容保留，改為可滑動的原生 scroll-snap 卡片，露出下一張；不自動換頁。
- 參考使用者指出的通用組展示草稿 story-track；公司頁提供 Hero 語彙，實習頁提供交錯照片參考。這些是材料，不複製整頁或改來源頁。
- 新增三張錯落照片與 10 組頁面限定 IX3；取代前輪「完全靜態」決定。移除的舊 13 組動畫不恢復。
- 原圖、通用議程與事實約束不變；不列固定講者、時段、積分或獎品。
- 原生定義保存於 ix3-interactions.json；本機 motion-preview.js 僅作對照播放器，不寫入網站 custom code，也不冒充 Designer Preview。
- 原生 snapshot 發現 grid 跨欄未依預期呈現，照片牆改本頁 flex-wrap；保留圖片、元素 ID、IX3 目標與手機團隊主圖。活動標題用本頁 class 明確換行。
- 依使用者指示只以 MCP／snapshot 檢查，不要求雲端登入。已讀回 Preview mode；快照只作視覺證據，時序播放由使用者現場觀察確認。
- Draft、排除 sitemap、未 Publish。

以下為歷史紀錄，表中的「採用／待審」只代表當時狀態。

## 歷史決策與提案

| 日期 | 決定／提案 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|---|
| 2026-12-08 | 見面會抽成獨立頁，不進 Navbar／Footer，只由 Welcome Pack QR code 進入 | 待審 | 使用者需求 | `/resources/education` 段落為唯一入口 |
| 2026-12-08 | **頁面不做報名、不放季別場次，內容常設不需維護**；只在頁尾導向官方 FB／LINE 看下一場消息 | 採用（Terris 指示） | 報名入口已有 Microsoft Forms、FB、系統公告；這頁流量低，不值得每季維護 | 第一版的「報名中／籌備中」雙狀態、場次卡、底部報名列、場次 CMS |
| 2026-12-08 | 視覺走研討會官網風格（參考 Google Cloud Next、Dreamforce 的熱鬧感），配色取自見面會背板（深藍＋萊姆）與 Welcome Pack 卡片 | 待審 | Terris：「make it look fun」 | 第一版的卡片延伸式淡色版面 |
| 2026-12-08 | **不使用 Welcome Pack 上的圖片**；改用 Webflow Assets 既有的見面會現場照 | 採用（Terris 指示） | 卡片插圖不宜重複使用 | 第二版原型的卡片插圖拼貼 |
| 2026-12-08 | 配色改回 Jubo Variables（accent、Ocean、黑、light-teal、purple 光暈），不新增見面會專用色票 | 採用 | Terris：「符合 Jubo 顏色」；不改共用 Variables | 第二版的萊姆＋深藍自訂色 |
| 2026-12-08 | 版面走大型活動／媒體專題風格：滿版現場照 Hero、編號 section 標頭（01 About…）、大字跑馬燈、bento 照片牆 | 採用 | Terris 指定參考天下雜誌大型活動；天下頁面（`cw.com.tw/feature/topic/45thforum`、`/feature/topic/2026cw2000`、`/feature/event/2026cw2000`、`/feature/event/2026nstc`、`/feature/topic/wowclass`）因 Cloudflare 驗證／403 無法讀取，風格依一般大型論壇專題頁慣例推斷 | 第二版彩色卡片 |
| 2026-12-08 | 動態以 IX3 建立 13 個 After Effects 式動畫（遮罩逐行、縮放收焦、畫線、視差、跑馬燈），全部限本頁 scope；進場類 reduced-motion 直接到結尾，循環／視差類不播放 | 採用 | Terris：「善用 after effect IX3 animation」 | 第二版只有跑馬燈 |
| 2026-12-08 | **不放確切議程**：活動內容只寫四類通用內容（產品新知／專業交流／實機體驗／夥伴交流），並註明議程以各場公告為準；hero 第三個事實由「一個下午 13:00–17:00」改為「實體交流・議程依各場公告」 | 採用（Terris 指示） | 每場議程不同 | 「一個下午，六件值得來的事」（主題演講、產品專場、長照積分課程、IoT、午茶、扭蛋） |
| 2026-12-08 | LINE 按鈕使用共用 CTA Button 元件實例（只設 Text／Link props） | 採用 | 與站上按鈕動畫一致；不複製元件 | 手刻 `.cta-button` 結構 |
| 2026-12-08 | QR code 指向永久短網址（建議 `/meetup`） | 待審 | 卡片印刷後會用很多年 | — |

## 歷史頁面七項定義（已取代）（依[設計權威分層與頁面選擇矩陣](../../standards/設計權威分層與頁面選擇矩陣.md) §1）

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

## Webflow 實作建議（第二版時寫的，部分已被上表取代）

- **Slug**：`/meetup`；`noindex`、排除 sitemap、不放導覽連結。QR 印 `https://www.jubo-health.com/meetup?utm_source=welcome-pack&utm_medium=qr` 以便 GA4 分辨流量。
- **全靜態**：不需 CMS；內容不寫年份、日期、場地，只寫常設事實（春秋兩季、北中南、半天）。
- **Layout**：依 [AI工作守則](../../standards/AI工作守則.md) §4 做獨立頁（刪 Navbar／Footer／Announce Bar，保留 Global Style、Cookies）；新 class 用 `meetup_*` folder。
- **色彩**：萊姆 `#d6e03a`、深藍 `#0f2a44`、紫 `#6a3fb5`、長春花藍 `#8aa5e3`、青綠 `#5fcfcb` 都不在 Jubo Variables；需 Terris 授權新增（如 `meetup/lime`、`meetup/navy`…），或對應到最接近的既有變數。
- **動態**：只有跑馬燈一個（可用 Webflow IX 或 CSS keyframes，reduced-motion 時停止）。
- **素材**：現場照片 `/resources/education` 的 10 張只有 400px 寬，手機 2x 顯示偏糊；建議向活動窗口要原圖。卡片插圖需設計提供原檔（PNG 透明底或 SVG）。

## 參考

研討會風格（Mobbin，2026-12-08）：[Maze Disco Conf 跑馬燈](https://mobbin.com/sites/sections/f1932dd7-d181-45e1-a395-1b42541895d6)、[Eventbrite Reconvene 大字主視覺](https://mobbin.com/sites/sections/d2ac77c3-af65-4cfb-9f59-227d98a51578)、[Stripe Sessions 現場照 Hero](https://mobbin.com/sites/sections/a258f377-b240-4343-a509-2f8244634404)、[Mural 彩色色塊](https://mobbin.com/sites/sections/9a2d0906-73c2-42c0-ac01-f44a4cf3c8ee)。

第一版（已取代）參考：Meetup、Shazam、DICE、Sana 的活動詳情與「開放時通知我」模式。
