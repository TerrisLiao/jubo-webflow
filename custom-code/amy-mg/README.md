# /ai/amy S4：Jubo／i照護 步驟動畫

`/ai/amy`「使用方式」段落用兩張步驟動畫取代原本的報告爆炸圖 HtmlEmbed，做法沿用住宿型安心寶頁
（`/products/familyline-residential`）的 scroll card：左欄 section_tag＋標題＋清單，右欄 9:7 舞台。
舞台內容是**原生元素＋IX3**，不用 HtmlEmbed、不用自訂程式碼。

- 卡片一（`amy-mg1`，combo `is-fl-2`）：Jubo 居服系統。下拉選個案 → 按「AI 生成訪前重點報告」→ Amy 取得並分析 → 五段重點報告。
- 卡片二（`amy-mg2`，本頁 combo `is-amy-icare`，i照護 綠色漸層）：i照護 居服系統。個案頁按「AI特助」→ 右側開啟 Amy → 三段整理脈絡 → 出發前一頁看完。
- 畫面是依 PPT／Figma 重繪的示意畫面，個案與機構都是虛構，舞台內標「示意畫面」。

## 狀態（2026-12-14）

| 層次 | 狀態 |
|---|---|
| Git | 原始碼在本資料夾；產物（`spec.json`、`preview.html`、`wf_payload.json`、`wf_build.*`、`ix3_payload.json`、截圖）不進 Git |
| Designer | 已寫入正式頁 `/ai/amy`（Page `6a7d2bb3988626e4f0d4c693`），爆炸圖 embed 已刪除；Designer 內未截圖（`element_snapshot_tool` 失敗）。staging 發布後又改了一項：i照護 卡片背景改成綠色（combo `is-amy-icare`），這項還沒上 staging |
| staging | 已發布：2026-12-14 08:19:20 UTC（台灣 16:19），使用者授權，整站發到 jubo-health.webflow.io。Playwright 在 staging 實測：兩張卡的動畫會播放、h3 為 balance、S4 沒有 embed、無頁面錯誤 |
| production | 未發布 |

Designer 元素與互動：

- `product-scroll-card_list` `5d314996-231b-dcd2-7dde-0c0d018c8c55`，放在 S4 `product-features-cards_component` `f000ca8a-cf79-85ef-5795-db2f5fc035eb` 的 `stats_grid` 之後。
- 卡片一 item `…8b7e`、舞台外框 `image-wrapper.is-layered` `…8b7d`、h3 `…8a72`；卡片二 item `…8c54`、舞台外框 `…8c53`、h3 `…8b83`（前綴都是 `5d314996-231b-dcd2-7dde-0c0d018c`）。
- 64 個動畫目標的 `data-mg` 對應 element id 記在 `ids.txt`。
- IX3 `i-899adc6c`「Amy S4 · 01 Jubo 居服系統 步驟 (IX3)」（timeline `t-91106e23`，77 個 action）；IX3 `i-e033bed4`「Amy S4 · 02 i照護 居服系統 步驟 (IX3)」（timeline `t-500f1ff3`，58 個 action）。只套本頁；觸發是各自的舞台外框，scroll 進入（top 85%）播放、離開（bottom 15%）暫停；12 秒一輪、repeat −1；減少動態 dont-animate。
- 新 class：`amy-mg*` 共 130 個（舞台內元素），加上 `amy-mg_title`（h3，`text-wrap: balance`）與 `product-scroll-card_item.is-amy-icare`（卡片二背景，`radial-gradient` 三層結構照抄 `is-fl-3`，色票 `#a9e5c0`／`#b8efd8`／`#b3dec5`，small 斷點同樣照抄直向版）。卡片二原本用的共用 combo `is-fl-3` 沒有修改，本頁已不再使用。重用但沒改的 class：`product-scroll-card_list`／`_item`／`_content-left`、`is-fl-2`、`section_tag`、`text-size-tiny`、`List`、`text-size-medium`、`text-size-regular`、`image-wrapper.is-layered`。

## 檔案

| 檔案 | 用途 |
|---|---|
| `spec.py` | 唯一來源：兩張卡的 HTML、CSS（px 寫法，轉 em）、每個元素的關鍵影格。品牌色用 Variables；產品介面內的顏色只用在示意畫面裡 |
| `build_preview.py` | 產生 `spec.json` 與本地 `preview.html` |
| `merge.py` | 多 class 元素合併成單一 class（避免 whtml 產生 combo），輸出 `wf_payload.json` |
| `audit.js` | 每 100ms 檢查文字溢出、溢出舞台、白卡重疊（只容許放大卡與視窗的刻意重疊） |
| `shots.js`／`frames.js`／`gif.py` | 關鍵影格截圖與預覽 GIF |
| `build_wf.py` | 組出寫進 Designer 的整段 HTML（scroll card 外框＋左欄文案＋舞台）與 CSS：`wf_build.html`／`wf_build.css` |
| `ids.txt` | whtml 寫入後讀回的 `data-mg` → element id 對應 |
| `gen_ix3.py` | 由 spec 的關鍵影格與 `ids.txt` 產生兩個 IX3 的 payload：`ix3_payload.json` |
| `gsap_check.js` | 用 GSAP 3.12.5 照 IX3 payload 建時間軸，跑三輪、每 100ms 比對 spec 的狀態 |
| `sitecheck.js` | 把站上實際 CSS（`jubo-health.webflow.shared.*.css`）套進 `wf_build.html`，跳到幾個時間點截圖，檢查全域樣式造成的跑版 |

## 重新產生與檢查

```
python3 spec.py               # 檢查 rest 狀態與 transform 警告
python3 build_preview.py      # spec.json + preview.html
python3 merge.py              # wf_payload.json
node audit.js
python3 build_wf.py           # wf_build.html + wf_build.css
python3 gen_ix3.py            # ix3_payload.json（需要 ids.txt）
GSAP_PATH=<gsap.min.js> node gsap_check.js
CSS=<site.css> OUT=<dir> GSAP_PATH=<gsap.min.js> node sitecheck.js
```

2026-12-14 結果：

- `gsap_check.js`：兩張卡各三輪，最大誤差 0（10800／10080 個取樣），無頁面錯誤。
- `sitecheck.js`（1440／991／390）：舞台都在卡片內、左欄沒有被裁切的文字。
- 這次加上 `amy-mg_title`：原本 1440 寬的兩個 h3 最後一個字會單獨掉到第二行（「點」「告」）；改成「選好個案，按一下／就生成訪前重點」「個案頁按 AI特助，／右側直接看報告」。
- 檢查時沒有載入站上字型，用的是系統字（中文字寬相同，英數略有差異）。

## 修改時注意

- 改動畫：改 `spec.py` → 重跑上面整串；再用新的 `ix3_payload.json` 重建兩個 IX3；元素結構沒變（`ids.txt` 不變）就不用重寫元素。
- 改文案：左欄文案在 `build_wf.py` 的 `COPY`，Designer 裡直接改文字即可，記得同步這裡。
- whtml 限制：只接受 `@media screen and (max-width: 991|767|479px)`；pseudo 只能 hover／focus／active；`font-family` 只留第一個字型；SVG `linearGradient` 會被改成小寫而失效；`<button>` 會變成 Link；屬性要寫在 HTML 裡，寫入後再 `set_attributes` 會衝突。
