# 待辦

| 優先級 | 工作 | 狀態／驗收 |
|---|---|---|
| 完成 | 重新查 Mobbin SaaS 與官網其他頁面 | Figma／Calendly 橫向卡片、Stripe／Eventbrite 現場照；公司、實習、通用組草稿原生讀回 |
| 完成 | 加寬留白、有人群的照片 Hero、錯落拼貼 | 原生四斷點讀回；共用 utility 不變 |
| 完成 | 五項內容改可滑動卡片 | 原生 scroll-snap；鍵盤焦點、aria-label、觸控操作 |
| 完成 | 新增 10 組 IX3、頁面 scope 與 reduced-motion | 全部建立並讀回，定義已存檔 |
| 完成 | 保留真實照片、通用議程、北中南、實體活動與開頭無 CTA | 讀回文字、資產及元件 |
| 完成 | 五寬度與 reduced-motion 本機對照驗證 | 檢查、截圖與限制記於 design-review |
| 完成 | Designer 連線、桌機及約 390px 手機原生 snapshot | 已進入 `/meetup`，修正照片牆分欄與標題換行；五區手機目視通過 |
| 完成 | 確認使用者已進入手機 Preview | MCP mode 回報 preview，再取得四區 snapshot；可見內容完整 |
| 完成 | 簡潔版：玻璃 Hero＋滑動故事卡（2026-12-09 晚） | staging 兩次讀回，三種寬度無溢出、無錯誤；手機問題已修 |
| 完成 | 全新設計：照片 Hero＋團隊格線＋鎖屏堆疊卡（2026-12-09 最終） | 用 Tier A／B 元件；staging 三次讀回，三種寬度無溢出、無錯誤；四個問題已修 |
| 完成 | 使用者文案、瑞士切卡、便當格照片、拼貼字型 Hero（2026-12-09 夜） | staging 多次讀回，三種寬度無溢出、無錯誤；回頂箭頭可用 |
| 完成 | 第 10 款拱形層 Hero＋第二版文案（2026-12-10） | staging 兩次讀回，三種寬度無溢出、無錯誤；CTA 確定連 LINE |
| 完成 | 花瓣扇形 Hero＋第三版文案（2026-12-10 晚） | staging 兩次讀回，四種寬度無溢出、無錯誤；顆粒接縫已修 |
| 完成 | 下方區塊 B 版（左右交錯＋花瓣細線標記）＋Hero 改 #00b2c0（2026-12-10 深夜） | staging 三次讀回，四種寬度無溢出、無錯誤；換行已修，320 寬 H2 保底斷行先接受 |
| 完成 | 滿版 Hero＋開場鎖捲動動畫（2026-12-10 稍晚） | staging 讀回：九種尺寸滿版無溢出；開場中滾輪與觸控被擋、結束後可捲；reduced-motion 與 #next 不鎖 |
| 完成 | Hero 品牌色顆粒光＋花瓣放慢（2026-12-10 最後一輪） | staging 兩次讀回：花瓣無接縫、七種尺寸無溢出、鎖捲動約 3.4～3.6 秒放開；文字對比比原本好 |
| 完成 | 刪除 02、05 eyebrow 上方的花瓣細線標記（2026-12-10 最後） | staging 讀回：0 個標記、三種寬度無溢出、無錯誤 |
| 完成 | 整頁連續漸層＋動畫加多加細（2026-12-10） | staging 讀回：手機與桌機各段底色連成一片；新增進場與 15 組捲動視差結束狀態正確；無溢出、無錯誤；Hero 版面不變、對比提高、鎖捲動正常 |
| 完成 | 從 Drive 換 03 IoT 廠商照、便當格智齡人員照與直式頒獎照（2026-12-10） | 改用 DSC_1757、DSC_1340、DSC_1800；staging 讀回三張載入、alt 正確、無溢出、無錯誤；使用者如想換 QSHION 攤位或其他候選，見 photo-manifest |
| P0 | 使用者用手機實機看開場動畫與鎖捲動 | 特別是 iOS Safari 的花瓣 3D 翻起、毛玻璃與顆粒；鎖住時間（約 3.5 秒動畫＋載入時間）是否太長 |
| P0 | 使用者確認 B 版與青色 Hero | 白字在青色 Hero 上仍低於 AA（2026-12-10 最新：副標桌機約 2.9:1、手機約 3.6:1）；05 大合照與便當格重複，可換照片 |
| P0 | 手機實機滑動與動畫驗收 | 已請使用者回報實際播放；snapshot 不提供時序／手勢證據，不能以靜態截圖代替。2026-12-10 新增的捲動視差與流動光要在實機看是否順、會不會太多 |
| P0 | 印刷前確認 `/meetup` 與 QR UTM | 卡片印製後不應改網址 |
| P1 | 明確取得 Publish 授權後，先 staging 再 production 驗證 | staging 已發布並讀回（2026-12-09）；production 待使用者授權，發布前需取消 Draft 並決定是否加入 sitemap |
| P2 | 清理已無元素使用的舊 meetup class | 先對照 Slater selector 清單；B 版後新增 `meetup_stack`、`meetup_purpose-text`、`meetup_stack-cut`、`meetup_stack-cut-fill`、`product-scroll-card_*` 的 meetup combo；刪標記後新增 `meetup_petal-mark`、`meetup_petal-mark-leaf`；`custom-code/jubo-motion.css` 仍針對 `.product-scroll-card_item`（本頁已不用） |
| P2 | 如需 noindex，再決定頁面 head 設定 | 目前只有排除 sitemap |

使用者已指示繼續完成，這次落地不再重問相同設計方向；發布另需明確授權。
