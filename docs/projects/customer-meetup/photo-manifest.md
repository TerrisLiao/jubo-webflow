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

## 2026-12-10 使用者要求換三張照片

使用者說 03「智慧照護設備展示」的 IoT 廠商照不太 OK，04 便當格的智齡人員照與頒獎照（直式格子裁得太嚴重）也要換，請從同一個 Drive 資料夾找。重新看過全部 341 張縮圖（接觸表與原圖只存在 session scratchpad，不提交 Git），挑出下面三張，原圖 6048×4032（扭蛋為直式 4032×6048）縮小轉 WebP（quality 80）上傳，CDN 讀回 200、大小一致。

| 位置 | 原圖 | 輸出尺寸 | Bytes | Webflow Asset ID | 取代 |
|---|---|---|---|---|---|
| 03 第 3 列 IoT 廠商 | [DSC_1757.jpg](https://drive.google.com/file/d/151LBDXndnQfed9p2xS3dadoPiTW5eGV_/view) | 1600×1067 | 173,766 | `6b1a40ff94ea293dbd7d445f` | iot-demo DSC_1375 |
| 便當格第 5 格 智齡人員 | [DSC_1340.jpg](https://drive.google.com/file/d/1V-gRI_d3rz7W4kFyVr3odO2YmWZ_JgOo/view) | 1400×933 | 104,428 | `6b1a40ffd4265697b177b649` | feedback DSC_1471 |
| 便當格第 2 格（直式 `is-tall`） | [DSC_1800.jpg](https://drive.google.com/file/d/1U1E93qXleuALz7MjxwPZCcBWEPFIeYZ0/view) | 1100×1650 | 93,660 | `6b1a40ffae4f9f736976fab3` | prize DSC_1497 |

新 alt：

- IoT：「IoT 合作廠商在攤位用平板與感測設備，向照護夥伴說明使用方式」
- 智齡人員：「智齡團隊成員拿著筆電，笑著向照護夥伴介紹系統」
- 扭蛋：「與會夥伴轉動智齡 We Connect Care 扭蛋機」

其他看過的候選：IoT 有 [DSC_2920](https://drive.google.com/file/d/149pRaAs8kSnkwJOXO6Cc6emyXAHMS155/view)（QSHION 床墊攤位，明亮乾淨，但看到的是床墊而不是連網設備）、[DSC_2895](https://drive.google.com/file/d/1LHYVo215KLIjnUUK8BgR7-X56tgbvluH/view)（AI 科技照護攤位，前景頭髮模糊）；智齡人員有 [DSC_1385](https://drive.google.com/file/d/1-Notgpzug-edAmqdZpUUp8MAftqcmpfz/view)（主視覺牆前拿手機說明）、[DSC_1346](https://drive.google.com/file/d/1y4_PR4Bya5XJeyFXbtDt6hMMjLIB_cIl/view)（Day Care 展架前聽客戶說話，方格裁切會切到人）；直式格子有 [DSC_1441](https://drive.google.com/file/d/1tq2PRowX_swXRNNv96TactNNuSQ3CYt5/view)（台上主持人與「客戶見面會」主視覺投影）。頒獎照 DSC_1476～1505 全是橫式、兩人拿獎牌站兩側，放進直式格子一定會切掉人或獎牌，所以這格改放直式照片。

舊的三個資產（`6b17cd36010b7b434e0202d5`、`6b17cd39d5784bff8f165eae`、`6b17cd38bb03948a07e84a51`）頁面已不再使用，保留在 Assets 未刪除。

### 同日第二輪：使用者改選 IoT 照、人員照不能用

使用者看過第一輪後指定 IoT 換成 DSC_2920；DSC_1340 裡的同事已離職，這張不能用；扭蛋機 DSC_1800 的裁切保留。

| 位置 | 原圖 | 輸出尺寸 | Bytes | Webflow Asset ID | 取代 |
|---|---|---|---|---|---|
| 03 第 3 列 IoT 廠商 | [DSC_2920.jpg](https://drive.google.com/file/d/149pRaAs8kSnkwJOXO6Cc6emyXAHMS155/view) | 1600×1067 | 97,598 | `6b1a4437b31214ff0f9f3cdb` | DSC_1757 |
| 便當格第 5 格 智齡人員 | [DSC_1463.jpg](https://drive.google.com/file/d/1hi6iB-hAtclWExHMFSmtczMiyN8KZKEw/view) | 1400×933 | 56,458 | `6b1a4437ec207174d882b0c8` | DSC_1340 |

新 alt：IoT「合作廠商在攤位拿著照護床墊樣品，向照護夥伴說明產品」（布條是 QSHION 照護床墊系列，alt 照畫面寫）；人員「智齡團隊成員笑著與來訪的照護夥伴交談」。

人員照再看過約 30 張：DSC_1707（男同事拿平板示範量測推車）裁成方格後人偏左、右邊大片空牆；DSC_1346 方格會切到同事；DSC_1401 方格會切到臉。DSC_1463 和 DSC_1385 是同一位同事（馬尾、瀏海），比對過臉，和 DSC_1340 不是同一人；選笑容較自然的 1463，1385（主視覺牆前拿手機說明）為備選。02 區塊用的團隊合照 DSC_3007 也比對過，看不出有 DSC_1340 那位同事，但不是百分之百確定，已請使用者確認。

**限制：DSC_1340 的同事已離職，之後任何頁面都不要用有她入鏡的照片。** DSC_1757 資產（`6b1a40ff94ea293dbd7d445f`）頁面已不用，留在 Assets。DSC_1340 資產（`6b1a40ffd4265697b177b649`）使用者同意後已刪除：`get_asset` 回 404、不再出現在 Assets；但 Webflow 是軟刪除，原檔直接網址在 CDN／S3 仍回 200，API 無法移除，要完全下架需請 Webflow 支援處理。staging 頁面已不引用它。
