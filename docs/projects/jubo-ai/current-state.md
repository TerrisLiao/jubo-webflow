# 現況

- 文件更新：2026-12-15（Asia/Taipei）。
- **現行：Jubo AI 頁影片敘事版，「Jubo 青」配色（2026-12-15 已寫入 Webflow Designer 的 Draft，未發布）**。Terris 看過預覽後同意這個方向，並要求三件事：Jubo AI 標誌不能當 eyebrow；球與動畫呈現的顏色改成 Jubo 的顏色，並給幾個配色選項；先做到 Webflow 上。來源 [`custom-code/jubo-ai-hub/`](../../../custom-code/jubo-ai-hub/README.md)。

| 層次 | 狀態 |
|---|---|
| Git | 分支 `claude/inspiring-cori-j63698`；頁面原始碼、配色腳本、Webflow Assets 清單、驗收腳本與文件已推送；未開 PR。影格與靜態圖是建置產物，不在 repo |
| 本機預覽 | 完成；`tools/verify-jubo-ai-hub.js` 十項通過（影格由 Webflow CDN 提供、`motion.js` 由 jsDelivr 提供的版本） |
| Webflow Assets | 234 個檔案（227 張影格＋7 張靜態圖，Jubo 青）已上傳到根目錄；全部抓回比對，MD5 與本機相同。沒有建資料夾 |
| Webflow Designer | Draft `/ai/jubo-ai-v2` **已改為影片敘事版**：前一版 Hub 的元素已移除；三個新段落、兩個 Collection List 與綁定、head／footer 程式碼、三個 IX3 都已寫入並讀回。**畫布沒有人目視過** |
| Webflow CMS | 未變更：「AI 功能」11 筆，全部 Draft |
| staging／production | **未發布**；正式 `/ai/jubo-ai` 未動 |

- 頁面順序：影片段（桌機釘住，五個場景：首屏 → 開場白逐字亮起 → 我們收集哪些資料 → 資料變成什麼 → 產出交給人員確認）→ 「實際有哪些產品」（CMS 產品目錄）→ 原頁的 Jubo AI Suite、N-Copilot、「同樣是 AI，Jubo 特別在哪？」→ 最新進展（CMS）→ CTA → Footer。
- 首屏最上面是文字標籤「Jubo AI」（站上的 `section_tag`），不再放標誌。
- 配色：球的影格用 `grade.py` 把原本的淡紫重新對應成 Jubo 青；天空改用 `--primary--accent`、`--gradient--blue`、`--gradient--light-teal`。另外做了五組供選（官網青藍紫、青＋粉、珍珠白、晨光、原始淡紫），比較圖已交給 Terris；各組的天空設定記在資料夾 README「配色」。
- 影格：放在 Webflow Assets。每個檔案的網址帶各自的 id，所以頁尾程式碼先放一份影格清單（`window.JUBO_AI_ORB`），`motion.js` 依清單載入；清單在 `custom-code/jubo-ai-hub/webflow-assets.json`。
- Draft 的結構：`all-sections-wrapper` 內依序是影片段、產品段、`section_tab`（`#ai-suite`）、兩個 `section_product-features`（`#ai-copilot`、`#ai-why`）、最新進展、CTA Section、Footer。隱藏的 legacy archive 留著原首屏、原卡片段（十個圖示已搬到新的玻璃卡上）、只存在於 Draft 的 trust 段與外層 Footer。
- 驗收（2026-12-15）：
  - 本機預覽（影格來自 Webflow CDN、`motion.js` 來自 jsDelivr `947a260`＋SRI）：`tools/verify-jubo-ai-hub.js` 十項全過。第一次執行時有一項因第三方腳本（Finsweet Attributes）在本機檔案來源下被 CORS 擋下而出現 console 錯誤，重跑兩次都沒有再出現。
  - Webflow 讀回：95 個樣式選擇器、730 條宣告與 `page.css` 比對，差異只有 Webflow 的等義改寫，以及漸層裡的 `var()` 被換成色碼（已在 head 程式碼用變數補回）；head、footer 與建置輸出逐字相同；三個 IX3 與 `ix3.json` 相同；段落順序、十個圖示、七張圖的 Asset、三個錨點 id 都讀回確認。
- **還沒驗證的**：Designer 畫布與預覽的實際樣子；Collection List 在 Webflow 的實際輸出（CMS 項目是 Draft，發布前清單是空的）；IX3 在 Webflow 的播放；影格在一般網路與手機上的載入時間；真機與 Safari 的效能。
- 預覽的限制：導覽列、頁尾、站上 CSS 與原頁四段取自已發布頁面的原始碼；兩個 Collection List 由種子資料模擬；IX3 由預覽內的模擬器播放。
- 既有問題（不是這次造成的）：正式 `/ai/jubo-ai` 在 390 寬手機上，Jubo AI Suite 段只有約 96px 高、分頁內容沒有顯示；新版沿用同一段，手機上也一樣。未動共用 class，已列入待辦。
- Draft 上留下的東西：前一版 Hub 的約 130 個 `jubo-ai-hub_*` 樣式已沒有元素使用（同名的 15 個已刪掉重建）；Assets 根目錄多了 234 個 `jubo-ai-orb-teal-*` 檔案。
- 待 Terris 決定：選哪一組配色（選定後可用 Blender 以該配色重算，並重新上傳影格）；Assets 要不要建資料夾收納（資料夾建了不能用 API 刪）；在 Designer 預覽看過後是否發布到 staging。
- 其他待確認：各產品線確認 11 筆功能；「自家訓練」可對外說到哪。

## 標誌動畫與動畫技能（2026-12-15，只在 Git）

- `custom-code/brand/jubo-ai/logo-motion.*`：把星芒標誌拆成上翼、下翼、負形星芒、四角星與字標逐字，做成進場、待機、思考、回答四個狀態。示範頁 `logo-motion.html`。字標暫用 N.Copilot。**沒有放進任何 Webflow 頁面。**
- `.claude/skills/` 新增 5 個第三方動畫技能與自寫的 `motion-jubo-context`（見 `ATTRIBUTION.md`）。
- Terris 不喜歡上面的平面向量標誌動畫。改用 Blender 算圖做出玻璃泡泡思考球（12 秒）與標誌收尾段（4 秒），來源 `custom-code/brand/jubo-ai/blender/`；另有可即時互動的 WebGL 版 `custom-code/jubo-ai-hub/orb.js`。兩者都只在本機，待 Terris 回饋。
- 新版頁面（影片敘事版）用的是 Blender 版的影格，已寫入 Draft；見本頁最上方。

## 前一版：Jubo AI Hub（2026-12-14，已於 2026-12-15 由 Terris 退回；同日已從 Draft 移除）

- 2026-12-14 Terris 採用 Hub 架構，指定「Jubo AI」橫式標誌，授權新開 CMS 並覆蓋現有 Draft。以下是當時的狀態紀錄。

| 層次 | 狀態 |
|---|---|
| Git | 分支 `claude/inspiring-cori-j63698`；頁面原始碼、品牌星芒幾何、驗收腳本與文件已推送；未開 PR |
| Webflow Designer | Draft `/ai/jubo-ai-v2`（`6a8e58aec01bc6cda7004324`）已覆蓋為 Hub：Navbar → `jubo-ai-hub_component`（8 個 section）→ 既有隱藏 legacy-archive → Footer。head、footer（jsDelivr `9593db8`＋SRI）、3 個 IX3、兩個 Collection List 與綁定皆讀回。**畫布未目視** |
| Webflow CMS | 新 Collection「AI 功能」（`6b1fa17798f199ab3627c5b7`，slug `ai-features`）；11 筆，全部 Draft、未發布 |
| staging | **未發布** |
| production | **未發布**；正式 `/ai/jubo-ai` 未動 |

- 頁面內容：首屏星芒層次構圖（WebGL）與「Jubo AI」橫式標誌 → 捲動潛入星芒，四句敘事（原生整合／同一套技術／資料是 AI 的地基／我們的原則）→ 示意操作「按一下 → AI 正在思考 → 文字結果 → 人員確認」→ 為什麼不一樣 → AI 功能目錄（CMS，依產品線篩選）→ 旗艦應用 → 最新上線（CMS）→ 資安與隱私 → 結尾 CTA（Aurora＋白色星芒）。
- 驗收：`tools/verify-jubo-ai-hub.js` 八種情境全部通過（1440×900 釘選與 WebGL、1366×657、820×1180、390×844、360×640、減少動態、無 WebGL、無 JavaScript）。這是本機預覽：導覽列、頁尾與站上 CSS／GSAP 取自已發布頁面，IX3 由模擬器播放，兩個 Collection List 由種子資料模擬 Webflow 的輸出，WebGL 為軟體繪製。
- Webflow 讀回：8 個 section 共 524 個節點的文字、class、屬性與 SVG 路徑和原始碼一致；128 個 class 選取器 963 條宣告一致；jsDelivr 上的 `motion.js` 與 repo 逐位元組相同。
- **還沒驗證的**：Designer 畫布與預覽的實際畫面；Collection List 在 Webflow 上的實際輸出（日期格式、空欄位的 class、沒填日期的項目排在哪）；IX3 在 Webflow 上的實際播放；真機效能。這些要有人在 Designer 預覽或發布到 staging 才看得到。
- 這次移除與移動的既有內容：舊版 `jubo-ai-film_component`（11 個場景）自 Draft 移除，原始碼仍在 `custom-code/jubo-ai-film/`；舊版結尾的 Glass Button（Component instance）移到 Hub 結尾，未改 Component 定義。舊版 3 個 IX3 改寫為 Hub 的 3 個（ID 不變）。`jubo-ai-film_*` class 留在樣式清單，沒有元素使用。
- 沒有動的：共用 Component 定義、utility class、Variables、站層級互動與自訂程式碼、Slater、正式頁、其他 Collection。
- 發布前要處理（細節在資料夾 README）：CMS 11 筆要和頁面一起發布；Collection 範本頁是空白的且不能設成 Draft，項目發布後 `/ai-features/<slug>` 會是公開空白頁，要先設計或設 noindex；頁面設定沒有改：內部標題仍是「Jubo AI（改版草稿・原生動態）」，SEO 標題與描述沿用前一版，發布前要檢查一次。
- 待確認：Terris 在 Designer 預覽目視；各產品線確認 11 筆功能的名稱、狀態與三個上線月份（Amy 2026-08、iBee 2026-07、品監 AI 潤飾 2026-07）；「自家訓練」可對外說到哪（確認前頁面不寫）；「約 33 萬」截至月份（沿用 v9 待確認項）；Teal Air／Aurora 是否建立 Variable。
- （同日稍早）Hub 架構提案與本機原型 `custom-code/poc/jubo-ai-hub-v12.html`；`tools/verify-jubo-ai-hub-v12.js` 通過。當時 Webflow 未操作。[提案](reference/架構改版提案_AI功能目錄與統一標誌_2026-12-14.md)

## 前一版：原生動態頁（2026-10-19 至 2026-10-31，已由 Hub 取代）

- **2026-10-31 產品畫面卡片**：資料、能力、Suite、Amy、iBee 改為原生卡片並重寫組裝動態；五個 section 已在 Webflow 替換並讀回，head 與 footer（`db02b60`＋SRI）已更新，**未 Publish**。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#11-2026-10-31五個場景改為產品畫面卡片)
- **2026-10-31 產品影片情境**：Amy 加入示意個案人物開場與逐段堆疊；N.Copilot 回答旁展開來源卡片並連線；點擊光帶擴散點陣漣漪；內容密集場景降低光帶強度。Webflow head 與 footer（`10cf693`＋SRI）已讀回，元素與 IX3 未變，**未 Publish**。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#10-2026-10-31帶入產品影片情境人物開場回答附來源點陣漣漪)
- **主視覺（前一版）**：長虹玻璃後的 S 形流動光帶（粉、藍、青），細密凹槽把光帶折射成階梯狀，無面板邊框；範圍取可見錨點的外框，在場景之間連續變形。footer 原固定在 `07e85d8`，2026-10-31 改為 `10cf693`。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#9-2026-10-28主視覺改為長虹玻璃後的-s-形光帶)
- （同日稍早，已取代）主視覺曾改為**光之花瓣**（WebGL 從共同根部長到各 `[data-fin]` 錨點；首屏直立花束、思考列在根部；白卡內粉彩光暈）。色調為青、天空、薄荷、蜜桃，無紫色、無圓球。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#8-2026-10-28主視覺由長虹玻璃改為光之花瓣)
- Webflow Draft `/ai/jubo-ai-v2`：head、footer（jsDelivr `c9d9086`＋SRI）、18 項 class 樣式更新、首屏提示文字皆已讀回；元素結構與 IX3 未變。**未 Publish**。
- 驗收：`tools/verify-jubo-ai-film.js` 全部通過；Designer 預覽與真機尚未驗證。

## 原生動態頁（2026-10-19）

- 文件更新：2026-10-19（Asia/Taipei）。
- **現行版本：原生動態頁**，來源 `custom-code/jubo-ai-film/`。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md)。故事、文案、配色同 v9–v11。
- Webflow：Draft `/ai/jubo-ai-v2`（`6a8e58aec01bc6cda7004324`）已依授權覆蓋：Navbar → 原生根元素（11 場景）→ 既有隱藏 legacy-archive → Footer；page head／footer code、3 個 IX3（`i-aaaf8f07`、`i-36b86400`、`i-266dec8e`）。footer 以 jsDelivr 固定 commit `4831e19`＋SRI 載入 `motion.js`。原 Codex v6 原生根元素與其 Three.js footer 已取代。**未 Publish**；`/jubo-ai-v3-preview` 與正式 `/ai/jubo-ai` 未動。
- 驗收：`tools/verify-jubo-ai-film.js` 桌機 scrub（10 pin）、短螢幕／手機 flow、減少動態、無 WebGL 皆通過；IX3 以本機模擬器執行、WebGL 為軟體繪製，Designer 預覽與真機尚未驗證。
- 待確認：Terris 在 Designer 預覽目視；v9 紀錄 §3 三項待核准文案；jsDelivr 長期承載與否；真機效能。

## v11 摘要（同日稍早）

- 文件更新：2026-10-19（Asia/Taipei）。
- **現行原型 v11**：`custom-code/poc/jubo-ai-agentic-v11.html`。[紀錄](reference/原型v11長虹玻璃思考光與技術圖_2026-10-19.md)。配色同 v10，故事、文案、互動同 v9。
- 主視覺：五片直立長虹玻璃鰭片（寬高、上下位置不同）浮在無邊界柔光上，無邊框、無圓角、無面板；技術圖為細曲線＋流動光點＋Lucide 漸層圖示；能力清單有漸層圖示。
- 配色（v10 起）：暖米白 `#F6F5F1` 底、近黑 700 字重、Jubo 青為唯一強調色；思考光只在 Hero、N.Copilot、結尾三處出現，色彩為青／天空／薄荷／沙色（v11 起不再有圓角面板）。無紫色、無漸層字。
- Webflow：（當時）Draft 仍為 v6，未更新、未 Publish。
- 待確認：Terris 對 v11 的目視審閱；v9 紀錄 §3 三項待核准文案；是否以 v11 替換 Draft；真機效能。

## v9 摘要（同日稍早）

- 文件更新：2026-10-19（Asia/Taipei）。
- **現行原型 v9**：`custom-code/poc/jubo-ai-agentic-v9.html`（分支 `claude/confident-ramanujan-fivatw`）。[故事線、文案來源、互動與驗收](reference/原型v9沉浸式中文敘事與驗收_2026-10-19.md)。
- 視覺：全螢幕長虹玻璃後的模糊漸層＝思考；沒有圓形；游標牽引光團、點擊漣漪、捲動越快光流越快；粗大中文標題（Noto Sans TC 900）。
- 故事：11 個場景、8 個桌機 pin；Amy／iBee 無外框；N.Copilot 先出現巨大標題再彈出對話框（三個情境按鈕）。
- 文案：繁體中文，改寫自現行 `/ai/jubo-ai` 與已查核的 `/security` 說法。待確認：「照護資料屬於每一家機構…受同一套資安防護」（資安窗口）、「約 33 萬」截至月份、「iBee 為 Jubo 第一個上線的 AI Agent」可否對外。
- Webflow：Draft 仍為 v6，未更新、未 Publish。
- 待確認：Terris 對 v9 的目視審閱；是否以 v9 替換 Draft；真機效能；正式原生做法與中文字體。

## v8 摘要（同日稍早）

- 文件更新：2026-10-19（Asia/Taipei）。
- **現行原型 v8**：`custom-code/poc/jubo-ai-agentic-v8.html`（分支 `claude/confident-ramanujan-fivatw`）。[場景、參考與驗收](reference/原型v8捲動體驗與驗收_2026-10-19.md)。
- 最新要求：主視覺＝長虹玻璃後流動的藍／紫／青綠光＋磨砂玻璃圓＋玻璃輸入列，循環且可互動；整頁為捲動觸發的 AI 體驗展示，少資訊、高科技感。參考圖另含 Verba 對話卡、Living Systems 玻璃面板、打字游標／黑底 chip／顆粒漸層球／曲線標籤的動態卡。
- 場景：Key visual → Every record（捲動逐字＋chips 選取）→ Understanding（chips 匯入玻璃圓）→ Capabilities（6 張循環動態卡）→ Applications（N.Copilot／Amy／iBee 示範）→ What if（捲動逐字）→ Close。桌機 4 個 GSAP pin；手機、矮視窗、reduced-motion 不 pin。
- 技術：單 Three.js canvas／draw call（長虹玻璃、玻璃圓、漣漪、顆粒）；GSAP 3.13＋ScrollTrigger 僅載入於隔離原型。DPR 桌機 ≤1.5、手機 ≤1.25。
- Webflow：Draft 仍為 v6，本輪未更新、未 Publish。
- 待確認：Terris 對 v8 的目視審閱；是否以 v8 替換 Draft；真機效能；正式原生做法（IX3 或站上 GSAP）。

## v7 摘要（同日稍早）

- 文件更新：2026-10-19（Asia/Taipei）。
- **現行原型 v7**：`custom-code/poc/jubo-ai-agentic-v7.html`（分支 `claude/confident-ramanujan-fivatw`，基底為 PR #24 head `e6a6c0e`）。[原規劃對照、章節與驗收](reference/原型v7依原規劃精修與驗收_2026-10-19.md)。
- 最新要求：Terris 認為 v6 Draft 很不好看，要求依 git 脈絡回到原先規劃精修。v7 恢復 v4 已確認的白底漸進顯色、glowing orb、磨砂／長虹玻璃，保留 v5 的置中逐幕揭露、獨立互動球體與 Jubo CTA，保留 v4 的資料 → 能力 → 應用架構與全英文。
- 視覺：官網 Poppins、內文 18px、標題 400 字重；一行漸層強調詞（Jubo 青 → 藍 → 紫，同 CTA 箭頭漸層）。光場隨章節增強，Understanding 章到達高峰並出現長虹折射，結尾淡回白底。
- 敘事：Hero → Statement → Foundation（5 類資料）→ Understanding → Capabilities（5 種能力）→ Applications（N.Copilot／Amy／iBee）→ Possibilities（3 個 What if）→ People／CTA。整頁約 18 個視窗高（v6 約 26）。桌機三個 sticky 章各有固定章標題與分頁，內容離散切換；手機、矮視窗、reduced-motion 自然文件流。
- 示意：每類資料一張玻璃紀錄示意、每種能力一個玻璃視窗動畫；全部標示 Illustration／no real data。N.Copilot 第一次抵達自動播放一段示意對話。
- 技術：單 Three.js r155 canvas／ShaderMaterial／draw call 同時繪製光場、長虹與球體；DPR 桌機 ≤2／手機 ≤1.5；Pause、分頁隱藏停止、reduced-motion、CSS fallback。
- 驗收：`tools/verify-jubo-ai-v7.js` 全部通過，詳見 deployment 與 v7 驗收文件。軟體 WebGL，未做真機 FPS／Lighthouse。
- Webflow：`/jubo-ai-v3-preview` Draft 仍為 **v6**，本輪未更新、未 Publish。正式 `/ai/jubo-ai` 與 `/ai/jubo-ai-v2` 未動。
- 待確認：Terris 對 v7 的目視審閱；是否以 v7 替換 Draft iframe；真機效能、真實產品截圖、正式原生整合。Gibson／品牌 Variable 策略仍待決定。

## v6 歷史摘要（2026-10-15）

- 文件更新：2026-10-15（Asia/Taipei）。
- **現行原型 v6**：`custom-code/poc/jubo-ai-agentic-v6.html`。[OpenAI 參考、質感調整與驗收](reference/原型v6極簡質感與驗收_2026-10-15.md)。
- 最新授權：Terris 認為 v5 質感不足，要求接近 OpenAI。保留置中、慢速捲動揭露與獨立互動球體，改以中性排版、留白、局部材質建立層級；同一隔離 Draft，不發布。
- 視覺：近黑主標、系統 Helvetica／Arial 400 字重、細線資料列；移除漸層標題、全頁紫青光場與長虹紋。玻璃集中於對話、功能示意及原 CTA；Jubo 青色集中於球體與少數重點。字體僅為隔離原型研究，不改正式站字體或共用樣式。
- 敘事：Hero → Opening → 五類 Foundation → Understanding → 五種 Capabilities → 三個 Applications → 三個 Possibilities → People／CTA。桌機 sticky 舞台逐幕停留；手機、矮視窗、reduced-motion 自然文件流。沒有捲動攔截或環繞球體的卡片。
- 球體：單一 Three.js r155 shader plane／canvas／draw call，零粒子與後製；青色球面明暗、局部反射、高光與落影。滑鼠牽引／法線旋轉與觸控脈動、暫停、隱藏分頁停止、CSS fallback 保留。DPR 桌機 ≤2／手機 ≤1.5。
- 全頁英文；五類資料 Care records／Vital signs／Handover notes／Home visit records／Family updates，以及 Find／Summarize／Notice changes／Draft／Discover insights 完整保留。N.Copilot 為 project-based conversational application；Amy／iBee 為 system add-ons，沒有放進 Copilot 對話。三個 What if 明示可能性。
- 品牌：原 N.Copilot SVG path、現行 CTA 的實際七層玻璃結構保留。v2／v3／v4／v5 HTML 未改；未改全站 Component、Variables、utility、Slater 或站台腳本。
- 參考：OpenAI 首頁／ChatGPT／Codex 即時站皆回傳 403（1010）；已實際看 Mobbin 收錄的 OpenAI 頁面截圖，採層級與單一主視覺原則，未下載或套用其素材、字型、文案、程式碼，也未宣稱觀察到即時動畫。
- 驗收：1440／991／767／375 全部逐幕與互動通過；pointer／touch、對話／取消、鍵盤彈窗、暫停、reduced-motion、DPR／resize／fallback 通過。sandbox fixture 的 1440／375 實際點擊對話／review 通過，無 JS error。原 SVG 幾何、英文屬性、唯一 ID、v4／v5 匯出相容性已檢查。
- Webflow：同一 Draft `6acf60696126abae97656a6b`、slug `/jubo-ai-v3-preview`；title 為 Jubo AI — Quiet Intelligence Preview v6 (Draft)，draft:true／archived:false。[Designer](https://jubo-health.design.webflow.com/?pageId=6acf60696126abae97656a6b)。45,066 字元 src 與全部 iframe 屬性完整一致，原六個元素結構未變。Site／兩 production domain 的 lastPublished 均維持 2026-10-14T06:47:55.998Z，未 Publish。
- Designer MCP 仍斷線，無法自動切頁或目視 v6；資料讀回與本機 fixture 分開記錄。Terris 過往確認 v3 不推定已看見 v6。正式 `/ai/jubo-ai` 與原生 `/ai/jubo-ai-v2` 未整合本輪原型。
- 待確認：Terris 的 v6 視覺審閱、真機效能、真實產品截圖及正式原生整合。Gibson／品牌 Variable 策略仍待決定；未做真機 FPS、完整 Lighthouse 或 4× CPU 效能驗收。
