# 現況

- 文件更新日期：2026-12-10
- 採用版本：v6，建在新的 Draft 頁，未發布。依據 [preview/v6-preview.html](preview/v6-preview.html)，Section Flow 與定義見 [README](README.md)。

## Webflow 頁面

| 頁面 | Page ID | 標題／slug | 狀態 |
|---|---|---|---|
| v6（現行） | `6b1a402d93e96b9d3e8d9012` | 「Google Ad 廣告 Landing Page」／`weconnectcare`；SEO title「草稿，請勿發布｜智齡科技 長照管理系統展示」 | draft:true；staging 已發布（2026-12-10），production 未發布 |
| v4（待刪除） | `6b175d6e6a9881cbf650f486` | 「【待刪除】Google Ad 廣告 Landing Page（v4 舊版）」／`weconnectcare-v4-old` | draft:true，未發布；元素未動 |

- slug 異動：本 session 開始前，舊頁已被改名為「Google Ad 廣告 Landing Page」，slug 改為 `weconnectcare`。文件原本寫的 `ltc-system-demo` 已過時。v6 建好後，舊頁改成上表名稱，原標題與 slug 移給新頁。
- 舊頁刪除：Data API 沒有刪除頁面的功能，需要 Terris 在 Designer 手動刪除（Pages → 舊頁齒輪 → Delete page）。舊頁專用的三個 IX3（`i-c0aa029d` Hero 進場、`i-c30771ab` 柔和浮現、`i-f20c49ed` Flow 流動背景）只套用在舊頁；刪頁後若還留著，一併刪除。

## v6 結構（新頁）

main-wrapper 內依序為 Page Gradient BG，加上以下 9 個元素。Global Style、Cookies 仍在 page-wrapper。

| 區塊 | 元素 ID | 備註 |
|---|---|---|
| 首屏 `section_ltc6-hero` | `fec28d08-…fe4f` | DOM id `top`、`data-ltc-hide-sticky`；白色 logo 連結 `…fdf4` |
| 01 產品 | `ae2a7265-11d6-5850-51ab-6dc127d532f6` | bento、導入後數字、IoT 跑馬燈 |
| 02 機構類型 | `7bc21c71-e9b2-f7ec-19b0-70e9f3d43527` | `data-ltc-tabs`；pane 0 預設 `is-ltc-on` |
| 03 認識智齡 | `77f5da4a-9cdc-ec24-a181-20a53fc1dc8d` | 深色區，標題用 `is-dark` combo；logo `…dc82` |
| 04 顧問團隊 | `144cec2f-59cb-6c8a-5f84-af1c2f5c0e98` | |
| 05 服務 | `bce32c28-1d4e-2ef1-16b0-86632099a7a0` | |
| 06 預約 | `dc3a4be8-a477-ab7a-2919-9f5b4f1ad502` | DOM id `book-demo`、`data-ltc-hide-sticky` |
| 頁尾 | `f8a4d84a-b559-3849-f223-6966674ab09e` | `footer` tag；logo 連結 `…b092` |
| 手機 sticky | `b55fc13a-e0e7-9da1-b9d7-0614497f5579` | `ltc6-sticky is-hidden` |

- class 前綴：`section_ltc6-*`、`ltc6-*`、`ltc6_*`。沒有改動共用 Components、utility、Variables、tag selector。顏色使用既有 Variables（如 `--neutral--white`）。
- 標題：1 個 h1，每區 1 個 h2，區內 h3／h4，共 32 個。全部標題都是兩行，沒有逗號。
- CTA Button 實例 5 個（首屏、三個機構 pane、sticky），連結都是 `#book-demo`。
- 圖片：14 個 Image 都綁了站內 asset，包括產品截圖、三張機構照片、團隊與見面會照片、教育平台、ISO 三張。asset ID 見[部署](deployment.md)。
- 表單：沿用 v4 原有 Form，表單名稱「通用落地頁｜預約系統展示」不變。
  - FormWrapper `5c5dd602-…791c` 移到預約卡內，FormForm `…791d` 的 DOM id 是 `ltc-demo-form`。
  - 欄位依序為：機構類型下拉（name `機構類型`、DOM id `org-type`、必填，選項為請選擇／住宿型機構／日間照顧中心／居家服務單位／其他）、機構名稱、聯絡人、聯絡電話（tel），以及同意勾選。
  - 送出鈕文字「送出預約」，送出中顯示「送出中…」。成功訊息「已收到你的預約資料。」，失敗訊息「送出未成功，請稍後再試。」
  - 舊的機構類型 label 與沒有選項的 select 已刪除，改用 WHTML 在 FormForm 內重建。
- 頁面自訂碼（只在本頁，原本是空的）：
  - head：reduced-motion 判斷加 `is-motion`，以及約 3.5 KB 的 `<style>`。內容包括環圈 conic-gradient、`[data-reveal]` 進場、跑馬燈、分頁淡入。
  - footer：約 4.2 KB 的 `<script>`。原始碼在 v6 預覽內，用途見[部署](deployment.md)。

## Staging（2026-12-10）

- 網址：`https://jubo-health.webflow.io/weconnectcare`。Terris 授權發布 staging 以錄製影片；只發布 Webflow 子網域，兩個正式網域沒有動。
- 發布後新頁已恢復 Draft，避免之後有人發布 production 時把未核可的頁面一起上線。staging 頁會保留到下次 staging 發布。
- staging 實測（Playwright，1440×900 與 iPhone 13）：
  - 頁面 script 沒有錯誤；JuboFont 正常載入。
  - 唯一失敗的請求是表單的 Cloudflare Turnstile，被沙箱網路擋下，與畫面無關。
  - 頁高：桌機 9,858px，手機 14,354px。
  - 錄影逐格檢查：分頁點選後切換到日照（46%）、居服（65%），市佔環與數字跳動正常，跑馬燈正常；手機 sticky 捲過首屏後出現，預約區出現時隱藏。
- 錄製影片：桌機與手機慢速捲動影片，交給 Terris 看整體設計，不放進 repo。錄製時擋掉 GTM 等分析請求，避免灌入假流量。Cookie 橫幅只用 CSS 藏起來，沒有按同意。
- 站台共用的 Page Gradient BG（`home-gradient-bg`，blur 50px 加 3 個循環動畫）會從多數區塊透出來，是頁面外觀的一部分。在沒有 GPU 的瀏覽器裡它讓畫面只有約 10fps，所以影片改成逐格錄製。

## 驗證

- 已驗證（2026-12-10，Webflow MCP Data API 讀回）：
  - 元素樹順序與上表一致。
  - combo 都存在，包括 `is-ltc-on`、`is-light`、`is-dark`、`is-small`、`is-rev`、`is-hidden`、`is-full`、`is-ai`、`is-violet`、`is-ocean`、`is-last`、`is-right`。
  - `ltc6-book_input:focus` 與 `ltc6-book_submit:hover` 狀態已建立。
  - 14 張圖都已綁 asset；5 個 CTA 實例的連結都是 `#book-demo`。
  - select 的 name、DOM id、必填設定正確。
  - 兩頁都是 draft:true。
  - 頁面 head／footer code 讀回內容一致。
  - 測試用 style `ltc6-qv` 已刪除。
- 已驗證（本機預覽，Playwright）：1440×900 與 390×844 的分區截圖目視檢查通過，包括 logo、兩行標題、bento、市佔環、跑馬燈、表單。沙箱擋 Poppins 字型主機，截圖用的是替代字型。
- 未驗證：
  - Designer 畫面與四個斷點：Designer 未連線，元素快照失敗。
  - select 的選項：API 讀不到也寫不了 option，需要在 Designer 確認。
  - 輸入框 placeholder（更正）：聯絡人、聯絡電話沿用舊表單欄位，staging 上顯示 Webflow 預設 placeholder「Example Text」，機構名稱則沒有 placeholder。`placeholder` 是保留屬性，API 不能改，需要在 Designer 清掉或改成「你的稱呼／手機或市話」。
  - 表單實際送出：沒有在 staging 送出測試資料。
  - production：沒有發布。
- Designer 畫布不會執行頁面 head code，所以 `[data-reveal]` 的隱藏只在預覽與正式頁生效，畫布上會全部顯示。機構分頁在畫布上只顯示 pane 0，其他 pane 預設是 `display:none`。

## 待確認的內容

- 機構數：v6 用 2,800+（正式站首頁），v4 用 2,700（Playbook），需要統一。
- 「交班 +50%」「改善報告 −90%」：投放廣告前需要 PM 提供量測依據。
- 市佔註腳「使用比例與機構數依智齡 2026 年統計，數字四捨五入」的寫法。
- 顧問張麗君的姓名與經歷放上廣告頁，需要本人同意。
- 創辦人引言原句有逗號，改成兩行後的斷句需要確認。
- 個資同意文案「我同意智齡科技依隱私權政策蒐集並使用以上資料，用於聯繫系統展示。」（文字中沒有連結），以及頁尾的隱私權政策連結 `https://www.jubo-health.com/privacy`。
- 系統截圖 System-UI-02 是正式站首頁已公開的素材。舊 v4 的 System UI 截圖已不再使用。
