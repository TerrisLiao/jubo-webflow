# 變更歷程

## 2026-12-08 — 提案與手機原型

- 讀 Welcome Pack 卡片 PDF；確認見面會卡在第三章「03 STAY CONNECTED」。
- 讀發布站 `/resources/education`、`/news`、`/news/client-meetup-2026h2`，整理現況（見 current-state）。
- Mobbin 搜尋活動詳情、活動列表、「開放時通知我」模式（見 decisions）。
- 完成手機優先 HTML 原型（報名中／籌備中兩態），發布為私人 Claude artifact；Playwright 360／390／1280px 截圖無水平溢出。
- 未動 Webflow；未 Publish。

## 2026-12-08 — 第二版：研討會風格常設介紹頁

- Terris 回饋：報名已有 Microsoft Forms、FB、系統等入口，這頁幾乎無人使用，不想維護；改成介紹活動與照片的頁面，要像 Google Cloud／Salesforce 研討會一樣好玩。
- 移除雙狀態、場次卡、議程時段、報名列、FAQ。
- 新版：深藍 Hero 拼貼、萊姆跑馬燈、六張彩色活動卡、春秋票根＋三城、照片牆、頁尾 FB／LINE。
- 新增素材來源：`/resources/education` 見面會段落 10 張照片（400px）、Welcome Pack PDF 另三張插圖。
- 更新同一個 Claude artifact；Playwright 360／390／1280px 無水平溢出。未動 Webflow。

## 2026-12-08 — 第三版：Webflow 草稿

- Terris 指示：不能用 Welcome Pack 圖片；先在 Webflow 做 draft；要有簡單描述、符合 Jubo 顏色；善用 IX3 動畫；參考天下雜誌大型活動的設計與質感。
- 建立 `/meetup` 草稿頁（Page ID `6b17af538b547212ee505c1b`，Draft、排除 sitemap），以 whtml 建置六個 section；補上 Global Style、Cookies 元件與 CTA Button 元件。
- 修正 whtml 建置副作用：空白 combo class（`is-light`、照片牆 `is-1`～`is-7` 三斷點格線位置）、漸層中的 Variables 被轉成錯誤靜態色、5 張照片未連到 Assets。
- 建立 13 個 IX3 動畫（清單見 current-state）。
- Terris 追加：議程每場不同，不要放確切議程 → Program 改為四類通用內容、刪除兩列、hero 時間改為「議程依各場公告」、intro 標籤「長照積分課程」改「專業交流」。
- 天下雜誌活動頁因 Cloudflare／403 無法讀取。
- 未 Publish。

## 2026-12-08 — 符合官網規範的改版提案

- 接續已驗證遠端 head `cc613dd`，保留原分支。
- 實際讀回 meetup 元素、相關四斷點 style、Variables、正式頁面結構，確認深色 section 違規、核心包層與 SEO 舊文案問題。
- Mobbin 實際查看活動 hero、議程、活動資訊等 sections；記錄採用及捨棄的決定。天下雜誌指定活動頁仍回傳 403。
- 新增 `design-review.md`，完成七項策略、Section Flow、元件對照及審稿用 HTML/CSS。
- Chromium 檢查 360／390／767／991／1440px：無水平溢出、一個 H1、圖片解碼及觸控範圍通過。
- 本輪只完成本機提案，依設計矩陣停在 Terris 確認點；未寫入 Webflow、未 Publish。

## 2026-12-08 — 置中照片背景新版落地

- 使用者確認修改方向：開頭無 CTA、公司頁式照片背景與 align center、北中南、實體活動，補 IoT、午茶與抽獎。
- 讀公司頁原生結構及樣式、活動新聞；使用者提供 Drive 原圖資料夾，檢視候選接觸表，選 9 張原圖縮為 WebP 並上傳。
- 原生 Designer 建置六區，恢復 CF 包層；保留 Global Style、Cookies、CTA 實例，補正式 Page Gradient BG。圖片逐張綁 asset、設 alt。
- 移除六個舊 section 及 13 個頁面 IX3；沒有沿用舊黑底、跑馬燈、自製光暈。
- 修正匯入時的 variable gap／border 值，四斷點讀回沒有 unresolved raw 值；新增 57 個本頁 style 均有使用，既有 styles 無變更。
- 更新 metadata；讀回 Draft true、sitemap false。五寬度本機讀回重建檢查通過；原生 snapshot 失敗，未驗證共用元件 Preview 播放。
- 更新現況、決策、待辦、部署、設計審查與照片索引。沒有 Publish。

## 2026-12-08 — 活動照片、滑動與動態重做

- 使用者否決純靜態版，要求更多留白、其他官網參考、Mobbin SaaS、swipe 與派對活動感。
- 重新看 Mobbin Stripe、Eventbrite、Figma、Calendly 等圖片；讀公司、實習與通用組展示草稿元素及四斷點樣式。
- Hero 換人群照並留外側圓角；加入 IoT／扭蛋／午茶三張錯落照片；五排圖文改原生吸附卡片，保留所有活動內容。
- 加寬手機、平板、桌機留白，使用頁面專屬 section class，未改共用 utility。新增 8 個 class，皆使用中。
- 原生建立 10 組 IX3，全部限 meetup 並有 reduced-motion；保存讀回定義。關於標題不拆字，避免中文換行在動畫前後改變。
- API 對既有元素 set_attributes 回傳 MPS conflict，改用原生 builder 建可存取 wrapper，再移入原五卡、刪空 wrapper；最終 tabindex／role／aria-label／Lenis hook 讀回成功。
- 多 class 直接 set_style 未成功套用 spacing，改用本頁 section 的 longhand padding；移除本輪未使用的兩個過渡 style。
- 前景 Designer 連線失敗；使用者已表示開啟分頁，仍未取得原生 Preview 播放證據。工具曾因 workspace credits 拒絕連線檢查，使用者要求繼續後其餘讀寫已恢復，未繞過審查。
- 完成本機動態對照、滑動及 reduced-motion 檢查；更新文件與 PR，未 Publish。


## 2026-12-09 — Designer 連線與原生手機視覺複查

- Designer MCP 重新連線成功，從首頁切到 `/meetup`。依使用者要求，只用 MCP／snapshot，不要求雲端登入。
- 真正桌機 snapshot 發現照片牆跨欄沒有正確呈現；改本頁 flex-wrap，保留原節點、資產及 IX3 目標。重新截圖確認桌機及手機布局。
- 活動標題加入明確換行與本頁 `meetup_activity-title`，避免「還／有」拆行。
- 使用者切換約 390px 手機版，五區原生 snapshot 目視通過；進入 Preview 後 mode 讀回為 preview，另取得四區快照。
- 10 個 IX3 重新核對 scope、targets 及 reduced-motion；播放時序無法用靜態快照驗證，已請使用者回報實際觀察。
- 更新本機對照讀回；gallery calc 寬度的 API 有損正規化另作註記。頁面仍 Draft、排除 sitemap，未 Publish。

## 2026-12-09 — 大幅視覺整理並發布 staging

使用者：「polish it … a lot」並授權 staging。全部只改本頁 class（`meetup_*`），未動共用元件、Variables、utility。

- Hero：封面改為白霧＋teal／紫色放射漸層（漸層用 rgba，MCP 會丟掉漸層內的 var）；H1 放大到 7rem（medium 5.5、small 3.5、tiny 3.25rem）、字重 500；英文副標改 ocean 大寫寬字距；eyebrow 改 g-teal 膠囊；三格資訊改玻璃卡（white50 底、white92 邊、1.5rem 圓角、陰影＋背景模糊）。tiny 斷點三張卡改為單欄、左標籤上數值、右側備註的兩欄格線，數值與備註不換行，修正「一輪／告」單字落行。
- 故事區：桌機改兩欄（文字＋照片牆），平板以下置中堆疊；導言改「產品新知，當面聊；照護難題，一起想。」（`is-lead`）；關鍵字膠囊改 bggrey 底；新增三張貼紙「IoT 實機體驗」「幸運扭蛋」「午茶時光」（`meetup_sticker` 與 is-left／is-center／is-right）；照片牆 `aria-hidden`。
- 活動卡片：line 邊框、陰影，hover 改 accent 邊框＋teal 陰影（不使用 transform，避免與 IX3 衝突）；滑動提示改白色膠囊。
- 照片牆：圖說改左下角白色膠囊；平板改小字圓角卡避免換行破版；手機改為照片下方灰字。中英文收尾改置中大字（`is-en`）。
- 下一場：白底 section＋漸層大卡；三個管道改白色圓角卡、ocean 標題；新增 `meetup_next-title`，tiny 為 1.75rem，避免「面。」落行。
- OG 圖設為資產 `6b17c3fba41c56c74a67afc3`。
- staging 讀回見 deployment；production 未發布，頁面維持 Draft。

## 2026-12-09 — 全螢幕 Hero＋五幕鎖屏敘事

使用者：Hero 要全螢幕、不要卡片；現場照當背景，加一點漸層、顏色和動畫；Jubo Logo 置中在最上方，接著活動名稱，不要英文；用字級比例重塑中文；往下滑要像鎖住螢幕，一幕一幕跳出不同文字與動畫；並請用 Mobbin 找活動頁與 AI 軟體頁參考。

- Mobbin 參考（實際看圖）：Eventbrite Reconvene Summit（滿版人群照＋置中大標）、Maze Disco Conf（置中標誌、俏皮星形點綴）、OFF+BRAND（捲動時大字逐段替換並有 1/4 進度）、Inkwell（漸層全螢幕＋漂浮人像）、Windsurf（柔和彩色漸層）、Stripe Sessions（活動頁）。採用與界線見 design-review。
- Hero：全螢幕 100svh、去外框圓角；masthead 變透明浮層；Logo 移到中央最上方；刪英文副標與三張資訊卡；H1 放大到 9／7／4.75／3.75rem；減白覆蓋讓照片透出；三顆 teal／粉／紫光暈＋往下滑提示。
- 新增 `section_meetup-scenes` 五幕 sticky 鎖屏敘事（每幕 100svh、下一幕滑上覆蓋、每幕後有停留空間），每幕不同漸層底、編號膠囊、大字標題、說明、膠囊與兩張斜放現場照。
- IX3：改寫 `i-2e3e2c6e`；新增光暈漂移 loop `i-e44cc5f6`；每幕兩組捲動互動（進場／鎖住後），共 10 組。
- 第一次 staging 讀回發現 03、05 兩行標題被 splitText lines 吃掉換行，改為整塊動畫後修正；再加 `text-wrap: balance` 避免手機落單字。
- staging 共三次發布（每次暫時取消 Draft，發布後改回）；production 未發布。驗證見 deployment。

## 2026-12-09 晚 — 簡潔版：玻璃 Hero＋滑動故事卡

- 使用者回饋：整體設計不好，小照片卡和文字很糟；要像 Google Ads 一般組頁（`/weconnectcare`）一樣用小卡片滑著看，簡潔、像軟體公司；並提供四張參考圖（淡紫藍漸層、毛玻璃膠囊卡、漸層字標題、玻璃球、膠囊按鈕）。
- Hero 改成淡紫藍漸層加毛玻璃：玻璃膠囊、「客戶見面會」後三字漸層、LINE 漸層按鈕與「看看現場有什麼 ↓」、三顆玻璃資訊膠囊、字距拉開的小字。
- 刪除五幕鎖屏敘事、照片拼貼區、照片牆，以及封面背景照、白霧和往下滑提示。
- 活動內容改成七張原生 scroll-snap 卡片：開場卡、五張現場照卡、結尾 LINE 卡。文案全部重寫，每張只有一句。
- IX3：刪 16 組，改寫 `i-2e3e2c6e`（玻璃 Hero 開場）與 `i-dcf5972f`（卡片依序滑入），保留 3 組。
- staging 發布兩次並讀回，修正四個手機問題（見 deployment）；頁面維持 Draft，production 未發布。

## 2026-12-09 — 全新設計：照片 Hero＋團隊格線＋鎖屏堆疊卡

- 使用者否決玻璃 Hero＋滑動卡：違反 repo 設計規範（自製 eyebrow／按鈕、沒用 Tier B 卡片）、卡片沒有鎖屏、要真實照片。要求從 Mobbin 找十個品牌挑一個照做，但元件仍用官網既有的（按鈕、Section Tag），並照設計順序。
- 做十品牌比較圖（VEED、Samara、Altitude、Stripe、Mobbin、Epidemic Sound、Eventbrite、Miro Academy、Opennote、FLORA）。使用者選 Altitude 的 Hero，並要求加一段 PM、客戶成功、業務都會到場。
- Hero 重做：圓角照片面板（滿座現場照＋teal 遮罩）、Section Tag、H1「和 Jubo 團隊，面對面。」、CTA Button、毛玻璃三格事實卡。刪除光暈、玻璃球、舊 hero、置中標題、滑動軌道與提示。
- 新增 `section_meetup-team`：團隊合照＋四張角色卡（PM、CS、業務、設備夥伴）。
- 活動區改成五張 `product-scroll-card` 鎖屏堆疊卡（照 VEED），每張一個 Section Tag。
- 底部自製 eyebrow 換成 Section Tag「怎麼參加」，標題與說明改寫。
- IX3：改寫 3 組、新增 1 組、刪除 1 組（見 current-state）。
- staging 三次發布讀回，修了三個問題：Hero Section Tag 白字白底（面板的白色文字被繼承）、手機 Hero CTA 被拉高（共用 `cta-button` 的 `flex-grow:1`，外包 `meetup_hero-cta`）、360px 事實卡「智齡客戶專屬」換行（改「客戶專屬」）。桌機卡片改兩欄等寬，標題不再斷成兩行。
- production 未發布。

## 2026-12-09 夜 — 使用者文案、瑞士切卡、便當格照片、拼貼字型 Hero

- 套用使用者提供的五段文案（Hero／Our Purpose／The Experience／Our Moments／See You Soon），刪除團隊角色卡、Hero CTA 與事實卡、底部公告管道與署名。
- 依使用者要求移除 header（masthead）與 footer 署名，底部加 JP 頁同款玻璃回頂箭頭（`#page-top`）。
- 五張堆疊卡改瑞士切：上照片、中間漸層帶、下文字；新增 5 組 scrub IX3（照片縮放、漸層帶橫移）。
- 新增 Our Moments：使用者再提供三張照片（全體大合照、主視覺牆三人合照、Jubo 麥克風方塊），轉 WebP 上傳；照片區改 4 欄便當格，大合照 3×2、黃金獎直式 1×2。
- Hero 依使用者七張參考圖重做：淺天藍漸層、模糊光暈、毛玻璃板、漸層長條、顆粒，加上「客戶見面會」五字散排在 4×4 格線，黑字。新增 scrub 視差 IX3 `i-bcaa9bcd`，改寫載入 IX3 `i-2e3e2c6e`。
- 刪除空的 `section_meetup-welcome`（舊 masthead 外殼），Hero 在桌機首屏完整可見。
- staging 多次發布讀回，每次改回 Draft；production 未發布。

## 2026-12-10 — 第 10 款拱形層 Hero＋第二版文案

- 拼貼 Hero 被否決（排版不好看、黑字、Logo 用文字打）。做十款示意給使用者選，使用者選第 10 款「拱形層」，並要求 Logo 用英文版、白色、放大。
- Hero 重建：藍色漸層面板、五道拱形、白色五字（字重 500）、副標置中、左上白色 Jubo 英文字標（官網 header SVG 的前四個 path）、一條青色長條、顆粒。刪除玻璃板、長條 2–5、「jubo.」文字、直書小字。
- 改寫 Hero 載入動畫與捲動視差（拱形取代玻璃板），新增 Logo、副標的進場。
- 套用使用者第二版文案：Section Tag 改「02 — 活動初衷」「03 — 活動體驗」「04 — 精彩回顧」「05 — 下次見面」；Purpose 改兩段；活動卡改四張並重寫標題與說明，刪第五張卡與其 IX3；卡片下加積分認列小字；Next 改兩段說明，CTA 改「加入智齡 LINE 官方帳號」，仍連 LINE。
- 手機段落出現單字成行（「聚。」「面會。」「時光。」），本頁段落 class 加 `text-wrap: balance`／`pretty`。
- staging 兩次發布讀回，每次改回 Draft；production 未發布。

## 2026-12-10 — 晶透示意、花瓣扇形 Hero＋第三版文案

- 使用者否決拱形版方向：Logo 要置中在標題正上方、文字全部置中，喜歡較早的玻璃拼貼氣質，並給 8 張參考（玻璃板、直紋玻璃、花瓣、照片上的毛玻璃卡、連結細線）與一張 Monzo 浮動小卡參考。
- 做五款晶透 Hero 動態示意（玻璃拼貼、玻璃層疊、稜鏡光柵、花瓣扇形、照片＋玻璃卡）與三種下方照片玻璃卡用法；使用者選 Hero 第 04 款「花瓣扇形」，下方三種被評為凌亂，再出 A／B／C 三個簡化方向（每張照片一張玻璃卡、線條只當點綴），等使用者選。
- Hero 重建：180° 藍色漸層面板、內容靠上置中；Logo 改文件流內置中在 H1 上方；一個光暈墊在標題後；七片毛玻璃花瓣（`meetup_hero-fan`、`meetup_hero-petal` `is-1`～`is-7`）。刪除五道拱形、長條、光暈 2／3、SVG 顆粒。
- 改寫 Hero 載入動畫（花瓣由中間往兩側展開、花瓣扇緩緩擺正、Logo／五字／副標依序進場）與捲動視差（花瓣扇下沉、光暈下移）。
- 套用使用者第三版文案：H2 與段落、Section Tag「03 — 活動內容」「04 — 活動回顧」「05 — 最新活動資訊」、四張卡的標題與說明。05 的兩段說明與 LINE 按鈕使用者沒有提供，沿用第二版。
- 第一次 staging 讀回發現右下花瓣有一條直線接縫：顆粒層的 soft-light 混色與花瓣的 backdrop blur 疊在一起造成；測試把顆粒移到花瓣下方仍有接縫，拿掉顆粒才消失，因此刪除顆粒 HtmlEmbed。花瓣保留 backdrop blur（拿掉後花瓣交疊線條變得像線框，玻璃感明顯變弱）。
- staging 兩次發布讀回，每次改回 Draft；production 未發布。

## 2026-12-10 — 下方區塊 B 版＋Hero 改 Jubo 青色

- 使用者選下方 B 方向「左右交錯＋花瓣細線標記」，並指定 Hero 用 Jubo 主色 #00b2c0。
- Hero：面板底色改變數 `primary/accent`（#00b2c0），疊一層往下加深的深青漸層；光暈改 `gradient/light-teal`；花瓣上緣漸層改淡青。版型與動畫不變。
- 02：照片放大、右側改白色毛玻璃卡壓住照片右緣；第一段放大加深成引言；Section Tag 上方加五片細線花瓣標記，進場時展開。
- 03：刪除四張瑞士切卡（外殼、漸層帶、卡片內 01–04 Section Tag）與四組 scrub IX3；改成四列照片＋玻璃卡左右輪流，卡內青色編號＋短線、H3、說明；新增四組進場 IX3（照片縮放淡入、玻璃卡上浮）。
- 05：拿掉白底卡片外框，改左玻璃卡＋右全體大合照，上方加花瓣細線標記；容器改寬版。LINE 按鈕與 `data-meetup-line-slot` 不變。
- 換行：標題與引言加 `word-break: keep-all`，讓「下一次，／我們現場見！」「掌握最新產品資訊，／拓展照護專業與交流機會」在逗號後換行；手機 H2 字級調小，修掉 360 寬的單字成行。
- staging 三次發布讀回，每次改回 Draft；production 未發布。

## 2026-12-10 — 滿版 Hero＋開場鎖捲動動畫

- 使用者要求手機與桌機的 Hero 都改滿版、不用卡片，打開頁面就是整個 Hero、置中；開場時鎖住，藍底先進來、文字跳出、玻璃花瓣一片一片翻上來，再往下滑。
- 結構：Hero 面板移到 section 底下，刪掉外層 `padding-global`／`container-large`／空的 `hero_component`；面板改 `100svh`、無圓角、置中，文字群比正中略高 2～4rem；花瓣扇桌機往下移（bottom −42%）。
- 新增藍底層 `meetup_hero-wash`，底色從面板移過去，開場時由下往上升起。
- 改寫載入 IX3 `i-2e3e2c6e`：藍底升起 → Logo、五字依序跳出（back.out）→ 副標 → 七片花瓣由左到右以底邊為軸從平躺翻起（rotationX 90°→0°）→ 花瓣扇緩緩擺正。
- 新增頁面 footer 程式 [`intro-scroll-lock.html`](../../../custom-code/meetup/intro-scroll-lock.html)：開場時暫停 Lenis、擋滾輪與觸控捲動，最後一片花瓣出現後 0.4 秒放開（最多 4.5 秒）；鍵盤捲動不擋，reduced-motion、網址帶 #、上一頁返回時不鎖。
- staging 發布一次讀回，改回 Draft；production 未發布。

## 2026-12-10 — Hero 品牌色顆粒光＋花瓣放慢

- 使用者說花瓣翻得太快、「客戶見面會」後面的光不好看，希望改成 Jubo 品牌色、帶一點漸層，加上像官網背景那樣的顆粒質感。
- 光：`meetup_hero-glow.is-1` 由圓形淡青光暈改成橫跨 Hero 的藍、紫、淡青、白四層漸層（blur 36px，手機 28px），手機也看得到。
- 顆粒：上傳 200×200 灰階雜訊 WebP（`meetup-hero-grain.webp`），重新使用 `meetup_hero-grain` 平鋪在光暈與花瓣之間，不用混色模式，花瓣沒有接縫。
- 動畫：花瓣每片翻起由 0.95s 改 1.4s、間隔由 0.09s 改 0.16s；花瓣扇擺正由 3.5s 改 4.5s；新增顆粒淡入；光暈由 0.6 倍放大。
- 鎖捲動程式保底上限由 4.5 秒改 6 秒；實測開場後約 3.4～3.6 秒放開。
- 第一次 staging 讀回發現淡青亮斑在副標正後方，白字對比降到約 2.1:1；把亮斑移到花瓣後面、藍紫加深，第二次讀回副標約 2.8:1（手機 3.3:1）。
- staging 發布兩次讀回，每次改回 Draft；production 未發布。

## 2026-12-10 — 刪除 eyebrow 上方的花瓣細線標記

- 使用者說 Section Tag（eyebrow）上方的圖案品牌沒有，要刪掉。
- 刪除 02「活動初衷」上方與 05 卡片上方兩個 `meetup_petal-mark`（含各五片 `meetup_petal-mark-leaf`）；class 保留未刪。
- IX3：`i-ce239908` 只保留 02 標題進場，改名「Meetup • team header enters」；`i-fa0b11ac` 拿掉五片花瓣動作，大合照與玻璃卡各提前 0.2s 開始。
- staging 發布一次讀回，改回 Draft；production 未發布。

## 2026-12-10 — 整頁連續漸層＋動畫加多加細

- 使用者說手機版看起來「分割開來」，希望整頁有漸層、動畫再多一點、更精細。
- 原因：Hero 青色底在底部硬切、02 透明（看到全站固定背景）、03 自己一塊灰底加漸層、04 透明、05 白底，五段底色輪流換。
- 背景：拿掉 03 灰底與漸層、05 白底；Hero 藍底層拿掉往下加深的漸層。Hero 底部新增霧 `meetup_hero-mist`（桌機高 20%、手機 24%，由透明漸變到淡青 `rgb(232,250,251)`），蓋在花瓣下緣，接到 02 頂端同色。02～05 每區加一層 `meetup_flow`（`is-team`／`is-exp`／`is-photos`／`is-next`，只往下延伸、z-index −1），放淡青、藍、紫的柔光；四個區塊加 `isolation: isolate`，流動光才不會被全站固定背景蓋住。
- Hero 文字：Logo、H1、副標移進新的 `meetup_hero-copy`（寬 100%，版面不變）。白字對比改用一條只在文字高度微微壓暗、在霧之前淡出的漸層，副標對比比之前好（桌機 2.73→2.94、手機 3.30→3.57）。
- 動畫：Hero 捲出時文字上移淡出、霧變高；02／03／04 標題改成 Tag 彈出＋H2 上浮（04 說明再跟上）；02 兩段文字、03 每列編號滑入＋短線由左畫出＋標題與說明、05 Tag／標題／兩段文字／LINE 按鈕都依序進場。新增 15 組捲動視差：03、04、05 的流動光、六個照片框、六張相簿照片（放大 1.14 倍在框內上下移）。全部 reduced-motion 不播或直接跳到結尾。
- staging 發布三次：第一次送出發布後太快改回 Draft，發布結果把頁面當草稿，staging 變 404；第二次照「取消 Draft → 發布 → 輪詢到新內容 → 改回 Draft」重發修正；第三次帶上文字對比漸層。最後讀回 `draft: true`；production 未發布。

## 2026-12-10 — 從 Drive 換三張照片

- 使用者說 03 的 IoT 廠商照不太 OK（重點），04 便當格的智齡人員照要換，頒獎照被裁得太嚴重也要換，請到 Drive 資料夾再找。
- 讓 agent 網路可以連 Google Drive（使用者核准），重新看完資料夾 341 張縮圖，挑出 IoT 攤位、智齡人員、直式格子各數張候選，再看原圖決定。
- 03 第 3 列：DSC_1375（廠商舉手指向、多人戴口罩、看不清設備）→ DSC_1757（廠商拿平板與 iCue 感測設備向夥伴說明，攤位桌布是品牌青色）。
- 便當格第 5 格：DSC_1471（人群中交談）→ DSC_1340（穿 Jubo 衣服的團隊成員拿筆電、笑著介紹系統）。這格是頁面上唯一的「智齡人員與客戶交談」照；第 3 格三人合照是使用者 12-09 自己提供的，沒有動。
- 便當格第 2 格（直式 `is-tall`）：頒獎照 DSC_1497 → Jubo「We Connect Care」扭蛋機直式照 DSC_1800。頒獎照全是橫式兩人站兩側，放直式格子一定會切到人或獎牌。
- 三張都轉 WebP 上傳、換圖、寫新 alt；版面、class、IX3 都沒改。
- staging 發布一次讀回，改回 Draft；production 未發布。
- 第二輪：使用者指定 IoT 改用 DSC_2920（QSHION 攤位）；DSC_1340 的同事已離職，這張不能用，改用 DSC_1463（另一位同事笑著與來賓交談，比對過臉不是同一人）；扭蛋機 DSC_1800 保留。再上傳兩張、換圖、改 alt，staging 發布一次讀回，改回 Draft；production 未發布。
- 使用者同意後，從 Webflow Assets 刪除 DSC_1340 資產（軟刪除，`get_asset` 回 404）；原檔直接網址在 CDN 仍可開，API 無法移除。

## 2026-12-10 — 文案、標題規範與 05 邀請區

- 使用者說照片都可以，只改文案：03「智慧照護設備展示」改成 IoT 廠商進駐，寫得更明確；最後的 CTA 改成「等你來見面會，關注智齡官方 LINE，一起共襄盛舉」。另外要檢查動畫在手機上會不會太重。
- 03 第 3 列：H3「IoT 合作廠商進駐」，說明「與智齡系統串接的 IoT 合作廠商現場設攤，你可以親手試用設備、了解如何與智齡系統搭配，並直接向廠商諮詢。」
- Section Tag 拿掉編號：「活動初衷」「活動內容」「活動回顧」「最新活動資訊」（只改實例文字 prop）。
- 標題改用 repo 規範：02～05 H2 用全站 h2 標籤樣式＋`text-align-center`，重點詞包全站 `gradient-headline`（智齡夥伴、掌握最新產品資訊、每一刻、見面會）；03 四個 H3 拿掉 class。新增本頁 `meetup_phrase`（inline-block）包詞組，手機只在詞組之間換行。
- 照護夥伴全部改智齡夥伴（02 標題與內文、三張照片 alt）。
- 03 每張卡編號前加 Icon-! 元件（漸層驚嘆號），刪除四條短線；四組列進場 IX 的短線畫出改成 icon 彈出。
- 05：刪除與 04 重複的全體大合照與外框、視差 `i-ad560ed7`；新增像 Hero 的青色邀請區 `meetup_invite`（藍底、品牌色光、顆粒、七片玻璃花瓣扇），玻璃卡置中放 Tag、H2「等你來見面會！」、兩段文字（第二段改「關注智齡官方 LINE，一起共襄盛舉。」）與 LINE 按鈕。`i-fa0b11ac` 改寫成邀請區進場：藍底升起、光與顆粒出現、花瓣一片片翻起、卡片與文字依序跳出。
- 刪除本頁已無元素使用的舊 class（標題、舊 eyebrow 編號、舊 Hero、舊卡片等，清單見 current-state）。
- 手機效能：改版前後各量一次（一般與降速 4G＋CPU 4 倍）。整頁少約 190 KB；動畫不增加下載量；捲動時沒有長任務；05 的玻璃花瓣讓降速 CPU 捲動稍慢（fps 26→24）。
- staging 發布兩次：第一次讀回發現 390 寬 03 標題最後的「會」落單，改成詞組 span 後第二次讀回解決。最後改回 Draft；production 未發布。

## 2026-12-10 — 05 玻璃花與文案收尾

- 使用者同意兩項建議：05 花瓣拿掉毛玻璃、開場鎖捲動最多約 3 秒，然後再 staging 一次。過程中再加兩項：最後的 CTA 改成「一起共襄盛舉」，05 跟開頭要有點不一樣但同樣風格；03 的 01、02、03 編號直接刪掉，只用標題。
- CTA 按鈕文字「加入智齡 LINE 官方帳號」→「一起共襄盛舉」（連結不變）；05 第二段「關注智齡官方 LINE，一起共襄盛舉。」→「關注智齡官方 LINE，掌握下一場見面會消息。」，避免重複。
- 05：刪掉複製 Hero 的七片花瓣扇；新增 `meetup_invite-bloom` 與十二片 `meetup_invite-petal`（`is-1`～`is-12` 每 30° 一片，沒有 backdrop blur），在玻璃卡後方置中成一整朵花。`i-fa0b11ac` 改寫：花瓣順時針由 0.2 倍長出、整朵花由 −40° 轉正（3.2s）。`meetup_invite` 內距調整（桌機下方 13→6rem，手機上下 6.5rem）。
- 03：刪除四個編號元素與 `meetup_row-no-text` class；四組列進場 IX 拿掉編號滑入，H3 與說明改 0.5s 開始。
- 開場鎖捲動保底上限 6 秒 → 3 秒（`custom-code/meetup/intro-scroll-lock.html` 與頁面 Before `</body>` 同步，讀回一致）。
- staging 發布兩次：第一次讀回發現平板與手機上花偏右（花比面板寬時 `left/right: 0` 加 `margin: auto` 會靠左），改成 `left: 50%` 加負 margin 後第二次讀回置中。最後改回 Draft；production 未發布。
- 手機效能與鎖捲動時間重新量測，見 design-review。

## 2026-12-10 — 05 品牌漸層＋玻璃卡片

- 使用者：標題用「一起共襄盛舉」、按鈕改回加 LINE 原本的字；背景改成一些漸層和玻璃卡片，形狀不用一樣。
- H2「等你來見面會！」→「一起共襄盛舉」（「共襄盛舉」漸層）；按鈕「一起共襄盛舉」→「加入智齡 LINE 官方帳號」（連結不變）。
- 05：刪除藍底、光、整朵玻璃花與十二片花瓣（含兩個 class）；新增品牌色漸層 `meetup_invite-gradient` 與六張裁切的玻璃卡片 `meetup_invite-tile`（圓角卡、方塊、圓、膠囊，分前後兩層，手機隱藏中間兩張）。`i-fa0b11ac` 改寫成漸層縮回＋卡片彈出；新增捲動視差 `i-16f87fe0`（近層 60→−60px、遠層 24→−24px）。本頁 IX3 26 組。
- staging 注入三種原型比較後採品牌漸層＋裁切玻璃卡；staging 發布讀回，四種寬度無溢出、無錯誤。
- 效能：捲動 fps 和改版前在 headless 誤差內；加 `will-change` 或拿掉視差都沒有穩定改善，維持原設計。

## 2026-12-10 — 網址定案、名稱與分享資訊；準備上正式站

- 使用者請 ChatGPT 把網址改到 resources 底下（讀回 `/resources/customer-event`），要做 QR 給設計師，網址之後不再改；授權上正式站，並請更新 meta description、分享縮圖與名稱。
- 頁面名稱「智齡客戶見面會」；SEO 標題「智齡客戶見面會｜與智齡夥伴一起成長｜Jubo 智齡科技」；新 description；分享標題「智齡客戶見面會｜一期一會，專屬智齡夥伴的交流時光」與分享說明；新分享縮圖（Hero 畫面 1200×630 JPG，資產 `6b1a5e9d96bfff748823e015`）。
- 取消 Draft；維持排除 sitemap（noindex）。
- 單頁發布被 Webflow 拒絕；整站發布會帶上其他頁面待發修改，先列出差異請使用者確認，production 未發布。staging 以新網址發布並讀回 meta 與整頁。
- QR 建議改成 `https://www.jubo-health.com/resources/customer-event?utm_source=welcome-pack&utm_medium=qr`。

## 2026-12-10 — 上正式站

- 使用者確認整站發布。發布前再發一次 staging 比對：08:14 之後新增的樣式只有 ltc 落地頁草稿的 `ltc6-*`，已上線頁面沒用到。
- 2026-12-10 08:25:06 GMT 整站發布到 www／apex 與 Webflow 子網域。正式站 `/resources/customer-event` 四種寬度讀回通過、分享標籤正確；9 頁與 staging 一致。一併上線：全站稽核修正、IoT 申請表 v2、三三分享會第 26 輪排版。

## 2026-12-10 — Footer 與長照專業成長頁入口

- 使用者：入口加到 Footer「資源」，本頁加 Footer、不加 Header。
- 先誤加到 Navbar「資源」大選單（第五項＋圖卡）與手機選單；使用者更正不要放導覽列，改在長照專業成長頁提到客戶見面會的地方加按鈕。Navbar 已刪除新增節點與兩個 `is-5` combo，讀回和原本完全一致。
- 共用 Footer「資源」三三分享會後加「客戶見面會」；長照專業成長頁分頁區「客戶見面會」列加 Glass Button「了解更多客戶見面會」（連本頁）。
- 本頁：`main-wrapper` 內容後加 Footer 實例；不加 Navbar。
- 讀回與注入模擬見 [導覽部署](../navigation/deployment.md)。
- 使用者回覆「ok」授權後整站發布：staging 先發布並和正式站比對 40 頁，差異只有這次的入口與本頁 Footer；production 2026-12-10 09:38:59 GMT，正式站讀回通過。

## 2026-12-14 — 打開搜尋收錄（未發布）

- 使用者要求本頁要被搜尋到。用 `data_sitemap_tool` 把本頁改成 `includeInSitemap: true` 並讀回。
- 沒有發布：整站發布會一併帶上 `/ai/amy` 尚未審核的修改，先問使用者。
