# 現況

- 文件更新日期：2026-12-09
- Webflow 驗證日期與方式：2026-12-09，`data_element_settings_tool > get_settings` 讀回 Designer；production 以 Playwright 讀 `https://www.jubo.health/`（實際導向 `www.jubo-health.com`）
- 頁面：首頁 `/`，Page ID `69ec2b03daa2e79f1da8772e`

## 解決方案輪播（`滿足不同組織需求`）右下箭頭

四張卡（住宿型機構／日照中心／居服單位／大型整合）展開時，右下 `.home-solutions_icon-link` 玻璃圓鈕內有兩支 HTML Embed 漸層箭頭（`.gradient-icon.is-1`／`.is-2`，hover 交棒）。

**問題（production 現況，2026-12-09 實測）**：只有第 1 張「住宿型機構」顯示箭頭，其他三張展開時圓鈕是空的。

**原因**：8 支 SVG 都是同一份貼上的程式碼，內部 `id="mask0_9287_5721"`／`paint0_linear_9287_5721` 全部重複。
`url(#…)` 一律解析到文件中**第一個**同名元素，也就是第 1 張卡裡那支。
Slater 的 cascading slider 會把未展開卡片的 `.cascading-slider_content-wrap` 設成 `display:none`，
第 1 張一收合，它的 `<mask>`／`<linearGradient>` 就不再渲染，其他三張引用它的箭頭因此畫不出來。
使用者截圖只顯示「大型整合」，但日照中心、居服單位同樣壞掉。

**修正（2026-12-09 已上線 production）**：8 支 embed 的內部 id 改成各自唯一，其餘 SVG 內容一字不改。

| 卡片 | `.is-1` embed element id | `.is-2` embed element id | 新 id 前綴 |
|---|---|---|---|
| 1 住宿型機構 | `b31d261c-da5c-f5be-03b6-91639ce11175` | `…ce11176` | `hs-arrow-1a-*`／`hs-arrow-1b-*` |
| 2 日照中心 | `76f7694f-f5b6-edd0-22d6-e9d16c9f17f3` | `…9f17f4` | `hs-arrow-2a-*`／`hs-arrow-2b-*` |
| 3 居服單位 | `a956a929-7908-b45b-8e52-31e58346a945` | `…346a946` | `hs-arrow-3a-*`／`hs-arrow-3b-*` |
| 4 大型整合 | `f9886a1c-a45b-7c7d-d5b6-9ce65e7f7159` | `…e7f715a` | `hs-arrow-4a-*`／`hs-arrow-4b-*` |

每支 embed 內為 `hs-arrow-<卡><a|b>-mask` 與 `hs-arrow-<卡><a|b>-grad`。這些 embed 是頁面層級元素，不是 Component，修改不影響其他頁。

## 驗證

- 已驗證：Designer 讀回 8 支 embed 皆為新 id（2026-12-09）。
- 已驗證（本機模擬）：在 production 頁面上以瀏覽器把 id 換成唯一值後，依序展開第 2–4 張卡，三張都顯示 ↗ 箭頭。
- 已驗證（staging，2026-12-09）：`jubo-health.webflow.io` 舊 id 0 次；四張卡展開時右下都有 ↗ 箭頭。
- 已驗證（production，2026-12-09）：`www.jubo-health.com` 舊 id 0 次；四張卡展開時右下都有 ↗ 箭頭。
