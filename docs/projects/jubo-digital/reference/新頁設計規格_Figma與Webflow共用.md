# 智齡數位新頁：設計規格（Figma 與 Webflow 共用）

更新日期：2026-12-29。給所有參與這個專案的人與 agent。設計與本文件不一致時，先改本文件，再改 Figma 或 Webflow。

- 可操作的預覽：<https://claude.ai/artifact/Dfg9zKVsocLSQTttsor7gg>（私人連結，擁有者分享後其他人才看得到）
- Webflow 草稿頁：`/ecosystem/jubo-digital-v3`，page ID `6b336d078c992bf16bacc47d`，Draft。目前只有頁面外殼，區塊還沒搬進去
- 狀態：第二版（深綠底、各段重新排版），**等使用者看過後定案**

## 分工（提案，待使用者確認）

| 項目 | Figma 端 | Webflow 端 |
|---|---|---|
| 視覺稿、元件樣式、各寬度版面 | 主責 | 提供現況預覽 |
| 色彩、字級、間距的名稱與數值 | 用下表同名變數 | 建立 Webflow Variables |
| 動態 | 標起點與終點畫面 | 用 IX3 實作 |
| 光影與字元素材 | 可提新構圖 | 產生素材並上傳 |
| 文案 | 不改字，問題標註回報 | 以本頁現有文案為準 |

交接方式：Figma 每個區塊一個 frame，用下方區塊名稱命名；改動寫在 frame 的描述或本文件的「變更」。兩邊不要同時改同一個區塊。Figma 端不直接改 Webflow。

## 使用者已定的方向

1. 高級、醫療感，參考 Framer State of Sites 2026。**不用黑色，改用深底綠，要看得出和 Jubo 是同一個品牌。** 淺色玻璃版已否決。
2. 區塊順序與文案照原頁；各段版面可以重新設計。
3. 首屏參考客戶見面會。
4. 數位感：像素與 ASCII 字元。參考圖的做法是柔焦影像、沿輪廓排列的字元或方點、直條圖樣。
5. 動態用 IX3，並大量參考 Mobbin。
6. 要能襯托政府機關與大型機構客戶；專案會定期更新，內容要好維護。

## 從 logo 推導出的四個元素

| 元素 | 來源 | 用在哪裡 |
|---|---|---|
| 圓瓣光影 | J、u、b、o 的圓弧 | 首屏花瓣、四個核心優勢的大字母、服務與專案圖的底光 |
| 字元輪廓 | logo 字母 J u b o 加上 0 | 圓瓣邊緣，不鋪滿畫面 |
| 方點到清晰 | 字標後方的小方點 | 人像、專案圖：先柔焦，再方點，最後還原 |
| 20 欄像素格 | 同一個方點 | 進出淺色段的翻頁、結尾直條 |

規則：文字不壓在字元上；圓瓣邊緣才有字元；人像與專案圖最後一定回到清晰的照片。

漸層規則：青、藍、紫、粉的多色漸層只出現在首屏、核心優勢、結尾三處。服務與專案只用同色系的青綠光。

## 色彩變數

深綠取自既有的 `--primary--ocean`（`#175E5E`），同色相往下加深。

| CSS 變數 | 值 | 用途 |
|---|---|---|
| `--jubo-digital--night` | `#0B3635` | 頁面底色 |
| `--jubo-digital--night-88` | `rgba(11,54,53,.92)` | 導覽列、彈窗遮罩 |
| `--jubo-digital--night-raised` | `#114947` | 服務卡 1、彈窗、標籤底 |
| `--jubo-digital--night-mid` | `#14534F` | 服務卡 2（**新增，Webflow 尚未建立**） |
| `--primary--ocean` | `#175E5E` | 服務卡 3、主案例底色（既有變數） |
| `--jubo-digital--deep-teal` | `#0B6F78` | 服務卡 4（既有變數） |
| `--jubo-digital--night-line` | `rgba(236,245,243,.22)` | 深底細線、次要按鈕框 |
| `--jubo-digital--night-text` | `rgba(236,245,243,.84)` | 深底內文 |
| `--jubo-digital--glow` | `#6EEEF2` | 強調色：按鈕、編號、數字、方點 |
| `--jubo-digital--paper` | `#ECF5F3` | 核心優勢段底色 |
| `--jubo-digital--paper-line` | `rgba(11,54,53,.18)` | 淺底細線（目前未使用） |
| `--jubo-digital--paper-text` | `rgba(11,54,53,.84)` | 淺底內文 |

**Webflow 裡這些變數目前仍是第一版的黑色數值**，定案後搬區塊時一起改。`#175E5E` 與 `#0B6F78` 上的內文用純白。深色底只用在智齡數位子品牌，見 [決策](../decisions.md)。

## 字級

中文 Noto Sans TC，英數 Poppins（站上名稱為 JuboFont），編號用 JetBrains Mono（Webflow 尚未上傳）。只用 400 與 500 兩種字重。

| 用途 | 桌機 | 991 以下 | 767 以下 |
|---|---|---|---|
| 首屏標題 | 3.25–7rem（依螢幕寬高） | 4.25rem | 2.75rem |
| 主張句 | 2–4rem（依螢幕寬高） | 2.25rem | 1.625rem |
| 區塊標題 | 4rem | 3rem | 2.25rem |
| 結尾標題 | 3–5.25rem（依螢幕寬度） | 同左 | 2.125rem（479 以下 1.875rem） |
| 主案例標題／數字 | 2.75rem／4rem | 2.25rem／4rem | 1.875rem／2.875rem |
| 其他專案標題 | 1.875rem | 1.5rem | 1.5rem |
| 服務名稱、核心優勢標題 | 1.75rem | 1.75rem | 1.5rem／1.25rem |
| 導言 | 1.625rem | 1.375rem | 1.1875rem |
| 內文 | 1.0625–1.3125rem | 1.0625rem 起 | 1rem 起 |

## 區塊順序

| # | Figma frame 名稱 | Webflow class | 內容與版面 | 動態 |
|---|---|---|---|---|
| 1 | Nav | `jdn_nav` | logo 靠左，三個錨點與「回到智齡科技」靠右；手機是全螢幕選單 | 無 |
| 2 | Hero | `section_jdn-hero` | 標題靠左、公司簡介靠右，下方花瓣，前景是縮小的人像階梯 | 進場一次 |
| 3 | Story | `section_jdn-story` | 「最後一哩路」：四張人像由矮到高排成滿版階梯，主張句在左上 | 桌機跟捲動：階梯放大到滿版，再逐階由像素變清晰；平板手機改為由窄到寬直排 |
| 4 | Service | `section_jdn-service` | 左標題右導言；四張滿版卡，由深綠漸變到青 | 桌機卡片依序疊上，疊完會看到四個服務名稱；平板手機直接覆蓋 |
| 5 | Wipe 1 | `jdn_wipe` | 青綠轉紙白，20 欄 4 列 | 跟捲動 |
| 6 | Key point | `section_jdn-point` | J、u、b、o 四個大字母排成一列，下方各一個優勢；全頁唯一淺色段 | 進場一次 |
| 7 | Wipe 2 | `jdn_wipe` | 紙白轉深綠，20 欄 4 列 | 跟捲動 |
| 8 | Projects | `section_jdn-project` | 第一個專案滿版，帶「41 萬名」「99.91%」；其餘四個兩欄。三個有彈窗 | 每案對焦一次 |
| 9 | CTA | `section_jdn-cta` | 標題靠左、說明與按鈕靠右，下方漸層直條 | 跟捲動 |
| 10 | Footer | `jdn_footer` | logo 靠左、四個連結靠右 | 無 |

專案段的維護方式：最新或最重要的專案放第一格，其餘依序往後排，新增專案不必改版面。

- 版面寬度：桌機 1440、手機 390。內容最寬 96rem（核心優勢 110rem），左右留白桌機 3.5rem、手機 1.25rem。
- 斷點：991、767、479。
- 使用者開啟「減少動態」時直接顯示最終畫面；服務卡的堆疊是 CSS sticky，不靠動態。

## 素材

第二版共 50 個檔案，目前只在預覽頁裡，**還沒上傳 Webflow**。資產庫根目錄那 45 個 `jdn-` 檔案是第一版黑底素材，定案後以新版取代。

| 檔名 | 內容 |
|---|---|
| `hero`、`hero-char` | 花瓣、字元層 |
| `f1–4`、`b1–4`、`d1–4` | 人像：清晰、柔焦、方點 |
| `s1–4`、`u1–4` | 四項服務：底光、介面圖（透明底） |
| `lj`、`lu`、`lb`、`lo`（各有 `-char`） | 四個大字母（透明底） |
| `wash` | 核心優勢段的淺色漸層 |
| `p1–5`、`pb1–5`、`pd1–5` | 專案：清晰、柔焦、方點 |
| `cta`、`logo-white`、`arrow`、`arrow-glow` | 結尾、logo、箭頭 |

## 版面參考（Mobbin）

- 深綠與柔焦光影：[IntegratedBio](https://mobbin.com/sites/sections/4faad010-ebe5-4d71-a5f2-6656607db306)
- 標題與說明分置左右、主視覺置中：[Farm Minerals](https://mobbin.com/sites/sections/2bb8e438-aba5-4bcc-9d43-a89ab22765f7)
- 由矮到高的影像排列：[Waabi](https://mobbin.com/sites/sections/0a5ddbbe-f22e-41e4-8087-f30b36c79ac5)
- 左標題右導言：[Koto](https://mobbin.com/sites/sections/2ce48fe2-bea1-438e-a2aa-0b1af12f7996)
- 案例搭配大數字：[Ethiack](https://mobbin.com/sites/sections/6e9470e4-7b15-470c-880b-e60f54885baa)、[Mintlify](https://mobbin.com/sites/sections/0badfcc7-74cc-43d6-aa9e-a4685079313a)
- 像素轉場：[Greptile](https://mobbin.com/sites/sections/c69aad43-b196-4c33-a66b-fb85a10132c8)

## 定案前要確認

- 長照數位學習平臺現在是否仍由智齡數位維運
- 五個專案的年份、機關具名與標誌使用同意
- 母公司 ISO 認證能否用在智齡數位頁
- 「資安零缺失」與「無重大缺失」原頁兩種寫法並存，新頁先用後者

## 變更

- 2026-12-29：第二版。底色由黑改深綠；首屏、人像、服務、核心優勢、專案、結尾全部重新排版；文案不變。
- 2026-12-29：第一版（黑底）。
