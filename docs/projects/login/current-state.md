# 系統登入頁現況

文件整理日期：2026-10-13；本輪未讀回 Webflow。

原 PR #10 已合併；保留登入頁與 Navbar 入口修正紀錄，文件是帶日期的來源證據。

頁面範圍：`/login`。

詳細歷史與數值見 [專案入口](README.md)，發生差異時先即時讀回再更新，不從舊段落復原網站。

## 2026-12-29 「智齡資源」bento（取代「教學與活動」）

- 住宿型卡片沒有登入按鈕，只有洽 Line 顧問群組／客戶經理的文字。原因：舊架構下每家客戶的登入網址不同（Terris，2026-12-28）。
- 正式站沒有這個區塊。staging 於 2026-12-29 03:59 UTC 被發布（非本工作階段操作），已有這個區塊；三三分享會按鈕「觀看影片」與下方的卡片縮短**只在 Designer**。
- 設計依據：三個方案頁的 `section_solutions-bento`（「智齡夥伴專屬權益」）。沿用 `bento_title`、`gradient-bg is-bento-color-1/2`、官方玻璃按鈕與同一組圖示。整張卡片可點，hover 時卡片微抬、按鈕文字與箭頭跟著動。

| 卡片 | 連到（page 連結） | element id | `data-content-id` |
|---|---|---|---|
| 系統教學報名 | `/resources/training` | `4777fd70-9851-896d-bf43-dcf5d54b3acb` | `training` |
| 三三分享會 | `/resources/jubo-33-live-stream` | `4777fd70-9851-896d-bf43-dcf5d54b3b05` | `monthly_sharing` |

- 區塊根元素：`4777fd70-9851-896d-bf43-dcf5d54b3b07`，位於 `container-large` 內、`login-hub_grid` 之後。
- 新 class：`login-hub_bento-wrapper`、`-heading`、`-grid`、`-card`、`-top`、`-title`、`-icons`、`-icon`、`-ring`、`-hand`、`-live`、`-pulse`、`-bottom`、`-text`。沒有改共用 Component、utility 或 Variable。舊的 `login-hub_resource-*` class 已移除。
- IX3 循環動畫（限本頁，離開畫面暫停，`prefers-reduced-motion` 不播放）：
  - `i-e3db0d32` Login Resources · Clock hand loop：時鐘指針 12 秒轉一圈。
  - `i-a5c9cd14` Login Resources · Live pulse loop：YouTube 圖示外圈每 3.2 秒擴散一次。
- 追蹤：沿用全站事件程式的宣告屬性，送出 `content_cta_click`，`cta_location=login_resources`（與舊版相同）。

## 2026-12-29 系統卡片縮短（Designer，未發布）

目的：讓使用者在第一個畫面就看到下面還有「智齡資源」。1440×900 時，標題位置由 1192px 移到 798px，卡片高度由 542px 變 292px。只改本頁專用 class：

| class | 原值 | 新值 |
|---|---|---|
| `login-hub_hero-wrap` | 上下 margin 未設 | `-6rem`／`-1.5rem`（平板以下 0） |
| `card-wrapper is-login-hub` | 直向 flex、`min-height 25rem`、gap `2rem`（small `1.5rem`、tiny `1.25rem`）、下 padding `2rem` | 橫向換行、`min-height 0`、gap `0.75rem`／`1.25rem`（tiny 列距 `1rem`）、下 padding `1.75rem` |
| `login-hub_card-visual` | `aspect-ratio 16 / 10` | 高 `8.5rem`；medium `12rem`、small 以下 `9rem` |
| `login-hub_icon-row` | 下 margin `1.5rem` | `0`（圖示與標題同一列） |
| `login-hub_card-content` | — | `flex 1 1 0%`、`min-width 0` |
| `login-hub_card-action` | — | `width 100%` |
| `login-hub_bento-wrapper` | 上 margin `4rem`／medium `3rem` | `2.5rem` |

回退時把上表改回原值。
