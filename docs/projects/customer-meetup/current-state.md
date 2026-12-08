# 現況

2026-12-08，依使用者對前輪 Section Flow 的具體修正，已完成原生 Designer 草稿更新。

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；slug `/meetup`。
- 即時讀回：Draft `true`、includeInSitemap `false`。未 Publish，包含 staging。
- 228 個元素；一個 H1，接續 H2/H3；10 個內容圖片元素，皆綁 Webflow Assets 且有 alt；Hero 另外使用背景圖。
- `page-wrapper > main-wrapper > section_* > padding-global padding-section-* > container-*`；每區有 section class。
- 保留 Global Style、Cookies、既有 CTA Button 實例；補回正式 Page Gradient BG 實例。沒有 Navbar、Footer 或新增排版 Embed。
- 所有既有 style 的 main／medium／small／tiny 讀回與改版前一致；新增 57 個本頁 style，皆在本頁使用，沒有新增／修改 Variables。未修改共用 Component Definition、Slater 或 GA4 hooks。

## 實際 Section Flow

| Section | 內容 |
|---|---|
| `section_meetup-welcome` | 原站 Logo、回官網次要出口 |
| `section_meetup-cover` | 公司頁式照片背景＋80% 白色覆蓋，置中 H1、短介紹、三項資訊：一年兩季／北中南／實體活動。沒有 CTA |
| `section_meetup-story` | 置中說明活動目的：產品回應照護現場需求與回饋 |
| `section_meetup-experience` | 五組現場照與短文：產品新知、專業交流、IoT 設備諮詢、午茶與同業交流、幸運抽獎 |
| `section_meetup-moments` | 五張真實現場照片；靜態「一期一會・北中南相聚」落款 |
| `section_meetup-next` | 下一場消息管道；保留原 LINE CTA Button 實例與網址 `https://lin.ee/Clf7lXr` |

白／既有淺灰底，純色與間距沿用既有 Variables。Hero 參考 `/company` 的照片＋白色覆蓋，不沿用舊深色照片與紫青光暈。文案不列特定城市、時間表、講者、積分或保證獎品；抽獎方式與實際內容依各場公告。

## 圖片與動態

- 使用者 Drive 原圖選出 9 張，縮為 960–1600px WebP，約 40–133KB／張；另保留一張原站聽眾照片的 1600px 優化版。詳見 [照片索引](photo-manifest.md)。沒有使用 400px 小縮圖。
- 移除全部 13 個第三版頁面 IX3：Hero Intro／Glow／Parallax、Marquee Loop、Intro Reveal、Program Header／Rows／Rule、Gallery Header／Items／Image Zoom／Caption、Follow Reveal。
- 本頁內容目前靜態呈現；沒有新增進場隱藏、跑馬燈或視差。共用 Page Gradient BG 保持原定義。
- 舊頁 section 元素已移除；舊 class 因未做全站依賴刪除審核而保留，不宣稱清理全站。只刪本輪建立且已確認未使用的 4 個 class。

## 驗證與限制

MCP 讀回元素、四斷點樣式、圖片綁定、元件實例／props、metadata、sitemap 與 13 個互動刪除結果。本機 Chromium 以最終讀回重建，檢查 360／390／767／991／1440px：無水平溢出、一個 H1、10 張圖片全部解碼、連結觸控高度至少 44px。

最終原生 element snapshot 回傳 `status:false`，所以交付畫面是本機重建；沒有把它當 Designer Preview。Global Style、Cookies、Page Gradient BG 的執行行為和 CTA 共用動畫未在實際 Preview 播放。未新增 head noindex；排除 sitemap 不代表私人存取。
