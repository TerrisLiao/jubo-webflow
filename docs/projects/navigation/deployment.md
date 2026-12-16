# 部署

## 2026-12-16 Announce Bar 改為 i照護 說明會

- production／staging：2026-12-16 使用者授權後整站 Publish，線上讀回 5 頁顯示、連結正確，其餘抽查頁無跑馬燈（細節見全站發布紀錄）。
- 連結修正（同日）：元件內 `announce-bar_link` 原本寫死 client-meetup 網址、未綁 Link prop，已改為綁定 Link prop 並讀回。10:57 那次 Publish 不含此修正，需再發布。
- 第二版（同日）：改名並縮小範圍，只在首頁、`/products/home-care`、`/solutions/home-care`、HI居服 APP、`/ai/amy` 顯示；其他 instance Visibility false；元件預設 Visibility 改 false。逐頁寫入並讀回。
- 第一版 Designer：元件 `20d93577-d073-9a6b-3dd2-f4124623b6e4` 的 33 個 instance 改 Text／Link／Visibility，元件三個 prop 預設值同步；`/ai/amy` 在 `main-wrapper` 最前面新增 instance `b7608383-b5f2-9ec0-5305-f359ba87aca9`。33 次寫入回傳正確，5 頁另行讀回。
- staging／production：均未包含（staging 最後發布 01:15 UTC，早於修改）；由使用者整站 Publish。
- 回退與舊值：見 [全站發布紀錄](../../workflows/全站發布紀錄.md)。

## 2026-10-14 Footer 新增官方社群

- Designer：Footer Component 新增一個 `footer-link`（`117fd5b6-9a6f-8898-71a8-cca7e6bb397e`），文字「官方社群」、page link `6acde90ba4c1734c0e94b297`；讀回正確（Builder 先產生 placeholder 文字且未帶 link，已改寫並讀回）。
- 影響：Footer 為全站元件（約 33 個實例），下次發布全站生效。
- 發布：使用者 2026-10-14 06:47:55 UTC 全站發布；正式站首頁 Footer 已含「官方社群」`href="/community"`（curl 驗證）。回退：刪除該元素後重新發布。

Git：來源與分類已合併至 master（PR #20，2026-10-13）。Designer／staging／production：本輪未操作；來源記錄已發布，下一次工作仍需即時查證。

## 文件整理合併證據

- PR：[#20](https://github.com/TerrisLiao/jubo-webflow/pull/20)，2026-10-13 已合併。
- master 合併提交：`fcbb26d8d4d190676e71a9542c97221365affeb6`。
- 合併後 Documentation checks：success。
- 本次合併只影響 Git；未修改／發布 Webflow，來源文件的網站驗證限制仍適用。
