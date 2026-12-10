# 現況

- 文件更新日期：2026-12-10
- 採用版本：v7.1，已套用到 v6 建立的同一個 Draft 頁，未發布。依據 [preview/v7-preview.html](preview/v7-preview.html)；v6 預覽保留作對照。Section Flow 與定義見 [README](README.md)。
- staging 已是 v7.1（2026-12-10 09:08 UTC，Terris 授權）。production 沒有發布。

## Webflow 頁面

| 頁面 | Page ID | 標題／slug | 狀態 |
|---|---|---|---|
| 現行頁（v7.1） | `6b1a402d93e96b9d3e8d9012` | 「Google Ad 廣告 Landing Page」／`weconnectcare`；SEO title「草稿，請勿發布｜智齡科技 長照管理系統展示」 | draft:true；Designer 與 staging 都是 v7.1；production 未發布 |
| v4（待刪除） | `6b175d6e6a9881cbf650f486` | 「【待刪除】Google Ad 廣告 Landing Page（v4 舊版）」／`weconnectcare-v4-old` | draft:true，未發布；元素未動 |

- slug 異動：本 session 開始前，舊頁已被改名為「Google Ad 廣告 Landing Page」，slug 改為 `weconnectcare`。文件原本寫的 `ltc-system-demo` 已過時。v6 建好後，舊頁改成上表名稱，原標題與 slug 移給新頁。
- 舊頁刪除：Data API 沒有刪除頁面的功能，需要 Terris 在 Designer 手動刪除（Pages → 舊頁齒輪 → Delete page）。舊頁專用的三個 IX3（`i-c0aa029d` Hero 進場、`i-c30771ab` 柔和浮現、`i-f20c49ed` Flow 流動背景）只套用在舊頁；刪頁後若還留著，一併刪除。

## v7.1 結構

main-wrapper 內依序為 Page Gradient BG，加上以下 9 個元素。Global Style、Cookies 仍在 page-wrapper。除頁尾外全部是白色或淺色底。

| 區塊 | 元素 ID | v7 的狀態 |
|---|---|---|
| 首屏 `section_ltc6-hero` | `fec28d08-…fe4f` | DOM id `top`、`data-ltc-hide-sticky`。淺色底，logo 改成青綠色（可改回白色）。H1 `270b4d71-…585f`「把時間／還給照顧」，第二行用站內 `gradient-headline`。背景球體、光暈、顆粒、環圈都已移除。CTA 外層 `ltc6_btn-wrap is-hero`，不再包框 |
| 01 產品 | `ae2a7265-11d6-5850-51ab-6dc127d532f6` | Jubo AI 卡放 N.Copilot 標誌（`b98cf823-…0382`，inline SVG）。App／LINE／IoT 圓點只是漸層色、緩慢流動，不放文字或自製 logo；三個圓點 `aria-hidden`。產品 chips 手機隱藏 |
| 02 機構類型 | `7bc21c71-e9b2-f7ec-19b0-70e9f3d43527` | `data-ltc-tabs`；分頁按鈕改成簡單的淺色樣式。常用模組在手機隱藏 |
| 03 認識智齡 | `77f5da4a-9cdc-ec24-a181-20a53fc1dc8d` | 改成淺色區，`is-dark` combo 已拿掉，強調字用 `gradient-headline`。照片換成 /company 辦公室照「正式成立」（`0addc754-…c6c6`） |
| 04 顧問團隊 | `144cec2f-59cb-6c8a-5f84-af1c2f5c0e98` | 顧問照換成 /internship 真實照片 IMG_5168（`b231b3b6-…e30d`，object-position 78% 50%）。張麗君名片與三則引言卡移除。三階段標為「01　導入前／02　導入時／03　上線後」。新增「機構夥伴怎麼說」見證跑馬燈（`3f64b95e-…e5bd`，7 則） |
| 05 服務 | `bce32c28-1d4e-2ef1-16b0-86632099a7a0` | 6 張 bento 卡：上半照片、下半文字，白卡加站內 gradient 色塊。手機改成左右滑動 |
| 06 預約 | `dc3a4be8-a477-ab7a-2919-9f5b4f1ad502` | DOM id `book-demo`、`data-ltc-hide-sticky` |
| 頁尾 | `f8a4d84a-b559-3849-f223-6966674ab09e` | `footer` tag；唯一的深色區 |
| 手機 sticky | `b55fc13a-e0e7-9da1-b9d7-0614497f5579` | 只留一顆浮動 CTA Button（外層 `ltc6_btn-wrap is-sticky`），說明文字已移除 |

- 服務卡元素：系統教學 `02965a61-…191f`、真人專屬顧問 `94130bd9-…6333`、生理量測 `59bf780a-…36a3`、每月線上講座 `664e9e9a-…3ab2`、實體客戶見面會 `f716116e-…8870`、雲端訂閱制 `3efc064f-…7152`。
- class 前綴：`section_ltc6-*`、`ltc6-*`、`ltc6_*`。沒有改動共用 Components、utility、Variables、tag selector。顏色使用既有 Variables。站內既有 class（`gradient-bg` 的 bento 色 combo、`gradient-headline`、`cta-button`）只套用，沒有改。
- v7 新建 19 個 class，更新 101 筆樣式（四個斷點）。v6 專用、v7 不再使用的 42 個 class 已刪除（30 個 base、12 個 combo）。刪除前查過本頁與舊頁都沒有元素使用；它們是 2026-12-10 為本頁建立的，沒有列在 Slater 鎖定清單，也沒有 IX3 引用。
- 標題：1 個 h1，每區 1 個 h2，全部兩行、沒有逗號。
- CTA Button 實例 5 個（首屏、三個機構 pane、sticky），連結都是 `#book-demo`。首屏與 sticky 文字改成「預約系統展示」，三個 pane 是「預約住宿型／日照／居服系統展示」。
- 圖片：20 個 Image 都綁了站內 asset，對照見[部署](deployment.md)。
- 表單：沿用 v4 原有 Form，表單名稱「通用落地頁｜預約系統展示」不變。
  - FormWrapper `5c5dd602-…791c` 在預約卡內，FormForm `…791d` 的 DOM id 是 `ltc-demo-form`。
  - 欄位依序為：機構類型下拉（name `機構類型`、DOM id `org-type`、必填，選項為請選擇／住宿型機構／日間照顧中心／居家服務單位／其他）、機構名稱、聯絡人、聯絡電話（tel），以及同意勾選。
  - 送出鈕文字「送出預約」，送出中顯示「送出中…」。成功訊息「已收到你的預約資料。」，失敗訊息「送出未成功，請稍後再試。」
- 頁面自訂碼（只在本頁）：
  - head（約 4.5 KB）：reduced-motion 判斷加 `is-motion`，加上 `<style>`。v7 新增 `ltc6Flow` 漸層流動、見證跑馬燈、N.Copilot SVG 尺寸、手機 bento 滑動對齊；拿掉首屏環圈動畫。
  - footer（約 4.2 KB）：`<script>`，功能與 v6 相同，見證跑馬燈沿用 `[data-dup]` 複製。

## Staging（2026-12-10）

- 網址：`https://jubo-health.webflow.io/weconnectcare`。Terris 兩次授權發布 staging 錄製影片：06:41 UTC 是 v6，09:08 UTC 是 v7.1。都只發布 Webflow 子網域，兩個正式網域沒有動。每次授權只涵蓋那一輪。
- 發布後頁面立刻恢復 Draft，避免之後有人發布 production 時把未核可的頁面一起上線。staging 頁會保留到下次 staging 發布。
- v7.1 staging 讀回（Playwright，1440×900 與 iPhone 13）：頁面 script 沒有錯誤；只有被擋的 GTM 與 Cloudflare Turnstile 請求失敗。5 個 CTA 文字正確；見證跑馬燈複製後 14 張卡；手機強項卡與服務卡可左右滑（scroll-snap），沒有橫向溢出（page-wrapper `overflow-x: clip`）。頁高：桌機 10,186px，手機 11,266px。
- v6 staging 實測（Playwright，1440×900 與 iPhone 13）：頁面 script 沒有錯誤；唯一失敗的請求是表單的 Cloudflare Turnstile，被沙箱網路擋下。分頁、市佔環、數字跳動、跑馬燈、手機 sticky 在錄影中逐格檢查正常。
- 站台共用的 Page Gradient BG（`home-gradient-bg`）在沒有 GPU 的瀏覽器裡讓畫面只有約 10fps，所以影片改成逐格錄製。

## 驗證

- 已驗證（2026-12-10，Webflow MCP 讀回）：
  - 6 張服務卡圖片都綁了 asset，替代文字正確；03、04、教育平台的圖片與替代文字已更新。
  - `ltc6-team_photo-img` 的 object-position 是 78% 50%。
  - 首屏與 sticky CTA 的 Text prop 是「預約系統展示」。
  - 42 個 v6 class 刪除後，仍在使用的 combo（`ltc6-hero_pill-dot.is-light`、`ltc6-product_orb.is-light`／`is-violet`、`ltc6-product_card.is-ai`）都還在。
  - 頁面 head／footer code 寫入後讀回內容一致。
- 已驗證（本機預覽，Playwright）：v7 在 1440 與 390 的全頁與分區截圖目視通過；v7.1 換照後 03、04 的裁切在 1440 與 390 正常。沙箱擋 Poppins 字型主機，截圖用的是替代字型。
- 未驗證：
  - v7 的 Designer 畫面與四個斷點：Designer 連線斷斷續續，元素快照失敗。
  - production：沒有發布。
  - select 的選項：API 讀不到也寫不了 option，需要在 Designer 確認。
  - 輸入框 placeholder：聯絡人、聯絡電話仍顯示 Webflow 預設「Example Text」，API 不能改，需要在 Designer 處理。
  - 表單實際送出：沒有送出測試資料。
- Designer 畫布不會執行頁面 head code，所以 `[data-reveal]` 的隱藏只在預覽與正式頁生效，畫布上會全部顯示。機構分頁在畫布上只顯示 pane 0。

## 待確認的內容

- 機構數：頁面用 2,800+（正式站首頁），v4 用 2,700（Playbook），需要統一。
- 「交班 +50%」「改善報告 −90%」：投放廣告前需要 PM 提供量測依據。
- 市佔註腳「使用比例與機構數依智齡 2026 年統計，數字四捨五入」的寫法。
- 顧問照片 IMG_5168（/internship 既有照片）用在廣告頁，需要確認照片中的顧問同意。
- 「真人專屬顧問」服務卡仍用 /contact 的顧問諮詢圖，看起來是 AI 生成，待 Terris 提供真實團隊照片後替換。
- 每月線上講座卡用三三分享會 EP23 封面，上面印有日期，正式上線前換成不帶日期的主視覺。
- 創辦人引言原句有逗號，改成兩行後的斷句需要確認。
- 個資同意文案「我同意智齡科技依隱私權政策蒐集並使用以上資料，用於聯繫系統展示。」（文字中沒有連結），以及頁尾的隱私權政策連結 `https://www.jubo-health.com/privacy`。
- 見證 7 則只放機構與職稱，不放姓名；出處見 v7 預覽的審稿附註。
