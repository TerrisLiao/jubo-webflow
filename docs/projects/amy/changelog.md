# 變更歷程

## 2026-12-14

- 讀 Notion 交接、OpenBot 草稿頁、兩份功能說明 PPTX 與 12/11 會議逐字稿，提出改版方向，依使用者回饋調整。
- Webflow 草稿頁 `6b1bbd39b8d383ea77ef93e8`：
  - 改寫 Hero、比較表、三步驟、語音填寫、價格區與 FAQ 文案。
  - 三個 CTA 改連 /login。
  - Section Tag 改「開始使用」。
  - 隱藏兩個 Jubo 動畫 embed。
  - 更新三張圖的 alt。
- 以 `get_all_elements` 讀回全文驗證；未發布、未改正式 `/ai/amy`。
- 建立本專案文件。
- 依使用者回饋把 S6 從「免費」價格卡改成額度卡，Section Tag 改「使用額度」，讀回確認。
- 依使用者指示改為直接修改正式 `/ai/amy`：
  - Hero、比較表、三步驟、三個改變、使用額度、FAQ、圖片 alt、SEO／OG 改為 Jubo 居服＋i照護 雙系統版本。
  - 使用額度區補上適用產品卡（Jubo 居服系統、i照護 居服系統）。
  - 語音填表內容不放在頁面。
  - 讀回全文確認；未發布。
- OpenBot 草稿頁棄用，待人工刪除。
- 語音填表的圖片與說明搬到新聞文章，CMS 草稿 item `6b1f7e1a6c940064f67bd86a`。
- 依 PPT 與 Figma 重做頁面圖片與額度卡（假設 12/22 已上線）：
  - 重繪 4 張示意圖並上傳：Hero `amy-hero-jubo-panel`（Jubo）、步驟一 `amy-step1-icare-ai-button`（i照護）、步驟二 `amy-step2-jubo-analyzing`（Jubo）、步驟三 `amy-step3-icare-report`（i照護）；去掉舊圖的「剩餘 15 份／購買點數」，更新 alt。
  - 新增 `amy-quota_*` class，建立額度卡，重用首頁 `home-security_glass*` 玻璃層 class（未改動原 class）；隱藏舊 `amy-lens_price-grid`。
  - 文案改成已上線時態：Hero 副標、FAQ Q6、Q8；S4 與 FAQ Q1 的按鈕名改成「AI特助」，步驟文案對齊 Figma 流程。
  - `get_all_elements` 讀回確認；未發布。
- 依使用者提供的 6 張 i照護 原圖重做（重繪、虛構資料、去掉註解與付費橫幅）：步驟一、三換 v2；新增文章用的總覽圖與歷史紀錄＋意見回饋圖。
- 額度區：移除深色 `amy-quota_card` 與全部 `amy-quota_*` class，改成淺色卡片流程 `amy-usage_*`（兩張系統卡連線到 100 次額度卡），讀回確認。
- FAQ Q2、Q3、Q7 依原圖與會議逐字稿補充（意見回饋、重新產製計次、額度使用明細）。
- 新聞文章 CMS 草稿更新為 5 張圖（Amy 總覽改用重繪圖、新增歷史紀錄＋意見回饋圖），isDraft 維持 true。
- 依使用者回饋（「太混亂、解析度太低」）步驟圖改 v3：3 倍渲染，步驟一只裁標題列與「AI特助」按鈕，步驟三只裁 Amy 面板，步驟二提高解析度。
- 恢復 S4 報告爆炸圖動畫（使用者要求），註腳移除「一個個案、一天可產生一次」，改為報告架構說明。
- 頁面檢查：發現 Page settings 的 JSON-LD 仍是舊版（$300／$650／$1,000 offers、點數與免費體驗 FAQ），改成無價格的 SoftwareApplication＋與頁面一致的 8 題 FAQPage，讀回確認。
- 依使用者核准的 A＋B 組調整 `/ai/amy`（未發布）：
  - A1 報告爆炸圖第 3–5 層補上虛構內容，第 5 層標註改為「AI 建議訪視追蹤重點」。
  - A2「三個改變」三張卡上半改成介面截圖（新上傳 3 張示意圖）。
  - A3 比較表手機版改兩欄直排卡。
  - B Hero 浮動圖換成 i照護 三分頁面板（移除舊圖的 `{個案姓名}` 佔位字），主視覺區上移；FAQ 改左標題右問答兩欄；新增「AI 整理，督導判斷」雙卡段落；六個段落間距用 combo `is-amy-tight` 收緊。
  - FAQ Q4 改寫（去掉「不是 A 而是 B」句型）、Q5 加「資安與隱私」頁連結；JSON-LD FAQPage 同步。
  - 刪除隱藏的舊價格卡 `amy-lens_price-grid` 元素。讀回確認。
