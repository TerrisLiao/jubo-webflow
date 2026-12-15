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

## 玻璃泡泡思考球與標誌收尾段（`blender/`）

2026-12-15 Terris 看過下方的平面向量版後表示不喜歡，改以 Blender 算圖重做，見 [`blender/README.md`](blender/README.md)。
下方的 `logo-motion.*` 保留作為拆解零件的依據，**不是目前採用的動畫方向**。

## 標誌拆解與動畫（`logo-motion.*`）

2026-12-15 Terris 指示：要能把 Jubo AI 標誌拆開來做動畫。標誌原稿 `N-Copilot_Logo_final_op.ai` 同日提供，
與 `../n-copilot/n-copilot-mark.svg` 比對後兩片翼的輪廓一致（正規化後最大偏差約 0.0001）。

| 檔案 | 內容 |
|---|---|
| `build_logo_motion.py` | 從 `../n-copilot/` 的向量檔與 `star-flare.json` 產生下面兩個檔。來源更新時重跑：`python3 custom-code/brand/jubo-ai/build_logo_motion.py` |
| `logo-parts.svg`（產生） | 拆好的橫式標誌，每個零件帶 `data-part`，裁切用的矩形帶 `data-clip` |
| `logo-motion.js` | 動畫本體，`window.JuboAILogoMotion.create(svg, gsap, options)`，只需要站上已載入的 GSAP |
| `logo-motion.template.html` → `logo-motion.html`（產生） | 示範頁：橫式組合、只有標誌、拆解圖與各狀態的按鈕 |

### 零件

| `data-part` | 是什麼 | 動畫裡怎麼用 |
|---|---|---|
| `blade-a`、`blade-b` | 上翼、下翼（下翼是上翼轉 180°） | 自長軸往上、往下張開；形狀與顏色不動 |
| `flare` | 兩片翼之間的負形星芒（兩道光） | 進場時沿長軸往兩端展開，翼到位後退去，留下負形 |
| `star` | 四角星，尖端對齊缺口（−110°、−20°、70°、160°） | 進場的第一個點；思考時在缺口裡一拍轉四分之一圈 |
| `halo`、`ring`、`sweep` | 光暈、擴散圈、沿長軸的高光 | 思考時的呼吸、回答時的一圈光、定位後掃過一次 |
| `wordmark` 內的逐字群組 | 字標 | 逐字到位 |

長軸 −17.9°、中心 (123.92, 59.845)、缺口短臂長 24.94，都是從標誌量出來的。

### 狀態

`create()` 回傳 `intro()`、`idle()`、`think()`、`answer()`、`demo()`、`rest()`、`stop()`，目前狀態寫在 SVG 的 `data-logo-state`（`intro`／`think`／`answer`／`rest`）。

1. `intro`：星芒亮起 → 光沿長軸展開 → 兩片翼張開 → 光退去、高光掃過 → 字標逐字到位。約 2 秒。
2. `idle`：靜止的正式標誌，每隔數秒高光掃過一次。
3. `think`：四角星在缺口裡一拍轉四分之一圈，光暈跟著呼吸；1.2 秒一拍，無限循環。
4. `answer`：一閃、擴散一圈光，回到正式標誌。
5. 開啟「減少動態」時不循環，直接顯示各狀態的靜止畫面。

### 界線

- **每個狀態結束都回到原稿的正式標誌**；兩片翼只做整體的位移、縮放、透明度與裁切，不改輪廓、不改 Teal Air。
- 四角星用 Jubo Teal `#00B2C0`，只在動態過程出現；靜止時缺口維持負形。
- 目前字標是 N.Copilot（暫代）。Jubo AI 字標的 `.ai` 到了之後，把字母路徑換進 `build_logo_motion.py` 重跑即可，動畫不用改。
- 字標字母的拆法依路徑的 x 位置排序（N · C o p i l o t）；換字標時要重新核對字母順序。
- 這份動畫只在本機示範頁，還沒有放進任何 Webflow 頁面。

### 已知問題：`../n-copilot/n-copilot-horizontal.svg`

這個靜態橫式檔**只有上翼、少了下翼**，i 的點是 `#000000` 而不是 Jubo Grey（2026-12-15 以瀏覽器實際轉出確認）。
`build_logo_motion.py` 因此只取它的字標，兩片翼改取 `n-copilot-mark.svg`。靜態檔本身尚未修正，待 Terris 決定是否以新原稿重新轉出。

## 目前用在哪裡

| 元素 | 位置 |
|---|---|
| 層次構圖（外框以 1.32 倍逐層放大，愈靠中心愈亮） | Jubo AI Hub 首屏的 WebGL 與靜態備援圖（`../../jubo-ai-hub/`） |
| 白色星芒配 Aurora 漸層 | Jubo AI Hub 結尾 CTA |

## 使用上的界線

- 外框、四角星與白色星芒的形狀都來自原稿，沒有另外設計新的形狀。四角星只修正了對稱。
- 層與層的比例（1.32）、色階與透明度是網頁上的詮釋，不是品牌規範的數值；設計端有指定時以設計端為準。
- 標誌本身（`../n-copilot/n-copilot-mark.svg`）不變形、不改色；底色對應見 N.Copilot README 的「標誌放在各種底色上」。
