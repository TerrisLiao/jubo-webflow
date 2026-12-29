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

這次讀回時沒有寫入或發布；同日稍後的寫入見下節。

## 2026-12-29 Designer 寫入（未發布）

> ⚠️ 正式頁的修改已在 Designer。下次任何人整站發布，都會一起上線。

| 對象 | 內容 | 回退 |
|---|---|---|
| 正式頁背景 style `ed27751c-91bc-8396-d038-4c3445c26b9d` | 改用點陣圖 `6b3365127d657c9528016177` | 改回 `@img_6a32048e60b6ab7fdb1fcf73` |
| 正式頁文字 | 4 處錯字 | 照頁面檢視紀錄改回 |
| 正式頁 CTA `4e5fdb22-8173-8187-1854-391da67d6bbe` | 解除元件連結並刪除「下載 ios」 | 重新放入 CTA 元件 |
| `.navbar3_menu_wrap`（`fdce6045-4ef7-e3c0-333e-b1403522fd11`） | medium 斷點加 `position: relative; z-index: 1000` | 移除兩個屬性。舊 v3 草稿也套用到 |
| 新草稿頁 `6b336d078c992bf16bacc47d` | 頁面外殼，Draft | 保持 Draft 或刪除 |
| 變數與素材 | 9 個 `jubo-digital/*` 變數、45 個 `jdn-*` 檔案 | 新增項目，不影響既有頁面 |

- 四項修正都已讀回 Webflow 確認。背景與選單只在本機模擬測過，還沒在已發布的網站驗證。
- staging 在 2026-12-29 07:45 UTC 由他人發布，不含上述修改；production 仍是 2026-12-24 08:29 UTC 版本。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。
