# 現況

- 文件更新日期：2026-12-10
- Webflow 驗證日期與方式：2026-12-10，Webflow MCP `query_elements` 讀回 Designer 元素設定；CDN 下載新檔比對 MD5
- 頁面 slug／Page ID：`/resources/iot-partners`／`6a0d678258d4b8144cde729a`
- 採用版本與範圍：廠商申請表 v2（表單內標示「2026.12 第 2 版」）
- 來源分支、提交、文件：`claude/zealous-mendel-9cs2kg`；檔案由同事提供（`JUBO PARTNERS 廠商申請表_v2.docx`）

## 申請表下載連結

頁面上有兩處連到申請表，兩處都已改指向 v2：

| 位置 | 元素 | 連結類型 | 現在指向 |
|---|---|---|---|
| 頁尾 CTA「下載申請書」按鈕 | `CTA Section #2` instance `240c128e-b338-7b1c-c840-3232448133f6`，prop `CTA Links`（`11438c5d-e519-63ec-4880-4488c4bcdf48`） | file | asset `6b1a4974de0433b140b58c77` |
| `#process` 步驟一「廠商填寫申請表」內文連結 | Link `3d116639-39f4-3ce5-99a4-c3dc6c7f1b01`（class `text-link`） | file | asset `6b1a4974de0433b140b58c77` |

## 資產

| 版本 | Asset ID | 檔名 | 大小 | MD5 |
|---|---|---|---|---|
| v2（使用中） | `6b1a4974de0433b140b58c77` | `JUBO PARTNERS 廠商申請表_v2.docx` | 40,934 bytes | `a2fc200b963b9c52d71ff7f2aac1988f` |
| v1（已不再連結，保留） | `6a50907a4f25099aade0917f` | `JUBO PARTNERS 廠商申請表.docx` | 34,656 bytes | 未記錄 |

v2 CDN 網址：`https://cdn.prod.website-files.com/69ec2b02daa2e79f1da8772a/6b1a4974de0433b140b58c77_JUBO%20PARTNERS%20%E5%BB%A0%E5%95%86%E7%94%B3%E8%AB%8B%E8%A1%A8_v2.docx`

## 已驗證／未驗證

- 已驗證：Designer 兩個元素讀回 asset ID 為 v2；CDN 回 200、`Content-Type` 為 docx、MD5 與原檔一致。
- 未驗證：production 頁面上的實際連結（網站尚未發布）；四斷點畫面未截圖（本次只換連結目標，未改版面或文字）。
