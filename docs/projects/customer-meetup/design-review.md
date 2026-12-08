# 客戶見面會改版與驗證

狀態：**依使用者具體修正，已套用 Webflow 原生草稿；未 Publish**。日期：2026-12-08。[現況](current-state.md)｜[照片索引](photo-manifest.md)｜[本機審稿](preview/index.html)。

## 問題與結果

前版有黑／Ocean 色滿版 section、自製光暈、過大的 H1、跑馬燈，與 Jubo 一般頁面的淺底、字級及 CF 核心包層規範抵觸。前輪先完成七項策略與 Section Flow 提案；使用者接著指定開頭無 CTA、公司頁式照片背景與置中、北中南、實體活動，並要求補回 IoT、抽獎等實際內容。本輪依此落地，沒有再停在同一個設計確認點。

| 問題 | 已完成處理 |
|---|---|
| 深色滿版與自製紫青光暈 | 改白／既有淺灰底；Hero 用公司頁的照片＋白色 80% 覆蓋；補正式 Page Gradient BG 實例 |
| 過大 H1 與不完整包層 | 桌機沿用官網 tag 階梯，手機 H1 2.5rem；每區回到 CF section／padding／container 結構 |
| 開頭偏向導流 | 移除開頭 CTA，置中呈現活動介紹與三項基本資訊 |
| 固定城市與內容過度簡化 | 僅寫北中南、實體活動；補齊五組照片與簡介 |
| 400px 縮圖與不合適圖像 | 使用者提供原圖選片，resize 後重新上傳，不使用 Welcome Pack 插圖 |
| 13 個舊動效與靜態初始狀態風險 | 移除所有舊頁面 IX3／舊 section；本頁內容靜態可讀 |
| metadata 殘留時段／積分承諾 | 改為產品新知、專業交流、IoT、午茶、抽獎與實際公告說明 |

## 七項頁面策略

1. **受眾**：新客戶的機構主管、行政及照護窗口，從 Welcome Pack 手機掃碼。
2. **主要目標**：了解客戶見面會；底部 LINE 是接收下次消息的次要延伸。
3. **價值主張**：與 Jubo、設備夥伴和同業面對面，了解產品與照護現場的新可能。
4. **疑慮**：這是什麼、有哪些內容、在哪裡、如何知道下一場。
5. **證據**：真實歷屆現場照，包含 IoT 廠商、分享、茶點與抽獎；不虛構講者與獎品承諾。
6. **Section Flow**：品牌識別 → 置中照片 Hero 與基本資訊 → 關於 → 五項常見活動 → 現場片刻 → 下次消息。
7. **CTA**：Hero 無 CTA；底部保留原 LINE CTA Button instance；回官網是次要出口。

## 元件對照與原生實作

| 區段 | 原生實作 | 沿用／隔離 |
|---|---|---|
| 品牌識別 | `section_meetup-welcome`、原站 SVG Logo、回官網 | 官網 Logo，不自造新標誌 |
| Hero | `section_meetup-cover`、背景照片／白色覆蓋、置中 H1／介紹／facts | `/company` 的 `full-img_wrap.is-company` 與 white80% 做法為參考；不改該共用 class |
| 關於 | `section_meetup-story`、置中標題與段落 | 官網 H2、既有 container／padding utilities |
| 常見內容 | `section_meetup-experience`、五組圖文 | 原生 Image／Heading／Paragraph；手機單欄置中、桌機雙欄 |
| 照片牆 | `section_meetup-moments`、五張現場照與靜態落款 | 原生圖片格線，沒有輪播／跑馬燈 |
| 下一場 | `section_meetup-next`、三個公告管道與原 LINE CTA | 原 CTA instance／props 與網址保留，不改 Definition |
| 全頁 | `page-wrapper > main-wrapper > section_* > padding-global padding-section-* > container-*` | Global Style、Cookies、Page Gradient BG 正式實例；沒有新增排版 Embed |

Designer 工具將 HTML/CSS 結構轉為原生元素與 class；沒有將本機 HTML/CSS 貼入 Embed 或 page custom code。匯入後逐一修正圖片 asset 綁定、alt、heading、gap／border 變數及四斷點。57 個新增本頁 style 都在使用；刪除本輪產生但未使用的 4 個 style。既有 styles 的 main／medium／small／tiny 讀回與改版前完全一致，沒有改 Variables／共用元件定義／Slater。

## 參考與取捨

| 實際看過的來源 | 採用 |
|---|---|
| Jubo `/company` 原生元素與樣式 | 使用者指定的置中 Hero、背景照片＋白色覆蓋，沿用品牌閱讀方式 |
| [Mobbin：Stripe Sessions](https://mobbin.com/sites/sections/a258f377-b240-4343-a509-2f8244634404) | 真實會場照片與開頭活動資訊層級 |
| [Mobbin：Eventbrite 議程](https://mobbin.com/sites/sections/940fe929-6490-41f6-9f8b-4e3573b86fbf) | 清楚分組的內容順序，不複製時間表／講者 |
| [Mobbin：Figma 活動資訊](https://mobbin.com/sites/sections/880f8522-85a2-4c7d-bf0f-f3b03bcf5594) | 分組呈現時間、地區與參與方式，不複製配色或地圖 |

Mobbin 用於資訊層級研究，色彩、字級、間距、Logo 與圖像以 Jubo 既有規範為準。天下雜誌指定頁 `https://www.cw.com.tw/feature/topic/45thforum` 請求回傳 403，未取得可用畫面，沒有列為已驗證的視覺來源或繞過阻擋。

## 驗證與交付限制

- MCP 最終讀回 228 個元素、六區 CF class、一個 H1、10 個內容圖片（asset 與 alt 完整）、四個共用元件實例與 CTA props。
- 既有 style 無變更；57 個新增 style 全部有使用；四斷點沒有未解析 `@raw` 值。
- 9 張 Drive 原圖輸出 960–1600px WebP，40,430–133,218 bytes，成功上傳；另有一張既有活動照優化版。圖片來源與 asset IDs 見 photo-manifest。
- Chromium 以最終原生讀回重建，實測 360／390／767／991／1440px，無水平溢出、圖片全部解碼、一個 H1、連結觸控高度至少 44px。已目視 390／1440px 的照片裁切與順序。
- `preview/index.html`／`proposal.css` 是可審稿的讀回重建；使用原站公開 CSS／字體／CDN。共用 Global Style、Cookies、Page Gradient BG 行為不模擬，CTA 為靜態表示。
- 原生 element snapshot 最終回傳 `status:false`，無法以本次原生截圖驗證；未實際播放 Designer Preview 的 Cookie／CTA／共用背景行為。不把本機畫面當 staging 或原生 Preview。
- metadata／Draft／sitemap 讀回成功；未執行 staging 或 production Publish，沒有聲稱新增 noindex。
