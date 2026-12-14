# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | 文件已提交到 `claude/upbeat-goodall-cy54e4`，無 PR | 2026-12-14 | 本目錄 |
| Webflow Designer | 正式頁 `/ai/amy` 已改文案、SEO、4 張圖、新額度卡 | 2026-12-14 | `get_all_elements`、`get_page_metadata` 讀回 |
| staging | 未發布 | — | 需授權 |
| production | 未發布 | — | 需 Terris 授權；下一次整站 Publish 會一併帶上 |

- 修改範圍：`/ai/amy` 頁面元素文字與連結、component instance 的 prop 值（CTA Button、CTA Section、Section Tag）、圖片 alt、頁面 SEO／OG。
- 新增 class：`amy-quota_card`、`amy-quota_col`（combo `is-right`）、`amy-quota_head`、`amy-quota_label`、`amy-quota_index`、`amy-quota_systems`、`amy-quota_system`、`amy-quota_note`、`amy-quota_figure`（combo `is-last`）、`amy-quota_numeral`、`amy-quota_unit`；含 medium、tiny 斷點。
- 新增元素：額度卡 `404277d2-9c2d-5850-d82c-5239d74ea86b`（在 `amy-lens_price-grid` 前），內含 `home-security_glass*` 玻璃層。
- 新增圖片資產：`6b1f813ddf49cf8a6e39c61f`（Hero）、`6b1f813e4fb71ea89489d7a6`（步驟一）、`6b1f813e33dbfd0d3a12c87e`（步驟二）、`6b1f813ed9bcd84dc68a98f5`（步驟三）。舊圖資產仍在資產庫，可換回。
- 刪除元素：S6 卡片一原本的「／20 次」String（`79ec4dc3-0acb-39e0-ff93-27f1b52c6465`）。
- 隱藏元素：HtmlEmbed `36e9cac2-efb6-1262-2770-09b38703f385`、`cd50f668-e399-4d8b-ff3a-88ba3ee0a6c1`、舊額度三張卡 `amy-lens_price-grid` `1296b076-3111-fea5-737f-7bbcd0ab0ae3`，visibility=false，可直接改回。
- 回退：發布前可用 Webflow 頁面版本紀錄回到改版前；production 目前仍是舊版。
- 待人工：在 Designer 刪除 `/ai/amy-icare-draft`（Pages 面板 → 頁面設定 → Delete）。
