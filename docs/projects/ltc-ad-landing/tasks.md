# 待辦

| 優先級 | 工作 | 驗收條件 | 狀態／證據 |
|---|---|---|---|
| P0 | Terris 審 v5 預覽（方向、七項定義、Section Flow、文案） | 回覆核可或修改意見 | 待審；預覽 `preview/v5-preview.html` |
| P0 | 統一機構數 2,800+ 或 2,700 | 行銷／產品負責人確認，全站一致 | 待確認；見 reference/v5-數據來源.md |
| P0 | 取得「交班 +50%」「改善報告 −90%」「95% 滿意度」的依據或改寫 | PM 提供量測方式，或改為不含數字的說法 | 待確認 |
| P0 | 確認市佔註腳寫法（年份、統計方式） | 負責人確認 | 待確認 |
| P1 | v5 核可後在 Draft 頁重建（不發布） | Data API／Designer 讀回一致；仍為 Draft；v4 元素在確認後才刪 | 未開始 |
| P1 | v5 Webflow 實作驗證：環圖／循環環 SVG 進場、圓盤 Tabs＋IX3、跑馬燈 IX3 循環、數字用 `fb-count-target` | Designer 預覽與 staging 前截圖正常；頁尾 script 只補 IX3 做不到的部分 | 未開始 |
| P0 | 確認個資同意文案 | 有負責人確認 | 待確認（數字已改用 2026 對外數據，見 decisions） |
| P0 | Terris 在 Designer 目視檢查四個斷點、文案與動畫（v4；若 v5 核可則改驗 v5） | 回覆核可或修改意見 | 待審；Designer 未連線，無快照 |
| P0 | 確認機構選擇的 System UI 截圖可否對外 | 產品／行銷負責人確認，否則換圖 | 待確認 |
| P1 | 依 v4 在 Draft 頁重建 hero、機構選擇、故事、初衷、智齡是誰 | Webflow 讀回元素樹與樣式一致；仍為 Draft | 已完成（2026-12-09，Data API 讀回） |
| P1 | 表單：機構類型選項、送出鈕 | 文案核可後於 Designer 加入；不使用 /contact | 待文案核可 |
| P2 | 初衷區補執行長照片 | 有授權可用的人像 | 待素材 |
| P2 | Designer「Clean up」刪除 `ltc-demo-old_*`、儀表盤／分段 class、`ltc-demo_unused-state`、舊 hero class | 未使用 class 已清除；資安頁 `is-current` 不受影響 | 待 Designer |
| P2 | 若要正式 section DOM id，在 Designer 設定後移除錨點 div | Designer 中 ID 欄有值 | 目前以錨點 div 運作 |
| P2 | Sticky CTA 隱藏邏輯（Cookie／鍵盤／表單／影片） | 手機實測皆隱藏 | 頁尾 script 已設定；待手機實測 |
