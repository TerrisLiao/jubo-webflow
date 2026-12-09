# 現況

- 文件更新日期：2026-12-09（整併 `codex/familyline-hero-mobile` 與 `claude/optimistic-meitner-6s2xo4`）
- 正式站讀回（2026-12-09，curl 抓 HTML）：`/products/familyline-residential` 已上線；H1「不論身在何處／隨時掌握機構近況」；副標為「透過智齡安心寶串接 LINE帳號，機構可讓家屬隨時查看長輩的生理數值、外診紀錄與生活照片，減少重複說明與電話往返。」；導入步驟為三步驟（聯繫客戶成功團隊／家屬掃碼綁定／查看照護資訊）；全頁無「免費」「加購」。三步驟版本在 11-13 08:27 發布之後才改，可見之後另有整站發布，確切時間未記錄。
- Webflow 驗證日期與方式：2026-11-13 以 Webflow MCP 修改並逐項讀回 Designer；本次整併未讀 Designer。
- 頁面 slug／Page ID：**定案頁** `/products/familyline-residential`，`6af55d996d00f5158ae0ac24`（原 v2），draft=false，**已上線**；已加 JSON-LD（BreadcrumbList＋SoftwareApplication＋FAQPage，不寫價格）。v1、v3 已由 Terris 在 Designer 刪除（2026-11-13，list_pages 確認，總頁數 66）；`fl3-*` class 已清除，只剩 combo `header-1_component.is-fl3`（無引用，MCP 刪除回報 not found，可在 Designer Style Manager 手動清）。
- 價格對外說法：頁面不提免費或收費，一律請機構聯絡我們（Terris 2026-11-13 指示）。
- 採用版本與範圍：第二版規格（比照官網附加產品頁版型），見 [頁面規格與文案](reference/頁面規格與文案.md)
- Figma 圖檔：現行 `C6MRciANWNRkAw0Vq03Foh`（Jubo Design Team Pro，bg／focal 分層）；舊檔 `gofe4JuGyJbLUTCE2ln7SJ` 停用
- 來源分支、提交、文件：`claude/optimistic-meitner-6s2xo4`；來源為使用者上傳的操作手冊 PDF／PPTX 與 Figma `epTBL1gVwoHNpKczaaYV3z`

## 現行 Hero（2026-11-13）

- H1：第一行「不論身在何處」、第二行「隨時掌握機構近況」（6／8 字，保留原本換行）。
- 副標：Codex 11-13 曾改為「長輩的照護日常，出門在外也能關心。家屬完成綁定後，用手機打開 LINE…」（58 字）；之後又改回「透過智齡安心寶串接 LINE帳號…」，**正式站現行為後者**（2026-12-09 讀回）。
- 三張情境照：左上保留手持手機的護理師；左下為機構內護理工作；右下為家屬探訪互動。後兩張不出現手機。
- 右上 LINE 產品圖保留 `6af52b0ffe8c8a400767648c`。未修改 class、互動、CTA、共用元件或其他頁面。
- 本次工作分支 `codex/familyline-hero-mobile`。詳細素材、前後對照與回退見 [Hero 更新紀錄](reference/Hero文案與情境圖更新_2026-11-13.md)。

## 已驗證

- 產品事實以審稿提示詞為準：住宿型不提供推播通知、AI 或預約探訪；不要沿用日照型功能宣稱。
- `/products/residential-care` 附加產品區目前有兩個 tab：智慧照護助理 APP（→ `/products/care-assistant-app`）、智慧照護推車（選配，→ `/products/vitaltrolley`）。線上 HTML，2026-11-12。
- 附加產品區用 Slater `initTabSystem()`：依 index 配對 `data-tabs="content-item"` 與 `data-tabs="visual-item"`，數量不限。Slater `https://slater.app/20018/60292.js`，2026-11-12。
- tab 圖為 1120×680 透明 PNG。
- 照護推車、日照安心寶都用 `header-1_component` 當 Hero。
- Figma「7.0 預約探訪」註記暫不開發。
- `/products/care-assistant-app` 版型：header-1 Hero → 3 張 `single-product-ui_wrapper` UI 卡 → 3 個 `product-scroll-card` 主題 → CTA。線上 HTML，2026-11-12。
- 設計團隊檔 `FySgxMe39o7rjTsfkxMk7c` 未修改：曾在 02 頁暫放區塊 `14251:8717`，同日已刪除並讀回確認不存在。

## 未驗證

- 四斷點視覺（見部署紀錄「未驗證」）。

## 2026-11-12 Designer 讀回

- 附加產品區兩頁都是頁面元素，不是共用 Component。
- Footer 是共用 Component（41 個 instance），只改了一個文字節點。
