# 現況

**2026-12-09 最新：使用者提供的五段文案＋拼貼字型 Hero＋瑞士切卡片＋六張照片便當格。已建在 Designer，staging 已發布讀回；production 未發布，頁面維持 Draft。**

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；slug `/meetup`。
- 頁面 Draft、排除 sitemap。staging 已發布讀回（見 deployment）；production 未發布、未授權。
- 沒有修改共用 Component、utility、Variables、Slater 或 GA4 hooks；共用 class 只加本頁 combo。`data-meetup-line-slot` 保留在 `meetup_cta-wrap`。
- 使用者要求：不要 header、不要 footer，最底只放和 JP 頁一樣的回到頂端箭頭。

## Section Flow

| # | Section | 內容 |
|---|---|---|
| 01 | `section_meetup-cover`（`#page-top`） | 拼貼字型 Hero（見下） |
| 02 | `section_meetup-team` | Section Tag「Our Purpose」、H2「好的照護，從彼此連結開始。」；左團隊合照、右三段文字（最後一段 `is-emphasis` teal 強調） |
| 03 | `section_meetup-experience` | Section Tag「The Experience」、H2「有新知，也有好時光。」；五張瑞士切鎖屏卡，每張 Section Tag 01–05 |
| 04 | `section_meetup-photos` | Section Tag「Our Moments」、H2「美好的時光，值得一再相聚。」、說明「每一次見面，都是新的故事。」；六張照片便當格 |
| 05 | `section_meetup-next`（`#next`） | Section Tag「See You Soon」、H2「期待下一次，與你相見。」、說明「關注智齡官方社群，掌握最新場次與報名資訊。」、CTA Button「探索最新活動消息」（仍連 LINE https://lin.ee/Clf7lXr，新分頁） |
| — | `section_meetup-to-top` | JP 頁同款玻璃箭頭，連 `#page-top` |

已刪除：masthead（Logo＋回到官網）、Hero 照片與 CTA、事實卡、團隊角色卡、底部公告管道與署名、空的 `section_meetup-welcome`。

## 拼貼字型 Hero

參考使用者提供的七張圖：HAPPY NEW YEAR 散排大字、electric calm 柔和漸層、抖音年度報告的玻璃片與黑字、粉藍漸層長條、模糊漸層、拱形層、毛玻璃膠囊。

- 面板 `meetup_hero-panel` 改成 4×4 grid（桌機 46rem 高、手機 36rem），底色淺天藍線性漸層，圓角沿用 regular radius。
- 裝飾層 `meetup_hero-art`（`aria-hidden`）：三個模糊光暈（青、珊瑚、藍）、五條漸層長條（青→白、白→青、薰衣草→白、teal→透明、直立青→白）、三片毛玻璃板（`backdrop-filter: blur(10px)`、白色細邊）、一層 SVG 顆粒（HtmlEmbed，`feTurbulence`，multiply 0.22）。
- H1 `meetup_hero-type` 用 `display: contents`，五個 span 各自落在格線：客（1,1）、戶（3,1）、見（4,2 靠右）、面（2,3）、會（3,4）。黑色變數，桌機 8.5rem、平板 6rem、手機 4rem。讀取文字仍是「客戶見面會」。
- 小字 `meetup_hero-note`：「jubo.」（1,2）、副標「一期一會，／專屬智齡夥伴的交流時光。」（3–4,3 靠右，`pre-line` 斷行）、直書「We Connect Care.」（第一欄靠左，black-60）。
- 黑字在淺色底，對比足夠；區塊本身不是深色。

## 瑞士切卡片

每張 `product-scroll-card_item.is-meetup-stack` 上方照片（`img-mask.is-meetup-stack`，21/8，平板 2/1，手機 3/2）、中間一條漸層帶（`meetup_stack-cut` ＋ `meetup_stack-cut-fill`，300% 寬重複漸層）、下方文字格（`content_wrap.is-meetup-stack` 6rem＋1fr）。卡片仍是 sticky 堆疊，桌機 `top` 4／5／6／7／8rem。

| 卡 | 標題 | 說明 |
|---|---|---|
| 01 | 遇見更多新可能 | 搶先了解智齡最新的產品與技術發展，與產品團隊面對面交流，一起探索未來的照護樣貌。 |
| 02 | 學習，讓專業更進一步 | 透過長照專業講座與積分課程，汲取產業新知，為日常工作帶來更多靈感。 |
| 03 | 科技，不妨親手試試 | 近距離體驗智慧照護設備，發掘更多貼近照護現場的科技應用。 |
| 04 | 一點午茶，更多交流 | 享受午後茶點，認識來自各地的照護夥伴，分享彼此的經驗與故事。 |
| 05 | 為相聚增添一點驚喜 | 有趣的現場互動與幸運抽獎，讓這一天除了滿滿收穫，還多了一點好運。 |

文案照使用者提供版本原樣，含「積分課程」。

## Our Moments 便當格

`meetup_gallery`：桌機 4 欄、列高 15rem；平板列高 11rem；手機 2 欄、列高 10rem。`img-mask.is-meetup-gallery` 改 `aspect-ratio: auto`、高 100%。

| 順序 | 照片 | combo | 桌機 | 手機 |
|---|---|---|---|---|
| 1 | 全體大合照（新） | `is-feature` | 3 欄 × 2 列 | 2 欄 × 1 列 |
| 2 | 黃金獎 | `is-tall` | 1 欄 × 2 列 | 1 × 1 |
| 3 | 主視覺牆前三人合照（新） | — | 1 × 1 | 1 × 1 |
| 4 | Jubo 麥克風方塊（新） | — | 1 × 1 | 1 × 1 |
| 5 | 團隊與客戶交談 | — | 1 × 1 | 1 × 1 |
| 6 | 空會場 | `is-wide` | 1 × 1 | 2 欄 × 1 列 |

## Class

本輪新增（本頁專用）：`meetup_hero-art`、`meetup_hero-glow`（`is-1`～`is-3`）、`meetup_hero-pane`（`is-1`～`is-3`）、`meetup_hero-bar`（`is-1`～`is-5`）、`meetup_hero-grain`、`meetup_hero-type`、`meetup_hero-char`（`is-1`～`is-5`）、`meetup_hero-note`（`is-brand`、`is-sub`、`is-vertical`）、`img-mask.is-meetup-gallery.is-feature`、`.is-tall`；前一輪的 `meetup_purpose-text`、`meetup_purpose-p`（`is-emphasis`）、`meetup_gallery`、`section_meetup-photos`、`section_meetup-to-top`、`meetup_to-top-wrap`、`meetup_to-top-icons`、`meetup_stack-cut`、`meetup_stack-cut-fill`、`product-scroll-card_content_wrap.is-meetup-stack`。

本輪修改：`meetup_hero-panel` 由置中 flex 改 4×4 grid＋漸層底；`meetup_gallery` 改 4 欄便當格；`img-mask.is-meetup-gallery`、`.is-wide` 改 auto 比例。

已無元素使用、尚未刪除：`meetup_hero-bg`、`meetup_hero-overlay`、`meetup_hero-h1`、`meetup_hero-p`、`meetup_hero-cta`、`meetup_hero-facts*`、`meetup_masthead*`、`section_meetup-welcome`、`meetup_role-*`，以及更早輪次的 `meetup_card-*`、`meetup_glass-*`、`meetup_orb`、`meetup_eyebrow` 等。刪除前要先對照 Slater selector 清單。

## IX3

12 組頁面 scope，[讀回定義](ix3-cards.json)。

| ID | 作用 |
|---|---|
| `i-2e3e2c6e`（改寫） | 載入：光暈放大、玻璃板由上落下、漸層條滑入、五字依序上浮、小字淡入 |
| `i-bcaa9bcd`（新增） | Hero 捲出時 scrub 視差：玻璃板上移、長條上下錯開、光暈橫移；reduced-motion 不播 |
| `i-ce239908`、`i-dcf5972f`、`i-4e805994` | Purpose 標題、三段文字、Experience 標題進場 |
| `i-c22b40b0`、`i-751f1699`、`i-da696d6a`、`i-2872b191`、`i-504d84c2` | 五張瑞士切卡 scrub：照片 1.2→1、漸層帶橫移 |
| `i-61e469ff`（改） | Moments 標題＋六張照片依序上浮 |
| `i-fa0b11ac` | See You Soon 進場 |

[ix3-interactions.json](ix3-interactions.json) 是更早一輪的定義，供本機 preview 使用，是歷史紀錄。
