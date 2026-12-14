# 現況

- 文件更新日期：2026-12-14
- Webflow 驗證日期與方式：2026-12-14，Webflow MCP `get_all_elements` 讀回正式頁 `/ai/amy` 全文；`element_snapshot_tool` 回傳失敗，版面未視覺驗證。
- 頁面：
  - 正式 `/ai/amy`，Page ID `6a7d2bb3988626e4f0d4c693`：**Designer 內已改完，未發布**。
  - OpenBot 草稿 `/ai/amy-icare-draft`，Page ID `6b1bbd39b8d383ea77ef93e8`：已棄用，MCP 沒有刪頁工具，需人工在 Designer 刪除。
- ⚠️ 正式頁在 Designer 的修改，任何人下一次整站 Publish 就會一起上線。

## `/ai/amy` 各段落（2026-12-14 讀回）

| 段落 | 內容 |
|---|---|
| S1 Hero | eyebrow「Amy 透鏡」；H1 不變；副標寫明 Jubo 居服系統已經在用、12 月 22 日起 i照護 居服系統也能用；CTA「前往系統登入」→ /login |
| S2 痛點 | 不變，只談 Amy |
| S3 比較表 | 兩格改為「自動彙整服務紀錄、評估與照顧計畫」「分段整理近況，一眼看懂變化趨勢」 |
| S4 三步驟 | 說明兩套系統入口（Jubo：選好個案按 Amy；i照護：個案頁按「AI 特助」）；兩個 Jubo 報告動畫 HtmlEmbed 已隱藏 |
| S5 三個改變 | 保留；拿掉 Jubo 專屬的四面向字樣 |
| S6 使用額度 | Section Tag「使用額度」、H2「Jubo 居服、i照護 居服系統都能用」；三張卡：Jubo 居服系統（已上線）／Amy 使用額度（每位督導 100 次／每月，每月 1 日重新計算、產生失敗不計次）／i照護 居服系統（12/22 起開放使用）；CTA → /login |
| S7 FAQ | 8 題：兩套入口、AI 可能出錯需核對、計次、開通免申請、額度用完、教學與說明會等；CTA Section → /login |
| SEO | title「Amy 透鏡｜居服督導 AI 訪前重點整理｜Jubo 智齡科技」；description 與 OG 已改為雙系統版本 |

## 已驗證

- 全文讀回：無價格（$300／$650／$1,000、方案、點數）、無語音填表內容、無「督導訪視」字樣、無說明會日期、無「12 個月」。
- 所有 CTA 連到 /login（Page ID `6a99351569935637f1888b69`）。
- 只改頁面元素文字、連結、可見性與 component instance 的 prop 值；未改共用 Component 定義、class、變數或站點程式碼。

## 未驗證／待確認

- 版面視覺（S4 隱藏動畫後的留白、S6 卡片長度）未截圖確認。
- Jubo 居服系統的 Amy 是否同樣每月 100 次（S6 寫成兩邊通用）。
- 額度週期：使用者一度寫「100 credits each year」，與「每個月有100」及 PPT 不同；頁面寫每月。
- i照護 是否沿用「同一個案當天報告可直接打開」（FAQ Q3 有寫）。
- 「右上角」來自 PPT 示意圖。
- S4 圖片仍為 Jubo 介面截圖與插畫，沒有 i照護 畫面。
