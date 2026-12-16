# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Webflow 頁面設定（上線準備，Draft `/ai/jubo-ai-v2`） | **已寫入，未 Publish；仍是 Draft。** JSON-LD 改為 `@graph`：`SoftwareApplication`（網址 `https://www.jubo-health.com/ai/jubo-ai`、新說明、十項功能、`hasPart` N.Copilot 用 Draft 上的介紹、provider 指向 `#organization`）＋ BreadcrumbList（首頁 → Jubo AI）；OG 圖沿用正式頁的 `6a82c57be33c51d36b51d332_未命名設計 (40).png` | 2026-12-16 | `query_pages_schema_markup` 與 `get_page_metadata` 讀回一致；`lastUpdated 02:40:16Z`、`draft:true`。另查（只讀）：首頁三個分頁連結以頁面 id 指向舊頁；正式網域上次發布 2026-12-10T09:38Z，webflow.io 上次發布 2026-12-16T01:15Z |
| Git（手機釘住影片段） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR。`6a9d3e6`（`6a9d3e6f270730c86531bdc7e70df4a17941e1f4`：`motion.js`、`head.html`、`build.py`、驗收腳本、README；Webflow 頁尾固定在這裡）；之後的提交是 `build.py` 去掉行尾空白與文件 | 2026-12-16 | jsDelivr 上 `motion.js`、`orb-frames.js` 與 repo 逐位元組相同；SRI `motion.js` `sha384-SwqyZXXEa9eoLK/Y0rcS75pl3ad3VjFKJyf1dta/XCD1iXuFlmi6ibw6MM4sE0tT`、`orb-frames.js` `sha384-EkKhdnS+tnF4yKgfQr458yjZc9s4/YwRqYfjZf9L+TlrXDrrjhAUWKL0zv9Rlm22` |
| Webflow 頁面程式碼（手機釘住影片段，Draft `/ai/jubo-ai-v2`） | **已寫入，未 Publish；頁面仍是 Draft（`draft:true`）。** head 45,645 字元（md5 `6d7b3b7b1d18736cf907d0c2f1180375`，建置時去掉註解；上限 50,000）；footer 665 字元（md5 `4de09adc493ccb3e371535dbe25cf1bc`）：jsDelivr `6a9d3e6` 的 `orb-frames.js` 與 `motion.js`，附 SRI | 2026-12-16 | 寫入前讀回確認是第五輪版本（沒有別人改過頁面程式碼）；寫入後 `get_page_freeform_code` 讀回與建置檔逐字相同；`get_page_metadata` `lastUpdated 2026-12-16T02:28:20Z`、`draft:true` |
| Webflow 元素／樣式／CMS／Assets（手機釘住影片段） | **沒有修改** | — | 這一輪只改頁面程式碼。頁面在 2026-12-16T02:10Z 有其他人的修改（元素或 Designer），沒有動到 |
| 本機瀏覽器（手機釘住影片段） | 本機建置 6／6 通過（循環接縫 0.1、每格中位數 16.7 毫秒、p95 33.4 毫秒、0 個長格）；步驟 4 的 11 種尺寸都是釘住模式且每一幕放得下（1920×1080、1366×680、1280×720、1024×768、820×1180、768×1024、430×740、390×844、390×664、375×548、360×640）；390×664 比較幕 5.2 秒後卡片交換（generic 0、jubo 1）、產出幕四道光 −142°、−38°、142°、38°。代管建置（`--manifest webflow-assets.json --cdn 6a9d3e6…`）步驟 1、3、4、5、6 都通過（步驟 2 的循環接縫需要同來源影格，代管建置不跑）。錄影 390×664 比較幕與產出幕並逐格看過 | 2026-12-16 | Playwright＋Chromium。**沒有**：手機實機、Safari、iOS 網址列的實際行為、Designer 預覽目視 |
| staging／production（手機釘住影片段） | **未發布** | — | 未呼叫 Publish；正式 `/ai/jubo-ai`、首頁、`home-notes-draft` 未動；CMS 項目仍是 Draft |
| Webflow Draft `/ai/jubo-ai-v2`（最後一幕） | 更新標題、說明與三張卡片文字。照片資產：住宿 `6b21e8c66a5d1da582d160f4`、日照 `6b21e8c76d9d9178bfb64cec`、居服 `6b21e8c700ae7ba122a4b3e8` | 2026-12-16 | 讀回頁面文字、三張圖片的 Asset ID 與替代文字；CDN 檔案 MD5 與上傳檔一致。未發布 |
| 本機預覽（最後一幕） | 1440×1000 三欄、390×844 單欄，三張圖片可載入、替代文字一致、無橫向溢出 | 2026-12-16 | Chromium，開啟減少動態設定驗證段落版面 |
| Git（第五輪） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR。`880b154`（`880b154938bf988e3f81d7e3569bef52af6614b4`：`custom-code/home-orb-hero/`；首頁副本的頁尾固定在這裡）；`0f43560`（`0f435606a4280ac3bc0089d44ec3f797b5ac6694`：`head.html`、`motion.js`、驗收腳本；Jubo AI 頁的頁尾固定在這裡）；之後的提交只有文件 | 2026-12-15 | `git log`；jsDelivr 兩個 commit 的 `orb-frames.js`、`motion.js`、`home-orb.js` 與 repo 逐位元組相同 |
| Webflow 頁面程式碼（第五輪，Draft `/ai/jubo-ai-v2`） | **已寫入，未 Publish。** head 37,709 字元（md5 `b78f757a827d26661db303e11086726d`）；footer 665 字元（md5 `ccc4e161d76885e888ff52c2bc5da36a`）：jsDelivr `0f43560` 的 `orb-frames.js`（SRI 不變）與 `motion.js`（SRI `sha384-lLuG/2k/13RIx+vaoT3Vd+PBiMrPzCXajswsjiauW/JhhSU4KJLsX+eMmX5dveBo`） | 2026-12-15 | `set_page_freeform_code` 回傳的內容與 `build.py --manifest webflow-assets.json --cdn 0f43560…` 輸出逐字相同；隨後 `get_page_freeform_code` 讀回兩段也逐字相同；`get_page_metadata`：`draft: true`、`lastUpdated 2026-12-15T18:49:54Z` |
| Webflow 頁面程式碼（首頁副本 `home-orb-hero-draft`，`6b2178265aaa149127c2ac96`） | **已寫入，未 Publish；頁面仍是 Draft。** head 7,201 字元（md5 `98e2bd0b8eede3932485a0e1bb01f841`：正式首頁 head 原文 2,075 字元＋球的樣式）；footer 765 字元（md5 `9a314473133878b7bdb02d22dfc47128`）：jsDelivr `880b154` 的 `orb-frames.js`（SRI `sha384-EkKhdnS+tnF4yKgfQr458yjZc9s4/YwRqYfjZf9L+TlrXDrrjhAUWKL0zv9Rlm22`）與 `home-orb.js`（SRI `sha384-DzxqRGsm1WTcdLMM/bnByIH8Zlfe2N+TII7raU/YamP3AFuZzPkeqhQ+mV9GiA60`） | 2026-12-15 | 寫入回應與 `custom-code/home-orb-hero/build.py --cdn 880b154…` 輸出逐字相同；之後 `get_page_metadata` 回 `draft: true` |
| Webflow 元素／樣式／CMS／Assets（第五輪） | **沒有修改**（兩頁都是） | — | 第五輪只改兩頁的頁面程式碼 |
| 本機瀏覽器（第五輪） | Jubo AI 頁：本機建置六個步驟全部通過；代管建置（`--cdn 0f43560…`）6／6 通過。首頁副本：Draft 頁未發布、無法直接開，改用 Playwright 載入正式首頁並注入同一份 head 與 footer 模擬；本機檔與代管建置（jsDelivr＋SRI）都跑過：1440×900、1920×1080、1280×720、1024×768、768×1024、390×844 沒有橫向捲動、96 格影格載入、卡片送光（390 寬不送光）；減少動態是停在卡片中間的靜態球；沒有 JavaScript 時照片照常顯示；沒有頁面錯誤。被本工作環境網路代理擋下的 `challenges.cloudflare.com`、`www.googletagmanager.com` 與驗收無關 | 2026-12-15 | headless Chromium，不代表訪客裝置；首頁副本是模擬，不是 Webflow 預覽 |
| staging／production（第五輪） | **未發布** | — | 未呼叫 Publish；正式 `/ai/jubo-ai`、正式首頁、`home-notes-draft` 未動 |
| Git（第四輪） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR。`29c6a3c`（`29c6a3c4f7fc6e108e056b7d487cd3636539ca9b`：`light_sprites.py`、`head.html`、`motion.js`、`webflow-assets.json`、驗收腳本；Webflow 頁尾固定在這裡）；之後的提交只有文件 | 2026-12-15 | `git log`；jsDelivr 該 commit 的 `orb-frames.js`、`motion.js` 與 repo 逐位元組相同 |
| Webflow 頁面程式碼（第四輪，Draft `/ai/jubo-ai-v2`） | **已寫入，未 Publish。** head 33,698 字元（md5 `db8976ff6d1538a9ba94f73afcc9df82`）；footer 665 字元（md5 `31442c9ece032b50b1ae2efdeeeaa00d`）：jsDelivr `29c6a3c` 的 `orb-frames.js`（SRI `sha384-EkKhdnS+tnF4yKgfQr458yjZc9s4/YwRqYfjZf9L+TlrXDrrjhAUWKL0zv9Rlm22`，與上一輪相同）與 `motion.js`（SRI `sha384-3nIk2xvdQOeCqR5Hsp6OG8ONA8Plch0bUDH2FXLaBJk6e+XFAT8BTK+1t2dJ3lHI`） | 2026-12-15 | `set_page_freeform_code` 回傳的內容與 `build.py --manifest webflow-assets.json --cdn 29c6a3c…` 輸出逐字相同（兩檔皆 identical） |
| Webflow Assets（第四輪） | 根目錄新增 3 個檔：`jubo-ai-light-comet.webp`（`6b217f6c006a046c7ed82db5`，57,354 bytes）、`jubo-ai-light-thread.webp`（`6b217f6ce3ae8620817c7d51`，35,842 bytes）、`jubo-ai-light-corona.webp`（`6b217f6ce3ae8620817c7d5f`，125,820 bytes）；第三輪的三個檔已不使用，沒有刪除任何檔 | 2026-12-15 | 上傳全部成功；從 `cdn.prod.website-files.com` 取回的 MD5 與本機檔相同 |
| Webflow 元素／樣式／CMS（第四輪） | **沒有修改** | — | 第四輪只改頁面程式碼與 Assets |
| 本機瀏覽器（第四輪） | 本機建置與代管建置（`--manifest webflow-assets.json --cdn 29c6a3c…`，即 Draft 上的版本）六個步驟都全部通過；本機循環接縫 0、每格中位數 16.7 毫秒、沒有超過 50 毫秒的格。代管建置裡 `webflow-files-prod.global.ssl.fastly.net`、`challenges.cloudflare.com`、`www.googletagmanager.com` 被本工作環境的網路代理擋下（頁面驗收用不到），影格跨網域所以循環接縫讀不到（與前幾輪相同） | 2026-12-15 | headless Chromium，不代表訪客裝置；另以暫停 CSS 動畫、固定時間點截圖檢查閃光與接觸點 |
| Webflow 首頁副本（第四輪） | **已建立 Draft 頁，未 Publish。** `home-orb-hero-draft`（「首頁（球形 hero 測試草稿）」，id `6b2178265aaa149127c2ac96`），以首頁複製元素（`duplicateOf`）；SEO 標題「首頁（球形 hero 測試草稿，請勿發布）」。複製不會帶 head 程式碼，首頁 head 的漸層 SVG 與 FAQ schema 還沒補；hero 還沒改 | 2026-12-15 | 建立回應 `draft: true`；正式首頁 `69ec2b03daa2e79f1da8772e` 與 `home-notes-draft` 沒有動 |
| staging／production（第四輪） | **未發布** | — | 未呼叫 Publish；CMS 項目未發布；正式 `/ai/jubo-ai` 與首頁未動 |
| Git（第三輪） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR。`bee7f6e`（`bee7f6ea2d69b84283c3ae514b1f068f320f8410`：光影腳本、head、motion.js、build.py、標題、Assets 清單；Webflow 頁尾固定在這裡）；之後的提交只有 `page.css`、驗收腳本、首頁模擬腳本與文件 | 2026-12-15 | `git log`；jsDelivr 該 commit 的 `orb-frames.js`、`motion.js` 回 200，SHA-384 與頁尾 SRI 一致 |
| Webflow Designer（第三輪，Draft `/ai/jubo-ai-v2`） | **已寫入，未 Publish。** 比較、運用、產出三幕標題與 Suite 小標改寫（`<br>` 與 `gradient-headline` 保留） | 2026-12-15 | 逐一讀回字串一致 |
| Webflow 頁面程式碼（第三輪） | head 27,328 字元（md5 `dbb3350401df0eaf454384edcf13e9a4`，含 Blender 光影與新 keyframes）；footer 665 字元：jsDelivr `bee7f6e` 的 `orb-frames.js`（SRI `sha384-EkKhdnS+tnF4yKgfQr458yjZc9s4/YwRqYfjZf9L+TlrXDrrjhAUWKL0zv9Rlm22`）與 `motion.js`（SRI `sha384-uRa92a+jQ8byi7BCqQY/sI0ZuUjAq2Bq6kx7AbI3RbDBKz34JuK7fcR9uasOxydG`） | 2026-12-15 | `set_page_freeform_code` 回傳的內容與 `build.py --manifest webflow-assets.json --cdn bee7f6e` 輸出逐字相同；`page.css` 之後的修改不影響 head（重建後 md5 相同），沒有重寫 |
| Webflow Assets（第三輪） | 根目錄新增 3 個檔：`jubo-ai-light-comet.webp`（`6b2172232dc53396aa0d8244`）、`jubo-ai-light-thread.webp`（`6b21722339cbebf44a129483`）、`jubo-ai-light-corona.webp`（`6b2172233dc1b71a3753b597`）；沒有刪除任何檔 | 2026-12-15 | 上傳回 201；從 `cdn.prod.website-files.com` 取回的位元組與本機檔相同（10,142／7,796／95,436 bytes） |
| Webflow 樣式（第三輪） | `jubo-ai-hub_versus-row` 加 `word-break:keep-all`、`overflow-wrap:anywhere`（只動這一頁自訂的 class） | 2026-12-15 | 讀回一致；與 `page.css` 第 63 行相同 |
| Webflow CMS（第三輪） | 「AI 功能」10 筆的 `qia-pian-biao-ti` 去掉全形逗號；另一筆原本就沒有 | 2026-12-15 | 回應顯示全部 `isDraft: true`；**沒有發布 CMS 項目** |
| 本機瀏覽器（第三輪） | 代管建置（`--manifest webflow-assets.json --cdn bee7f6e`，即 Draft 上的版本）六個步驟全部通過；比較列改 keep-all 之後以 `STEPS=4,6` 重跑兩步通過。本機建置步驟 1、2、3、5 通過，4、6 當時因驗收腳本還是舊標題而不過，改腳本後只在代管建置重跑 | 2026-12-15 | headless Chromium，不代表訪客裝置 |
| 首頁 hero 提案（第三輪） | **只有本機模擬**，沒有寫入 Webflow、首頁沒有動 | 2026-12-15 | `tools/mock-homepage-orb-hero.js`（Playwright 在瀏覽器裡改正式首頁的畫面） |
| staging／production（第三輪） | **未發布** | — | 未呼叫 Publish；CMS 項目未發布；正式 `/ai/jubo-ai` 與首頁未動 |
| Git（第二輪＋Codex 文案） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR。`177050d`（第二輪動態）、`92cefd5`（Codex 文案、窄桌機版面、手機觸發；Webflow 頁尾固定在這裡）；之後的提交只改文件 | 2026-12-15 | `python3 tools/check_docs.py` 通過 |
| Webflow Designer（第二輪＋Codex 文案，Draft `/ai/jubo-ai-v2`） | **已寫入，未 Publish。** statement `9417a983-7637-171f-9387-f35821d8b80d`、比較 `6334f774-f7a3-dbd6-7340-9f6fc91db751`（`#ai-why`）、資料 `f133646b-1169-e267-4a07-535ed026af40`、運用 `f6ef728c-a0cf-9cc8-e8ad-7cdcbcd65ed9`、產出 `47b2b8b7-f591-83ed-e589-e6038ce6723b`、人物 `0880c99b-25c6-cbfd-b14f-2cd2e7a90855` 六幕；前一輪的比較與產出兩幕（`5d6d306d-…`、`10d629fb-…`）移除（都是前一輪自己建的）；`#ai-copilot`（`654c4527-e4e2-ac82-174b-eafc099a4ce2`）移到 `#ai-suite`（`1340f01f-2127-cbd4-57c3-d21e79cc1c57`）之前；N.Copilot 段的 h2、兩段說明、五個功能標題與說明，Suite 段的 h3、說明、三個分頁說明，Section Tag instance（N.Copilot）與 CTA Section #1 instance 的 Title／Text／CTA Text 改寫；新樣式（beam、glow、hand*、person*、people、lede、versus-key、card-lead、chips／chip `is-large`、logo `is-card`、trace `is-center`）與 `.jubo-ai-hub_center` 的 `position:relative` | 2026-12-15 | 各元素的文字、圖片 Asset、樣式與 instance prop 讀回；頁面上搜尋舊文案「為簡單而生」0 筆，「通用型 AI」只剩隱藏的 legacy archive 裡的原頁比較段。**畫布未目視** |
| Webflow 頁面設定（同上） | SEO 標題「Jubo AI｜把時間花在真正重要的事情上｜智齡科技」與描述 | 2026-12-15 | `get_page_metadata` 讀回一致；Open Graph 未設定（沿用前一版） |
| Webflow 頁面程式碼（同上） | head 23,801 字元；footer 665 字元：jsDelivr `92cefd5`（`92cefd5ff9c3ef06e91d14448c1b08f4f763bd97`）的 `orb-frames.js`（SRI `sha384-EkKhdnS+tnF4yKgfQr458yjZc9s4/YwRqYfjZf9L+TlrXDrrjhAUWKL0zv9Rlm22`）與 `motion.js`（SRI `sha384-zKICUa6q6quk+glWI46fEs4ZMg16+Pm8EyfjhtEgyN1pHSKy9R5KYErMOX9cBCla`） | 2026-12-15 | 兩個檔從 jsDelivr 下載後重算 SRI 與頁尾相同；footer 的回傳內容與建置輸出逐字相同；head 由 Webflow 回傳，與建置輸出目視抽查一致（沒有以程式逐字比對） |
| Webflow CMS（同上） | 「AI 功能」新增 PlainText 欄位「卡片標題」（`b98c788e…`，slug `qia-pian-biao-ti`）；「一句話」欄位改名「介紹」並改說明；11 筆更新卡片標題、介紹與部分人員確認，全部 `isDraft: true` | 2026-12-15 | `list_collection_items` 讀回 11 筆內容一致、`lastPublished: null`；沒有呼叫發布 |
| 本機瀏覽器（第二輪＋Codex 文案） | `tools/verify-jubo-ai-hub.js` 六個步驟在代管建置（`build.py --manifest webflow-assets.json --cdn 92cefd5`）全部通過；本機建置在最後的 head 上重跑步驟 1、3、4 通過（步驟 5 在 360×640 的「運用」原本不會開始播放，修正觸發方式後通過；1024×768 的比較幕原本超出畫面，修正後通過）。播放節奏每格中位數 16.7 毫秒、沒有超過 50 毫秒的格；Lenis 在 `load` 後啟動 | 2026-12-15 | 無頭 Chromium、軟體繪製；IX3 仍是預覽內的模擬；真機、Safari 未測 |
| staging／production（第二輪＋Codex 文案） | **未發布** | — | 未呼叫 Publish；CMS 項目未發布；正式 `/ai/jubo-ai` 未動 |
| Git（沉浸式循環版） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR。程式與影格清單的最後一個提交是 `f50de48`（Webflow 頁尾固定在這裡）；之後的提交只改驗收腳本與文件 | 2026-12-15 | `7162d80`（循環版原始碼）、`9e5bf66`、`abfa291`、`812061a`（影格清單）、`f50de48`（頁面背景休息）；`python3 tools/check_docs.py` 通過 |
| Webflow Designer（沉浸式循環版，Draft `/ai/jubo-ai-v2`，Page `6a8e58aec01bc6cda7004324`） | **已寫入，未 Publish。** 新影片段 `4defb0be-…0741`（六幕）；前一版影片段 `a5835005-…ad5e` 移除；產品段 `c2cfd64a-…e034` 與最新進展 `723f0bd8-…d2e` 設為隱藏；原比較段 `4a3df20f-…23c5` 移進 legacy archive，錨點改 `ai-why-legacy`；15 個新樣式、`.jubo-ai-hub_statement` 更新；IX3 `i-aaaf8f07` 更新。影片段的標誌與五張靜態圖、產品段三張小圖指到新的 Asset | 2026-12-15 | 影片段 197 個元素讀回與原始碼一致；樣式與 IX3 讀回；九張圖的 Asset id 讀回。**畫布未目視** |
| Webflow 頁面程式碼（沉浸式循環版） | head 15,166 字元（含導覽列進場隱藏、舞台蓋滿畫面時讓站上頁面背景休息的規則）；footer 665 字元：jsDelivr `f50de48`（`f50de48aff5660bc2439afd663b996d28a05083f`）的 `orb-frames.js`（SRI `sha384-EkKhdnS+tnF4yKgfQr458yjZc9s4/YwRqYfjZf9L+TlrXDrrjhAUWKL0zv9Rlm22`）與 `motion.js`（SRI `sha384-O/6tpZeBLT3sqpwyE7xRS4F5pebFQLO8E2TyWkEqR9b0hxG7s1M4z0UZmPPL9amJ`）。上傳期間先後用過 `9e5bf66`、`abfa291`（部分段落的過渡清單）與 `812061a`（未寫入 Draft） | 2026-12-15 | 寫入的內容與 Webflow 回傳的儲存內容都和 `build.py --manifest webflow-assets.json --cdn f50de48` 的輸出逐字相同；jsDelivr 上兩個檔與 repo 逐位元組相同 |
| Webflow Assets（沉浸式循環版） | 新增 392 個檔到根目錄：`jubo-ai-mark.svg`、`jubo-ai-orb-loop-{idle,read,think,answer}-0000…0095.webp`、`jubo-ai-orb-loop-{idle,read,think,answer}.webp`、`jubo-ai-orb-loop-{read,think,answer}-s.webp`；光芒段 44 格因內容相同回到既有的 `jubo-ai-orb-teal-0172…0215`（面板顯示名稱被改為 `jubo-ai-orb-loop-burst-0000…0043`）。沒有建資料夾、沒有刪除或壓縮任何 Asset | 2026-12-15 | 436 個檔從 `cdn.prod.website-files.com` 抓回，MD5 全部與本機相同；用 `motion.js` 的方式組出的每一格網址都和實際網址相同；id 記在 `custom-code/jubo-ai-hub/webflow-assets.json` |
| 本機瀏覽器（沉浸式循環版） | `tools/verify-jubo-ai-hub.js`：本機建置六個步驟全過；代管建置（影格來自 Webflow CDN、程式來自 jsDelivr `f50de48`）步驟 1、3、4、5、6 通過，步驟 2 的播放節奏通過、循環接縫因影格跨來源讀不到 | 2026-12-15 | 播放節奏：每格中位數 16.7 毫秒、沒有超過 50 毫秒的格（1440×900，無頭 Chromium，軟體繪製）。IX3 仍是預覽內的模擬；真機未測 |
| staging／production（沉浸式循環版） | **未發布** | — | 未呼叫 Publish；CMS 未變更；正式 `/ai/jubo-ai` 未動 |
| Git（影片敘事版：文字 eyebrow、Jubo 青、Webflow Assets 清單） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR。`motion.js` 固定於 `947a260`（`947a260b5822fcc530f1518a54657dc4db5fa272`）；之後的提交只改 `build.py`、README 與文件 | 2026-12-15 | jsDelivr 上 `947a260` 的 `motion.js` 與 repo 逐位元組相同；SRI `sha384-i5M5QliR4DDen+/cVzBcgTykWzHz9ZW9K94hCPfsd7btV4UZGytTVFErpFlvNkN2` |
| 本機瀏覽器（同上，影格來自 Webflow CDN） | `tools/verify-jubo-ai-hub.js` 十項全過（1440×900、1920×1080、1366×680、1024×768、1280×720 釘選；820×1180、390×844、360×640 一般捲動；減少動態；無 JavaScript） | 2026-12-15 | 建置參數 `--manifest webflow-assets.json --cdn 947a260`。第一次執行有一項因第三方腳本的 console 錯誤（本機檔案來源的 CORS）失敗，重跑兩次全過。IX3 與 Collection List 仍是預覽內的模擬 |
| Webflow Assets | 上傳 234 個檔案到根目錄：`jubo-ai-orb-teal-0000…0226.webp`（影格）與 `jubo-ai-orb-teal-orb-{idle,read,think,answer,read-s,think-s,answer-s}.webp`（靜態圖）。沒有建資料夾、沒有刪除或壓縮任何既有 Asset | 2026-12-15 | 234 個檔案從 `cdn.prod.website-files.com` 抓回，MD5 全部與本機相同；id 與網址記在 `custom-code/jubo-ai-hub/webflow-assets.json` |
| Webflow Designer（Draft `/ai/jubo-ai-v2`，Page `6a8e58aec01bc6cda7004324`） | **已改為影片敘事版，未 Publish。** 移除 Hub 根元素 `edb290b3-…3b9ae7` 與同名的 15 個舊樣式；`all-sections-wrapper`（`654c4527-…4cc9`）內依序：影片段 `a5835005-…ad5e`、產品段 `c2cfd64a-…e034`、`section_tab`（`#ai-suite`）、`section_product-features`×2（`#ai-copilot`、`#ai-why`）、最新進展 `723f0bd8-…d2e`、CTA Section、Footer。原首屏、原卡片段、Draft 專有的 trust 段、外層 Footer 在隱藏的 legacy archive `b81c4db8-…c0122` | 2026-12-15 | 段落順序、三個錨點 id、十個圖示的位置、圖的 Asset 讀回確認。**畫布未目視** |
| Webflow 樣式（同上） | 82 個 `jubo-ai-hub_*`／`section_ai-hub-*` class 與 13 個 combo | 2026-12-15 | 讀回 95 個選擇器、730 條宣告（含 991／767／479 與 hover）與 `page.css` 比對：差異只有 `overflow:clip`、`flex:none` 的等義長寫法、`-webkit-backdrop-filter` 未存（Webflow 發布時自動補），以及 7 處漸層的 `var()` 被換成色碼（已由 head 程式碼以變數覆寫） |
| Webflow Collection List 與綁定（同上） | 產品清單 `10e1b127-…e661`（排序 `order` 遞增）、最新進展 `e63a951b-…45a4`（`launch-date` 遞減），來源「AI 功能」，各 100 筆，沒有篩選；14 個文字／連結綁定、4 個產品線標籤的顯示條件 | 2026-12-15 | 每次寫入都回報成功；綁定沒有另外讀回。CMS 項目是 Draft，清單在發布前是空的（空清單文字已改中文） |
| Webflow 頁面程式碼（同上） | head 12,996 字元、footer 6,284 字元（影格清單＋jsDelivr `947a260`＋SRI） | 2026-12-15 | 寫入的內容與 Webflow 回傳的儲存內容，都和 `build.py` 輸出逐字相同 |
| Webflow IX3（同上） | `i-aaaf8f07` 首屏進場（第一步改對準 `[data-ix-intro="tag"]`、按鈕加上錯開）、`i-36b86400` 標題逐行、`i-266dec8e` 柔和浮現 | 2026-12-15 | 三個都讀回，與 `ix3.json` 相同。**在 Webflow 的實際播放未驗證** |
| Webflow CMS（同上） | 未變更：「AI 功能」11 筆皆 Draft | 2026-12-15 | 沒有呼叫任何 CMS 寫入或發布 |
| staging／production（同上） | **未發布** | — | 未呼叫 Publish；正式 `/ai/jubo-ai` 未動 |
| Git（Jubo AI 頁影片敘事版） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR。影格與靜態圖是建置產物，不在 repo | 2026-12-15 | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（Jubo AI 頁影片敘事版） | `tools/verify-jubo-ai-hub.js` 十項全過：1440×900（釘選、227 格全部載入、段落順序、原頁內容、五個場景一次只顯示一個且球落在位置上、開場白逐字亮起、計數 00→30、卡片與步驟列、11 項產品與篩選、思考過程、能力標籤連到目錄、原頁四段、無錯誤）；1920×1080、1366×680、1024×768、1280×720（釘選、五個場景都放得下）；820×1180、390×844、360×640（由上到下排開、無水平溢出、十張卡與完整開場白可見、每個場景的球各自播放、篩選與手風琴）；減少動態（不釘選、不載入影格、四張靜態圖、計數顯示 30、沒有動畫在跑）；沒有 JavaScript（內容都在標記裡）。 | 2026-12-15 | 本機預覽：站上外殼與原頁四段為已發布頁面的原始碼；IX3 為模擬器、Collection List 為種子資料；影格從磁碟讀取；無頭 Chromium 軟體繪製，未做真機、Safari 與 Lighthouse |
| Webflow（Jubo AI 頁影片敘事版） | **未操作**。Draft `/ai/jubo-ai-v2` 仍是 2026-12-14 的 Hub（頁尾 `motion.js@9593db8`）；CMS 未變更 | 2026-12-15 | 等 Terris 確認方向後才寫入；未 Publish |
| Git（Jubo AI 頁重做） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR | 2026-12-15 | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（Jubo AI 頁重做） | `tools/verify-jubo-ai-hub.js` 全部通過：1440×900、1920×1080、1366×657、1024×768（釘選）；820×1180、390×844、360×640（一般捲動）；減少動態；無 JavaScript | 2026-12-15 | 本機預覽：站上外殼與原頁四段為已發布頁面的原始碼；IX3 為模擬器、Collection List 為種子資料模擬、canvas 為軟體繪製。未做真機與 Lighthouse |
| Webflow（Jubo AI 頁重做） | **未操作**。Draft `/ai/jubo-ai-v2` 仍是 2026-12-14 的 Hub（頁尾 `motion.js@9593db8`）；CMS 未變更 | 2026-12-15 | 等 Terris 確認 Section Flow 與元件對照表後才寫入；未 Publish |
| Git（Jubo AI Hub） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR | 2026-12-14；`motion.js` 固定於 `9593db8` | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（Jubo AI Hub） | `tools/verify-jubo-ai-hub.js` 八種情境全部通過：1440×900（釘選、WebGL、敘事、示意操作、篩選）、1366×657、820×1180、390×844、360×640、減少動態、無 WebGL、無 JavaScript | 2026-12-14 | 本機預覽：站上外殼為已發布頁面的原始碼；IX3 為模擬器、Collection List 為種子資料模擬、WebGL 為軟體繪製。未做真機與 Lighthouse |
| Webflow CMS（Jubo AI Hub） | 新 Collection「AI 功能」`6b1fa17798f199ab3627c5b7`（slug `ai-features`）；11 筆皆 Draft，未發布。範本頁「AI 功能 Template」空白（不能設成 Draft） | 2026-12-14 | 欄位與項目讀回；未呼叫發布項目 |
| Webflow 頁面資料（Jubo AI Hub） | **Draft `/ai/jubo-ai-v2` 已覆蓋為 Hub**：8 個 section 的元素與 class 讀回和原始碼一致；兩個 Collection List（來源、排序、筆數 100、綁定）讀回；head、footer（jsDelivr `9593db8`＋SRI，CDN 逐位元組一致）讀回；IX3 `i-aaaf8f07`／`i-36b86400`／`i-266dec8e` 改寫並讀回；舊版 film 根元素已移除 | 2026-12-14；`6a8e58aec01bc6cda7004324`；頁面 `draft: true` | [Designer](https://jubo-health.design.webflow.com/?pageId=6a8e58aec01bc6cda7004324)；**畫布未目視** |
| staging／production（Jubo AI Hub） | **未發布** | — | 未呼叫 Publish；正式 `/ai/jubo-ai` 未動 |
| Git（Hub 架構提案與原型 v12） | 提交並推送至 `claude/inspiring-cori-j63698`；未開 PR | 2026-12-14 | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（原型 v12） | `tools/verify-jubo-ai-hub-v12.js`：1440×900、991×800、375×812、減少動態全部通過 | 2026-12-14 | [提案 §9](reference/架構改版提案_AI功能目錄與統一標誌_2026-12-14.md#9-原型說明與驗收)；未做真機與 Lighthouse |
| Webflow（Hub 架構提案） | **未操作**。只讀取：Draft `/ai/jubo-ai-v2` 頁面設定與 footer、CMS Collection 清單與欄位 | 2026-12-14 | Draft 最後更新仍為 2026-10-31；未 Publish |
| Git（產品畫面卡片） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-31；`motion.js` 固定於 `db02b60` | 遠端 head 以 push 後讀回為準 |
| Webflow 頁面資料（產品畫面卡片） | Draft `/ai/jubo-ai-v2`：data、caps、suite、amy、ibee 五個 section 替換並讀回；81 個新 class；`sync`／`sync-fin` tiny 斷點；head、footer（jsDelivr `db02b60`＋SRI，CDN 逐位元組一致） | 2026-10-31 | 畫布未目視；未 Publish |
| Git（產品影片情境） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-31；`motion.js` 固定於 `10cf693` | 遠端 head 以 push 後讀回為準 |
| Webflow 頁面資料（產品影片情境） | Draft `/ai/jubo-ai-v2`：head、footer（jsDelivr `10cf693`＋SRI，CDN 逐位元組一致）皆讀回確認；元素、class 樣式、IX3 未變 | 2026-10-31 | 畫布未目視；未 Publish |
| Git（S 形光帶） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-28；`motion.js` 固定於 `07e85d8` | 遠端 head 以 push 後讀回為準 |
| Webflow 頁面資料（S 形光帶） | Draft `/ai/jubo-ai-v2`：head、footer（jsDelivr `07e85d8`＋SRI，CDN 逐位元組一致）、`hero-fin-a`～`e` 的 main 樣式、提示文字皆讀回確認 | 2026-10-28 | 畫布未目視；未 Publish |
| Git（光之花瓣，已取代） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-28；`motion.js` 固定於 `c9d9086` | 遠端 head 以 push 後讀回為準 |
| Webflow 頁面資料（光之花瓣） | Draft `/ai/jubo-ai-v2`：head、footer（jsDelivr `c9d9086`＋SRI，CDN 逐位元組一致）、class 樣式（hero-fin a–e、think、hint、shield、record、chat、prompt）、提示文字皆讀回確認 | 2026-10-28 | 畫布未目視；未 Publish |
| Git（原生動態頁） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-19；`motion.js` 固定於 `4831e19` | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（原生動態頁） | `tools/verify-jubo-ai-film.js`：桌機 scrub 10 pin、1280×600／375 flow、減少動態、無 WebGL 全部通過 | 2026-10-19 | [紀錄](reference/原生動態頁_IX3與GSAP_2026-10-19.md)；IX3 為本機模擬器、WebGL 為軟體繪製 |
| Webflow 頁面資料（原生動態頁） | **Draft `/ai/jubo-ai-v2` 已覆蓋**：元素結構、head／footer code、3 個 IX3、頁面設定皆讀回確認；footer 指向 jsDelivr `4831e19`＋SRI，CDN 內容逐位元組一致 | 2026-10-19；`6a8e58aec01bc6cda7004324` | [Designer](https://jubo-health.design.webflow.com/?pageId=6a8e58aec01bc6cda7004324)；畫布未目視 |
| staging／production（原生動態頁） | **未發布** | — | 未呼叫 Publish |
| Git（v11） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-19 | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（v11） | `tools/verify-jubo-ai-v11.js`（v10 全部檢查＋無邊框媒體、圖示、曲線、技術圖畫線） | 2026-10-19 | [v11 紀錄](reference/原型v11長虹玻璃思考光與技術圖_2026-10-19.md) |
| Webflow 頁面資料（v11） | **未更新**；Draft 仍為 v6 | 2026-10-19 | 待 Terris 確認 |
| Git（v10） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-19 | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（v10） | `tools/verify-jubo-ai-v10.js`（v9 全部檢查＋配色與媒體面板檢查） | 2026-10-19 | [v10 紀錄](reference/原型v10暖白底與Mobbin參考_2026-10-19.md) |
| Webflow 頁面資料（v10） | **未更新**；Draft 仍為 v6 | 2026-10-19 | 待 Terris 確認 |
| Git（v9） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-19 | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（v9） | `tools/verify-jubo-ai-v9.js`：四寬度、8 個 pin 場景、遮蔽鏡、N.Copilot、對話、彈窗、暫停、reduced-motion、DPR、矮視窗、fallback、sandbox fixture | 2026-10-19 | [v9 紀錄](reference/原型v9沉浸式中文敘事與驗收_2026-10-19.md) |
| Webflow 頁面資料（v9） | **未更新**；Draft 仍為 v6 | 2026-10-19 | 待 Terris 確認後替換同一 iframe |
| Git（v8） | 提交並推送至 `claude/confident-ramanujan-fivatw`；未開 PR | 2026-10-19 | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（v8） | `tools/verify-jubo-ai-v8.js`：四寬度、4 個 pin 場景、循環、互動、對話、彈窗、暫停、reduced-motion、DPR、矮視窗、fallback、sandbox fixture | 2026-10-19 | [v8 紀錄](reference/原型v8捲動體驗與驗收_2026-10-19.md) |
| Webflow 頁面資料（v8） | **未更新**；Draft 仍為 v6 | 2026-10-19 | 待 Terris 確認後替換同一 iframe |
| Git（v7） | 已提交並推送至 `claude/confident-ramanujan-fivatw`（基底 PR #24 head `e6a6c0e`）；未開 PR | 2026-10-19 | 遠端 head 以 push 後讀回為準 |
| 本機瀏覽器（v7） | `tools/verify-jubo-ai-v7.js` 全部通過：四寬度、13 幕逐幕、對話、鍵盤、reduced-motion、DPR、fallback、sandbox fixture | 2026-10-19；來源 SHA-256 9a1d5665…e8eb | [v7 驗收與限制](reference/原型v7依原規劃精修與驗收_2026-10-19.md) |
| Webflow 頁面資料（v7） | **未更新**；Draft 仍為 v6 | 2026-10-19 | 待 Terris 確認 v7 後替換同一 iframe |
| Git／PR（v6） | v6 更新同一指定分支與 Draft PR | 2026-10-15 | [Draft PR #24](https://github.com/TerrisLiao/jubo-webflow/pull/24)；先前原型保留 |
| 本機瀏覽器（v6） | 四寬度逐幕、互動球體、對話、鍵盤、reduced-motion、sandbox 通過 | 2026-10-15；v6 | [驗收與限制](reference/原型v6極簡質感與驗收_2026-10-15.md) |
| Webflow 頁面資料（v6） | 同一隔離 Draft 更新 v6 來源與 title，完整讀回一致 | 2026-10-15；6acf60696126abae97656a6b | [Designer](https://jubo-health.design.webflow.com/?pageId=6acf60696126abae97656a6b)；draft:true／archived:false、唯一 iframe、原六個元素結構一致 |
| Designer 畫布 | MCP session 仍斷線，無法自動切頁或目視 v6 | 2026-10-15 | 來源讀回不等於畫布目視；Terris 過往只確認 v3 |
| staging | **未發布** | — | 未呼叫 Publish |
| production | **未發布本輪變更** | — | 正式 /ai/jubo-ai 不動；未呼叫 Publish |

頁面 title：Jubo AI — Quiet Intelligence Preview v6 (Draft)。沿用 /jubo-ai-v3-preview；沒有建立第二頁。

Site／兩 production domains 的 lastPublished 前後均為 **2026-10-14T06:47:55.998Z**。shouldPublish:true 是待發布狀態，不是已發布。

v6 canonical SHA-256：cc3e832dea9cc442753c016568a82e7a40dbb31b677abdde6bc23750f207d6e1；匯出 src **45,066** 字元與所有 iframe 屬性完整一致。可重跑 `python tools/pack-jubo-ai-preview.py --version 6`；v4 預設及 v5 匯出保持相容。

本機 sandbox fixture 已在 1440／375 實際點擊對話與 review；工具端無法證明 Designer data URL 的畫面。v6 待 Terris 目視與真機驗證。

未修改共用 Component／utility／Variables／Slater／站台腳本。系統字體僅在隔離原型研究。Webflow 原生整合待 v6 審閱；未取得明確授權不 Publish（含 staging）。

歷史：[v5 Draft 狀態與驗收](reference/原型v5置中捲動與互動驗收_2026-10-15.md)、[最初 v3 Draft 承載紀錄](reference/Webflow原型預覽草稿_2026-10-14.md)。
