# Jubo AI：照護知識、資料與應用

2026-12-16 更新：Webflow Draft `/ai/jubo-ai-v2` 的最後一幕改為「把更多時間留給照護」，並換上住宿型機構、日照中心與居家服務的三張新照片。詳見[現況](current-state.md)。

狀態：**2026-12-15 Webflow Draft `/ai/jubo-ai-v2` 已改為第二輪（七幕影片段、導覽列全程隱藏、N.Copilot 在 Jubo AI Suite 之前、全頁文案依 [Codex 文案稿](reference/Codex文案稿_2026-12-15.md)、CMS 卡片文案）。結構、樣式、頁面程式碼、SEO 與 CMS 都已寫入並讀回，本機驗收通過，見 [現況](current-state.md)。未 Publish，CMS 項目仍是 Draft。** 同日稍早的沉浸式循環版是這一版的基礎；2026-12-14 的 Hub 已於 2026-12-15 退回並從 Draft 移除。

- 工作分支：v1–v6 在 `claude/jubo-ai-agentic-redesign`（[Draft PR #24](https://github.com/TerrisLiao/jubo-webflow/pull/24)）；v7 在平台指定分支 `claude/confident-ramanujan-fivatw`，以 PR #24 head `e6a6c0e` 為基底接續，未改寫原分支。
- 2026-12-14 起的架構提案在平台指定分支 `claude/inspiring-cori-j63698`，以 `claude/confident-ramanujan-fivatw` head `e6bddc1` 快轉後接續，未改寫原分支。
- **現行版本：第二輪（沉浸式循環版的修訂）**（影片敘事版的修訂；資料夾名稱沿用 `jubo-ai-hub`），來源 [`custom-code/jubo-ai-hub/`](../../../custom-code/jubo-ai-hub/README.md)（sections、page.css、head.html、motion.js、features.json、frames.py、grade.py、webflow-assets.json、build.py）；球的算圖來源 `custom-code/brand/jubo-ai/blender/`；品牌幾何 [`custom-code/brand/jubo-ai/`](../../../custom-code/brand/jubo-ai/README.md)；驗收 `tools/verify-jubo-ai-hub.js`。
- 架構依據：[AI 功能目錄與統一標誌提案](reference/架構改版提案_AI功能目錄與統一標誌_2026-12-14.md)（2026-12-14 採用）；提案階段原型 `custom-code/poc/jubo-ai-hub-v12.html`。
- 前一版（已由 Hub 取代）：原生動態頁，來源 `custom-code/jubo-ai-film/`；[分鏡、Webflow 實作、驗收與限制](reference/原生動態頁_IX3與GSAP_2026-10-19.md)。驗收 `tools/verify-jubo-ai-film.js`。
- 前一版原型 v11：`custom-code/poc/jubo-ai-agentic-v11.html`；[主視覺、技術圖與資安頁差異](reference/原型v11長虹玻璃思考光與技術圖_2026-10-19.md)。
- v10（配色基礎）：`custom-code/poc/jubo-ai-agentic-v10.html`；[Mobbin 參考與視覺調整](reference/原型v10暖白底與Mobbin參考_2026-10-19.md)。
- v9（故事與文案來源）：`custom-code/poc/jubo-ai-agentic-v9.html`；[故事線、文案來源、互動與驗收](reference/原型v9沉浸式中文敘事與驗收_2026-10-19.md)。
- v8（同日，英文捲動展示）：`custom-code/poc/jubo-ai-agentic-v8.html`；[場景、參考與驗收](reference/原型v8捲動體驗與驗收_2026-10-19.md)。
- v7（同日稍早，Terris 看完後改方向）：`custom-code/poc/jubo-ai-agentic-v7.html`；[原規劃對照、章節與驗收](reference/原型v7依原規劃精修與驗收_2026-10-19.md)。
- **Webflow Draft**：[`/ai/jubo-ai-v2` Designer](https://jubo-health.design.webflow.com/?pageId=6a8e58aec01bc6cda7004324) 2026-12-15 已改為沉浸式循環版（取代同日稍早的捲動逐格版；Hub 的元素已移除），未發布；細節見 [部署紀錄](deployment.md)。隔離預覽 `/jubo-ai-v3-preview` 仍為 v6 iframe，未動。正式 `/ai/jubo-ai` 未動。
- v6 紀錄：[架構、參考與驗收](reference/原型v6極簡質感與驗收_2026-10-15.md)。v2–v6 與品牌 SVG 保留未改；[v4 歷史驗收](reference/原型v4架構與驗收_2026-10-14.md)、[v3 原交接](reference/codex-v3-交接.md)、[原 Draft 承載紀錄](reference/Webflow原型預覽草稿_2026-10-14.md)。
- 接手先讀 AGENTS.md → current-state → tasks → decisions。

## Jubo AI Hub（2026-12-14；2026-12-15 已退回並從 Draft 移除，以下為當時的紀錄）

Terris 看完提案後指示：改成 Hub；標誌用「Jubo AI」橫式；可以開 CMS、蓋在現有的 Draft 上；視覺要高級、國際化並符合設計規範；增加敘述，像客戶見面會那樣的滿版設計，釘選或捲動；做一段完整的品牌動態。

頁面分兩半。前半是滿版敘事：首屏是品牌規範裡的星芒層次構圖（WebGL），捲動時鏡頭潛入星芒中心，依序講四句話（原生整合、每一套系統、照護資料、專業確認），接著是「按一下 → AI 正在思考 → 文字結果」的示意操作。後半是會持續更新的內容：為什麼不一樣、AI 功能目錄（CMS，依產品線篩選）、旗艦應用、最新上線、資安、結尾 CTA。

| 項目 | 做法 |
|---|---|
| 標誌 | 星芒＋「Jubo AI」橫式鎖定組合；N.Copilot 只保留文字標 |
| 主視覺 | 品牌規範的 Star flare depth composition，一個 WebGL canvas、一次 draw call；沒有 WebGL 時是同一構圖的靜態 SVG |
| 敘事 | 桌機釘選兩段（敘事 460%、示意操作 150%）；平板、手機、矮視窗與減少動態改為一般捲動，內容完整 |
| AI 正在思考 | 星芒標誌兩片開合、Aurora 色彩流過、面板邊緣一圈 Aurora 光，結果逐行浮現，最後停在「由人員確認」 |
| 功能目錄 | CMS Collection「AI 功能」；新增一筆，卡片、篩選數字與「最新上線」自動更新 |
| 底色 | 全頁淺色；結尾 CTA 用品牌 Aurora 漸層配白色星芒。沒有深色滿版區塊 |

「自家訓練」在研發與資安確認前仍然沒有寫進頁面。功能清單、狀態與三個上線月份取自提案階段的整理，要請各產品線確認。[資料夾說明、CMS 欄位、更新 Webflow 的順序、發布前要處理的事](../../../custom-code/jubo-ai-hub/README.md)

## Hub 架構提案（2026-12-14，已採用）

Terris 指示：N.Copilot 保留文字標，藍色星芒改為整個 Jubo AI 的標誌；AI 功能會一項一項上線，要有一個地方歸納與介紹（科技感、SaaS）。前一版 Draft 是 11 個場景的捲動影片，每加一項功能就要加一段動畫，也沒有索引。提案把 `/ai/jubo-ai` 改成 Hub：產品示意（按下 → 星芒思考 → 產出 → 人員確認）、三個理由、**AI 功能目錄（CMS，依產品線篩選）**、旗艦應用（Amy／iBee／N.Copilot）、最新上線。[提案、Mobbin 參考、CMS 欄位、待確認事項](reference/架構改版提案_AI功能目錄與統一標誌_2026-12-14.md)

## 產品畫面卡片（2026-10-31，前一版）

依 Terris「使用卡片呈現、要有實際畫面、像 motion graphic」：資料、能力、Suite、Amy、iBee 五個場景改為原生產品畫面卡片（紀錄卡、能力示意畫面、前後對照卡、一頁報告卡、同步卡），由 GSAP 以發牌、切換、逐項組裝的方式呈現。[細節](reference/原生動態頁_IX3與GSAP_2026-10-19.md#11-2026-10-31五個場景改為產品畫面卡片)

## 產品影片情境（2026-10-31）

研究 Plaud NotePin S 產品頁影片與 What Ships 上 9 支穿戴式 AI、照護與健康類發表影片後，帶入三個情境：Amy 先介紹示意個案「這是林奶奶，82 歲」再整理紀錄（Lifelong），N.Copilot 回答旁展開來源卡片並畫線連到回答（Auday），點擊光帶擴散點陣漣漪（Plaud 按鍵）。內容密集的場景降低光帶強度。[研究對照與細節](reference/原生動態頁_IX3與GSAP_2026-10-19.md#10-2026-10-31帶入產品影片情境人物開場回答附來源點陣漣漪)

## 長虹玻璃 S 形光帶（2026-10-28，前一版主視覺）

Terris 指定主視覺動畫要像兩張參考：細密的長虹玻璃後方，一條粉、藍、青的 S 形柔光帶被折射成階梯狀，沒有面板邊框。WebGL 改為在可見錨點的範圍內畫這條光帶；光帶會呼吸、起伏，S 的方向會緩慢翻轉；游標會牽引光帶，點擊沿光帶送出波動。同日稍早的花瓣做法由此取代。[細節](reference/原生動態頁_IX3與GSAP_2026-10-19.md#9-2026-10-28主視覺改為長虹玻璃後的-s-形光帶)

## 光之花瓣主視覺（2026-10-28，已取代）

Terris 認為 Webflow 上的實際頁面好很多，但不喜歡玻璃設計，附 Bloom、Verba 等參考。長虹玻璃鰭片改為從共同根部長出的半透明花瓣；首屏改為直立花束，思考列放在花的根部；對話框與資料卡改為白卡內帶粉彩光暈。維持無紫色、無圓球。[細節](reference/原生動態頁_IX3與GSAP_2026-10-19.md#8-2026-10-28主視覺由長虹玻璃改為光之花瓣)

## 原生動態頁（2026-10-19）

Terris 認為原型風格與 motion graphic 不夠好，要求直接在 Webflow 用 IX3／GSAP 做到 After Effects 等級，並授權覆蓋 Draft。做法：內容改為 11 個原生 section；頁上錨點元素定義玻璃鰭片與光的位置，單一 WebGL canvas 依可見場景混合錨點，鰭片在場景間連續變形，像同一顆鏡頭；IX3 做首屏、標題逐行與浮現，GSAP 做 pin、scrub、遮罩擦除、計數、畫線、對話與彈窗。[細節](reference/原生動態頁_IX3與GSAP_2026-10-19.md)

## 前一版主視覺（v11，2026-10-19）

Terris 認為 v10 技術圖很醜，並要求長虹玻璃思考光作為主視覺，但不能是一整塊 panel。v11 改為五片高低錯落的直立長虹玻璃鰭片浮在無邊界柔光上；技術圖改用依像素計算的細曲線、流動光點與 Lucide 漸層圖示（資安頁做法）；能力清單加入同風格圖示。與資安頁的差異不是技術限制，而是分鏡與打磨方法。[細節](reference/原型v11長虹玻璃思考光與技術圖_2026-10-19.md)

## 視覺系統（v10，2026-10-19）

Terris 認為 v9 紫色太多、很醜，要求先用 Mobbin 了解現行 AI 公司設計。依 Claude、OpenAI、ElevenLabs、Intercom、Cursor、Lattice、Amigo 等實際截圖：暖米白底、近黑大字、只用 Jubo 青強調、色彩只在三個大型圓角媒體面板內（長虹玻璃思考光改為青／天空／薄荷／沙色）。故事、文案與互動沿用 v9。[細節](reference/原型v10暖白底與Mobbin參考_2026-10-19.md)

## 故事與文案（v9，2026-10-19）

Terris 看完 v8：主視覺取消圓形，只用長虹玻璃帶出模糊漸層代表思考；全頁改回繁體中文並依原 Jubo AI 頁內容潤飾；Amy／iBee 不放框；整頁沉浸式、不做 panel／pill，用 motion graphics 說故事。故事線：認識 Jubo AI → 不是產品，是每一套照護系統背後的技術 → 30 億筆資料 → 資安（引用資安頁已查核說法）→ 資料能做什麼 → 已經做到（Suite、Amy、iBee）→ 認識 N.Copilot（粗大標題後彈出對話框）→ 這只是開始 → 預約諮詢。[細節](reference/原型v9沉浸式中文敘事與驗收_2026-10-19.md)

## 前一版方向（v8，2026-10-19）

Terris 看完 v7 後指定：主視覺是長虹玻璃後的流動漸層光＋磨砂玻璃圓＋玻璃輸入列，要循環且可互動；整頁改為由捲動觸發的一連串動畫，是 AI 體驗展示、不要太資訊型、要 high-tech。v8 依此做成 7 個場景（主視覺、Every record 逐字、Understanding 匯聚、Capabilities 動態卡、Applications 示範、What if 逐字、結尾），文字降到每場景一句。[細節](reference/原型v8捲動體驗與驗收_2026-10-19.md)

## 前一版方向（v7，2026-10-19）

Terris 認為 v6 Draft 很不好看，要求依原先規劃精修。v7 保留下列已確認規劃，並恢復 v6 拿掉的「白底漸進顯色、glowing orb、磨砂／長虹玻璃」與官網 Poppins 字級；章節由 16 個單行畫面收斂為 7 章、每幕都有完整示意，轉場改為離散切換。

## 歷史方向（v6，2026-10-15）

Terris 要求（2026-10-15）保留置中捲動，進一步接近 OpenAI 的簡潔質感：

1. Jubo AI 呈現照護領域的技術、知識、資料與流程能力。
2. 全頁英文、置中沉浸式揭露，一次一個主題；近黑主標與留白承擔層級，玻璃與漸層集中於球體、對話、示意及 CTA。
3. 原版五類資料與五種用途全部保留；領域知識與工作資料分開說明。
4. N.Copilot 為專案型對話應用；Amy、iBee 為既有系統 add-ons，分別以資料整合與流程自動化呈現。
5. 未來用途使用清楚的可能性提問，不當成現有產品或發布承諾。
6. 球體獨立出現，不放環繞卡片；滑鼠牽引、高光與內部色帶會回應游標。配色與玻璃按鈕對照現行 Jubo CTA。
7. 原型以系統 Helvetica／Arial 研究中性排版，不改全站字型；OpenAI 僅參考實際收錄的靜態頁面層級，官網即時動畫未驗證。
8. 桌機採 sticky 舞台與長段停留；手機、矮視窗、reduced-motion 改自然文件流，內容與操作完整保留。

[現況](current-state.md) · [待辦](tasks.md) · [決策](decisions.md) · [歷程](changelog.md) · [部署](deployment.md)
