# 智齡數位子品牌現況

文件整理日期：2026-10-13；本輪未讀回 Webflow。

兩條來源分支的 9/14 交接與 9/24 子品牌草稿均已保存；較新的草稿不代表已核准或 production 現況。jubo-digital/* 色票與 hero/modal 程式保留供核對，未部署。

頁面範圍：`/ecosystem/jubo-digital`。

## 2026-12-09 更新

- 全站稽核發現手機與桌機頁首上方多出 96／160px 空帶、頁面專屬導覽壓在 H1 上。根因是 `.all-sections-wrapper.is-jubo-digital` 沒有建立 BFC（overflow 為 clip），第一個區塊的 margin-top 穿出。
- Designer 已在該 combo base 加 `display: flow-root` 並讀回；**未發布**，正式站仍有此問題。詳見 [全站稽核](../../audits/design/全站與手機版稽核_2026-12-09.md#處理狀態2026-12-09)。

詳細歷史與數值見 [專案入口](README.md)，發生差異時先即時讀回再更新，不從舊段落復原網站。
