# 見面會照片、滑動與動態改版

## 2026-12-10：整頁連續漸層＋動畫加多加細

狀態：已套用 Designer 與 IX3，staging 發布讀回；production 未發布，頁面 Draft。

### 試排

- 在 staging 注入樣式比較兩版（不寫入 Webflow）：A 花瓣上方加霧、各區流動光；B 藍底往下淡掉、花瓣保持清楚。B 把花瓣洗白、交界仍有落差；A 交界顏色 (231,250,251)→(232,250,251)，採用 A。
- 第一版流動光看不到：區塊內 z-index −1 的圖層被後面那個全站固定背景蓋住；區塊加 `isolation: isolate` 後正常。

### 讀回（390×844、1440×900，每 0.8 個螢幕高截一張）

- 手機與桌機從 Hero 底部一路到 05 是同一片淺色漸層，Hero 花瓣下緣淡進霧裡，02 頂端接同色；03、05 不再有自己的灰底或白底邊界。
- 四個區塊讀回 `isolation: isolate`、背景透明；四層流動光 absolute、z-index −1，高度手機 940／2220／1149／721px。
- 動畫結束狀態：三個 Section Tag、三個 H2、四個編號、八段 H3／說明、02 兩段文字、05 標題／兩段文字／LINE 按鈕不透明度都是 1；四條短線 scaleX 1。
- 捲動視差：03 流動光由 80px 移到 −80px；相簿照片放大 1.14 倍並在框內位移；Hero 文字外框在畫面捲到 Hero 七成高時已淡出、霧高度 1.8 倍；回到頂端時文字外框不透明度 1、沒有位移。
- 1440、390 `scrollWidth` 等於視窗寬，無頁面 JS 錯誤。
- 七種尺寸 Hero（1920×1080 到 320×568）Logo、副標、花瓣位置和上一輪完全相同（例如 1920 副標底 611、花瓣頂 686；320×568 副標底 342、花瓣頂 340），文字移進外框沒有改版面。
- 開場鎖捲動：桌機約 IX 開始後 3.4 秒放開，期間滾輪 `scrollY` 0；手機短滑 `scrollY` 0，約 3.4 秒放開後可捲 365px。
- 文字對比（背景平均／最亮一成）：只拿掉往下加深的漸層時，桌機副標 2.64／2.30（原本 2.73／2.39）；改成文字高度壓暗帶後，桌機副標 2.94／2.56、標題 3.66、Logo 3.56；手機副標 3.57／3.10、標題 3.81、Logo 3.72。
- 錄了桌機＋手機並排的捲動影片（開場到頁尾），存在本次 session scratchpad。

## 2026-12-10 最後：刪除花瓣細線標記

- 刪除 02、05 的 `meetup_petal-mark` 後 staging 讀回（1440×900、390×844、360×740）：頁面上 0 個標記、無水平溢出、無 JS 錯誤；02 標題與 05 玻璃卡捲到後不透明度 1；Section Tag 直接在區塊上方內距之下，沒有留下空位。

## 2026-12-10 最後一輪：品牌色顆粒光＋花瓣放慢

狀態：已套用 Designer、IX3 與頁面 footer 程式，staging 發布兩次讀回；production 未發布，頁面 Draft。

### 試排

- 在 staging 注入樣式比較兩版光（不寫入 Webflow）：A 藍紫淡青漸層＋顆粒、B 只用青色系＋顆粒；A 和官網背景一致，採用。顆粒 alpha 26 與 30 比較後用 30。

### 讀回

- 開場：顆粒在藍底快升完時淡入，白色頁面上看不到顆粒；光淡入放大；七片花瓣每 0.16 秒一片、每片 1.4 秒翻起。
- 接縫：1440 寬 2 倍放大截圖花瓣區，花瓣邊緣與交疊處沒有直線接縫；花瓣後面的顆粒被 backdrop blur 抹平。
- 對比（背景中位數）：第一次讀回副標約 2.1:1（淡青亮斑在副標正後方）；把亮斑移到花瓣後面、藍紫加深後，桌機副標 2.8:1、標題 3.6:1、Logo 3.5:1；手機副標 3.3:1、標題 3.8:1。
- 鎖捲動（以 IX 開始計）：桌機 +1.5 秒滾輪 800px 後 `scrollY` 0、Lenis 停止，+3.6 秒放開後可捲；手機 +1.0～1.6 秒短滑 `scrollY` 0，+3.4 秒放開後可捲 365px。（逐點觸控滑動在 headless 很慢，長滑會跨過放開時間，所以改用短滑。）
- 七種尺寸（1920×1080、1280×720、991×800、768×1024、375×667、360×740、320×568）面板都等於視窗高、無水平溢出、無 JS 錯誤；花瓣與副標相對位置和上一輪相同。

## 2026-12-10 稍晚：滿版 Hero＋開場動畫

狀態：已套用 Designer 與頁面 footer 程式，staging 發布一次讀回；production 未發布，頁面 Draft。

### 試排

- 先在 staging 頁面用注入樣式試排（不寫入 Webflow）：照原比例置中時，1440×900 花瓣頂 484 壓到副標底 569。改成文字群略高於正中（內距 2／10rem）、花瓣扇 bottom −42% 後，1440 花瓣頂 578、副標底 521。

### 讀回

- 開場逐格（1440×900、390×844）：藍底由下往上升起 → Logo、五字依序跳出（「會」最後）→ 副標 → 花瓣由左到右翻起；結束時七片花瓣停在 −68°～68°、不透明度 1、rotationX 0，五字不透明度 1。
- 鎖捲動：桌機開場中滾輪 800px 後 `scrollY` 仍 0、Lenis `isStopped`；結束後滾輪可捲。手機開場第 1 秒觸控滑動 `scrollY` 0；從開始載入算起約 4.1 秒放開，之後觸控可捲 385px。reduced-motion 與 `/meetup#next` 不鎖。（CDP `synthesizeScrollGesture` 在 headless 對照組也捲不動，改用逐點觸控事件測。）
- 九種尺寸的面板都等於視窗高、無水平溢出、無 JS 錯誤；320×568 花瓣與副標幾乎貼齊（差 2px），先接受。
- 手機的光暈 `meetup_hero-glow.is-1` 在開場與結束都不明顯（原本就如此，不是這次造成）。
- headless Chromium 是軟體繪圖，花瓣翻起時的毛玻璃與 3D 透視在實機 GPU（特別是 iOS Safari）上的樣子仍需使用者手機確認。

## 2026-12-10 深夜：下方 B 版＋Hero 改 #00b2c0

狀態：已套用 Designer，staging 三次發布讀回；production 未發布，頁面 Draft。

### 量測（staging 第三次讀回）

- 1440：Hero 面板底色讀回 `rgb(0, 178, 192)`；02 照片 729×612、玻璃卡寬 711 壓住照片右緣；03 每列照片 758×493、玻璃卡 497×191，左右交錯；05 照片 658×553、玻璃卡寬 654。
- 1440／991／390／360：`scrollWidth` 等於視窗寬、無頁面 JS 錯誤；所有玻璃卡捲到後不透明度 1；兩個花瓣細線標記的五片都停在 −60°～60°、不透明度 1。
- 手機（390／360）：照片在上、玻璃卡往上疊 2.5～2.75rem、左右各縮 0.75rem；03 四列一律照片在上。

### 換行修正

- 第一次讀回：05 標題 60.8px 斷成「下一次，我／們現場見！」，03 H2 斷成「…拓／展…」，02 玻璃卡 711px 寬但字太小；手機引言與 05 段落斷在詞中間。
- 修正：05 標題改 2.5rem（平板 2.125、手機 1.75、≤479 1.625）＋`keep-all`；H2 加 `keep-all`、手機字級 2.25rem／1.625rem；引言 1.5rem、內文 1.0625rem、玻璃卡內距加大；引言與 05 段落加 `keep-all`。
- 第三次讀回：1440／991「掌握最新產品資訊，／拓展照護專業與交流機會」、「下一次，我們現場見！」一行；390「每年春秋，從北到南，／期待與你相聚。」「關注智齡官方 LINE，／不錯過下一次見面會。」；360「下一次，／我們現場見！」（前一版 360 的單字成行已修）；480 寬 H2 36px 正常。
- 已知限制：320 寬 H2 仍是「…交流機／會」（`overflow-wrap: anywhere` 的保底斷行），320 寬手機少見，先接受。

### 待使用者確認

- 白字在 #00b2c0 上對比約 2.6:1，低於 WCAG AA（大字 3:1）；使用者指定的顏色，未自行改深。
- 05 全體大合照與 04 便當格第一張重複。
- headless Chromium 是軟體繪圖，玻璃卡的 backdrop blur 與動畫在實機 GPU 上的樣子仍需使用者手機確認。

## 2026-12-10 晚：花瓣扇形 Hero（晶透示意第 04 款）

狀態：已套用 Designer，staging 已發布讀回；production 未發布，頁面 Draft。下方區塊之後選 B，見上方；Hero 底色之後改 #00b2c0。

### 示意

- 晶透 Hero 五款：01 玻璃拼貼、02 玻璃層疊、03 稜鏡光柵、04 花瓣扇形、05 照片＋玻璃卡；每款桌機 960×540、手機 300×600，同一份 Logo＋標題＋副標，字型用官網 JuboFont（Poppins，中文 fallback 系統字）。使用者選 04。
- 下方第一輪（照片＋玻璃卡＋浮動膠囊＋長連結線）被評為凌亂；第二輪 A 一照一卡＋標註線、B 左右交錯＋花瓣細線標記、C 照片內嵌玻璃卡＋疊層卡，原則是一張照片只放一張玻璃卡、線條 1px 且每區最多一處。

### 驗證

- staging 量測：1440 面板 1312×736、Logo 192×51 置中、H1 120px、副標一行 408px、花瓣最高點 y=443（副標下緣 447 附近，不壓字）；991 Logo 152×40、H1 96px；390 Logo 112×30、H1 52px、副標一行；360 副標兩行。
- 七片花瓣動畫結束停在 −68°～68°、不透明度 1；花瓣扇 transform 歸零。
- 全頁 1440／390／360 無水平溢出、無 JS 錯誤；Section Tag 與 H2 讀回第三版文案；回頂後 `scrollY` 0。
- 右下花瓣接縫：第一次讀回可見，刪除顆粒後第二次讀回消失。headless Chromium 是軟體繪圖，實機 GPU 上的毛玻璃效果仍待使用者手機確認。
- 已知小問題：360 寬「下一次，我們現場見！」最後兩字換行（B 版已修）。

## 2026-12-10：第 10 款拱形層 Hero

狀態：已套用 Designer，staging 已發布讀回；production 未發布，頁面 Draft。

### 驗證

- 量測（staging）：桌機 1440 面板 1312×736、Logo 192×51、五字 120px 白色字重 500、副標一行 408px；390 面板 366×544、Logo 112×30、五字 52px、副標一行；360 副標在逗號後換成兩行，五字 284px 不溢出。
- 全頁三種寬度無水平溢出、無 JS 錯誤；8 個 Section Tag 讀回新文字；四張卡；CTA 文字與 LINE 連結正確；回頂箭頭可用。
- 第一次讀回發現手機段落單字成行，第二次讀回已用 `text-wrap` 修正。「每年春秋，從北到／南」仍在 390 換行於「到」之後，可接受。
- 實機觸控與動畫手感仍待使用者在手機上確認。

## 2026-12-09 夜：拼貼字型 Hero＋便當格

狀態：已套用 Designer，staging 已發布讀回；production 未發布，頁面 Draft。

### 參考

使用者在對話中提供七張圖：散排字母海報（HAPPY NEW YEAR）、柔和漸層＋襯線字（electric calm）、抖音年度報告（玻璃片＋右下黑字）、粉藍漸層長條海報兩張、藍白模糊漸層、藍色拱形層、毛玻璃膠囊。採用：散排大字的格線節奏、淺色漸層、玻璃片、漸層長條、顆粒、直書小字。

### 驗證

三種寬度量測五字位置、副標斷行、直書位置；第一次讀回發現桌機 Hero 被空的舊 masthead 區段往下推、直書字和長條重疊、副標斷在「交／流」、珊瑚光暈在青底上偏灰，第二次讀回已修正。便當格三種寬度量到預期尺寸。實機觸控與動畫手感仍待使用者在手機上確認。

---

## 2026-12-09 最終版：照片 Hero＋團隊格線＋鎖屏堆疊卡

狀態：已套用 Designer，staging 已發布讀回；production 未發布，頁面 Draft。

### 參考

| 來源 | 採用 |
|---|---|
| Mobbin [Altitude](https://mobbin.com/api/mcp/short/p42YE8em) Hero | 圓角照片面板、置中 Tag／標題／說明／按鈕、底部毛玻璃資訊列 |
| Mobbin [VEED](https://mobbin.com/api/mcp/short/U7csDzRc) 堆疊卡 | 往下滑時卡片依序蓋上、上一張露出上緣；一張卡左文右圖 |
| 站上 Tier A／B 元件 | Section Tag、CTA Button、`img-mask`、`section-header_wrapper`、`product-scroll-card_*` |

十品牌比較：VEED、Samara、Altitude、Stripe、Mobbin、Epidemic Sound、Eventbrite、Miro Academy、Opennote、FLORA。比較圖只在 session 內，不提交。

### 驗證

1440、390、360 三種寬度用滾輪逐段捲動，每張堆疊卡各截一張：無橫向溢出、無頁面 JS 錯誤，堆疊上緣可見。修了 Hero Tag 看不見、手機 CTA 被拉高、桌機卡片標題斷行、360px 事實卡換行四個問題。動畫時序與實機觸控手感仍待使用者在手機上滑一次確認。

---

## 已被取代：簡潔版玻璃 Hero＋滑動故事卡（下方紀錄保留作歷史）

## 2026-12-09 晚 簡潔版：玻璃 Hero＋滑動故事卡

狀態：已套用 Designer，staging 已發布讀回；production 未發布，頁面 Draft。

### 參考

| 來源 | 採用 |
|---|---|
| `/weconnectcare`（Google Ads 一般組頁，`docs/projects/ltc-ad-landing/`） | 一張卡一件事、橫向滑動、開場卡與結尾 CTA 卡、極短文案 |
| 使用者參考圖：淡紫藍漸層＋毛玻璃膠囊卡 | Hero 漸層底、三顆玻璃資訊膠囊（圖示圓＋標題＋小字） |
| 使用者參考圖：「Your tools. Your rules.」 | 粗體標題中一段漸層字、字距拉開的小字說明 |
| 使用者參考圖：藍色玻璃磚、Lumitech 玻璃波浪 | 毛玻璃圓球、卡片上的玻璃文字面板、膠囊按鈕 |

### 驗證

1440、390、360 三種寬度實際滾動並把卡片軌道捲到底：無橫向溢出、無頁面 JS 錯誤。第一次讀回修了四個手機問題（卡片被切、單字落行、按鈕換行、Logo 被蓋），第二次讀回目視確認。動畫時序與實機觸控手感仍待使用者在手機上滑一次確認。

---

## 已被取代：全螢幕 Hero＋鎖屏敘事（下方紀錄保留作歷史）

## 2026-12-09 全螢幕 Hero＋五幕鎖屏敘事

狀態：已套用 Designer、已發布 staging 讀回；production 未發布，頁面 Draft。

### Mobbin 參考（實際檢視圖片）

| 來源 | 看到的 | 採用與界線 |
|---|---|---|
| [Eventbrite Reconvene Summit](https://mobbin.com/sites/sections/d2ac77c3-af65-4cfb-9f59-227d98a51578) | 滿版人群照、置中超大標題與副標 | 全螢幕現場照＋置中大字；不用深色遮罩與窄字體，改淺色霧面 |
| [Maze Disco Conf](https://mobbin.com/sites/sections/f1932dd7-d181-45e1-a395-1b42541895d6) | 置中品牌字標在最上方、俏皮點綴、活動感 | Logo 置中最上方；點綴改成柔和光暈而非深底星形 |
| [OFF+BRAND](https://mobbin.com/sites/sections/5bc9ede6-eb6d-41c3-95f5-509e61755ef2) | 捲動時大字段落逐段替換，左上 (3/4) 進度 | 每幕「01 / 05」編號膠囊與大字標題逐幕替換 |
| [Inkwell](https://mobbin.com/sites/sections/d3d530a1-2a62-4ccf-8fec-ac7f8427f6e4) | 全螢幕漸層底、漂浮的圓形人像 | 每幕淺色漸層底＋兩張斜放漂浮現場照 |
| [Windsurf](https://mobbin.com/sites/sections/c6e2bc26-ac62-4820-bc25-1dc3b073c812) | 柔和多色漸層 | 漸層取 Jubo 色（light-teal、lavender、blush、lime、sky）調淡；不用 Windsurf 深藍底 |

另看過 [Stripe Sessions](https://mobbin.com/sites/sections/a258f377-b240-4343-a509-2f8244634404)（活動頁），未直接採用。靜態圖不代表動態，鎖屏與動畫節奏依 Jubo IX3 規範設計。

### 做法

- Hero：100svh 全螢幕；masthead 浮在上方只留「回到官網」；Logo → 膠囊 → 「客戶見面會」→ 介紹 → 往下滑提示。標題字級 9rem（平板 7、手機 4.75、小手機 3.75），單行不斷字。
- 鎖屏敘事：五個 sticky 100svh 幕依序疊上，上緣 2rem 圓角＋上方陰影，讓「下一張蓋上來」看得出來；每幕後 60svh（手機 45svh）停留，停留中第二段內容出現。
- 字級比例：每幕大字 8.5rem（6.5／4.25／3.25），編號膠囊 0.875rem、說明 1.375rem，形成大—小—中的節奏。

### 驗證

1440、390、360 三種寬度用滾輪實捲：五幕鎖住時 top 0、無橫向溢出、無頁面 JS 錯誤。第一次讀回發現 03／05 兩行標題被拆行動畫吃掉換行，已改整塊動畫並重新發布確認。手機的 Cookie 橫幅會蓋住下半部，截圖腳本已先按「接受全部」。動畫順暢度、實機觸控手感仍待使用者在手機上實際滑一次回報。

---


狀態：**已套用 Webflow `/meetup` 草稿，未 Publish**。2026-12-09（改版 12-08；原生視覺複查 12-09）。[現況](current-state.md)｜[原生 IX3 讀回](ix3-interactions.json)｜[動態審稿](preview/index.html)。

## 本輪範圍與保留

使用者否決前版「非常無聊」，要求參考官網其他頁面、Mobbin SaaS、更寬 margin、swipe、更多動畫，呈現「好玩的派對」活動感。主要目標仍是讓 Welcome Pack 新客戶用手機了解見面會。保留置中照片 Hero、開頭無 CTA、北中南、實體活動、五項活動內容、真實照片、底部原 LINE CTA 與所有目的網址。不增加固定場次、報名表或獎品承諾。

## 實際參考與採用

| 來源 | 實際看見／讀到的內容 | 本頁採用與界線 |
|---|---|---|
| Jubo 公司頁 `/company`，`69f3f3b4a6b6d4165031a4e7` | 置中 Hero、照片背景與白色覆蓋；正式元件與 CF 包層 | 延續 Hero 語彙，不修改來源頁 |
| Jubo 實習頁 `/internship`，`6a82e38551992bc24c8eefc0` | `hero-intern_images`／slot 與交錯照片結構、cascading slider | 照片構圖的本地來源；不複製 Slater 專用 class 或整頁 |
| 使用者所指通用組展示草稿 `/ltc-system-demo`，`6b175d6e6a9881cbf650f486` | `ltc-demo_story-track`、吸附 story-card、可滑動內容 | 採原生水平吸附模式，保留本頁圖文、建立可存取 wrapper；不沿用草稿色票或修改該頁 |
| [Mobbin：Stripe Sessions](https://mobbin.com/sites/sections/a258f377-b240-4343-a509-2f8244634404) | 現場人群大圖、外側留白與活動資訊 | Hero 改人群照；仍採 Jubo 的淺色覆蓋、字體與 Variables |
| [Mobbin：Eventbrite](https://mobbin.com/sites/sections/d2ac77c3-af65-4cfb-9f59-227d98a51578) | 人群照片背景、置中活動標題 | 活動照片與標題關係；不複製深色遮罩、大型窄字、日期 |
| [Mobbin：Figma](https://mobbin.com/sites/sections/09bac752-13b5-4d35-9f6b-7c99c8959ec8) | 橫向卡片、下一張露出、圖片下方文字 | 五排內容改為水平活動卡片；不複製配色、產品 UI 或額外連結 |
| [Mobbin：Calendly](https://mobbin.com/sites/sections/c4e62478-feca-4e26-b52d-ae0a6d56f212) | 置中介紹、橫向圖片卡片與下一張露出 | 與 Figma 同方向的內容分組；保持 Jubo 真實照片與文案 |

上述 Mobbin 圖片均已實際檢視。另看過 Zendesk、Tines、Sana、Ethiack，未把它們當成採用方向。靜態參考圖不證明動態行為；動畫時序與照片錯落角度是依 Jubo 原生互動規範、官網來源與使用者要求設計。天下雜誌前輪回傳 403，本輪沒有宣稱看過其視覺。

## 具體改動

| 問題 | 採用的做法 | 保留／新增 |
|---|---|---|
| 照片與長文逐排呈現、兩側太窄 | 增加本頁 section 留白，Hero 留外側圓角並換有人群的現場照 | 原品牌、標題、三項資訊保留；不改共用 utility |
| 活動內容沒有可探索的節奏 | 五項內容改原生水平卡片、露出下一張，加入清楚滑動提示 | 原五項名稱、照片與描述保留；新增可存取 scroll region |
| 使用者要現場派對感與更多動畫 | 關於區加入 IoT／扭蛋／午茶三張錯落照片，10 組頁面 IX3 控制開場、展開與捲動進場 | 真實素材重用；新標題與短文已記於 current-state；不新增假活動資料 |

實際左右留白：360／390／767px 為 24px，991px 為 32px，1440px 為 128px；前版為 12／16／64px。大區上下總留白為桌機 10rem、平板 6.25rem、手機 4rem。所有增量取用既有 spacing Variables，套在本頁 section class，CF 核心包層與共用值保持原樣。

## 原生落地

- 231 個元素、六區 CF 包層、一個 H1；13 張圖片中，10 張內容圖有 alt、3 張重複拼貼圖為裝飾且整組 `aria-hidden`。
- 前輪新增 8 個本頁 class，本次複查另加活動標題 class；全部在使用。原生讀回的使用中 style 沒有未解析的 `@raw` 值。
- 已讀取的共用 utility styles 改版前後完全一致。只修改本頁 meetup class；沒有修改共用 Component Definition、Variables、Slater、GA4 hooks 或來源頁。
- `meetup_experience-list` 是原生 overflow／scroll-snap，有 tabindex、region／aria-label 與 Lenis 排除 hook。沒有自動換頁、額外 production 函式庫、假箭頭按鈕或排版 Embed。
- 保留 Global Style、Cookies、Page Gradient BG、原 CTA Button 實例與 LINE props。原第三版 13 個互動仍已移除；本輪新建 10 組，全部只限 meetup。
- 關於標題以整塊進場，避免拆行插件改變中文換行；H1 使用單行遮罩進場。每張照片的 scroll trigger 以 `wf:trigger-only` 回應該張照片。

## 驗證結果

MCP 建立後讀回元素、圖片、四斷點 style、全部 10 個 IX3、metadata 與 sitemap。Draft true、includeInSitemap false，未執行 Publish。

本機 Chromium 使用最終原生資料與同版本 GSAP 3.15 對照播放器：

- 360／390／767／991／1440px 全部無頁面水平溢出，一個 H1、Hero 無 CTA、五張活動卡片、圖片全部解碼，沒有 JS error。
- 各寬度的 deck 方向鍵可移動，且可捲到第五張，末卡完整進入容器。
- 390px 以 Chromium 原生 touchStart／touchMove／touchEnd 驗證 swipe，確實改變水平捲動位置。
- 五張照片分別觸發後都到 opacity 1；桌機 14 個實際播放綁定、手機 13 個（停用照片牆 scrub）。
- reduced-motion 的 390／1440px：10 組全部略過動態、0 個播放綁定，所有內容仍可閱讀，方向鍵仍可滑卡。
- 390／1440px 完整畫面已目視；測試後清除焦點才截圖，但保留真實鍵盤 focus outline。前後圖、比較版與短錄影為本機審稿產物，不提交大型二進位。
- `python tools/check_docs.py`、JSON 解析與 `git diff --check` 通過；提交／PR 狀態見 deployment。

## 驗證界線

`preview/motion-preview.js` 是針對本頁 IX3 子集的對照播放器，不是 Webflow 原生 runtime，也不會部署到網站。它不模擬共用 Cookie、CTA 或 Page Gradient BG 行為。前輪 Designer 工具無法連線；本輪已恢復連線並取得下列原生 snapshot，仍不以本機錄影冒充正式播放。頁面仍維持 Draft、排除 sitemap，沒有新增正式 noindex。


## 2026-12-09 原生手機複查

Designer MCP 已連線，先確認頁面為 `/meetup`，再取得桌機原生 snapshot。實際照片牆的 grid 跨欄未按預期呈現，部分圖片過小；改用本頁 flex-wrap，兩張主圖半寬、三張次圖三分之一寬，手機團隊主圖全寬置前，其餘半寬。保留原節點、圖片與 IX3 目標。桌機修正前後及手機修正後皆有原生截圖。活動標題改為「新知、交流，\n還有一點好運。」並加本頁 `meetup_activity-title`，避免拆出單獨「還」字。

使用者切到約 390px 後，原生 section 截圖為 786px 寬（2x，約 393 CSS px），Hero 內容框為 722px。Hero、story、experience、moments、next 五區目視：背景照片、置中標題、24px 主要內容留白、三張拼貼、下一張卡片露出、團隊主圖＋四小圖及底部管道呈現正常。截圖不代表已操作 native swipe。

使用者按 Preview 並捲動後，MCP 讀回 `preview`，再取得 Hero、story、experience、moments 四區快照，內容可見。快照工具沒有播放、重播、捲動或錄影功能；無法由它驗證逐張觸發、時序或播放平順程度，已請使用者回報這些現場觀察。10 個 IX3 重新讀回：頁面 scope 正確、目標無遺失、reduced-motion 全部保留。這些是定義檢查及靜態視覺證據，不能當作動態過程驗收。

快照保存在本次 workspace 的 `/tmp/meetup-native-2026-12-09/`：`hero.png`、`gallery-before.png`、`gallery-after.png`、`phone-{cover,story,experience,moments,next}.png`、`preview-{cover,story,experience,moments}.png`。此暫存目錄不是永久素材庫；不提交大型二進位。

`get_styles` 對本次 `calc(...var(...))` 寬度僅回傳內部 Variable reference，會丟掉 calc 表達式；本機對照因此保留已成功送出的六個 gallery width 表達式，並以原生快照對照，未把有損讀回宣稱為完整原始 CSS。沒有改寫共用 utility 或 Variables；未 Publish。

修正後本機對照再次檢查 360／390／767／991／1440px 及 390／1440px reduced-motion：無頁面水平溢出，圖片解碼、方向鍵、第五卡、390px 觸控與各圖終態通過；文件與 JS 語法檢查通過。這些仍是本機對照結果。四斷點 style 比對也確認本輪僅修改四個 meetup 照片牆 class，另新增活動標題 class。
