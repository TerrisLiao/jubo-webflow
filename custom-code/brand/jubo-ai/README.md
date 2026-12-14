# Jubo AI 星芒設計元素

Jubo AI 的統一標誌沿用 N.Copilot 的星芒（star flare）。標誌與字標的向量檔、顏色與字體規範在
[`../n-copilot/`](../n-copilot/README.md)；這個資料夾放的是把星芒放大成背景語彙時要用的幾何。

來源：N.Copilot Brand Style Guide（`N-Copilot_Brand_Style_Guide_f_op.ai`，Design elements 一節），Terris 於 2026-12-14 提供。
**原稿與本檔不一致時以原稿為準。** 原稿更新時要重新轉出 `star-flare.json`。

## `star-flare.json`

| 鍵 | 對應品牌規範 | 內容 |
|---|---|---|
| `frame` | Star flare depth composition | 層次構圖裡每一層的星芒外框。以中心為原點、最大半徑為 1，y 軸向下。 |
| `star` | 同上，構圖中心的四角星 | 原稿在極小尺寸下有一臂收尾不對稱；這裡取四次旋轉對稱的中位數，放大後才不會歪。 |
| `starToFrame` | — | 原稿裡四角星相對外框的大小。 |
| `flare` | Star flare dynamic form | 白色星芒：星芒標誌兩片之間的負形，座標沿用標誌的 viewBox，兩端光芒沿原方向延長以便裁切。 |

`frame.path`、`star.path`、`flare.path` 可以直接放進 SVG 的 `d`。
`rho16` 是邊界半徑隨角度的取樣（512 點，θk = −π + 2π(k+0.5)/512，值為半徑÷最大半徑，16-bit little-endian base64），給 WebGL 用。

## 目前用在哪裡

| 元素 | 位置 |
|---|---|
| 層次構圖（外框以 1.32 倍逐層放大，愈靠中心愈亮） | Jubo AI Hub 首屏的 WebGL 與靜態備援圖（`../../jubo-ai-hub/`） |
| 白色星芒配 Aurora 漸層 | Jubo AI Hub 結尾 CTA |

## 使用上的界線

- 外框、四角星與白色星芒的形狀都來自原稿，沒有另外設計新的形狀。四角星只修正了對稱。
- 層與層的比例（1.32）、色階與透明度是網頁上的詮釋，不是品牌規範的數值；設計端有指定時以設計端為準。
- 標誌本身（`../n-copilot/n-copilot-mark.svg`）不變形、不改色；底色對應見 N.Copilot README 的「標誌放在各種底色上」。
