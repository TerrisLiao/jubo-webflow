# 待辦

| 優先 | 項目 | 驗收條件 |
|---|---|---|
| P0 | 明確授權 production Publish | staging 已於 2026-12-14 07:53:55 UTC 發布（Terris 授權只上 staging）。production 只能整站發布，會一起帶上 2026-12-10 09:38 UTC 之後修改的非草稿頁：首頁、`customer-success-stories`、`customer-event`、`amy`（`amy` 12-14 07:49 UTC 仍有修改，可能有人正在編輯）。Terris 在 staging 確認後才發布 |
| P1 | Terris 在 staging 看首頁夥伴回饋區（https://jubo-health.webflow.io/） | agent 已用 Playwright 確認：兩排反向移動、進場後卡片可見、hover 上抬 6px、手機改 scroll-snap、無溢出、無 JS 錯誤。剩 Terris 目視：漸層漂移、進場節奏、四個斷點觀感 |
| P1 | Terris 在 staging 看客戶故事頁方案 E（https://jubo-health.webflow.io/customer-success-stories） | agent 已用 Playwright 確認分頁切換、白色玻璃目前分頁、`#partner-feedback`、藍底按鈕、三種寬度版面（見[現況](current-state.md)）。剩 Terris 目視，並確認[規劃 §10](reference/夥伴回饋牆與客戶故事頁整合_規劃.md) 中代為決定的五項 |
| P1 | 草稿頁善後 | 正式首頁版本確認後：刪除草稿頁、`i-01561aa9`、`i-c6a6fd0a`；`i-3516cd82` 的 scope 移除草稿頁（不刪）。需 Terris 確認 |
| P1 | 新候選證言 1 則（2026Q4 最新故事表，住宿型機構主任：行政・公文作業／教育訓練積分同步／班表） | 客戶同意具名、機構正式名稱確認後才加卡；以替換為原則（建議換掉三則 AI 智慧交班之一），總數維持 14 則。由 Terris 決定 |
| P1 | Terris 確認夥伴回饋牆規劃其餘項目 | [規劃文件](reference/夥伴回饋牆與客戶故事頁整合_規劃.md) §10「仍待確認」五項有答案 |
| P2 | 夥伴回饋牆與 CMS 施工 | 依規劃 §8 分階段；每階段 Designer 讀回、staging 驗收、Terris 授權 production |
| P2 | 智齡故事第一列比其他列高 27px | 每列內卡片等高，但第一列有一篇標題三行，該列 443px、其餘 416px。可在 `news-content_list.is-story-grid` 加 `grid-auto-rows: 1fr` 讓每列一樣高，代價是其餘 7 列卡片底部多約 27px 空白。Terris 決定 |
| P2 | 重新匯出故事封面 | 依發布日新到舊第 20 篇封面只有 368×207，大螢幕偏糊；第 3 篇與最舊 4 篇不是 16:9。重新匯出 1600×900 後在 CMS 替換（版面已能完整顯示，非阻擋項） |
| P2 | CTA Button 的 `aria-label="staggering button"` | 共用 Component（53 個 instance），螢幕閱讀器念英文而不是按鈕文字。Terris 決定是否拿掉這個屬性（改 Component 會影響全站） |
| P2 | 功能名對比度 4.04:1 | Terris 決定是否加深 `home-notes_from` 顏色到 AA 4.5:1 |
| P2 | 可見的暫停按鈕（WCAG 2.2.2） | Terris 決定是否加；可能涉及共用 Component |
| P2 | 左右鍵 | 需要 Glass Button 的純圖示變體；涉及共用 Component，先問 Terris |
| P2 | 卡片是否可點 | Terris 決定：維持不可點；有完整客戶故事的卡片連到該故事；或有功能介紹頁的卡片連到 `/features/*` |
| P3 | 住宿產品頁會計區塊 | 沿用同一批會計相關的小紙條 |

## 張數原則（2026-12-14）

- 維持 12–14 則（每排 6–7 則）。現在 14 則，不再加；新證言以替換舊的為主，每季換 2–4 則。
- 下限：每排至少 6 則。少於 6 則時，大螢幕上同一張卡會同時出現兩次（程式複製一組做無縫循環）。
- 上限：多於每排 8 則意義不大。桌機 1440 寬一排同時只看得到約 3.3 張，每秒 20px，停留 15 秒只移動約 0.7 張；一排 7 張轉一圈約 2.5 分鐘。
- 最多人看到的是頁面載入時的第一畫面：第一排從第 1 則附近開始，第二排從第 5 則附近開始（程式起點為各排長度的 10% 與 60%）。最有力、功能與機構類型最分散的放這些位置。
- 同一功能不宜超過 2 則（目前 AI 智慧交班 3 則）。

class 與專案資料夾仍叫 `home-notes`（小紙條時期的名字），文案已改為「夥伴回饋」；是否改名待定，改名要連同 Embed 程式與 IX3 一起改。

## 已完成

| 完成日 | 項目 | 證據 |
|---|---|---|
| 2026-12-14 | 客戶授權 | Terris 表示已確定可上線；逐則授權以 Terris 保存的確認表為準（不進 repo） |
| 2026-12-14 | 搬進正式首頁（Designer） | 見 [現況](current-state.md) 的位置與動畫；未發布 |
| 2026-12-14 | 客戶故事頁改版方案 E（Designer） | 見[規劃 §0](reference/夥伴回饋牆與客戶故事頁整合_規劃.md) |
| 2026-12-14 | staging 發布（首頁夥伴回饋區、客戶故事頁方案 E） | 07:53:55 UTC；正式網域未動。見[部署紀錄](deployment.md) |
| 2026-12-14 確認 | ISO/IEC 29191 徽章上線 | production 與 staging 首頁都讀到 `jubo-cert-iso-29191-slate-v3`（production 發布日早於本次檢查，確切日期未記錄） |
