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

## 2026-12-29 整站發布上線

Terris 原話：「正式版數字修改先幫我上版」「可以整站發佈」「好先隱藏那個區塊」「然後發佈」。

| 層次 | 時間（UTC） | 證據 |
|---|---|---|
| staging | 08:43:14 | 四種尺寸點開三個彈窗、比對全站文字後才發 production |
| production（`www.jubo-health.com`、`jubo-health.com`） | 08:44:57 | `get_site` 兩個網域時間相同；185 頁與 staging 的文字、圖片、連結一致 |

方案不支援單頁發布（頁面分支 API 回 `not_enterprise_plan_site`），所以這次是整站發布。

| 一起上線的內容 | 說明 |
|---|---|
| 智齡數位正式頁 | 99.91%、錯字、背景、「下載 ios」、手機選單（見下節），以及彈窗修正 |
| `/login`「智齡資源」 | 另一個工作階段完成 |
| `/resources/customer-event` | 圖片屬性更動，內容不變 |

| 刻意沒有上線 | 處理方式 | 要上線時 |
|---|---|---|
| `/resources/education` 企業帳號區塊 `b96da8d4-6bd4-942e-bb13-236bd03035c5` | 說明小字仍有 4 處待確認／待補，visibility 設為 false | 補齊文字、確認表單可送出，再把 visibility 打開 |
| 文章 `/news/ai-in-care-work`（`6b335f57652c63a3eb6e8b81`） | 取消發布並退回草稿，內容保留 | 改回可發布後單篇發布 |

彈窗修正：

| 對象 | 原本 | 現在 | 回退 |
|---|---|---|---|
| `.modal_content-wrapper`（`498a3353-4c56-edce-ad35-6f2f9315dd1d`，base） | `overflow: scroll`、`max-height: 80vh`、`justify-content: center` | `overflow: auto`、`max-height: 100vh`、`justify-content: flex-start`、細捲軸且軌道透明 | 改回原值並移除 `scrollbar-*` |
| 腳本 `jdprojectmodals` | 1.0.0 | 1.0.1 | 頁面腳本改回 1.0.0 |

- 白框是 `overflow: scroll` 強制顯示的捲軸軌道；藍圈是開啟後焦點放在關閉鈕。矮螢幕內容放不下時，右側仍有一條細捲軸。
- 每頁載入時有一個 `u is not a function` 錯誤，發布前的 production 就有，與這次修改無關，原因未查。
- 背景的捲動改善還沒在實體裝置驗證。`jubo-health.com` 轉址未從這個環境測到（網路限制）。

## 2026-12-29 Designer 寫入（已隨上節發布）

| 對象 | 內容 | 回退 |
|---|---|---|
| 正式頁背景 style `ed27751c-91bc-8396-d038-4c3445c26b9d` | 改用點陣圖 `6b3365127d657c9528016177` | 改回 `@img_6a32048e60b6ab7fdb1fcf73` |
| 正式頁文字 | 4 處錯字 | 照頁面檢視紀錄改回 |
| 正式頁 CTA `4e5fdb22-8173-8187-1854-391da67d6bbe` | 解除元件連結並刪除「下載 ios」 | 重新放入 CTA 元件 |
| `.navbar3_menu_wrap`（`fdce6045-4ef7-e3c0-333e-b1403522fd11`） | medium 斷點加 `position: relative; z-index: 1000` | 移除兩個屬性。舊 v3 草稿也套用到 |
| 新草稿頁 `6b336d078c992bf16bacc47d` | 頁面外殼，Draft | 保持 Draft 或刪除 |
| 變數與素材 | 9 個 `jubo-digital/*` 變數、45 個 `jdn-*` 檔案 | 新增項目，不影響既有頁面 |

- 四項修正都已讀回 Webflow 確認。寫入當時背景與選單只在本機模擬測過；發布結果見上節。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。
