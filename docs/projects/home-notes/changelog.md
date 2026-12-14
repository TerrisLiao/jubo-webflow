# 歷程

## 2026-12-14：Terris 驗收 staging；首頁資安區上移（Designer，未發布）

1. Terris：首頁與客戶故事頁在 staging 都沒問題。這不是 production 授權。
2. Terris：把首頁資安卡片往上移，放在產品區塊（`section_tab`，`#home-platform`，照護管理系統／Jubo AI 切換）下面，讓產品相關的內容集中。
3. 移動前檢查：Slater 程式以 `#home-platform`、`#home-big-text`、`[data-tabs-trigger]` 加 IntersectionObserver 觸發，不依賴區塊順序，也沒有引用資安區；`section_home-security`、`section_tab`、`section_big-text` 都沒有背景色，移動後不會出現色塊接縫；資安區的 IX3 以元素為目標，移動不影響。
4. `move_element`：`section_home-security`（`09443b2e-ec9e-3a43-1d47-474ad19d7547`）移到 `section_tab`（`4209bbdd-8cdf-a57c-0764-23f25a2ca545`）之後。讀回順序：…`section_client-logo` → `section_tab` → `section_home-security` → `section_big-text` → …→ `section_home-notes` → `section_faq`。沒有修改任何 class、Component 或 interaction。
5. 預覽：用 staging 首頁 HTML 在載入前把資安區搬到新位置，以 Playwright 看 1440／900／390。桌機與平板：產品卡片 → 資安卡 → 大字跑馬燈，間距正常；夥伴回饋接 FAQ 沒有接縫；無溢出、無 JS 錯誤。
6. 既有狀況（未改）：手機（≤479）`section_tab` 的內容是隱藏的，只剩上下 padding 約 96px；手機上資安卡會直接接在投資人 logo 之後。
7. 未發布（staging、production 皆未）。

## 2026-12-14：staging 發布（首頁夥伴回饋區、客戶故事頁方案 E）

1. Terris：「改完之後可以上到staging」。只授權 staging。
2. 發布前盤點：站台 07:34:58 UTC 已有一次 staging 發布（不是本分支 agent 執行）；之後修改的非草稿頁只有 `amy`（07:49 UTC）與 `customer-success-stories`（07:51 UTC）。草稿頁不會發布。
3. 07:53:55 UTC 整站發布到 webflow.io 子網域（`customDomains: []`、`publishToWebflowSubdomain: true`）。發布後兩個正式網域的 `lastPublished` 仍是 2026-12-10 09:38 UTC，production 客戶故事頁 HTML 沒有新分頁。
4. Playwright 在 staging 驗收首頁與客戶故事頁，結果見[現況](current-state.md)。Webflow Tabs、白色玻璃目前分頁、`#partner-feedback`、藍底按鈕、三種寬度版面都正常；首頁兩排移動、IX3 進場與 hover 有執行。
5. 發現：智齡故事第一列比其他列高 27px（一篇標題三行）。每列內等高，列與列之間不同；未改，列入待辦給 Terris 決定。
6. production 未發布。

## 2026-12-14：客戶故事頁改版方案 E（Designer；同日上 staging）

設計：
1. Terris 不喜歡第一版卡片牆截圖，要求參考 Mobbin 的 SaaS／AI 公司版面。本機做了 A、B、C 三案，Terris 偏好 Replit 那種帶漸層的質感、B 案大小混排的社群感，但 C 案要柔和、完整故事仍是重點。
2. D 案（柔和社群牆）後，Terris 修正方向：以完整故事為主；封面不能跑版、破圖；用 switch 切到小紙條；小紙條先不做篩選。做成 E 案。
3. Terris 貼回頁首原文案，指示不要任意刪除、先不做篩選、可以做到頁面上。A–E 預覽只在 agent 暫存區，未進 repo、未進 Webflow。

施工（`/customer-success-stories`，page `6a1cd470a75f99c148ea2cfe`）：
4. 施工前確認該頁最後修改日 2026-10-21，沒有人同時在改；頁面 JSON-LD 在頁面設定，不受版面調整影響。
5. 頁首：新建 `customer-story_header`，把原 `section-header_wrapper`（加 combo `is-align-left.is-compact`）與「我想分享故事」按鈕搬進去。標籤、H1、兩段說明為原元素，文字未動。
6. 建 Webflow Tabs（兩個分頁，第三個預設分頁已刪），把原 CMS 列表整個搬進第一個分頁；列表設定讀回不變。列表、項目、卡片、封面框、封面、標題區、標題各加 combo；本元素拿掉 `is-2col`。
7. 每張卡片在封面框內加一張綁 CMS 封面欄位的模糊底圖（先建 Image 再用 `set_settings` 綁 `assetId`；建立時直接綁會回「不在 CMS context」），標題區加「閱讀完整故事 →」。
8. 刪除清空後的 `_2col-sticky_component`。
9. 第二分頁：一行說明＋ 14 則首頁卡片（與首頁同 class，加 combo `home-notes_item.is-grid`）。從首頁讀回內容產生，客戶資料只在 agent 暫存區；讀回 14 則文字與首頁一致，沒有產生重複 class。
10. HtmlEmbed：大卡節奏、分頁目前狀態、`#partner-feedback` 深層連結。深層連結的點擊延到下一個 tick，避免早於 Webflow Tabs 初始化。
11. 新增 10 個 base class、9 個 combo，清單見[規劃 §0](reference/夥伴回饋牆與客戶故事頁整合_規劃.md)。沒有修改共用 Component、Variable 或既有 class。

驗證：
12. Data API 讀回結構、class、文字、CMS 綁定、Embed code。
13. Designer 截圖工具（`element_snapshot_tool`、`designer_tool`）逾時，推測 Designer 沒有開著；改用本機重建：以 production 頁面 HTML 套上依 Designer 設定手寫的 CSS 與同一段 Embed。桌機 1440、平板 900、手機 390 版面正確、無溢出、無 JS 錯誤；封面 24 張全部載入且完整顯示。
14. 已發布的 `webflow.js` 不含 Tabs 模組（全站之前沒有用 Tabs），本機預覽加了模擬 Tabs 的小程式才能測切換與深層連結；正式切換要在 Preview 或發布後確認。
15. 未 Publish（staging、production 皆未）。

第二輪（同日，Terris 看過截圖）：
16. Terris：切換按鈕用玻璃；每個客戶成功故事是同一層級、同樣大小，只有小卡（夥伴回饋）有大有小。
17. Designer 截圖這次成功一次：分頁列在畫布上顯示 Webflow 預設灰底，證實 Embed 裡的目前分頁樣式不會出現在 Designer 畫布。
18. 分頁列改玻璃：`customer-story_tab-menu` 改成與 Glass Button（`glass-element.is-cta`）相同的半透明灰、背景模糊、左上白色細邊；目前分頁改為白色玻璃（樣式取自站上「回到頂部」玻璃按鈕的漸層），寫在 Embed。
19. 完整故事改成一般三欄：`is-story-mosaic` 改名 `is-story-grid`、改 3 欄；刪除 `news-content_list-item.is-story`（從元素拿掉後刪除 combo）；Embed 刪掉 nth-child 大卡規則。
20. 夥伴回饋：`customer-story_notes` 加 `grid-auto-flow: row dense`；新增 `home-notes_item.is-grid.is-featured`、`home-notes_bubble.is-featured`、`home-notes_text.is-featured`，套在 4 則；14 則重新排序（只動本頁，首頁不受影響）。放大卡加 `text-wrap: pretty`，避免最後一行只剩一兩個字。
21. 讀回全部樣式（含平板、手機斷點）與 Embed code；本機預覽重測三種寬度。改完後 Designer 截圖再次逾時。未 Publish。

第三輪（同日）：
22. Terris：「完整故事」換成「智齡故事」；「我想分享故事」改到文字底下、換成藍底按鈕。
23. 分頁文字改為「智齡故事」（`data-cs-tab="stories"` 不變，深層連結程式不受影響）。
24. 查站上的按鈕：Glass Button 只有 Base 與 On Dark 兩個變體，On Dark 是深色背景用的半透明白字；藍底按鈕是 CTA Button Component（首頁 hero 同款，`cta-button`，`#00b2c0` 底白字）。首頁 hero 就是把它直接放在 `section-header_wrapper` 的說明段落之後，本頁照做，間距沿用該容器的 row-gap。
25. 新增 CTA Button instance（`304bfab3-380e-8cee-6d6c-c51b55fefb9c`），Text「我想分享故事」、Link 原 MS Forms 網址、新分頁開啟；刪除原 Glass Button instance。讀回 prop 值正確。
26. 本機預覽：桌機按鈕在說明文字下方 24px、164×50；平板、手機 144×40；三種寬度無溢出、無 JS 錯誤。
27. 發現既有問題：CTA Button Component 根元素帶 `aria-label="staggering button"`，會蓋掉按鈕文字的無障礙名稱；全站 53 個 instance 都受影響，未改，列入待辦。未 Publish。

## 2026-12-14：搬進正式首頁（Designer；同日上 staging）

Terris：首頁草稿頁的夥伴回饋區已確定可上線，搬進正式首頁，搬之前檢查有沒有未解決的問題。

上線前檢查：
1. 讀 Git 與 Webflow。home-notes 文件只在未合併的 `claude/wizardly-euler-pkb3in`（另有整合分支 `claude/intelligent-heisenberg-jdd14j` 內容相同）；本分支 fast-forward 合併前者。
2. 草稿頁讀回：14 則卡片、Embed code 與 repo 的 `home-notes-embed.html` 相同（去掉註解與縮排）。
3. ISO/IEC 29191 徽章：production 與 staging 首頁都已有，原 P0 待辦已過時。
4. 已發布 CSS（production `2e089b1f8`、staging `5170540c9`）已含全部 `home-notes_*` class；`mask-image` 帶 `-webkit-` 前綴輸出。原「未驗證」一項解決。
5. production 與 staging 首頁 HTML 只差圖片 `sizes` 與 CSS hash，首頁沒有其他待上線的內容差異。
6. 發布範圍：非 Enterprise，不能單頁發布。正式網域最後發布 2026-12-10 09:38 UTC、staging 2026-12-11 06:09 UTC；之後有修改的頁面：`customer-event`、`amy`（12-14）、正式首頁（12-11）。整站發布會一起帶上。
7. Playwright 在 production 首頁注入本區：桌機 1440、手機 iPhone 13 都無溢出、無新增 console 錯誤，兩排反向移動，手機改 scroll-snap，字型 JuboFont。頁面原本就有的 GTM、Cloudflare 請求被 agent 代理擋下，與本區無關。
8. 無障礙：功能名對比 4.04:1（低於 AA）、沒有可見暫停按鈕。屬設計決定，只列出。
9. Slater 選擇器（`custom-code/slater-selectors.md`）沒有任何 `home-notes` 相關項目，不衝突。

搬移：
10. 從草稿頁區塊樹產生 HTML（含客戶資料，只放 agent 暫存區），在正式首頁 `section_cases-slider` 之後以 `data_whtml_builder` 重建；未帶 css，沒有新增或修改 class。
11. 以 `data_element_builder` 建 HtmlEmbed（`8ca2c382-17e0-346e-151b-af2bda335a53`），讀回 code 與草稿頁相同。
12. 讀回比對正式首頁與草稿頁：型別、class、屬性、標籤、標題層級、文字 0 差異（各 71 個文字節點、1 個 Embed）。
13. IX3：新建 `i-a2c98656`（進場）、`i-205b1e3d`（漸層漂移），目標改為正式首頁 element；`i-3516cd82`（hover，class 目標）scope 加入正式首頁。
14. 未 Publish（staging、production 皆未）。草稿頁與其 interaction 保留，待 Terris 確認後刪除。

證言更新：
15. Terris 貼上 CS 故事表最新版（2026Q4）。草稿上的 14 則都出自這份表，內容仍相符。其餘新列只有 1 則適合做卡片（住宿型機構主任，行政・公文作業等三項功能），需客戶同意具名與機構正式名稱後再加；其他列是 CS 導入紀錄、功能需求或客服說明，沒有客戶原話，不適合。客戶姓名與機構名不記在 repo。

卡片牆與張數：
16. Terris 詢問是否另做卡片牆（可篩選、一張張看）。參考 Mobbin（Contra、Retool、Tripadvisor 等）與「客戶見面會」頁，做了本機預覽：見面會風格開場、機構類型＋功能主題篩選（含各選項數量、網址記住篩選）、首頁同款卡片。Terris 先說不做，同日改為保留，要求規劃放置位置、首頁卡片管理方式、與客戶故事頁的整合。預覽未進 Webflow、未進 repo。
17. 建議首頁維持 12–14 則（見 [待辦](tasks.md) 張數原則）。
18. 寫[夥伴回饋牆與客戶故事頁整合規劃](reference/夥伴回饋牆與客戶故事頁整合_規劃.md)：併入 `/customer-success-stories`、新建「夥伴回饋」CMS、首頁改由 CMS 開關決定、機構類型沿用「產品類別」集合。依 Terris 指示頁首改為簡潔版。讀回客戶成功案例集合欄位（含 `Pin on Slider`、`Slider Sorting Order`、`category` → 產品類別）與該頁結構（`_2col-sticky_*` ＋ `news-content_list is-2col`，24 篇）作為依據。

## 2026-11-11

1. 讀 CS 故事收集表（2025Q2–2026Q4，約 114 則）。2026 年 60 則分級：A 41、B 9、C 10。
2. 用 Mobbin 找參考；Terris 選定 Wispr Flow（卡片與標題）、Contra（篩選）、Clay（首頁節錄＋完整牆）。
3. 本機預覽 v1（彩色標籤、傾斜弧線）被退；v2 簡化後 Terris 認可排版，要求加動畫、融合玻璃卡片、做進 Webflow。
4. Webflow：`create_branch` 回 403（非 Enterprise）。改建草稿頁 `/home-notes-draft`（複製首頁）。
5. `data_whtml_builder` 建區塊外殼與全部 class，再建走帶與 14 張卡片；讀回逐張核對引言、署名、機構、功能，全部相符。
6. 程式第一次用 whtml 放 `<script>`，Webflow 存成空的 div（script 被濾掉），已移除。改用 `data_element_builder` 建 `HtmlEmbed` 並帶 `settings: code`，讀回確認整段程式存在。
7. 建三個 IX3 interaction。hover 第一次因 `triggerMetadata` 帶 `null` 欄位被拒，只留 `role` 後成功。
8. 本輪未 Publish，未動正式首頁。

第二輪（同日，Terris 看過草稿頁後的回饋）：

9. 背景改成五團漸層各自漂移，做法與色系取自資安頁 hero 的 `security-hero_blob`（原本是單一靜態光暈整塊漂移）。沒有套 `blur()` 濾鏡，只動 transform。
10. 底部玻璃重做：原本是一條有白色硬邊的直條紋帶，Terris 認為醜。改成較細的直條紋毛玻璃（`blur(16px) saturate(1.35)`，取自 `security-hero_glass`），上緣用 `mask-image` 淡入，加高到 5rem；卡片高度與下方留白各加 1rem 讓文字不被蓋到。
11. 移除「2026 Q4・本季新增 14 則」那一行與兩個不再使用的 class。
12. Terris 問卡片能不能點進下一層：目前不能，卡片不是連結，也沒有詳細頁。

第三輪（同日）：

13. Terris 回報成功故事與本區之間有一條交界線。原因：`section_cases-slider` 有 `neutral/white-30` 底色，`section_home-notes` 原本透明。已把 `section_home-notes` 的 background-color 綁到同一個 Variable（`variable-a8daff70-…`），讀回確認。交界線改落在本區與資安卡之間，與正式首頁原本「成功故事→資安卡」的交界相同。
14. Terris 要求重新構想版面變化與文案；本輪只提方案，尚未改動。

第四輪（同日）：

15. Terris 選定：標籤「夥伴回饋」、版面 A（對話泡泡）、標題「智齡夥伴真心話／全台長照夥伴的使用心得」，說明不提家數。
16. 本機預覽 v5（泡泡兩排）→ Terris：氛圍好但太密。v6 拉開間距（左右 5rem、兩排間 2.5rem）、字放大（引言 1.125rem）、泡泡加寬讓引言維持兩行、系統名縮短、速度降到每秒 20px。
17. Terris 指示直接做到 Webflow。草稿頁上：刪除舊區塊、三個舊 interaction、全部舊 class（41 個，含 combo），以同一份 css 重建新版；兩排各 7 則；新 HtmlEmbed；三個新 interaction。寫入後逐則讀回 14 則引言與署名，全部相符。
18. 大玻璃卡、底部玻璃帶、弧線、頭像疊排與人數列在這個版面都不存在了。

第五輪（同日）：

19. Terris 回報中間仍有格線。把區塊插進正式首頁實際截圖後找到兩個原因：(a) 背景光暈的徑向遮罩在區塊上緣仍有約三成不透明，被 `overflow: hidden` 硬切；(b) 本區有 30% 白底、下方資安卡那段沒有。修正：遮罩改為上下線性淡出；底色改成 `background-image` 由 30% 白往下淡到透明（移除 background-color）。
20. 人物資訊收進卡片、加引號：`home-notes_bubble` 改為直排卡片（引號 → 引言 → 細線 → 頭像與署名），同排等高、固定寬 24rem；新增 `home-notes_quote-mark`（Georgia「“」青→紫漸層）與 `home-notes_text`。刪除兩排後重建，逐則讀回 14 則引言與署名，全部相符。
21. whtml 把 `font-family` 截成 `Georgia`，已用 style API 補回 `Georgia, "Times New Roman", serif`。
22. 進場動畫：原「署名列上浮」改為「引號依序跳出」。

第六輪（同日）：

23. Terris：交界線已消失；卡片間隔太大；機構名＋系統別＋功能名資訊太多，首頁不顯示系統別。
24. 卡片左右間距 5rem → 2rem、兩排間距 2.5rem → 2rem。
25. 移除系統別：重建兩排，`home-notes_from` 只放功能名（深青、粗體）；刪除 `home-notes_from-sep`、`home-notes_from-feature`。逐則讀回 14 則引言、署名、功能，全部相符。
26. 引號改用 SVG：Terris 的 Designer 截圖中「“」字型引號相對引言向右偏約 55px，原因未確認（推測與字型或文字裁切有關）。改成 `background-image` data URI 的漸層 SVG，固定 2rem × 1.5rem、靠左，不再依賴字型；元素內不留文字。

第七輪（同日）：

27. Terris：功能名移到卡片右上角、顏色淡一點；姓名與機構留在下方。重建兩排：新增 `home-notes_card-top`（引號＋功能名同列）；`home-notes_from` 改為 `primary/tag-text`、一般字重、靠右；`home-notes_org` 改為固定換行。逐則讀回 14 則，全部相符。
28. 產出「首頁夥伴回饋_證言上架確認表.xlsx」給 CS 顧問向客戶確認授權：14 則依網站順序，附顧問原始紀錄、需特別確認事項、同意與否下拉選單。檔案含客戶姓名，不進 repo，交給 Terris 保存。

第八輪（同日）：首頁資安卡片新增 ISO/IEC 29191（不屬於夥伴回饋區，順手記在這裡）

29. Terris：新取得 ISO/IEC 29191，徽章要和現有 ISO 徽章完全一樣，只改數字。
30. 以 `jubo-cert-iso-27001-slate-v3.webp`（293×360、透明底、單色約 #49525E）為底：保留上方地球與「ISO」，數字列（第 280–339 列）清空後重畫「29191」。字型用 Liberation Sans Bold，比對現有數字字形最接近；字高、字寬比例、置中位置都依 27001 量測值。用同方法重畫「27001」比對原圖，數字列平均 alpha 誤差約 3.4／255。
31. 上傳為 asset `6af471398e5b13707f905cc1`（`jubo-cert-iso-29191-slate-v3.webp`），CDN 回 200。
32. **正式首頁**（page `69ec2b03daa2e79f1da8772e`）資安卡片 logo 列：在 ISO 13485 之後新增 Image `51f5ef32-28b6-cace-289e-3bf4a7ef85d5`，class `home-security_logo` + `is-badge`，alt「ISO/IEC 29191」。草稿頁同位置也加了一張（`067819e5-17dc-c919-77fa-0b7a7c32de3d`）。
33. 用 Playwright 在正式首頁注入同一張圖量測：1280／1440／1920 寬下 logo 列都沒有溢出（最後一個 logo 右緣等於容器右緣）；手機 390 寬會換成三列。未 Publish。
34. Terris 授權先放 staging：只發布 webflow.io 子網域（`customDomains: []`），正式網域未動。發布前確認草稿頁 `draft: true` 會被排除；發布後 `/home-notes-draft` 在 staging 回 404，首頁 logo 列出現 ISO/IEC 29191。
35. 2026-11-12：Terris 把確認表放到自己的 OneDrive（「官網客戶回饋卡片_資訊確認表.xlsx」，14 則）。依同格式擴充成 2026 全年版：首頁 14 則＋卡片牆預備 36 則（A 27、B 9），另一頁列 10 則暫不上架（C 級）及原因；新增放置位置、季度、分級、職務分類欄。Microsoft 365 連線只有讀取權限，無法直接寫入 OneDrive，改傳檔案由 Terris 覆蓋。檔案含客戶姓名，不進 repo。

工具筆記：
- whtml 會丟掉 `<script>`；Embed 要用 element builder 的 `HtmlEmbed` ＋ `settings: [{key: "code", static_text}]`。
- whtml 的 css 支援 `var(--…)` 並綁成 Variable；`border`、`padding`、`border-radius` 簡寫會被展開。
- whtml 會壓掉部分空白（`40%at`、`0-0.5rem`），仍是合法 CSS。
- `query_styles` 的單段 `name_path` 不會回傳 combo，要用兩段查。
- whtml 裡沒有對應 css 規則的新 class 不會被建立，元素會變成無 class（本區塊人數列的文字容器即是，無樣式需求，保留）。
- 一次送 40 個 `remove_style` 會讓工具逾時（60 秒），但伺服器端實際已全部刪完；逾時後先查現況，不要直接重送。
- whtml 裡沒有 css 規則的 combo（例如 `is-reverse`）不會被建立；需要狀態標記時用 data 屬性。
- JSON 參數可以直接寫中文，不需要 \\u 跳脫。
