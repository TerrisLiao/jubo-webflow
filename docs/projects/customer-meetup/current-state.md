# 現況

**2026-12-09 最新：全螢幕 Hero＋五幕鎖屏敘事已建在 Designer 並發布 staging 讀回；production 未發布，頁面維持 Draft。** 細節見下方「全螢幕 Hero 與鎖屏敘事」與 [設計紀錄](design-review.md)。

2026-12-09，已取得連線 Designer 的桌機及手機原生 snapshot，並修正照片牆分欄與活動標題換行。前輪已依使用者「更寬留白、參考其他頁面、swipe、更多動畫、派對活動感」的回饋，完成原生 Designer 草稿調整。

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；slug `/meetup`。
- 頁面維持 Draft、排除 sitemap。2026-12-09 已依授權發布 staging（每次發布前後切換 Draft，見 deployment）；production 未發布。
- 2026-12-09 大幅視覺整理（Hero 玻璃資訊卡、兩欄故事區、貼紙、照片圖說、下一場漸層卡、手機換行修正），細節見 changelog。
- 231 個元素、一個 H1、六個 section；13 個圖片元素中，10 張內容圖片有 alt，3 張重複的拼貼照位於 `aria-hidden=true` 容器。
- CF 包層仍是 `section_* > padding-global padding-section-* > container-*`。加寬使用本頁 section class，沒有修改共用 padding／container。
- 保留 Global Style、Cookies、Page Gradient BG 與原 LINE CTA Button instance／props；沒有新增排版 Embed、修改 Component Definition、Variables、Slater 或 GA4 hooks。

## Section Flow

| Section | 最新內容 |
|---|---|
| `section_meetup-cover` | **全螢幕**（100svh、無圓角外框）現場照背景 Hero；由上而下：置中 Jubo Logo、智齡客戶專屬膠囊、「客戶見面會」大字（9／7／4.75／3.75rem）、短介紹、底部「往下滑」提示；三顆漸層光暈緩慢漂移。`section_meetup-welcome` 已移入封面成為透明浮層，只留右上「回到官網」膠囊。英文副標與三張資訊卡已移除（內容改由下一區鎖屏敘事交代）；沒有 CTA |
| `section_meetup-scenes` | **新增五幕鎖屏敘事**：每幕 `position: sticky; top: 0; height: 100svh`，下一幕從下方滑上覆蓋前一幕；每幕後接 60svh（手機 45svh）停留空間。01 一年兩季／02 北・中・南／03 產品新知 當面聊／04 照護難題 一起想／05 還有 好玩的 |
| `section_meetup-story` | 新標題「在螢幕之外，好好見個面。」與活動介紹；IoT、扭蛋、午茶三張照片錯落拼貼 |
| `section_meetup-experience` | 五張橫向吸附卡片：產品新知、專業交流、IoT 設備諮詢、午茶與同業交流、幸運抽獎；露出下一張，保留實際內容依各場公告 |
| `section_meetup-moments` | 五張現場照，桌機兩張主圖＋三張次圖、手機團隊主圖＋四張小圖；已改為原生 flex-wrap；新標題「相聚的每個片刻。」 |
| `section_meetup-next` | 原本下一場消息與 LINE CTA，三個公告管道 |

- 五卡 deck 是原生 `overflow-x:auto`＋`scroll-snap-type:x mandatory`，沒有自動換頁、假箭頭按鈕或新增輪播函式庫。
- Deck 帶 `tabindex=0`、region／aria-label、`data-lenis-prevent=true`；手機觸控、桌機橫向捲動與方向鍵可用。
- 本機讀回的主要內容左右留白：手機 24px、平板 32px、桌機 128px；前版分別為 12／16／64px。區塊上下留白也增加，取用既有 spacing Variables。
- 前輪新增 8 個本頁 class；本輪另新增 `meetup_activity-title`，以明確換行保留「新知、交流，／還有一點好運。」完整兩行。全部有使用；調整既有 meetup class。改版前已讀取的共用 utility style 與最終讀回無差異。舊版本未使用的 class 不作全站清理。

## 全螢幕 Hero 與鎖屏敘事（2026-12-09）

- 新增本頁 class：`meetup_cover-glow`（combo `is-glow-teal`／`is-glow-blush`／`is-glow-violet`）、`meetup_scroll-cue`、`meetup_scroll-cue-text`、`meetup_scroll-cue-line`、`section_meetup-scenes`、`meetup_scene`（combo `is-scene-seasons`／`is-scene-regions`／`is-scene-product`／`is-scene-care`／`is-scene-fun`）、`meetup_scene-sentinel`、`meetup_scene-dwell`、`meetup_scene-content`、`meetup_scene-kicker`、`meetup_scene-title`、`meetup_scene-sub`、`meetup_scene-chips`、`meetup_scene-chip`、`meetup_scene-photo`（combo `is-photo-left`／`is-photo-right`）、`meetup_scene-photo-img`。
- 修改既有 class：`section_meetup-cover`（去外距／圓角／內距變數，加 min-height 100svh 與 flex 置中）、`section_meetup-welcome`（absolute 浮層、去白底）、`meetup_masthead`（靠右）、`meetup_home-link`（半透明模糊膠囊）、`meetup_cover-center-h1`（放大、nowrap）、`meetup_cover-wash`（減白、中央留白霧）、`meetup_cover-introduction`（`text-wrap: balance`）。
- 元素：Logo 移入 `meetup_cover-center` 最上方；刪除 `meetup_english` 段落與 `meetup_facts` 三卡（舊樣式 class 仍在樣式表，未清理）。每幕前有零高度 sentinel 作為進場觸發，後有 dwell 作為「鎖住後」第二段觸發；皆 `aria-hidden`。
- 場景標題用儲存的換行＋`white-space: pre-line` 斷成兩行；拆行動畫（splitText lines）會吃掉換行，所以兩行標題不拆字。
- 場景漸層、光暈、陰影用 hex／rgba（MCP 會丟掉漸層裡的 var）；文字、膠囊底色用 Jubo Variables。沒有深色背景。
- 場景照片沿用既有 Assets（會場、團隊、專業分享、設備諮詢、交流、IoT 示範、扭蛋、午茶），alt 沿用原頁寫法。

| IX3 | 作用 |
|---|---|
| `i-2e3e2c6e`（改寫） | 全螢幕開場：照片 1.12→1、光暈淡入、Logo 縮放進場、膠囊、H1 逐字由 1.8 倍縮回、介紹、往下滑提示 |
| `i-e44cc5f6`（新） | 三顆光暈 sine 往返漂移（repeat -1、yoyo）；本頁唯一 ambient loop；reduced-motion 不播放 |
| `i-5147cf58`／`i-923d5bec` | 01 一年兩季：逐字彈起＋兩張照片斜入；鎖住後說明與「春季場／秋季場」彈出 |
| `i-850981b0`／`i-b455b1d4` | 02 北・中・南：逐字由 0 放大；鎖住後三個地區膠囊上浮 |
| `i-ab5636d7`／`i-9866e988` | 03 產品新知：標題上升、照片左右滑入；鎖住後說明 |
| `i-cd38d4a5`／`i-77fc6732` | 04 照護難題：標題由 1.6 倍收焦、照片彈出；鎖住後說明 |
| `i-0decfd52`／`i-e66c382e` | 05 好玩的：標題旋轉彈入、照片彈跳；鎖住後說明與三個體驗膠囊旋入 |

場景觸發：sentinel `top 75%`、dwell `top 85%`，enter play、leaveBack reverse（往回捲會倒放）。全部頁面 scope、reduced-motion skip-to-end。[送出的定義](ix3-storytelling.json)。

## IX3（前輪 10 組，全部只限本頁）

| ID | 名稱／作用 |
|---|---|
| `i-2e3e2c6e` | invitation opening（2026-12-09 已改寫為全螢幕開場，見上） |
| `i-2bbd73d2` | meet beyond the screen：關於標題上浮；保留中文換行，不拆字 |
| `i-f5273dcd` | conversation introduction：活動介紹浮現 |
| `i-492969bf` | memories fan out：三張照片依序展開並回到錯落角度 |
| `i-e1265396` | memories follow the scroll：桌機照片牆輕微隨捲動移動；手機到終態 |
| `i-ce239908` | explore the gathering：活動內容標題進場 |
| `i-dcf5972f` | activity deck arrives：五卡依序浮現 |
| `i-c83c6e5f` | moments introduction：照片牆標題進場 |
| `i-7eb01190` | each memory appears：每張照片以自己的進入位置觸發，`wf:trigger-only` |
| `i-fa0b11ac` | see you next time：底部消息與 CTA 進場 |

[完整原生定義](ix3-interactions.json) 已讀回存檔。進場類 reduced-motion 直接到終態，捲動位移 dont-animate；沒有循環跑馬燈。第三版的 13 組動畫仍維持已刪除狀態。

## 驗證與限制

本機動態審稿使用最終 MCP 元素／四斷點 styles／IX3 定義，以同版本 GSAP、ScrollTrigger、SplitText 對照播放。檢查五個寬度、滑動到第五卡、方向鍵、390px 原生觸控手勢、五張照片各自出現及 reduced-motion。詳細結果見 design-review。

Designer MCP 本輪已連線，切到 `/meetup` 並取得實際 snapshot。使用者切換約 390px 手機版後，五區 snapshot 的完整 section 寬度為 786 像素（2x 擷取，約 393 CSS px）；Hero 外框內為 722 像素。已目視 Hero、文案、拼貼、卡片露出、手機照片牆及底部管道。原生 snapshot 發現舊格線欄位沒有按預期跨欄，已改為本頁 flex-wrap，桌機與手機重新截圖確認。

使用者進入 Preview 並捲動後，MCP `get_current_mode` 明確回報 `preview`；再次取得 Hero、拼貼、活動卡片與照片牆 snapshot，內容完整可見。工具沒有開始／重播／捲動或錄影能力，單張 snapshot 不能證明動畫時序、觸發或手勢過程；正式播放仍待使用者觀察回報。10 個 IX3 已重新讀回，目標無遺失、全部限本頁並有 reduced-motion，沒有因此聲稱播放驗收完成。

正式 Cookie／CTA／Page Gradient BG 的共用執行行為不在本機重建範圍。未新增 head noindex；排除 sitemap 不是私人存取。
