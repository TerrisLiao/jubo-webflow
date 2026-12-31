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

## 2026-12-31：`ai-in-care-work`

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| CMS | 已發布 | item `6b335f57652c63a3eb6e8b81`；研究版於 2026-12-30 06:37:27 UTC 寫入 `content`、`schema-plain-text`、`short-summary`，讀回內容與稿件逐字相同；發布後於 06:40:22 UTC 改回 Draft；06:43:37 UTC 只換 `cover-image`，內容與結構化資料讀回未變；07:01:42 UTC 寫入新稿的 `content`、`schema-plain-text`，讀回與稿件逐字相同，仍是 Draft；2026-12-31 00:03:56 UTC 改為可發布，00:04:21 UTC 改回 Draft；00:12:48 UTC 寫入刪一句、改一句後的 `content`、`schema-plain-text`，讀回逐字相同；02:06:31 UTC 將 `publish-date` 改為 2026-12-31 並改為可發布，讀回內容、結構化資料與封面都與核准版相同；02:15:01 UTC 寫入更正 Kaiser 罷工一句後的 `content`、`schema-plain-text`，讀回逐字相同 |
| Designer | 未修改 | 樣式只在文章內的 Embed |
| staging | 已發布，200 | 2026-12-31 00:04:05 UTC 全站發布到 staging；02:06 與 02:16 UTC 單篇發布 production 時，staging 的這篇也更新成同一版 |
| production | 已發布，200 | 2026-12-31 02:06:43 UTC 首次發布，02:16 UTC 更正後再次發布，兩次都用 `publish_collection_items` 只發布這一個 item。首頁與新聞列表頁標示的全站發布時間仍是 2026-12-29 08:44:49 UTC，沒有帶出其他人尚未上線的修改 |

production 實際頁面檢查（360、390、768、1024、1280 px）：頁面無左右溢出，四張圖、五個表格、三則引言、三題 FAQ、12 筆參考資料都在，新聞列表卡片顯示新封面，圖內文字無裁切，頁內錨點全部有效且點擊後不被選單遮住，FAQ 可開合，NewsArticle 與 FAQPage（3 題）可解析，`articleBody` 等於稿件全文。檢查環境擋了 jQuery 的來源，會出現 `u is not a function`；前一版曾補上雜湊相同的 jQuery 3.5.1 測試（390、1280 px），沒有任何錯誤，本次未重測。GTM 與手機選單沒有驗到，也未用實機檢查。單篇發布後，`sitemap.xml` 還沒有列入這篇（同日查證），下次全站發布後再查一次。

**Draft 不保證文章不會上線。** 2026-12-30 08:43 UTC 有人發布 staging（操作者不明），當時文章是 Draft，頁面仍在，內容停在 06:38 UTC 發布的版本。因此用 API 把已發布過的文章改回 Draft，只會讓之後的修改不發布，不會把頁面撤下；先前「下一次發布 staging 時頁面會消失」的紀錄不正確。全站發布 production 會不會帶上已改回 Draft 的文章，沒有驗證；要下架請用 unpublish，不要只改回 Draft。

先前的紀錄：2026-12-30 06:38 UTC 發布研究版到 staging。2026-12-30 02:17 UTC 發布第一輪修改版到 staging，04:27 UTC 發布第二輪修改版與大字封面。05:28 UTC 的規範修正版只存 CMS，沒有單獨發布。2026-12-29 08:09 UTC 曾發布舊版到 staging，08:41 UTC 被改回 Draft，08:44 UTC 全站發布，操作者不明；09:38 UTC 發布修改前的完稿到 staging。

回退：要下架，用 `unpublish_collection_items` 處理這一個 item。要換回舊版，依文章說明的版本表將備份寫回同一 item 的 `content`，標題、摘要、封面與 `schema-plain-text` 一起改回，再單篇發布。
