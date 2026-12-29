# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 兩條來源分支的 9/14 交接與 9/24 子品牌草稿均已保存；較新的草稿不代表已核准或 production 現況。jubo-digital/* 色票與 hero/modal 程式保留供核對，未部署。 |
| staging | 本輪未發布、未查證最新版本 | 以來源各日期驗證紀錄為參考 |
| production | 本輪未發布、未查證最新版本 | 不由 Git／staging 推定 |

下次部署另記時間、提交、Page／Embed ID、內容比對及回退方式。

## 2026-12-29 讀回

| 層次 | 狀態 | 證據 |
|---|---|---|
| Designer | 正式頁最後更新 2026-10-19；草稿 2026-12-14，仍為 Draft | Webflow page metadata |
| staging | 2026-12-29 06:21 UTC 發布；正式頁文字與 production 相同 | HTML 讀回比對 |
| production | 2026-12-24 08:29 UTC 發布；含 `jd-hero`、`jd-hero-js`、`jdprojectmodals` | HTML 讀回 |

本次沒有寫入或發布。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。
