# 待辦

協作：Claude 與 Codex 共用本表。接手前讀 [AGENTS.md](../../../AGENTS.md)、[研究彙整](reference/研究彙整_2026-10-14.md)、[設計方向提案](reference/設計方向提案_2026-10-14.md)。認領時把「負責」改成自己並 commit；完成填證據。一次只認領一項，避免兩個 agent 改同一檔。

| 優先級 | 工作 | 負責 | 驗收條件 | 狀態／證據 |
|---|---|---|---|---|
| P0 | **影片段一次捲動換一幕** | Claude | 滾輪一格、觸控板一滑、手指一滑、方向鍵都只換一幕；慣性不會多換；最後一幕往下到 N.Copilot、從下面回來停在最後一幕；一般捲動版面不受影響；staging 檢查；production 發布 | 完成 2026-12-16：production 08:04:58Z 上線（`056a103`），正式頁實測見[部署紀錄](deployment.md) |
| P0 | 決定：staging 上 `/resources/education` 企業帳號段落被拿掉，可以一起上線嗎 | Terris（問負責 `/resources/education` 的人） | production 上的企業帳號段落（04:35 上線）在 staging 不見了；整站發布會讓正式頁也拿掉。確認是有意拿掉，或先放回來 | 完成 2026-12-16：Terris 回覆已隱藏該段、可以發布 |
| P1 | 用真的觸控板與 iPhone 試一次捲動換一幕 | Terris | Mac 觸控板一滑只換一幕、Windows 滑鼠滾輪一格一幕；iPhone Safari 手指一滑一幕、從下面甩回來停在最後一幕（測試用的是 Chromium 模擬，iOS 的慣性捲動無法在這裡驗證） | staging 可先試：`jubo-health.webflow.io/ai/jubo-ai` |
| P0 | **最後一幕照片跑版：改為一般淡入** | Claude | 照片出現時版面不跳、球不跑到標題後面；三張照片只做淡入；staging 檢查；production 發布 | 完成 2026-12-16：staging 03:49Z 檢查後，Terris「go publish」，04:35:13Z 整站發布（一起上線 `/resources/education` 企業帳號段落）；production 讀回通過 |
| P1 | hero 的 Jubo AI 標誌放大 | Claude | Terris：「然後hero section的 jubo ai logo放到」→ 補充「logo 放大」。等比例放大、不變形；四個斷點放得下；staging 檢查；production 發布 | 完成 2026-12-16：staging 04:16Z 檢查，04:35:13Z 整站發布 |
| P0 | 修 Announce Bar 連結（別的 session 的修改，隨這次整站發布上線） | Terris 同意後 Claude／該 session | Announce Bar 元件的連結元素 `20d93577-d073-9a6b-3dd2-f4124623b6e9` 的 link 綁到元件的 Link prop `eb225352-8c8d-92c3-dc2b-c1241175aeb2`（目前寫死舊的客戶見面會網址），再整站發布；讀回首頁跑馬燈連到 `/news/icare-ai-update-webinar-2026-12` | 由另一個 session 處理，2026-12-16T03:16:00Z 整站發布；Claude 03:21 讀回 production 首頁、`/ai/amy` 連到 `/news/icare-ai-update-webinar-2026-12`，`/company`、`/products/day-care`、`/security` 不再輸出 Announce Bar（該 session 的紀錄為準） |
| P0 | 上線後用手機實機看 `/ai/jubo-ai` | Terris | iPhone Safari 與 Android Chrome：一顆球、網址列收合時內容不跳、比較幕光往下送進卡片、產出幕四道光；一般網路下影格載入時間 | 待 Terris |
| P2 | 舊頁 `jubo-ai-legacy` 的去留 | Terris | 新版穩定後決定刪除舊頁，或繼續留著當 Draft 備份（回退用） | 待辦；目前是 Draft、不會發布 |
| P0 | **手機版改成釘住影片段：一顆球在七幕間移動（取代每幕一顆靜態球）** | Claude | 直向手機與平板釘住舞台、同一顆球滑到每一幕；11 種尺寸放得下、沒有橫向溢出；比較幕與產出幕的光在手機上改直向；橫向手機與減少動態維持一般捲動；Draft 讀回；未 Publish | 完成 2026-12-16：Git `6a9d3e6`；head 45,645／footer 665 字元逐字讀回一致；驗收見[部署紀錄](deployment.md) |
| P0 | 用手機實機看 Draft 的影片段 | Terris | iPhone Safari 與 Android Chrome：捲動時只有一顆球、網址列收合時內容不跳、比較幕光往下送進卡片、產出幕四道光 | 待 Terris（Designer 預覽可切手機寬度，但實機的網址列與效能要用真機看） |
| P0 | 上線前：網址交換與站內連結 | Terris 決定，Claude 執行 | 新頁 slug 改為 `jubo-ai`，舊頁改名（例如 `jubo-ai-legacy`）並設為 Draft；不用 `-v2` 上線。**站內連結記的是頁面 id**（首頁三個分頁連結已確認指向舊頁 `6a0d6565a5b081c97a4822d0`；導覽列、頁尾在共用元件裡），改名後會跟著舊頁跑，所以要把連結改指新頁（動到首頁與共用元件，需另外同意），或加 301 從舊頁新網址轉到 `/ai/jubo-ai` | 完成 2026-12-16：Terris 同意；舊頁改 `jubo-ai-legacy`＋Draft、新頁改 `jubo-ai`；Navbar、Footer、首頁三個分頁、三個解決方案頁按鈕共 9 個頁面連結改指新頁，見[部署紀錄](deployment.md) |
| P0 | 上線前：整站發布會帶上別人的修改 | Terris 決定 | 正式網域上次發布 2026-12-10；之後有多頁被修改（含 2026-12-16 02:09–02:14 一批，不是這個專案）。發布前確認那些修改都可以上線，或確認方案能否只發布單頁 | 完成 2026-12-16：單頁發布不可用（非 Enterprise）；依另一個 session 的盤點（`claude/focused-franklin-llfexc` `21c3985`）確認那批修改是要上線的，先發 staging 檢查，再整站發布 02:57:37Z |
| P0 | 上線前：JSON-LD | Claude | 沿用正式頁的 `SoftwareApplication` 並更新：`description` 換新文案；`featureList` 改名（訪談錄音轉文字、照顧計畫草擬、輸出格式設定）；`hasPart` 用 N.Copilot；加 BreadcrumbList | 完成 2026-12-16（Draft）：網址寫 `https://www.jubo-health.com/ai/jubo-ai`；讀回一致；拿掉沒有價格的 `offers` |
| P0 | 上線前：隱藏的舊頁封存區 | Terris 決定 | 封存區（`aria-hidden`、display:none）仍會出現在 HTML：舊 H1、「減少幻覺設計」「個資合規」等舊說法、第二組導覽列與頁尾。刪除，或在 Designer 設為 Visibility: Hidden（不輸出） | 完成 2026-12-16：Terris 選隱藏；封存區 Visibility 設為 Hidden（沒有刪），production HTML 已沒有 |
| P1 | 上線前：導覽列 | Terris 決定 | 目前整頁隱藏（沒有選單、預約諮詢、登入）。維持、只在手機顯示，或捲過影片段後出現 | 完成 2026-12-16：Terris 選維持整頁隱藏 |
| P1 | 上線前：SEO 與分享圖 | Claude | 標題、描述或一個 H2 加回「長照」（正式頁 4 次、新頁 0 次）；OG 圖沿用正式頁 1200×630 的圖；Suite 標題改 H2 | OG 圖完成 2026-12-16（Draft，讀回一致）；「長照」與 H2 待 Terris 同意 |
| P1 | 上線前：程式固定在 master 或 tag | Claude | 頁尾目前固定在功能分支的 commit；合併時不要 squash，或合併後改指 master／tag 的 commit 並更新 SRI | 合併時處理 |
| P1 | 上線前：事實與用詞核對 | Terris／產品 | 「30 億筆」口徑；「累積對照護工作的理解」「讓 AI 真正理解照護工作」是否暗示用客戶資料訓練；五種能力的開放狀態；「異常提醒」的醫療器材用語風險；「重視資料保護」連到 /security；「讓 Jubo AI 先幫你規劃好」是否說太滿；三張照護照片的來源與授權；N.Copilot／N-Copilot 統一 | 待 Terris |
| P0 | 更新最後一幕的文案及三張照護場景照片 | Codex | 文案具體說明節省文書時間的用途，照片簡單、乾淨、明亮；Draft 圖片及替代文字讀回一致 | 2026-12-16 完成，見[部署紀錄](deployment.md) |
| P0 | **第五輪：比較幕的光從左到右穿過球心、球心亮起、放慢，再交給 Jubo AI 卡片** | Claude | 不再沿上緣繞；穿過球心時亮起；一輪放慢約 1.5 倍；卡片接到光時外框亮起；Draft 讀回；未 Publish | 完成 2026-12-15：Git `0f43560`；本機驗收 6／6；見 [部署紀錄](deployment.md) |
| P0 | 在 Designer 預覽目視第五輪比較幕 | Terris | 光碰左緣 → 穿過球心亮起 → 右緣 → 卡片外框亮；速度是否合適 | 待 Terris |
| P0 | **第四輪：光在球緣接觸、球跟著脹縮、產出改為閃光→蓄力→迸發→送給四個人** | Claude | 光頭不再粗糙；光頭碰到看得到的球緣那一刻球緣亮、球脹大；產出每輪先閃光、再亮起蓄力、再迸發，四道光同時送給四個人；Draft 讀回；未 Publish | 完成 2026-12-15：Git `29c6a3c`（程式）＋文件提交；本機與代管建置驗收 6／6 通過；head、footer 逐字讀回一致；見 [部署紀錄](deployment.md) |
| P0 | 在 Designer 預覽目視第四輪並測真機 | Terris | 比較幕光頭碰到球緣時球緣亮、球脹縮；產出幕閃光→球緣亮→迸發→四張卡同時收到；Safari 與手機 | 比較幕已由第五輪取代（Terris 看過後提出）；產出幕仍待 Terris 目視 |
| P0 | **首頁 hero 日出版：在首頁副本上測試** | Claude | 只在 Draft 頁 `home-orb-hero-draft`（`6b2178265aaa149127c2ac96`）做：複製首頁 head 程式碼、hero 改成球（頁面自己的 class 或程式碼）、靜態圖當首屏、`load` 後才播影格、減少動態只留靜態圖；不動正式首頁、共用 class 與元件；不 Publish | 完成 2026-12-15：Git `880b154`；head、footer 寫入並逐字讀回一致；本機模擬六種尺寸、減少動態、無 JavaScript 都檢查過；見 [部署紀錄](deployment.md)、[`custom-code/home-orb-hero/`](../../../custom-code/home-orb-hero/README.md) |
| P0 | 在 Designer 預覽看首頁副本 `home-orb-hero-draft`，決定正式首頁要不要換 | Terris | 進頁的日出、捲動時球升進四張卡片、卡片送光進球；Safari 與手機；照片要不要移到下面段落 | 待 Terris；正式採用需要另外明確授權才能發布 |
| P0 | **第三輪：光束精修、標題去逗號、產出幕改標題、首頁 hero 意見** | Claude | 光束與球緣光換成 Blender 光影；可見標題沒有全形逗號；產出幕新標題；首頁提案附模擬；Draft 讀回；未 Publish | 完成 2026-12-15：Git `bee7f6e`（程式）＋後續文件提交；代管建置驗收 6／6 通過；見 [部署紀錄](deployment.md) |
| P0 | 選定產出幕標題 | Terris | 現行「AI 是你的得力助理／專業判斷交給你」，或備選「AI 是你的得力助理／陪你把工作做好」、「AI 先準備好／由你做決定」，或另給文字 | 待 Terris；原因見 [決策](decisions.md)「第三輪」 |
| P0 | 決定首頁 hero 要不要改用球（日出版） | Terris | 看過模擬影片與截圖後決定；同意後先在首頁的 Draft 副本做，不動正式首頁、不 Publish；照片移到下面段落的位置也要一起決定 | Terris 2026-12-15：「copy a front page and test it there」→ 先在副本上做（上一列）；正式首頁要不要換，看過副本再決定 |
| P0 | 在 Designer 預覽目視第三輪光束並測真機 | Terris | 比較幕光進球、沿球緣繞到右邊、送出後 Jubo AI 卡片彈出；產出幕兩側光；Safari 與手機 | 由第四輪取代（Terris 看過後提出第四輪回饋） |
| P0 | **第二輪回饋＋Codex 文案：改 Draft `/ai/jubo-ai-v2`** | Claude | 導覽列全程隱藏、標籤放大、比較幕光束與 Jubo AI 卡片、卡片放慢與狀態字輪替、以人為本的結尾、平滑捲動恢復、N.Copilot 在 Suite 之前；全頁文案依 Codex 稿；CMS 卡片文案；逐項讀回；未 Publish | 完成 2026-12-15：見 [現況](current-state.md)、[部署紀錄](deployment.md)；畫布未目視；未發布 |
| P0 | 確認第二輪裡 Claude 自己做的判斷 | Terris | 首屏要不要加 Codex 稿的兩個按鈕（第一輪要求首屏不放按鈕）；Codex 稿第 7 段「最新應用」與第 11 段「資料保護與使用原則」要不要做、放哪裡；N.Copilot 段與 CTA 的次要按鈕要不要加（要動元件結構）；N.Copilot 段原本「它不是一般聊天機器人…」整段由 Codex 稿取代；Suite 標題不再顯示「Jubo AI Suite」；產品名稱用「Amy 全人脈絡透鏡」還是「Amy 透鏡」 | 待 Terris 回覆；理由見 [決策](decisions.md)「第二輪回饋與 Codex 文案」 |
| P0 | 核對 Codex 註記的事實 | Terris／產品線 | 「30 億筆照護資料」的統計口徑與截止日期；各功能正式名稱、適用系統與開放狀態（CMS `status` 目前仍有「已上線」選項，產品清單隱藏中） | 待辦；頁面上已寫「30 億筆」，發布前必須確認 |
| P1 | 每月／每季 AI 更新清單 | Claude（Terris 確認後） | 新開 Collection「AI 更新紀錄」：日期、系統（選項）、標題、一行摘要、選填連結；頁面上一個清單，空清單顯示「目前尚無更新紀錄。」 | 提案，待 Terris 給系統選項的名稱（例如住宿型、日照、居服、N.Copilot、全產品）後才建立 |
| P1 | 恢復產品清單時把卡片大標改綁「卡片標題」 | 未認領 | Collection List 卡片 h3 改綁 `qia-pian-biao-ti`；版型文字已在 repo 改好 | 待辦；目前產品清單隱藏 |
| P0 | **沉浸式循環版：依 Terris 2026-12-15 的回饋改 Draft `/ai/jubo-ai-v2`** | Claude | 球改為四段循環、首屏只留標誌與標題並隱藏導覽列、一句話＋四個標籤、比較幕、思考模式打字、產品清單與最新進展隱藏；逐項讀回；未 Publish | 完成 2026-12-15：結構、樣式、IX3、圖的 Asset 與頁面程式碼都已寫入並讀回；436 個代管檔 MD5 相同；驗收六步通過（見 [現況](current-state.md)、[部署紀錄](deployment.md)）；畫布未目視；未發布 |
| P0 | 確認這一版裡 Claude 自己做的判斷 | Terris | 各幕的小標要不要也拿掉；原頁的 Jubo AI Suite 與 N-Copilot 兩段要不要留；開場白「Jubo AI 為簡單而生／少一點文書，多一點照護。」與四個標籤、比較幕的用字；影片段蓋滿畫面時讓站上的頁面背景休息（只用這一頁的程式碼，沒有改共用元件） | 大部分已由第二輪回饋回答（兩段保留且 N.Copilot 在前、文案改用 Codex 稿）；小標保留、頁面背景休息仍待確認 |
| P1 | 產品清單與最新進展內容齊了之後重新開啟 | Terris／未認領 | 在 Designer 把兩段的顯示打開；CMS 11 筆經產品線確認 | 待辦；兩段目前設為隱藏，元素、Collection List 與綁定都留著；產品段三張思考過程小圖已換成新的 `jubo-ai-orb-loop-*-s` |
| P0 | 選定球與動畫的配色 | Terris | 六組擇一（A Jubo 青／B 官網青藍紫／C 青＋粉／D 珍珠白／E 晨光／F 淡紫），或指出要調的地方 | 完成 2026-12-15：**A Jubo 青**（Terris：「The current color in the draft is perfect」） |
| P0 | 配色定案後重算並換上正式影格 | Claude | 上傳影格、更新 `webflow-assets.json`、樣式與頁面程式碼；讀回 | 完成 2026-12-15：球改成四段循環時整批重算並換上（見下一列）。顏色仍是原始算圖經 `grade.py teal` 後製換色，不是在 Blender 裡直接用青色材質算 |
| P0 | 在 Designer 預覽目視沉浸式循環版並測真機 | Terris | 進頁時導覽列隱藏、首屏標誌與標題、六幕的切換與球的循環是否順、思考模式的打字、IX3 進場；真機與 Safari 的流暢度；一般網路下影格載入要多久 | 待辦；Claude 無法看 Designer 畫布，只做了讀回與本機預覽驗收。Designer 的預覽模式會執行頁面程式碼，不必發布就能看 |
| P1 | 決定 Webflow Assets 要不要建資料夾收納球的影格，以及要不要刪掉前一版的檔案 | Terris | 建立資料夾並移入，或維持在根目錄；前一版留下、面板上仍叫 `jubo-ai-orb-teal-*` 的 190 個檔可刪 | 待決定；資料夾建立後不能用 API 刪除，所以沒有先建。**刪檔時看面板顯示的名稱，不要看網址**：網址含 `jubo-ai-orb-teal-0172`–`0215` 的 44 個檔是現在的光芒段（面板名稱 `jubo-ai-orb-loop-burst-*`），見資料夾 README |
| P1 | 清掉前幾版留下、已沒有元素使用的 `jubo-ai-hub_*` 樣式（約 140 個） | 未認領 | Style Manager 清除未使用樣式；先確認不影響其他頁 | 待辦；含這一版拿掉的 `_actions`、`_hint`、`_pill`、`_side-text` 等 |
| P0 | **依新參考研究製作工具並重做 Jubo AI 動畫（玻璃泡泡思考球＋標誌收尾段）** | Claude | 與參考並排對照；四個狀態；最後一格為未變形的正式標誌 | 完成第一版 2026-12-15：Blender 影片（`custom-code/brand/jubo-ai/blender/`）與即時 WebGL 版（`custom-code/jubo-ai-hub/orb.js`）；待 Terris 看過回饋 |
| P0 | 決定思考球在頁面上的用法 | Terris | 三選一或混用：Blender 影片迴圈、捲動逐格播放、即時 WebGL 版 | 完成 2026-12-15：Terris 看過「捲動逐格播放」的預覽後同意，已照這個做法寫入 Draft |
| P0 | 決定影格序列放哪裡（227 張 WebP，約 1.7 MB） | Claude | Webflow Assets，或同意放進 repo 由 jsDelivr 提供 | 完成 2026-12-15：放 Webflow Assets（不把素材放進 repo），由 `webflow-assets.json` 的清單載入；234 個檔案 MD5 比對相同 |
| P1 | 實測 Rive 命令列工具（RML → `.riv`） | Claude（Terris 核准主機後） | 能在雲端環境編出 `.riv` 並算出截圖；做一版標誌的狀態機 | 待辦；需先開放 `releases.rive.app` |
| P0 | **新版 Jubo AI 頁：Quiet 質感＋玻璃與漸層＋雕琢的思考球＋影片式敘事（本機預覽）** | Claude | 原頁內容與邏輯保留；思考球有待機、讀取、思考、回答四個狀態；桌機釘選、手機順向、減少動態、無 JavaScript 皆可讀；驗收腳本通過 | 本機預覽完成 2026-12-15（影片敘事版）；[`custom-code/jubo-ai-hub/`](../../../custom-code/jubo-ai-hub/README.md)；驗收結果見 current-state。**待 Terris 看預覽與示範影片後回饋** |
| P0 | **拆解 Jubo AI 標誌並製作標誌動畫** | Claude | 零件帶 `data-part`；進場、待機、思考、回答四個狀態；結束畫面為正式標誌；逐格檢查 | 完成 2026-12-15（本機）；`custom-code/brand/jubo-ai/logo-motion.*`；字標暫用 N.Copilot。**Terris 表示不喜歡這個平面版，方向改為 Blender 版** |
| P0 | 提供 Jubo AI 字標的 `.ai`（已轉外框） | Terris | 收到後換掉首屏暫代的 Poppins 文字字標（一張圖即可），並換進 `build_logo_motion.py` 重跑 | 待 Terris 提供；首屏現在是正式星芒＋暫代文字 |
| P1 | 修正 `custom-code/brand/n-copilot/n-copilot-horizontal.svg`（少了下翼、i 的點是純黑） | 未認領 | 以 `N-Copilot_Logo_final_op.ai` 重新轉出並與原稿比對 | 待 Terris 決定；2026-12-15 發現，既有問題 |
| P0 | **重做 Jubo AI 頁：官網元件＋contentarchitecture.dev 的走讀敘事，原頁內容全部保留（本機預覽）** | Claude | class 與原頁文字檢查通過；桌機釘選、平板手機一般捲動、減少動態、無 JavaScript 驗收；不動 Webflow | 完成 2026-12-15，同日由影片敘事版取代（Terris 要求換方向）；走讀版原始碼在 commit `7a961a9` |
| P0 | 確認影片敘事版的方向、Section Flow 與預覽 | Terris | 回覆可以進 Designer，或指出要改的地方（整體淡紫的色調、置中排版、球的用法） | 完成 2026-12-15：同意方向；要求標誌不當 eyebrow、球與動畫改 Jubo 的顏色並給選項、先做到 Webflow |
| P0 | **把影片敘事版寫進 Draft `/ai/jubo-ai-v2`（Jubo 青配色、文字 eyebrow）** | Claude | 逐項讀回；未 Publish | 完成 2026-12-15：見 [部署紀錄](deployment.md)；樣式、程式碼、IX3、綁定皆讀回；畫布未目視；未發布 |
| P1 | 正式 `/ai/jubo-ai` 手機版 Jubo AI Suite 分頁內容沒有顯示 | Claude | 390 寬時 `section_tab` 只有約 96px 高；查明是樣式還是 Slater | 完成 2026-12-16：樣式（共用 `.tab_component` 767 以下 `display:none`）。加 combo `is-ai-suite`，標題改回「Jubo AI Suite」，03:23:33Z 整站發布；390／375／820／1440 讀回見[部署紀錄](deployment.md) |
| P1 | 首頁與三個解決方案頁的分頁區手機上空白 | Terris 決定 | `/`、`/products/day-care`、`/products/home-care`、`/products/residential-care` 的 `section_tab` 在 iPhone 13 只有 96px、`.tab_component` `display:none`（同一個原因）；可比照 Jubo AI 頁各加一個 combo，或做 `is-mobile` 版本 | 待 Terris；2026-12-16 量測，不是這個專案的頁，未動 |
| P0 | **Jubo AI Hub：覆蓋 Draft `/ai/jubo-ai-v2`（滿版敘事、星芒品牌動態、CMS 功能目錄）** | Claude | 原生元素與 class 讀回一致；head／footer／IX3／Collection List 讀回；CDN 內容與 SRI 一致；八種情境驗收；未 Publish | 完成 2026-12-14；**2026-12-15 由 Terris 退回**（風格、顏色、元件不符官網規範，原頁內容未保留）。Draft 上仍是這一版，待新版確認後取代 |
| P0 | **建立 CMS Collection「AI 功能」與 11 筆 Draft 項目** | Claude | 欄位、項目讀回；不發布 | 完成 2026-12-14；`6b1fa17798f199ab3627c5b7`；種子資料 `custom-code/jubo-ai-hub/features.json` |
| P0 | 在 Designer 預覽目視 Hub 並測真機 | Terris | 首屏星芒、釘選敘事、示意操作、兩個 Collection List、IX3 進場；真機 FPS 與捲動 | 取消：Hub 已退回（2026-12-15） |
| P0 | 各產品線確認 AI 功能清單（對外名稱、上線狀態、月份、可否公開） | Terris／各線 PM | CMS 11 筆逐筆確認；三個上線月份（Amy 2026-08、iBee 2026-07、品監 AI 潤飾 2026-07）；「語音輸入」狀態 | 待辦；資料取自 2026-10-14 研究彙整與 2026-12 會議，未經產品線確認 |
| P0 | 確認「自家訓練」可對外說到哪 | 研發／資安窗口 | 回答提案 §5 四個問題 | 待辦；確認前頁面不寫訓練 |
| P0 | 發布前處理 Collection 範本頁 | 未認領 | 設計 `/ai-features/<slug>` 介紹頁，或關閉 Sitemap indexing 並加 noindex | 待辦；範本頁空白且不能設成 Draft，項目發布後會是公開空白頁 |
| P1 | 發布時一併處理 | Terris 授權後 | CMS 11 筆與頁面一起發布；檢查頁面內部標題與 SEO 描述；iBee 頁發布後把卡片連結改為 `/ai/ibee` | 待授權；未取得明確授權不 Publish（含 staging） |
| P1 | 在 Designer 為「最新上線」清單加上篩選（上線日期 is set）並把筆數改為 5 | 未認領 | 非必要：目前由 head 的 CSS 收斂，不靠 JavaScript | 可選；MCP 設定篩選被伺服器拒絕，只能手動 |
| P1 | 決定 Teal Air／Aurora 是否建立 Webflow Variable | Terris | 寫入 decisions；建立後替換頁面上的色碼 | 待決定；位置見資料夾 README「尚未有 Variable 的品牌色」 |
| P1 | 確認不回舊版後清掉 `jubo-ai-film_*` class | 未認領 | Style Manager 清除未使用樣式 | 待辦；原始碼保留在 `custom-code/jubo-ai-film/` |
| P1 | 改寫 `custom-code/brand/n-copilot/README.md`（星芒歸屬改為 Jubo AI、橫式鎖定組合的用法） | 未認領 | 與設計確認後更新；不改 SVG 幾何 | 待辦；橫式已由 Terris 指定（2026-12-14），最小尺寸與留白待設計端提供 |
| P0 | Hub 架構提案：統一標誌＋AI 功能目錄（Mobbin 參考、架構、優化清單、本機原型 v12） | Claude | 提案附參考連結；原型四種情境驗收 | 完成 2026-12-14，同日由 Terris 採用：[提案](reference/架構改版提案_AI功能目錄與統一標誌_2026-12-14.md)、`custom-code/poc/jubo-ai-hub-v12.html` |
| P0 | 決定是否採用 Hub 架構、Jubo AI 鎖定組合、是否新開 Collection「AI 功能」 | Terris | 寫入 decisions | 完成 2026-12-14：採用 Hub、橫式、新開 Collection（見 decisions） |
| P0 | SharePoint／Teams AI 策略、AI 功能、Amy／iBee 研究 | Claude | 事實附出處；分可公開／需核准 | 完成：`reference/研究彙整_2026-10-14.md` |
| P0 | Mobbin 參考 | Claude | 每項附連結與用途 | 完成（收藏連結待 Terris 提供） |
| P0 | 設計方向與 Section Flow | Claude | 七項定義＋段落表 | 完成；7 題已裁決（2026-10-14，見 decisions） |
| P1 | 文案初稿（繁中，jubo-write 語氣） | Claude | 只用可公開宣稱；數字附口徑與日期 | v1 完成：`reference/文案初稿_2026-10-14.md`；**待 Terris 審閱＋7 項待確認** |
| P1 | 本機原型 `custom-code/poc/jubo-ai-agentic.html` | Claude | 依 `reference/原型規格_2026-10-14.md` 驗收 | v1 完成 2026-10-14：Playwright 1440／991／767／375 無水平捲動、無 console error；reduced-motion 顯示靜態全文。**未做**：真機 FPS、4× CPU throttle、Lighthouse a11y（待 Terris／Codex） |
| P1 | 原型 v2 `custom-code/poc/jubo-ai-agentic-v2.html` | Claude | 置中、捲動驅動、互動 | 完成 2026-10-14：Playwright 1440／375 捲動逐格截圖、無 JS 錯誤、無水平捲動、7 熱點可點、示範 4 情境可跑。**未做**：真機效能、Lighthouse |
| P0 | **原型 v3：N.Copilot 沉浸式動態敘事**（精緻化 Hero live mode 與對話框、參考 lattice.com（Terris 修正）） | **Codex** | 依 `reference/codex-v3-交接.md` §8 驗收清單 | 完成 2026-10-14：`custom-code/poc/jubo-ai-agentic-v3.html`；[§8 驗收證據](reference/原型v3驗收_2026-10-14.md)、[Lattice 實際觀察](reference/lattice-觀察.md)。1440／991／375 無 JS 錯誤、無水平捲動；四情境與七節點鍵盤驗證、reduced-motion 已檢查。v2 未改；待 Terris 審閱及真機效能 |
| P1 | 決定 Teal Air `#20EDF1` 等品牌 Webflow Variables 與 Gibson／官網字體策略 | Terris | 寫入 decisions | 待決定：原型暫用 CSS token 與 Poppins＋系統中文字；尚未新增 Variable 或載入 Gibson |
| P0 | **原生動態頁：覆蓋 Draft `/ai/jubo-ai-v2`（Webflow 元素＋IX3＋GSAP＋WebGL 長虹玻璃）** | Claude | 結構讀回、IX3 與 head／footer 讀回、CDN 內容與 SRI 一致、四情境驗收、未 Publish | 完成 2026-10-19；`tools/verify-jubo-ai-film.js`；[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md) |
| P0 | **帶入產品影片情境（Plaud／What Ships 研究）** | Claude | 人物開場、回答附來源、點陣漣漪、光帶層次；Webflow head／footer 讀回；驗收通過；未 Publish | 完成 2026-10-31；[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#10-2026-10-31帶入產品影片情境人物開場回答附來源點陣漣漪) |
| P0 | **五個場景改為產品畫面卡片（motion graphic 組裝）** | Claude | 資料、能力（含功能滾輪）、Suite、Amy、iBee；Webflow section 替換與讀回；驗收通過；未 Publish | 完成 2026-10-31；[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#11-2026-10-31五個場景改為產品畫面卡片) |
| P0 | **主視覺改為長虹玻璃 S 形光帶（Terris 2026-10-28 參考）** | Claude | 細密凹槽階梯折射、S 形光帶呼吸與翻轉、游標與點擊互動、fallback、Webflow head／footer／樣式讀回、驗收通過、未 Publish | 完成 2026-10-28；[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#9-2026-10-28主視覺改為長虹玻璃後的-s-形光帶) |
| P0 | **主視覺由長虹玻璃改為光之花瓣（Bloom／Verba 參考）** | Claude | 花瓣 shader、首屏花束、白卡粉彩光暈、fallback、Webflow head／footer／樣式讀回、驗收通過、未 Publish | 完成 2026-10-28，同日由 S 形光帶取代；[紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md#8-2026-10-28主視覺由長虹玻璃改為光之花瓣) |
| P1 | 在 Designer 預覽目視原生動態頁並測真機 | Terris | 鏡頭感、IX3 進場、字體、jsDelivr 載入；真機 FPS／捲動 | 由 Hub 取代（2026-12-14），改看上方 Hub 的目視項目 |
| P1 | 決定頁面腳本長期承載方式 | Terris | jsDelivr 固定 commit 或 Webflow hosted script | 待決定；目前 jsDelivr＋SRI |
| P1 | 確認 v11 視覺、故事與真機效能 | Terris | 審閱 v11，真機測 FPS／捲動流暢度 | 由原生動態頁取代；v10 技術圖與面板式主視覺不採用 |
| P1 | 確認 v9 待核准文案三項 | Terris／資安窗口 | 照護資料歸屬與資安防護說法、約 33 萬截至月份、iBee「第一個上線的 AI Agent」 | 待辦；見 v9 紀錄 §3 |
| P1 | 以 v11 替換 `/jubo-ai-v3-preview` 隔離 iframe | 未認領 | Terris 確認後執行；完整讀回、未 Publish | 擱置：Terris 改要求直接做原生 Draft；`python tools/pack-jubo-ai-preview.py --version 11` 仍可用 |
| P0 | **v11：長虹玻璃鰭片主視覺、資安頁式技術圖與漸層圖示** | Claude | v10 全部檢查＋無邊框全出血媒體、9 圖示、4 曲線、技術圖畫線 | 完成 2026-10-19；`tools/verify-jubo-ai-v11.js`；[紀錄](reference/原型v11長虹玻璃思考光與技術圖_2026-10-19.md) |
| P0 | **v10：依 Mobbin 重整視覺（暖米白、Jubo 青、媒體面板內思考光）** | Claude | v9 全部檢查＋無紫色、紙色底、面板光追蹤、N.Copilot 面板隨對話亮起 | 完成 2026-10-19；`tools/verify-jubo-ai-v10.js`；[紀錄](reference/原型v10暖白底與Mobbin參考_2026-10-19.md) |
| P1 | 收集真實產品截圖（智慧交班、Amy、iBee 等） | Terris | 不用生成假 UI | 待辦 |
| P1 | 新建 Webflow 隔離原型 Draft 供 Terris 預覽 | Codex | 新頁 Draft、來源讀回、未發布 | 已建立 `/jubo-ai-v3-preview`；[紀錄](reference/Webflow原型預覽草稿_2026-10-14.md)。完整來源一致；Terris 已回覆「有看到 v3」，Designer 首屏與對話框目視確認完成 |
| P0 | **v4：英文漸層光場與資料 → 能力 → 應用** | Codex | 四斷點、五類資料、五種能力、三種對話、三個鍵盤彈窗、reduced-motion、隔離 Draft 來源讀回 | 歷史版本已驗收；Terris 未採用制式版型，保留材質改做 v5；[紀錄](reference/原型v4架構與驗收_2026-10-14.md) |
| P0 | **v5：置中捲動揭露與滑鼠互動球體** | Codex | 四寬度、逐幕慢速揭露、無環繞卡片、pointer／touch、CTA、完整互動與隔離 Draft | 完成；四寬度逐幕／互動、pointer／touch、resize、reduced-motion、sandbox 通過；同一 Draft 41,434 字元來源完整一致，發布時間未變；[紀錄](reference/原型v5置中捲動與互動驗收_2026-10-15.md)。歷史證據保留；質感由 v6 接續調整 |
| P0 | **v6：OpenAI 參考下的留白、字體與局部玻璃質感** | Codex | 四寬度、原有資訊／互動完整、球體與鍵盤驗證、同一 Draft 讀回 | 完成；四寬度、pointer／touch、鍵盤／對話、reduced-motion、resize／fallback、sandbox 通過；同一 Draft 45,066 字元來源與屬性完整一致，發布時間未變；[紀錄](reference/原型v6極簡質感與驗收_2026-10-15.md)。待 Terris 目視／真機 |
| P0 | **v7：依原規劃精修（漸進顯色、glowing orb、玻璃／長虹、官網字級、7 章離散切換）** | Claude | 四寬度逐幕、資料／能力／應用完整、對話與彈窗、reduced-motion、DPR／fallback、匯出 fixture | 完成 2026-10-19；`tools/verify-jubo-ai-v7.js` 全部通過；[紀錄](reference/原型v7依原規劃精修與驗收_2026-10-19.md)。待 Terris 目視 |
| P0 | **v8：捲動驅動 AI 體驗（長虹玻璃主視覺、循環＋互動、7 場景）** | Claude | 四寬度、pin 場景逐段、循環、互動、對話、彈窗、暫停、reduced-motion、DPR、fallback、fixture | 完成 2026-10-19；`tools/verify-jubo-ai-v8.js`；[紀錄](reference/原型v8捲動體驗與驗收_2026-10-19.md)。待 Terris 目視 |
| P0 | **v9：沉浸式中文敘事（長虹玻璃思考光、無圓形、11 場景）** | Claude | 四寬度、8 個 pin 場景、遮蔽鏡、N.Copilot 彈出對話、暫停、reduced-motion、DPR、fallback、fixture | 完成 2026-10-19；`tools/verify-jubo-ai-v9.js`；[紀錄](reference/原型v9沉浸式中文敘事與驗收_2026-10-19.md)。待 Terris 目視 |
| P2 | Webflow 原生元素實作（Draft） | Claude | Designer 讀回；未授權不 Publish；依 GSAP 規範 §13 先評估 IX3 | 完成 2026-10-19，見上方原生動態頁 |
| P2 | 移除 `/ai/jubo-ai` JSON-LD 假評分、影片加暫停 | 未認領 | 見 Schema、無障礙稽核 | 待辦 |
