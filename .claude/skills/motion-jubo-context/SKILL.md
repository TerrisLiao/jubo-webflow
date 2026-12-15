---
name: motion-jubo-context
description: Jubo 官網專案使用外部動畫 skill（glassmorphism、60fps-animation、accessible-animation、gsap-web、shader-glsl）時的限制。任何要在 Jubo Webflow 站上做玻璃質感、捲動敘事、GSAP 時間軸、reduced-motion 或 GLSL shader 的工作，都必須先讀這個，再參考那五個 skill。
---

# 外部動畫 skill 在 Jubo 官網的使用限制

> **先讀這個，再看 `glassmorphism` / `60fps-animation` / `accessible-animation` / `gsap-web` / `shader-glsl`。**
> 那五個 skill 取自 iart-ai 的開源技能庫，寫給「獨立 HTML 示範頁」用；Jubo 是 Webflow 站，前提不同。
> 來源、版本與評估見 [`../ATTRIBUTION.md`](../ATTRIBUTION.md) 與 `docs/standards/外部AI資源評估與採用紀錄.md`。

## 1. 以誰為準

1. `AGENTS.md`、`docs/standards/GSAP動畫與互動規範.md`、`docs/inventories/設計變數與色彩.md` 永遠優先。
2. 一般進場與 hover 用 **IX3**（GSAP 規範 §13）。只有狀態機、即時運算、WebGL 才寫頁面程式。
3. 這五個 skill 只拿來查**做法與原理**，不是交付格式。

## 2. 五個 skill 裡要整段跳過的部分

| skill 裡的內容 | 在 Jubo 怎麼辦 |
|---|---|
| 每個 `SKILL.md` 的「Deliver & verify」「Output contract」 | 跳過。不產出獨立 HTML，不照它的交付格式 |
| `npx playwright screenshot …`、任何 `npm i`／`npx` | **不執行。** 驗收用環境已裝好的 Playwright 與 `tools/verify-*.js` |
| `new Lenis()`、從 CDN 載入 GSAP／ScrollTrigger | **不做。** 站上已全站載入 GSAP、ScrollTrigger、Lenis，再載一份會壞 |
| `<script type="importmap">`、`import … from 'three'` | **不做。** Three.js 只用 UMD 全域 `window.THREE`，見 `threejs-jubo-context` |
| 全域 `* { … !important }` 的 reduced-motion 重設 | **不做。** 會蓋掉全站元件；只針對自己的 class 與 `data-*` 處理 |
| BEM class（`.card__title`） | 改用 Client-First（`folder_element`、`is-` combo） |
| 寫死的色碼、px、深色底備援（如 `#1a1a2e`） | 改綁 Variable；**不得使用深色滿版背景**（設計變數 §6-1） |

## 3. 各 skill 的補充限制

- **glassmorphism**：範例以深色或高彩背景為前提。Jubo 是淺色底，玻璃後面必須真的有顏色（淡彩漸層或光球），否則只會像白卡。
  同一畫面的 `backdrop-filter` 層數要少、不巢狀；不要對 `backdrop-filter`、`box-shadow`、`left/top` 做動畫，只動 `transform` 與 `opacity`。
- **gsap-web**：pin 與 scrub 只在桌機（≥ 992px 且非 reduced-motion）；手機一律順向排版。沒有 JS 時內容要完整可讀。
- **accessible-animation**：採用它的分級觀念；實作沿用 GSAP 規範 §6。
- **60fps-animation**：採用 transform／opacity 與量測方法；不採用它的全域重設。
- **shader-glsl**：只在既有的單一 canvas 內使用，draw calls ≤ 10，`setPixelRatio(min(devicePixelRatio, 2))`，分頁隱藏時停止迴圈。
  reduced-motion 時**放慢，不凍結**（skill 原文是凍結）。

## 4. 沒有採用的部分

同一個技能庫的其他技能包（影片製作、`motion-art-direction`、`animation-principles`、`particle-system`、
同名的 `threejs-animation` 等）評估後**沒有裝**，理由見評估紀錄。不要自行用 `npx skills add` 或 `/plugin marketplace add` 補裝。
