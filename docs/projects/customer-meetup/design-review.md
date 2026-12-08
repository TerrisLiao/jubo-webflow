# 客戶見面會改版提案

狀態：**本機排版提案待確認，尚未寫入 Webflow**。日期：2026-12-08。

接續分支 `claude/elegant-hypatia-15nrwe`，改版前 head `cc613dd9d81b9c15e0f4b19b70b4e4bd221dd7b8`。遠端分支與 SHA 已實際讀回。原工作區乾淨，保留原分支，不重設至 master。

## 這次要解決的問題

使用者否決現版視覺，要求符合 Jubo 官網規範、重新查 Mobbin 與大型活動頁，手機優先。

2026-12-08 實際讀回 `/meetup` 元素、83 個相關 style 定義及 main／medium／small／tiny properties；另讀 Variables、Designer breakpoints、正式 `/resources/education` 與 `/company` 結構，並檢視官網首頁的靜態瀏覽器畫面。沒有只靠歷史文件判斷。

| 現況證據 | 對照規範 | 處理提案 |
|---|---|---|
| `section_meetup-hero`、`section_meetup-follow` 背景綁 `neutral/black`；program 綁 `primary/Ocean`；另有黑底 marquee | [設計變數與色彩 §6-1](../../inventories/設計變數與色彩.md)：Footer 以外禁止深色滿版 | 白底／既有淺灰底；取消單頁自製紫青光暈 |
| Hero H1 為 9／7／5.25／4rem，字重 600 | [核心結構與版面](../../standards/核心結構與版面.md)、正式 tag/utility 階梯 | 回到官網 H1，手機以既有 H1 utility 的 2.5rem 階梯為準；不用整段粗體大字 |
| Hero 的 `padding-global` 缺 `padding-section-*`；marquee 沒有標準 CF 包層 | [AI工作守則](../../standards/AI工作守則.md) 鐵律 3 | 每段恢復 `section_* > padding-global padding-section-* > container-*` |
| 元素樹沒有 `Page Gradient BG` instance | 同文件 §4：獨立頁保留該正式元件 | Designer 落地時補正式 instance，不自繪光暈。原元件內建 Embed 與動畫，須區分「沿用元件」與「新增排版 Embed」 |
| SEO description 仍寫「一個下午」「長照積分課程」 | 使用者已決定不寫固定時段、積分等細節 | 提案 metadata 已改通用描述；Designer 尚待同步 |
| 已建立 13 個 IX3，尚未實際播放 | [動畫規範](../../standards/GSAP動畫與互動規範.md) | 先驗收靜態內容；落地時檢視並收斂舊互動，不把建立成功當播放驗證 |

照片解析度修正：這次 Assets 讀回與實際圖片解碼確認，精選一～四為 2048px，團隊照為 1200px；兩張 DSC 照為 400px。不是所有見面會素材都只有 400px。低解析度照片只用在較小的圖格。

## 七項頁面策略

1. **受眾**：剛簽約的機構主管、行政或照護窗口，從 Welcome Pack 卡片以手機掃碼進入。
2. **單一轉換目標**：了解活動後，加入既有 LINE 官方帳號接收活動消息。
3. **核心主張**：智齡客戶專屬的實體交流，能了解產品、提問、體驗及認識其他機構夥伴。
4. **疑慮**：誰可以參加、會有什麼內容、在哪裡、下一場如何得知。
5. **證據**：既有 Assets 的七張真實活動照片，不用 Welcome Pack 圖片、不虛構場次或講者。
6. **Section Flow**：品牌識別 → 活動名稱與價值／現場照／常設資訊 → 關於 → 四類活動內容 → 現場片刻 → 下一場消息。
7. **CTA**：首段文字錨點「了解下一場消息」前往本頁末段；末段沿用 `CTA Button` instance「加入 LINE 官方帳號」及既有網址。官網連結為次要出口。

仍維持 `/meetup`、Draft、排除 sitemap、不放全站導覽、不新增報名表、不新增 CMS。排除 sitemap 不等於私人存取或 noindex；production 的 noindex 仍需另行確認。

## Section Flow 與元件對照

| 區段 | 內容及順序 | 沿用 | 頁面專屬部分 |
|---|---|---|---|
| 品牌識別 | 原站 Jubo 標誌、回官網 | 原站 logo 資產 | `meetup_masthead`、`meetup_logo`、文字連結觸控範圍 |
| 開頭 | 受眾、H1、介紹、消息錨點、現場照、三項常設資訊 | H1 tag、CF 包層、`img-mask`、原照片 | `meetup_cover-heading`、`meetup_cover-copy`、`meetup_facts` 等 |
| 關於 | 好的產品，從現場的聲音開始 | H2 tag、`container-large`、原介紹內容 | `meetup_story-grid`、`meetup_story-copy` |
| 活動內容 | 產品新知、專業交流、實機體驗、夥伴交流 | H2/H3 tags、原四類文案、原設備照 | `meetup_experience-grid`、`meetup_topic` 編號文字列 |
| 現場片刻 | 團隊與交流照片；原跑馬燈文字整合為靜態落款 | `img-mask`、七張原圖全部保留在頁面 | `meetup_photo-grid`；不另做跑馬燈／輪播 |
| 下一場 | 官方公告說明、LINE、FB、系統三管道 | `CTA Button` **instance**、`container-small`、原 LINE URL | `meetup_next-grid`、`meetup_channels`、簡短落款 |
| 全頁 | 核心結構及共用基礎 | `page-wrapper`、`main-wrapper`、`Global Style`、`Cookies`；落地補 `Page Gradient BG` | 不改 Component Definition、utility 或 Variables |

新 class 先比對既有清單及即時 style registry；提案使用 `meetup_*`，不新增另一套全域工具類。正式落地時優先沿用可用的既有 `meetup-*_*` class 或建立單頁 combo，保留 Slater／GA4 hooks，檢查舊 IX3 目標後再決定取代範圍。**本機 CSS 是排版規格，不能整段貼進 Webflow 的 Embed 或頁面 custom code。**

## Mobbin 實際看過的參考

本次僅以 `search_sections` 研究資訊層級，不使用參考站的色彩、字級、間距、圖像、Logo 或動效。頁面以 Jubo 正式規範為優先。

| 看過的 section | 借用的決定 | 不採用的部分 |
|---|---|---|
| [Stripe Sessions](https://mobbin.com/sites/sections/a258f377-b240-4343-a509-2f8244634404) | 大幅真實會場照片、活動資訊集中在開頭 | 深色照片上疊標題、紫色會場配色；文字與圖片分開是依本案手機閱讀需求的設計判斷 |
| [Eventbrite 議程](https://mobbin.com/sites/sections/940fe929-6490-41f6-9f8b-4e3573b86fbf) | 以對齊文字列呈現內容，不為每項包彩色卡 | 時間表、講者、展開控制、粗窄字體與黃底 |
| [Figma 活動資訊](https://mobbin.com/sites/sections/880f8522-85a2-4c7d-bf0f-f3b03bcf5594) | 把時間、地點、內容分組，可直讀 | 藍底、地圖、固定時段；本頁維持常設資訊 |

另外看過 Eventbrite hero、Wise hero、Calm 活動列表、monday.com 活動入口、Webflow 文章入口、Slack 活動說明。前兩者偏向照片疊字，後幾者是活動目錄或與本案不合的內容，未採用其整體結構。沒有把搜尋結果名稱當成已看過的頁面。

天下雜誌 `https://www.cw.com.tw/feature/topic/45thforum` 本次實際請求回傳 **403**；沒有取得可用畫面，不將其列為已驗證的視覺來源，也沒有繞過阻擋。

## 本機提案與檢查

提案：[preview/index.html](preview/index.html)；原站公開 CSS 加上獨立排版規格 [proposal.css](preview/proposal.css)。這是靜態審稿用 HTML，**不代表 Designer 成品**。原站 Logo 為公開頁原 SVG；照片皆為同一 Webflow 站已核准 Assets。

- Chromium 實際渲染 360／390／767／991／1440px，五個寬度皆無水平溢出。
- 一個 H1，H2/H3 連續；七張圖片皆成功解碼且有 alt。
- 五個寬度的連結觸控範圍均至少 44px；消息錨點指向存在的 `#next`，LINE 網址沿用原站。
- proposal 沒有新增 JS 動畫、函式庫、字體、表單或 CMS；動畫未作播放驗證。
- 本機重建的舊版來自 MCP 元素樹及四斷點 style properties；不含 IX3 播放、Cookie UI 與全站 Slater 行為，不冒充原生 Designer 截圖。
- 原生 Designer 四斷點、CTA props、Cookie 與 Page Gradient BG、13 個舊 IX3、sitemap 及頁面 metadata，均需在核准後落地並讀回。

## 確認點

請確認這份**淺底、照片與文字分開、四類內容文字列**的版面方向。依 [設計權威分層與頁面選擇矩陣 §1](../../standards/設計權威分層與頁面選擇矩陣.md)：「七項齊備、Section Flow 與元件對照表交給 Terris 確認之後」，才進 Designer。此輪完成提案及檢查，停在這個明確規定的確認點；沒有執行 Webflow 寫入、staging 或 production Publish。
