# 待辦

| 優先級 | 工作 | 驗收條件 | 狀態／證據 |
|---|---|---|---|
| P0 | Terris 在 Designer 審 `/ai/amy` 文案與版面 | 確認 v3 步驟圖、淺色額度流程（刻度條流動動畫）、置中 FAQ、Hero 浮動圖位置與捲動移出、六個 Section Tag 與 Variables 改綁後的顏色、S4 兩張步驟動畫（循環播放、手機版排版）在 Designer Preview 或 staging（https://jubo-health.webflow.io/ai/amy ，2026-12-14 已發布）的呈現 | 待審 |
| P0 | 人工刪除 OpenBot 草稿頁 `/ai/amy-icare-draft` | Pages 面板不再出現該頁 | 待處理（MCP 無刪頁工具） |
| P0 | 確認 Jubo 居服系統 Amy 額度與週期（每月／每年） | 產品回覆後同步 S6、FAQ | 已確認：每位督導每月 100 次（使用者 2026-12-14） |
| P1 | 12/22 前經授權發布 `/ai/amy` | production 讀回；不可 noindex | 需授權 |
| P1 | 準備 i照護 畫面（測試帳號或虛構資料） | 不含真實個案資料；替換 S4 圖並更新 alt | 已完成：依 PPT／Figma 重繪示意圖並替換（2026-12-14）；若之後有實機截圖可再換 |
| P1 | 新聞中心文章：改為宣傳 i照護 AI 說明會（12/22、12/23 兩場 YouTube 直播） | CMS 草稿 item `6b1f7e1a6c940064f67bd86a`，未發布 | 已寫入 CMS 草稿，待審 |
| P2 | 說明會時間確定後補到頁面或文章 | 有正式時間與連結才寫 | 等待 |
| P1 | 從功能說明 PPT 挑選要補進頁面／文章的內容 | Terris 選定後再改 | 已提出建議清單，待 Terris 選 |
| P2 | 報告爆炸圖第 3／4／5 層佔位條換成虛構內容 | 不含真實個案 | 已完成（2026-12-14），後來整個爆炸圖由步驟動畫取代 |
| P0 | 使用者確認 S4 Jubo／i照護 步驟動畫預覽 | 使用者看過兩張 GIF 並同意 | 已確認（使用者回覆「ok go」，2026-12-14） |
| P1 | 確認後在 Designer 建立兩張步驟卡並移除爆炸圖 embed | whtml 寫入、IX3 建立、GSAP 循環比對通過、embed `36e9cac2-…`／`cd50f668-…` 移除、讀回結構 | 已完成（2026-12-14）：IX3 `i-899adc6c`／`i-e033bed4`，GSAP 誤差 0，embed 已刪除並讀回 |
| P2 | 清掉不再使用的 combo `product-features-cards_component.is-amy-faq`、`section-header_wrapper.is-amy-left` | Style Manager 不再出現 | 待處理（已無元素使用） |
