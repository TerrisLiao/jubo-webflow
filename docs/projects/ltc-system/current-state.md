# 現況

文件更新日：2026-12-15。現況驗證日：2026-12-15。

## 已套用

93 個既有 String 節點完成改寫並逐項讀回吻合。另更新 SEO 與 Open Graph description，保留既有標題與圖片。頁面維持 `draft: true`。

保留「把時間還給照顧」主標，內文以專業、溫暖、可信賴為準：結果優先、技術輔助、專業人員主導。統一住宿型機構／日照中心／居服單位、Jubo 智齡科技、APP 等用語。

目標受眾為住宿型機構、日照中心、居服單位的管理者與導入評估者；單一轉換為預約系統展示。既有順序維持：主張 → 產品與成效 → 依機構類型的應用 → 品牌與顧問 → 服務與進修 → 預約表單。疑慮聚焦適用功能、導入、教學與支援；既有機構實績、顧問與客戶引言作為信任證據。

## 驗證證據與限制

- 93 項文字與預期值完全一致。
- 將 textContent 排除後，比對前後完整元素樹完全一致；結構、class、attributes、settings、Component Props 均未變更。
- 未更動共用 Component Definition、Variables、Styles、腳本、表單欄位與追蹤 hooks。
- Cloud 瀏覽器查看提供網址，確認原發布版本的內容與首屏。這不是新版草稿的視覺驗證。
- element_snapshot_tool 失敗：`Element snapshot failed with status: false`。目前沒有可用的未發布草稿截圖工具。新版四個斷點的視覺 QA 尚未完成，不宣稱無溢出。
- 原有數據與客戶引言保留，未重新查核原始統計、授權與量化研究；發布前待辦見 [tasks.md](tasks.md)。

## 文案來源

已讀 repo 的 [AI 工作守則](../../standards/AI工作守則.md)、[Client-First](../../standards/Client-First規範摘要.md)、[同步規範](../../standards/Webflow_Agent_Instructions同步規範.md)，以及 Webflow 兩份站台規則。正式參照頁為首頁、住宿型照護系統與 Jubo AI，均由 Webflow 元素樹讀回。
