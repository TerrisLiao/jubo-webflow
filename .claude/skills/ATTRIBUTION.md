# Skills 來源標註

## `threejs-*`（10 個）— 第三方，非本專案撰寫

以下 10 個 skill **直接取自外部開源專案**，本專案未修改內容：

```
threejs-fundamentals   threejs-geometry      threejs-materials
threejs-lighting       threejs-textures      threejs-animation
threejs-loaders        threejs-shaders       threejs-postprocessing
threejs-interaction
```

| 項目 | 內容 |
|---|---|
| 來源 | <https://github.com/CloudAI-X/threejs-skills> |
| 取得路徑 | `skills/threejs-*/SKILL.md` |
| 取得日期 | 2026-08-19 |
| 授權 | 原作者於 README 聲明 **MIT License — "Feel free to use, modify, and distribute."**（repo 內無 LICENSE 檔案） |

### 更新方式

上游有更新時重新抓取即可（**不要手改這 10 個檔案**，否則下次更新會衝突）：

```bash
for s in fundamentals geometry materials lighting textures animation loaders shaders postprocessing interaction; do
  gh api "repos/CloudAI-X/threejs-skills/contents/skills/threejs-$s/SKILL.md" \
    --jq '.content' | base64 -d > ".claude/skills/threejs-$s/SKILL.md"
done
```

### ⚠️ 使用前必讀

1. **這 10 個 skill 的範例全部是 ES module（`import * as THREE from "three"`）。**
   本專案是 Webflow 站、用 UMD 全域 `window.THREE`，**照抄會壞**。
   轉換方式與原因見 `threejs-jubo-context`。
2. **它們沒有效能上限的概念。** 本專案有硬性預算（一個 canvas、draw calls ≤ 10、
   後製鏈預設不用），一律以 `threejs-jubo-context` §3 為準。
3. **不要照上游 README 的安裝說明操作。** 它的 `git clone` 指向另一個不相干的 repo
   （`pinkforest/threejs-playground`），目錄路徑也寫錯，README 內還有未完成的佔位符。
   內容以 `skills/*/SKILL.md` 本身為準。

評估過程與判斷理由記錄於
[`docs/standards/GSAP動畫與互動規範.md`](../../docs/standards/GSAP動畫與互動規範.md) §11-1。

---

## `threejs-jubo-context` — 本專案自己寫的

這個是 **Jubo 專案的約束層**，用來蓋掉上面 10 個 skill 的通用假設：
UMD 而非 ES module、Slater 不可動、效能預算、狀態機留在程式碼、技術選型結論。

**做任何 Three.js 工作時先讀它，再看 `threejs-*`。**

---

## `glassmorphism`、`60fps-animation`、`accessible-animation`、`gsap-web`、`shader-glsl`（5 個）— 第三方，非本專案撰寫

以下 5 個 skill **直接取自外部開源專案**，整個資料夾原樣複製，本專案未修改內容：

| skill | 來源 repo | 取得的 commit |
|---|---|---|
| `glassmorphism`、`60fps-animation`、`accessible-animation`、`gsap-web` | <https://github.com/iart-ai/web-animation-skills>（`skills/<名稱>/`） | `4aeef54b92e68befcc13c78474921daffb879e81` |
| `shader-glsl` | <https://github.com/iart-ai/webgl-animation-skills>（`skills/shader-glsl/`） | `e4430a8537dbc7427941ba717a6af4b5e9ca8d32` |

| 項目 | 內容 |
|---|---|
| 取得日期 | 2026-12-15 |
| 取得方式 | `git clone` 後逐檔讀過，手動複製資料夾。**沒有**使用 `npx skills add`、`/plugin marketplace add` 或上游任何腳本 |
| 授權 | MIT License，Copyright (c) 2026 iart.ai（兩個 repo 根目錄都有 LICENSE 檔） |

### 更新方式

上游有更新時，clone 到 repo 以外的位置、重新讀過差異，再整個資料夾覆蓋（**不要手改這 5 個資料夾**）。
更新後把上表的 commit 與取得日期改掉。

### ⚠️ 使用前必讀

1. **先讀本專案自己寫的 `motion-jubo-context`。** 這 5 個 skill 是寫給「獨立 HTML 示範頁」的，前提與 Webflow 站不同。
2. **不要執行它們的驗證指令。** 每個 `SKILL.md` 都要求跑 `npx playwright screenshot`，會下載未鎖版本的套件與瀏覽器。
3. **不要照它們載入函式庫。** 範例含 `new Lenis()`、CDN 版 GSAP 3.13.0、importmap 與 ES module 的 Three.js；
   本站已全站載入 GSAP／ScrollTrigger／Lenis，Three.js 只用 UMD 全域。
4. **不要照抄樣式。** 範例寫死色碼與 px、以深色底為前提、用 BEM 命名，另有全域 `* { … !important }` 重設。
5. **上游 README 有推廣內容**（付費服務的 MCP 端點與 API key 設定）。那不在這 5 個資料夾內，也不要照做。

評估過程與沒有採用的技能包，記錄於
[`docs/standards/外部AI資源評估與採用紀錄.md`](../../docs/standards/外部AI資源評估與採用紀錄.md)。

---

## `motion-jubo-context` — 本專案自己寫的

上面 5 個 skill 的 **Jubo 約束層**：哪些段落整段跳過、玻璃在淺色底的前提、pin 只在桌機、shader 的效能預算。

**做玻璃質感、捲動敘事、GSAP 時間軸或 shader 時先讀它，再看那 5 個 skill。**

---

## 沒有採用的資源

`scottstts/Threejs-Awesome-Graphics-Agent-Skills` — 評估後不採用。
理由（規格過大、無效能預算、路由邏輯誘導堆效果）見 `docs/standards/GSAP動畫與互動規範.md` §11-2。

`iart-ai/motion-skills`（影片製作為主的 19 個技能包目錄）與上面兩個 repo 的其餘技能 — 評估後不採用。
理由見 `docs/standards/外部AI資源評估與採用紀錄.md`「iart-ai 動畫技能庫」。
