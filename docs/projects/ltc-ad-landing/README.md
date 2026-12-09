# 通用組 Google Ads 落地頁（預約系統展示）

狀態：**v4 已在 Webflow Draft 頁重建，待 Terris 在 Designer 確認**；未發布。

- Webflow 頁面：「通用組｜預約系統展示」，slug `ltc-system-demo`，Page ID `6b175d6e6a9881cbf650f486`，Draft。
- 手機預覽原始檔：[preview/mobile-preview.html](preview/mobile-preview.html)（套正式站 shared CSS，`ltc-demo_*` 為新 class 提案）。
- [現況](current-state.md)｜[待辦](tasks.md)｜[決策](decisions.md)｜[歷程](changelog.md)｜[部署](deployment.md)

## 七項定義

| 項目 | 內容 |
|---|---|
| 受眾 | Google Ads 通用關鍵字進站的長照機構負責人／主任／行政，手機為主，偏青壯年女性 |
| 單一轉換目標 | 送出「預約展示」表單 |
| 價值主張 | 依機構類型（住宿／日照／居服）提供長照管理系統，先看一件每天會做的事 |
| 主要疑慮 | 這是政府平台嗎？適不適合我的機構類型？導入會不會很麻煩？ |
| 信任證據 | 松柏日照核銷 2–3 天 → 1 天（單一機構經驗）；超過 2,700 家機構／約 33 萬名專業照護使用者／超過 30 億筆照護資料（2026 對外數據） |
| Section Flow | 首屏（理念＋服務）→ 機構選擇 → 客戶故事 → Jubo 的初衷 → 智齡是誰 → 預約表單 → 精簡頁尾 |
| Primary／Secondary CTA | 預約展示（CTA Button + sticky bar）／三個機構入口（切換情境分頁） |

## Section Flow 與元件對照

下表為 v1–v2 的對照；v4 現況（原生 Tabs、初衷區等）見 [現況](current-state.md)。

| # | 區塊 | Mobbin layout 參考（只取版型） | Jubo 元件／class |
|---|---|---|---|
| 1 | 首屏 | Ease `a52a1f9a`：bento 文字卡 + CTA + 三張小卡 | Section Tag、`gradient-headline`、CTA Button、`ltc-demo_hero-grid`／`ltc-demo_entry`（機構照片） |
| 2 | 機構情境 | Ease `062cf0bb`：分頁清單 + 面板（文字、pills、產品畫面） | Slater `data-tabs` 屬性（wrapper／content-item／visual-item，`.active`）、System-UI-01～03、`ltc-demo_tab`／`ltc-demo_panel` |
| 3 | 證據 | Function `2a0a617b`：引言欄 + 照片；互動參考 Spotify Wrapped | Section Tag、`gradient-headline`、`ltc-demo_story`（5 張可滑動故事卡 + 進度條，`is-teal`／`is-purple`／`is-light`／`is-blue`／`is-end`）、松柏故事圖 + 引言 |
| 4 | 智齡是誰 | Ease `6695790f`：標題段落 → 裝飾卡 + 照片 | Section Tag、`tag-people`／`portrait-icon`、靜態 teal→purple 漸層卡、hero-img |
| 5 | 預約表單 | — | `form-text_field`、CTA Button 樣式送出鈕、成功訊息「已收到你的預約資料。」 |
| 6 | 頁尾 | — | 精簡：版權 + 隱私權政策 |
| — | Sticky 預約展示 | — | `ltc-demo_sticky`：首屏、表單可見或輸入聚焦時隱藏；桌機不顯示 |

落地頁移除 Navbar、Footer、Announce Bar；保留 Global Style、Cookies、Page Gradient BG。
