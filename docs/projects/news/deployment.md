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

## 2026-10-15 追蹤修正（已上線）

> 2026-12-09 正式站讀回：179 個公開頁皆含 `content_cta_click`，補助文含 `data-ga-content-section="subsidy-system-cta"` 段落，可見 10-15 的 Head 與 CMS 修改已隨後續整站發布上線；確切發布時間未記錄，GA4 DebugView 驗證仍待做。以下為當時的待發布紀錄。

- Git：`codex/article-journey-tracking`，新增 [Head 原始碼與驗證](../../../custom-code/analytics/README.md)。
- Webflow：site `69ec2b02daa2e79f1da8772a` Head 已儲存並逐字讀回；collection `69f82ba2b2602e6d6594d689`、item `6aab4d29bc0fa97a7847135a` 僅更新 content 欄位並讀回相符。
- 文章 lastPublished 仍為 `2026-09-22T00:38:22.420Z`。未發布 staging、production 或 GTM。
- 本機事件／consent 邏輯測試通過；公開資源隔離執行三種 consent 情境通過，正式環境須另驗證。
- 回退檔與內容雜湊見 verification.json；後續有修改時先比對，不覆蓋他人變更。

- GitHub：遠端同名分支已建立於基底 `6b84235d9db02e098422bf9cc4192ebba4edf164`；上傳 tree 被自動審核拒絕，要求對完整 Head、追蹤程式與部署文件外送至該 repo 的明確授權。修改僅保存在本機，PR 尚未建立。

- 2026-10-15 使用者明確授權將修正更新至 repo，並指示「還不要發佈」。本輪只同步 Git 分支及建立審閱 PR；Webflow staging／production 均不得發布。前述自動審核阻擋已取得上傳授權，遠端同步結果以 PR 為準。

## 2026-10-20 `/news/system-cybersecurity` 資安 banner

| 層次 | 狀態 |
|---|---|
| CMS | 已寫入 `content`（item `6ad58c06a97067448a667937`，lastUpdated 2026-10-20T09:30:49Z）並讀回 |
| staging | 寫入前的版本（09:22 發布）已驗證：小標移除、標章文字對齊、玻璃按鈕與首頁同款 |
| production | 2026-10-20 Terris 授權後全站 Publish。線上 HTML 含 4 個 `data-security-more-logo`；CMS `content` 的全部文字與 24 個 src／href 都出現在線上頁面；Chromium 量測桌機四欄文字同列對齊、手機兩欄左緣一致（90／241px） |

回退：把四個 `<span data-security-more-logo="true" …>` 外層拿掉，img 的 `max-width:100%` 改回 `3.25rem`。

## 2026-11-10：EP22／EP23 活動頁 staging

- CMS IDs：EP22 `6af2c8c0a69eb6564dfddd4c`；EP23 `6af2c91814b089835b99d460`。
- 使用者授權審核後正式發布，另核准 EP23 提前公開；兩篇 isDraft:false、日期 2026-11-10，保留原內容並補三三專區連結。
- staging：兩個 `/news/monthly-third-wednesday-sharing-202611`／`202612` 均 HTTP 200，一個 H1、日期正確、課程重點圖片載入、專區連結正常，1440／991／767／390 無橫向溢出。
- production：尚未發布；三三專區問卷送出因執行環境 Cloudflare 連線失敗，等待使用者一般瀏覽器驗證後再依既有授權發布。

## 2026-11-10：EP22／EP23 正式發布

- 使用者成功完成 EP12 問卷下載，Forms 入庫核對後，依既有授權正式發布。
- Webflow task `4e3ef6b6-d85f-4c6f-b47d-9be692311ca5`；www／apex lastPublished `2026-11-10T10:30:53.018Z`。
- 正式站兩篇 `/news/monthly-third-wednesday-sharing-202611`／`202612` 均 HTTP 200；標題、日期、課程重點圖片、專區連結正確，1440／991／767／390 無橫向溢出。EP23 已提前公開。
- 證據：`custom-code/monthly-sharing/2026-11-10-production-qa.json`。EP23 直播網址待活動前補上；雲端環境未驗證 YouTube 實際播放。

## 2026-11-10：EP23 直接直播網址

- 使用者提供 https://www.youtube.com/watch?v=tuOSh2o2qi0，已替換 12 月 News 的參加方式入口，移除「活動前公布」並保留歷屆播放清單，同步 EP23 集數資料。
- task `0a8e0707-34e2-4421-812d-0effccea913e`；www／apex lastPublished `2026-11-10T10:43:25.548Z`。
- 正式站／staging HTTP 200，直播 href 與文字正確，1440／390 無橫向溢出。證據 `custom-code/monthly-sharing/2026-11-10-ep23-link-qa.json`。
