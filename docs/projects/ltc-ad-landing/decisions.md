# 決策

| 日期 | 決定／提案 | 狀態 | 依據 | 取代的做法 |
|---|---|---|---|---|
| 2026-12-08 | 採 v0.5 非線性架構：首屏三入口 → 情境分頁 → 就近證據 → 智齡是誰 → 表單 | 採用 | Terris 核可（openbot 交接） | 線性產品介紹頁 |
| 2026-12-08 | Layout 參考 Mobbin Ease ×3、Function ×1，只取版型，按鈕與元件沿用 Jubo | 採用 | Terris 指示「參考 layout 而非改掉按鈕」 | 前一版未套模組的骨架 |
| 2026-12-08 | 情境分頁沿用 Slater `data-tabs` 屬性系統，新 class 只負責外觀 | 被取代（v4） | 避免新增頁面級 JS；Slater 以屬性選取 | 自寫 tab script |
| 2026-12-08 | 不放 40%、365 天客服、市佔第一等未驗證說法；不顯示電話、不承諾回覆時間 | 採用 | 交接規則 | — |
| 2026-12-08 | 證據區改為 Spotify Wrapped 式「滑一滑」數字故事卡（5 張、上方進度條、點一下到下一張），松柏引言放在卡片下方 | 被取代（v3） | Terris 指示參考 Wrapped 互動、增加女性受眾好感並展現品牌 | 疊放數據卡 |
| 2026-12-08 | （v2）動畫用 4 個頁面範圍 IX3：Hero 進場（標題逐字、入口卡依序跳出）、`[data-ix-rise]` 柔和浮現、故事卡依序跳出、Aura 色塊飄動；皆設 reduced-motion | 採用 | 沿用資安頁 Hero、Jubo AI 柔和浮現、安心寶 UI 卡的參數 | — |
| 2026-12-08 | 頁尾 script 只做 IX3 做不到的三件事：入口卡切換分頁、故事卡進度與點擊、sticky 顯示條件 | 採用 | IX3 無法讀 scroll 位置與 Cookie banner 狀態 | 預期無頁面級 JS |
| 2026-12-08 | v3：Hero 用實景照片＋玻璃卡（hero 部分於 v4 被取代）；客戶故事改為照片背景＋玻璃引言的滑動卡，採用客戶故事 CMS 中較新的 5 則（含 3 支影片），不用舊松柏故事 | 採用 | Terris 回饋：版型與裁切不協調、要實景照片與玻璃／模糊感、要用新的客戶故事與影片 | v2 色塊數字卡、松柏引言 |
| 2026-12-08 | 故事區開場、數字、結尾卡用品牌色緞帶漸層（同心環＋模糊＋顆粒紋理、緩慢漂移），文字放玻璃層上 | 採用 | Terris 提供的 Wrapped 風格動態參考影片，指定換成品牌色 | 純色卡片 |
| 2026-12-08 | 影片點擊後才載入 youtube-nocookie iframe（modal） | 採用 | 避免首屏載入第三方影片與 cookie | 直接嵌入 |
| 2026-12-08 | 狀態 class 用 `is-ltc-on`／`is-ltc-zoom`，不用 `is-current` | 採用 | `is-current` 已被資安頁 `security-layer_dot` 使用，builder 會產生無父層的全域 `.is-current` | `is-current` |
| 2026-12-09 | Hero 以 Jubo 品牌青綠為主，紫色只做點綴色塊；滿版漸層＋置中文字（理念、服務），機構選擇移到 hero 下方 | 採用 | Terris：「hero 還是以我們的品牌色為主，單純 Jubo 顏色，紫色變成點綴」 | v3 實景照片＋玻璃卡、v4 預覽紫色比重較高 |
| 2026-12-09 | 機構選擇改用 Webflow 原生 Tabs；目前 tab 外觀用 HtmlEmbed `<style>` | 採用 | Terris 回報機構按鈕失效；原生 Tabs 不靠自訂 script；`w--current` combo 無法以 style tool 建立 | Slater `data-tabs`＋入口卡 script |
| 2026-12-09 | 客戶故事配色改為靛藍／長春花藍／玫瑰／蜜桃，不用綠；背景流動交給 IX3 循環（yoyo、無限重複），不用 script | 採用 | Terris：第一頁顏色不好看、不要綠、背景要有 flow 流動感 | 緞帶 Web Animations 漂移 |
| 2026-12-09 | 數字卡拿掉儀表盤，改成三個數字清單＋跳動，數據採 2026 對外數字 | 採用 | Terris：動畫意義不明；數字來源為 claims-and-data（The Jubo Playbook 2026-06-12） | 儀表盤切換 |
| 2026-12-09 | 故事後新增「Jubo 的初衷」釘選滿版區，價值依官方順序「長輩尊嚴｜照護輕省｜家人安心」 | 採用 | Terris 指示；順序與說明依品牌文件 | — |
| 2026-12-09 | 錨點用建立時帶 `domId` 的空 div；sticky 改觀察 section class | 採用（暫行） | Data API 對 builder 產生的 section 設 DOM id 會衝突 | script 補 id fallback |
| 2026-12-10 | v5 重新構想：首屏 → 省下的時間 → 一次紀錄（模組循環＋三種機構）→ 三層平台（AI／系統／IoT）→ IoT 串接 → 機構的選擇 → 預約表單；讓訪客依序看到「省多少時間、有哪些功能與好處、有多少機構在用、能串多少設備」 | 被取代（v6） | Terris：通用頁要簡單，看得出省多少時間、功能模組與好處、客戶數、IoT 串接；風格像客戶見面會頁 | v4 理念＋機構 Tabs＋故事卡＋初衷 |
| 2026-12-10 | 視覺沿用 `/meetup`：滿版 Jubo 青綠首屏（品牌色光＋顆粒）、淺灰底與白色毛玻璃卡、「01 — 標題」式 Section Tag；資料視覺依 Terris 五張參考（漸層球、玻璃色票軌道、玻璃圓餅、3Re 循環環、三層圓盤）改成 Jubo 色 | 部分沿用（v6 保留青綠首屏、毛玻璃卡、環圖） | Terris 提供的參考圖與見面會頁 | v4 流動漸層 hero、Wrapped 式故事卡 |
| 2026-12-10 | 首屏 CTA Button 放進白色玻璃膠囊 | 被取代（v7） | 青綠 CTA 直接放在青綠底上會消失；不改共用元件 | 直接放 CTA Button |
| 2026-12-10 | 首屏白字下加深色中心光暈，標籤底色加深 | 被取代（v7） | 白字放在 #00b2c0 上只有約 2.5–3.4:1，加深後副標達 4.6–4.8:1 | 純青綠底 |
| 2026-12-10 | 機構數改用 2,800+（首頁現行數字）；市佔用 `/solutions` 頁的居服 65%／日照 46%／住宿 44%，不寫「市佔第一」 | 待審 | 正式站首頁、方案頁；v4 用 Playbook 的 2,700，需統一 | 2,700 |
| 2026-12-10 | 「交班 +50%」「改善報告 −90%」「95% 滿意度」先放並在頁上註明「產品功能說明，實際成效依機構而異」，上廣告前需 PM 提供依據 | 待審 | 正式站產品頁已公開，但無量測方法 | — |
| 2026-12-10 | 拿掉 v4 客戶故事卡、Jubo 的初衷、智齡是誰；原生 Tabs 機構選擇改為三張機構卡；客戶聲音改為見證跑馬燈 | 被取代（v6） | 通用頁要簡單；故事與初衷適合品牌頁 | v4 對應區塊 |
| 2026-12-10 | v6 Section Flow：首屏（我們是誰、做什麼、誰需要）→ 01 產品 → 02 機構類型（住宿／日照／居服）→ 03 認識智齡（團隊與強項）→ 04 顧問團隊 → 05 服務 → 06 預約 | 採用（Terris 指定，待 Designer 審） | Terris 2026-12-10 直接指定溝通順序，依設計權威分層 §1 作為 Section Flow 依據 | v5 省時間 → 模組 → 三層 → IoT → 市佔 |
| 2026-12-10 | 標題一律兩行、不用逗號；首屏與頁尾放白色 Jubo 智齡科技 logo | 採用（v7 首屏改淺色底，logo 改青綠色） | Terris 指示 | v5「把文書時間，還給照護」等含逗號標題 |
| 2026-12-10 | 版型參考 Mobbin：Ease（首屏、產品膠囊）、Headspace／Beside（客群分流）、Customer.io／Mistral（about 加數字）、Intercom／Cake（支援）、Slash／Superhuman（bento）、Contractbook／Customer.io（demo 表單） | 採用 | Terris 要求多參考 Mobbin、要有高級感 | — |
| 2026-12-10 | 開新 Draft 頁建置 v6，不在舊頁上改；舊頁改名【待刪除】、slug `weconnectcare-v4-old`，原標題與 slug `weconnectcare` 移給新頁 | 採用 | Terris：「另外開一個新的 draft……原來的你可以幫我刪掉」；Data API 不能刪頁 | 在同一頁覆蓋重建 |
| 2026-12-10 | 預約表單沿用 v4 原有 Form（表單名稱不變），只換外觀 class，並重建機構類型下拉 | 採用 | 保留既有表單提交紀錄與通知設定；舊 select 沒有選項且 API 無法補 | 新建表單 |
| 2026-12-10 | 機構類型分頁用原生 div 加 `data-ltc-*` 屬性與頁面 script，不用 Webflow Tabs 元件；分頁 CTA 帶入表單機構類型 | 採用 | 要做市佔環重播、帶入表單、鍵盤操作；`w--current` combo 無法以 style tool 建立 | v4 原生 Tabs＋HtmlEmbed `<style>` |
| 2026-12-10 | 動畫改用頁面 head／footer 自訂碼（reduced-motion 時不加 `is-motion`，全部直接顯示），不用 IX3；環圈用 CSS conic-gradient | 採用 | WHTML 會把 SVG 標籤轉小寫；IX3 無法讀進場後的數字與分頁狀態；只影響本頁 | v4 三個頁面範圍 IX3、v5 SVG 環圖 |
| 2026-12-10 | v7：除頁尾外全部白色或淺色底；拿掉背景漸層球、光暈、顆粒、環圈；03 認識智齡改淺色區 | 採用；拿掉環圈的部分被取代（v8） | Terris：「不能使用深色的底，除了 footer 之外」「背景的圓圈 gradient……直接移除」 | v6 深色首屏、03 深色區、背景球體 |
| 2026-12-10 | v7 首屏 logo 改青綠色，H1 第二行用站內 `gradient-headline` | 採用（待 Terris 審，可改回白色） | 首屏改淺色底後白色 logo 看不到 | 白色 logo |
| 2026-12-10 | 手機只留一顆 CTA；sticky 改成浮動的單一按鈕，不加框、不加說明文字；首屏 CTA 不再包玻璃膠囊 | 採用 | Terris：「手機版本中那個按鈕就只能保留一個按鈕……不能用一個框框再把它包住」 | 首屏玻璃膠囊、sticky 文字列 |
| 2026-12-10 | Jubo AI 用 N.Copilot 標誌（inline SVG）；App／LINE／IoT 只放漸層色圓點並緩慢流動，不放文字或自製 logo | N.Copilot 標誌被取代（v8.2，改用 Jubo AI 標誌）；漸層圓點被取代（v8） | Terris：「Jubo AI 的 logo 是 N Copilot」「IoT 不需要再特別製作 logo……單純的顏色，可以 flow」 | v6 圓點內放文字、AI 玻璃圓點 |
| 2026-12-10 | 機構類型分頁按鈕改成簡單的淺色樣式，不用漸層 | 採用 | Terris：「3 個產品的按鈕的 gradient 我不是很喜歡，再做的簡單簡潔一點」 | v6 漸層分頁按鈕 |
| 2026-12-10 | 04 加入「機構夥伴怎麼說」見證跑馬燈（v5 四則＋秉心三則，共 7 則，只放機構與職稱）；拿掉張麗君名片與三欄引言卡 | 採用 | Terris：「必須幫我把客戶證言的卡片放過來」（v5 的見證卡）；名片需本人同意，且手機內容過多 | v6 顧問名片、秉心引言三欄 |
| 2026-12-10 | 05 服務改成資安頁 Bento 卡式：上半照片、下半文字，搭配站內 `gradient-bg` 色 combo；手機左右滑動 | 採用 | Terris 指定參考資安頁 Bento 卡 | v6 六格文字卡 |
| 2026-12-10 | 手機隱藏產品 chips 與機構常用模組，bento 與強項卡改左右滑 | 採用 | Terris：手機內容太豐富，要簡潔 | v6 手機全部堆疊 |
| 2026-12-10 | 照片以真實照片為主：見面會照片只放「實體客戶見面會」卡；04 顧問照用 /internship IMG_5168（顧問拿麥克風講解）；03 用 /company 辦公室照「正式成立」；教育平台改用照護人員照 | 採用（顧問同意待確認） | Terris：「客戶成功顧問那個是假的」「實習計畫裡面……他拿著麥克風講話」「從台大研究室出發……放一些公司辦公室的照片」；工程師開會照不夠好看 | v6 把見面會照片用在 03、04、教育平台；v7 預覽一度用的 AI 顧問示意圖、工程師開會照 |
| 2026-12-10 | 刪除 v6 專用、v7 不再使用的 42 個 `ltc6` class | 採用 | 只為本頁建立；查過本頁與舊頁沒有元素使用，不在 Slater 鎖定清單，沒有 IX3 引用 | 保留未使用 class |
| 2026-12-10 | v8：首屏環型設計用回來，配合淺色底改成淺色玻璃雙環；首屏底色換成青綠 → 長春花藍 → 淡紫的淺色漸層（#bff3f7 → #d7ecff → #e6e0ff → #f3edff），和其他區塊稍微不同 | 採用（待 Terris 審） | Terris：「我喜歡原來的環型設計 幫我用回去 然後hero的顏色可以稍微不同」 | v7 首屏沒有環圈、淺青綠底 |
| 2026-12-10 | v8：01 每張功能卡改成白卡，上方漸層畫面、下方標題與說明。畫面放真實產品畫面（照護管理系統、Hi 居服 App、家屬 LINE）或 HTML 小畫面（N.Copilot 提問框、IoT 量測面板），底色用站內 `gradient-bg` 色 combo；桌機主卡跨 4 欄，其餘跨 2 欄 | 採用（待 Terris 審；示意數值待確認） | Terris：「不是小圓點的gradient 每一個feature card 會像是這樣」，附兩張參考圖（上方漸層畫面、下方標題文字的卡片） | v7 漸層小圓點、主卡左右排版與 chips |
| 2026-12-10 | 刪除 v8 不再使用的 8 個 `ltc6-product` class（圓點、舊截圖、兩個卡片色 combo、小標題 combo） | 採用 | 只為本頁建立；查過兩頁都沒有元素使用，不在 Slater 鎖定清單，沒有 IX3 引用 | 保留未使用 class |
| 2026-12-10 | v8.1：頁面 head code 的 smooth 捲動改成只在 Lenis 沒啟用時生效（`html:not(.lenis)`） | 已被取代（2026-12-11 拿掉 smooth） | Terris：「scroll會有嚴重delay」。staging 量測：smooth 時頁面約 1.2 秒才跟上 Lenis，改 auto 後即時；錨點 CTA 仍平滑捲動 | v6 起的 `html{scroll-behavior:smooth}` |
| 2026-12-10 | v8.1：本頁用 head code 隱藏站台共用的 Page Gradient BG（元素保留，不改共用元件） | 採用 | 本頁各區塊都有底色，這層看不到；它整頁 blur(50px) 加動畫，沙箱量測每格約 91ms → 17ms | 本頁照常渲染 Page Gradient BG |
| 2026-12-10 | v8.1：首屏拿掉下方資訊列（桌機四項服務列；平板、手機的數字列） | 採用（待 Terris 審） | Terris：「hero 還是不夠好 資訊太多 下面一排資訊移除」 | v6 起的首屏四項服務列、平板手機數字列 |
| 2026-12-10 | v8.1：「已串接的 IoT 設備」改成四類設備卡，每類列 4 項廠商與產品名稱（取自官網 IoT 合作夥伴列表），取代設備類型跑馬燈；IoT 量測面板寫明 Jubo 智慧行動量測推車 | 採用（待 Terris 審；16 項挑選與廠商露出待確認） | Terris：「串接的IOT要有明確的名稱然後那樣呈現不好看」 | v6 起的設備類型跑馬燈 |
| 2026-12-10 | v8.1：拿掉 `ltc6-product_proof`、`ltc6-type_pane`、`ltc6-about_card` 的 backdrop-filter | 採用 | 背後是純色，模糊沒有效果，只增加繪製成本 | 玻璃模糊 |
| 2026-12-10 | 刪除 v8.1 不再使用的 18 個 class（首屏服務列、IoT 跑馬燈） | 採用 | 只為本頁建立；查過兩頁沒有元素使用，Slater 沒有引用 | 保留未使用 class |
| 2026-12-11 | v8.1：頁面 head code 完全不設 `html` 的 `scroll-behavior:smooth`，只留註解說明不要加回來；預覽同步 | 採用 | staging 實測 `html:not(.lenis)` 仍延遲（落差 713px）：ScrollTrigger 在 Lenis 加上 class 前就記下 smooth，每次 refresh 都寫回 html inline style。拿掉後落差 0，錨點 CTA 由 Lenis 平滑捲動 | `html:not(.lenis){scroll-behavior:smooth}` |
| 2026-12-14 | v8.2：Jubo AI 卡改用 Jubo AI 標誌，不寫 N.Copilot；標題「Jubo AI」，kicker「照護 AI 技術」，說明列出智慧交班 AI、家庭聯絡簿 AI、Amy 透鏡 | 採用（待 Terris 審） | Terris：「我們現在決定把n-copilot改為Jubo AI logo 然後不用寫出N-copilot」「主標題就是Jubo AI 象徵我們的技術 而不是單一產品 在裡面還是可以提到我們有哪些ＡＩ功能」 | v7–v8.1 的 N.Copilot 標誌與標題 |
| 2026-12-14 | Jubo AI 標誌只用正式站首屏 logo 的「Jubo」字標向量（青綠，綁 Variable `primary--accent`）加站內 `gradient-headline` 的「AI」組成，WHTML 插入 inline SVG | 被取代（同日，Terris 指正標誌是 N.Copilot 幾何圖形；這組字樣保留在圖形下方） | 正式站 179 個網址、/ai/jubo-ai、素材庫 icons 資料夾、repo 都找不到 Jubo AI logo 檔；/ai/jubo-ai 只用文字標籤「Jubo AI」 | — |
| 2026-12-14 | v8.2：首屏機構小卡改回官網機構圖示（正式站首頁選單：住宿型機構月亮、日照中心太陽、居服單位愛心手，32×32 青綠圓底），圖示旁寫「住宿型／日照型／居服型」 | 採用（待 Terris 審） | Terris：「住宿日照居服 我記得我們有原來的icon可以幫我改回去icon 然後文字旁邊可以加上 住宿型 日照型 居服型」 | v8 起的純文字小卡 |
| 2026-12-14 | v8.2：主卡三個游標做成 9 秒循環：各自移到兩個畫面位置點一下（箭頭縮小加擴散圓圈），再回原位點一下，三人錯開 3 秒；位移用 container query 單位（cqw），寫在頁面 head code | 採用（待 Terris 審） | Terris：「這個鼠標示意圖很棒 我需要他們會來回點擊等等 然後設計成一個loop」；cqw 讓畫面縮放時仍點在同一個位置；不用 IX3，和其他動畫一樣由 head code 處理並遵守 reduced-motion | v8 起的游標上下浮動（`ltc6Float`） |
| 2026-12-14 | 刪除不再使用的 `ltc6-product_logo` class | 採用 | 只為本頁建立；現行頁沒有元素使用，舊頁已刪除，repo 與 Slater 鎖定清單沒有引用，IX3 沒有引用 | 保留未使用 class |
| 2026-12-14 | Jubo AI 標誌就是 N.Copilot 的幾何圖形（品牌檔 `n-copilot-mark`，兩條 #20EDF1 path），放在「Jubo AI」字樣上方、置中；字樣暫用 Jubo 字標加漸層「AI」 | 採用（字樣寫法待確認） | Terris：「錯了Jubo AI 的Logo就是N-copilot 那個幾何圖形 所以他會在Jubo AI 字樣的上面」；版面比照 N.Copilot 品牌規範的直式（Alternative）標誌：圖形在上、字樣在下 | 只有字樣、沒有圖形的第一版 |
| 2026-12-14 | v8.3：官網已有的元件與 class 直接使用，`ltc6` 只補官網沒有的部分；官網 class 只套用，不改 CSS | 採用 | Terris：「你現在有諸多內容都不是原生我們的設計……整體設計偏離原來的官網規範 請正視」 | v6 起自製的區塊標題、數字卡、見證卡 |
| 2026-12-14 | v8.3：區塊標題改用官網 section header（`section-header_wrapper` > Section Tag 元件 > h2 > p），06 預約的 eyebrow 也用 Section Tag | 採用（待 Terris 審） | Terris：「你的eybrow要用同樣官網規範」 | `ltc6_head`（「01 — 標題」index、h2、lead）、`ltc6_index` |
| 2026-12-14 | v8.3：數字改用官網 Stats Headline UI Card 元件，排版用 `_3col-grid`／`stats_grid`；數字跳動交給站上 Flowbase countup，頁面 script 不再做 | 採用（待 Terris 審） | Terris：「數字呈現的layout 我覺得不符合我們官網我們已經有類似的設計 請參考」 | 自製的 `ltc6-product_stat`、`ltc6-about_stat`、`ltc6-service_edu-stat` 與頁面 script 的 `data-count` |
| 2026-12-14 | v8.3：客戶見證改用官網 testimonial cards 疊卡，固定 3 張（`content-item-1`、`-2`、`-3`），不放頭像 | 採用（待 Terris 審） | Terris：「客戶成功卡片」要用原生設計。官網疊卡只有 3 個 sticky 位置，第 4 張會把前一張整張蓋住；這幾則沒有官方照片 | 04 裡的 7 則見證跑馬燈；同日第一版的 4 張卡 |
| 2026-12-14 | v8.3：市佔環改成 SVG（刻度環、底環、漸層進度環、白色端點），進場 1.6 秒畫到數值，端點與數字同一個畫格更新 | 採用（待 Terris 審） | Terris：「市佔率的動畫很棒 但不夠精細」；SVG 可以做圓頭、端點與刻度，conic-gradient 做不到 | v6 起的 CSS conic-gradient 環（`--ltc6-p`） |
| 2026-12-14 | v8.3：03 用新辦公室照（藍色主牆）；「真人專屬顧問」卡用 /internship 戴耳機麥克風的顧問照；教育平台加 logo 位置（先放佔位） | 採用（顧問照是否為真人照片、logo 檔待確認） | Terris：「辦公室的圖片要用別張那不是新的辦公室」「真人顧問有一個在實習計劃裡面的圖片是拿著耳機麥克風的女生 那個比較合適」「卓越教育平台要有logo」 | /company「正式成立」辦公室照、/contact 顧問諮詢圖 |
| 2026-12-14 | 刪除 v8.3 不再使用的 34 個 `ltc6` class 與 WHTML 自動產生的 2 個 inline combo | 採用 | 只為本頁建立；現行頁沒有元素使用，repo 只有本機選項預覽引用，Slater 與 IX3 沒有引用 | 保留未使用 class |
| 2026-12-14 | v8.4：手機（767px 以下）首屏做成 SaaS app 歡迎頁：滿版 100svh、標誌置中、微傾的 Jubo App 手機加家屬血壓卡、文案置中、主要按鈕滿寬放在底部；桌機與平板不變 | 採用（待 Terris 審） | Terris：「手機版本不是滿版的hero 而且設計幾乎不見了……可以跟電腦板區隔開來」「整體的設計還是要像是參考app設計這樣流暢 你可以再去多加參考 mobbin app」「你的hero有辦法像是這樣那麼乾淨嗎？ 有一些UI 然後充滿SAAS的風格」（附 Linktree 歡迎頁）；Mobbin 歡迎頁共通做法是主視覺在上、按鈕滿寬在底 | v8.3 手機首屏（460px 高，雙環擠在文字後，沒有其他設計）；同日試過的「雙環在底部當地平線」與「雙環主視覺加靠左文案」兩版 |
| 2026-12-14 | v8.4：手機首屏的產品畫面用正式站產品頁既有素材，以 CSS 裁切（外層 overflow hidden、圖片用百分比定位），不另外上傳裁好的圖 | 採用 | 素材已在素材庫、替代文字已建好；不新增素材檔。缺點是原圖要全張下載（Hi 居服 APP 39 KB、家屬 LINE 19 KB） | — |
| 2026-12-14 | v8.4：手機首屏收起雙環與三張機構小卡 | 採用（待 Terris 審） | Terris 要的是「乾淨」；下一區機構類型分頁就是住宿／日照／居服。要放回的話，可以在手機畫面旁加小卡 | v8.2 起的機構小卡（桌機保留） |
| 2026-12-14 | v8.4：底部浮動按鈕在手機改成滿寬，和首屏主要按鈕同一個位置，首屏離開後接手 | 採用 | 首屏按鈕與浮動按鈕位置一致，捲動時不會跳動 | 置中、依文字寬度的浮動按鈕 |
| 2026-12-14 | v8.4：首屏高度用 calc()／max()／clamp() 依螢幕高度分配，高度 600px 以下的矮螢幕另用頁面 head code 的 media query 收起標籤 | 採用 | 站台現有樣式已在用 calc()／min()／max()，Webflow 寫入讀回正常；依高度判斷 Webflow class 做不到 | — |
| 2026-12-14 | v8.5：IoT 設備清單併入 01 的 IoT 卡，命名「智齡 IoT 生態圈」：淡色方格上 8 張合作廠商 logo 輪流亮起、中央「40+ 家 IoT 設備廠商已串接」，最下方官網 Glass Button「查看 IoT 設備列表」連到 `/resources/iot-partners` | 採用（待 Terris 審；logo 露出待確認） | Terris：「IOT區塊移除整合到 IOT下面 可以是智齡IOT生態圈用語等等 然後在卡片裡最下面新增按鈕讓他可以去看我們的ＩＯＴ頁面」；完整清單交給官網 IoT 頁，廣告頁不重複列 | v8.1 起的四類 16 項設備卡 |
| 2026-12-14 | v8.5：01 每張卡都要有動畫：App 與安心寶各彈出一張通知小卡、IoT logo 輪流亮起、Jubo AI 格線方格換色閃爍與標籤輪流亮起；動畫寫在頁面 head code，reduced-motion 時停住 | 採用（待 Terris 審；通知文字是示意） | Terris：「這所有的畫面都必須要會有動畫」 | 只有主卡游標與提問框有動畫 |
| 2026-12-14 | v8.5：Jubo AI 卡放大幾何圖形、縮小字標 | 採用（待 Terris 審） | Terris：「logo可以大一點 文字小一點」；四個選項頁保留作參考 | v8.2 的標誌比例 |
| 2026-12-14 | v8.5：機構類型切換改用官網 top-switcher（`top-switcher_wrapper is-product`、`top-switcher_item`、`is-active`、`tab-switcher_item-text`），外層新增 `ltc6-type_switch`；footer script 改切 `is-active` | 採用（待 Terris 審） | Terris：「系統選擇按鈕並非符合官網規範 並且整體在手機上顯示不佳」；官網 class 只套用，不改 CSS，沒有建立重複 class；不加 `data-platform-switcher`，避免和官網的切換 script 衝突 | 自製三張圖卡選單（`ltc6-type_menu`、`ltc6-type_tab`） |
| 2026-12-14 | v8.5：手機數字卡只在本頁用 head code 排緊湊（01、03 左數字右文字，05 三格並排），不改官網 Stats 元件；手機 02～04 區塊間距在本頁收到 2.5rem | 採用（待 Terris 審） | Terris：「手機版的數字畫面好醜很難懂 幫我修改 很佔空間」「你的機構類型到顧問團隊這區間的手機都不好觀看」；共用元件與 utility 不能直接改 | 官網 Stats 元件的手機原樣 |
| 2026-12-14 | v8.7：手機首屏改成文案在上、真實系統畫面卡片牆在下（兩欄斜放、反向慢捲），加使用機構數標籤、看產品介紹與三個數字；導覽列標誌靠左加黑底按鈕。卡片牆、數字列只在手機顯示，桌機與平板不變 | 採用（待 Terris 審；畫面可用性待確認） | Terris：「再去研究更多SAAS 公司的首頁mobile怎麼設計」，看了 Mobbin 三個方向後回「C的排版不錯看」（Dovetail 式卡片牆）；用的是官網既有素材 | v8.4 Linktree 式歡迎頁；v8.5 數據小工具；v8.6 放大單張畫面（三者都被 Terris 否決或取代） |
| 2026-12-14 | Glass Button 文字裡的空格改用不換行空格（U+00A0），不改元件 | 採用 | 元件的拆字 script 把每個字包成 inline-block，一般空格寬度變 0（staging 量到 0px，改後 4.3px）；不改共用元件 | 改元件的拆字 script；拿掉文字中的空格 |
| 2026-12-14 | 刪除 v8.5／v8.7 不再使用的 37 個 `ltc6` class（含 3 個 combo） | 採用 | 只為本頁建立；現行頁沒有元素使用，repo 只有文件與舊預覽提到，Slater 與 IX3 沒有引用 | 保留未使用 class |
| 2026-12-15 | v8.8：預約表單欄位依官網 contact 與站上表單補齊，分兩組；必填只留機構類型、機構名稱、聯絡人、聯絡電話、個資同意，其餘選填 | 採用（欄位待業務確認） | Terris 要求參考 contact 讓表單更完整，之後回「現在這一版差不多了」；廣告頁仍要控制必填數 | 照抄合作表單 7 欄全必填；維持 5 欄 |
| 2026-12-15 | v8.8：拿掉所在縣市 | 採用 | Terris：「不需要填縣市」 | 縣市下拉必填（/contact 依區域分給客戶經理） |
| 2026-12-15 | v8.8：機構類型由下拉改成選項膠囊（radio），送出值沿用原本四個值；分頁按鈕改成勾選 radio | 採用 | 手機一眼看到選項、少一次點擊；舊提交資料的值不變 | 保留下拉 |
| 2026-12-15 | v8.8：多選欄位命名「想了解：…」，比照三三分享會表單的「得知管道：…」 | 暫不做（Terris：「03 可以先不用製作」，整組拿掉） | 站上既有慣例，提交資料一欄一項好篩選 | 單一多行文字 |
| 2026-12-15 | v8.8：手機表單不再疊在照片上；介紹與步驟 → 表單 → 照片與說明 → 標章，成對欄位兩欄，≤479 只有聯絡人／職稱維持兩欄 | 採用 | v8.7 手機照片被卡片蓋住、欄位全寬顯得空；表單要緊接在錨點下方 | 手機隱藏照片 |
| 2026-12-15 | v8.8：認證標章放 `/security` 認證區的 7 個（ISO 27001、27701、29191、13485、HIPAA、PDPA、PIPEDA），放在表單卡底部 | 採用 | Terris：「各項資安認證都可以放上去」；放在送出鈕附近，桌機左右欄高度也接近 | 只放 3 個 ISO；加上 Bluetooth（藍牙連線認證，不是資安） |
| 2026-12-15 | 表單 label 的 `for` 用自訂屬性補上 | 採用 | WHTML 建的 FormBlockLabel 發布後輸出 `for=""`，元素設定沒有 for；自訂屬性重發後只輸出一個正確的 for | 把 input 包進 label；不處理 |
| 2026-12-15 | v8.9：電子郵件改必填 | 採用 | Terris：「email一定要有」 | v8.8 電子郵件選填 |
| 2026-12-15 | v8.9：拿掉「想直接聊聊？」（代表號與 /contact 客戶經理連結），名單都走表單；其專用 7 個 class 刪除 | 採用 | Terris：「都請他蠻填單 我想要刻意追蹤這個google ad 成效」，解讀為「都請他們填單」 | 表單旁放電話與 /contact 連結 |
| 2026-12-15 | v8.9：Google Ads 名單追蹤放在本頁 footer：utm_* 隱藏欄位、`demo_form_start`、`generate_lead`（只送代碼，不收 gclid） | 採用（GTM 設定待做） | 全站 analytics 只追蹤合作表單，本頁送出原本沒有事件；不改全站 head；依全站規則不送個資與自由文字 | 改全站 analytics 的 allowedEvents；不追蹤 |
| 2026-12-15 | v8.9：slug `ltc-system`；頁面名稱「長照管理系統｜Google Ads 落地頁」；SEO／OG 依站上格式，OG 圖用全站預設分享圖 | 採用 | Terris：「幫我更新這個頁面的slug meta 等等資訊 還有名稱」；slug 不能含 demo／app／login／smc（全站 pageType 會歸成 login_demo） | `weconnectcare`、草稿用 SEO title |
| 2026-12-15 | v8.10：05 教育平台 logo 用卓越教育中心官網（www.potec.tw）header 的 logo，去背成透明 PNG 上傳；旁邊字樣照對方官網寫「卓越教育中心」；圖示 alt 設為裝飾 | 採用（名稱是否改回「卓越教育平台」、有無更高解析度檔待確認） | Terris：「你好像還沒找到卓越平台的logo」；官網 /resources/education 的「前往卓越教育中心」連到 www.potec.tw | v8.3 起的虛線佔位「卓越教育平台 logo（待提供）」 |
| 2026-12-15 | v8.10：全頁文案採用 Terris 用 ChatGPT 在 Designer 改寫的版本；預覽改成跟 Webflow 一致，不再以預覽的舊文案為準 | 採用 | Terris：「這是我叫Cｈａｔｇｐｔ modify」 | v6–v8.9 預覽裡的口語文案（「你」、「市佔」、「使用智齡」等） |
| 2026-12-15 | v8.9：刪除舊頁的三個 IX3；同樣把本頁列入範圍的 11 個 Community Hero IX3 不動 | 採用 | Terris：「舊的可以刪除」；Community Hero 是社群頁在用的 | 保留 |
| 2026-12-15 | 同意勾選框的 Webflow 自動標籤設成隱藏 | 採用 | 刪不掉（remove_element 回 internal error）；隱藏後不輸出 | 讓它顯示「個資同意」 |
