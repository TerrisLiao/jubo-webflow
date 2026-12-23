# 部署紀錄

| 層次 | 本輪狀態 | 證據與限制 |
|---|---|---|
| Git | 已匯入／分類並合併至 master（PR #20，2026-10-13） | [匯入清單](../../workflows/import-manifest.json) 記錄固定來源 SHA |
| Designer | 本輪未修改、未讀回 | 分類整理、客戶故事入口與 CMS 程式紀錄已在 master；News 盤點、內容清理與 9/17 稿件已集中保存。9/22 封面 Image／效能改動來自未合併 PR #16，來源 staging 驗證不等於 production 完成。 |
| staging | 本輪未發布、未查證最新版本 | 以來源各日期驗證紀錄為參考 |
| production | 本輪未發布、未查證最新版本 | 不由 Git／staging 推定 |

下次部署另記時間、提交、Page／Embed ID、內容比對及回退方式。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。

## 2026-12-23 國家永續發展獎一文

- CMS：Collection `69f82ba2b2602e6d6594d689`，item `6b2b765a34c022e3c55c996c`，Draft；API 建立回應內容與稿件一致。
- staging／production：未發布，未做頁面視覺驗證。
- 回退：刪除或封存該草稿 item。
- 2026-12-23 15:41（台北）：經 Terris 同意，只發布 staging（`customDomains: []`、`publishToWebflowSubdomain: true`，整站發布，task `d4492da7-a5c0-4f8d-9fa9-4931f01c728b`）。staging 該頁 HTTP 200；1440／390px 截圖無水平捲動。正式站該頁仍 404。
- 發布後 item 已改回 Draft，避免隨下次正式站發布上線；下次 staging 發布會讓該頁從 staging 消失，需再次預覽時先取消 Draft。
- 2026-12-23 15:48（台北）：拆成兩篇後再次只發布 staging（task `509c15a4-58b6-40f9-a755-d8c49f889d13`）；兩頁 200、1440／390px 無水平捲動，正式站皆 404。發布後兩個 item 均改回 Draft。
- 2026-12-23 16:03（台北）：加暫用封面後只發布 staging（task `e7115a2c-69a8-4fb5-8ae1-cb83abb02837`）；兩頁封面顯示正常、1440／390px 無水平捲動，正式站皆 404。發布後兩個 item 均改回 Draft。
