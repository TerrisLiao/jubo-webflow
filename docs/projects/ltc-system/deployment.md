# 部署與驗證

文件更新日：2026-12-15。現況驗證日：2026-12-15。

| 層級 | 狀態 |
|---|---|
| Git | 本分支保存文案改寫對照與交接；不等同 Webflow 發布 |
| Webflow 儲存資料 | 93 項文案讀回吻合；SEO／Open Graph description 更新成功 |
| Draft | `draft: true`；保留原頁 ID 與 slug |
| Designer 視覺 | 未完成；snapshot 回傳 status false |
| staging 發布 | 本次未執行；提供網址目前仍為原發布內容 |
| production 發布 | 本次未執行 |
| 四斷點驗證 | 未完成新版視覺驗證；見 [待辦](tasks.md) |

回復方式：以 [copy-changes.md](copy-changes.md) 的原始 String element ID 與修改前文案，透過 set_text 還原相應節點；不要覆蓋整頁或修改共用元件。搜尋與分享摘要的原值亦保存在對照文件。回復前先讀取目前內容，避免覆蓋後續他人修改。
