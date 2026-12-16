# 決策

## 2026-12-16｜最後一幕

- 主標改為「把更多時間留給照護」，卡片分別描述日常觀察、活動陪伴和居家訪視的傾聽。
- 依 Terris 的品牌影像回饋重做三張情境照片，採淺色背景、自然光和簡潔構圖。新圖使用 1160×1016 WebP，沿用原照片比例。

| 日期 | 決定／提案 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|---|
| 2026-10-14 | 頁面主軸改為「資料 → AI 產品」，不再以單一產品為主角 | 使用者提出，細節待審 | 使用者需求 | 2026-08-26 研究 §5-5 的產品導向段落順序（部分） |
| 2026-10-14 | 設計方向「照護資料，正在思考」：敘事式 agentic、亮底、一個 canvas 以內 | 提案，待審 | `reference/設計方向提案_2026-10-14.md` | — |
| 2026-10-14 | iBee 不寫成「由資料庫生成」；不對外宣稱「不用於訓練」 | 建議，待審 | 研究彙整 §4、§5 | — |
| 2026-10-14 | 機構數一律寫 **2,800+** | 採用（Terris） | 使用者回覆；同 2026-10-13 Schema 指示 | claims 庫的 2,700+ |
| 2026-10-14 | 改版在草稿 `/ai/jubo-ai-v2`（Page ID `6a8e58aec01bc6cda7004324`）進行；現行 `/ai/jubo-ai` 不動 | 採用（Terris） | 使用者回覆 | 直接改原頁 |
| 2026-10-14 | Amy、iBee 維持在 `/ai/` 資料夾下，與 Jubo AI 同層；新頁從 Jubo AI 連到兩者 | 採用（已讀回確認現況） | Webflow 讀回 2026-10-14 | — |
| 2026-10-14 | 其餘採預設：iBee 寫「從現場需求到上線」；亮底、敘事式 agentic；Orb 改為 Three.js 資料點陣；不放「探索中」段；截圖先用佔位 | 採用（Terris「ok start」） | 對話 2026-10-14 | 選項 B Orb 背景 |
| 2026-10-14 | **改採原型 v2**：全部置中、沉浸式捲動、全頁 WebGL 粒子變形、pin、彈出卡、互動示範；不沿用 v1 段落與文字 | 採用（Terris） | 使用者指示；`reference/原型v2結構與文案_2026-10-14.md` | v1「照護資料，正在思考」雙欄資訊型版型；研究 §5-3／5-4 的動效克制建議 |
| 2026-10-14 | v2 動畫方向採用，之後再細修；Jubo AI 全頁識別改用 **N.Copilot logo**；做成沉浸式動態敘事；精緻化 Hero live mode 與對話框，參考 lattice.hr；v3 交由 Codex 實作 | 採用（Terris） | 對話 2026-10-14；`reference/codex-v3-交接.md` | v2 的抽象光球識別 |
| 2026-10-14 | 視覺參考網址由 lattice.hr 修正為 **lattice.com**；只採互動順序與層級，不帶入其素材、文案或數據 | 採用（Terris） | 本次對話回覆；`reference/lattice-觀察.md` 實際播放器驗證 | 無法讀取的 lattice.hr／未觀看的 Mobbin 推測 |
| 2026-10-14 | v3 開場沿用 logo rig 時序，但以裁切展開原翼；不沿用 rig 的非等比縮放及獨立凹口星星 path | 原型實作決定（Codex） | 交接 §3 硬限制、品牌 README §1；原稿兩條 path 保持一致 | rig 中獨立 `notchGlow` 與軸向變形 |
| 2026-10-14 | reduced-motion 以靜態章節重畫取代循環 ×0.05；停用 pin、placeholder 輪播及 CSS 循環，四情境即時顯示 | 原型實作決定（Codex） | 交接 §8 的「內容全部可讀、無循環動畫」優先於 §6／通用技能的 ×0.05 建議 | v2 持續極慢的 WebGL loop |
| 2026-10-14 | 手機七節點交錯排列、桌機保留橢圓；使用同一粒子 geometry，不新增 canvas | 原型實作決定（Codex） | 375px 拼圖與互動驗證，避免文字重疊 | v2 手機整組等比縮小後過密的橢圓 |
| 2026-10-14 | 依後續要求新增 `/jubo-ai-v3-preview` 隔離原型 Draft，既有正式頁及 v2 草稿不改，仍不發布 | 採用（Terris） | 「直接新開一頁 draft 放入我看看」；指定 Webflow 插件 | v3 製作階段僅本機檔案的範圍限制 |


## v4 採用（2026-10-14）

Terris 先要求討論，再以「ok」確認架構：

- 全英文；Jubo AI 為領域技術能力與資料／知識基礎，N.Copilot 為對話應用，Amy／iBee 為系統 add-ons。
- 白底漸進顯色、平滑 glowing orb 與玻璃／長虹玻璃。取代 v3 全頁粒子及「所有 AI 都是 N.Copilot 星芒」的敘事；原 logo 幾何保留，只用於 N.Copilot。
- 原版五類資料與五種用途全部呈現，資料可選取並標出相關能力。
- 構想區為明示可能性的「What if」提問，取代早期「不放探索段」的裁決；不宣稱構想已上線。
- v4 另存新檔，保留 v2／v3 比較；同一已授權隔離 Draft 更新來源，保留原 slug、不 Publish、不動共用資產。

來源與實作對照：[v4 架構與驗收](reference/原型v4架構與驗收_2026-10-14.md)。

## v5 最新裁決（2026-10-15）

Terris 指出 v4 版型變成制式介紹；保留其玻璃與漸層材質，重新採用 v3 置中、捲動慢慢揭露的氛圍。球體獨立出現、與滑鼠互動，不放環繞卡片，配色與玻璃按鈕對照既有 Jubo CTA。

本輪以 v5 新檔實作，v3／v4 保留比較；同一隔離 Draft 更新，未授權發布。[架構與驗收](reference/原型v5置中捲動與互動驗收_2026-10-15.md)。


## v6 質感調整（2026-10-15）

Terris 認為 v5 質感不足，要求接近 OpenAI 風格。以近黑文字、留白與單一視覺焦點重整；保留置中慢速揭露、Jubo 青色互動球體與原 CTA，降低全頁玻璃／漸層裝飾。系統 Helvetica／Arial 僅作隔離原型排版研究，不改全站字體。

OpenAI 即時站 403，改看 Mobbin 的實際靜態截圖；不宣稱觀察到即時動畫，不引入其素材或程式碼。v6 另存，保留 v5 比較；同一 Draft、不 Publish。[來源、架構與驗收](reference/原型v6極簡質感與驗收_2026-10-15.md)。


## v7 依原規劃精修（2026-10-19）

Terris 認為 v6 Draft 很不好看，要求依 git 脈絡回到原先規劃。v7 判定並恢復被 v6 移除的已確認規劃：v4 的白底漸進顯色、glowing orb、磨砂與長虹玻璃；字體回到官網 Poppins 與 18px 內文（v6 的系統 Helvetica／Arial 研究不再沿用）。保留 v5 的置中逐幕揭露、獨立互動球體、Jubo CTA，以及 v4 的英文資料 → 能力 → 應用架構與 What if 標示。

執行層調整（Claude 實作決定）：16 個單行畫面收斂為 7 章；sticky 章改為依捲動離散切換，取代捲動綁定透明度造成的半透明殘影；Possibilities 改為自然流逐字顯現。v7 另存新檔，v2–v6 保留；Webflow Draft 未更新、未 Publish。[對照與驗收](reference/原型v7依原規劃精修與驗收_2026-10-19.md)。


## v8 捲動驅動 AI 體驗（2026-10-19）

Terris 看完 v7 後提供新參考並指示：Jubo AI 主視覺為長虹玻璃後的流動漸層光、磨砂玻璃圓與玻璃輸入列，需循環且可互動；整頁為捲動觸發的一連串動畫，是 AI 體驗與展示，不要太資訊型、要 high-tech。取代 v7 的資訊型章節（逐類資料卡、能力視窗、原則三欄）。

實作決定（Claude）：7 場景、每場景一句文字；桌機以 GSAP ScrollTrigger pin＋scrub（僅隔離原型載入），手機與 reduced-motion 不 pin；漸層改藍 → 紫 → 青（依參考），Jubo 青保留於品牌字與 N.Copilot。v7 保留比較；Draft 未更新、未 Publish。[紀錄](reference/原型v8捲動體驗與驗收_2026-10-19.md)。


## v9 沉浸式中文敘事（2026-10-19）

Terris 看完 v8 後指示：取消主視覺圓形，只用玻璃帶出模糊漸層代表思考；全頁改繁體中文並依原 Jubo AI 頁內容潤飾；Amy／iBee 不放框；整頁沉浸式、以 motion graphics 說故事；故事主軸為「Jubo AI 不是產品，是 Jubo 每一套照護系統背後的技術，並持續長出好用的小工具」，需交代資料種類、資安（避免被誤解為拿他人資料做產品）、已完成的應用，以及粗大標題登場的 N.Copilot 對話框。取代 v7 的英文全頁決定與 v8 的玻璃圓主視覺。

實作決定（Claude）：資安只使用 `/security` 已查核的八項；不寫「不用於訓練」、多因子驗證、AES 位元數、去識別化；三項文案待核准（見紀錄 §3）。CTA 文字改為站上一致的「預約諮詢」。[紀錄](reference/原型v9沉浸式中文敘事與驗收_2026-10-19.md)。


## v11 主視覺與技術圖（2026-10-19）

Terris：長虹玻璃思考光是主視覺，但不能是一整塊 panel；v10 技術圖很醜。決定：主視覺改為五片高低錯落的直立長虹玻璃鰭片，浮在無邊界柔光上；媒體範圍取消邊框、圓角與陰影，光在邊緣前淡出。技術圖與能力清單改用資安頁的做法：Lucide 圖示加漸層筆畫與漂移模糊光、細曲線與流動光點。SVG 不再使用 `preserveAspectRatio="none"`，路徑改由 JS 依實際像素計算。取代 v10 的圓角面板與虛線 X 圖。[紀錄](reference/原型v11長虹玻璃思考光與技術圖_2026-10-19.md)。

## v10 視覺重整（2026-10-19）

Terris 認為 v9 紫色過多、很醜，指示先用 Mobbin 研究現行 AI 公司網站。實際檢視 Claude、OpenAI、ElevenLabs、Intercom、Superhuman、Air、Cursor、Lattice、Notion、Amigo、Ease 等截圖後決定：暖米白底、近黑字、Jubo 青為唯一強調色、取消漸層字；長虹玻璃思考光只放在三個大型圓角媒體面板內，改用青／天空／薄荷／沙色。取代 v8–v9 的藍紫配色與全頁光場。故事、文案、互動不變。[紀錄](reference/原型v10暖白底與Mobbin參考_2026-10-19.md)。

## 原生動態頁（2026-10-19）

Terris：原型的風格與 motion graphic 不夠好，要直接用 IX3／GSAP 在 Webflow 做到 After Effects 等級，並覆蓋 Draft。決定：Draft `/ai/jubo-ai-v2` 以原生元素重建 11 個場景；玻璃鰭片與光由頁面錨點元素定義，單一 WebGL canvas 依可見場景混合錨點並阻尼追隨（連續鏡頭）；IX3 負責 Designer 可見的進場，GSAP 負責 pin／scrub 與互動，目標不重疊；桌機 scrub、手機與矮視窗 flow、減少動態 still。`motion.js` 以 jsDelivr 固定 commit＋SRI 載入（內嵌過長）。取代 v7–v11 的 iframe 單檔原型做法與 Draft 上的 Codex v6 原生版本。未授權 Publish。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md)。

## 光之花瓣主視覺（2026-10-28）

Terris 不喜歡玻璃設計，附 Bloom、紫色光團節點、AI Popup、Verba 參考。決定取參考的形體語言：半透明層疊花瓣、柔和邊緣光、白卡內粉彩光暈、Bloom 式輸入列；配色維持 2026-10-19 的無紫色裁決（青、天空、薄荷、蜜桃），也不採用參考中的大圓球與虛線圓。取代 v11 以來的長虹玻璃鰭片與磨砂玻璃卡。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#8-2026-10-28主視覺由長虹玻璃改為光之花瓣)

## 長虹玻璃 S 形光帶（2026-10-28）

Terris 以兩張參考指定主視覺動畫：細密長虹玻璃後的 S 形粉、藍、青光帶，呈階梯折射，無邊框。決定 WebGL 改畫這條光帶，取代同日稍早的花瓣。主視覺光帶依參考帶粉與淡紫，是對 2026-10-19「無紫色」的局部調整，只用在主視覺；版面其他部分仍以 Jubo 青為強調色。白卡、提示按鈕等介面調整保留。[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#9-2026-10-28主視覺改為長虹玻璃後的-s-形光帶)

## 產品影片情境（2026-10-31）

Terris 請研究 Plaud 產品影片與 What Ships 影片，把設計情境帶到頁面。決定只帶入不需要新宣稱、不需要實拍素材的三個手法：示意個案人物開場（明確標示「示意個案」）、回答附來源卡片（沿用既有示意來源名稱）、點陣按壓漣漪。實拍人物情境因為沒有授權照片而不做，也不生成人物影像。這些裝飾性元素由 `motion.js` 產生並設為 `aria-hidden`；可讀內容仍是 Webflow 原生元素。[細節](reference/原生動態頁_IX3與GSAP_2026-10-19.md#10-2026-10-31帶入產品影片情境人物開場回答附來源點陣漣漪)

## 產品畫面卡片（2026-10-31）

Terris 要求以卡片呈現並有實際畫面。決定沒有真實產品截圖時，用原生 Webflow 元素做「示意畫面」卡片，而不是放圖片：Designer 可以改字，也能逐項做動態。卡片標示示意，內容只用既有說法與虛構示意資料（姓名以○○遮蔽）。[細節](reference/原生動態頁_IX3與GSAP_2026-10-19.md#11-2026-10-31五個場景改為產品畫面卡片)

## 統一標誌與 AI 功能目錄（2026-12-14）

| 決定／提案 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|
| N.Copilot 保留文字標；藍色星芒改為整個 Jubo AI 的標誌 | 採用（Terris） | 對話 2026-12-14；2026-12 會議「橫向整合為統一的 Jubo AI logo」 | 2026-10-14 v4「原 logo 幾何只用於 N.Copilot」 |
| AI 功能陸續上線，需要一個地方歸納與介紹（科技感、SaaS） | 需求（Terris） | 對話 2026-12-14 | — |
| `/ai/jubo-ai` 改為 Hub：功能目錄用新的 CMS Collection「AI 功能」；不改共用的「功能介紹」Collection（產品線的做法見下一節） | 採用（Terris，同日） | [提案](reference/架構改版提案_AI功能目錄與統一標誌_2026-12-14.md) §4 | 每項功能一個手工釘選場景 |
| 星芒三個狀態（idle／thinking／done）承擔「AI 正在思考」；Aurora 漸層只在思考與完成時出現 | 採用，已實作於 Hub 示意操作 | 提案 §6；`custom-code/poc/n-copilot-logo-motion-v2.html` | 以背景光帶表現思考 |
| 「自家訓練」在研發與資安確認前不寫；先寫「懂照護的格式與範本」與原生整合 | 沿用；Hub 頁面沒有寫訓練，待研發與資安確認 | 2026-10-14 研究彙整 §5；提案 §5 | — |
| 提案階段只做本機原型，不操作 Webflow | 實作決定（Claude） | AGENTS.md：未授權不 Publish、不動共用資產；架構尚未確認 | — |

## Jubo AI Hub 採用與實作（2026-12-14）

Terris 看完提案與品牌規範後的指示（對話 2026-12-14，附 N.Copilot Brand Style Guide 原檔）：「ok 改成 hub」「Jubo AI 橫式」「可以開 CMS，蓋在現有的」「一定是要高級、國際化的視覺設計，同時符合我們的設計規範」「增加敘述，像是客戶見面會這樣滿版的設計，lock or scroll」「build a perfect motion animation for brand experience」。（標點略作整理；原文「滿本」依文意記為「滿版」。）

| 決定 | 誰決定 | 依據／原因 | 取代的做法 |
|---|---|---|---|
| 採用 Hub 架構 | Terris | 上述指示 | 11 個場景的捲動影片（`jubo-ai-film`） |
| 標誌用星芒＋「Jubo AI」橫式鎖定組合 | Terris | 上述指示 | 頁面上沒有 Jubo AI 標誌 |
| 新開 CMS Collection「AI 功能」；覆蓋現有 Draft `/ai/jubo-ai-v2` | Terris 授權 | 上述指示。授權範圍是建立 CMS 與覆蓋 Draft，**不含 Publish** | 另開新 Draft 頁 |
| 前半滿版敘事、桌機釘選（lock），其餘裝置一般捲動（scroll） | Terris 指定方向；釘選條件由 Claude 定 | 站上 GSAP 規範：手機不釘選、減少動態要有替代、沒有 JS 也要能讀 | 全頁一般捲動的 Hub 原型 v12 |
| 品牌動態用品牌規範的 Star flare depth composition：捲動潛入星芒中心 | Claude 提出 | 規範的 Design elements 一節列為官方裝飾語彙；形狀全部來自原稿，沒有新設計的形狀 | 前一版的長虹玻璃 S 形光帶 |
| 全頁淺色；結尾 CTA 用 Aurora 漸層配白色星芒 | Claude | 站上規範不允許深色滿版區塊；品牌規範要求白色標誌放在 Aurora 上 | — |
| 產品線用 Collection 上的四個開關，不關聯共用的「產品類別」 | Claude | Webflow 原生的條件顯示可以直接綁開關；「專案導入」不在「產品類別」裡，不想為此改共用 Collection | 提案 §4-3 的關聯欄位 |
| 功能卡片不做介紹彈窗；Collection 範本頁先留白 | Claude | 彈窗內容還沒有經過產品線確認；有「外部連結」的卡片直接連到既有頁面 | 原型 v12 的功能介紹彈窗 |
| 「最新上線」由 CSS 決定顯示哪幾筆（有填日期、最多 5 筆），Collection List 只排序 | Claude | Webflow MCP 設定 Collection List 篩選被伺服器拒絕；CSS 做法不靠 JavaScript，Designer 之後手動加篩選也不衝突 | Collection List 篩選 |
| Teal Air 與 Aurora 以色碼寫在頁面樣式與程式碼，不新增 Variable | Claude | AGENTS.md 不直接改共用 Variable；是否建立由 Terris 決定 | — |
| 沿用舊版三個 IX3 的 ID，改寫成 Hub 的三個互動 | Claude | 三個都是只作用在這一頁的互動；其中兩個的內容與舊版相同，只需改名 | 刪除後重建 |
| `motion.js` 以 jsDelivr 固定 commit＋SRI 載入 | 沿用 2026-10-19 的做法 | 內嵌過長；長期承載方式仍待 Terris 決定 | — |

維持的界線：示意操作的畫面是原生元素、標示「示意」，內容是虛構資料；沒有生成人物影像；沒有寫「自家訓練」；沒有修改共用 Component、utility 或 Variable。

## 退回 Hub，改用官網元件＋走讀敘事重做（2026-12-15）

Terris 看過 Draft 上的 Hub 後的回饋（對話 2026-12-15）：「你設計的風格和顏色跟 component 都不符合官網規範，hero 的部分也很糟，上一個版本還比較好」「可以完全去 copy 一些高級的 SaaS AI 網頁的設計嗎？」「原來的邏輯你也沒有放到裡面，我們原來的 Jubo AI 的內容都要放進去：關於我們收集哪些資料、哪些資料會變成什麼樣的產品等等，然後實際上有哪些產品」，並指定參考 `https://www.contentarchitecture.dev/`：「參考這個，完整的 go through」。

| 決定 | 誰決定 | 依據／原因 | 取代的做法 |
|---|---|---|---|
| 2026-12-14 的 Hub 視覺不採用 | Terris | 上述回饋 | 星芒 WebGL 首屏、自訂配色與元件 |
| 原頁 `/ai/jubo-ai` 的內容全部保留，順序為「收集哪些資料 → 資料變成什麼 → 實際有哪些產品」 | Terris | 上述回饋 | Hub 重寫的四句敘事與示意操作 |
| 版面與動態參考 contentarchitecture.dev：左文右圖首屏、捲動潛入、釘選大數字與逐列清單、編號條列、可操作的總覽、左側固定標題的清單 | Terris 指定參考站 | 上述回饋 | Mobbin 參考的 Hub 版型 |
| 只參考版面、結構與動態，不取用參考站的素材、標誌、程式碼、字體與文案；視覺一律用官網既有的 class、元件與變數 | Claude | 著作權與品牌一致；Terris 要求符合官網規範 | — |
| 參考站的深色段落改用官網的淺色漸層底 | Claude，**待 Terris 確認是否要例外** | `docs/inventories/設計變數與色彩.md` §6-1：除 Footer 外不得有深色滿版區塊 | 深色段落 |
| 原頁四段（Suite、N-Copilot、同樣是 AI、CTA）直接沿用已發布的元素，一字不改 | Claude | 「原來的內容都要放進去」；不重刻既有段落 | 重寫 |
| 先交本機預覽、Section Flow 與元件對照表，Terris 確認後才動 Designer | Claude | `docs/standards/設計權威分層與頁面選擇矩陣.md` §1；前一版直接覆蓋 Draft 後被退回 | 做完直接覆蓋 Draft |
| 產品總覽標題寫「做進產品裡的 Jubo AI」，不寫「已經上線」 | Claude | CMS 裡有「即將推出」的項目 | — |

維持的界線：沒有寫「自家訓練」；沒有生成假的產品畫面、人物或客戶標誌（流程圖是文字與標籤，不是仿製 UI）；沒有修改共用 Component、utility、Variable 或 Slater 依賴的 class；未 Publish。

環境變更：為了讀參考站，Terris 核准把 `www.contentarchitecture.dev` 與 `contentarchitecture.dev` 加入雲端環境 `jubo_webflow` 的網路允許清單（2026-12-15）。

## 新方向：Quiet 質感＋玻璃與漸層＋雕琢的思考球＋影片式敘事（2026-12-15）

Terris 看過走讀版的截圖後（對話 2026-12-15）：「這種影片敘述就很好」（seasats.com/#heavyfish、varsity.vc）、「你先研究一下他們的 code，也可以在 Mobbin 找到」、「Jubo AI 頁面要以往不一樣，原來有個 draft quiet，他有做出那種風格，可以搭配一些玻璃跟 gradient」、「球的思考動畫不夠好，你可以更雕琢」、「find more motion graphic」；並問能否安裝開源技能庫 iart-ai/motion-skills。

| 決定 | 誰決定 | 依據／原因 | 取代的做法 |
|---|---|---|---|
| Jubo AI 頁的視覺不必和其他頁一樣；以原型 v6「Quiet」的質感為基礎，加入磨砂玻璃與漸層 | Terris | 上述指示 | 走讀版只用官網既有元件的做法（內容順序保留） |
| 思考球重新製作，動態要比 v6／v7 精緻 | Terris | 上述指示 | v6 的球體 |
| 敘事採影片式（參考 seasats、varsity），先研究參考站的實作 | Terris | 上述指示 | 文字環潛入 |
| 第三方技能庫先依 `docs/standards/外部AI資源評估與採用紀錄.md` 審查，只收用得到的技能 | Claude | 該文件的規則：未經評估不得引入 | 直接 `npx skills add` |
| 仍先做本機預覽，Terris 確認後才動 Designer；不 Publish | Claude | 同前 | — |

環境變更：為了研究參考站，Terris 核准把 `seasats.com`、`www.seasats.com`、`varsity.vc`、`www.varsity.vc` 加入雲端環境 `jubo_webflow` 的網路允許清單（2026-12-15）。Instagram 參考連結在這個環境打不開（主機不在允許清單，且貼文需要登入）。

## 2026-12-15 — 動畫改用 3D 算圖的質感；製作工具的選擇

- **背景**：Terris 不喜歡平面向量的標誌動畫，提供玻璃泡泡球與 IBM Quantum 品牌影片兩個參考，要求研究新的製作工具。
- **決定（Claude 提出，待 Terris 確認）**：這種質感以 Blender 離線算圖製作；需要即時互動的地方用 WebGL shader 版，外觀向 Blender 版對齊。平面向量版（`logo-motion.*`）只保留作為拆解依據。
- **球與標誌的關係**：回答狀態的放射光芒收成品牌的四角星，四角星再展開成星芒標誌的兩片翼。球與標誌是同一個識別，不是兩個圖。
- **顏色**：參考是粉、淡紫、青的淡彩。這裡以品牌青色系為冷端、淡紫為暖端，粉與淡黃只留在薄膜虹彩；全程淺色底。
- **與既有規範的出入**：設計權威文件禁止「抽象 AI 圖」。思考球是 Terris 明確指定的方向，以他的指示為準；頁面上仍不做假的產品畫面。
- **未決**：思考球在頁面上用影片迴圈、捲動逐格播放還是即時版；Rive 是否導入（待實測）；Teal Air 與淡彩色是否建立 Webflow Variable。

## 2026-12-15 — 影片敘事版：球用捲動逐格播放

- **背景**：思考球在頁面上的用法原本列為待 Terris 決定（影片迴圈／捲動逐格／即時 WebGL）。為了不讓頁面停在原地，Claude 先選一種做出預覽。
- **決定（Claude 提出，待 Terris 確認）**：採「捲動逐格播放」。理由：Terris 指定的參考 seasats 就是這個做法；Blender 版最接近他給的泡泡球參考，即時版較平；影格很小（227 張合計約 1.7 MB），手機也播得動；四個狀態正好對上「收集資料 → 變成什麼 → 產品」的敘事。
- **代價**：球不能即時回應滑鼠或輸入；影格要另外找地方放（Webflow Assets 或 repo）；解析度固定，2 倍螢幕上略軟，要更銳利得重算。即時版 `orb.js` 保留，日後需要互動時可換上。
- **整體色調**：為了讓影格的底色融進頁面，影片段與產品目錄的背景是淡紫到淡藍，比官網其他頁更偏紫。這是配合算圖的結果，也符合 Terris 給的參考圖；若要更靠近品牌青色，需要把球的底色改掉重算。
- **與既有規範的出入**：置中的一屏一訊息排版、淡紫天空、毛玻璃卡都不是官網其他頁的樣子，依 Terris「這一頁要跟以往不一樣」的指示；沒有深色區塊、沒有假的產品畫面，按鈕與標籤仍用官網元件。

## 2026-12-15 — 影片敘事版進 Webflow：文字 eyebrow、Jubo 青配色、影格放 Webflow Assets

| 決定 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|
| 影片敘事版的方向可行，先做到 Webflow 上 | 採用（Terris） | 2026-12-15 回覆「好…你可以先做到 webflow 上面」。這是寫入 Draft 的授權，**不是 Publish 的授權** | 等確認後才進 Designer |
| **Jubo AI 標誌不能當 eyebrow** | 採用（Terris） | 2026-12-15 回覆 | 首屏最上面的橫式標誌鎖定組合；改成文字的 `section_tag`「Jubo AI」 |
| 球與動畫呈現的顏色改成 Jubo 的顏色；Draft 先用「Jubo 青」 | Draft 暫用，**配色待 Terris 從六組中選定** | 2026-12-15：「顏色上有辦法調整成 Jubo 的顏色嗎，或是其他配色，給我幾個選項」「我指的是球的顏色還有動畫中呈現的顏色」 | 原始算圖的淡紫 |
| 配色先用後製（`grade.py` 在 OKLab 裡重新對應色相），不重算 3D | 實作決定（Claude） | 一次可以比較六組；重算一組約 1 小時。定案後再用 Blender 以該配色重算 | 每組都重算 |
| 天空的顏色跟著球換，仍只用站上變數（Jubo 青：`--primary--accent`、`--gradient--blue`、`--gradient--light-teal`） | 實作決定（Claude） | 影格帶底色，天空要和它接得起來；色彩一律綁變數 | 淡紫天空（`--gradient--purple`） |
| 影格放 Webflow Assets，不放進 repo；用清單載入 | 實作決定（Claude） | AGENTS.md 不提交大型素材；Webflow 的檔案網址帶各自的 id，無法用編號推出，所以頁尾放一份 id 清單（`webflow-assets.json`） | 放進 repo 由 jsDelivr 提供 |
| 不建立 Assets 資料夾，234 個檔案留在根目錄 | 實作決定（Claude），待 Terris 決定是否整理 | 資料夾建立後不能用 API 刪除，屬於不易復原的變更 | — |
| 帶變數的漸層在 head 程式碼再寫一次 | 實作決定（Claude） | Webflow 匯入樣式時把漸層裡的 `var()` 換成色碼（讀回發現 7 處）；head 裡的版本讓發布後的顏色仍跟著變數 | 只靠 Webflow 樣式 |
| 原頁的十個圖示直接從 legacy archive 搬到新的玻璃卡 | 實作決定（Claude） | 同一批 HtmlEmbed，不重畫、不複製 SVG；已發布的原頁不受影響。archive 裡的原卡片段因此沒有圖示 | 重新建立圖示 |
| 前一版 Hub 的元素從 Draft 移除；同名的 15 個舊樣式刪掉重建，其餘約 130 個未使用的舊樣式先留著 | 實作決定（Claude） | Hub 已被退回；同名樣式不刪會沿用舊的屬性。其餘樣式的清理留給人確認 | — |
| 只存在於 Draft 的 trust 段不放進新版，留在 legacy archive | 實作決定（Claude） | 新版的段落順序以已發布原頁的內容為準 | — |

## 2026-12-15 — 沉浸式循環版：Jubo 青定案、球改為進場後循環、首屏只留標誌與標題

Terris 在 Designer 看過 Draft 後的回饋（語音輸入的英文，原文摘錄於「依據」）。

| 決定 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|
| **配色定案：A「Jubo 青」** | 採用（Terris） | 「The current color in the draft is perfect」 | 六組待選 |
| **球不再跟著捲動逐格播放**；進到某一幕就照時間自然循環 | 採用（Terris） | 「the animation is bad because it's glitch and the FPS is very low」「maybe it's not per scrolls… when you enter through a certain section, the animation will loop, so it will be very natural. Nowadays per scroll is very strange」 | 同日稍早「球用捲動逐格播放」的決定 |
| 首屏拿掉 eyebrow、兩個按鈕與「向下捲動」提示，只留 **Jubo AI 標誌、標題與球** | 採用（Terris） | 「remove the eyebrow in the headlines」「remove the buttons in the hero sections」「you don't have to use the word called scroll down」「I haven't seen any Jubo AI's logos」 | 文字 eyebrow＋兩個按鈕＋捲動提示 |
| **進頁時先隱藏導覽列**，做成沉浸式開場 | 採用（Terris） | 「when you enter this page, you should hide your header first. So it's a very immersive experience」 | 導覽列一直顯示 |
| 開場白縮成一句（「Jubo AI 為簡單而生／少一點文書，多一點照護。」），下面四個標籤（彙整、分析、提醒、追蹤）依序跳出 | 採用（Terris），用字待確認 | 「the second part of the section is too many words. You can just simply one sentence like Jubo AI is built for simplicity… you have 4 different tags, and tags will pop up」 | 逐字亮起的長段開場白 |
| 球下方的小標籤改成球旁邊的「思考模式」：文字像 ChatGPT 那樣一個字一個字打出來 | 採用（Terris） | 「you don't have to be like tag… create a thinking mode… the word is typing, so it's one word and another, not just float out」 | 球下方浮出的膠囊標籤 |
| 「實際有哪些產品」清單與「最新進展」先不顯示，等內容齊了再開 | 採用（Terris） | 「you can delete the actual products list now or hide it, and we will manage it until it's full of contents」「remove the latest updates」 | 兩段都顯示 |
| 「同樣是 AI，Jubo 特別在哪？」的比較移進上方的影片段，成為其中一幕 | 採用（Terris） | 「remove the… comparison between the general AI to Jubo AI. I think you should add this comparison in the animations at the top」 | 頁面下方獨立的比較段 |
| 文案改成摘要式、更精準 | 採用（Terris） | 「be more precise and more like summaries」 | 2026-12-15 稍早「原頁文字全部保留」的做法（該項不再適用於影片段） |
| 導覽列只用這一頁的程式碼隱藏，不改 Navbar Component | 實作決定（Claude） | Navbar 是全站共用的 Component。捲回頁面頂端、滑鼠移到畫面上緣、或用鍵盤 focus 到導覽列時會出現；沒有 JavaScript 時照常顯示 | 修改 Component |
| 產品清單與最新進展用 Webflow 的「隱藏」設定，元素、Collection List 與 CMS 綁定都留著 | 實作決定（Claude） | 之後只要把兩段改回顯示即可；Terris 說的是「delete or hide」 | 刪除兩段 |
| 原本的比較段移到隱藏的 legacy archive（錨點改為 `ai-why-legacy`），沒有刪 | 實作決定（Claude） | 那一段是已發布原頁的內容，不是這次做的；`#ai-why` 改由影片段的比較幕使用 | 刪除原段 |
| 「Jubo AI」字標暫用 Poppins 文字，配正式的星芒標誌 | 實作決定（Claude），**暫代** | 橫式字標的原稿還沒拿到；星芒照原稿，不變形、不改色 | — |
| 只拿掉首屏的 eyebrow；各幕的小標（「我們收集哪些資料」「資料變成什麼」等）留著 | 實作決定（Claude），待 Terris 確認 | 回饋裡說的是「the eyebrow in the headlines」「First…the Jubo AI logos and the headlines」，指首屏 | — |
| 原頁的 Jubo AI Suite 與 N-Copilot 兩段留在影片段之後 | 實作決定（Claude），待 Terris 確認 | 回饋只點名產品清單、最新進展與比較段 | — |
| 四段循環共用同一個相位、每段 4 秒 96 格；換幕時交叉淡化 | 實作決定（Claude） | 任何時候切換，泡泡都在同一個位置與大小，不會跳 | 一條 12 秒的連續影片 |
| 回答幕開頭的光芒（`burst`）沿用前一版影片的第 172–215 格 | 實作決定（Claude） | 這 44 格已經是 Jubo 青，內容沒變。Webflow 以內容去重，上傳時直接回到原有的 44 個檔（網址檔名不變、面板顯示名稱變了） | 重算一段 |
| 影格清單放進 repo 的 `orb-frames.js`，和 `motion.js` 一樣由 jsDelivr 以固定 commit＋SRI 提供；Webflow 頁尾只放兩個 `<script>` | 實作決定（Claude） | 四段循環加光芒段共 428 個 Asset id（約 11,000 字元）。手動貼進 Designer 容易出錯，也不好維護；清單進 repo 後有版本紀錄，重算影格只要改 repo、換 commit | 把 id 清單直接寫在 Webflow 的頁尾程式碼（前一版 227 個 id 的做法） |
| **舞台蓋滿畫面時，讓站上的頁面背景（Page Gradient BG，`.home-gradient-bg`）休息**：只用這一頁 head 的 CSS 把它藏起來並暫停動畫，舞台離開畫面就恢復；不改共用元件 | 實作決定（Claude），待 Terris 確認 | 驗收的播放節奏那一步原本不過：1440×900 無頭 Chromium 每格 83–100 毫秒（約 10–12 格／秒）。逐項關掉來量：球本身畫圖 3 秒內合計約 1 毫秒；只把這一層藏起來，或只拿掉它的 50px 模糊，就回到每格 16.7 毫秒。這一層是固定滿版、漸層位置用 `@property` 持續變動，躲在舞台不透明的天空後面完全看不到，卻每一格都要重畫。把它塗成兩種顏色比對畫面四個角，確認舞台後面透不出來，藏起來不改變畫面。**量測環境是軟體繪製，真實裝置上能省多少沒有量過** | 不處理（掉格）；或修改共用元件（影響全站，不在這次授權內） |

## 2026-12-15 — 第二輪回饋與 Codex 文案

Terris 看過沉浸式循環版後的第二輪回饋（語音輸入的英文，「Drupal AI」是 Jubo AI、「Ant Copilot」是 N-Copilot），以及之後交來的 Codex 文案稿（14 段，「This is the wording revise from Codex. You can revise the mandarins accordingly.」）。

| 決定 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|
| **導覽列在影片段全程隱藏**，捲回頂端也不出現；只有鍵盤 focus 到導覽列時顯示 | 採用（Terris） | 「if I scroll up in the hero section, I can find the headers. That should be hidden」 | 捲回頂端或滑鼠移到畫面上緣時出現 |
| 一句話下面的四個標籤放大 | 採用（Terris） | 「that full text should be bigger」 | — |
| 比較幕：Jubo AI 那一側放標誌；光束從左邊進球、球亮一下、從右邊出去，Jubo AI 的卡片接著彈出 | 採用（Terris） | 「put the Drupal AI logo on it… a beams connect to from left and go through the circles and maybe it glows and to the right. And then Drupal AI's UI card just pops up」 | 兩張卡同時出現 |
| 資料、運用兩幕的卡片放慢；思考模式的狀態字在 4–7 個詞之間輪替 | 採用（Terris） | 「it can be a little bit slower」「4 to 7 different kind of wording… fetching, reasoning」 | 打完之後每 2.8 秒換一張卡、打到卡片名稱不停頓、狀態字固定（現在 3.6 秒、停 2.1 秒、狀態字每 1.9 秒換一個） |
| 產出之後加一幕「把時間留給需要你的人」：光芒後把成果交回現場的人，暖色、以人為本 | 採用（Terris） | 「it all depends on the people who use it. So it's back on the user and you give a warmth and human-centric vibes」 | 影片段停在產出幕 |
| **N.Copilot 段移到 Jubo AI Suite 之前** | 採用（Terris） | 「the Ant Copilot should be first, and then Drupal AI Suite」 | Suite 在前 |
| **全頁文案改用 Codex 稿**（影片段、N.Copilot、Suite、CTA、SEO、CMS 卡片） | 採用（Terris） | Codex 文案稿；Codex 註記「30 億筆」的統計口徑與截止日期、各功能的正式名稱、適用系統與開放狀態需在定稿時核對 | 第一輪 Claude 寫的摘要式文案 |
| 站上的平滑捲動（Slater 的 Lenis）恢復：球的影格等 `window.load` 之後（最多等 6 秒）才開始下載 | 實作決定（Claude） | Slater `60292.js` 在 `load` 之後、字型就緒時才啟動 Lenis；影格數百張，原本在 `load` 之前就開始抓，把 `load` 拖到 20 秒以上，看起來像平滑捲動消失。沒有改 Slater、沒有另外 `new Lenis()` | 影格在 DOMContentLoaded 就開始下載 |
| **首屏沒有加 Codex 稿的兩個按鈕（探索 AI 應用、預約諮詢）** | 實作決定（Claude），待 Terris 確認 | 第一輪 Terris 明確要求首屏不放按鈕；站上的按鈕是共用的 Glass Button Component。兩個指示衝突，先照較早、較明確的那一個 | — |
| Codex 稿的說明文字放在一句話下面（statement 幕），首屏仍只有標誌、標題與球 | 實作決定（Claude） | 首屏維持第一輪的沉浸式開場；說明需要一個能讀的位置 | — |
| **Codex 稿第 7 段（最新應用）與第 11 段（資料保護與使用原則）沒有新建** | 實作決定（Claude），待 Terris 確認 | 第 7 段與目前隱藏的產品清單、最新進展重疊，Terris 先前要求收起；第 11 段是新段落，要不要加、放哪裡需要 Terris 決定。文案已記在本專案文件 | — |
| N.Copilot 段的按鈕「洽談 N.Copilot 專案合作」與 CTA 的次要連結「洽談 AI 專案合作」沒有加 | 實作決定（Claude），待 Terris 確認 | 兩段原本沒有這個元素，CTA Section 是共用 Component、沒有次要連結的 prop；加按鈕要動元件結構 | — |
| N.Copilot 段原本「它不是一般聊天機器人…」與「N-Copilot 目前以專案型應用為主…」兩段由 Codex 稿的專案導入說明取代；Suite 段標題「Jubo AI Suite」改為「日常照護工作，也有 AI 協助」 | 採用（Codex 稿），原文記在 [現況](current-state.md) | Codex 稿第 9、10 段 | 原頁文字 |
| CMS「AI 功能」新增「卡片標題」欄位（slug `qia-pian-biao-ti`），「一句話」欄位改名「介紹」；`status` 選項（已上線／即將推出／專案導入）沒有改 | 實作決定（Claude） | Codex 稿的產品卡分成卡片標題與介紹；選項名稱 API 改不了，而且 Codex 註記開放狀態要定稿時核對，產品清單目前隱藏 | — |
| 產品名稱維持「Amy 全人脈絡透鏡」，沒有照 Codex 稿改成「Amy 透鏡」 | 實作決定（Claude），待確認 | 站上與 repo 其他頁用的是全名；Codex 註記正式名稱待核對 | — |
| 「把時間留給需要你的人」一幕用既有 Assets 裡的照護現場照片（住宿、日照、居服）與人物頭像 | 實作決定（Claude） | 設計權威分層：先用 Webflow 已核准的 Assets；沒有新生成任何照片 | — |
| 每月／每季的 AI 更新：提議另開一個輕量的 Collection「AI 更新紀錄」（日期、系統、標題、一行摘要、選填連結），用一個清單呈現 | **提案**，待 Terris 確認系統選項名稱後才建立 | 「we don't have to necessarily make too many efforts to maintain… just maybe like a list」；Codex 稿第 12 段的文案可直接用 | 「最新進展」從「AI 功能」的上線日期產生 |

## 2026-12-15 — 第三輪：光束精修、標題去逗號、首頁 hero 提案

Terris 第三輪回饋（語音輸入）：「the glowing animations and the beams, it's perfect. But can you also be a little bit polished? … make it more smooth and elegant, just like a circle itself」；「不用逗號 在標題裡面 可以刪除」；「AI先整理由照護人員確認 標題改成 AI 作為你最好的助理 幫助你完成工作 I think need a little bit twist」；「Maybe we can put [this circle] into the front page website's hero section. The now hero section is a card that it's too elderly… Or what do you think?」

| 決定 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|
| **光束與球緣光改用 Blender 算出的透明光影**（`custom-code/brand/jubo-ai/blender/light_sprites.py`：彗星光、細光線、球緣光暈），和球用同一套材質、景深與 Jubo 青調色；CSS 只移動 transform 與 opacity | 採用（Terris 要求更平順、優雅，像球本身） | 「make it more smooth and elegant, just like a circle itself」；動畫只用 transform／opacity（motion-jubo-context） | 2px 漸層光點＋硬邊青色光圈（clip-path） |
| 比較幕時間：1.5 秒光進球、約 2.3 秒抵達球緣、光暈沿上緣繞到右邊、3 秒送出、3.6 秒 Jubo AI 卡片彈出；每 6 秒一輪 | 實作決定（Claude） | 讓「進球 → 球裡處理 → 送出」看得出順序；光頭抵達時收尾巴再淡出 | 2.05 秒抵達、2.75 秒卡片、每 5.5 秒 |
| **可見標題去掉全形逗號**（比較、運用、產出三幕；Suite 小標；CMS 10 筆卡片標題改用空格或直接相連）；頓號「、」保留；隱藏封存區的舊標題不動 | 採用（Terris） | 「不用逗號 在標題裡面 可以刪除」；封存區是 `aria-hidden` 的原頁內容紀錄 | 標題帶「，」 |
| **產出幕標題改為「AI 是你的得力助理／專業判斷交給你」** | 實作決定（Claude），待 Terris 選定 | 依 Terris「AI 作為你最好的助理 幫助你完成工作」加一點轉折：上句是助理、下句把判斷交回人，保留原標題「由照護人員確認」的意思；避開「最好的」這種絕對最高級的說法。備選：「AI 是你的得力助理／陪你把工作做好」、「AI 先準備好／由你做決定」 | 「AI 先整理／由照護人員確認」 |
| 比較列的中文只在標點處換行（`word-break:keep-all`，放不下才任意換行） | 實作決定（Claude） | 平衡換行把「紀錄」「照顧」拆成兩行；Terris 要求更精緻 | 只有 `text-wrap:balance` |
| **首頁 hero 改用球：建議做「日出」版** — 進頁時球放大、低低地從標題下方升起，只有上緣一道慢慢呼吸的光；往下捲時球升起、縮小，停在既有四張產品畫面卡片中間，四張卡片的紀錄輪流化成光流進球。照片從 hero 移到下面的段落，人仍然在首頁 | **提案**，只有本機模擬，待 Terris 決定 | 首頁標題「重塑照護場域／為團隊打造新一代工作方式」：日出對應「新一代」；球在首頁代表整個照護平台（紀錄匯進來），在 Jubo AI 頁代表 AI 思考（讀取、思考、產出），同一顆球、兩種角色，不會讓首頁變成 AI 產品頁。首頁是全站流量最高的頁，實作時球用靜態圖當首屏、`load` 之後才播影格，減少動態時只留靜態圖 | 年長者照片＋產品畫面卡片 |

## 2026-12-15 — 第四輪：光在球緣接觸、產出的迸發循環

Terris 第四輪回饋（附比較幕與產出幕截圖）：「glow 還是有點粗糙 本身球體可能要跟著 get bigger and small 然後碰到的地方是要視邊緣 現在有超過邊緣才會有 animation」；「這個地方的動畫是要他每次 spark 之後再 glow 然後再跑一次 animation 很像是爆炸一樣 然後把他的知識給其他人 所以要重新設計 loop」。另同意首頁提案：「copy a front page and test it there」。

| 決定 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|
| **光頭與尾巴改用數值直接畫的柔光**（`light_sprites.py --paint`：在線性光空間疊高斯光——外圍薄霧、泛光、漸淡尾巴、兩條細絲、青色光暈、白色光核——再套 Jubo 青調色與抖色），1024×384；頁面上光頭固定 16rem×6rem，不隨光束長度拉伸 | 採用（Terris：還是有點粗糙） | 第三輪的 Blender 光頭在頁面上只有約 28px 寬、被放大成一顆扁平的飽和青色膠囊；柔光要的是平滑的明暗衰減，數值直接畫比算圖再柔焦乾淨，而且不需要 Blender。球緣光暈（corona）沿用第三輪 | 第三輪 Cycles 算的 comet／thread |
| **接觸點＝看得到的球緣**：光束的終點與出發點都放在 slot 半徑的 1.02 倍（從影格量出泡泡的可見邊緣），光頭用加速接近、在 72% 時正好抵達，**同一刻**球緣亮起 | 採用（Terris：碰到的地方是要視邊緣） | 第三輪光頭要穿過邊緣約 0.2 秒後才亮；改成同一個時間點 | 光束終點在球位框的邊、亮起延遲 |
| **球跟著脹縮**：比較幕光頭碰到時球放大到約 1.06 倍再彈回（約 0.5 秒）；產出幕蓄力時脹到約 1.08 倍、迸發後回到原大小 | 採用（Terris：球體要跟著 get bigger and small） | 只動 canvas 的 transform | 球大小不變 |
| **產出幕每 5.4 秒一輪：閃光 → 蓄力 → 迸發 → 送給四個人**。0 秒星芒中心白色閃光（兩道光芒對齊星芒的 −20°／70° 方向）→ 0.3–0.85 秒球緣亮起、球脹大 → 0.8 秒球從迸發影格的第 8 格（白色光核）重播、0.92 秒迸開 → 四道光同時從球緣射向四張卡 → 約 1.6 秒四張卡同時亮起、人點頭 → 收回星芒循環 | 採用（Terris：spark 之後再 glow，像爆炸一樣把知識給其他人） | 重播迸發影格不需要新算圖；從第 8 格開始，跳過思考環收攏的部分；四張卡同時收到才像「一次迸發分給大家」 | 卡片依序輪流、兩側光 |
| 閃光的光核用白色、光暈到 36% 才轉成淡青 | 實作決定（Claude） | 第一版閃光整顆淡青，疊在星芒的白色光核上反而變暗、看不出來 | — |
| 首頁 hero 先在首頁的 Draft 副本上測，不動正式首頁 | 採用（Terris） | 「copy a front page and test it there」；首頁是全站流量最高的頁 | 只有本機模擬 |

## 2026-12-15 — 第五輪：比較幕的光穿過球心；首頁副本上的日出球

Terris 第五輪回饋（附比較幕截圖）：「when the dots connect to the orb, it should go through the center and it glows. And from left to right. It's not from top to right. … it's a little bit too fast. It should be glows and transfer into the next UI card.」首頁：「copy a front page and test it there」。

| 決定 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|
| **比較幕：光從左到右直直穿過球心**。光頭碰到左緣（左緣亮、球脹大）→ 同一道光從左緣穿過球心到右緣（`jah-pass`，用同一張彗星光）→ 經過球心時球心亮起（`jah-core`，白色光核＋淡青光暈）→ 右緣亮起 → 細光送出 → Jubo AI 卡片外框亮起（`jah-card`，光交給卡片） | 採用（Terris） | 「go through the center and it glows … from left to right … transfer into the next UI card」 | 光暈沿上緣繞到右緣再送出 |
| 比較幕放慢：一輪 3.2 秒（原 2 秒），射進來的光 1.4 秒、送出 1.3 秒；每 7.5 秒一輪（原 6 秒）；第一輪卡片 4.35 秒彈出（原 3.6 秒） | 採用（Terris：a little bit too fast） | 放慢約 1.5 倍，接觸、穿過、送出三段各自看得清楚 | 2 秒一輪、每 6 秒 |
| 之後每一輪 Jubo AI 卡片的外框亮一下（淡青細框＋外光暈，只動 opacity） | 實作決定（Claude） | 第一輪卡片本身彈出；之後卡片已經在，用外框亮起表示「光交給卡片」 | 第二輪起卡片沒有反應 |
| **首頁 hero 日出球：只做在首頁的 Draft 副本 `home-orb-hero-draft`**，正式首頁不動；程式放在 `custom-code/home-orb-hero/`，素材全部沿用 Jubo AI 頁已在 Webflow Assets 的檔案 | 採用（Terris） | 「copy a front page and test it there」；首頁是全站流量最高的頁 | 只有本機模擬 |
| 首頁球不改 Designer 元素：球與光由 `home-orb.js` 放在 `.section_hero` 裡兩層 `aria-hidden` 的裝飾；照片只有在有 JavaScript 時才藏，沒有 JavaScript 或程式載入失敗時照片照常顯示 | 實作決定（Claude） | 不動共用 class 與元件；測試頁也要在最壞情況下完整；裝飾不進無障礙樹 | 在 Designer 新增元素、藏照片 |
| 首頁卡片的光從卡片中心出發、畫在卡片上面（卡片和球重疊時）；卡片中心也在球裡的那張不送 | 實作決定（Claude） | 桌機上四張卡片都和 600px 的球重疊，從卡片邊緣出發的光沒有空間；「卡片的紀錄化成光流進球」 | 模擬版從卡片邊緣出發、最短 40px |
| 首頁球的大小：桌機最大 600px（產品畫面區高度 92%、寬度 50% 取小），手機取寬度 62%；日出時放大 1.85 倍，球緣落在按鈕下方約 2.5rem | 實作決定（Claude） | 和第三輪模擬（Terris 看過）相同的構圖，依各尺寸的版面換算 | — |

## 2026-12-16 — 手機釘住影片段

- Terris：「手機版本的部分沒有辦法像電腦版有那種體驗嗎 我看都是好幾顆球」。直向手機與平板改用跟桌機一樣的釘住模式：舞台固定、同一顆球滑到每一幕的位置並播放該幕循環。
- 適用條件：寬 991 以下、高 480 以上、直向、未要求減少動態。橫向手機與很矮的視窗仍用一般捲動（每幕一顆靜態球），因為釘住後放不下文字與卡片。
- 高度：舞台用 100vh（網址列收合後的高度），內容排在 100svh 以內；`motion.js` 量舞台與球圖層的實際尺寸，不用 `innerHeight`，同樣的位置不重設 transform，所以網址列收合時球不會中斷滑動。
- 球的圖層在手機上約是畫面高的 70%（桌機是 100%），縮放接近 1，GPU 圖層較小。
- 比較幕在手機上改直向：光從畫面左緣射向球、停在球心亮起、從球的下緣往下送進卡片；「自行使用 AI 工具」卡片淡出、Jubo AI 卡片接手。整幕多停 1.2 秒，讓人先讀完左邊的卡片。
- 產出幕：左邊兩位在球上方、右邊兩位在下方，光射向卡片上緣或下緣的中點。
- 很矮的手機以 container query 收起交接卡補充說明與比較幕標籤（視覺隱藏，仍在無障礙樹裡）。
- head 接近 Webflow 每欄 50,000 字元上限，建置時去掉 CSS 註解（註解留在 repo 的 `head.html`），並在建置時檢查小於 46,000。
- 取代的做法：手機一律一般捲動、每幕一顆靜態球。

## 2026-12-16 — 取代 `/ai/jubo-ai` 的做法

- 換網址：保留兩頁、交換 slug（新頁 `jubo-ai`、舊頁 `jubo-ai-legacy`＋Draft），不在舊頁上重建內容。新頁的 page id 不變，Draft 期間的頁面程式碼、JSON-LD、OG 設定都直接帶上線；舊頁留著可回退。
- 站內連結：Webflow 的頁面連結記的是 page id，所以把 9 個連結改指新頁，而不是加 301。發布前已發布的 HTML 寫的是網址，不改也能用，但下一次發布就會變成舊頁的新網址（Draft，404）。
- 封存區用 Visibility: Hidden，不刪：HTML 不輸出，元素留著，之後要找舊文字或回退都還在。
- 導覽列維持整頁隱藏（Terris 的決定）。
- 發布：單頁發布需要 Enterprise，不可用；整站發布前先發 webflow.io 檢查，並讀另一個 session 的整站發布盤點確認一起上線的修改。
- 取代的做法：只改名（連結會跟著舊頁跑）、加 301（要另外維護轉址）、用 `-v2` 網址上線（網址不好看，外部連結與搜尋排名都在 `/ai/jubo-ai`）。

## 2026-12-16 — Jubo AI Suite 標題與手機顯示

- 標題改回「Jubo AI Suite」（Terris：「Jubo AI Suite 不見了 幫我加回來」）；說明段維持 Codex 稿「將 AI 運用在交班整理、家屬溝通與家訪紀錄…」，因為它直接說明下面三個分頁。取代先前「Suite 段標題改為『日常照護工作，也有 AI 協助』」。
- 手機顯示：用 page 專用 combo `.tab_component.is-ai-suite`，只在 767 以下設 `display:block`，沿用原本的分頁區與 Slater 分頁切換。
- 取代的做法：比照 `/company` 另做 `tab_component is-mobile` 一份元素（內容要維護兩份，圖片 class 要另加樣式）；直接改共用 `.tab_component`（會影響首頁與解決方案頁，AGENTS.md 不允許）。

## 2026-12-16 — 最後一幕只用一般淡入；別人的修改在 staging 時先不發 production

- 最後一幕的照片只做淡入（Terris：「改成正常的fade in就好」）。掃光、淡白遮罩、照片放大與輪流強調都拿掉，`motion.js` 不改（頁尾仍固定 `6a9d3e6`），只改 head 樣式，避免重新固定 jsDelivr 與 SRI。
- 照片框用 `aspect-ratio` 預留高度，而不是等照片載入後重新量球的位置：版面一開始就固定，球、標題都不會動；照片改 eager 讓它早點到。
- Terris 授權過整站發布（「you can publish the whole site if you do let me know」），但這次 staging 上有別人尚未說明的修改：`/resources/education` 對外的優惠與表單，而且 03:53Z 還有人在改。對外優惠是否可以上線不是這個專案能判斷的，所以停在 staging，請 Terris 決定。

## 2026-12-16 — 一次捲動換一幕

- 換幕用「直接跳到那一幕的捲動位置」，不是把每一幕的捲動距離縮短：縮短後滾輪、觸控板、手機的捲動量差很多，還是可能一次跳過好幾幕或要滑好幾次；直接跳則每種輸入都剛好一幕，舞台是 sticky，跳的時候畫面不動。
- 滾輪在捕獲階段先接住，不呼叫 `new Lenis()`、不改 Slater 的設定；跳過去與離開影片段都用站上那一個 Lenis 的 `scrollTo`，沒有 Lenis 時用原生捲動。Cookie 設定開著（Lenis 停止）時不處理。
- 觸控板與滑鼠用同一套判斷：220ms 內的事件算同一次捲動（含慣性）、力道突然加倍算新的一次；換幕後 0.7 秒內不接受下一次（按鍵 0.4 秒），快轉滾輪不會一路跳到底。
- 只攔釘住的影片段：第一幕往上、影片段外面、一般捲動版面都照原本捲；程式捲動（回到頂端、錨點、Home／End）不攔，避免回頂端時卡在最後一幕。
- 別人的修改在 staging 時先不發 production（沿用上一筆）：這次是 `/resources/education` 企業帳號段落被拿掉。
- 補充（同日，上線時）：慣性尾巴的判斷改成看力道。力道在減弱時停頓 0.5 秒以內都算同一次（頁面卡一下不會多換一幕）；力道沒有減弱（滑鼠一格一格）時停 0.22 秒就算新的一次；力道突然加倍仍算新的一次。間隔用事件自己的時間（`e.timeStamp`），不用處理的時間。
