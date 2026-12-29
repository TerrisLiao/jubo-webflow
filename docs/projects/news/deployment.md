# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 分類整理、客戶故事入口與 CMS 程式紀錄已在 master；News 盤點、內容清理與 9/17 稿件已集中保存。9/22 封面 Image／效能改動來自未合併 PR #16，來源 staging 驗證不等於 production 完成。 |
| staging | 本輪未發布、未查證最新版本 | 以來源各日期驗證紀錄為參考 |
| production | 本輪未發布、未查證最新版本 | 不由 Git／staging 推定 |

下次部署另記時間、提交、Page／Embed ID、內容比對及回退方式。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。

## 2026-12-28｜輔英科大實作課文章（CMS 草稿）

> 依 Terris 指示不使用 Jubo in Education 名稱，也不提 2021 年 20 所學校的舊數字。2026-12-28 改用 Terris 提供的定稿全文，標題「智慧照護走進校園，智齡科技攜手輔英科大培育長照人才」，分節敘述課程並附 5 題 FAQ；封面字樣同步改成新標題。照片由 Terris 提供，2026-12-28 依 Terris 指示換掉首圖、移除兩張照片並改圖說，內文現為 7 張；沒有可確認屬於日照課的照片。中心原本就有設備和智齡系統，不可寫成學生第一次接觸系統。

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| CMS | Draft，item `6b31bf14ab288733bb88cd74`，slug `fooyin-jubo-2026` | 發布 staging 後以 API 讀回：7 張 figure、5 題 FAQ、`isDraft: true` |
| Assets | 封面 `jubo-fooyin-university-course-2026-cover-campus.webp`；內文 `jubo-fooyin-university-course-2026-{measure,venues,nurse,device,teamwork,career,qrtalk}-v3.webp`（曝光微調、白平衡、部分拉正；Terris 2026-12-28 核准），1200×675，帳密、QR code 與瀏覽器網址列已模糊 | 不再使用、尚未刪除：修圖前的 7 張（`measure-1200` 與 `venues` 等無後綴版本）、第一版 1477×831 共 7 張、`cover-title-1200`、`cover-time-1200`、`course-2026-cover-1200`、`group-1200`、`group`、`takeaways`、`qrclass`、舊內文第 1 張、`jubo-in-education-fooyin-2026-*`。未採用：日照課全景與輪椅兩張照片（Terris 表示放錯） |
| Git | [CMS 原稿](articles/2026-12-28_輔英科大實作課_CMS.html) | 圖片網址為 Assets 原始網址，CMS 匯入後會改寫成 CMS 網址 |
| staging | 2026-12-28 03:19 UTC 重發 `jubo-health.webflow.io`（整站），含首圖、刪圖，以及 Terris 提供的 7 則圖說、新開場與日照小標 | 被移除的照片與舊圖說不在頁面上；1440／390 寬度：7 張內文圖與封面載入、FAQ 可展開、無水平捲動。原稿 47 個文字區塊都在頁面上。之後依 Terris 指示改第 6 張圖說為職涯分享，7 則圖說一律不加句號 |
| production | 未發布 | 兩個正式網域 lastPublished 仍為 2026-12-24；文章網址回 404 |

FAQ 使用原生 `details`，沿用 12 月 i照護 文章的樣式，不含 JavaScript。站台發布會略過草稿，因此先設 `isDraft: false`，以 `publish_site`（`customDomains: []`、`publishToWebflowSubdomain: true`）發布後立刻改回 `true`。之後重發 staging 時，草稿會不會繼續保留未驗證。回退方式：正式站未上線，封存或刪除該 item 後重發 staging 即可。

- 2026-12-28 Terris 指定：slug `fooyin-jubo-2026`、摘要、封面 alt、分類「最新消息」，已寫入 CMS。指定的 OG／SEO 標題與描述尚未套用：新聞模板的標籤綁 `name` 與 `short-summary`，collection 沒有每篇獨立的 SEO 欄位。
- 2026-12-28 Terris 取消 FAQ「智慧長照實務課程包含哪些學習內容？」（內文與 schema 文字皆移除，剩 4 題），其餘確認沒問題。
- 2026-12-29 發現文章已在正式站（單篇 CMS 發布，網域整站發布時間仍為 12-24）。線上版把 3 處段落改成引言（blockquote）；比對時只看 p／h／figcaption，誤判為刪段，已依線上版還原。比對內文要含 blockquote。
- 2026-12-29 Terris 核准後以 `publish_collection_items` 單篇更新正式站：加入日照照片 3 張（`-daycare-{intro,roleplay,activity}.webp`）與感謝程紋貞主任段落。未整站發布。
- 2026-12-29 感謝段併入上方引言框、結尾實習句與連結改為引言框；staging 確認後，Terris 核准單篇發布正式站（未整站發布）。
