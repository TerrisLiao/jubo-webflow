# 待辦

| 優先 | 項目 | 驗收條件 |
|---|---|---|
| P0 | 明確授權 Publish | 只能整站發布：會連同其他頁面的未發布變更一起上線（2026-12-14 盤點：`customer-event`、`amy` 兩頁於 12-14 有修改，可能有人正在編輯，正式首頁於 12-11 有修改）。先 staging、Terris 在 staging 確認後再 production |
| P1 | Terris 在 Designer Preview 或 staging 看正式首頁的夥伴回饋區 | 進場、漸層漂移、hover、兩排移動都有播放；程式複製的卡片也有進場與 hover；四個斷點版面正常 |
| P1 | 草稿頁善後 | 正式首頁版本確認後：刪除草稿頁、`i-01561aa9`、`i-c6a6fd0a`；`i-3516cd82` 的 scope 移除草稿頁（不刪）。需 Terris 確認 |
| P1 | 新候選證言 1 則（2026Q4 最新故事表，住宿型機構主任：行政・公文作業／教育訓練積分同步／班表） | 客戶同意具名、機構正式名稱確認後才加卡；加在哪一排、取代哪一則由 Terris 決定 |
| P2 | 功能名對比度 4.04:1 | Terris 決定是否加深 `home-notes_from` 顏色到 AA 4.5:1 |
| P2 | 可見的暫停按鈕（WCAG 2.2.2） | Terris 決定是否加；可能涉及共用 Component |
| P2 | 改成 CMS | 建「現場小紙條」集合，首頁走帶改 Collection List；每季由行銷在 CMS 更新 |
| P2 | 客戶成功案例頁的完整卡片牆 | 依系統、職務篩選；做完後首頁加「看全部」CTA Button |
| P2 | 左右鍵 | 需要 Glass Button 的純圖示變體；涉及共用 Component，先問 Terris |
| P2 | 卡片是否可點 | Terris 決定：維持不可點、整區連到卡片牆，或有功能介紹頁的卡片連到 `/features/*` |
| P3 | 住宿產品頁會計區塊 | 沿用同一批會計相關的小紙條 |

class 與專案資料夾仍叫 `home-notes`（小紙條時期的名字），文案已改為「夥伴回饋」；是否改名待定，改名要連同 Embed 程式與 IX3 一起改。

## 已完成

| 完成日 | 項目 | 證據 |
|---|---|---|
| 2026-12-14 | 客戶授權 | Terris 表示已確定可上線；逐則授權以 Terris 保存的確認表為準（不進 repo） |
| 2026-12-14 | 搬進正式首頁（Designer） | 見 [現況](current-state.md) 的位置與動畫；未發布 |
| 2026-12-14 確認 | ISO/IEC 29191 徽章上線 | production 與 staging 首頁都讀到 `jubo-cert-iso-29191-slate-v3`（production 發布日早於本次檢查，確切日期未記錄） |
