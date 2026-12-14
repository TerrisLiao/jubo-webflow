# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | `claude/wizardly-euler-pkb3in`（2026-11-11）；`claude/eloquent-brahmagupta-imxgdo`（2026-12-14，合併前者並記錄搬移）。皆未開 PR | 2026-12-14 | 本分支 |
| Webflow Designer：草稿頁 | 區塊仍在 `/home-notes-draft`（page `6af435313191d17e194df8e1`，`draft: true`），待刪除 | 2026-11-11 | Data API 讀回 |
| Webflow Designer：正式首頁 | **夥伴回饋區已放上**（`section_home-notes` `d8b25971-6a13-8d06-36e5-d9b1f1c47ccf`、Embed `8ca2c382-17e0-346e-151b-af2bda335a53`、IX3 `i-a2c98656`、`i-205b1e3d`，`i-3516cd82` 擴 scope）。資安卡 ISO/IEC 29191 徽章（Image `51f5ef32-28b6-cace-289e-3bf4a7ef85d5`）2026-11-11 已放上。2026-12-14 staging 發布之後，`section_home-security` 移到 `section_tab`（產品區塊）之後，**未發布** | 2026-12-14 | Data API 讀回：與草稿頁逐節點 0 差異；Embed code 相同；IX3 建立後回傳完整定義；資安區移動後讀回區塊順序 |
| Webflow Designer：客戶故事頁 | 方案 E 已施工（`/customer-success-stories`，page `6a1cd470a75f99c148ea2cfe`），細節見[規劃 §0](reference/夥伴回饋牆與客戶故事頁整合_規劃.md) | 2026-12-14 | Data API 讀回 |
| staging | **首頁夥伴回饋區與客戶故事頁方案 E 已發布**。2026-12-14 07:53:55 UTC 整站發布到 webflow.io 子網域（`customDomains: []`；Terris 授權只上 staging）。同日 07:34:58 UTC 已有一次 staging 發布，不是本分支 agent 執行，首頁夥伴回饋區可能在那次就已上 staging | 2026-12-14 | 兩頁 HTML 的 `Last Published` 為 07:53:55 UTC；首頁有 `section_home-notes`；`/home-notes-draft` 回 404；Playwright 驗收見[現況](current-state.md) |
| production | 夥伴回饋區與客戶故事頁方案 E **未發布**。ISO/IEC 29191 徽章已上線；正式網域最後一次發布 2026-12-10 09:38 UTC，staging 發布後再查未變 | 2026-12-14 查 | `get_site` 的正式網域 `lastPublished`；production 客戶故事頁 HTML 沒有新分頁 |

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
2. ~~staging 發布~~：2026-12-14 07:53:55 UTC，見下節。
3. Terris 在 staging 驗收首頁夥伴回饋區與客戶故事頁。
4. Terris 明確授權 production Publish，並知道整站發布會一起帶上的其他頁面變更。

## staging 發布（2026-12-14 07:53:55 UTC）

- Terris：「改完之後可以上到staging」。`publish_site` 只帶 `publishToWebflowSubdomain: true`、`customDomains: []`；發布後 `get_site` 的兩個正式網域仍是 2026-12-10 09:38 UTC。
- 07:34:58 UTC 那次 staging 發布之後才有修改的非草稿頁：`amy`（07:49 UTC）、`customer-success-stories`（07:51 UTC，本案）。`amy` 可能是有人正在編輯中的狀態，這次一起上了 staging。
- 草稿頁（`draft: true`）不會發布：`home-notes-draft`、`weconnectcare`、`amy-icare-draft`、`jubo-ai-v2` 等。
- 下次 production 發布會一起帶上的頁面（2026-12-10 09:38 UTC 之後修改的非草稿頁）：首頁、`customer-success-stories`、`customer-event`、`amy`。


## 搬進正式首頁（2026-12-14 已執行，未發布）

1. 從草稿頁讀出區塊樹，轉成 HTML。這份 HTML 含卡片上的客戶姓名與引言，不進 repo，只存在 agent 暫存區。
2. 在正式首頁 `section_cases-slider` 之後用 `data_whtml_builder` 重建（class 已存在，未帶 css，未新增或修改任何 class）。
3. 用 `data_element_builder` 建 HtmlEmbed 並帶 `settings: code`，放在區塊最後；讀回 code 與草稿頁相同。
4. 另建兩個 IX3（`wf:inst` 目標無法跨頁共用）；hover 只擴 scope。
5. 讀回比對：與草稿頁逐節點 0 差異。

## 回退

ISO 29191 徽章：刪除正式首頁 Image `51f5ef32-28b6-cace-289e-3bf4a7ef85d5` 與草稿頁 Image `067819e5-17dc-c919-77fa-0b7a7c32de3d`；asset 可保留。

客戶故事頁方案 E：目前只在 staging。回退要在 Designer 還原頁面結構（原 `_2col-sticky_component` 已刪，需依 production 頁面重建），再整站發布 staging；production 尚未受影響。

夥伴回饋區（正式首頁，未發布前）：刪除正式首頁 `section_home-notes` `d8b25971-6a13-8d06-36e5-d9b1f1c47ccf`（含 Embed）、`i-a2c98656`、`i-205b1e3d`，並把 `i-3516cd82` 的 scope 改回只有草稿頁。發布後回退要再整站發布一次。

夥伴回饋區（草稿頁）：刪除草稿頁上的 `section_home-notes`（含 Embed）與 `i-01561aa9`、`i-c6a6fd0a`；`i-3516cd82` 若正式首頁仍在用則只移除草稿頁 scope。若要連 class 一起清掉，刪除 `section_home-notes` 與 `home-notes_*`（確認無其他頁面使用後）。
