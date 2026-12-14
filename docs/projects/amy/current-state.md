# 現況

- 文件更新日期：2026-12-14
- Webflow 驗證日期與方式：2026-12-14，Webflow MCP `get_all_elements` 讀回正式頁 `/ai/amy` 全文；`element_snapshot_tool` 回傳失敗，Designer 版面無法截圖。額度區用同一份 CSS 在正式站頁面上做原型渲染（1440／991／390），版面已目視確認；步驟圖以卡片尺寸（426×240）合成預覽確認。
- 頁面文案以「12/22 已上線」的時態撰寫：兩套系統都已內建，不再寫「12 月 22 日起」。
- 頁面：
  - 正式 `/ai/amy`，Page ID `6a7d2bb3988626e4f0d4c693`：**2026-12-14 16:19 已發布到 staging；之後 Designer 又改了 S4 i照護 卡片背景（綠色）與兩張卡 tag（拿掉編號），這兩項尚未上 staging；正式站未發布**。
  - OpenBot 草稿 `/ai/amy-icare-draft`，Page ID `6b1bbd39b8d383ea77ef93e8`：已棄用，MCP 沒有刪頁工具，需人工在 Designer 刪除。
- ⚠️ 正式頁在 Designer 的修改，任何人下一次整站 Publish 就會一起上線。

## `/ai/amy` 各段落（2026-12-14 讀回）

| 段落 | 內容 |
|---|---|
| S1 Hero | eyebrow「Amy 透鏡」；H1 不變；副標結尾「Jubo 居服系統與 i照護 居服系統都已內建。」；浮動主視覺換成 i照護 Amy 面板示意圖（今日報告／歷史報告紀錄／額度使用明細三個分頁，`6b1f8cb51c7300a1b36d0816`），取代舊圖的 `{個案姓名}` 佔位字；主視覺區桌機上移 5rem（combo 只套在本頁元素）；左右四張浮動圖原本是 `position: fixed`、沒有動畫，捲動後會一直釘在畫面兩側、壓在後面段落上，現在改成跟著 Hero 捲動並往中間靠（左右各內縮 2%／5%／7%，對應 992／1280／1440px 以上），往下捲時由 IX3 scroll-scrub 往兩側滑出並淡出；CTA「前往系統登入」→ /login |
| S2 痛點 | Section Tag「訪前準備」（第三輪新增）；內容不變，只談 Amy |
| S3 比較表 | Section Tag「主要特色」（第三輪新增）；兩格改為「自動彙整服務紀錄、評估與照顧計畫」「分段整理近況，一眼看懂變化趨勢」；手機版（small）改成兩欄直排卡：列標題橫跨整列、隱藏左上角空格與 Amy 欄的強調條 |
| S4 三步驟 | Section Tag「使用方式」（第三輪新增）。入口：Jubo 選好個案按 Amy；i照護 個案頁右上角按「AI特助」（按鈕名依 PPT，無空格）。步驟二寫「AI 生成訪前重點報告」與取得→分析流程（依 Figma）。三張圖交錯：① i照護「AI特助」按鈕（v3：只裁標題列與按鈕） ② Jubo 分析中（v3：3 倍解析度） ③ i照護 完整脈絡報告（v3：只裁 Amy 面板）。報告爆炸圖（兩個 HtmlEmbed）已刪除，改成兩張步驟動畫卡（版型同住宿型安心寶頁 scroll card，原生元素＋IX3）：①「Jubo 居服系統」選好個案，按一下就生成訪前重點（下拉選個案 → AI 生成訪前重點報告 → 取得並分析 → 五段重點報告，最後一段「AI 建議訪視追蹤重點」附資料來源）；②「i照護 居服系統」個案頁按 AI特助，右側直接看報告（按 AI特助 → Amy 從右側開啟 → 三段整理）。卡片背景：Jubo 卡沿用安心寶頁藍紫漸層 `is-fl-2`，i照護 卡改成 i照護 綠色漸層（本頁 combo `is-amy-icare`）；tag 的「01」「02」已在 Designer 拿掉。舞台是示意畫面（虛構個案王天助／李春花），12 秒一輪循環，捲到畫面才播放；原始碼與 ID 見 `custom-code/amy-mg/` |
| S5 三個改變 | Section Tag「導入效益」（第三輪新增）；三張卡上半改成 4:3 介面截圖（訪前重點報告、近三個月變化時間軸、AI 建議追蹤重點附來源，皆標示意畫面），下半是原本的標題與說明 |
| S5b AI 整理，督導判斷（新增） | Section Tag「分工方式」（第三輪新增）；兩張並排卡：左「Amy 透鏡負責」（彙整三個月紀錄、分段整理、標出變化附來源）；右「督導負責」（對照原始紀錄核對、依專業評估決定訪視重點與照顧計畫、i照護 可在報告下方填意見回饋）；手機版單欄 |
| S6 使用額度 | Section Tag「使用額度」、H2「每位督導每月 100 次／Jubo 居服、i照護 居服系統都能用」；淺色卡片流程 `amy-usage_flow`（`2c075fae-b5d6-8af7-7410-fdb267772acd`）：左邊兩張系統卡（Jubo 居服系統、i照護 居服系統，各附入口縮圖；「已內建」標籤已移除）以括號連線到右邊的額度卡（大字 100 次／月、流動漸層刻度條 0→100、「每月 1 日重新計算」、三個說明膠囊）。整組卡片縮小（流程最寬 60rem、數字 5rem）；刻度條是平面細條（高 0.75rem、無陰影、無波紋與高光），accent 青→announce 紫漸層緩慢流動：刻度條內新增流動層 `amy-usage_gauge-flow`（`2030cc00-c5e1-d730-67c1-71ef6be79b3a`，寬 200%），由 IX3 `i-4b398af4` 做 xPercent 0→−50 無限循環（6 秒、linear、進入畫面才播放，減少動態偏好時不播）。原本放 CSS keyframes 的 HtmlEmbed `e093a663-…` 已刪除（違反禁用 embed 畫版面規則）；「每位督導」標籤與三個膠囊改用 Tier A `section_tag` 規格（白底、25px 圓角、標籤陰影、無外框）。深色 `amy-quota_card` 已移除；舊三張卡 `amy-lens_price-grid` 已刪除 |
| S7 FAQ | Section Tag「FAQ」（第三輪新增）；依使用者回饋改回置中單欄（標題置中、問答在下），移除 `is-amy-faq`、`is-amy-left` combo。8 題：兩套入口、AI 可能出錯需核對（Q2 補 i照護 意見回饋）、計次（Q3：當天報告直接打開不計次，按「重新產製」再計 1 次，歷史紀錄可回看）、開通免申請（已開啟）、額度用完（Q7 補 i照護「額度使用明細」）、教學與說明會（說明會資訊公告在 i照護 系統內，不寫日期）。Q4 改為「Amy 透鏡負責整理資料，評估、判斷與照顧計畫仍由督導決定」；Q5 改為權限說明並加連結到「資安與隱私」頁 /security；CTA Section → /login |
| SEO | title「Amy 透鏡｜居服督導 AI 訪前重點整理｜Jubo 智齡科技」；description 與 OG 已改為雙系統版本 |

## 已驗證

- 全文讀回：無價格（$300／$650／$1,000、方案、點數）、無語音填表內容、無「督導訪視」字樣、無說明會日期、無「12 個月」。
- 頁面 JSON-LD（Page settings 的 schema markup）：移除 SoftwareApplication 的 $300／$650／$1,000 offers 與舊 FAQ（一天只計一次、免費體驗、點數過期、大量購買）；FAQPage 改成和頁面上 8 題 FAQ 逐字一致；讀回確認（lastUpdated 2026-12-14T06:17:20Z）。Q4／Q5 改寫後再次同步（lastUpdated 2026-12-14T06:36:22Z）。
- 所有 CTA 連到 /login（Page ID `6a99351569935637f1888b69`）。
- 未改共用 Component 定義、既有 class、變數或站點程式碼；版面調整都用本頁新增的 class 或掛在共用 class 上的 combo（清單見 deployment.md）。
- 段落間距：S3、S4、S5、S5b、S6、S7 的 padding 區塊加 combo `is-amy-tight`（5.5／4.5／3.5rem），原本是 `padding-section-large` 的變數值（medium 6rem、small 4rem）。
- 第三輪（官網規範檢查，2026-12-14）：本頁 `amy-usage_*`、`amy-review_*`、`amy-lens_*` class 裡寫死的顏色改綁站點 Variables（primary/accent、Ocean、tag-text，neutral/black、black-60、white、bg-grey、line，gradient/teal、purple、announce-bar-purple），避開 `teal`／`ink`／`muted`／`jbc-*` 舊 token；膠囊與標籤（`amy-usage_chip`、`amy-usage_pill`、`amy-review_label`）統一用 `section_tag` 規格（tag-text、1rem／145%、白底、25px 圓角、標籤陰影）；`amy-usage_scale` 字級 0.8125 → 0.875rem。以 `get_styles` 讀回確認綁定為 `@var_variable-…`。

## 未驗證／待確認

- Hero 浮動圖位置：用正式站 HTML 注入同一組 CSS，在 1024／1280／1440／1920 量過，圖與 H1 文字至少相隔 33px、無水平捲軸；IX3 捲動移出（`i-7feac3b9`）只讀回設定，要在 Designer Preview 或 staging 確認實際效果。
- 刻度條動畫改成原生流動層＋IX3 `i-4b398af4`，只讀回設定，要在 Designer Preview 或 staging 確認流動速度與循環接縫。
- 六個新增 Section Tag 與 Variables 改綁只讀回結構與樣式，未在 Designer 截圖。
- S4 步驟動畫已寫入 Designer，只讀回結構與 IX3 設定。已驗證：GSAP 依 IX3 payload 跑三輪、每 100ms 比對，誤差 0；同一段 HTML／CSS 套站上 CSS 在 1440／991／390 截圖，舞台不出卡片、左欄無裁切（未載入站上字型）。2026-12-14 發布 staging 後用 Playwright 開 staging 實測（1440／390，載入站上字型）：兩張卡都會在捲到時播放、h3 斷行平均、無頁面錯誤；手機版動畫畫面縮小，畫面內文字偏小（與安心寶頁相同做法），待 Terris 判斷。

- 新增段落、FAQ 與 S5 卡片也只讀回結構，未在 Designer 截圖，發布前需在 Designer 或 staging 目視檢查一次。
- 「每月 1 日重新計算」「產生失敗不計次」來自 PPT 與手冊摘要，未經產品再次確認。
- 已確認（使用者 2026-12-14）：Jubo 居服系統的 Amy 也是每位督導每月 100 次；額度按月計算；當天報告不用重新產生（對照 12/11 會議逐字稿）。
- 所有新圖是依使用者提供的原圖、PPT 與 Figma 重繪的示意畫面（標「示意畫面」），機構、個案姓名與內容皆為虛構；原圖中的付費橫幅、註解、真實機構名稱與電話都沒有出現。
- 管理端「使用統計」「回饋分析」畫面刻意不用：12/11 會議說明只有 Jubo 後台看得到，且含 token 成本與真實機構名稱。
