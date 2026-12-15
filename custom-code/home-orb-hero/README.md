# 首頁 hero 的球（日出版，測試）

Terris 2026-12-15 同意把第三輪提出的「日出」首頁 hero 做在首頁的副本上測試（「copy a front page and test it there」）。
**只用在 Webflow Draft 頁 `home-orb-hero-draft`**（「首頁（球形 hero 測試草稿）」，id `6b2178265aaa149127c2ac96`），正式首頁沒有載入這些程式，頁面沒有發布。
決策與部署紀錄在 [Jubo AI 專案](../../docs/projects/jubo-ai/README.md)（首頁 hero 是從 Jubo AI 頁的球延伸出來的）。

## 做了什麼

- 進頁時球放大（1.85 倍），低低地停在標題與按鈕下方，只露出上緣一道慢慢呼吸的光（日出）。
- 往下捲時球升起、縮小，停在既有四張產品畫面卡片中間（產品畫面區的中心）；上緣的光在升起時淡掉。
- 球停好之後，四張卡片依方向輪流送一道光進球（卡片的紀錄化成光，每 2.4 秒一張）：光頭碰到看得到的球緣（泡泡半徑 1.02 倍）的同一刻，
  球緣在光來的方向亮起、球脹到約 1.05 倍再回彈。和 Jubo AI 頁第四輪比較幕的接觸相同。卡片和球重疊時，光從卡片中心出發、畫在卡片上面。
- hero 的照片（`.img-parallax-wrapper`）只在這一頁、而且有 JavaScript 時才藏起來；元素、class、元件都沒有改。

## 檔案

| 檔案 | 內容 |
|---|---|
| `homepage-head.html` | 正式首頁頁面 head 的原文（2026-12-15 從 Webflow 讀出：箭頭漸層 SVG、FAQ schema）。複製頁面不會帶 head 程式碼，所以一起放進副本的 head |
| `head.html` | 球的樣式與一行旗標程式（`<html data-home-orb>`）；`{{LIGHT:…}}`、`{{STILL:…}}` 由 `build.py` 換成 Webflow Assets 網址 |
| `home-orb.js` | 建立球、播放影格、捲動升起、卡片送光。由 jsDelivr 以固定 commit＋SRI 提供 |
| `build.py` | 產生要貼到 Webflow 的 head 與 footer |

素材全部沿用 Jubo AI 頁已在 Webflow Assets 的檔案（見 `../jubo-ai-hub/webflow-assets.json`）：`idle` 循環 96 格（約 1.2 MB，`load` 之後才下載）、
`jubo-ai-orb-loop-idle.webp` 靜態圖、`jubo-ai-light-comet.webp` 與 `jubo-ai-light-corona.webp`。影格清單用 `../jubo-ai-hub/orb-frames.js`。沒有新增任何 Asset。

## 建置

```bash
python3 custom-code/home-orb-hero/build.py --out out/home-orb --cdn <已推送的完整 commit SHA>
```

`out/home-orb/head.html` 貼到頁面設定的 head，`footer.html` 貼到 body 結尾。沒有 `--cdn` 時 footer 指向 `/__local/…`，給本機模擬用。

## 狀態與退路

- `data-home-orb`：空字串＝程式還沒接手（照片已藏、球顯示靜態圖）；`live`＝影格在播；`still`＝減少動態或 Save-Data。
- 沒有 JavaScript、`home-orb.js` 載入失敗（`onerror` 拿掉旗標）、或找不到 `.section_hero`／`.hero_image-wrapper`／`.section-header_wrapper`：照片照常顯示。
- 減少動態：球直接停在卡片中間的靜態圖，沒有捲動、影格、呼吸與光。Save-Data：靜態圖＋捲動升起，不下載影格。
- 只動 transform 與 opacity；canvas 只在看得到、分頁在前景時才畫。不載入 GSAP、Lenis，不碰站上既有的 Lenis（捲動只讀 `pageYOffset`）。
- 球、光都是裝飾，放在 `aria-hidden` 的兩層（`.home-orb_layer` 在內容下面、`.home-orb_beams` 在卡片上面），沒有可聚焦或可點的東西。

## 要正式採用之前

- 在 Designer 預覽與真機（Safari、手機）目視；首頁是全站流量最高的頁，影格與靜態圖的載入時間要在一般網路量一次。
- 照片要不要移到下面的段落（人仍然在首頁），由 Terris 決定。
- 正式採用時：把 head、footer 換到正式首頁，或改成 Designer 元素＋站上的 class；都需要 Terris 明確授權後才能發布。
