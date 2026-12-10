# 待辦

| 優先級 | 工作 | 驗收條件 | 狀態／證據 |
|---|---|---|---|
| P0 | Terris 在 Designer 審 v6 新頁（`weconnectcare`，Page ID `6b1a402d…`）：架構、文案、四個斷點 | 回覆核可或修改意見 | 待審；Designer 未連線，沒有快照；本機預覽 `preview/v6-preview.html` |
| P0 | 手動刪除舊頁「【待刪除】Google Ad 廣告 Landing Page（v4 舊版）」（`weconnectcare-v4-old`，Page ID `6b175d6e…`） | 頁面列表中已不存在；新頁不受影響 | 待 Terris；Data API 不能刪頁，已改名標註 |
| P0 | 舊頁刪除後，檢查並刪除舊頁專用的三個 IX3：`i-c0aa029d`、`i-c30771ab`、`i-f20c49ed` | Interactions 列表中已不存在 | 待舊頁刪除 |
| P0 | 在 Designer 確認機構類型下拉的 5 個選項 | 選項為請選擇機構類型／住宿型機構／日間照顧中心／居家服務單位／其他；分頁 CTA 帶入正常 | 待 Designer；API 讀不到 option |
| P0 | 統一機構數 2,800+ 或 2,700 | 行銷／產品負責人確認，全站一致 | 待確認；v6 用 2,800+；見 reference/v5-數據來源.md |
| P0 | 取得「交班 +50%」「改善報告 −90%」的依據或改寫 | PM 提供量測方式，或改為不含數字的說法 | 待確認；頁上已註明「實際成效依機構流程與使用方式而異」 |
| P0 | 確認市佔註腳寫法（年份、統計方式） | 負責人確認 | 待確認 |
| P0 | 取得顧問張麗君同意，在廣告頁放上姓名與經歷 | 本人同意，或改為不具名 | 待確認 |
| P0 | 確認創辦人引言改成兩行後的斷句 | 負責人確認 | 待確認 |
| P0 | 確認個資同意文案與隱私權政策連結 | 有負責人確認 | 待確認 |
| P0 | Terris 看桌機／手機錄影，回覆整體設計意見 | 回覆核可或修改意見 | 已交付（2026-12-10）：桌機與手機慢速捲動影片、整頁截圖 |
| P0 | 發布 production | Terris 明確授權後才發布；發布前需先取消 Draft、改掉 SEO title 的「草稿，請勿發布」 | 未授權，未發布 |
| — | 發布 staging | Terris 授權 | 已完成（2026-12-10，僅 webflow.io；頁面已恢復 Draft） |
| P0 | 在 Designer 清掉聯絡人、聯絡電話的預設 placeholder「Example Text」（或改成「你的稱呼／手機或市話」；機構名稱可加「例：○○護理之家」） | staging 與 Designer 都不再顯示「Example Text」 | 待 Designer；API 不能設定 `placeholder`；2026-12-10 staging 截圖發現 |
| P1 | 在 staging 測試頁面 script：分頁切換與鍵盤操作、CTA 帶入機構類型、數字跳動、市佔環、跑馬燈、sticky 隱藏 | staging 截圖正常，console 沒有頁面 script 錯誤 | 大部分完成（2026-12-10）：staging 沒有 script 錯誤；分頁點選、市佔環、數字跳動、跑馬燈、手機 sticky 在錄影中逐格檢查正常；鍵盤操作與 CTA 帶入機構類型未測 |
| P1 | 在 staging 實際送出一次表單 | 送出成功，Webflow 表單後台收到；通知信正常 | 未測；需決定用哪組測試資料 |
| P1 | v6 依 Terris 指定的 Section Flow 在新 Draft 頁建置 | Data API 讀回一致；仍為 Draft | 已完成（2026-12-10，Data API 讀回） |
| P1 | 表單：機構類型選項、送出鈕 | 不使用 /contact | 已完成（2026-12-10）；選項待 Designer 目視 |
| P2 | Designer「Clean up」未使用的 class：舊頁刪除後 v4 的 `ltc-demo*`、`ltc-hero2*`、`ltc-pick*` 等，以及 v4 之前的 `ltc-demo-old_*` | 未使用 class 已清除；資安頁 `is-current` 不受影響 | 待舊頁刪除 |
| — | v5 審核、v5 在 Webflow 重建 | — | 被 v6 取代 |
