# 照片來源與尺寸

2026-12-08，來源為使用者提供的 [Drive 資料夾](https://drive.google.com/drive/folders/1ArsftWyCWeWqkXUvXaTt1fZfcOLdmXyz)。讀取 341 筆檔案 metadata，下載候選建立接觸表後選片；原圖及接觸表不提交 Git。以下原圖縮為 WebP、保留比例後上傳 Webflow，均成功取得上傳回應並綁定 Assets。

| 用途 | 原圖 | 輸出尺寸 | Bytes | Webflow Asset ID |
|---|---|---|---|---|
| hero | [DSC_1483.jpg](https://drive.google.com/file/d/1najQGMs_JTSRDAqWTIBYakrOPPZ0aD-6/view) | 1600×1067 | 128,754 | `6b17cd342ff9c8482aa2af2e` |
| iot-demo | [DSC_1375.jpg](https://drive.google.com/file/d/1MlgiC5aPVm0nRguNfQYjQK6zPBQRlC33/view) | 960×640 | 62,750 | `6b17cd36010b7b434e0202d5` |
| iot-consult | [DSC_1544.jpg](https://drive.google.com/file/d/1uo9mhm_bnZhwRcfPEQ2DfLXFeRr6u3es/view) | 960×640 | 46,496 | `6b17cd36d70e36f8140660b3` |
| professional | [DSC_0838.jpg](https://drive.google.com/file/d/1WbDvJbF26LUkomx1JMMqx13oBW-1i_ZG/view) | 960×640 | 40,430 | `6b17cd3743b673a54eff0e31` |
| lottery | [DSC_1453.jpg](https://drive.google.com/file/d/1mQv_Hc5-rtlnJdlzHonpEh_Nw1GnUXwg/view) | 960×640 | 58,386 | `6b17cd37729a72321f599e50` |
| prize | [DSC_1497.jpg](https://drive.google.com/file/d/1AdBTtfXlw0nhpuez8eVFpNrYaS_fizTa/view) | 960×640 | 61,388 | `6b17cd38bb03948a07e84a51` |
| tea | [DSC_1281.jpg](https://drive.google.com/file/d/1HMeDS70Gn_0hXyVuD24_bA9zqt5RZpG4/view) | 960×640 | 71,082 | `6b17cd3809f6d5cf1b24ff41` |
| team | [DSC_3007.jpg](https://drive.google.com/file/d/1c3SnXwtOjSgVCICqu2ZMDZh-EjYcdLzn/view) | 1200×800 | 133,218 | `6b17cd380bb3d390d3c43411` |
| feedback | [DSC_1471.jpg](https://drive.google.com/file/d/1PEgMaMTVEJfchpjuAGpL0i1GqDUrjp-j/view) | 960×640 | 49,006 | `6b17cd39d5784bff8f165eae` |

Hero 的空會場照也用於照片牆小格；其他圖分配至活動內容與現場片刻。另有一張既有的聽眾／產品分享照片（精選現場素材）優化成 1600×1066 WebP、102,966 bytes，Asset ID `6b17c3fba41c56c74a67afc3`，用於產品新知。最終 10 個內容圖片元素與 1 張 Hero 背景。

全部有語意 alt（背景為裝飾），沒有使用 Welcome Pack 插圖。抽獎照呈現歷屆現場，文案不保證每場同款獎品。兩張過渡用的 960px WebP（`6b17c3fce5440042ecd732d2`、`6b17c3fcb3a3763962768921`）已被原圖版本取代，保留 Assets 不做無關刪除。

## 派對版使用方式

本輪沒有新增照片上傳。Hero 改用既有優化聽眾照；原空會場留在照片牆。IoT 示範、扭蛋及午茶原圖各再使用一次，放在 `aria-hidden=true` 的裝飾拼貼中。共 13 個圖片元素：10 個內容圖、3 個重複裝飾圖，資產 ID 不變。

## 2026-12-09 夜 使用者補充照片

使用者在對話中直接提供三張照片（2000px 寬 JPEG），轉 WebP（quality 80）上傳，alt 已設定，用於 Our Moments 便當格。

| 用途 | 尺寸 | Bytes | Webflow Asset ID |
|---|---|---|---|
| 全體大合照（feature） | 2000×1333 | 201,768 | `6b198c43dee1520a43619956` |
| 主視覺牆前三人合照 | 2000×1502 | 158,046 | `6b198c433227f715f6537086` |
| Jubo 麥克風方塊 | 2000×1333 | 241,486 | `6b198c4383c623ad07a161c7` |
