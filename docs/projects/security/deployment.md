# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 來源截至 2026-10-13 §12-65：Hero 照片只做 opacity 0→100% 淡入，2.4 秒；頁尾 CTA 只保留標題「想進一步了解智齡的資安策略？」與「與我們聯絡」→ /contact。來源記錄 Draft、未 Publish；實際觀感尚未瀏覽器目視。v1–v12 早期版型保留作歷史，不能直接當現況。 |
| staging | 本輪未發布、未查證最新版本 | 以來源各日期驗證紀錄為參考 |
| production | 本輪未發布、未查證最新版本 | 不由 Git／staging 推定 |

下次部署另記時間、提交、Page／Embed ID、內容比對及回退方式。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。

## 2026-12-24：AI 治理區塊

| 層次 | 狀態 |
|---|---|
| Designer | 已修改，page `6aaa6709b9f4c19aae5a5d4f` |
| staging | 已發布 `jubo-health.webflow.io/security`；全站發布，會包含當時其他未發布的修改 |
| production | 2026-12-24 已發布 `www.jubo-health.com`、`jubo-health.com`（Terris 授權）；方案不支援單頁發布，三三分享會 1 月場次的修改一併上線 |

驗證：以 1440、900、600、390 寬度在瀏覽器截圖；無水平溢出、無頁面 JS 錯誤、FAQ 可展開、9 題與 JSON-LD 一致。
回退：刪除 `section_security-ai` 元素與 FAQ 第 2 題（`13b43e78-cea7-c8dc-6943-4857d4a69b85`），並還原 FAQ 第 1 題與 JSON-LD。第 1 題原文：「智齡使用的雲端主機與儲存設備都設置在台灣境內，照護資料不會傳輸到國外。」
