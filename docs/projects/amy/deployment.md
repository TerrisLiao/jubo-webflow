# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | 文件已提交到 `claude/upbeat-goodall-cy54e4`；第二輪（額度卡、FAQ 置中、Hero 捲動移出）與第三輪（官網規範、S4 步驟動畫原始碼 `custom-code/amy-mg/`）在 `claude/festive-brown-gzyo14`，無 PR | 2026-12-14 | 本目錄 |
| Webflow Designer | 正式頁 `/ai/amy` 已改文案、SEO、圖片、淺色額度流程、恢復報告動畫；A＋B 版面調整（爆炸圖內容、S5 截圖卡、手機比較表、Hero 圖、新段落、間距）；額度卡縮小＋平面流動刻度條＋膠囊改 section_tag 規格、移除「已內建」；FAQ 改回置中；Hero 浮動圖改跟著捲動、往中間靠、IX3 捲動移出；第三輪：六個 Section Tag、顏色改綁 Variables、膠囊改 section_tag 規格、刻度條改原生流動層＋IX3（刪除 CSS embed）；S4 爆炸圖改成 Jubo／i照護 兩張步驟動畫卡＋兩個 IX3，刪除爆炸圖兩個 embed；staging 發布後：i照護 卡片背景改綠（`is-amy-icare`），兩張卡 tag 的「01」「02」已在 Designer 拿掉（讀回為「Jubo 居服系統」「i照護 居服系統」） | 2026-12-14 | `get_all_elements`、`get_page_metadata` 讀回 |
| staging | 已發布（使用者授權「上到 staging」）。整站發到 `jubo-health.webflow.io`，沒有發正式網域；Designer 裡其他頁面尚未發布的修改也一起上了 staging（例如首頁夥伴回饋區）。`/weconnectcare` 是草稿頁，staging 上為 404。**之後 Designer 又有修改（i照護 卡片綠色背景、tag 拿掉編號），staging 尚未更新** | 2026-12-14 08:19:20 UTC（台灣 16:19） | 頁面 HTML 的 Last Published；`get_site` 正式網域仍是 2026-12-10；Playwright 開 staging `/ai/amy` 1440／390：S4 兩張步驟卡動畫會播放、h3 為 balance、S4 無 embed、無頁面錯誤 |
| production | 未發布 | — | 需 Terris 授權；下一次整站 Publish 會一併帶上 |

- 修改範圍：`/ai/amy` 頁面元素文字與連結、component instance 的 prop 值（CTA Button、CTA Section、Section Tag）、圖片 alt、頁面 SEO／OG、頁面 JSON-LD schema markup（BreadcrumbList 不變；SoftwareApplication 移除 offers；FAQPage 與頁面 FAQ 一致）。
- 新增 class：`amy-usage_*`（flow、systems、card＋combo `is-system`／`is-quota`、shot、head、chip、text、link、bracket、stem、dot＋combo `is-top`／`is-bottom`／`is-end`、figure、number、unit、unit-sub、gauge、scale、note、pill）；含 medium、small、tiny 斷點。
- 新增 class（A＋B）：`amy-review_*`（grid、card、label、title、list、item，card／label／item 各有 combo `is-human`）、`amy-lens_faq-link`；combo：`amy-lens_compare-cell.is-label`／`.is-corner`、`product-features_component.is-amy-ui`、`amy-lens_supervisor-icon-wrapper.is-ui`、`amy-lens_supervisor-icon-img.is-ui`、`jubo-ai_info.is-amy-pad`、`product-features-cards_component.is-amy-faq`、`section-header_wrapper.is-amy-left`、`padding-global.padding-section-large.is-amy-tight`。`amy-lens_compare-*`、`amy-lens_section-hero-visual` 另加了 small／medium 斷點值。
- 新增（Hero／額度卡第二輪）：combo `header#1_images-wrapper-left.is-amy-hero`、`header#1_images-wrapper-right.is-amy-hero`（absolute、overflow visible、左右內縮 main 2%／large 5%／xl 7%，medium 0% 並保留 overflow hidden）；IX3 `i-7feac3b9`「Amy Hero · 側圖捲動移出」（只套本頁；觸發 `header#1_component` `6d9320ab-b11f-4995-2e5b-86c75482b3f8`，top top → 65% top，scrub 0.6；左右 wrapper xPercent ∓45、opacity 100%→0%；減少動態 dont-animate、small／tiny skip-to-end）；額度卡 HtmlEmbed `e093a663-6e02-d13b-1ced-12f1b350690e`（刻度條漸層流動 CSS；取代先前有波紋與立體高光的 `e3ccf1a9-…`，已刪除）。
- 移除（第二輪）：兩個「已內建」標籤 `805c69ca-7efc-57ec-e593-e0043af097f8`、`6e7215e9-7e72-c7a6-30e1-3c88622e2c54`；FAQ 元素拿掉 combo `product-features-cards_component.is-amy-faq`、`section-header_wrapper.is-amy-left`（combo 樣式本身還在，之後可在 Style Manager 清掉）。
- 新增元素：額度流程 `2c075fae-b5d6-8af7-7410-fdb267772acd`；「AI 整理，督導判斷」段落 `002c0e04-e2f5-16f3-c11c-3fa2d4a75c10`（在 S5 之後、額度區之前）；FAQ Q5 內的連結 `0263d920-8bb7-5ca8-ce49-41692579aeb3` → 資安與隱私頁 `6aaa6709b9f4c19aae5a5d4f`。
- 已移除：深色額度卡 `404277d2-…` 與全部 `amy-quota_*` class（含 combo）。
- 目前使用的圖片資產：Hero `6b1f813ddf49cf8a6e39c61f`；步驟一 `6b1f87dd7cd15da2c57c0485`（v3）、步驟二 `6b1f87dd34c10b011291e478`（v3）、步驟三 `6b1f87dd34c10b011291e4a0`（v3）；額度卡縮圖 `6b1f85db4426a625dec45d9b`（Jubo）、`6b1f85dbd4fbd4e1c271f3ed`（i照護）。文章用：`6b1f85dab7b3f33f61e30c38`（總覽）、`6b1f85db4426a625dec45d8d`（歷史＋回饋）。A＋B 新增：Hero 浮動圖 `6b1f8cb51c7300a1b36d0816`（i照護 三分頁面板）；S5 卡片 `6b1f8cb5cfffd7bbf186947f`、`6b1f8cb58e043c012e2eb5ac`、`6b1f8cb5b419dbc6686901bc`。v1／v2 與舊圖資產仍在資產庫，可換回。
- 第三輪新增（官網規範）：
  - Section Tag instance（component `d7f8ec62-5aab-2d51-89d6-cbdddcf80ff7`，只改 Text prop）：S2「訪前準備」`4e3a55ac-1739-85ad-b3ed-b59b766c689f`、S3「主要特色」`b67e5d62-3045-9d7d-92d3-6b3484ede7e5`、S4「使用方式」`358e1a15-7186-3681-2fbf-b7de975a38c4`、S5「導入效益」`08035c3e-a804-1405-4567-e1c8c215bf40`、S5b「分工方式」`d13a77d3-48ca-8de3-a61f-6563055c3aae`、FAQ「FAQ」`58247310-a27f-e2bf-26b4-79083528729d`，各自放在該段 `section-header_wrapper` 第一個。
  - 樣式改綁 Variables（只改本頁 class）：`amy-usage_*`（title、unit、number、scale、text、unit-sub、chip、pill、shot、card、dot、bracket、stem、gauge）、`amy-review_*`（item、card、label 與 `.is-human` combo）、`amy-lens_*`（faq-link、hero-eyebrow、compare-cell、compare-table、point-item、compare-muted-light、compare-highlight、step-media-wrapper、supervisor-icon-wrapper 與 `.is-ui`）。
  - 新 class `amy-usage_gauge-flow`；新元素 `2030cc00-c5e1-d730-67c1-71ef6be79b3a`（刻度條 `698c8e9a-857a-6954-c34a-93aea2435a7d` 內）；IX3 `i-4b398af4`「Amy Usage · 刻度條漸層流動 (IX3)」（scroll 進入播放、離開暫停；xPercent 0→−50、6 秒、linear、repeat −1；減少動態 dont-animate）。
  - 刪除：HtmlEmbed `e093a663-6e02-d13b-1ced-12f1b350690e`（刻度條 CSS keyframes）。
  - 頁面上沒有元素使用、先不動的 class：`amy-lens_meta-tag`、`price-badge`、`compare-amy-bg`、`hero-content`、`hero-image`。
- S4 步驟動畫（使用者 2026-12-14 確認 GIF 後寫入）：
  - 新元素：`product-scroll-card_list` `5d314996-231b-dcd2-7dde-0c0d018c8c55`（S4 `product-features-cards_component` `f000ca8a-cf79-85ef-5795-db2f5fc035eb` 內，`stats_grid` 之後），內含兩張 `product-scroll-card_item`（卡片一 combo `is-fl-2` `…8b7e`，重用安心寶頁漸層；卡片二 `…8c54` 原本用 `is-fl-3`，2026-12-14 staging 發布後改成本頁 combo `is-amy-icare`），舞台外框 `image-wrapper.is-layered` `…8b7d`／`…8c53`。64 個動畫目標的 id 在 `custom-code/amy-mg/ids.txt`。
  - 新 class：`amy-mg*` 130 個（舞台內元素）、`amy-mg_title`（兩個 h3 `…8a72`／`…8b83`，`text-wrap: balance`，避免標題最後一字單獨一行）、`product-scroll-card_item.is-amy-icare`（id `b3fd52ba-ab6b-7bda-02df-33e6727d721f`，i照護 卡片綠色背景，`radial-gradient` 三層結構照抄 `is-fl-3`，色票 `#a9e5c0`／`#b8efd8`／`#b3dec5`，small 斷點同樣照抄直向版；站上沒有綠色 Variable，比照 `is-fl-*` 直接寫色碼）。共用 combo `is-fl-3` 未修改。
  - IX3 `i-899adc6c`「Amy S4 · 01 Jubo 居服系統 步驟 (IX3)」（77 個 action）、`i-e033bed4`「Amy S4 · 02 i照護 居服系統 步驟 (IX3)」（58 個 action）：只套本頁，scroll 進入播放、離開暫停，12 秒一輪 repeat −1，減少動態 dont-animate。
  - 刪除：HtmlEmbed `36e9cac2-efb6-1262-2770-09b38703f385`、`cd50f668-e399-4d8b-ff3a-88ba3ee0a6c1`（報告爆炸圖）。讀回：S4 只剩 section header、`stats_grid`、步驟卡；全頁已沒有 HtmlEmbed。
- 刪除元素：S6 卡片一原本的「／20 次」String（`79ec4dc3-0acb-39e0-ff93-27f1b52c6465`）。
- HtmlEmbed `36e9cac2-…`、`cd50f668-…`（報告爆炸圖）：曾恢復顯示並補內容，2026-12-14 已由步驟動畫取代並刪除；要找回只能用頁面版本紀錄。
- 已刪除：舊額度三張卡 `amy-lens_price-grid` `1296b076-3111-fea5-737f-7bbcd0ab0ae3`（原本已隱藏；`amy-lens_price-grid` class 本身保留）。
- 回退：發布前可用 Webflow 頁面版本紀錄回到改版前；production 目前仍是舊版。
- 待人工：在 Designer 刪除 `/ai/amy-icare-draft`（Pages 面板 → 頁面設定 → Delete）。
