# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | 文件已提交到 `claude/upbeat-goodall-cy54e4`，無 PR | 2026-12-14 | 本目錄 |
| Webflow Designer | 正式頁 `/ai/amy` 已改文案、SEO、圖片、淺色額度流程、恢復報告動畫 | 2026-12-14 | `get_all_elements`、`get_page_metadata` 讀回 |
| staging | 未發布 | — | 需授權 |
| production | 未發布 | — | 需 Terris 授權；下一次整站 Publish 會一併帶上 |

- 修改範圍：`/ai/amy` 頁面元素文字與連結、component instance 的 prop 值（CTA Button、CTA Section、Section Tag）、圖片 alt、頁面 SEO／OG、頁面 JSON-LD schema markup（BreadcrumbList 不變；SoftwareApplication 移除 offers；FAQPage 與頁面 FAQ 一致）。
- 新增 class：`amy-usage_*`（flow、systems、card＋combo `is-system`／`is-quota`、shot、head、chip、text、link、bracket、stem、dot＋combo `is-top`／`is-bottom`／`is-end`、figure、number、unit、unit-sub、gauge、scale、note、pill）；含 medium、small、tiny 斷點。
- 新增元素：額度流程 `2c075fae-b5d6-8af7-7410-fdb267772acd`（在 `amy-lens_price-grid` 前）。
- 已移除：深色額度卡 `404277d2-…` 與全部 `amy-quota_*` class（含 combo）。
- 目前使用的圖片資產：Hero `6b1f813ddf49cf8a6e39c61f`；步驟一 `6b1f87dd7cd15da2c57c0485`（v3）、步驟二 `6b1f87dd34c10b011291e478`（v3）、步驟三 `6b1f87dd34c10b011291e4a0`（v3）；額度卡縮圖 `6b1f85db4426a625dec45d9b`（Jubo）、`6b1f85dbd4fbd4e1c271f3ed`（i照護）。文章用：`6b1f85dab7b3f33f61e30c38`（總覽）、`6b1f85db4426a625dec45d8d`（歷史＋回饋）。v1／v2 與舊圖資產仍在資產庫，可換回。
- 刪除元素：S6 卡片一原本的「／20 次」String（`79ec4dc3-0acb-39e0-ff93-27f1b52c6465`）。
- HtmlEmbed `36e9cac2-efb6-1262-2770-09b38703f385`、`cd50f668-e399-4d8b-ff3a-88ba3ee0a6c1`（報告爆炸圖）：已恢復顯示，第二個 embed 只改註腳一行。
- 隱藏元素：舊額度三張卡 `amy-lens_price-grid` `1296b076-3111-fea5-737f-7bbcd0ab0ae3`，visibility=false，可直接改回。
- 回退：發布前可用 Webflow 頁面版本紀錄回到改版前；production 目前仍是舊版。
- 待人工：在 Designer 刪除 `/ai/amy-icare-draft`（Pages 面板 → 頁面設定 → Delete）。
