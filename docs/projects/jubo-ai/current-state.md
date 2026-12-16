# 現況

- 文件更新：2026-12-16（Asia/Taipei），影片段改成**一次捲動換一幕**：Git `a358b2d`、Webflow 頁尾已改、**staging 07:09:54Z 已發布並實測；production 未發布**（staging 上 `/resources/education` 的企業帳號段落被別人拿掉，整站發布會讓正式頁也拿掉，等 Terris 決定）。上一次整站發布 2026-12-16T04:35:13Z（開頭標誌放大、最後一幕淡入）。
- **一次捲動換一幕（2026-12-16，staging 已發布，production 未發布）**：Terris：「在 hero section 要往下滑好幾次才會換下一個動畫，改成只要有 scroll 這個動作就會換」。原本每一幕佔約 85vh 的捲動距離，滾輪一格只捲 100px，所以要滑好幾次。現在釘住時（桌機與直向手機）滾輪一格、觸控板一滑（含放手後的慣性）、手指一滑、方向鍵／PageDown／空白鍵都只換一幕：程式直接跳到那一幕的捲動位置（舞台是 sticky，畫面不會動，只有換幕動畫），換幕後 0.7 秒內（按鍵 0.4 秒）不接受下一次。最後一幕再往下：用站上的 Lenis 在 1.2 秒內平滑捲到 N.Copilot；從下面往上捲回來：停在最後一幕（手機甩回來也會停）。第一幕往上、影片段外面、一般捲動版面（橫向手機、矮視窗、減少動態）都照原本捲動；程式捲動（回到頂端、Home 鍵）不攔。
- **開頭標誌放大（2026-12-16，production 04:35Z 上線）**：Terris：「logo 放大」。星芒與「Jubo AI」字照原本比例一起放大（星芒寬度用 `--jah-logo`，字是它的 .447、間距 .184，不變形、不改色），桌機約 1.7 倍（1440×900 星芒 76→130px）、手機約 1.5 倍（iPhone 13 56→86px），矮螢幕自動縮小；標誌下方多一點空間。只改頁面 head；比較幕卡片裡的小標誌不變。
- **最後一幕照片（2026-12-16，production 04:35Z 上線）**：Terris 截圖「動畫明顯跑版 圖片出現的時候會有問題 改成正常的fade in就好」。原因：三張照片是 lazy 載入、照片框沒有預留高度，影格（400 多張）在 `load` 後下載，照片常在這一幕出現後約 3 秒才到；照片一到整幕往上推 157px（1440×900），球的位置是進場時量好的，所以球跑到標題後面。修正：照片框先保留照片比例（1160×1016），照片改 eager 載入；拿掉掃光、淡白遮罩、照片縮放與輪流強調，三張卡片只做 0.9 秒淡入、依序出現。`motion.js` 沒有改（仍會設 `data-current`／`data-hub-run`，已沒有樣式）。先停在 staging，Terris 同意後與別人的「企業帳號」段落一起整站發布，見[部署紀錄](deployment.md)。
- **Jubo AI Suite（2026-12-16 03:23Z 上線）**：Terris 說 Suite「不見了」。實際上段落一直在 N.Copilot 下面，但標題被 Codex 稿改成「日常照護工作也有 AI 協助」，而且在 767 以下整段是空白（站上 `.tab_component` 在 small 斷點 `display:none`，這頁沒有 `is-mobile` 版本）。現在標題改回「Jubo AI Suite」、說明維持 Codex 稿，並加 page 專用 combo `.tab_component.is-ai-suite` 讓手機顯示同一個分頁區。首頁與三個解決方案頁的分頁區在手機上也是空白，沒有動，見[待辦](tasks.md)。
- **現行：新版 Jubo AI 頁已在 production `/ai/jubo-ai`（2026-12-16T02:57:37Z 整站發布）**。新頁 page `6a8e58aec01bc6cda7004324` 由 `jubo-ai-v2` 改為 `jubo-ai`；舊頁 `6a0d6565a5b081c97a4822d0` 改為 Draft `/ai/jubo-ai-legacy`（保留可回退）。導覽列、頁尾、首頁三個分頁、三個解決方案頁的「了解 Jubo AI」都改指新頁；舊頁封存區設為 Hidden（不輸出）；導覽列維持整頁隱藏。細節與回退方式見[部署紀錄](deployment.md)。已知問題：同一次整站發布帶上的 Announce Bar（別的 session 的修改）連結仍指向舊的客戶見面會文章，見[待辦](tasks.md)。
- **最後一幕**：Draft `/ai/jubo-ai-v2` 使用「把更多時間留給照護」，說明 AI 協助整理紀錄、草擬文書，並更新三個照護場景的卡片文案、照片與替代文字。圖片採白底、自然光與簡潔構圖。來源是 [`sections.html`](../../../custom-code/jubo-ai-hub/sections.html)，驗證見[部署紀錄](deployment.md)。
- 手機版改成跟桌機一樣的釘住影片段（一顆球在七幕間移動），2026-12-16 隨新版上線。Terris 問「手機版本的部分沒有辦法像電腦版有那種體驗嗎 我看都是好幾顆球」：原本手機是一般捲動、每幕一顆靜態球。現在直向手機與平板（寬 991 以下、高 480 以上、直向、未要求減少動態）也釘住舞台，同一顆球滑到每一幕的位置並播放該幕循環；橫向手機與很矮的視窗仍用一般捲動。桌機的比較幕（第五輪）與產出幕（第四輪）不變。決策見 [decisions.md](decisions.md)「手機釘住影片段」。來源 [`custom-code/jubo-ai-hub/`](../../../custom-code/jubo-ai-hub/README.md)。
- 首頁 hero 測試：Terris 同意「copy a front page and test it there」。日出球已寫入首頁的 Draft 副本 `home-orb-hero-draft`（id `6b2178265aaa149127c2ac96`）的頁面程式碼；正式首頁沒有動，沒有發布。來源 [`custom-code/home-orb-hero/`](../../../custom-code/home-orb-hero/README.md)。

| 層次 | 狀態 |
|---|---|
| Git | 分支 `claude/inspiring-cori-j63698`；Jubo AI 頁的 Webflow 頁尾固定於 `a358b2d`（一次捲動換一幕；production 仍是 `6a9d3e6`），首頁副本的頁尾固定於 `880b154`。最後一幕的文案與照片來源在 `sections.html` |
| 本機預覽 | Jubo AI 頁：本機建置 `tools/verify-jubo-ai-hub.js` 六個步驟全部通過（循環接縫 0.1、每格中位數 16.7 毫秒、p95 33.4 毫秒、沒有超過 50 毫秒的格）；11 種尺寸（1920×1080 到 360×640）都是釘住模式、每一幕都放得下；手機 390×664 比較幕卡片交換與產出幕四道光的角度通過；橫向手機（844×390、667×375）與 960×600 用一般捲動；減少動態與無 JavaScript 通過。代管建置（jsDelivr `6a9d3e6`＋SRI，即 Draft 上的版本）結果見[部署紀錄](deployment.md)。另以截圖與錄影確認 390×664、375×548、360×640、430×740、768×1024 七幕都沒有橫向溢出。首頁副本：用 Playwright 載入正式首頁、注入同一份 head 與 footer 模擬（Draft 頁未發布，無法直接開） |
| Webflow Designer | 2026-12-16 約 03:47Z：最後一幕三張照片 Loading 改 eager；頁面 head 換成 44,398 字元版（照片框預留比例、只做淡入）。2026-12-16 03:20Z：Suite h3 改回「Jubo AI Suite」，分頁區加 combo `is-ai-suite`（只在 767 以下 `display:block`）。2026-12-16 上線切換：新頁改為 `jubo-ai`、非 Draft；舊頁改為 `jubo-ai-legacy`、Draft；Navbar、Footer 元件與首頁、三個解決方案頁共 9 個連結改指新頁；新頁封存區 Visibility Hidden。之前：Draft `/ai/jubo-ai-v2`：手機這一輪只改頁面程式碼：head 45,645 字元（上限 50,000；建置時去掉註解）、footer 665 字元（jsDelivr `6a9d3e6`＋SRI），兩者寫入後讀回與建置檔逐字相同；元素、樣式、CMS、Assets 都沒有動。首頁副本 `home-orb-hero-draft`：head 7,201 字元、footer 765 字元（jsDelivr `880b154`＋SRI）；頁面仍是 Draft。第四輪三張光影 Assets 兩頁共用。**兩頁的畫布與手機實機都沒有人目視過** |
| Webflow CMS | 「AI 功能」10 筆的卡片標題去掉全形逗號（另一筆本來就沒有），讀回一致；**全部仍是 Draft、未發布** |
| staging／production | **staging 2026-12-16T07:09:54Z 已發布（一次捲動換一幕），production 未發布**（staging 上別人拿掉 `/resources/education` 企業帳號段落，等 Terris 決定）。**已發布（整站）2026-12-16T04:35:13Z**（最後一幕淡入、開頭標誌放大；staging 03:49／04:16 先檢查；一起上線別人在 `/resources/education` 的企業帳號段落，Terris 同意）。**已發布（整站）2026-12-16T03:23:33Z**（Suite 標題與手機顯示；staging 03:21:43Z 先檢查）。前一次 2026-12-16T02:57:37Z：新版在 `/ai/jubo-ai`；舊頁改為 Draft `/ai/jubo-ai-legacy`（正式站 404）；發布前後的讀回見[部署紀錄](deployment.md) |
| 首頁 hero 測試 | Draft 頁 `home-orb-hero-draft`（「首頁（球形 hero 測試草稿）」，id `6b2178265aaa149127c2ac96`，以首頁複製元素；SEO 標題註明「請勿發布」）：頁面 head 是首頁原本的 head（漸層 SVG、FAQ schema）加球的樣式，footer 載入 `orb-frames.js` 與 `home-orb.js`。進頁時球放大停在標題下方（日出）→ 捲動時升起、縮小，停在四張產品畫面卡片中間 → 卡片輪流送光進球、碰到球緣時亮起、球脹縮。照片只在有 JavaScript 時藏起來；元素、class、元件都沒有改。正式首頁（`69ec2b03daa2e79f1da8772e`）與 `home-notes-draft` 沒有動 |

- 手機影片段：舞台高度用 100vh（大視窗高度），內容排在 100svh（工具列展開時的可見高度）以內，所以網址列收合或展開都不會把內容推出畫面；球的圖層約是畫面高的 70%，捲動時只換位置與縮放。比較幕在手機上改成直向：光從畫面左緣射向球、停在球心亮起、從球的下緣往下送進卡片，「自行使用 AI 工具」卡片淡出、Jubo AI 卡片接手；這一幕在手機上多停 1.2 秒。產出幕把左邊兩位放在球的上方、右邊兩位放在下方，四道光斜向送到卡片。很矮的手機（每一幕可用高度 560 以下）會把交接卡的補充說明與比較幕的標籤收起來（仍在無障礙樹裡）。
- 上線前檢查（2026-12-16，已處理並上線；以下是當時的紀錄）：要先處理的有網址與站內連結（新頁目前是 `-v2`；站內連結記的是舊頁的頁面 id，只改名會讓連結跟著舊頁跑）、整站發布會一起帶上 12-10 之後別人的修改、隱藏的舊頁封存區（還在 HTML 裡，含舊 H1 與「減少幻覺設計」「個資合規」等舊說法）、導覽列整頁隱藏。JSON-LD 與 OG 圖已在 Draft 更新（2026-12-16）。其他建議與事實核對見[待辦](tasks.md)。
- 光（第四輪）：Terris 說光「還是有點粗糙」、球要跟著變大變小、「碰到的地方是要視邊緣，現在有超過邊緣才會有 animation」。光頭與尾巴改成用數值直接畫的柔光（[`light_sprites.py --paint`](../../../custom-code/brand/jubo-ai/blender/light_sprites.py)：白色光核、青色光暈、漸淡尾巴與兩條細絲），不再是第三輪那顆扁平的青色膠囊；光頭固定 16rem×6rem，不隨光束長度拉伸。
- 比較幕（第五輪）：Terris 要光「go through the center and it glows … from left to right … a little bit too fast … transfer into the next UI card」。1.5 秒光從左邊射向球 → 2.5 秒光頭碰到左緣，左緣亮起、球脹大 → 同一道光從左到右穿過球心，經過球心時球心亮起 → 3.36 秒到右緣、右緣亮起 → 細光送出，4.34 秒抵達 Jubo AI 卡片：第一輪卡片彈出，之後每一輪卡片外框亮起。一輪 3.2 秒、每 7.5 秒（原本 2 秒、每 6 秒）。
- 產出幕（第四輪）：Terris 要「每次 spark 之後再 glow，然後再跑一次 animation，很像是爆炸一樣，然後把他的知識給其他人」。四張交接卡都出來之後，每 5.4 秒一輪：0 秒星芒中心一下白色閃光（沿星芒的方向出現兩道光芒）→ 0.3–0.85 秒球緣亮起、球脹到約 1.08 倍蓄力 → 0.8 秒球接上迸發影格的白色光核、0.92 秒迸開 → 四道光同時從球緣射向四張卡 → 約 1.6 秒四張卡同時亮起、人點頭 → 收回星芒循環。只動 transform 與 opacity。
- 標題：可見標題都沒有全形逗號了（比較「為照護工作設計／從日常需求出發」、運用「從查找紀錄／到掌握工作重點」、產出改為「AI 是你的得力助理／專業判斷交給你」）。N.Copilot 標題的頓號「、」保留。隱藏的舊頁內容封存區（`aria-hidden`）裡兩個有逗號的舊標題沒動。
- 比較列換行：中文只在標點處換行，「紀錄」「照顧」不再被拆成兩行；1024 寬時第三列會在「進行／核對」換行。
- 頁面順序：影片段（桌機釘住，七幕）→ N.Copilot → Jubo AI Suite → CTA → Footer。產品清單與最新進展仍設為隱藏。
- 七幕：首屏（Jubo AI 標誌、「讓 AI 真正理解照護工作」、球；沒有按鈕）→ 一句話「把時間花在真正重要的事情上」＋說明＋四個放大的標籤（彙整／分析／提醒／追蹤）→ 比較（左「自行使用 AI 工具」四列；光束從左穿過球、球發光、從右射出，右邊附 Jubo AI 標誌的卡片彈出）→ 照護資料（30 億筆、五種資料）→ 資料的運用（五種能力）→ 產出（光芒後四張交接卡飛向四位照護人員，「整理完成，請確認內容」與補充說明）→ 把時間留給需要你的人（暖光、住宿／日照／居服三張照片）。
- 思考模式：打到卡片名稱時停 2.1 秒、打完後每 3.6 秒換一張；狀態字在六個詞之間每 1.9 秒輪替。
- 導覽列：影片段全程隱藏，只有鍵盤 focus 到導覽列時顯示；只用這一頁的 head，Navbar Component 沒有改。
- 平滑捲動：Slater 的 Lenis 在 `load` 之後才啟動；球的影格改成等 `load`（最多 6 秒）才下載，`load` 不再被拖慢。本機量測 `load` 約 1 秒、Lenis 隨即啟動。
- 被 Codex 稿取代的原頁文字（記錄用）：N.Copilot 標題「專為照護工作打造的 AI 智慧助理」；介紹「N-Copilot 是 Jubo AI 的旗艦應用之一，從 A 個管與照護計畫撰寫情境出發…」；「它不是一般聊天機器人，而是建立在照護資料、專業流程與實際工作情境上的 AI 助理。透過檔案上傳、語音轉文字、Prompt 管理與個人化模板設定…」與「N-Copilot 目前以專案型應用為主，會依據組織資料、系統環境、使用流程與資安需求進行規劃，並非標準化單一產品。若有相關需求可與智齡團隊洽詢專案合作。」；Suite 標題「Jubo AI Suite」（2026-12-16 已改回）與說明「以照護場域資料與既有產品為基礎…」；CTA「想了解更多 Jubo AI？」／「聯繫我們」。原頁 `/ai/jubo-ai` 沒有動，全文仍在那裡。
- Codex 稿沒有做的部分（待 Terris 決定）：首屏兩個按鈕；第 7 段「最新應用」；第 11 段「資料保護與使用原則」；N.Copilot 段「洽談 N.Copilot 專案合作」按鈕；CTA 次要連結「洽談 AI 專案合作」。產品清單與最新進展的版型文字只改在 repo（Webflow 上這兩段隱藏，元素文字仍是前一版）。
- **還沒驗證的**：第四輪的光與迸發在 Designer 預覽裡的實際樣子；Designer 畫布與預覽的實際樣子；IX3 在 Webflow 的播放；真機與 Safari 的流暢度；影格在一般網路與手機上的載入時間；導覽列隱藏與 Slater 並存時的實際表現。Designer 的預覽模式會執行頁面程式碼，不必發布就能看動畫。
- 待核對的事實：「30 億筆照護資料」的統計口徑與截止日期；各功能正式名稱、適用系統與開放狀態（Codex 註記）。
- 已修（2026-12-16）：`/ai/jubo-ai` 在手機上 Jubo AI Suite 段空白。原因是共用 `.tab_component` 在 767 以下 `display:none`，站上的做法是另做 `tab_component is-mobile`（只有 `/company` 有）。這頁改用 combo `is-ai-suite` 在 767 以下顯示原本的分頁區。首頁、`/products/day-care`、`/products/home-care`、`/products/residential-care` 的分頁區手機上同樣只有 96px 空白，未處理。
- Draft 上留下的東西：前幾版留下、已沒有元素使用的樣式約 140 個；Assets 根目錄裡前一版的 190 個影格檔已不使用。刪除與整理都等 Terris 決定。

### 前一版：第二輪（七幕影片段＋Codex 文案，2026-12-15 稍早）

- 頁尾固定在 `92cefd5`，head 23,801 字元；代管建置六步通過。比較幕是 2px 光點與硬邊青色光圈；標題帶全形逗號；產出幕標題「AI 先整理／由照護人員確認」。經過見 [變更歷程](changelog.md)。

### 前一版：沉浸式循環版（2026-12-15 稍早）

- 六幕、首屏只留標誌與標題、比較移進影片段、產品清單與最新進展隱藏、導覽列進頁時隱藏（捲回頂端會出現）。頁尾固定在 `f50de48`。驗收：本機建置六步全過；代管建置步驟 1、3、4、5、6 通過，步驟 2 播放節奏通過（循環接縫因影格跨來源讀不到）。經過與量測見 [變更歷程](changelog.md)。

## 標誌動畫與動畫技能（2026-12-15，只在 Git）

- `custom-code/brand/jubo-ai/logo-motion.*`：把星芒標誌拆成上翼、下翼、負形星芒、四角星與字標逐字，做成進場、待機、思考、回答四個狀態。示範頁 `logo-motion.html`。字標暫用 N.Copilot。**沒有放進任何 Webflow 頁面。**
- `.claude/skills/` 新增 5 個第三方動畫技能與自寫的 `motion-jubo-context`（見 `ATTRIBUTION.md`）。
- Terris 不喜歡上面的平面向量標誌動畫。改用 Blender 算圖做出玻璃泡泡思考球（12 秒）與標誌收尾段（4 秒），來源 `custom-code/brand/jubo-ai/blender/`；另有可即時互動的 WebGL 版 `custom-code/jubo-ai-hub/orb.js`。兩者都只在本機，待 Terris 回饋。
- 新版頁面（影片敘事版）用的是 Blender 版的影格，已寫入 Draft；見本頁最上方。

## 前一版：Jubo AI Hub（2026-12-14，已於 2026-12-15 由 Terris 退回；同日已從 Draft 移除）

- 2026-12-14 Terris 採用 Hub 架構，指定「Jubo AI」橫式標誌，授權新開 CMS 並覆蓋現有 Draft。以下是當時的狀態紀錄。

| 層次 | 狀態 |
|---|---|
| Git | 分支 `claude/inspiring-cori-j63698`；Jubo AI 頁程式最後一個提交 `0f43560`（該頁 Webflow 頁尾固定在這裡）；首頁球 `880b154`（首頁副本的頁尾固定在這裡）；之後的提交只有文件；未開 PR |
| Webflow Designer | Draft `/ai/jubo-ai-v2`：第五輪只改頁面程式碼：head 37,709 字元、footer 665 字元（jsDelivr `0f43560`＋SRI），兩者以寫入回應和建置檔逐字比對一致；元素、樣式、CMS、Assets 第五輪都沒有動。首頁副本 `home-orb-hero-draft`：head 7,201 字元（首頁原本的 head＋球的樣式）、footer 765 字元（jsDelivr `880b154`＋SRI），逐字讀回一致；頁面仍是 Draft。第四輪三張光影 Assets（`6b217f6c006a046c7ed82db5`、`6b217f6ce3ae8620817c7d51`、`6b217f6ce3ae8620817c7d5f`）兩頁共用；第三輪的三張已不使用、沒有刪。**兩頁的畫布都沒有人目視過** |
| Webflow CMS | 新 Collection「AI 功能」（`6b1fa17798f199ab3627c5b7`，slug `ai-features`）；11 筆，全部 Draft、未發布 |
| staging | **未發布** |
| production | **未發布**；正式 `/ai/jubo-ai` 未動 |

- 頁面內容：首屏星芒層次構圖（WebGL）與「Jubo AI」橫式標誌 → 捲動潛入星芒，四句敘事（原生整合／同一套技術／資料是 AI 的地基／我們的原則）→ 示意操作「按一下 → AI 正在思考 → 文字結果 → 人員確認」→ 為什麼不一樣 → AI 功能目錄（CMS，依產品線篩選）→ 旗艦應用 → 最新上線（CMS）→ 資安與隱私 → 結尾 CTA（Aurora＋白色星芒）。
- 驗收：`tools/verify-jubo-ai-hub.js` 八種情境全部通過（1440×900 釘選與 WebGL、1366×657、820×1180、390×844、360×640、減少動態、無 WebGL、無 JavaScript）。這是本機預覽：導覽列、頁尾與站上 CSS／GSAP 取自已發布頁面，IX3 由模擬器播放，兩個 Collection List 由種子資料模擬 Webflow 的輸出，WebGL 為軟體繪製。
- Webflow 讀回：8 個 section 共 524 個節點的文字、class、屬性與 SVG 路徑和原始碼一致；128 個 class 選取器 963 條宣告一致；jsDelivr 上的 `motion.js` 與 repo 逐位元組相同。
- **還沒驗證的**：第四輪的光與迸發在 Designer 預覽裡的實際樣子；Designer 畫布與預覽的實際畫面；Collection List 在 Webflow 上的實際輸出（日期格式、空欄位的 class、沒填日期的項目排在哪）；IX3 在 Webflow 上的實際播放；真機效能。這些要有人在 Designer 預覽或發布到 staging 才看得到。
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
