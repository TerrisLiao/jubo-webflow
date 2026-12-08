# 變更歷程

按日期記錄範圍、結果與驗證，連結詳細稽核／研究；同步更新 current-state、tasks、deployment。

- 2026-12-08：接手 openbot 交接；比對 4 個 Mobbin 參考（Ease `a52a1f9a`、`062cf0bb`、`6695790f`，Function `2a0a617b`）；完成手機預覽與七項定義、元件對照，待 Terris 確認。Webflow 未變更。
- 2026-12-08：Terris 核可預覽並追加 Wrapped／資安頁動畫方向。v2 預覽完成；Draft 頁重建：移除舊骨架，以 WHTML 插入 7 區塊、換成 Section Tag／CTA Button 實例、既有表單移入新卡片、圖片綁 asset（松柏故事圖新上傳）、修正 box-shadow 被收斂成單一 Variable 的問題、加頁尾 script 與 4 個 IX3。頁面仍為 Draft，未發布。
- 2026-12-08：依 Terris 回饋做 v3。Draft 頁換上新 hero（實景照片輪播＋玻璃卡）與新故事區（緞帶開場卡、5 則新客戶故事、數字儀表卡、預約結尾卡）與影片 modal；佔位換成 Section Tag／CTA Button；處理 builder 產生的 `-1` 重複 class（新 class 取回原名，舊 class 改名 `ltc-demo-old_*`）；誤改到資安頁 `is-current` 後已立即還原（同 id，未影響元素）；更新頁尾 script 與 IX3（刪除舊故事卡 interaction）。DOM id 寫入遇同步衝突，script 加 fallback。頁面仍為 Draft，未發布。
- 2026-12-08：依 Terris 回饋做 v4 本機預覽（Webflow 尚未改）。Hero 改為滿版流動漸層＋置中文字（理念、服務三項）；機構選擇移到 hero 下方，改用 Webflow 原生 Tabs，Designer 預覽不需自訂程式碼也能切換；客戶故事配色改成靛藍、長春花藍、淡紫、玫瑰、蜜桃色系（不用綠），背景改成流動動畫；數字卡拿掉無意義的儀表盤，改成數字逐一跳動；新增「Jubo 的初衷」釘選滿版區（創辦人已核可的經歷文案＋Terris 提供的「長輩尊嚴、家人安心、照護輕省」）。預覽：`preview/mobile-preview.html`。
