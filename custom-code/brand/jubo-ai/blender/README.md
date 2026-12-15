# Jubo AI 思考球與標誌收尾段（Blender 算圖）

2026-12-15。Terris 提供兩個 Pinterest 參考（玻璃泡泡球的 AI 狀態動畫、IBM Quantum 品牌影片的失焦漸層球體），
並表示不喜歡前一版的平面向量標誌動畫，要求研究新的製作工具。這個資料夾是用 Blender 做出來的版本。

`orb_scene.py` 一支腳本就能算出任何一格：靜態圖、四段可無縫循環的狀態動畫、12 秒主影片、4 秒標誌收尾段。

**網頁上播的是四段循環**（2026-12-15 起）。Terris 看過「捲動逐格播放 12 秒主影片」的版本後表示畫面卡頓、
捲動逐格不自然，要求改成「進到某一段就自然循環」。主影片現在只提供回答場景開頭的「放射光芒收成四角星」那一小段。

## 畫面內容

| 狀態 | 泡泡裡的樣子 |
|---|---|
| 待機 idle | 柔和的虹彩光，左下內壁有細密的等高線 |
| 讀取 read | 一片由細線組成的波浪帶橫過球心 |
| 思考 think | 扭轉的緞面環帶（粉 → 淡紫 → 青）在球裡轉動 |
| 回答 answer | 放射光芒，收成品牌的四角星，再化回待機 |
| 標誌收尾 sting | 四角星從泡泡裡展開成星芒標誌的兩片翼；最後一格是正面、未變形的正式標誌 |

顏色以品牌的青色系（`#20EDF1`、`#00B2C0`、`#9DF8FF`）為冷端、淡紫為暖端，粉與淡黃只出現在薄膜虹彩。全程淺色底。
四角星取自 `../star-flare.json`，兩片翼取自 `../../n-copilot/n-copilot-mark.svg`，輪廓沒有重畫。

## 怎麼重新算圖

需要 Python 3.13 與 Blender 的 Python 模組（約 1 GB）。裝在 repo 以外的虛擬環境，不要提交：

```bash
python3 -m venv ~/blender-venv
```

```bash
~/blender-venv/bin/pip install bpy==5.3.1
```

```bash
~/blender-venv/bin/python custom-code/brand/jubo-ai/blender/orb_scene.py out/still-think.png --state think --size 1280x960 --samples 96
```

```bash
~/blender-venv/bin/python custom-code/brand/jubo-ai/blender/orb_scene.py out/loops/think --loop think --size 960x720 --samples 40
```

```bash
~/blender-venv/bin/python custom-code/brand/jubo-ai/blender/orb_scene.py out/film --film-range 0,288
```

```bash
~/blender-venv/bin/python custom-code/brand/jubo-ai/blender/orb_scene.py out/sting --sting-range 0,96
```

```bash
ffmpeg -framerate 24 -i out/film/%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart orb-film.mp4
```

`--loop`、`--film-range` 與 `--sting-range` 都會跳過已存在的影格，中斷後可以接著算；`--loop-range a,b` 只算循環裡的一部分，
可以開第二個行程分攤。其餘參數見腳本開頭。

### 循環是怎麼接起來的

- 四個狀態（`idle`、`read`、`think`、`answer`）各算一段 4 秒、96 格（24 fps）的循環。
- 所有會動的東西都跑在同一個相位上（一圈 = 4 秒）：泡泡的漂移、呼吸、薄膜虹彩、波浪帶、環帶的轉動、光點的閃爍，
  每一項在一圈裡都剛好走整數次，所以第 95 格接回第 0 格沒有跳動。
- 四段共用同一個相位：網頁在場景之間切換時，從同一格位置交叉淡化，泡泡不會突然換位置。
- 整段循環用同一個雜訊種子，顆粒固定不動，不會像逐格換種子那樣沸騰。
- 算完之後的調色（`../../jubo-ai-hub/grade.py teal`）、轉檔與上傳步驟，見 `../../jubo-ai-hub/README.md`。

## 光束與球緣光（`light_sprites.py`，2026-12-15 第三輪）

Terris 第三輪覺得光束與發光「很好，但可以再精緻、像球本身一樣平順優雅」。比較幕與產出幕原本的 2px 漸層光點和硬邊青色光圈，
改成用同一套 Blender 場景算出的三張透明光影，網頁只移動、淡入淡出它們（transform、opacity），不必再多一組影格：

| 光影 | 用途 | 輸出 |
|---|---|---|
| comet 彗星光 | 從左邊進到球裡：亮頭、往後景失焦的尾巴、兩條收進光頭的細絲（呼應球裡的細線） | `jubo-ai-light-comet.webp`（約 10 KB） |
| thread 細光線 | 從球的右緣送出去的一條乾淨細光 | `jubo-ai-light-thread.webp`（約 8 KB） |
| corona 球緣光 | 球緣被光照亮：9 點鐘方向最亮、沿著球緣淡出；構圖讓球佔圖的 1／1.75，頁面以 175% 疊在球的位置上 | `jubo-ai-light-corona.webp`（約 95 KB） |

顏色取自 `orb_scene.py` 的原始配色，再套和影格相同的 `grade.py teal`，光和球永遠同色。

```bash
~/blender-venv/bin/python custom-code/brand/jubo-ai/blender/light_sprites.py out/light --samples 96 --threads 3
```

```bash
python3 custom-code/brand/jubo-ai/blender/light_sprites.py out/light --post --webp out/light/webp
```

- 第一步在 Blender 的 Python 裡算出 `*-raw.png`（透明底）；第二步用一般的 Python（numpy、Pillow）做柔焦、泛光與調色，輸出 PNG，`--webp` 另外縮好尺寸轉成要上傳的 WebP。
- WebP 上傳到 Webflow Assets 之後，網址與 id 記在 `../../jubo-ai-hub/webflow-assets.json` 的 `light`；`head.html` 用 `{{LIGHT:comet}}` 這類記號引用，由 `build.py` 換成網址。
- 算圖與輸出的檔案都不進 repo。

### 第四輪：直接畫的柔光（`--paint`）

Terris 第四輪覺得光「還是有點粗糙」：Cycles 算出的光頭在頁面上只有約 28px 寬，放大後變成一顆扁平的飽和青色膠囊。
comet 與 thread 改成不經 Blender、用 numpy 在線性光空間直接疊高斯光：外圍薄霧、泛光、往後漸淡的尾巴（淡青 → Teal Air → Jubo 青 → 天藍）、
兩條收進光頭的細絲、Teal Air 光暈、白色光核；最後套 Jubo 青調色與抖色（避免色帶），輸出 1024×384。corona 仍用上面的算圖。

```bash
python3 custom-code/brand/jubo-ai/blender/light_sprites.py out/light --paint --only comet,thread --webp out/light/webp
```

- 不需要 Blender（只用 numpy、Pillow）；光頭在圖寬 80% 的位置，頁面以固定 16rem×6rem 顯示、靠 `--jah-run` 決定走多遠，光頭不會被拉長。
- 成品：comet 約 57 KB、thread 約 36 KB。上傳與 `webflow-assets.json` 的步驟同上。

## 實測數字（4 核心 CPU，無顯示卡）

- 960×720、24 fps：主影片 288 格＋收尾段 96 格（含測試共 388 格），平均每格 14.8 秒，合計約 96 分鐘。
- 四段循環共 384 格（960×720、40 samples）：單一行程用 3 條執行緒時每格約 16–20 秒；
  同時再開一個行程分攤，兩邊都會變慢（每格約 25–47 秒），總時間只快一點。
- 成品：`orb-film.mp4` 約 1.1 MB（12 秒），`logo-sting.mp4` 約 0.3 MB（4 秒）。

## 目前的狀態與界線

- **影片檔與影格沒有放進 repo**（repo 不放大型素材）；需要時用上面的指令重算。
- 這是預先算好的影格，不能即時互動。即時版在 `../../jubo-ai-hub/orb.js`（WebGL），外觀刻意對齊，
  但較平、沒有真正的折射與景深；目前頁面沒有使用即時版。
- 用在 Webflow Draft `/ai/jubo-ai-v2`：四段循環＋一小段光芒，調成 Jubo 青之後以 WebP 影格放在 Webflow Assets，
  由 `../../jubo-ai-hub/motion.js` 依時間播放。該頁尚未 Publish。
- 標誌收尾段的最後一格用的是正式標誌的輪廓與 Teal Air；中間過程有光點與玻璃質感，屬於動態過場。
- Blender 本身是 GPL 授權；算出來的圖與影片不受 GPL 限制。這支腳本呼叫 Blender 的 Python API，如要對外公開散布腳本，需採用相容 GPL 的授權。
