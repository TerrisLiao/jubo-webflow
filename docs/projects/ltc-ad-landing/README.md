# 通用組 Google Ads 落地頁（預約系統展示）

狀態：**v6 已在新的 Webflow Draft 頁建置完成，未發布，待 Terris 在 Designer 確認**。舊的 v4 Draft 頁已改名「【待刪除】」。Data API 不能刪除頁面，需要手動刪除。

- Webflow 頁面（v6）：「Google Ad 廣告 Landing Page」，slug `weconnectcare`，Page ID `6b1a402d93e96b9d3e8d9012`，Draft。
- 舊頁（v4，待刪除）：「【待刪除】Google Ad 廣告 Landing Page（v4 舊版）」，slug `weconnectcare-v4-old`，Page ID `6b175d6e6a9881cbf650f486`，Draft。
- v6 預覽：[preview/v6-preview.html](preview/v6-preview.html)。這是 Webflow 頁的依據，套正式站 shared CSS；頁尾有「審稿附註」，不上正式頁。
- 舊預覽：[v5](preview/v5-preview.html)（未建置，方向已由 v6 取代）、[v4](preview/mobile-preview.html)（舊 Draft 頁的依據）。
- 數字出處：[reference/v5-數據來源.md](reference/v5-數據來源.md)；v6 新增的出處列在 v6 預覽的「審稿附註」與[現況](current-state.md)。
- [現況](current-state.md)｜[待辦](tasks.md)｜[決策](decisions.md)｜[歷程](changelog.md)｜[部署](deployment.md)
- 工作分支：`claude/exciting-bohr-1id5px`。

## v6 七項定義

| 項目 | 內容 |
|---|---|
| 受眾 | Google Ads 通用關鍵字進站的長照機構負責人、主任、行政，以手機為主 |
| 單一轉換目標 | 送出「預約展示」表單 |
| 價值主張 | 把時間還給照顧：智齡科技為住宿、日照、居服打造照護管理平台，紀錄、交班、核銷到評鑑一次串起，並有顧問陪跑 |
| 主要疑慮 | 你們是誰、做什麼？適不適合我的機構類型？真的能省時間嗎？導入後有沒有人幫忙？別人在用嗎？資料安不安全？ |
| 信任證據 | 2,800+ 機構、33 萬+ 使用者、30 億+ 筆資料；居服 65%／日照 46%／住宿 44%；松柏日照核銷 2–3 天 → 1 天；交班 +50%、改善報告 −90%（產品功能說明）；台大智齡聯盟起源、110+ 位夥伴、PointClickCare／MDX；秉心居家三則引言；教育平台數字；ISO 27001／27701／29191 |
| Section Flow | 首屏 → 01 產品 → 02 機構類型 → 03 認識智齡 → 04 顧問團隊 → 05 服務 → 06 預約 → 精簡頁尾（加手機 sticky） |
| Primary／Secondary CTA | Primary 是「預約展示」，出現在首屏、三個機構 pane、手機 sticky、表單。Secondary 是首屏的頁內錨點「看看智齡怎麼用在你的機構」。不放外連 |

文案規則（Terris，2026-12-10）：標題不用逗號，一律兩行。首屏左上放白色 Jubo 智齡科技 logo，頁尾也放一次。

## v6 Section Flow 與元件對照

Section Flow 由 Terris 在 2026-12-10 直接指定，並要求直接建置。依[設計權威分層](../../standards/設計權威分層與頁面選擇矩陣.md) §1，這份指示就是 Section Flow 的確認依據。版型參考 Mobbin。

| # | 區塊（H1／H2） | 回答的問題 | Mobbin 參考 | Webflow 做法 |
|---|---|---|---|---|
| 首屏 | 「把時間／還給照顧」：白色 logo、說明、CTA、四項服務軌道、玻璃數字膠囊 | 我們是誰、做什麼、誰需要我們 | Ease 的首屏與產品膠囊 | `section_ltc6-hero`；CTA Button 實例；環圈用 conic-gradient（寫在頁面 head code） |
| 01 | 產品「一個平台／串起每天的照護」：系統、Jubo AI、行動 App、智齡安心寶、IoT 五格 bento，加上導入後數字與 IoT 設備跑馬燈 | 有哪些產品 | Slash、Superhuman 的 bento | `ltc6-bento_*`；產品截圖綁 asset |
| 02 | 機構類型「選擇你的機構類型／看看日常怎麼變輕鬆」：住宿、日照、居服 | 適不適合我 | Headspace、Beside 的客群分流 | 原生 div 加 `data-ltc-tab`／`data-ltc-pane` 屬性，由頁面 footer script 切換 `is-ltc-on`，不用 Webflow Tabs 元件；三個 pane 各有市佔環、三項好處、常用模組、CTA；CTA 外層 `data-ltc-org` 會把機構類型帶入表單 |
| 03 | 認識智齡「從台大研究室出發／走進全台長照現場」：起源、團隊、數字、國際夥伴、四項強項、創辦人引言 | 團隊是誰、強項是什麼 | Customer.io、Mistral 的 about 加數字 | 深色區，標題用 `is-dark` combo；團隊照片綁 asset；強項四格；logo |
| 04 | 顧問團隊「導入那天開始／顧問一路陪著你」：顧問介紹、導入三階段、秉心三則引言 | 導入後有沒有人幫忙 | Intercom、Cake 的支援區 | 引言卡三欄 |
| 05 | 服務「不只一套系統／還有一整套服務」：六項服務、卓越教育平台數字 | 除了系統還有什麼 | Slash 的功能格 | 六格加教育平台卡 |
| 06 | 預約「預約一場展示／看看能省下多少時間」：三步驟、表單、ISO 認證 | 下一步怎麼做 | Contractbook、Customer.io 的 demo 表單 | 沿用 v4 原有 Form（表單名稱不變），新增機構類型下拉 |
| — | 精簡頁尾、手機 sticky | — | — | 頁尾放 logo 與隱私權政策；sticky 在首屏、表單可見時隱藏（頁面 footer script） |

新 class 前綴：`section_ltc6-*`、`ltc6-*`、`ltc6_*`。

動畫分兩處：
- 頁面 head code 依 reduced-motion 決定是否加 `is-motion`。
- 頁面 footer script（約 4.2 KB）負責 `[data-reveal]` 進場、數字跳動、市佔環、跑馬燈複製、機構類型分頁、表單帶入與手機 sticky。

v6 不用舊頁的三個 IX3，它們只套用在舊頁。

落地頁不放 Navbar、Footer、Announce Bar，保留 Global Style、Cookies、page-wrapper、main-wrapper、Page Gradient BG。

## 舊版

- v5（2026-12-10，只在 Git）：見面會風格首屏，加上省時數據、模組循環、三層平台、IoT、市佔環圖。v6 保留它的視覺語彙與數字，Section Flow 改依 Terris 的新指示。
- v4（2026-12-09，舊 Draft 頁）：首屏理念與服務 → 機構 Tabs → 客戶故事 → 初衷 → 智齡是誰 → 表單。細節見[歷程](changelog.md)。
