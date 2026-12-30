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

## 2026-12-30：`ai-in-care-work`

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| CMS | Draft | item `6b335f57652c63a3eb6e8b81`；研究版於 2026-12-30 06:37:27 UTC 寫入 `content`、`schema-plain-text`、`short-summary`，讀回內容與稿件逐字相同；發布後於 06:40:22 UTC 改回 Draft；06:43:37 UTC 只換 `cover-image`，內容與結構化資料讀回未變；07:01:42 UTC 寫入新稿的 `content`、`schema-plain-text`，讀回與稿件逐字相同，仍是 Draft |
| Designer | 未修改 | 樣式只在文章內的 Embed |
| staging | 已發布，200 | 2026-12-30 06:38:31 UTC，`publishToWebflowSubdomain: true`、`customDomains: []`。內容是研究版與前一版封面，不含 06:43 之後的修改。CMS 已改回 Draft，下一次發布 staging 時頁面會消失 |
| production | 未發布，404 | 發布 staging 後查證；`www` 的發布時間仍是 2026-12-29 08:44:49 UTC |

staging 實際頁面檢查（360、390、768、1024、1280 px）：頁面無左右溢出，四張圖、五個表格、三題 FAQ、12 筆參考資料都在，圖內文字無裁切，頁內錨點全部有效且點擊後不被選單遮住，FAQ 可開合，NewsArticle 與 FAQPage（3 題）可解析，`articleBody` 等於稿件全文。檢查環境擋了 jQuery 的來源，會出現 `u is not a function`；補上雜湊相同的 jQuery 3.5.1 後（390、1280 px）沒有任何錯誤，FAQ 仍正常。GTM 與手機選單沒有驗到，也未用實機檢查。

07:01 UTC 的新稿只在本機預覽檢查過（360、390、768、1024、1280 px）：無左右溢出、四張圖、五個表格、三題 FAQ、三則引言與 12 筆參考資料都在，頁內錨點有效；還沒有在 staging 檢查。

先前的紀錄：2026-12-30 02:17 UTC 發布第一輪修改版到 staging，04:27 UTC 發布第二輪修改版與大字封面。05:28 UTC 的規範修正版只存 CMS，沒有單獨發布。2026-12-29 08:09 UTC 曾發布舊版到 staging，08:41 UTC 被改回 Draft，08:44 UTC 全站發布，操作者不明；09:38 UTC 發布修改前的完稿到 staging。

回退：依文章說明的版本表，將備份寫回同一 item 的 `content`，標題、摘要、封面與 FAQ schema 要一起改回。
