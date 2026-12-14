# /ai/amy S4：Jubo／i照護 步驟動畫（預覽中）

`/ai/amy`「使用方式」段落要用兩張步驟動畫取代原本的報告爆炸圖 HtmlEmbed，做法沿用住宿型安心寶頁
（`/products/familyline-residential`）的 scroll card：左欄 section_tag＋標題＋清單，右欄 720×560 舞台。
舞台內容是**原生元素＋IX3**，不用 HtmlEmbed、不用自訂 CSS。

- 卡片一（`amy-mg1`）：Jubo 居服系統。下拉選個案 → 按「AI 生成訪前重點報告」→ Amy 取得並分析 → 五段重點報告。
- 卡片二（`amy-mg2`）：i照護 居服系統。個案頁按「AI特助」→ 右側開啟 Amy → 三段整理脈絡 → 出發前一頁看完。
- 畫面是依 PPT／Figma 重繪的示意畫面，個案與機構都是虛構，舞台內標「示意畫面」。

狀態（2026-12-14）：只有本地預覽，**尚未寫入 Webflow Designer**，等使用者確認動畫後再建。

## 檔案

| 檔案 | 用途 |
|---|---|
| `spec.py` | 唯一來源：兩張卡的 HTML、CSS（px 寫法，轉 em）、每個元素的關鍵影格。品牌色用 Variables；產品介面內的顏色只用在示意畫面裡 |
| `build_preview.py` | 產生 `spec.json` 與本地 `preview.html` |
| `merge.py` | 多 class 元素合併成單一 class（避免 whtml 產生 combo），輸出 `wf_payload.json` |
| `audit.js` | 每 100ms 檢查文字溢出、溢出舞台、白卡重疊（只容許放大卡與視窗的刻意重疊） |
| `shots.js`／`frames.js`／`gif.py` | 關鍵影格截圖與預覽 GIF |

尚未移植：`gen_ix3.py`、`gsap_check.js`（安心寶版在 `claude/optimistic-meitner-6s2xo4` 的 `custom-code/familyline-mg/`），確認後再改。

## 重新產生

```
python3 spec.py               # 檢查 rest 狀態與 transform 警告
python3 build_preview.py      # spec.json + preview.html
python3 merge.py              # wf_payload.json
node audit.js
```

產物都在 `.gitignore`，不進 Git。
