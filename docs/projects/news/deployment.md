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

## 2026-12-28｜輔英科大 Jubo in Education 文章（CMS 草稿）

| 層次 | 狀態 | 證據與限制 |
|---|---|---|
| CMS | 已建立 Draft，item `6b31bf14ab288733bb88cd74`，slug `jubo-in-education-fooyin-university-2026` | 建立後以 API 讀回：6 張 figure、1 個 `w-embed`、3 題 FAQ、`isDraft: true` |
| Assets | 新增 7 張 `jubo-in-education-fooyin-2026-*.webp`（根目錄） | 已設 alt；未動既有資產 |
| Git | [CMS 原稿](articles/2026-12-28_JuboInEducation_輔英科大_CMS.html) | 圖片網址為 Assets 原始網址，CMS 匯入後會改寫成 CMS 網址 |
| staging／production | 未發布 | 只在本機瀏覽器看過內文與 FAQ 展開，未驗證正式版型 |

FAQ 使用原生 `details`，沿用 12 月 i照護 文章的樣式，不含 JavaScript。回退方式：草稿未上線，封存或刪除該 item 即可。
