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

## 2026-12-28 輔英科大課程文章

經 Terris 授權，`fooyin-jubo-2026`（item `6b31bf14ab288733bb88cd74`）由草稿改為可發布，並單篇發布到 production；未做全站 Publish。正式頁 200，7 張圖與 4 則 FAQ 在 1280／390px 正常，新聞列表可見，首頁未出現。

同日後續：在 Webflow 編輯內文存檔後，FAQ 的 `w-embed` 被拆成純文字（樣式碼外露、4 個問題標題遺失），並已出現在 production。已保留新增的 3 個引用區塊，以緊貼寫法 `<div class="w-embed"><div …>` 重建 FAQ，經 Terris 授權再次單篇發布。原版外框後有換行，可能是被拆的原因，尚未證實；之後改 FAQ 請走 API，勿在 Editor 內改。

## 2026-12-28 智慧輔具租賃文章試算

已單篇發布到 production 並核對正式頁；同日再次單篇發布更正後的摘要與移除 `[C13]`。未做全站 Publish，staging 未另外發布。內容比對與回退文字見 [紀錄](history/智慧輔具租賃文章試算修正.md)。
