# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 兩條來源分支的 9/14 交接與 9/24 子品牌草稿均已保存；較新的草稿不代表已核准或 production 現況。jubo-digital/* 色票與 hero/modal 程式保留供核對，未部署。 |
| staging | 本輪未發布、未查證最新版本 | 以來源各日期驗證紀錄為參考 |
| production | 本輪未發布、未查證最新版本 | 不由 Git／staging 推定 |

## 2026-12-09 頁首修正

| 層次 | 狀態 |
|---|---|
| Git | 記錄於 `claude/intelligent-heisenberg-jdd14j` |
| Designer | 已修改並讀回：combo `.all-sections-wrapper.is-jubo-digital`（style `ed27751c-91bc-8396-d038-4c3445c26b9d`）base 加 `display: flow-root`，其他屬性不變 |
| staging | 2026-12-09 已發布（見全站稽核） |
| production | 2026-12-10 08:25:06 GMT 隨客戶見面會整站發布（使用者確認）；正式站共用 CSS `d320410db` 含此規則，頁面文字與 staging 0 差異。未另外截圖量頁首 |

回退：移除該 combo 的 `display` 屬性。

下次部署另記時間、提交、Page／Embed ID、內容比對及回退方式。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。
