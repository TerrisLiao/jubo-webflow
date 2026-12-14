# 現況

文件更新日：2026-12-14（搬進正式首頁；客戶故事頁改版方案 E；staging 發布）。Webflow 讀回日：2026-12-14（Data API 讀回正式首頁元素、文字、Embed、IX3）。**staging 已發布並用 Playwright 驗收（2026-12-14 07:53:55 UTC），production 未發布。**

## 位置

- **正式首頁**（page id `69ec2b03daa2e79f1da8772e`，staging 已發布，production 未發布）：
  - `section_home-notes`：element `d8b25971-6a13-8d06-36e5-d9b1f1c47ccf`，在 `section_cases-slider`（`02ad6b9f-da58-3d0d-41ec-78ef51850d8d`）之後、`section_faq`（`d7e2085f-ab4a-281f-ba24-87a55c0c1c90`）之前（2026-12-14 資安區移走後；staging 上仍是接資安區）。
  - HtmlEmbed：element `8ca2c382-17e0-346e-151b-af2bda335a53`（區塊最後一個子元素）。
  - 與草稿頁逐節點比對：型別、class、屬性、標籤、標題層級、文字 0 差異（各 71 個文字節點、1 個 Embed）；Embed code 讀回與草稿頁相同。
  - 首頁區塊順序（Designer，2026-12-14 資安區上移後）：`section_hero` → `section_home-about` → `section_client-logo` → `section_tab`（`#home-platform`，照護管理系統／Jubo AI）→ `section_home-security` → `section_big-text` → `section_home-solutions` → `section_home-news` → `section_cases-slider` → `section_home-notes` → `section_faq`。staging 與 production 仍是舊順序（資安區在夥伴回饋之後）。
- **草稿頁**「首頁（現場小紙條草稿）」`/home-notes-draft`，page id `6af435313191d17e194df8e1`，`draft: true`。原區塊 `cbf93a91-5abb-368b-911e-3344fcfef756`、Embed `c85b8868-4624-6379-19d8-02c2b23fe785` 仍在，待刪除。

- **客戶故事頁** `/customer-success-stories`（page id `6a1cd470a75f99c148ea2cfe`，staging 已發布，production 未發布）：方案 E 已施工。頁首（原文案不變，下方藍底「我想分享故事」）＋玻璃樣式的「智齡故事／夥伴真心話」分頁；智齡故事為原 CMS 列表、每篇同一大小；夥伴真心話為首頁 14 則的靜態複本（本頁 4 則放大、順序與首頁不同）（`customer-story_notes` `1e03b296-2e67-27c6-c402-9d1b1142d2f8`）；Embed `e0b84b4d-a409-f28c-6eba-7908153c1cdd`。結構、class、驗證細節見[規劃 §0](reference/夥伴回饋牆與客戶故事頁整合_規劃.md)。改 14 則任何一則時，首頁與本頁要一起改。

站台不是 Enterprise 方案：頁面分支不可用（`create_branch` 回 403），也不能單頁發布；任何發布都是整站。

## 版面：引言卡片兩排（第五輪：人物資訊收進卡片、加引號）

```
section_home-notes                      底色：上段 30% 白（同 section_cases-slider），往下淡成透明
├─ home-notes_aura                      背景層，上下邊緣以 mask-image 淡出
│  └─ 5 × home-notes_blob.is-teal／is-sky／is-lavender／is-blue／is-violet   各自漂移的漸層（IX3）
├─ padding-global > container-large
│  └─ home-notes_header
│     ├─ section_tag > text-size-tiny「夥伴回饋」
│     └─ home-notes_title-wrap
│        ├─ home-notes_sparks > 10 × home-notes_spark.is-1…is-10   手繪光芒
│        └─ h2-graident-wrap > h2「智齡夥伴真心話」（gradient-headline）＋ h2「全台長照夥伴的使用心得」
├─ home-notes_rows                      左右邊緣以 mask-image 淡出
│  ├─ home-notes_track                  第一排，往左
│  └─ home-notes_track [data-direction="reverse"]   第二排，往右
│     └─ 各 7 × home-notes_item（寬 24rem，同排等高，卡片間距 2rem）
│        └─ home-notes_bubble           白底卡片，左下角小尖角
│           ├─ home-notes_card-top      引號與功能名同一列
│           │  ├─ home-notes_quote-mark 引號圖示：青→紫漸層 SVG，寫在 background-image（data URI），不依賴字型
│           │  └─ home-notes_from       功能名，靠右、淡灰藍（primary/tag-text）
│           ├─ home-notes_text          引言
│           └─ home-notes_meta          上方細線分隔
│              ├─ home-notes_avatar     姓氏字；只有職稱的兩則用 inline SVG 人形
│              └─（無 class 的容器）
│                 └─ home-notes_who  姓名職稱 ＋ span.home-notes_org 機構（display:block，固定換行）
└─ HtmlEmbed   兩排移動的程式（element id 見上方「位置」）
```

- class：`section_home-notes` 與 18 個 `home-notes_*`（第七輪新增 `home-notes_card-top`）（第五輪新增 `home-notes_quote-mark`、`home-notes_text`；第六輪刪除 `home-notes_from-sep`、`home-notes_from-feature`），另有 15 個 combo（`home-notes_spark.is-1`～`is-10`、`home-notes_blob.is-*` ×5）。定義見 [`home-notes.css`](../../../custom-code/home-notes/home-notes.css)。第三輪以前的 class 全數刪除後重建，沒有殘留舊定義。
- 沿用既有 class：`padding-global`、`container-large`、`section_tag`、`text-size-tiny`、`h2-graident-wrap`、`text-align-center`、`gradient-headline`。沒有修改任何共用 class、Component 或 Variable。
- 標籤用 `section_tag` > `text-size-tiny` 直接組成（同產品頁 FAQ 的做法），不是 `Section Tag` Component 實例。
- 顏色綁既有 Variables；漸層內為寫死色碼。
- 14 則是靜態元素，不是 CMS。寫入後已逐則讀回核對引言、姓名職稱、機構，全部與來源相符。
- 文案不出現機構家數；首頁卡片不顯示系統別。功能名在卡片右上角、淡色；姓名職稱與機構在卡片底部上下兩行（Terris 指示）。系統別仍保存在盤點表，給之後的卡片牆篩選用。

## 動畫

正式首頁：

| 名稱 | id | 觸發 | 內容 |
|---|---|---|---|
| Home Notes · Entrance (IX3, homepage) | `i-a2c98656` | 捲到區塊 `top 80%` 播一次 | 標籤、標題上浮；光芒依序畫出；卡片從尖角依序彈出；引號依序跳出 |
| Home Notes · Gradient blobs drift (IX3, homepage) | `i-205b1e3d` | 進畫面播放、離開暫停 | 五團漸層各自 8–12 秒來回漂移 |
| Home Notes · Bubble hover lift (IX3) | `i-3516cd82` | 滑鼠移入／移出單則 | 上抬 6px |

- 前兩個是 2026-12-14 為正式首頁另建的一組，時間軸與草稿頁版本相同；`wf:inst` 目標改成正式首頁的 element（區塊、`section_tag` `…47bcc`、`home-notes_title-wrap` `…47bde`、五團漸層 `…47bc4`～`…47bc8`，前綴 `d8b25971-6a13-8d06-36e5-d9b1f1c4`）。光芒、卡片、引號用 class 目標，不需改。scope `pages: [69ec2b03daa2e79f1da8772e]`。
- hover 以 class 為目標，沒有另建；scope 擴為 `pages: [6af435313191d17e194df8e1, 69ec2b03daa2e79f1da8772e]`。刪草稿頁前要把草稿頁從 scope 移除，不能整個刪掉這個 interaction。
- 草稿頁另有 `i-01561aa9`（進場）、`i-c6a6fd0a`（漸層漂移），只屬於草稿頁，刪草稿頁時一併刪除。
- `prefers-reduced-motion`：進場 `skip-to-end`，其餘 `dont-animate`。

兩排的慢速移動（每秒 20px、無縫循環、滑鼠停留該排暫停、可拖曳）由 HtmlEmbed 的程式負責。手機與「減少動態」不自動走，改 scroll-snap。

## 已驗證（2026-12-14）

- 已發布的站台 CSS（production `2e089b1f8`、staging `5170540c9`）已含 `section_home-notes` 與全部 18 個 `home-notes_*` class；`mask-image` 以 `-webkit-mask-image` 一併輸出。原「`mask-image` 發布後是否輸出」一項已解決。
- ISO/IEC 29191 徽章已在 production 與 staging 首頁（`jubo-cert-iso-29191-slate-v3`）。
- Playwright：開 production 首頁，把同一份 HTML 與 Embed 程式插在 `section_cases-slider` 之後。
  - 桌機 1440：無水平溢出、無新增 console 錯誤；兩排反向移動（第一排 scrollLeft 307→331、第二排 1732→1707）；每排含複本 14 則。
  - 手機（iPhone 13）：兩排不自動走、改 scroll-snap，每排 7 則，無溢出。
  - 字型為 JuboFont。
  - 這是本機注入，不是 Webflow 輸出；IX3 沒有模擬。

## staging 驗收（2026-12-14，Playwright，發布後）

首頁（https://jubo-health.webflow.io/）：
- HTML 有 `section_home-notes`，ISO/IEC 29191 徽章在；`/home-notes-draft` 回 404。
- 桌機 1440：兩排各 14 則（含程式複本），1.5 秒內 scrollLeft 第一排 320→333、第二排 1718→1706，反向移動；卡片 opacity 1，inline 樣式帶 IX3（GSAP）寫入的 `transform-origin: 0% 100%`，進場有執行；滑鼠移入一張卡片上移 6px。無溢出、無 JS 錯誤。
- 手機 390：兩排各 7 則、不自動走；無溢出。

客戶故事頁（https://jubo-health.webflow.io/customer-success-stories）：
- 發布後 `Webflow.require('tabs')` 存在（Tabs 模組已打包）。
- 分頁「智齡故事＊／夥伴真心話」；分頁列 `rgba(230,230,230,.5)`＋`blur(12px) saturate(1.4)`；目前分頁為白色玻璃漸層、字色 `rgb(11,111,120)`。
- 藍底「我想分享故事」：在說明文字下方 24px，桌機 164×50、平板與手機 144×40，`#00b2c0` 底，連到 MS Forms、新分頁開啟。
- 智齡故事：24 篇，桌機 8 列 × 3 張（每張 421px），每列內等高；第一列 443px（有一篇標題三行），其餘 416px。平板 2 欄、手機 1 欄。封面 24 張全部載入。
- 點「夥伴真心話」：網址變 `#partner-feedback`、第二分頁顯示；14 則、4 則放大；桌機 6 列（大＋小、三小、小＋大、三小、大＋小、小＋大）沒有空格；平板放大卡獨占一列；手機一欄。點回「智齡故事」網址的 hash 清掉。
- 直接開 `#partner-feedback`：停在「夥伴真心話」，分頁上緣在視窗 96px 處。
- 1440／900／390 都無水平溢出、無 JS 錯誤。console 只有 agent 網路擋掉的 Google Tag Manager 與 Cloudflare Turnstile，與頁面無關。

## 尚未驗證

- ~~Terris 在 staging 目視~~：2026-12-14 Terris 確認首頁與客戶故事頁都沒問題。
- 漸層漂移、進場的節奏與觀感只能目視，Playwright 只確認有執行。
- 客戶故事頁卡片 hover 上抬（`i-b019b836`）沒有在 staging 量測。

## 無障礙（已知、未改）

- `home-notes_from`（功能名，`primary/tag-text` #6F7F9C，13px）在白底對比 4.04:1，低於 WCAG AA 4.5:1。這是 Terris 指定的「淡色」，未改，待 Terris 決定。機構名（black-60）4.7:1 合格。
- 沒有可見的暫停按鈕（WCAG 2.2.2），只有滑鼠停留暫停與 `prefers-reduced-motion`。
