# 現況

- 文件更新日期：2026-12-08
- Webflow 驗證日期與方式：2026-12-08 以 Webflow MCP（Data API）讀回元素樹、樣式（main／small 斷點、Variable 連結）、頁面 metadata；Designer 未連線，未取得元素快照。
- 頁面 slug／Page ID：`ltc-system-demo`／`6b175d6e6a9881cbf650f486`（draft:true，SEO title 標註「草稿，請勿發布」）
- 採用版本與範圍：v0.5 架構 + v2 視覺（Wrapped 數字故事卡、資安頁／安心寶住宿版動畫節奏）已在 Draft 頁重建。
- 來源分支、提交、文件：`claude/relaxed-euler-hmfbm0`；預覽 [preview/mobile-preview.html](preview/mobile-preview.html)
- 已驗證：
  - 本機預覽 390px／1440px Playwright 截圖；入口→分頁切換、故事卡點擊→進度條、sticky 顯示邏輯皆通過。
  - Webflow：7 個區塊（hero、scenarios、proof、about、book-demo、footer、sticky）已插入；9 個 Section Tag／CTA Button 實例取代佔位；所有圖片綁定站內 asset；`#book-demo` 錨點；頁尾 script；4 個頁面範圍 IX3（reduced-motion 皆有設定）。
- 未驗證／被取代／待審：
  - 尚未在 Designer 目視檢查四個斷點（需開 Designer 或發布預覽；未授權發布）。
  - 2,800+／約 33 萬／逾 30 億 數據口徑待確認，故事卡上標「統計範圍確認中」，確認前不上線。
  - 個資同意文案待確認；機構類型選項（住宿型機構／日間照顧中心／居家服務單位／其他）與送出鈕待文案核可後在 Designer 加入（Data API 無法設定 select 選項）。
  - 漸層背景的色值在 Webflow 內是固定值（Variable 無法連到 gradient stop），改色時需手動同步。
