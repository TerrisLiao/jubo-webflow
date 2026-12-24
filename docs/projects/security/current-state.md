# 資安與隱私頁現況

## 2026-12-24：AI 治理區塊（staging，尚未上 production）

- 區塊順序：hero → infra → certifications → layers → **ai** → pentest → faq。
- 新增 `section_security-ai`（元素 `e57c72d0-8f85-583c-2cfb-32df4392fcbf`）：Section Tag「AI 治理」、標題「使用 AI 之前／先保護住民隱私」、四張卡片。
- 新 class：`security-ai_grid`、`security-ai_card`、`security-ai_icon`；`section_security-ai` 為站上既有的空 class。
- FAQ 共 9 題，與 FAQPage JSON-LD 逐字一致。第 1 題改為說明 AI 分析會傳送至境外；第 2 題新增「使用 AI 功能時，資料會被拿去訓練模型嗎？」。
- 新區塊沒有做進場動畫。

以下為 2026-10-13 的紀錄；`/security` 之後已上線 production。

文件整理日期：2026-10-13；本輪未讀回 Webflow。

來源截至 2026-10-13 §12-65：Hero 照片只做 opacity 0→100% 淡入，2.4 秒；頁尾 CTA 只保留標題「想進一步了解智齡的資安策略？」與「與我們聯絡」→ /contact。來源記錄 Draft、未 Publish；實際觀感尚未瀏覽器目視。v1–v12 早期版型保留作歷史，不能直接當現況。

頁面範圍：`/security`。

詳細歷史與數值見 [專案入口](README.md)，發生差異時先即時讀回再更新，不從舊段落復原網站。
