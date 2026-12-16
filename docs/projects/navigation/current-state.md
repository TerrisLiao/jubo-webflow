# 現況

2026-10-14：Footer Component（`bf559d46-0de7-0e5d-3110-35684e2ba87f`）「其他」欄在「聯絡」之後新增「官方社群」，連到 `/community`（page `6acde90ba4c1734c0e94b297`），元素 `117fd5b6-9a6f-8898-71a8-cca7e6bb397e`，沿用 `footer-link`＋`data-underline-link` 結構；已讀回，並於 2026-10-14 06:47:55 UTC 由使用者發布、正式站驗證。全站 Navbar 定義未修改（使用者確認不在全站導覽列加入口）。

來源 PR #13 已包含在 master，記錄 Navbar 主導覽「客戶」改為「新聞」並已 Publish。這是來源紀錄，本輪未重新讀回 Designer／production，不從 Git 合併推定現在連結與文案。

2026-12-16：Announce Bar 元件（`20d93577-d073-9a6b-3dd2-f4124623b6e4`）依使用者要求改為 i照護 說明會跑馬燈：Text「i照護居服系統 AI 新功能說明會｜12/22、12/23 YouTube 線上直播」、Link `/news/icare-ai-update-webinar-2026-12`，只在首頁、`/products/home-care`、`/solutions/home-care`、HI居服 APP、`/ai/amy`（新增 instance，Navbar 之前）顯示；其他 instance Visibility false。元件預設 Text 同新字、Visibility 改為 false，新頁放 instance 預設不顯示。Navbar mega menu 四張選單圖的 `sizes` 在 12/10 後也有變更（非本 session 所改）。以上 **production 尚未發布**，範圍見 [全站發布紀錄](../../workflows/全站發布紀錄.md)。
