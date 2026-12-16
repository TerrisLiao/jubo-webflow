# 變更歷程

## 2026-10-14

- 建立專案資料夾與分支 `claude/jubo-ai-agentic-redesign`；開始研究（SharePoint、Mobbin、repo 既有研究）。
- 完成 SharePoint／Teams 研究（26 個來源，機密內容不轉錄）、repo 既有規範盤點、Mobbin 參考 10 項；提出「照護資料，正在思考」設計方向，列 7 題待裁決。
- Terris 裁決：2,800+、改版在 `/ai/jubo-ai-v2`、Amy／iBee 在 `/ai/` 下。Webflow `list_pages` 讀回確認 `/ai/` 資料夾四頁。
- Terris 同意其餘預設。完成文案初稿 v1（含 7 項待確認）與原型規格，原型交由 Codex 接手。
- 原型 v1 `custom-code/poc/jubo-ai-agentic.html`：思考列打字＋狀態機驅動 Three.js 資料點陣（1,200 點、1 draw call）、資料地圖連線、5 張 AI 卡、Amy／iBee 時間軸、三層、資安、FAQ（含 FAQPage JSON-LD）。資料地圖新增「品質監測紀錄」chip 以對應品監 AI 卡。
- Terris 要求改為更酷、更互動、全部置中、大量捲動動畫。依 Mobbin（Intercom、SpaceXAI／Grok、Squarespace、OpenAI）重做原型 v2，文字全部重寫；v1 保留。修正 pin 後章節觸發位置錯誤、手機版面擠壓與星座超出畫面。
- Terris 同意 v2 動畫方向；要求改用 N.Copilot logo、做沉浸式動態敘事、精緻化對話框（參考 lattice.hr），並交給 Codex。Claude 撰寫 `reference/codex-v3-交接.md`（需求、故事線、設計方法、踩坑、驗收）與 `tools/poc-scroll-shots.js` 驗證腳本。

## 2026-10-14 — Codex 完成 N.Copilot 原型 v3

- 接續 `claude/jubo-ai-agentic-redesign`，讀回來源 head `6de0033`；以 v2 複製製作 v3，未改 v2。
- 導覽 AI 項目、Hero、七節點、對話、產出卡、彈卡、交還與收尾使用原稿 N.Copilot；開場保留光點／光條／Aurora 節奏，原翼以裁切展開，取樣成粒子後散成球。
- 實際查看 Terris 修正的 lattice.com 首頁，播放原動畫並逐格確認指令框展開、左右對話與分段回答；新增 `reference/lattice-觀察.md`。
- 新增 Hero JS 狀態機、chip 飛入輸入欄與送出回饋；四情境改為固定高度對話串、可展開工具列、產出卡逐行展開與人員確認。修正自動情境搶走 Hero 選擇及快速切換時的舊執行結果。
- 手機七節點交錯排列；modal 支援 Esc、焦點圈限與回到原按鈕；reduced-motion 停用循環繪製與 pin，保留可讀內容與互動。
- 執行交接 §8 捲動截圖／拼圖與互動驗證；工具支援本機 HTTP／系統 Chromium，新增可重跑的互動檢查。細節與限制見 `reference/原型v3驗收_2026-10-14.md`。
- 同步更新 README、current-state、tasks、decisions、deployment。Webflow 未操作，staging／production 未發布。

## 2026-10-14 — 後續授權新建 Webflow 原型 Draft

- 新增「N.Copilot｜Jubo AI v3 原型預覽（Draft）」；Page ID `6acf60696126abae97656a6b`、slug `/jubo-ai-v3-preview`。
- 保留既有 Global Style instance，插入單一隔離 iframe，完整來源屬性讀回一致；Designer 已切到新頁。
- 新增可重跑的匯出工具與草稿承載紀錄。Designer snapshot 無法驗證隔離 iframe 畫面、managed Chromium 封鎖 data URL，已列為目視驗證限制並請 Terris 確認。
- 本次無 Publish；site／production `lastPublished` 未變。正式頁、v2 原型與共用資產未改。

### Designer 預覽確認

Terris 回覆「有看到 v3」，確認新 Draft 的首屏與對話框可見。已同步 current-state、tasks、deployment 與預覽紀錄；工具端 iframe 快照限制仍保留，不冒稱完成全部 Webflow 互動或真機效能驗證。未發布。

## 2026-10-14｜v4 英文漸層敘事

- Terris 先確認架構，再授權製作（「ok」）。
- 新增 v4，保留 v2／v3／品牌 SVG；Jubo AI 技術與資料能力、N.Copilot 對話、Amy／iBee 系統 add-ons 分開呈現。
- 白底漸進光場、平滑發光球體、長虹玻璃；五類資料與五種用途完整英文呈現，能力卡各自有限次動畫。
- 四寬度、資料映射、三種對話、三個鍵盤彈窗、快速取消、暫停、reduced-motion、DPR／resize／fallback 與隔離 fixture 通過。
- 同一 Draft iframe 更新 v4 來源及英文 title；38,442 字元 src 完整一致，元素結構及發布時間不變。
- [完整架構與驗收](reference/原型v4架構與驗收_2026-10-14.md)。


## 2026-10-15｜v5 置中捲動與互動球體

- Terris 未採用 v4 制式介紹版型，要求回到 v3 置中、慢速揭露的氛圍，保留 v4 玻璃／漸層材質。
- 新增 v5：連續 sticky 舞台逐幕顯示五類資料、五種能力、三個應用與三個構想；桌機長段停留，手機／矮視窗／reduced-motion 自然文件流。
- 球體獨立呈現；零粒子、沒有環繞卡片。滑鼠回應牽引、高光與內部色帶，觸控有短脈動。實際讀取現行 CTA 的色系與七層 Glass Button 結構並用於隔離原型。
- 四寬度、完整互動、pointer／touch、reduced-motion、DPR／fallback 通過；修正模式切換的 inert 狀態，並讓停止捲動後的位置收斂、中段保持穩定。
- sandbox 1440／375 實際點擊對話／review 通過。同一 Draft 的 41,434 字元 src 與屬性完整一致，原六個元素結構及 Site／domain 發布時間未變。Designer MCP 斷線，無法自動切頁或目視 v5，未推定使用者已看見。
- 保留 v2／v3／v4、N.Copilot 原稿幾何；不動共用資產、不 Publish。同步六份現行文件及同一 Draft PR #24。
- [架構、驗收、限制與重跑方式](reference/原型v5置中捲動與互動驗收_2026-10-15.md)。


## 2026-10-15｜v6 留白與局部材質

- Terris 要求接近 OpenAI 的質感。官網即時請求為 403（1010），改看 Mobbin 實際截圖的層級與媒體焦點，未宣稱播放其動畫或引入其素材。
- 新增 v6，保留置中慢速敘事與所有資料／能力／應用；改用近黑主標、系統中性字體、細線資料列，移除全頁漸層與長虹裝飾。玻璃集中於對話、示意與原 CTA，球體改青色球面明暗／反射／高光與落影。
- 四寬度逐幕、滑鼠／觸控、對話與鍵盤、暫停、reduced-motion、DPR／resize／fallback 全套通過；sandbox 1440／375 實際點擊通過。原稿 SVG、唯一 ID、英文屬性及舊版匯出相容已驗證。
- 同一隔離 Draft 更新 v6；45,066 字元 src 與全部屬性一致，原六個元素結構及 Site／domain 發布時間不變。Designer MCP 斷線，畫布目視及真機效能仍待確認。
- v2／v3／v4／v5 HTML 與品牌 SVG 保留；未改共用資產、正式字體或站台腳本，未 Publish。六份現行文件與既有 Draft PR #24 同步。
- [參考、調整、驗收與限制](reference/原型v6極簡質感與驗收_2026-10-15.md)。


## 2026-10-19｜v7 依原規劃精修

- Terris 認為現行 Draft（v6）很不好看，要求依 git 脈絡回到原先規劃。讀回 v1–v6 decisions、交接、驗收與 PR #24，整理出 v6 偏離的已確認規劃（漸進顯色、glowing orb、磨砂／長虹玻璃、官網字體）。
- 在平台指定分支 `claude/confident-ramanujan-fivatw` 以 PR #24 head `e6a6c0e` 快轉為基底，新增 `custom-code/poc/jubo-ai-agentic-v7.html`；v2–v6 未改。
- 視覺：Poppins／18px 內文；一條 Jubo 青 → 藍 → 紫漸層強調詞；單一 shader 同時繪製隨章節增強的光場、Understanding 章長虹折射與互動球體。
- 結構：7 章；Foundation／Capabilities／Applications 為 sticky 章，固定章標題與分頁，內容離散切換並各有玻璃示意動畫；Statement 與 Possibilities 逐字顯現；整頁約 18 個視窗高（v6 約 26）。
- 新增 `tools/verify-jubo-ai-v7.js`；`tools/pack-jubo-ai-preview.py` 支援 `--version 7`。完整驗收全部通過，詳見 [v7 紀錄](reference/原型v7依原規劃精修與驗收_2026-10-19.md)。
- Webflow Draft 未更新（仍為 v6）、未 Publish；未改共用資產、Slater 或站台腳本。分支登記於 branch-inventory。


## 2026-10-19｜v8 捲動驅動 AI 體驗

- Terris 看完 v7 後提供新參考：長虹玻璃後的流動漸層＋磨砂玻璃圓、玻璃輸入列、Verba 對話卡、Living Systems 玻璃面板、打字游標與黑底 chip 的動態卡；要求主視覺循環且可互動，整頁為捲動觸發的 AI 體驗、少資訊、高科技感。
- 新增 `custom-code/poc/jubo-ai-agentic-v8.html`：7 場景（Key visual、Every record、Understanding、Capabilities、Applications、What if、Close）；桌機 4 個 GSAP pin，手機／矮視窗／reduced-motion 不 pin。
- 主視覺 shader：長虹玻璃稜線取樣流動光、磨砂玻璃圓、游標牽引光團與稜線高光、點擊漣漪、顆粒；單 canvas／draw call。
- 製作中修正：玻璃圓尺寸只在 scroll 事件更新，GSAP scrub 收斂期間不跟隨 → 改為每幀追蹤；預覽 iframe sandbox 未允許 forms，輸入列與對話送出鈕的 form submit 會被擋 → 改為一般按鈕（v6 Draft 與 v7 的對話送出鈕有相同潛在問題，示例 chips 不受影響）。
- 新增 `tools/verify-jubo-ai-v8.js`；pack 工具支援 `--version 8`。結果見 [v8 紀錄](reference/原型v8捲動體驗與驗收_2026-10-19.md) 與 deployment。Draft 未更新、未 Publish。


## 2026-10-19｜v9 沉浸式中文敘事

- Terris 看完 v8：取消圓形、只用長虹玻璃帶出模糊漸層；改回繁體中文；Amy／iBee 不放框；整頁沉浸式 motion graphics；故事線與 N.Copilot 登場方式（見 decisions）。
- 讀取現行 `/ai/jubo-ai` 取得原始五類資料、五種能力、Jubo AI Suite 與 N-Copilot 說明；從 `/security` 查核紀錄取用八項資安作為。
- 新增 `custom-code/poc/jubo-ai-agentic-v9.html`：11 場景、8 個 pin；全螢幕思考光 shader（無圓形、依場景調整稜線／飽和／色相／中央柔光）；遮蔽鏡互動；資料文字流；能力大字清單；Amy／iBee 開放式構圖；N.Copilot 巨大標題後彈出對話框。
- 製作中調整：初版漸層過飽和導致小字難讀 → 加入中央柔光、加深漸層字與次要文字色。
- 新增 `tools/verify-jubo-ai-v9.js`；pack 工具支援 `--version 9`。結果見 [v9 紀錄](reference/原型v9沉浸式中文敘事與驗收_2026-10-19.md)。Draft 未更新、未 Publish。


## 2026-10-19｜v11 長虹玻璃鰭片主視覺與技術圖

- Terris：v10 技術圖很醜；問為何資安頁動畫做得到、這頁做不到；長虹玻璃思考光要當主視覺，但不能是一整塊 panel。
- 新增 `custom-code/poc/jubo-ai-agentic-v11.html`：
  - Shader 改為五片直立長虹玻璃鰭片，加上無邊界柔光與邊緣淡出；手機上鰭片隨寬度縮窄。
  - 媒體範圍取消邊框、圓角與陰影，Hero 改為全出血。
  - 技術圖改為依像素計算的曲線、`offset-path` 光點、Lucide 漸層圖示，中央加 CSS 長虹玻璃。
  - 能力清單加入漸層圖示。
  - 手機結尾標題字級調整。
- 新增 `tools/verify-jubo-ai-v11.js`；pack 工具支援 `--version 11`。結果見 [v11 紀錄](reference/原型v11長虹玻璃思考光與技術圖_2026-10-19.md)。Draft 未更新、未 Publish。

## 2026-10-19｜v10 依 Mobbin 重整視覺

- Terris：v9 紫色太多、很醜，先用 Mobbin 了解現行 AI 公司設計。
- 以 Mobbin `search_sections` 實際檢視 AI 首頁、AI agent 介紹、醫療 AI、資安段、Claude 網站與柔焦媒體面板等參考，整理四項共同做法（見 v10 紀錄 §2）。
- 新增 `custom-code/poc/jubo-ai-agentic-v10.html`：暖米白底、Jubo 青強調、700 字重、黑色按鈕；shader 改為只在可見媒體面板的圓角矩形內繪製長虹玻璃思考光（青／天空／薄荷／沙色）；N.Copilot 面板隨對話框彈出才亮起。
- 新增 `tools/verify-jubo-ai-v10.js`；pack 工具支援 `--version 10`。Draft 未更新、未 Publish。

## 2026-10-19 — 原生動態頁覆蓋 Draft `/ai/jubo-ai-v2`

- 依 Terris 授權移除 Draft 上的 Codex v6 原生根元素與其 Three.js footer，插入 Navbar、原生根元素（11 場景，WHTML）、Glass Button（`/contact`、預約諮詢）與 Footer；既有隱藏 legacy-archive 保留未動。
- 寫入 page head（字體、前綴、狀態、keyframes、scrub 版面、fallback）與 footer（jsDelivr 固定 commit＋SRI）；新增 3 個本頁 IX3；更新頁面 title 與 SEO，draft:true。
- 來源 `custom-code/jubo-ai-film/`：`build.py` 產生 WHTML、head、footer（`--cdn`）、IX3 與本機 preview；新增 `tools/verify-jubo-ai-film.js`。
- 驗收抓到無 WebGL 時 `fallback()` 暫時性死區錯誤會中斷整支動態；修正於 `4831e19`，footer 改指向該 commit，jsDelivr 內容與 SRI 讀回一致。
- 未 Publish；`/jubo-ai-v3-preview`、正式 `/ai/jubo-ai` 未動；未改共用 Component 定義、utility、Variables、Slater、站台腳本。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md)

## 2026-10-28 — 主視覺改為光之花瓣

- WebGL 長虹折射改為花瓣 shader（共同根部、彎曲、不對稱、暖色根部、柔和邊緣光）；背景光降低。
- 首屏錨點收攏為直立花束，思考列移到根部並改為 Bloom 式輸入列；767 以下保持較寬花束。
- 對話框與資料卡改為白卡＋粉彩光暈，提示按鈕改為淺灰 pill，資安遮蔽條改為柔光帶，fallback 改為 CSS 花瓣，提示文案改為花瓣。
- Webflow Draft：head、footer（`c9d9086`＋SRI）、class 樣式、提示文字已更新並讀回；未 Publish。驗收腳本全部通過。

## 2026-10-28 — 主視覺改為長虹玻璃 S 形光帶

- 依 Terris 新參考，WebGL 改為細密凹槽後的 S 形粉藍青光帶（階梯折射、呼吸、方向緩慢翻轉、游標牽引、點擊波動），取代同日稍早的花瓣；玻璃範圍取可見錨點的外框並限制在視窗內。
- 首屏錨點改為較寬分布；fallback 改為 CSS 條紋＋漸層；提示文案改回「玻璃後的光」。
- 修正：WebGL1 沒有 `tanh`，改用自寫函式（否則 shader 會靜默退回 fallback）。
- Webflow Draft：head、footer（`07e85d8`＋SRI）、`hero-fin` 的 main 樣式、提示文字已更新並讀回；未 Publish。驗收腳本全部通過。

## 2026-10-31 — 帶入產品影片情境

- 研究 Plaud NotePin S 產品頁 4 支影片與 What Ships 9 支影片（逐格截圖），整理可帶入與不帶入的手法。
- Amy：示意個案人物開場（手寫箭頭註記年齡）、報告逐段堆疊；pin 改為 320%。
- N.Copilot：寬螢幕在回答旁展開來源卡片並連線，重點附來源編號。
- 點擊光帶：點陣同心圓漣漪；內容密集的場景降低光帶強度（`data-glass-level` 可覆寫）。
- Webflow Draft：head、footer（`10cf693`＋SRI）已更新並讀回；元素、class 樣式、IX3 未變；未 Publish。驗收腳本全部通過。

## 2026-10-31 — 五個場景改為產品畫面卡片

- 資料：五張紀錄卡由中央發牌攤開；能力：清單切換＋示意畫面逐項組裝；Suite：原始紀錄卡 → AI 摘要卡；Amy：來源小卡逐一被讀取＋一頁報告卡；iBee：兩張同步卡逐列打勾、膠囊進度條、手機上下排列。
- page.css 清掉 30 個不再使用的 class 規則，head.html 改為卡片狀態規則。
- Webflow Draft：五個 section 先插入新版、讀回後再移除舊版；新增 81 個 class；`sync`／`sync-fin` 的 tiny 斷點更新；head、footer（`db02b60`＋SRI）已讀回；未 Publish。驗收腳本全部通過。

## 2026-12-14 — 檢查 Draft 現況，提出 Hub 架構提案與原型 v12

- Terris 請檢查新版頁面並對照 2026-12 會議（統一 Jubo AI logo、強調自家訓練與原生整合、logo 思考動態）。讀回 Webflow：Draft `/ai/jubo-ai-v2` 自 2026-10-31 後未變更、未發布，footer 與 repo 紀錄一致；本機重建預覽在 1440×900 無 JS 錯誤。差距：頁面沒有 Jubo AI 標誌、一頁 7 個 AI 名稱、首屏思考列落在下緣、思考感沒有連到標誌。
- Terris 決定：N.Copilot 保留文字標，星芒改為整個 Jubo AI 的標誌；並提出要有一個地方歸納陸續上線的 AI 功能（科技感、SaaS）。
- 以 Mobbin 找功能目錄、套件分頁、更新紀錄、思考狀態、與外部 AI 對照五類參考；讀回站上 CMS（14 個 Collection；「功能介紹」23 筆皆屬三個產品線，沒有任何一筆掛在「Jubo AI」類別）。
- 新增[架構提案](reference/架構改版提案_AI功能目錄與統一標誌_2026-12-14.md)：品牌架構、Hub 段落、CMS 欄位、兩個溝通重點的寫法、思考動態規格、優化清單、待確認事項。
- 新增本機原型 `custom-code/poc/jubo-ai-hub-v12.html`：星芒 +「Jubo AI」頁內導覽、Hero 示範（idle → thinking → done）、三張理由卡、11 筆功能目錄與產品線篩選、功能介紹彈窗、旗艦應用分頁、最新上線、架構標註層。新增 `tools/verify-jubo-ai-hub-v12.js`，1440／991／375 與減少動態全部通過。
- 分支：平台指定 `claude/inspiring-cori-j63698`，由 `claude/confident-ramanujan-fivatw` head `e6bddc1` 快轉後接續。Webflow 未寫入任何內容，staging／production 未發布。

## 2026-12-14 — Terris 採用 Hub：覆蓋 Draft、新開 CMS、品牌動態

- Terris 提供 N.Copilot Brand Style Guide 原檔並指示：改成 Hub、「Jubo AI」橫式、可以開 CMS 並蓋在現有 Draft、視覺要高級國際化並符合設計規範、增加像客戶見面會那樣的滿版敘述（釘選或捲動）、做一段完整的品牌動態。
- 讀品牌規範原檔，轉出星芒層次構圖、四角星與白色星芒的幾何（`custom-code/brand/jubo-ai/`），形狀全部來自原稿。
- 新增 `custom-code/jubo-ai-hub/`：8 個 section 的原生元素來源、class 樣式、head、`motion.js`、CMS 種子資料與建置腳本；新增 `tools/verify-jubo-ai-hub.js`。
- 頁面：首屏星芒層次構圖（一個 WebGL canvas、一次 draw call）＋「Jubo AI」橫式標誌；桌機釘選，捲動時潛入星芒並依序出現四句敘事；示意操作「按一下 → AI 正在思考 → 文字結果 → 人員確認」跟著捲動，也可以直接按；後半是為什麼不一樣、AI 功能目錄、旗艦應用、最新上線、資安、結尾 CTA。
- Webflow CMS：建立 Collection「AI 功能」與 11 筆 Draft 項目。
- Webflow Draft `/ai/jubo-ai-v2`：插入 Hub 根元素與 8 個 section（讀回 524 個節點、128 個 class 選取器 963 條宣告與原始碼一致）；建立功能目錄與最新上線兩個 Collection List 並完成欄位綁定；把舊版結尾的 Glass Button 移到 Hub 結尾；移除舊版 `jubo-ai-film_component`；head 與 footer 換成 Hub 版（jsDelivr `9593db8`＋SRI，CDN 內容逐位元組一致）；三個 IX3 改寫為 Hub 版。全部讀回確認。**未 Publish。**
- 過程中發現並處理：Webflow MCP 無法設定 Collection List 篩選（改由 CSS 收斂「最新上線」）；Webflow 預設日期格式是英文月份（`motion.js` 統一為 `2026.08`）；沒填連結的卡片仍會輸出連結元素（CSS 隱藏）。本機預覽與驗收腳本同步改為模擬這些輸出。
- 驗收腳本八種情境全部通過。Designer 畫布、Collection List 與 IX3 在 Webflow 上的實際呈現、真機效能尚未驗證。
- 讀回頁面清單時發現：Collection 範本頁「AI 功能 Template」空白，且 Webflow 不允許把範本頁設成 Draft（嘗試設定被拒絕，沒有變更）。已列入發布前待辦。
- 未修改共用 Component 定義、utility、Variables、站層級互動與自訂程式碼、Slater；正式 `/ai/jubo-ai` 未動；staging／production 未發布。


## 2026-12-15 — Hub 被退回；以官網元件＋參考站走讀敘事重做（本機預覽）

- Terris 退回 2026-12-14 的 Hub（風格、顏色、元件不符官網規範，首屏不好，原頁的內容與邏輯沒有放進去），指定參考 contentarchitecture.dev 並完整走讀。
- 對照已發布頁面的 CSS 與規範，整理官網實際使用的 class、字級、間距與元件；完整走讀參考站（首屏、潛入、釘選計數、編號條列、總覽、清單、FAQ、結尾）。
- 重寫 `custom-code/jubo-ai-hub/`（`sections.html`、`page.css`、`head.html`、`motion.js`、`build.py`、README）與 `tools/verify-jubo-ai-hub.js`。`features.json` 未改。
- 新頁順序：首屏（左文右圖，資料環）→ 我們收集哪些資料（30 億筆計數＋五類資料）→ 資料變成什麼（001–005 五種能力）→ 實際有哪些產品（CMS 總覽，選一項看「讀取的資料 → Jubo AI → 產出／人員確認」）→ 原頁的 Jubo AI Suite、N-Copilot、「同樣是 AI」→ 最新進展（CMS）→ 原頁 CTA。
- `motion.js` 不再使用 WebGL、GSAP 或星芒幾何：資料環是 2D canvas，釘選用 CSS sticky；`build.py` 改為把新段落和已發布原頁的段落組成預覽，並檢查原頁文字沒有遺漏。
- 過程中修正：首屏由置中改為左文右圖（資料環原本壓到文字）；潛入尾段的空白畫面；1366×657 筆電無法釘選；沒有 JavaScript 時產品說明被擠在窄欄；思考動畫停在第一步；1024 寬時首屏按鈕被拉滿、資料區標題斷行不佳。
- **Webflow 未操作**：Draft `/ai/jubo-ai-v2` 仍是 2026-12-14 的 Hub，頁尾仍載入 `motion.js@9593db8`。CMS、staging、production 都沒有變更。
- 發現一個既有問題（不是這次造成的）：正式 `/ai/jubo-ai` 在 390 寬的手機上，Jubo AI Suite 那一段只有約 96px 高、分頁內容沒有顯示。已回報 Terris，沒有動共用 class。
- 走讀版驗收：`tools/verify-jubo-ai-hub.js` 九項全部通過（1440×900、1920×1080、1366×657、1024×768、820×1180、390×844、360×640、減少動態、無 JavaScript）。過程中腳本自己錯了三處（保留段落的選取器、章節導覽的點擊位置、無 JavaScript 的計數），都是腳本問題，已修正。另錄了一段約 80 秒的走讀影片（未進 repo）。
- 走讀版資料段標題在手機上把「AI」單獨掉行，改用不斷行空白（建置檢查通過；這一處沒有另外重跑瀏覽器驗收）。
- Terris 看過截圖後給了新方向：Quiet 草稿的質感＋玻璃與漸層＋更雕琢的思考球＋影片式敘事（seasats、varsity），並問能否安裝 iart-ai/motion-skills。開始研究參考站、Mobbin、原型 v6／v7，並審查 motion-skills。下一版尚未製作。
- 標誌拆解與動畫（Terris 指示先做）：比對新提供的 `N-Copilot_Logo_final_op.ai`，兩片翼與 repo 的標誌一致；新增 `custom-code/brand/jubo-ai/logo-motion.js`、`build_logo_motion.py`、`logo-motion.template.html`，產生 `logo-parts.svg` 與示範頁 `logo-motion.html`。狀態：進場、待機、思考、回答；每個狀態結束都回到正式標誌。逐格轉出 278 格檢查，修正兩處（思考的起始值滲進靜止畫面；示範一開始就顯示完整標誌）。字標暫用 N.Copilot，等 Jubo AI 字標檔。**只在本機，Webflow 未操作。**
- 發現既有素材問題：`custom-code/brand/n-copilot/n-copilot-horizontal.svg` 只有上翼、少了下翼，i 的點是純黑。未修正，已回報 Terris。
- 審查 iart-ai 的三個技能 repo（186 個檔案）：22 個技能裡裝 5 個（`glassmorphism`、`60fps-animation`、`accessible-animation`、`gsap-web`、`shader-glsl`），原樣複製到 `.claude/skills/`，另寫 `motion-jubo-context` 約束層；`motion-skills`（影片製作）整包不裝。沒有使用它的安裝指令。紀錄在 `docs/standards/外部AI資源評估與採用紀錄.md` 與 `.claude/skills/ATTRIBUTION.md`。
- 參考研究結果：Quiet 草稿 v6／v7 的球其實沒有「思考」狀態（只有待機、指標、點擊脈衝），對話進行時球幾乎看不見；v6 的玻璃底下沒有顏色，所以只像白卡，v7 有光才像玻璃。Mobbin 找到 20 個動態與質感參考（ElevenLabs、Tiimo、Bevel、SchoolAI、Runner、Amigo 等）與 Lassie 的 7 個區塊。Instagram 貼文在這個環境打不開。
- Terris 看過平面向量的標誌動畫後表示不喜歡，給了兩個 Pinterest 參考（玻璃泡泡球裡依狀態變成細線波浪、扭轉環帶、放射光芒；IBM Quantum 品牌影片的失焦漸層球體），要求多研究並找新的製作工具。
- 研究並實測製作工具：在雲端環境裝起 Blender 5.3.1（Python 模組），用 Cycles 算出玻璃泡泡思考球的 12 秒主影片（待機 → 讀取 → 思考 → 回答，光芒收成四角星）與 4 秒標誌收尾段（四角星展開成正式標誌）。960×720、平均每格 14.8 秒、合計約 96 分鐘。來源 `custom-code/brand/jubo-ai/blender/orb_scene.py`；影片檔不進 repo，已交給 Terris。
- 同時做了可即時互動的 WebGL 版 `custom-code/jubo-ai-hub/orb.js`（兩個 shader 平面、最多 2 個 draw call、四個狀態、減少動態時放慢不凍結、無 WebGL 時回報不支援）與示範頁 `orb-demo.html`。外觀對齊 Blender 版，但較平，沒有真正的折射與景深；尚未接進頁面。
- 查到 Rive 已有官方命令列工具，可用文字格式（RML）產生 `.riv`，Webflow 也已支援 Rive；這推翻了「Rive 是二進位、agent 做不出來」的舊前提。安裝程式所在的主機尚未開放，**還沒有實測**。其餘工具（LottieFiles Creator MCP、After Effects MCP、Remotion 等）只記錄。評估寫在 `docs/standards/外部AI資源評估與採用紀錄.md`。
- 雲端環境允許清單新增（皆經 Terris 核准）：Pinterest 的七個主機（讀兩個參考）與 `rive.app`（讀官方文件）。
- 過程中工作階段曾因使用量上限中斷；Blender 的影格已全部算完，重啟後補上影片編碼與檢查。新版頁面（任務 13）的段落與版面尚未動工。
- **影片敘事版本機預覽完成**：重寫 `custom-code/jubo-ai-hub/` 的 `sections.html`、`page.css`、`head.html`、`motion.js`、README，新增 `frames.py`，`build.py` 改為組合影片段並複製影格；`tools/verify-jubo-ai-hub.js` 依新版改寫。`features.json`、`orb.js` 未改。
- 做法：一個約 8 個螢幕高的影片段，舞台用 CSS sticky 釘住，裡面五個場景；Blender 影片的前 227 格轉成 WebP（960×720，合計約 1.7 MB）畫在 2D canvas 上，捲動進度決定影格與球的位置；停在場景裡時影格仍小幅來回。文字與玻璃卡的轉場是 CSS，狀態由 `motion.js` 寫成屬性與 CSS 變數。沒有用 GSAP pin，也沒有另外載入函式庫。
- 版面回到 Quiet 草稿的置中、一屏一訊息；天空的淡紫是照影格底色、用站上 gradient 變數調出來的，球的影格用圓形遮罩融進天空；另加一層很淡的顆粒避免色階。
- 過程中修正：影片段與產品區交界有一條色差接縫（站上固定的 `home-gradient-bg` 從產品區透出來，影片段的天空卻是不透明的），改成影片段的天空在底部收成單一底色、產品區的天空從同一個底色開始往下淡出；最後一個場景原本同時放標題、球、說明與步驟列，太擠，改成只留球與一句話，「實際有哪些產品」的標題移到產品目錄上方；影格輸出少了第 0 格（編號從 1 開始）；首屏的捲動提示被 IX3 留在畫面上；1366×680 時首屏超出 4px；不在畫面上的場景仍在做背景模糊，拖慢繪製，改為只有目前的場景與卡片才模糊。
- 驗收：`tools/verify-jubo-ai-hub.js` 十項全過：1440×900（釘選、227 格全部載入、段落順序、原頁內容、五個場景一次只顯示一個且球落在位置上、開場白逐字亮起、計數 00→30、卡片與步驟列、11 項產品與篩選、思考過程、能力標籤連到目錄、原頁四段、無錯誤）；1920×1080、1366×680、1024×768、1280×720（釘選、五個場景都放得下）；820×1180、390×844、360×640（由上到下排開、無水平溢出、十張卡與完整開場白可見、每個場景的球各自播放、篩選與手風琴）；減少動態（不釘選、不載入影格、四張靜態圖、計數顯示 30、沒有動畫在跑）；沒有 JavaScript（內容都在標記裡）。
- 另錄了一段逐格算好的示範影片（1440×900，約 45 秒，未進 repo）。**Webflow 未操作**；CMS、staging、production 都沒有變更。

## 2026-12-15 — 影片敘事版寫入 Webflow Draft：文字 eyebrow、Jubo 青配色、六組配色選項

- Terris 看過影片敘事版後同意方向，並要求：Jubo AI 標誌不能當 eyebrow；顏色改成 Jubo 的顏色或給幾個選項（之後補充：指的是球與動畫呈現的顏色）；先做到 Webflow 上。
- 首屏的標誌鎖定組合改成文字的 `section_tag`「Jubo AI」；刪掉 lockup／spark 相關的 3 個 class（自訂 class 85 → 82）；IX3 首屏進場的第一步改對準 `[data-ix-intro="tag"]`。
- 配色：新增 `grade.py`，把 Blender 影片的色相在 OKLab 裡重新對應，做出 Jubo 青、官網青藍紫、青＋粉、珍珠白、晨光五組，加上原始淡紫共六組；每組配一套只用站上變數的天空。做了六組並排的比較圖交給 Terris。repo 與 Draft 先採 Jubo 青。
- 影格改放 Webflow Assets：上傳 227 張影格與 7 張靜態圖（Jubo 青）；`motion.js` 支援由清單（`window.JUBO_AI_ORB`）載入；`build.py` 新增 `--manifest`；新增 `webflow-assets.json`。234 個檔案從 CDN 抓回，MD5 全部與本機相同。
- 寫入 Draft `/ai/jubo-ai-v2`（Designer，未 Publish）：移除前一版 Hub 的元素與同名的 15 個樣式；把 Page Gradient BG、`all-sections-wrapper` 與原頁四段移出 legacy archive；用 HTML 匯入寫入影片段（五個場景）、產品段、最新進展段與三個 Collection List 版型；兩個 Collection List 綁定「AI 功能」（排序、100 筆）；14 個文字／連結欄位與 4 個產品線標籤的顯示條件綁到 CMS；7 張圖指定 Asset；十個原頁圖示搬到玻璃卡；三個原段落設錨點 id；首屏按鈕連到 `#ai-products`；兩個空清單的文字改成中文。
- 頁面程式碼：head 與 footer 換成影片敘事版（footer 是影格清單加 jsDelivr `947a260`＋SRI 的 `motion.js`），寫入後與建置輸出逐字比對相同。
- 讀回樣式時發現 Webflow 把漸層裡的 `var()` 換成色碼（7 處）；`build.py` 改成把這些漸層再寫一份到 head 程式碼的最後，head 重新寫入並比對相同。`-webkit-backdrop-filter` 沒有存，但站上樣式表顯示 Webflow 發布時會成對補上。
- 驗收：影格由 Webflow CDN、`motion.js` 由 jsDelivr 提供的本機預覽，`tools/verify-jubo-ai-hub.js` 十項全過（第一次執行有一項因第三方腳本在本機檔案來源下被 CORS 擋下而失敗，重跑兩次未再出現）。
- **沒有做的**：沒有 Publish（staging、production 都沒有）；CMS 項目仍是 Draft；沒有看過 Designer 畫布；沒有建立 Assets 資料夾；沒有刪除任何 Asset；約 130 個未使用的舊 Hub 樣式沒有清。

## 2026-12-15 — 沉浸式循環版：球改為進場後循環、首屏只留標誌與標題、比較移進影片段

- Terris 在 Designer 看過 Draft 後回饋：配色很好；動畫卡頓、幀率低，捲動逐格播放不自然，改成進到某一幕就循環；第二幕字太多，改成一句話加四個依序跳出的標籤；球下方的標籤改成球旁邊像 ChatGPT 逐字打出的「思考模式」；產品清單與最新進展先收起來；比較段移進上方的動畫；首屏拿掉 eyebrow、按鈕與捲動提示，放 Jubo AI 標誌；進頁先隱藏導覽列；文案更精簡。
- 球的算圖：`orb_scene.py` 新增 `--loop`，四個狀態各算一段 4 秒、96 格、頭尾相接的循環，四段共用同一個相位（共 384 格，Blender Cycles，CPU）。用 `grade.py teal` 調成 Jubo 青。回答幕開頭的光芒沿用前一版影片的第 172–215 格。
- `frames.py` 改成按段輸出（`<段>/0000.webp`）與每段一張靜態圖。
- `motion.js` 重寫播放方式：照時間播放，不再跟捲動位置；相鄰兩格依時間混合；先解碼接下來幾格；換幕時兩段交叉淡化，換過去之前先把頭兩格解碼好。捲動只決定現在是第幾幕。每一幕裡的動態（標籤跳出、對照列、逐字打字、計數、卡片輪播）也照時間走。
- 影片段改成六幕：首屏（標誌、標題、球）→ 一句話與四個標籤 → 通用型 AI 與 Jubo AI 的比較 → 我們收集哪些資料 → 資料變成什麼 → 產出交給人員確認。桌機釘住，整段 610vh。
- 思考模式：資料、思考、產出三幕在球旁邊有一行「讀取資料／AI 正在思考／…」的狀態與一段逐字打出的說明；打到某個項目名稱時，對應的卡片或步驟跟著亮起。
- 導覽列：這一頁進來時先隱藏（head 程式碼設定 `data-hub-nav`），捲回頂端、滑鼠移到畫面上緣或鍵盤 focus 到導覽列時出現。沒有改 Navbar Component。
- `page.css`：新增 15 個選擇器（標誌、思考模式、比較），拿掉 7 個（按鈕列、捲動提示、膠囊標籤、側邊文字），改 1 個（開場白字級）。自訂 class 共 85 個。
- `build.py`：段落順序改為影片段 → Jubo AI Suite → N-Copilot → CTA；產品清單與最新進展改列為「停用」（仍會輸出版型）；影格清單支援按段的 id 與 `files`（沿用舊檔名的段落）。
- `tools/verify-jubo-ai-hub.js` 依新版重寫成六個步驟。
- Webflow Draft `/ai/jubo-ai-v2`（Designer，未 Publish）：用 HTML 匯入寫入新的影片段（六幕）並逐一讀回（197 個元素的 class、屬性、錨點與文字和原始碼一致）；十個原頁圖示搬到新的卡片上；前一版的影片段移除；產品清單與最新進展設為隱藏；原比較段移進 legacy archive，錨點改為 `ai-why-legacy`；新增 15 個樣式、更新 `.jubo-ai-hub_statement`；首屏進場的 IX3 `i-aaaf8f07` 改成標誌與標題兩步。
- Webflow Assets：分四批上傳標誌、四段循環（各 96 格）、四張靜態圖與三張小圖，共新增 392 個檔；光芒段 44 格上傳時被 Webflow 以內容去重，回到前一版的同一批檔（面板顯示名稱因此被改成 `jubo-ai-orb-loop-burst-*`）。436 個檔從 CDN 抓回，MD5 全部與本機相同。影片段五張靜態圖與產品段三張小圖改指到新的 Asset 並讀回。
- 影格清單改放 repo 的 `orb-frames.js`（`build.py --manifest --frames-js` 產生），Webflow 頁尾只放 `orb-frames.js` 與 `motion.js` 兩個固定 commit＋SRI 的 `<script>`。上傳期間 Draft 先後用過只有部分段落的過渡清單（`9e5bf66`、`abfa291`），四段都上傳完成後換成完整清單。
- 正式影格的驗收與修正：第一次完整驗收時，播放節奏那一步不過（1440×900 每格 83–100 毫秒）。逐項關掉來量，球本身畫圖 3 秒合計約 1 毫秒；成本在站上共用的頁面背景（`.home-gradient-bg`：固定滿版、50px 模糊、漸層位置持續變動），它躲在舞台不透明的天空後面看不到，卻每一格都要重畫。`motion.js` 在舞台蓋滿畫面時於 `<html>` 設 `data-hub-cover`，`head.html` 在有這個屬性時把那一層藏起來並暫停；共用元件沒有改。修正後每格 16.7 毫秒、沒有超過 50 毫秒的格。
- `tools/verify-jubo-ai-hub.js` 增加三項檢查：影片段裡背景有休息、把背景塗成兩種顏色比對畫面四個角確認透不出來、影片段之後背景有回來；影格跨來源讀不到 canvas 時，略過循環接縫那一項並在結果裡註明。
- 驗收結果：本機建置六個步驟全部通過；代管建置（影格來自 Webflow CDN、程式來自 jsDelivr）步驟 1、3、4、5、6 通過，步驟 2 的播放節奏通過、循環接縫讀不到（以本機建置為準）。細節見 [現況](current-state.md)。
- Draft 的頁面程式碼最後版本：head 15,166 字元；footer 665 字元，固定在 commit `f50de48`。寫入的內容與 Webflow 回傳的儲存內容都和建置輸出逐字相同。
- **沒有做的**：沒有 Publish（staging、production 都沒有）；CMS 沒有變更；沒有建立 Assets 資料夾；沒有刪除任何 Asset。

## 2026-12-15 — 第二輪回饋與 Codex 文案

- 導覽列：影片段全程隱藏，捲回頂端、滑鼠移到上緣都不出現；只有鍵盤 focus 到導覽列時顯示（head 的 CSS，Navbar Component 沒有改）。
- 平滑捲動：找到 Slater 的 Lenis「消失」的原因是球的影格在 `load` 之前就開始下載，把 `load` 拖到 20 秒以上，而 Slater 在 `load` 之後才啟動 Lenis。`motion.js` 改成等 `load`（最多 6 秒）再下載影格；本機量測 `load` 約 1–2 秒、Lenis 隨即啟動。
- 影片段改成七幕：首屏 → 一句話（「把時間花在真正重要的事情上」）＋說明＋四個放大的標籤 → 比較（左邊「自行使用 AI 工具」、右邊 Jubo AI 卡片附標誌；光束從左穿過球、球發光、從右射出，卡片彈出）→ 照護資料 → 資料的運用 → 產出（光芒後四張交接卡飛向四位照護人員）→ 「把時間留給需要你的人」（暖光、住宿／日照／居服三張照片與一句話）。
- 思考模式：打到卡片名稱時停 2.1 秒、打完後每 3.6 秒換一張；狀態字在六個詞之間每 1.9 秒輪替（例如「擷取照護紀錄…」「比對前後變化…」）。
- 段落順序：影片段 → N.Copilot（`#ai-copilot`）→ Jubo AI Suite（`#ai-suite`）→ CTA → Footer。
- 文案改用 Codex 稿：影片段七幕、N.Copilot（標題、介紹、專案導入說明、五個功能）、Suite（標題、說明、三個分頁說明）、CTA（標題、說明、按鈕文字）、頁面 SEO 標題與描述、CMS 11 筆的卡片標題與介紹；隱藏的產品清單與最新進展只改了 repo 的版型文字。
- 手機：比三個畫面還高的場景（360×640 的「運用」）原本永遠不會開始播放，改成場景上緣進到畫面下方四分之一就開始。
- 1024–1180 寬的桌機：比較幕每列都換行、卡片超出畫面下緣；改成球縮小一點、比較列小一號。短句改用平衡換行，避免一個字掉到下一行。
- CMS「AI 功能」：新增「卡片標題」欄位（slug `qia-pian-biao-ti`，Webflow 依中文欄名自動轉成拼音）；「一句話」改名「介紹」；11 筆寫入卡片標題、介紹與部分人員確認的用字，全部仍是 Draft、未發布。
- Webflow Draft `/ai/jubo-ai-v2`：statement、比較、資料、運用、產出、人物六幕的元素寫入並讀回；N.Copilot 移到 Suite 之前；N.Copilot、Suite、CTA 的文字與 instance prop 改寫並讀回；SEO 讀回；頁面程式碼換成新的 head 與 jsDelivr `92cefd5` 的頁尾（詳見 [部署紀錄](deployment.md)）。
- `tools/verify-jubo-ai-hub.js`：檢查新文案與不該再出現的舊文案；等 Lenis 與打字完成；鍵盤 focus 檢查改找第一個有寬度的導覽列連結。
- **沒有做的**：沒有 Publish（staging、production 都沒有）；CMS 沒有發布；Codex 稿第 7 段（最新應用）與第 11 段（資料保護）沒有新建；首屏的兩個按鈕、N.Copilot 與 CTA 的次要按鈕沒有加（原因見 [決策](decisions.md)）；畫布沒有目視。
- 同日稍後：依 Terris 指示，一句話下方說明的「讓 Jubo AI 幫你先做一步」改為「讓 Jubo AI 先幫你規劃好」（repo `sections.html` 與 Draft 的 `9417a983-7637-171f-9387-f35821d8b803` 段落，讀回一致；中英之間沿用全頁的半形空格）。Codex 文案稿參考檔保留原文。未發布。

## 2026-12-15 — 第三輪：光束精修、標題去逗號、首頁 hero 提案

- 光束與球緣光：Terris 覺得「很好，但可以再精緻，像球本身一樣平順優雅」。新增 `custom-code/brand/jubo-ai/blender/light_sprites.py`，用 Cycles 算出三張透明光影（彗星光、細光線、球緣光暈），柔焦、泛光與 Jubo 青調色在 `--post` 步驟完成。`head.html` 把 2px 光點與硬邊青色光圈換成這三張圖，只動 transform 與 opacity。
- 比較幕新時間軸：1.5 秒光進球、約 2.3 秒抵達球緣、光暈沿上緣繞到右邊、約 3 秒細光線送出、3.6 秒 Jubo AI 卡片彈出、右欄逐列出現（約 5.05 秒最後一列）、5.2 秒球回到待機；每 6 秒一輪。產出幕：球緣兩側亮起再分送到左右卡片。
- 標題去掉全形逗號：比較「為照護工作設計／從日常需求出發」、運用「從查找紀錄／到掌握工作重點」、Suite 小標、CMS 10 筆卡片標題。頓號保留；隱藏的封存區沒動。
- 產出幕標題改為「AI 是你的得力助理／專業判斷交給你」（取代「AI 先整理／由照護人員確認」）；避開「最好的」，備選兩個寫在 [決策](decisions.md)。
- 比較列：中文只在標點處換行（`word-break:keep-all`＋`overflow-wrap:anywhere`），`page.css` 與 Webflow class 同步。
- Webflow Draft `/ai/jubo-ai-v2`（未 Publish）：標題字串、head（27,328 字元）、footer（jsDelivr `bee7f6e`＋SRI）、三張光影 Assets、class 讀回；CMS 10 筆仍是 Draft。
- 驗收：第一次代管驗收步驟 3 不過（列在新時間軸下約 5.05 秒才出齊，腳本只等 3.6 秒），等待改為 4.4 秒；步驟 4、6 不過（腳本還在找舊標題），必看文案改成新標題。之後代管建置六步全過。
- 首頁 hero 提案：Terris 問要不要把球放到首頁 hero（現在的照片「太老年」）。做了本機模擬 `tools/mock-homepage-orb-hero.js`（core、horizon、rise 三種），建議「日出」版：進頁時球放大、從標題下方升起，只露出上緣一道呼吸的光；往下捲時球升到四張產品畫面卡片中間，卡片的紀錄化成光流進球。首頁沒有動。
- **沒有做的**：沒有 Publish（staging、production 都沒有）；CMS 沒有發布；首頁沒有任何修改；沒有刪除 Assets 或樣式。

## 2026-12-15 — 第四輪：光在球緣接觸、球跟著脹縮、產出改為迸發循環

- 光：`light_sprites.py` 新增 `--paint`，用 numpy 直接畫 comet 與 thread 兩張柔光（白色光核、青色光暈、漸淡尾巴、細絲），取代第三輪 Cycles 算出、在頁面上變成扁平膠囊的光頭。頁面上光頭固定 16rem×6rem，CSS 變數 `--jah-run` 控制要走多遠。
- 比較幕：光束終點改在看得到的球緣（slot 半徑 1.02 倍）；光頭加速接近，2.22 秒碰到球緣的同一刻球緣亮、球脹到約 1.06 倍再彈回；2.9 秒從右邊送出、3.62 秒抵達。
- 產出幕：重新設計循環，每 5.4 秒一輪：星芒閃光 → 球緣亮起蓄力（球脹到約 1.08 倍）→ 從迸發影格第 8 格重播、迸開 → 四道光同時射向四張卡 → 四張卡同時亮起、人點頭。`motion.js` 新增 `Screen.replay`、`aim()`（四道光從球緣指向每張卡）、`jah-ray`／`jah-spark` 元素與 `data-hub-pulse`。
- `tools/verify-jubo-ai-hub.js`：產出幕檢查改為四張卡同時收到、四道光都瞄準（寬度與 `--jah-run` 相同、`aria-hidden`）、有閃光元素。
- Webflow：三張新光影上傳到 Assets 根目錄；Draft `/ai/jubo-ai-v2` 的 head（33,698 字元）與 footer（jsDelivr `29c6a3c`＋SRI）寫入並逐字讀回一致。元素、樣式、CMS 沒有動。
- 首頁 hero：依 Terris 指示在 Webflow 建立首頁的 Draft 副本 `home-orb-hero-draft`（`6b2178265aaa149127c2ac96`）；球還沒有放上去。
- **沒有做的**：沒有 Publish（staging、production 都沒有）；CMS 沒有發布；正式首頁與 `/ai/jubo-ai` 沒有動；第三輪的三張光影與更早的影格沒有刪。

## 2026-12-15 — 第五輪：比較幕穿過球心；首頁副本的日出球

- 比較幕（`head.html`、`motion.js`）：光碰到左緣之後從左到右穿過球心、球心亮起，再從右緣送到 Jubo AI 卡片，卡片外框亮起；不再沿上緣繞。一輪 3.2 秒、每 7.5 秒；第一輪卡片 4.35 秒彈出。`motion.js` 在比較幕的 slot 加 `jah-pass`、`jah-core` 兩個 `aria-hidden` 元素，並在比較幕設 `data-hub-pulse`。
- `tools/verify-jubo-ai-hub.js`：比較幕等待改為 5.4 秒，並檢查穿過球心的兩個元素與卡片交接。
- 首頁 hero：新增 `custom-code/home-orb-hero/`（`home-orb.js`、`head.html`、`homepage-head.html`、`build.py`、README）。Webflow Draft 頁 `home-orb-hero-draft` 的 head（首頁原本的 head＋球的樣式）與 footer（jsDelivr `880b154`＋SRI）寫入並逐字讀回一致。
- 本機模擬首頁（Playwright 載入正式首頁、注入同一份 head 與 footer）：1440×900、1920×1080、1280×720、1024×768、768×1024、390×844 沒有橫向捲動、影格 96 格播放、卡片送光；減少動態是靜態球；沒有 JavaScript 時照片照常顯示。
- **沒有做的**：沒有 Publish（staging、production 都沒有）；正式首頁、`home-notes-draft`、共用 class 與元件都沒有動；沒有新增或刪除 Assets。

## 2026-12-16 — 更新最後一幕

- Webflow Draft `/ai/jubo-ai-v2` 更新最後一幕標題、說明和三張卡片文案，並換上簡潔明亮的住宿、日照及居服照片。逐張確認 Asset ID 和替代文字，Draft 未發布。
- `sections.html` 同步文案與照片，驗收腳本改用新文案。以 Chromium 檢查桌機三欄與手機單欄版面。

## 2026-12-16 — 手機釘住影片段與上線前檢查

- Terris 表示新版可以取代正式 `/ai/jubo-ai`，請求仔細檢查，並問手機能不能有桌機的體驗（手機上看到好幾顆球）。
- 手機改成釘住影片段（`motion.js` 加直向手機條件、量實際舞台高度、比較幕多停 1.2 秒；`head.html` 加手機版面、直向的比較光與產出光、svh／container query）。提交 `6a9d3e6`。
- 修正：產出幕在 991 以下四張卡都跑到球下面（`page.css` 的 `order:-1`），改成上兩張、下兩張；交接卡「負責人員確認後傳送」換行改用 `text-wrap:balance`。
- head 一度到 49,430 字元，太接近 Webflow 50,000 的上限；`build.py` 改成去掉 CSS 註解與行尾空白，現在 45,645 字元。
- 本機建置 6／6 通過；11 種尺寸都放得下；錄影確認 390×664 比較幕與產出幕的光。代管建置（`6a9d3e6`）寫入 Draft，head、footer 逐字讀回一致，頁面仍是 Draft、未發布。
- 上線前檢查（另一個 agent 平行做，Claude 彙整）：網址交換、JSON-LD、隱藏的舊頁封存區是上線前一定要處理的；導覽列、「長照」關鍵字、OG 圖、程式固定位置、事實核對列入[待辦](tasks.md)。

## 2026-12-16 — 新版上線，取代 `/ai/jubo-ai`

- Terris 同意切換（導覽列維持隱藏、舊頁封存區隱藏、其餘由 Claude 判斷），並授權整站發布。
- 查到單頁發布不可用（網站不是 Enterprise）；讀另一個 session 的整站發布盤點（`claude/focused-franklin-llfexc`），確認 12-10 之後的修改是要上線的，customer-event 開放索引是刻意的。
- 爬正式站 179 個網址，找出所有連到舊頁的頁面連結：Navbar 兩個、Footer 一個、首頁三個分頁、三個解決方案頁的「了解 Jubo AI」按鈕，全部改指新頁。
- 新頁封存區設為 Hidden；舊頁改 `jubo-ai-legacy` 並設為 Draft；新頁改 `jubo-ai`、名稱「Jubo AI」、取消 Draft。
- 先發 staging 檢查（桌機、手機、連結、404、canonical、JSON-LD），再整站發布 production（2026-12-16T02:57:37Z），發布後同樣檢查一次，都通過。
- staging 檢查時發現 Announce Bar 元件的連結寫死舊的客戶見面會網址，別的 session 設的說明會連結沒有作用；改共用元件被權限擋下，列入待辦等 Terris 同意。

## 2026-12-16 — Jubo AI Suite 加回 N.Copilot 下面

- Terris：「Jubo AI頁面的Jubo AI Suite 不見了 幫我加回來 放再N-copilot底下」。
- 查到段落沒有被刪，一直在 N.Copilot 之後；但標題被 Codex 稿改成「日常照護工作也有 AI 協助」，而且手機（767 以下）整段空白，分頁圖 0×0。
- 原因：共用 `.tab_component` 在 small 斷點 `display:none`，站上另用 `tab_component is-mobile` 做手機版（只有 `/company` 有）；舊頁與新頁都沒有，所以一直是空白。
- 先在正式頁注入樣式模擬：讓原本的分頁區在手機顯示，390 與 375 寬版面完整、沒有橫向捲動、分頁可以切換，因此不另做手機版元素。
- Designer：h3 改回「Jubo AI Suite」（說明維持 Codex 稿）；新增 combo `.tab_component.is-ai-suite`（只在 767 以下 `display:block`）並套用。共用 class 與元件沒有動。
- 先發 staging 檢查四個尺寸，再整站發布 production（03:23:33Z），讀回相同。另一個 session 03:16 的 Announce Bar 修正一起保留。
- 發現首頁與三個解決方案頁的分頁區手機上也空白（同一個原因），列入[待辦](tasks.md)，沒有動。

## 2026-12-16 — 最後一幕照片改為一般淡入

- Terris：「動畫明顯跑版 圖片出現的時候會有問題 改成正常的fade in就好 這部分嚴重有問題 請修正」。
- 錄影量測 1440×900：進場時球放在 slot（top 300），約 3.2 秒照片才載入，整幕往上 157px（slot top 143、h2 278），球留在原地，落在標題後面，跟 Terris 的截圖一樣。
- `head.html`：拿掉掃光、淡白遮罩、照片放大與輪流強調；加 `.jubo-ai-hub_person-media{aspect-ratio:1160/1016}`、`.jubo-ai-hub_person-img{height:100%}`、卡片 0.9 秒淡入。
- Designer：三張照片 Loading 改 eager。head 寫入並逐字讀回（44,398 字元）。
- 先用 Playwright 在正式頁注入同一份 head 模擬，再發 staging 實測：三種釘住尺寸七幕位移都是 0；照片延後 9 秒也不跳。
- 沒有發 production：staging 比對發現別人未發布的 `/resources/education`「企業帳號」段落與共用 CSS 新增 39 條規則，03:53Z 仍有人在 Designer 修改。等 Terris 決定。

## 2026-12-16 — 開頭 Jubo AI 標誌放大

- Terris：「然後hero section的 jubo ai logo放到」，補充「logo 放大」。
- `head.html`：開頭的標誌用 `--jah-logo` 控制星芒寬度，字與間距照原本比例跟著變；桌機釘住模式 `clamp(6rem,min(9vw,14.5vh),9.5rem)`，一般捲動 `clamp(6rem,9vw,8rem)`，991 以下 `clamp(4.5rem,22vw,6.5rem)`（釘住時再受螢幕高度限制）；標誌下方加 `--jah-logo × .12` 的間距。
- 先在 staging 頁面換入同一份 head 模擬八個尺寸，再寫入 Webflow（45,068 字元，逐字讀回）並發 staging 實測，結果一致；球的位置跟修改前一樣。
- 沒有發 production（同上一筆的原因）。

## 2026-12-16 — 整站發布（最後一幕淡入、開頭標誌放大）

- Terris 看過整站發布會帶上別人的企業帳號段落後，回覆「go publish」。發布前確認 staging 之後沒有新修改（`lastUpdated 04:16:44Z`）。
- 04:35:13Z 發布兩個正式網域與 webflow.io。讀回：`/ai/jubo-ai` 兩項修改都在、三種釘住尺寸七幕位移 0、沒有 pageerror；全站 182 頁 production 與 staging 相同。
- 一起上線的別人修改：`/resources/education` 企業帳號段落與它的 CSS（03:49 之後又調整 5 條版面規則）、`/resources/care-facility-matching-platform` 圖片 `sizes`。

## 2026-12-16 — 影片段一次捲動換一幕（staging）

- Terris：「在 hero section 你要往下滑好幾次才會換下一個動畫，幫我改成只要有 scroll 這個動作就會換，然後每一個環節你都再確認一下，記得要 polish」。
- `motion.js`（`a358b2d`）：釘住時在 window 的捕獲階段先接住滾輪（Lenis 收不到這一次），一次捲動只換一幕並直接跳到那一幕的位置；觸控板慣性用「事件間隔 220ms 以內算同一次、力道突然加倍算新的一次」判斷；手機觸控、方向鍵／PageDown／空白鍵同樣一次一幕。最後一幕往下用 Lenis 平滑捲到下一區塊；從外面捲進影片段（Lenis 的平滑捲動或手機慣性）時停在最近的一端，手機會暫時停住根元素的捲動讓慣性停下。只在使用者自己捲動時才接住，程式捲動不攔。鍵盤 focus 走到某一幕時改為直接跳過去。
- 驗證：先在正式頁換入本機程式實測 49 項（桌機滾輪、觸控板慣性、快轉、按鍵、手機觸控、出去與回來、程式捲動、一般捲動版面，含沒有 Lenis 的情況），再寫入 Webflow 頁尾（`a358b2d`＋SRI，讀回一致）、發 staging，以 staging 本身重跑同一組，48 項通過，未過的一項新舊程式相同（測試環境）。逐幕截圖檢查換幕過程；離開影片段時截圖看到的灰色空白，用錄影（實際合成的畫面）確認沒有，是截圖時機造成。
- 沒有發 production：staging 上 `/resources/education` 的企業帳號段落被別人拿掉，整站發布會讓正式頁也拿掉，等 Terris 決定。

## 2026-12-16 — 一次捲動換一幕上線、觸控板慣性加強

- Terris：「i hidden the new update for this page now you can go publish and test ai page」。查 `get_site` 發現 07:31:36Z 已有人整站發布（帶上 `a358b2d`），07:33 的 staging 卻又出現企業帳號段落，所以先不發 production。
- 在正式頁實測時，「慣性中再滑一次」有一次多換一幕。紀錄顯示是測試送事件時停頓超過 220ms，被當成新的一次；實際頁面忙一下也會這樣。`motion.js`（`056a103`）：力道在減弱的慣性尾巴，停頓 0.5 秒以內不算新的一次；滑鼠一格一格（力道沒減弱）仍是 0.22 秒；間隔改用 `e.timeStamp` 量。重複 5 次加上「慣性中停頓 0.33 秒」的情境全部只換一幕，49 項兩輪都是 48 項通過（未過的一項是測試環境）。
- 頁尾改指 `056a103`＋SRI（讀回一致），08:03 發 staging：企業帳號段落已再次隱藏，與 production 只差一張圖片的 `sizes`。08:04:58Z 整站發布；讀回兩個網域都是 `056a103`、全站 182 頁與 staging 相同，正式頁重跑 49 項 48 項通過、0 個 pageerror。
