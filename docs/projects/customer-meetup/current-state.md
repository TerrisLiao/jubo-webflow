# 現況

2026-12-08，已依使用者「更寬留白、參考其他頁面、swipe、更多動畫、派對活動感」的回饋，完成原生 Designer 草稿調整。

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；slug `/meetup`。
- 頁面維持 Draft、排除 sitemap；沒有執行 staging 或 production Publish。
- 231 個元素、一個 H1、六個 section；13 個圖片元素中，10 張內容圖片有 alt，3 張重複的拼貼照位於 `aria-hidden=true` 容器。
- CF 包層仍是 `section_* > padding-global padding-section-* > container-*`。加寬使用本頁 section class，沒有修改共用 padding／container。
- 保留 Global Style、Cookies、Page Gradient BG 與原 LINE CTA Button instance／props；沒有新增排版 Embed、修改 Component Definition、Variables、Slater 或 GA4 hooks。

## Section Flow

| Section | 最新內容 |
|---|---|
| `section_meetup-welcome` | 原站 Logo 與回官網出口 |
| `section_meetup-cover` | 置中照片背景 Hero，改用有聽眾的現場照，白色覆蓋與外側圓角留白；沒有 CTA；一年兩季／北中南／實體活動 |
| `section_meetup-story` | 新標題「在螢幕之外，好好見個面。」與活動介紹；IoT、扭蛋、午茶三張照片錯落拼貼 |
| `section_meetup-experience` | 五張橫向吸附卡片：產品新知、專業交流、IoT 設備諮詢、午茶與同業交流、幸運抽獎；露出下一張，保留實際內容依各場公告 |
| `section_meetup-moments` | 五張現場照，桌機錯落格線、手機團隊主圖＋小格；新標題「相聚的每個片刻。」 |
| `section_meetup-next` | 原本下一場消息與 LINE CTA，三個公告管道 |

- 五卡 deck 是原生 `overflow-x:auto`＋`scroll-snap-type:x mandatory`，沒有自動換頁、假箭頭按鈕或新增輪播函式庫。
- Deck 帶 `tabindex=0`、region／aria-label、`data-lenis-prevent=true`；手機觸控、桌機橫向捲動與方向鍵可用。
- 本機讀回的主要內容左右留白：手機 24px、平板 32px、桌機 128px；前版分別為 12／16／64px。區塊上下留白也增加，取用既有 spacing Variables。
- 新增 8 個本頁 class，全部有使用；調整既有 meetup class。改版前已讀取的共用 utility style 與最終讀回無差異。舊版本未使用的 class 不作全站清理。

## IX3（10 組，全部只限本頁）

| ID | 名稱／作用 |
|---|---|
| `i-2e3e2c6e` | invitation opening：背景收焦、H1 遮罩、短介紹與三項資訊依序進場 |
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

Designer 工具在使用者表示已開啟分頁後仍回報無法連線，因此尚未證明正式 Designer Preview 播放；本機對照不是原生 Preview。正式 Cookie／CTA／Page Gradient BG 的共用執行行為不在本機重建範圍。未新增 head noindex；排除 sitemap 不是私人存取。
