# Jubo AI 思考球與標誌收尾段（Blender 算圖）

2026-12-15。Terris 提供兩個 Pinterest 參考（玻璃泡泡球的 AI 狀態動畫、IBM Quantum 品牌影片的失焦漸層球體），
並表示不喜歡前一版的平面向量標誌動畫，要求研究新的製作工具。這個資料夾是用 Blender 做出來的版本。

`orb_scene.py` 一支腳本就能算出任何一格：靜態圖、12 秒主影片、4 秒標誌收尾段。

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
~/blender-venv/bin/python custom-code/brand/jubo-ai/blender/orb_scene.py out/film --film-range 0,288
```

```bash
~/blender-venv/bin/python custom-code/brand/jubo-ai/blender/orb_scene.py out/sting --sting-range 0,96
```

```bash
ffmpeg -framerate 24 -i out/film/%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart orb-film.mp4
```

`--film-range` 與 `--sting-range` 會跳過已存在的影格，中斷後可以接著算。其餘參數見腳本開頭。

## 實測數字（4 核心 CPU，無顯示卡）

- 960×720、24 fps：主影片 288 格＋收尾段 96 格（含測試共 388 格），平均每格 14.8 秒，合計約 96 分鐘。
- 成品：`orb-film.mp4` 約 1.1 MB（12 秒），`logo-sting.mp4` 約 0.3 MB（4 秒）。

## 目前的狀態與界線

- **影片檔沒有放進 repo**（repo 不放大型素材）；已交給 Terris，需要時用上面的指令重算。
- 這是預先算好的影片，不能即時互動。網頁上要能即時切換狀態的版本在 `../../jubo-ai-hub/orb.js`（WebGL），
  兩者外觀刻意對齊，但即時版較平、沒有真正的折射與景深。
- 還沒有放進任何 Webflow 頁面；怎麼用在頁面上（影片迴圈、捲動逐格播放，或即時版）待 Terris 決定。
- 標誌收尾段的最後一格用的是正式標誌的輪廓與 Teal Air；中間過程有光點與玻璃質感，屬於動態過場。
- Blender 本身是 GPL 授權；算出來的圖與影片不受 GPL 限制。這支腳本呼叫 Blender 的 Python API，如要對外公開散布腳本，需採用相容 GPL 的授權。
