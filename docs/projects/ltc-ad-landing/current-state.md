# 現況

- 文件更新日期：2026-12-08
- Webflow 驗證日期與方式：2026-12-08 以 Webflow MCP（Data API）讀回元素樹、樣式（main／medium／small 斷點、Variable 連結）、IX3、頁尾 code、頁面 metadata；Designer 未連線，未取得元素快照。
- 頁面 slug／Page ID：`ltc-system-demo`／`6b175d6e6a9881cbf650f486`（draft:true，SEO title 標註「草稿，請勿發布」）
- 採用版本與範圍：v3。Hero 改為實景照片 + 玻璃卡（三種機構照片輪播，與分段控制同步）；客戶故事改為 8 張可左右滑的卡：品牌色緞帶漸層＋顆粒的開場卡、5 則新版客戶故事（照片背景＋玻璃引言，3 則可開影片）、數字儀表卡、預約結尾卡。舊松柏故事與 v2 Wrapped 數字卡已移除。
- 來源分支、提交、文件：`claude/relaxed-euler-hmfbm0`；預覽 [preview/mobile-preview.html](preview/mobile-preview.html)
- 已驗證：
  - 本機預覽 390px／1440px Playwright 截圖；故事卡自動播放、點擊下一張、目前卡片狀態、儀表切換、影片 modal、sticky 邏輯皆無錯誤。
  - Webflow：新 hero、故事區、影片 modal 已插入；4 個 Section Tag／CTA Button 實例取代佔位並設定文字與 `#book-demo`；圖片綁站內 asset；`repeating-radial-gradient`、`backdrop-filter`、`mix-blend-mode` 讀回保留。
  - IX3：Hero 進場已改指向新元素；舊故事卡 interaction 已刪；Aura 只留「智齡是誰」一個目標。
- 未驗證／被取代／待審：
  - `#top`、`#proof` DOM id 寫入被 Webflow 同步衝突擋下（`[Conflict] component map`；顯示名稱可寫、屬性與 DOM id 不行）。頁尾 script 已補：載入時若無 id 自動補上；仍建議在 Designer 手動設定。
  - 尚未在 Designer 目視四個斷點（需開 Designer；未授權發布）。
  - 2,800+／約 33 萬／逾 30 億 數據口徑待確認，儀表卡標「統計範圍確認中」，確認前不上線。
  - 個資同意文案待確認；機構類型選項與送出鈕待在 Designer 加入。
  - 舊 class 已改名為 `ltc-demo-old_*`，另有空的 `ltc-demo_unused-state`，皆未使用，待 Designer「Clean up」刪除。
  - 漸層與緞帶色值在 Webflow 內是固定值（Variable 無法連到 gradient stop），改色需手動同步。
