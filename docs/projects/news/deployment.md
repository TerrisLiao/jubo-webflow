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
| CMS | Draft | item `6b335f57652c63a3eb6e8b81`；規範修正版於 2026-12-30 05:28:20 UTC 寫入 `content` 與 `schema-plain-text`，Webflow 回傳內容與稿件一致，尚未發布 |
| Designer | 未修改 | 樣式只在文章內的 Embed |
| staging | 已發布，200 | 2026-12-30 04:27:42 UTC 發布第二輪修改版與大字封面，`publishToWebflowSubdomain: true`、`customDomains: []`；頁面文字與稿件一致。CMS 已改回 Draft，下一次發布 staging 時頁面會消失。還不含 05:28 UTC 的規範修正 |
| production | 未發布，404 | 發布 staging 後查證；`www` 的發布時間仍是 2026-12-29 08:44:49 UTC |

第二輪修改版 staging 實際頁面檢查（1280、768、390 px）：四張圖、四個表格、三題 FAQ 都在，無左右溢出、無框線、圖片可載入、FAQ 可開合。檢查環境擋了 jQuery 與 GTM，選單等網站共用互動沒有驗到。

規範修正版只做過本機預覽（1280、768、390 px）：無左右溢出，四個表格與 FAQ 的樣式等於官網規範，圖卡只出現 Variables 的顏色，FAQPage 題目不再帶「+」，`schema-plain-text` 放進 JSON-LD 可解析。

先前的紀錄：2026-12-30 02:17 UTC 發布第一輪修改版到 staging。2026-12-29 08:09 UTC 曾發布舊版到 staging，08:41 UTC 被改回 Draft，08:44 UTC 全站發布，操作者不明；09:38 UTC 發布修改前的完稿到 staging。

回退：依文章說明的版本表，將備份寫回同一 item 的 `content`，標題、摘要、封面與 FAQ schema 要一起改回。
