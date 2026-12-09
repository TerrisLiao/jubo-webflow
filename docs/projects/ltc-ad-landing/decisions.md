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
