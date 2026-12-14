# 部署紀錄

| 層次 | 狀態 | 日期／版本 | 證據 |
|---|---|---|---|
| Git commit／PR | 文件已提交到 `claude/upbeat-goodall-cy54e4`，無 PR | 2026-12-14 | 本目錄 |
| Webflow Designer | 草稿頁 `/ai/amy-icare-draft` 已改文案 | 2026-12-14 | `get_all_elements` 讀回 |
| staging | 未發布 | — | 需授權 |
| production | 未發布；`/ai/amy` 未改 | — | 需 Terris 授權 |

- 修改範圍：只動草稿頁元素與 component instance 的 prop 值（CTA Button `94d201a5-…5ffd41`、CTA Section #1 `51a86b9e-…482b`、Section Tag `d0142806-…0a93`）。
- 隱藏元素：HtmlEmbed `36e9cac2-efb6-1262-2770-09b38703f385`、`cd50f668-e399-4d8b-ff3a-88ba3ee0a6c1`，visibility=false，可直接改回。
- 回退：草稿頁未發布，正式頁不受影響；如需回復 OpenBot 版，可用 Webflow 頁面版本紀錄。
