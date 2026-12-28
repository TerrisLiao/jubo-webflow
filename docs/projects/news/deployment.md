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

> 依 Terris 指示不再使用 Jubo in Education 名稱，也不提 2021 年 20 所學校的舊數字。標題為「長照工作的時間花到哪裡去了？智齡科技到輔英科大談 AI 與照護」，內文依兩份課程簡報重寫為新聞報導：文書耗時的問題、住宿課、日照課、合作單位、智齡走進校園的原因，結尾連到 `/internship`。中心原本就有設備和智齡系統，不可寫成學生第一次接觸系統。

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| CMS | Draft，item `6b31bf14ab288733bb88cd74`，slug `fooyin-university-smart-care-course-2026` | 發布 staging 後以 API 讀回：6 張 figure、4 題 FAQ、`isDraft: true` |
| Assets | 封面 `jubo-fooyin-university-course-2026-cover-time-1200.webp`；內文第 1 張 `jubo-fooyin-university-course-2026-measure-1200.webp`（桌上登入說明與螢幕網址已模糊），其餘 5 張沿用 `jubo-in-education-fooyin-2026-*-1200.webp` | 不再使用、尚未刪除：第一版 1477×831 共 7 張、`cover-title-1200`、`course-2026-cover-1200`、`group-1200`、`jubo-in-education-fooyin-2026-cover-1200` |
| Git | [CMS 原稿](articles/2026-12-28_輔英科大實作課_CMS.html) | 圖片網址為 Assets 原始網址，CMS 匯入後會改寫成 CMS 網址 |
| staging | 2026-12-28 02:34 UTC 重發 `jubo-health.webflow.io`（整站），為新聞式開頭、換過內文第 1 張圖並更正 VitalLink 圖說的版本 | 1440／390 寬度檢查：圖片與封面載入、FAQ 可展開、無水平捲動；舊 slug 回 404 |
| production | 未發布 | 兩個正式網域 lastPublished 仍為 2026-12-24；文章網址回 404 |

FAQ 使用原生 `details`，沿用 12 月 i照護 文章的樣式，不含 JavaScript。站台發布會略過草稿，因此先設 `isDraft: false`，以 `publish_site`（`customDomains: []`、`publishToWebflowSubdomain: true`）發布後立刻改回 `true`。之後重發 staging 時，草稿會不會繼續保留未驗證。回退方式：正式站未上線，封存或刪除該 item 後重發 staging 即可。
