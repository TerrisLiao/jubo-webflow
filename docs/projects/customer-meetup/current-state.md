# 現況

**2026-12-10 最新：使用者從晶透示意選第 04 款「花瓣扇形」Hero（Logo 置中在標題正上方、文字全部置中）＋使用者第三版文案。已建在 Designer，staging 已發布讀回；production 未發布，頁面維持 Draft。下方區塊（02、03、05）的照片玻璃卡新版型還在等使用者從 A／B／C 三個方向選一個，Designer 內仍是瑞士切卡與便當格。**

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；slug `/meetup`。
- 頁面 Draft、排除 sitemap。staging 已發布讀回（見 deployment）；production 未發布、未授權。
- 沒有修改共用 Component、utility、Variables、Slater 或 GA4 hooks；共用 class 只加本頁 combo。`data-meetup-line-slot` 保留在 `meetup_cta-wrap`。
- 使用者要求：不要 header、不要 footer，最底只放和 JP 頁一樣的回到頂端箭頭。

## Section Flow

| # | Section | 內容 |
|---|---|---|
| 01 | `section_meetup-cover`（`#page-top`） | 花瓣扇形 Hero（見下） |
| 02 | `section_meetup-team` | Section Tag「02 — 活動初衷」、H2「與照護夥伴一起成長」；左團隊合照、右兩段文字「我們相信，好的產品來自對照護場域的理解，也來自每一位夥伴的真實回饋。」「每年春秋兩季，智齡走訪北、中、南，與各地的照護夥伴面對面交流，分享產品新知、傾聽使用需求，讓產品與服務持續進步。」 |
| 03 | `section_meetup-experience` | Section Tag「03 — 活動內容」、H2「掌握最新產品資訊，拓展照護專業與交流機會」；四張瑞士切鎖屏卡（Section Tag 01–04），卡片下方小字「實際活動內容及積分認列依各場次公告為準。」（`meetup_stack-note`） |
| 04 | `section_meetup-photos` | Section Tag「04 — 活動回顧」、H2「與智齡夥伴相聚的每一刻」、說明「一起學習、交流、分享，回顧歷屆客戶見面會的精彩時刻。」；六張照片便當格 |
| 05 | `section_meetup-next`（`#next`） | Section Tag「05 — 最新活動資訊」、H2「下一次，我們現場見！」、兩段說明（使用者第三版文案沒有提供，沿用第二版）「每年春秋，從北到南，期待與你相聚。」「關注智齡官方 LINE，不錯過下一次見面會。」、CTA Button「加入智齡 LINE 官方帳號」（LINE https://lin.ee/Clf7lXr，新分頁） |
| — | `section_meetup-to-top` | JP 頁同款玻璃箭頭，連 `#page-top` |

已刪除：masthead（Logo＋回到官網）、Hero 照片與 CTA、事實卡、團隊角色卡、底部公告管道與署名、空的 `section_meetup-welcome`；2026-12-10 再刪拼貼 Hero 的三片玻璃板、長條 2–5、「jubo.」文字、直書小字、Purpose 第三段 `is-emphasis`、第五張卡；同日改花瓣 Hero 時再刪五道拱形、長條 `is-1`、光暈 `is-2`／`is-3`、SVG 顆粒 HtmlEmbed（顆粒的 soft-light 混色會在毛玻璃花瓣上切出一條直線接縫）。

## 花瓣扇形 Hero（晶透示意第 04 款）

使用者看過五款晶透 Hero 動態示意後選第 04 款（參考 ColorOS 12 花瓣），並要求 Logo 置中放在標題正上方、文字全部置中。

- 面板 `meetup_hero-panel`：直向 flex、內容靠上置中（`justify-content: flex-start`；上方留白桌機 7rem、平板 6rem、手機 5rem），桌機 46rem 高、手機 34rem；底色 `linear-gradient(180deg, #22a3de, #2a83e2 58%, #3b63e6)`。
- 裝飾層 `meetup_hero-art`（`aria-hidden`）：一個模糊光暈 `meetup_hero-glow.is-1`（#b5f4ff 0.45，寬 60%、left 20%、top −40%，墊在標題後面）；花瓣扇 `meetup_hero-fan`（貼底、桌機高 76%／bottom −30%，手機高 56%／bottom −16%，旋轉中心在底部中央）內含七片 `meetup_hero-petal`（`is-1`～`is-7` 旋轉 −68°、−45°、−22°、0°、22°、45°、68°）。花瓣：橢圓（50% 圓角）、白色 1px 半透明邊、由下往上的白→淡藍漸層、`backdrop-filter: blur(6px)`、內陰影；桌機寬 24%、手機寬 40%。
- Logo `meetup_hero-logo`：HtmlEmbed 內嵌官網 header Logo 的英文字標部分（Jubo 四個 path，viewBox 0 0 110 29，`fill: currentColor`、`aria-label="Jubo"`），白色變數；改為文件流內、置中在 H1 正上方，下方間距 1.75rem（手機 1.25rem）；寬度桌機 12rem、平板 9.5rem、手機 7rem。
- H1 `meetup_hero-type`：flex 置中，五個 span `meetup_hero-char`，白色變數、字重 500、桌機 7.5rem、平板 6rem、手機 3.5rem、≤479px 3.25rem；讀取文字仍是「客戶見面會」。
- 副標 `meetup_hero-note.is-sub`：兩個 `meetup_hero-subline` inline-block span「一期一會，」「專屬智齡夥伴的交流時光。」，桌機一行，360px 在逗號後換行；1.25rem、字距 0.2em（手機 1rem、0.12em）。
- 白字只在面板內的漸層上；區塊本身不是深色。
- 2026-12-10 staging 讀回（1440）：面板 1312×736，Logo 192×51 置中於 x=624，H1 120px，副標一行 408px，最高的花瓣頂端 y=443、在副標下方；390 寬：Logo 112×30、H1 52px、副標一行；七片花瓣動畫結束都停在設定角度、不透明度 1。

## 瑞士切卡片

每張 `product-scroll-card_item.is-meetup-stack` 上方照片（`img-mask.is-meetup-stack`，21/8，平板 2/1，手機 3/2）、中間一條漸層帶（`meetup_stack-cut` ＋ `meetup_stack-cut-fill`，300% 寬重複漸層）、下方文字格（`content_wrap.is-meetup-stack` 6rem＋1fr）。卡片仍是 sticky 堆疊，桌機 `top` 4／5／6／7／8rem。

| 卡 | 標題 | 說明 | 照片 |
|---|---|---|---|
| 01 | 新產品與功能發表 | 第一時間掌握智齡最新產品、系統功能與未來發展，並與產品團隊直接交流。 | 平板示範系統 |
| 02 | 長照專業與積分課程 | 邀請各領域專家分享產業趨勢與實務經驗，提升照護專業，同時累積長照積分。 | 專業主題分享 |
| 03 | 智慧照護設備展示 | 與智齡系統串接的 IoT 合作廠商齊聚一堂，讓你一次認識、體驗不同的智慧照護設備，並直接向廠商諮詢。 | IoT 廠商示範 |
| 04 | 夥伴交流與精彩活動 | 享用精心準備的午茶點心，與其他機構夥伴交流經驗，還有豐富的互動與抽獎活動。 | 午茶點心 |

文案照使用者 2026-12-10 第三版原樣（卡片下方小字不變）。原第五張「為相聚增添一點驚喜」已刪除，扭蛋機抽獎照仍在便當格（黃金獎旁）。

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

2026-12-10 花瓣 Hero 新增（本頁專用）：`meetup_hero-fan`、`meetup_hero-petal`（`is-1`～`is-7`）。修改：`meetup_hero-panel` 底色改 180° 藍色漸層、內容靠上、上方留白 7／6／5rem；`meetup_hero-logo` 由左上角 absolute 改文件流內置中（刪 left／top，加 margin-bottom）；`meetup_hero-glow.is-1` 改到標題後方。改花瓣後已無元素使用：`meetup_hero-arch`（`is-1`～`is-5`）、`meetup_hero-bar`（全部）、`meetup_hero-glow` `is-2`／`is-3`、`meetup_hero-grain`。

2026-12-10 新增（本頁專用）：`meetup_hero-arch`（`is-1`～`is-5`）、`meetup_hero-logo`、`meetup_hero-subline`、`meetup_stack-note`。2026-12-10 修改：`meetup_hero-panel` 由 4×4 grid 改置中 flex＋藍色漸層；`meetup_hero-type` 由 `display: contents` 改 flex；`meetup_hero-char`、`meetup_hero-note` 改白色變數，char 字重 500；char `is-1`～`is-5` 清空格線位置；光暈、長條、顆粒改色；`meetup_stack-p`、`meetup_section-p` 加 `text-wrap: balance`，`meetup_purpose-p` 加 `text-wrap: pretty`（避免手機單字成行）。

2026-12-09 新增（本頁專用）：`meetup_hero-art`、`meetup_hero-glow`（`is-1`～`is-3`）、`meetup_hero-pane`（`is-1`～`is-3`）、`meetup_hero-bar`（`is-1`～`is-5`）、`meetup_hero-grain`、`meetup_hero-type`、`meetup_hero-char`（`is-1`～`is-5`）、`meetup_hero-note`（`is-brand`、`is-sub`、`is-vertical`）、`img-mask.is-meetup-gallery.is-feature`、`.is-tall`；前一輪的 `meetup_purpose-text`、`meetup_purpose-p`（`is-emphasis`）、`meetup_gallery`、`section_meetup-photos`、`section_meetup-to-top`、`meetup_to-top-wrap`、`meetup_to-top-icons`、`meetup_stack-cut`、`meetup_stack-cut-fill`、`product-scroll-card_content_wrap.is-meetup-stack`。

本輪修改：`meetup_hero-panel` 由置中 flex 改 4×4 grid＋漸層底；`meetup_gallery` 改 4 欄便當格；`img-mask.is-meetup-gallery`、`.is-wide` 改 auto 比例。

已無元素使用、尚未刪除：`meetup_hero-pane`（`is-1`～`is-3`）、`meetup_hero-bar` `is-2`～`is-5`、`meetup_hero-note` `is-brand`／`is-vertical`、`meetup_purpose-p.is-emphasis`、`is-stack-5`、`meetup_hero-bg`、`meetup_hero-overlay`、`meetup_hero-h1`、`meetup_hero-p`、`meetup_hero-cta`、`meetup_hero-facts*`、`meetup_masthead*`、`section_meetup-welcome`、`meetup_role-*`，以及更早輪次的 `meetup_card-*`、`meetup_glass-*`、`meetup_orb`、`meetup_eyebrow` 等。刪除前要先對照 Slater selector 清單。

## IX3

11 組頁面 scope，[讀回定義](ix3-cards.json)。

| ID | 作用 |
|---|---|
| `i-2e3e2c6e`「Meetup • petal fan hero opening」（2026-12-10 再改寫） | 載入：光暈 0.5→1 放大；七片花瓣由 0° 轉到各自角度並淡入（中間先開，0.15～0.72s 依序往兩側，2s expo.out）；整個花瓣扇由 −3° 緩緩擺正（4.5s sine.inOut）；Logo 淡入下移、五字依序上浮、副標淡入；reduced-motion 直接跳到結尾 |
| `i-bcaa9bcd`「Meetup • petal fan hero parallax」（2026-12-10 再改寫） | Hero 捲出時 scrub 視差：花瓣扇下沉 90px、光暈下移 18%；reduced-motion 不播 |
| `i-ce239908`、`i-dcf5972f`、`i-4e805994` | Purpose 標題、三段文字、Experience 標題進場 |
| `i-c22b40b0`、`i-751f1699`、`i-da696d6a`、`i-2872b191` | 四張瑞士切卡 scrub：照片 1.2→1、漸層帶橫移（第五張的 `i-504d84c2` 已隨卡片刪除） |
| `i-61e469ff`（改） | Moments 標題＋六張照片依序上浮 |
| `i-fa0b11ac` | See You Soon 進場 |

[ix3-interactions.json](ix3-interactions.json) 是更早一輪的定義，供本機 preview 使用，是歷史紀錄。
