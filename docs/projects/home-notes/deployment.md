# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | `claude/wizardly-euler-pkb3in`（2026-11-11）；`claude/eloquent-brahmagupta-imxgdo`（2026-12-14，合併前者並記錄搬移）。皆未開 PR | 2026-12-14 | 本分支 |
| Webflow Designer：草稿頁 | 區塊仍在 `/home-notes-draft`（page `6af435313191d17e194df8e1`，`draft: true`），待刪除 | 2026-11-11 | Data API 讀回 |
| Webflow Designer：正式首頁 | **夥伴回饋區已放上**（`section_home-notes` `d8b25971-6a13-8d06-36e5-d9b1f1c47ccf`、Embed `8ca2c382-17e0-346e-151b-af2bda335a53`、IX3 `i-a2c98656`、`i-205b1e3d`，`i-3516cd82` 擴 scope）。資安卡 ISO/IEC 29191 徽章（Image `51f5ef32-28b6-cace-289e-3bf4a7ef85d5`）2026-11-11 已放上 | 2026-12-14 | Data API 讀回：與草稿頁逐節點 0 差異；Embed code 相同；IX3 建立後回傳完整定義 |
| staging | 夥伴回饋區**未發布**。站台最後一次發布 2026-12-11 06:09 UTC（含 ISO/IEC 29191） | 2026-12-14 查 | staging 首頁 HTML 無 `section_home-notes` 元素；CSS `5170540c9` 已含 class 定義 |
| production | 夥伴回饋區**未發布**。ISO/IEC 29191 徽章已上線；正式網域最後一次發布 2026-12-10 09:38 UTC | 2026-12-14 查 | production 首頁 HTML 讀到徽章；與 staging 首頁只差圖片 `sizes` 與 CSS hash |

## 客製程式

| 檔案 | 部署位置 | 版本 |
|---|---|---|
| `custom-code/home-notes/home-notes-embed.html` | 正式首頁 HtmlEmbed `8ca2c382-17e0-346e-151b-af2bda335a53`；草稿頁 HtmlEmbed `c85b8868-4624-6379-19d8-02c2b23fe785`（皆為 `section_home-notes` 最後一個子元素） | 2026-11-11；Webflow 上是去掉註解與縮排的同一份程式，兩頁相同 |
| `custom-code/home-notes/home-notes.css` | Webflow Style（非 Embed）；class 定義的來源紀錄 | 2026-11-11 |

## IX3

| id | 名稱 | scope |
|---|---|---|
| `i-a2c98656` | Home Notes · Entrance (IX3, homepage) | 正式首頁 |
| `i-205b1e3d` | Home Notes · Gradient blobs drift (IX3, homepage) | 正式首頁 |
| `i-3516cd82` | Home Notes · Bubble hover lift (IX3) | 草稿頁＋正式首頁 |
| `i-01561aa9` | Home Notes · Entrance (IX3) | 草稿頁（待刪） |
| `i-c6a6fd0a` | Home Notes · Gradient blobs drift (IX3) | 草稿頁（待刪） |

前三輪的 `i-667c58c2`、`i-bec9fa2c`、`i-9451ac8f` 已刪除。

## 發布前必須滿足

1. ~~客戶授權完成~~：2026-12-14 Terris 表示已確定可上線。
2. Terris 在 Designer Preview 或 staging 驗收正式首頁版本。
3. Terris 明確授權 Publish，並知道整站發布會一起帶上的其他頁面變更。

## 搬進正式首頁（2026-12-14 已執行，未發布）

1. 從草稿頁讀出區塊樹，轉成 HTML。這份 HTML 含卡片上的客戶姓名與引言，不進 repo，只存在 agent 暫存區。
2. 在正式首頁 `section_cases-slider` 之後用 `data_whtml_builder` 重建（class 已存在，未帶 css，未新增或修改任何 class）。
3. 用 `data_element_builder` 建 HtmlEmbed 並帶 `settings: code`，放在區塊最後；讀回 code 與草稿頁相同。
4. 另建兩個 IX3（`wf:inst` 目標無法跨頁共用）；hover 只擴 scope。
5. 讀回比對：與草稿頁逐節點 0 差異。

## 回退

ISO 29191 徽章：刪除正式首頁 Image `51f5ef32-28b6-cace-289e-3bf4a7ef85d5` 與草稿頁 Image `067819e5-17dc-c919-77fa-0b7a7c32de3d`；asset 可保留。

夥伴回饋區（正式首頁，未發布前）：刪除正式首頁 `section_home-notes` `d8b25971-6a13-8d06-36e5-d9b1f1c47ccf`（含 Embed）、`i-a2c98656`、`i-205b1e3d`，並把 `i-3516cd82` 的 scope 改回只有草稿頁。發布後回退要再整站發布一次。

夥伴回饋區（草稿頁）：刪除草稿頁上的 `section_home-notes`（含 Embed）與 `i-01561aa9`、`i-c6a6fd0a`；`i-3516cd82` 若正式首頁仍在用則只移除草稿頁 scope。若要連 class 一起清掉，刪除 `section_home-notes` 與 `home-notes_*`（確認無其他頁面使用後）。
