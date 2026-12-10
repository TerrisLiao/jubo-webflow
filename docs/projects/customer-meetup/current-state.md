# 現況

**2026-12-10 最新：使用者選定第 10 款「拱形層」Hero（白字、英文白色 Jubo Logo 放大）＋使用者第二版文案＋四張瑞士切卡＋六張照片便當格。已建在 Designer，staging 已發布讀回；production 未發布，頁面維持 Draft。**

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；slug `/meetup`。
- 頁面 Draft、排除 sitemap。staging 已發布讀回（見 deployment）；production 未發布、未授權。
- 沒有修改共用 Component、utility、Variables、Slater 或 GA4 hooks；共用 class 只加本頁 combo。`data-meetup-line-slot` 保留在 `meetup_cta-wrap`。
- 使用者要求：不要 header、不要 footer，最底只放和 JP 頁一樣的回到頂端箭頭。

## Section Flow

| # | Section | 內容 |
|---|---|---|
| 01 | `section_meetup-cover`（`#page-top`） | 拱形層 Hero（見下） |
| 02 | `section_meetup-team` | Section Tag「02 — 活動初衷」、H2「每一次相聚，都是一起進步的機會。」；左團隊合照、右兩段文字 |
| 03 | `section_meetup-experience` | Section Tag「03 — 活動體驗」、H2「有新知，也有好時光。」；四張瑞士切鎖屏卡（Section Tag 01–04），卡片下方小字「實際活動內容及積分認列依各場次公告為準。」（`meetup_stack-note`） |
| 04 | `section_meetup-photos` | Section Tag「04 — 精彩回顧」、H2「相聚的日子，總有值得回味的時刻。」、說明「一起學習、自在交流，享受每一次見面的美好時光。」；六張照片便當格 |
| 05 | `section_meetup-next`（`#next`） | Section Tag「05 — 下次見面」、H2「下一次，我們現場見！」、兩段說明「每年春秋，從北到南，期待與你相聚。」「關注智齡官方 LINE，不錯過下一次見面會。」、CTA Button「加入智齡 LINE 官方帳號」（LINE https://lin.ee/Clf7lXr，新分頁） |
| — | `section_meetup-to-top` | JP 頁同款玻璃箭頭，連 `#page-top` |

已刪除：masthead（Logo＋回到官網）、Hero 照片與 CTA、事實卡、團隊角色卡、底部公告管道與署名、空的 `section_meetup-welcome`；2026-12-10 再刪拼貼 Hero 的三片玻璃板、長條 2–5、「jubo.」文字、直書小字、Purpose 第三段 `is-emphasis`、第五張卡。

## 拱形層 Hero（第 10 款）

使用者從十款示意中選第 10 款，並要求 Logo 用英文版、白色、放大。

- 面板 `meetup_hero-panel`：置中直向 flex（桌機 46rem 高、手機 34rem），底色 `linear-gradient(135deg, #0fb2c3, #1f93d8, #4c86ef)`，圓角沿用 regular radius。
- 裝飾層 `meetup_hero-art`（`aria-hidden`）：三個模糊光暈（#7ff0ff 0.55、#ffb199 0.35、#3d6dff 0.45）、五道拱形 `meetup_hero-arch`（`is-1`～`is-5`，白色 1.5px 細邊＋左側淡白漸層，透明度 0.5→0.9；桌機寬 81%、高 228%，手機寬 150%、高 130%）、一條青→白長條 `meetup_hero-bar.is-1`、SVG 顆粒（soft-light 0.16）。
- Logo `meetup_hero-logo`：HtmlEmbed 內嵌官網 header Logo 的英文字標部分（Jubo 四個 path，viewBox 0 0 110 29，`fill: currentColor`、`aria-label="Jubo"`），白色變數；左上角，桌機 12rem、平板 9.5rem、手機 7rem 寬。
- H1 `meetup_hero-type`：flex 置中，五個 span `meetup_hero-char`，白色變數、字重 500、桌機 7.5rem、平板 6rem、手機 3.5rem、≤479px 3.25rem；讀取文字仍是「客戶見面會」。
- 副標 `meetup_hero-note.is-sub`：兩個 `meetup_hero-subline` inline-block span「一期一會，」「專屬智齡夥伴的交流時光。」，桌機一行，窄螢幕在逗號後換行；1.25rem、字距 0.2em（手機 1rem、0.12em）。
- 白字只在面板內的漸層上；區塊本身不是深色。

## 瑞士切卡片

每張 `product-scroll-card_item.is-meetup-stack` 上方照片（`img-mask.is-meetup-stack`，21/8，平板 2/1，手機 3/2）、中間一條漸層帶（`meetup_stack-cut` ＋ `meetup_stack-cut-fill`，300% 寬重複漸層）、下方文字格（`content_wrap.is-meetup-stack` 6rem＋1fr）。卡片仍是 sticky 堆疊，桌機 `top` 4／5／6／7／8rem。

| 卡 | 標題 | 說明 | 照片 |
|---|---|---|---|
| 01 | 新產品與功能發表 | 搶先掌握智齡最新的產品功能、系統優化與未來發展。 | 平板示範系統 |
| 02 | 長照專業講座 | 邀請專業講師分享產業趨勢與實務經驗，持續學習，也能累積長照積分。 | 專業主題分享 |
| 03 | 智慧照護設備體驗 | 邀請已與智齡系統完成串接的 IoT 合作廠商，提供設備展示、實際操作與專業諮詢，一次了解多元的智慧照護設備。 | IoT 廠商示範 |
| 04 | 午茶交流與活動抽獎 | 與來自各地的照護夥伴共享午茶、交流經驗，還有精彩的互動與抽獎活動。 | 午茶點心 |

文案照使用者 2026-12-10 提供版本原樣。原第五張「為相聚增添一點驚喜」已刪除，扭蛋機抽獎照仍在便當格（黃金獎旁）。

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

2026-12-10 新增（本頁專用）：`meetup_hero-arch`（`is-1`～`is-5`）、`meetup_hero-logo`、`meetup_hero-subline`、`meetup_stack-note`。2026-12-10 修改：`meetup_hero-panel` 由 4×4 grid 改置中 flex＋藍色漸層；`meetup_hero-type` 由 `display: contents` 改 flex；`meetup_hero-char`、`meetup_hero-note` 改白色變數，char 字重 500；char `is-1`～`is-5` 清空格線位置；光暈、長條、顆粒改色；`meetup_stack-p`、`meetup_section-p` 加 `text-wrap: balance`，`meetup_purpose-p` 加 `text-wrap: pretty`（避免手機單字成行）。

2026-12-09 新增（本頁專用）：`meetup_hero-art`、`meetup_hero-glow`（`is-1`～`is-3`）、`meetup_hero-pane`（`is-1`～`is-3`）、`meetup_hero-bar`（`is-1`～`is-5`）、`meetup_hero-grain`、`meetup_hero-type`、`meetup_hero-char`（`is-1`～`is-5`）、`meetup_hero-note`（`is-brand`、`is-sub`、`is-vertical`）、`img-mask.is-meetup-gallery.is-feature`、`.is-tall`；前一輪的 `meetup_purpose-text`、`meetup_purpose-p`（`is-emphasis`）、`meetup_gallery`、`section_meetup-photos`、`section_meetup-to-top`、`meetup_to-top-wrap`、`meetup_to-top-icons`、`meetup_stack-cut`、`meetup_stack-cut-fill`、`product-scroll-card_content_wrap.is-meetup-stack`。

本輪修改：`meetup_hero-panel` 由置中 flex 改 4×4 grid＋漸層底；`meetup_gallery` 改 4 欄便當格；`img-mask.is-meetup-gallery`、`.is-wide` 改 auto 比例。

已無元素使用、尚未刪除：`meetup_hero-pane`（`is-1`～`is-3`）、`meetup_hero-bar` `is-2`～`is-5`、`meetup_hero-note` `is-brand`／`is-vertical`、`meetup_purpose-p.is-emphasis`、`is-stack-5`、`meetup_hero-bg`、`meetup_hero-overlay`、`meetup_hero-h1`、`meetup_hero-p`、`meetup_hero-cta`、`meetup_hero-facts*`、`meetup_masthead*`、`section_meetup-welcome`、`meetup_role-*`，以及更早輪次的 `meetup_card-*`、`meetup_glass-*`、`meetup_orb`、`meetup_eyebrow` 等。刪除前要先對照 Slater selector 清單。

## IX3

11 組頁面 scope，[讀回定義](ix3-cards.json)。

| ID | 作用 |
|---|---|
| `i-2e3e2c6e`（2026-12-10 改寫） | 載入：光暈放大、五道拱形依序由左滑入、Logo 淡入、五字依序上浮、副標淡入、青色長條滑入 |
| `i-bcaa9bcd`（2026-12-10 改寫） | Hero 捲出時 scrub 視差：拱形依序上移、長條上移、光暈橫移；reduced-motion 不播 |
| `i-ce239908`、`i-dcf5972f`、`i-4e805994` | Purpose 標題、三段文字、Experience 標題進場 |
| `i-c22b40b0`、`i-751f1699`、`i-da696d6a`、`i-2872b191` | 四張瑞士切卡 scrub：照片 1.2→1、漸層帶橫移（第五張的 `i-504d84c2` 已隨卡片刪除） |
| `i-61e469ff`（改） | Moments 標題＋六張照片依序上浮 |
| `i-fa0b11ac` | See You Soon 進場 |

[ix3-interactions.json](ix3-interactions.json) 是更早一輪的定義，供本機 preview 使用，是歷史紀錄。
