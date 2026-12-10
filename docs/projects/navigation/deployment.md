# 部署

## 2026-10-14 Footer 新增官方社群

- Designer：Footer Component 新增一個 `footer-link`（`117fd5b6-9a6f-8898-71a8-cca7e6bb397e`），文字「官方社群」、page link `6acde90ba4c1734c0e94b297`；讀回正確（Builder 先產生 placeholder 文字且未帶 link，已改寫並讀回）。
- 影響：Footer 為全站元件（約 33 個實例），下次發布全站生效。
- 發布：使用者 2026-10-14 06:47:55 UTC 全站發布；正式站首頁 Footer 已含「官方社群」`href="/community"`（curl 驗證）。回退：刪除該元素後重新發布。

Git：來源與分類已合併至 master（PR #20，2026-10-13）。Designer／staging／production：本輪未操作；來源記錄已發布，下一次工作仍需即時查證。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。

## 2026-11-10 第二十一輪：Footer 與資源頁入口

- 使用者明確要求在 Footer「資源」新增三三分享會，並指定長照專業成長頁的 CTA 改為「了解更多三三分享會」、連到節目專區。
- 共用 Footer definition `bf559d46-0de7-0e5d-3110-35684e2ba87f`：在「長照專業成長」後新增 `88d97a56-e3b4-4044-a064-a371269ceb55`，文字「三三分享會」、`footer-link`、`data-underline-link`，URL `/resources/jubo-33-live-stream`。前後完整樹比對，扣除此新增子樹後完全一致。
- `/resources/education`（page `6a2e38cda77c1ee08c7f8ba1`）Glass Button instance `2179076d-4294-fc5f-f4b8-650f613dd46d`：只覆寫 CTA Text 與 CTA Links，不改 Glass Button definition、樣式與其他實例。
- 已正式發布 task `9de59f8f-6ad3-447f-8f72-041d614e48ef`，www／apex lastPublished 均 `2026-11-10T11:03:04.349Z`，並發布 staging。驗證見 `custom-code/monthly-sharing/2026-11-10-entrances-qa.json`。

回退：移除新增 Footer link，復原資源頁兩個 instance props 後重新發布。原 Footer 既有節點與設定已逐樹核對未變。

驗證完成：正式站首頁、資源頁、三三專區與 12 月 News，以及 staging 資源頁，每頁僅一個 Footer 新入口；點擊 Footer／資源頁 CTA 均到專區，四尺寸無橫向溢出、無 JS pageerror，Footer 新連結字色／字級／行高與相鄰連結一致。

## 2026-12-10 客戶見面會入口（Footer＋長照專業成長頁按鈕）

- Designer：見 current-state「2026-12-10：客戶見面會入口」。Footer 新 Link 用 builder 建立時沒有存到連結（和 2026-10-14 同樣情況），已用 `set_link` 補上 page link 並讀回。Glass Button 實例 props 讀回：CTA Text「了解更多客戶見面會」、CTA Links `{mode: page, pageId: 6b17af538b547212ee505c1b}`。
- Navbar 一度修改後已還原：刪除新增節點與 `card-wrapper is-5`、`mm-single-text_wrapper is-5` 兩個 combo（讀回已不存在），Navbar definition 讀回和修改前完全一致。
- 預覽（不是 staging）：在正式站長照專業成長頁用 Playwright 複製三三分享會那顆按鈕、改文字與連結後放進客戶見面會列：1440 與 390 位置和其他列一致、無橫向溢出。
- 影響：Footer 是全站元件，只能整站發布（單頁發布本站會被拒），發布後所有頁面同時生效。
- 發布前檢查：使用者回覆「ok」授權整站發布。08:25 正式發布後改過的頁面只有見面會頁、長照專業成長頁，和另一個工作階段的草稿頁 `weconnectcare`（Draft，不會公開）。
- staging：publish task `ab759139-73cf-4939-8e1f-13eee322ff15`。比對 staging 與正式站 40 頁（全部靜態頁，加新聞、客戶案例、功能、三三集數範本各一頁）：文字差異只有 33 頁 Footer 多「客戶見面會」、長照專業成長頁多按鈕、見面會頁多 Footer；沒有用這個 Footer 的 4 頁（官方社群、智齡數位、日文兩頁）無差異；meta 0 差異。共用 CSS 只差 `ltc6-*` 規則，是 `weconnectcare` 草稿頁的樣式，40 頁都沒用到，草稿頁在 staging 與正式站都是 404，所以一併上線不影響公開頁面。
- production：publish task `31292bbf-2a12-4007-b40a-276f4c39b9ed`，www／apex lastPublished `2026-12-10T09:38:59.057Z`。
- 讀回（正式站，[讀回紀錄](../../../custom-code/meetup/2026-12-10-entrances-qa.json)）：
  - 首頁、公司、三三分享會、新聞、聯絡、長照專業成長、見面會頁的 Footer「資源」都有「客戶見面會」→ `/resources/customer-event`，順序：新聞中心、長照專業成長、三三分享會、客戶見面會、系統教學報名、長照機構媒合平台、IoT 設備列表。從公司頁點 Footer 連結會到見面會頁。
  - 長照專業成長頁：「了解更多客戶見面會」1 顆，在客戶見面會說明段落後，連 `/resources/customer-event`（同分頁開啟），1440／390／320 可見。
  - 見面會頁：1440／768／390／320 都有 Footer、沒有 Navbar、`data-meetup-line-slot` 的 LINE 連結還在。
  - Navbar：5 頁的大選單都沒有「客戶見面會」，圖卡仍只有 `is-1`～`is-4`。
  - 所有讀回頁面無橫向溢出、無頁面錯誤（GTM、Turnstile、Google Maps 請求是本機沙盒網路擋下，不是網站錯誤）。
- 回退：刪除 Footer 新連結、刪除長照專業成長頁 Glass Button 實例 `dd9ddce3-…8744`、刪除見面會頁 Footer 實例後整站發布。
