# 現況

**2026-12-09 最新：全新設計，改成「照片 Hero（照 Altitude）＋Jubo 團隊格線卡＋鎖屏堆疊卡（照 VEED）」。已建在 Designer，staging 已發布讀回；production 未發布，頁面維持 Draft。**

使用者否決前一版（玻璃 Hero＋滑動卡），原因有三：不符合 repo 設計規範（自製 eyebrow／按鈕，沒用 Section Tag、CTA Button、Tier B 卡片）；卡片沒有鎖屏；要回到真實活動照片。使用者從 Mobbin 十個品牌中選定 Altitude 的 Hero（圓角照片面板＋置中文字），並要求加一段「Jubo 各團隊都會到場」：PM、客戶成功、業務。整體概念、結構與文案全部重寫。

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；slug `/meetup`。
- 頁面維持 Draft、排除 sitemap。staging 已發布讀回（見 deployment）；production 未發布。
- 沒有修改共用 Component、utility、Variables、Slater 或 GA4 hooks；共用 class 只加本頁 combo（`img-mask.is-meetup-team`、`img-mask.is-meetup-stack`、`product-scroll-card_*.is-meetup-stack`）。
- 包層仍是 `section_* > padding-global padding-section-* > container-*`。

## 概念

「和 Jubo 團隊，面對面。」見面會的價值不只是聽講，而是做產品、陪導入、談方案的人都在現場。頁面順序照活動頁規範：活動價值（Hero）→ 適合誰／現場有誰（團隊）→ 議程（五件事）→ 報名（怎麼參加）。

## Section Flow

| Section | 內容 |
|---|---|
| `section_meetup-cover` | 上方 masthead：Logo 左、「回到官網」右。Hero（`hero_component` > `meetup_hero-panel`）：圓角照片面板，背景是現場滿座照（audience）加 teal 漸層遮罩；置中 Section Tag「Jubo 客戶見面會」、H1「和 Jubo 團隊，／面對面。」、一段說明、CTA Button「加入 LINE，收場次通知」、毛玻璃三格事實卡（時間 每年春・秋／地點 北・中・南／對象 客戶專屬） |
| `section_meetup-team`（新） | `section-header_wrapper`：Section Tag「現場有誰」、H2「這一天，Jubo 團隊都在現場」、說明。下方左右兩欄：左邊團隊合照（`img-mask.is-meetup-team`），右邊 2×2 角色卡：產品經理 PM、客戶成功 CS、業務團隊、設備夥伴 |
| `section_meetup-experience` | `section-header_wrapper`：Section Tag「活動內容」、H2「一場見面會，五件事」、說明「往下滑，一張一件事。實際內容依各場公告。」。下方五張鎖屏堆疊卡（`product-scroll-card_list/_item.is-meetup-stack`），每張左文右圖，文字上方有 Section Tag「01 產品新知」到「05 幸運抽獎」 |
| `section_meetup-next` | Section Tag「怎麼參加」（取代自製 eyebrow）、H2「下一場，LINE 先通知你」、說明、原 LINE CTA Button 元件、三個公告管道、署名 |

## 文案（全部只用既有事實）

Hero 說明：每年春、秋兩季，在北・中・南舉辦。產品、客戶成功、業務團隊與設備夥伴都在現場：看新功能、試設備，也把你的需求直接告訴我們。

團隊說明：不只是聽講。做產品的、陪你導入的、跟你談方案的人都在，有問題當面問，有需求當面說。

| 角色 | 標題 | 說明 |
|---|---|---|
| 產品經理 PM | 新功能，問做產品的人 | 怎麼用、為什麼這樣設計、接下來做什麼，現場直接聊。 |
| 客戶成功 CS | 用起來卡住，當面解 | 導入、教育訓練或日常操作的問題，帶著來，一起找解法。 |
| 業務團隊 | 方案與新服務，聊清楚 | 想擴充功能、加購設備或了解新服務，現場就能問。 |
| 設備夥伴 | IoT 設備，親手試 | 照護設備廠商現場示範操作與導入方式。 |

| 卡 | 照片 | 標題 | 說明 |
|---|---|---|---|
| 01 產品新知 | iot-consult | 新功能，產品團隊當面示範 | 看最新功能實際怎麼用。現場遇到的需求，也能直接回饋給 PM。 |
| 02 專業分享 | professional | 照護與經營主題，帶得回去 | 邀請講者分享照護實務、機構經營等主題，內容依各場規劃。 |
| 03 IoT 設備 | iot-demo | 設備直接問、親手試 | 設備夥伴現場示範操作與導入方式。適不適合你的機構，試了就知道。 |
| 04 午茶交流 | tea | 認識其他機構的夥伴 | 邊吃點心邊交流，和同業、Jubo 團隊交換照護與管理經驗。 |
| 05 幸運抽獎 | lottery | 最後，抽個好運 | 用 Jubo 扭蛋機抽獎，為這一天畫下句點。方式與獎項依各場公告。 |

怎麼參加：場次、地點與報名方式，會公告在 LINE 官方帳號、Facebook 粉絲專頁與 Jubo 系統。加入 LINE，開放報名時第一時間收到通知。

不放固定日期、講者、積分或獎品承諾。

## 規範對照（`docs/standards/設計權威分層與頁面選擇矩陣.md`）

| 規範 | 本版 |
|---|---|
| Tier A：Section Tag | Hero、三個區段標題、五張卡，共 9 個 Section Tag 實例（原自製 `meetup_eyebrow` 已移除） |
| Tier A：CTA Button | Hero 與底部都用 CTA Button 元件；Hero 外包 `meetup_hero-cta`，因共用 `cta-button` 有 `flex-grow:1`，在直向 flex 面板裡會被拉高 |
| Tier A：`img-mask`、`section-header_wrapper` | 團隊照、五張卡的照片；團隊與活動區標題 |
| Tier B：`product-scroll-card_*` | 五張鎖屏堆疊卡 |
| 活動頁順序 | 活動價值 → 現場有誰 → 議程 → 報名 |
| 名單型 Hero：一個主 CTA＋首屏信任證據 | 一個 LINE CTA；滿座現場照與三格事實卡 |
| 不用深色區塊背景（Footer 例外） | 深色只在 Hero 照片面板的遮罩內，區塊本身仍是淺色 Page Gradient BG |

## Class

新增（本頁專用）：

- Hero：`meetup_hero-panel`、`meetup_hero-bg`、`meetup_hero-overlay`、`meetup_hero-h1`、`meetup_hero-p`、`meetup_hero-cta`、`meetup_hero-facts`、`meetup_hero-fact`、`meetup_hero-fact-label`、`meetup_hero-fact-value`、`meetup_photo-fill`。
- 團隊：`section_meetup-team`、`meetup_team-grid`、`meetup_role-grid`、`meetup_role-card`、`meetup_role-label`、`meetup_role-title`、`meetup_role-p`、combo `img-mask.is-meetup-team`。
- 區段標題：`meetup_section-h2`、`meetup_section-p`。
- 堆疊卡 combo：`product-scroll-card_list.is-meetup-stack`、`product-scroll-card_item.is-meetup-stack`（加 `is-stack-2`～`is-stack-5`）、`product-scroll-card_content-left.is-meetup-stack`、`img-mask.is-meetup-stack`；文字 `meetup_stack-h3`、`meetup_stack-text`。

修改既有：`section_meetup-cover` 移除最小高度與背景；`meetup_masthead` 改左右對齊。

舊 class 已無元素使用，尚未從樣式表刪除：`meetup_card-*`、`meetup_cards-*`、`meetup_glass-*`、`meetup_orb`、`meetup_cover-glow`、`meetup_hero-button`、`meetup_hero-link`、`meetup_hero-pills`、`meetup_hero-actions`、`meetup_title-accent`、`meetup_caption`、`meetup_eyebrow`，以及更早的 `meetup_experience-*`、`meetup_scene-*`、`meetup_memory-*`。刪除前要先對照 Slater selector 清單。

## 鎖屏堆疊卡

- 原生 CSS `position: sticky`，不寫 JS。桌機每張卡的 `top` 依序 4／5／6／7／8rem，手機 1／1.625／2.25／2.875／3.5rem，下一張蓋上來時，上一張的上緣仍露出一條，形成堆疊。
- 卡片進場用 `custom-code/jubo-motion.css` 既有的 scroll-driven 動畫（`.product-scroll-card_item`，scale .95→1），不另加 IX3。
- 桌機左文右圖兩欄等寬；手機（small）單欄，文字在上、照片在下。

## IX3

| ID | 作用 |
|---|---|
| `i-2e3e2c6e`（改寫，"photo hero opening"） | 載入時：背景照 scale 1.08→1（expo.out）→ Tag → H1 上浮 → 說明 → CTA → 事實卡上浮 |
| `i-dcf5972f`（改寫，"team role cards rise"） | 角色卡格線進入畫面時，四張卡依序上浮（stagger .08、power3.out） |
| `i-ce239908`（改寫，"team header enters"） | 團隊區標題進場 |
| `i-4e805994`（新增，"experience header enters"） | 活動區標題進場 |
| `i-fa0b11ac` | 底部區進場（未改） |

全部頁面 scope，reduced-motion 都是 skip-to-end。刪除 `i-e44cc5f6`（光暈漂移，目標元素已刪），本頁不再有 ambient loop。[讀回定義](ix3-cards.json)。[ix3-interactions.json](ix3-interactions.json) 是更早一輪的定義，供本機 preview 使用，是歷史紀錄。
