# 現況

**2026-12-09 最新：改成「漸層玻璃 Hero＋左右滑動故事卡片」的簡潔版。已建在 Designer，並發布 staging 讀回；production 未發布，頁面維持 Draft。**

使用者否決前一版全螢幕鎖屏敘事與小照片卡片：「小照片卡跟文字很糟」。要求改成像 Google Ads 一般組頁（`/weconnectcare`）一樣，用一張張小卡片滑著看功能與活動資訊，簡潔、像軟體公司。另提供四張參考圖：淡紫藍漸層上的毛玻璃膠囊卡、粗體標題配漸層字、毛玻璃圓球、膠囊按鈕。

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；slug `/meetup`。
- 頁面維持 Draft、排除 sitemap。staging 已發布讀回（見 deployment）；production 未發布。
- 保留 Global Style、Cookies、Page Gradient BG 與原 LINE CTA Button instance／props。沒有修改共用 Component、utility、Variables、Slater 或 GA4 hooks。
- 包層仍是 `section_* > padding-global padding-section-* > container-*`。

## Section Flow

| Section | 內容 |
|---|---|
| `section_meetup-cover` | 淡紫→淡藍→白的漸層底，兩顆毛玻璃圓球、三顆光暈。由上而下：Logo、玻璃膠囊「智齡科技 Jubo｜實體活動」、H1「客戶**見面會**」（後三字漸層 teal→藍紫→紫）、一句介紹、兩個動作（「加入 LINE，收場次通知」漸層膠囊按鈕、「看看現場有什麼 ↓」文字連結），三顆玻璃資訊膠囊（季／地／聚），最後一行字距拉開的小字「在螢幕之外　好好見個面」 |
| `section_meetup-experience` | 錨點 `#activities`；標題「見面會，**有什麼？**」、一句說明；七張可左右滑的故事卡：開場漸層卡「5 件事，一次看懂」→ 五張現場照卡（產品新知、專業交流、IoT 設備、午茶交流、幸運抽獎）→ 結尾卡「期待，下一次見面」附 LINE 按鈕；下方「左右滑動，看下一張 →」 |
| `section_meetup-next` | 未改：期待下一次見面、LINE CTA 元件、三個公告管道、署名 |

刪除：`section_meetup-scenes`（五幕鎖屏）、`section_meetup-story`（照片拼貼）、`section_meetup-moments`（照片牆）、封面背景照與白霧、往下滑提示、舊的滑動提示。

## 文案（全部只用既有事實）

| 卡片 | 標籤 | 標題 | 說明 |
|---|---|---|---|
| 開場 | 見面會・5 件事 | 5 件事，一次看懂 | 產品、交流、設備、午茶與抽獎，一張看一件。 |
| 1 | 產品新知 | 新功能，團隊當面示範 | 現場遇到的需求，也可以直接回饋給產品團隊。 |
| 2 | 專業交流 | 主題分享，帶回現場 | 照護、機構經營或專業主題，依各場規劃。 |
| 3 | IoT 設備 | 設備直接問、親手試 | 廠商在現場，說明操作、應用與導入方式。 |
| 4 | 午茶交流 | 認識其他機構的夥伴 | 和同業、Jubo 顧問交換照護與管理經驗。 |
| 5 | 幸運抽獎 | 扭蛋抽獎，多點驚喜 | 方式與獎項依各場公告。 |
| 結尾 | 下一場 | 期待，下一次見面 | 場次、地點與報名方式，會公告在 LINE、Facebook 與 Jubo 系統。 |

Hero 膠囊：一年兩季（春季、秋季各一輪）／北・中・南（地點依各場公告）／智齡客戶專屬（和產品團隊、設備夥伴面對面）。不放固定日期、講者、積分或獎品承諾。

## Class

新增（本頁專用）：

- Hero：`meetup_orb`（combo `is-orb-top`、`is-orb-bottom`）、`meetup_title-accent`、`meetup_hero-actions`、`meetup_hero-button`、`meetup_hero-link`、`meetup_hero-pills`、`meetup_glass-pill`、`meetup_glass-icon`、`meetup_glass-title`、`meetup_glass-text`、`meetup_caption`。
- 卡片：`meetup_cards-track`、`meetup_card`（combo `is-card-intro`、`is-card-end`）、`meetup_card-media`、`meetup_card-img`、`meetup_card-scrim`、`meetup_card-tag`（combo `is-tag-light`）、`meetup_card-glass`、`meetup_card-title`、`meetup_card-text`（combo `is-text-muted`）、`meetup_card-body`、`meetup_card-big`、`meetup_card-hint`、`meetup_card-dot`、`meetup_cards-hint`。

修改既有：`section_meetup-cover` 背景改漸層；三個 glow combo 改成 teal／紫／藍；`meetup_cover-center-h1` 6rem、600（平板 5、手機 3.5、小手機 3rem）；`meetup_eyebrow` 改玻璃膠囊；`meetup_cover-introduction` 字級與寬度；`meetup_cover-center` 手機上方留 3rem，避免「回到官網」蓋到 Logo。

漸層、玻璃 rgba、陰影用 hex／rgba（MCP 會丟掉漸層裡的 `var()`）；文字顏色與膠囊底色用 Jubo Variables。沒有深色區塊背景。

舊 class（`meetup_experience-*`、`meetup_scene-*`、`meetup_memory-*`、`meetup_photo-*`、cover-background／wash、scroll-cue）已無元素使用，尚未從樣式表刪除。刪除前要先對照 Slater selector 清單。

## 滑動卡片

- 原生 CSS：`overflow-x: auto`、`scroll-snap-type: x mandatory`，卡片 `scroll-snap-align: start`（手機 `center`），沒有 JS、自動輪播或箭頭按鈕。
- 桌機卡寬 20rem、高 32rem；手機卡寬 82%、高 29rem，左右負邊距讓卡片滑到螢幕邊緣，`scroll-padding` 1.5rem 對齊內容。
- 照片卡：全版照片＋底部漸層遮罩＋毛玻璃文字面板，左上角玻璃標籤。

## IX3

| ID | 作用 |
|---|---|
| `i-2e3e2c6e`（改寫，"glass hero opening"） | 載入時：光暈淡入 → 玻璃球放大浮現 → Logo → 膠囊 → H1 上浮 → 介紹 → 按鈕 → 三顆玻璃膠囊依序彈起（back.out）→ 小字 |
| `i-dcf5972f`（改寫，"story cards slide in"） | 卡片軌道進入畫面時，七張卡依序由右滑入（stagger .08、power3.out） |
| `i-e44cc5f6` | 光暈漂移，本頁唯一 ambient loop（未改） |
| `i-ce239908`、`i-fa0b11ac` | 卡片區標題、底部區進場（未改） |

全部頁面 scope；進場類 reduced-motion skip-to-end，循環 dont-animate。刪除 16 組：五幕鎖屏 10 組，以及拼貼和照片牆 6 組。[讀回定義](ix3-cards.json)。前輪 10 組定義仍存於 [ix3-interactions.json](ix3-interactions.json)，供本機 preview 使用，是歷史紀錄。
