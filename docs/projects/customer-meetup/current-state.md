# 現況

**2026-12-10 最新：網址與分享資訊定案、05 改品牌漸層＋玻璃卡片（見下方「05 品牌漸層＋玻璃卡片」「網址、名稱與分享資訊」）。網址被另一個工具改成 `/resources/customer-event`，使用者要拿去做 QR，之後不再改；頁面名稱、SEO、分享標題與縮圖已更新。05 拿掉玻璃花，改成品牌色漸層加六張裁切的玻璃卡片；H2 改「一起共襄盛舉」，按鈕改回「加入智齡 LINE 官方帳號」。staging 與 production 已發布讀回（production 2026-12-10 08:25:06 GMT，整站發布）。前一輪：05 玻璃花綻放＋文案收尾（見下方「05 玻璃花與文案收尾」）。使用者要求：最後的 CTA 改成「一起共襄盛舉」、05 和開頭同風格但換個設計、03 卡片的 01～04 編號刪掉只留標題、05 花瓣拿掉毛玻璃、開場鎖捲動最多約 3 秒。05 的七片半扇（複製 Hero）換成十二片玻璃花瓣圍成的整朵花，進場時花瓣由中心一片片長出、整朵花轉正，花瓣沒有 backdrop blur；按鈕文字「一起共襄盛舉」，第二段改「關注智齡官方 LINE，掌握下一場見面會消息。」；03 編號元素與 class 刪除，卡片只剩 Icon-! 與標題；開場鎖捲動上限 6 秒改 3 秒。staging 發布兩次讀回（第一次發現平板與手機花沒置中，修正後再發），production 未發布，頁面維持 Draft。前一輪：文案、標題規範與 05 邀請區（見下方「文案與標題規範」）。03 第 3 列改「IoT 合作廠商進駐」；Section Tag 拿掉編號，只留名稱；02～05 的 H2 改用官網 h2 標籤樣式（class 只有 `text-align-center`），重點詞用全站 `gradient-headline` 漸層；03 四個 H3 拿掉 class，用 h3 標籤樣式；照護夥伴全部改智齡夥伴；03 每張卡編號前加 Icon-! 元件（漸層驚嘆號），刪掉短線；05 不再放和 04 重複的大合照，改成像 Hero 的青色邀請區（藍底升起、光與顆粒、七片玻璃花瓣翻起、玻璃卡與標題「等你來見面會！」跳出），文案「關注智齡官方 LINE，一起共襄盛舉。」；刪除本頁已無元素使用的舊 class。staging 已發布讀回，production 未發布，頁面維持 Draft。前一輪：依使用者要求從 Drive 換三張照片：03 IoT 廠商改成使用者指定的 QSHION 攤位照（DSC_2920），便當格第 5 格智齡人員改成 DSC_1463（第一輪選的 DSC_1340 裡的同事已離職，不能用），第 2 格直式格子把裁太多的頒獎照換成 Jubo 扭蛋機直式照（見 [photo-manifest](photo-manifest.md)）。同日前一輪：整頁改成一條連續漸層、動畫加多加細（使用者說手機版看起來分割開來）。拿掉 03 灰底與 05 白底，Hero 底部加一層霧接到 02，02～05 每區一層淡青／藍／紫的流動光，捲動時緩緩位移；區塊標題改成 Tag 彈出＋H2 上浮，卡片內文字、編號與短線依序進場，照片框與相簿照片有捲動視差，Hero 文字捲出時上移淡出。見下方「連續漸層背景」與 IX3。之前：Hero 改成滿版、剛好一個螢幕高（`100svh`）、內容置中，開場時暫停捲動播完進場動畫（藍底由下往上進來 → Logo 與五字跳出 → 七片玻璃花瓣由左到右一片片翻上來），之後才能往下滑（使用者指定，手機與桌機相同）。同日最後一輪：「客戶見面會」後方的光改成 Jubo 品牌色（藍、紫、淡青）漸層，整個 Hero 疊一層細顆粒，像官網背景那樣有質感；花瓣翻起放慢（每片 1.4 秒、間隔 0.16 秒）。Hero 第 04 款「花瓣扇形」底色是 Jubo 主色 #00b2c0；下方 02、03、05 照使用者選的 B 方向「左右交錯＋花瓣細線標記」重排：照片與白色毛玻璃卡左右交錯、卡片壓住照片邊緣，03 四項改成左右輪流的四列，02 標題與 05 卡片上方原本各有一個小花瓣細線標記，2026-12-10 最後使用者說品牌沒有這個圖案，已刪除。已建在 Designer，staging 已發布讀回；production 未發布，頁面維持 Draft。04 便當格不變。**

- Site ID `69ec2b02daa2e79f1da8772a`；Page ID `6b17af538b547212ee505c1b`；網址 `/resources/customer-event`（parent folder `6a029bfad88e65b84b9a8e10`；2026-12-10 由另一個工具從 `/meetup` 改過來，之後不再改）。頁面名稱「智齡客戶見面會」。
- 2026-12-10 起頁面已取消 Draft（使用者授權上正式站）。2026-12-14 依使用者要求在 Designer 打開收錄（`includeInSitemap: true`，讀回），**尚未發布**，正式站仍是排除 sitemap、`robots: noindex`（見 deployment「2026-12-14」）。staging 與 production 已發布讀回（production 2026-12-10 08:25:06 GMT，使用者確認整站發布；見 deployment）。
- 沒有修改共用 Component、utility、Variables、Slater 或 GA4 hooks；共用 class 只加本頁 combo。`data-meetup-line-slot` 保留在 `meetup_cta-wrap`。
- 頁面設定 Before `</body>` 有一段開場鎖捲動程式（[原始碼](../../../custom-code/meetup/intro-scroll-lock.html)，2026-12-10 新增，讀回與 repo 一致）：IX3 做不到暫停 Lenis，所以用頁面層 JS；以最後一片花瓣的 `data-meetup-intro="last"` 為鉤子。花瓣放慢後，保底上限由 4.5 秒改 6 秒（同日最後一輪，讀回一致）；05 玻璃花這輪依使用者要求改成最多鎖 3 秒（從程式執行、頁面出現時起算），慢速網路下動畫還沒播完也會放開、動畫繼續播（讀回與 repo 一致）。
- 使用者要求：不要 header，最底放和 JP 頁一樣的回到頂端箭頭。2026-12-10 使用者改為要加 Footer（「至少讓他們有個地方可以離開」），Header 仍不加，讓 Hero 乾淨。
- 2026-12-10（已整站發布，production 2026-12-10 09:38:59 GMT（www／apex），已讀回）：共用 Footer 實例 `7d1820e9-c27b-ae06-0e9b-e90243ad4e26` 放在 `main-wrapper` 內、內容包 `d7e20acb-…ed09` 之後（同 `/resources/jubo-33-live-stream` 的位置），回頂箭頭留在 Footer 上方。Footer「資源」加了「客戶見面會」，長照專業成長頁「客戶見面會」列加了「了解更多客戶見面會」按鈕；不進導覽列（一度加到 Navbar，使用者說不要，已還原）。細節見 [導覽現況](../navigation/current-state.md)。

## Section Flow

| # | Section | 內容 |
|---|---|---|
| 01 | `section_meetup-cover`（`#page-top`） | 花瓣扇形 Hero（見下） |
| 02 | `section_meetup-team` | Section Tag「活動初衷」、H2「與**智齡夥伴**一起成長」（粗體＝`gradient-headline` 漸層）；左團隊合照、右側玻璃卡壓住照片右緣，兩段文字（第一段放大加深）「我們相信，好的產品來自對照護場域的理解，也來自每一位夥伴的真實回饋。」「每年春秋兩季，智齡走訪北、中、南，與各地的智齡夥伴面對面交流，分享產品新知、傾聽使用需求，讓產品與服務持續進步。」 |
| 03 | `section_meetup-experience` | Section Tag「活動內容」、H2「**掌握最新產品資訊，**／拓展照護專業與交流機會」；四列左右交錯的照片＋玻璃卡（01、03 照片在左，02、04 照片在右；編號前是 Icon-! 漸層驚嘆號），下方小字「實際活動內容及積分認列依各場次公告為準。」（`meetup_stack-note`） |
| 04 | `section_meetup-photos` | Section Tag「活動回顧」、H2「與智齡夥伴相聚的**每一刻**」、說明「一起學習、交流、分享，回顧歷屆客戶見面會的精彩時刻。」；六張照片便當格 |
| 05 | `section_meetup-next`（`#next`） | 邀請區 `meetup_invite`：品牌色漸層 `meetup_invite-gradient`＋顆粒，六張裁切的玻璃卡片 `meetup_invite-tile` 分前後兩層，中間白色玻璃卡：Section Tag「最新活動資訊」、H2「一起**共襄盛舉**」、兩段說明「每年春秋，從北到南，期待與你相聚。」「關注智齡官方 LINE，掌握下一場見面會消息。」、CTA Button「加入智齡 LINE 官方帳號」（LINE https://lin.ee/Clf7lXr，新分頁） |
| — | `section_meetup-to-top` | JP 頁同款玻璃箭頭，連 `#page-top` |
| — | Footer（共用元件） | 2026-12-10 加入（已發布到正式站），在內容包之後；深色底是 Footer 本身，頁面區塊仍無深色底 |

已刪除：masthead（Logo＋回到官網）、Hero 照片與 CTA、事實卡、團隊角色卡、底部公告管道與署名、空的 `section_meetup-welcome`；2026-12-10 再刪拼貼 Hero 的三片玻璃板、長條 2–5、「jubo.」文字、直書小字、Purpose 第三段 `is-emphasis`、第五張卡；同日改花瓣 Hero 時再刪五道拱形、長條 `is-1`、光暈 `is-2`／`is-3`、SVG 顆粒 HtmlEmbed（顆粒的 soft-light 混色會在毛玻璃花瓣上切出一條直線接縫）；改 B 版時刪除整個 `product-scroll-card_list`（四張瑞士切卡的外殼、漸層帶 `meetup_stack-cut`、卡片內 01–04 Section Tag 實例），照片、H3、說明移進新列。

## 連續漸層背景（2026-12-10）

使用者說手機版「分割開來」。原因是五段底色輪流換：Hero 青底在底部硬切、02 透明、03 自己一塊灰底加漸層、04 透明、05 白底。

- 拿掉：`section_meetup-experience` 的灰底變數與三層 radial-gradient、`section_meetup-next` 的白底變數、`meetup_hero-wash` 往下加深的漸層。
- 02～05 四個區塊：`position: relative`＋`isolation: isolate`。頁面有兩個全站固定背景 `.home-gradient-bg`（z-index −1），後面那個會蓋住區塊裡任何 z-index −1 的圖層；區塊自成堆疊後，流動光才會在區塊內容後面、固定背景前面。
- 流動光 `meetup_flow`（`aria-hidden`，每區第一個子元素，absolute、left／right／top 0、z-index −1、不接收滑鼠）：只往下延伸（往上延伸會把前一區的內容染色），radial 光斑的範圍都在元素內，不會出現切邊。

| combo | 往下延伸 | 內容 |
|---|---|---|
| `is-team` | bottom −20% | 頂端 12% 內由霧的顏色 `rgb(232,250,251)` 漸淡到 32% 透明（接 Hero 的霧）；右下紫、左側淡青柔光 |
| `is-exp` | bottom −6% | 左上、左下淡青，右中藍、右下紫，四團柔光左右交錯 |
| `is-photos` | bottom −10% | 右上紫、左下淡青 |
| `is-next` | 0 | 青、紫、淡青三團 |

- 03、04、05 的流動光捲動時位移 80→−80px（02 不動，因為頂端那段要和 Hero 的霧對齊）。

## 花瓣扇形 Hero（晶透示意第 04 款）

使用者看過五款晶透 Hero 動態示意後選第 04 款（參考 ColorOS 12 花瓣），並要求 Logo 置中放在標題正上方、文字全部置中。2026-12-10 稍晚使用者再要求：手機與桌機都改滿版、不用卡片，打開頁面第一眼就是整個 Hero、置中，開場時鎖住，藍底先進來、文字跳出、玻璃花瓣一片一片翻上來，再往下滑。

- 結構：面板 `meetup_hero-panel` 直接放在 `section_meetup-cover`（`#page-top`）底下；原本包在外面的 `padding-global`、`container-large`、`hero_component`（空的）已刪除。
- 滿版：面板沒有圓角、寬 100%、`min-height: 100svh`（手機以瀏覽器工具列展開時的可視高度計），`justify-content: center`；上下內距桌機 2rem／10rem、手機 2rem／6rem，讓文字群比正中略高 2～4rem（視覺中心），花瓣扇才不會壓到副標。
- 藍底層 `meetup_hero-wash`（`aria-hidden`，面板第一個子元素，absolute 滿版、z-index −1）：變數 `primary/accent`（#00b2c0）＋一條只在文字高度壓暗的漸層 `linear-gradient(180deg, rgba(11,111,120,0) 28%, rgba(11,111,120,0.26) 56%, rgba(11,111,120,0) 82%)`（2026-12-10 連續漸層這輪改；原本是往下加深到底的 `rgba(11,111,120,0.32)`，會讓 Hero 底部變暗、接不上下方）。底色從面板移到這一層，開場動畫才能讓藍底由下往上升起；面板本身透明。
- 花瓣扇位置：桌機 bottom 由 −30% 改 −42%（高 76% 不變），手機維持 bottom −16%、高 56%。
- 品牌色漸層光（2026-12-10 最後一輪，使用者覺得原本的光不好看）：`meetup_hero-glow.is-1` 由圓形淡青光暈改成橫跨整個 Hero 的漸層：左上藍 `rgba(59,88,255,0.6)`、右上紫 `rgba(177,93,255,0.5)`（#b15dff）、下方花瓣後面淡青 `rgba(157,248,255,0.75)`（#9df8ff）、頂端一點白光，blur 36px（手機 28px）。位置：桌機 left／right −5%、top 2%、高 80%；手機 left／right −40%、top 18%、高 60%（原本的光在手機上幾乎看不到）。拿掉 CSS 不透明度 0.45，強弱改由漸層 alpha 控制（IX 淡入會把不透明度寫成 1）。顏色取自 Jubo 漸層變數（`gradient/light-teal`、藍、紫、announce bar 紫）；MCP 會吃掉漸層裡的 `var()`，所以寫色碼。
- 顆粒層 `meetup_hero-grain`（同輪）：放在光暈後面、花瓣扇前面，absolute 滿版、z-index 0、不接收滑鼠；背景是 Webflow 資產 `meetup-hero-grain.webp`（asset `6b1a0bbd5f0ad39742e87521`，200×200 灰階雜訊平鋪，alpha 30，39 KB），每格 12.5rem。沒有混色模式，所以不會再出現之前 soft-light 混色在毛玻璃花瓣上切出直線接縫的問題（staging 放大截圖確認無接縫）；花瓣的 backdrop blur 會把後面的顆粒抹平，花瓣本身是乾淨的。
- 文字對比（同輪 staging 量測，背景取中位數）：第一版漸層把淡青亮斑放在副標正後方，副標只有約 2.1:1；改把亮斑移到花瓣後面、藍紫加深後，桌機副標約 2.8:1、標題 3.6:1、Logo 3.5:1，手機副標 3.3:1、標題 3.8:1，都比原本純 #00b2c0 底（約 2.6:1）好，但副標仍低於 WCAG AA。

- （滿版前的卡片版，已取代）面板內容靠上、桌機 46rem 高、手機 34rem、圓角卡片；底色後來改 #00b2c0（使用者指定，取代原本的藍色漸層），現在移到 `meetup_hero-wash`。
- 裝飾層 `meetup_hero-art`（`aria-hidden`）：光暈 `meetup_hero-glow.is-1`（現在是上面的品牌色漸層；原本是變數 `gradient/light-teal` #9df8ff、0.45、寬 60%、left 20%、top −40% 的圓形光暈）、顆粒 `meetup_hero-grain`；花瓣扇 `meetup_hero-fan`（貼底、桌機高 76%／bottom −30%，手機高 56%／bottom −16%，旋轉中心在底部中央）內含七片 `meetup_hero-petal`（`is-1`～`is-7` 旋轉 −68°、−45°、−22°、0°、22°、45°、68°）。花瓣：橢圓（50% 圓角）、白色 1px 半透明邊、由下往上的白→淡青漸層（`rgba(157,248,255,0.4)`）、`backdrop-filter: blur(6px)`、內陰影；桌機寬 24%、手機寬 40%。
- Logo `meetup_hero-logo`：HtmlEmbed 內嵌官網 header Logo 的英文字標部分（Jubo 四個 path，viewBox 0 0 110 29，`fill: currentColor`、`aria-label="Jubo"`），白色變數；改為文件流內、置中在 H1 正上方，下方間距 1.75rem（手機 1.25rem）；寬度桌機 12rem、平板 9.5rem、手機 7rem。
- H1 `meetup_hero-type`：flex 置中，五個 span `meetup_hero-char`，白色變數、字重 500、桌機 7.5rem、平板 6rem、手機 3.5rem、≤479px 3.25rem；讀取文字仍是「客戶見面會」。
- 副標 `meetup_hero-note.is-sub`：兩個 `meetup_hero-subline` inline-block span「一期一會，」「專屬智齡夥伴的交流時光。」，桌機一行，360px 在逗號後換行；1.25rem、字距 0.2em（手機 1rem、0.12em）。
- 文字外框 `meetup_hero-copy`（2026-12-10 連續漸層這輪新增）：Logo、H1、副標移進這個 flex 直排置中、寬 100%、z-index 2 的外框，捲出時一起上移淡出；七種尺寸讀回 Logo、副標、花瓣位置與移入前完全相同。
- 底部霧 `meetup_hero-mist`（同輪新增，`aria-hidden`）：absolute 貼底、桌機高 20%、手機 24%，z-index 1（花瓣之上、文字之下），`linear-gradient(180deg, rgba(214,246,248,0) 0%, rgba(214,246,248,0.55) 45%, rgba(226,249,250,0.92) 80%, rgb(232,250,251) 100%)`，`transform-origin: 50% 100%`。花瓣下緣淡進霧裡，Hero 底邊和 02 頂端是同一個顏色。
- 文字對比（同輪，背景平均）：桌機副標 2.94:1、標題 3.66:1、Logo 3.56:1；手機副標 3.57:1、標題 3.81:1。比上一輪好，副標仍低於 WCAG AA。
- 白字只在面板內的漸層上；區塊本身不是深色。
- 滿版 staging 讀回（2026-12-10 稍晚）：1920×1080、1440×900、1280×720、991×800、768×1024、390×844、375×667、360×740、320×568 面板都等於視窗高、無水平溢出；花瓣最高點都在副標下方（1440：副標底 521、花瓣頂 579；1280×720：431／457；375×667：377／399；320×568：342／340，幾乎貼齊）。
- 卡片版 staging 讀回（2026-12-10）：面板 1312×736，Logo 192×51 置中於 x=624，H1 120px，副標一行 408px，最高的花瓣頂端 y=443、在副標下方；390 寬：Logo 112×30、H1 52px、副標一行；七片花瓣動畫結束都停在設定角度、不透明度 1。

## 下方區塊（B：左右交錯＋花瓣細線標記，標記已刪除）

使用者看過 A／B／C 三種簡化方向後選 B。原則：一張照片只放一張玻璃卡；線條只當點綴（原本 03 編號旁有短線、02 與 05 有花瓣細線標記，2026-12-10 都已刪除；03 編號前改放 Icon-! 漸層驚嘆號）。

- 玻璃卡 `meetup_glass`：白色 80%→92% 漸層、`backdrop-filter: blur(20px) saturate(1.3)`、1px 白邊、1.5rem 圓角（手機 1.25rem）、`rgba(20,33,61,0.35)` 下方陰影＋上緣內光；文字靠左。
- 02：`meetup_team-grid` 改 1.25fr／1fr（平板 1.15fr／1fr、手機一欄）、垂直置中、無間距；照片 `img-mask.is-meetup-team` 比例 5/4.2（手機 4/3.3）；文字區改 `meetup_glass.is-purpose`，左邊距 −8rem 壓住照片（平板 −5rem；手機改在照片下方往上疊 2.75rem、左右縮 0.75rem）。第一段 `meetup_purpose-p.is-lead`（1.5rem、字重 500、黑色變數、只在逗號後換行），第二段 1.0625rem。
- 03：`meetup_rows`（直向、間距 3.5rem，手機 2.25rem）內四個 `meetup_row`，02、04 加 `is-flip`（`row-reverse`）。照片 `img-mask.is-meetup-stack` 寬 64%、比例 16/10.4（平板寬 60%；手機 100%、4/3）；玻璃卡 `meetup_glass.is-row` 寬 42%、左邊距 −6% 壓住照片（翻轉列用 `is-row.is-flip` 改右邊距 −6%；平板寬 46%、壓 10%；手機在照片下方往上疊 2.5rem）。卡內：`meetup_row-no`（只剩 Icon-! 元件實例；原本數字旁的 `primary/accent` 1px 短線、深青 `jubo-digital/deep-teal` 數字 `meetup_row-no-text` 都在 2026-12-10 刪除）、H3（2026-12-10 起無 class，用官網 h3 標籤樣式：桌機 2rem、≤479 1.5rem、字重 400；原本是 `meetup_stack-h3` 1.5rem／500）、說明 `meetup_stack-text`（1rem）。
- 05（2026-12-10 改成邀請區，見下方「文案與標題規範」）：容器 `container-large` 內只有 `meetup_invite`。原本的 `meetup_next-grid`（玻璃卡壓住右側全體大合照）、照片 `img-mask.is-meetup-next`、標題 class `meetup_next-title` 已刪除。玻璃卡 `meetup_glass.is-next` 改置中、寬 100%、最大 38rem、文字置中，拿掉右邊距 −8rem 與平板、手機的覆寫；`meetup_cta-wrap` 改置中。LINE 按鈕與 `data-meetup-line-slot` 不變。
- （已刪除）花瓣細線標記 `meetup_petal-mark`（92×40px，手機 76×33px，`aria-hidden`）：五片 1px 青色橢圓 `meetup_petal-mark-leaf` `is-1`～`is-5`，以底部中央為軸旋轉 −60°、−30°、0°、30°、60°，呼應 Hero 花瓣；一個在 02 Section Tag 上方，一個（`is-next`）在 05 卡片上方。2026-12-10 最後使用者說「eyebrow 上面那個圖案要刪掉，我們沒有那個」，兩個標記與它們的進場動作都已刪除；class 保留未刪。
- （2026-12-10 已改）區塊標題原本用本頁 class `meetup_section-h2`（`word-break: keep-all`、手機 2.25rem／1.625rem）；現在改用官網 h2 標籤樣式，class 已刪除，見下方。

## 文案與標題規範（2026-12-10）

使用者要求：eyebrow 不要編號；標題要用 GitHub 上已規範好的 headline 樣式與 class，刪掉不必要的標題 class；部分內容用漸層強調；照護夥伴改智齡夥伴；03 卡片加漸層驚嘆號 icon、刪掉短線；05 不要再放和 04 一樣的大合照，改成像 Hero 的動畫邀請區。

- Section Tag（eyebrow）：四個實例的文字 prop 改成「活動初衷」「活動內容」「活動回顧」「最新活動資訊」，元件本身不動。
- H2：依[核心結構與版面](../../standards/核心結構與版面.md)與 Client-First，標題不另加字級 class，直接用全站 h2 標籤樣式（3.8rem，≤991 3rem，≤767 2.75rem，≤479 2rem；字重 300、行高 120%），class 只有全站 utility `text-align-center`（置中＋`text-wrap: balance`）。重點詞包一層全站 `gradient-headline` span（主色青 → announce bar 紫），照首頁 home-notes 的做法。
- 換行：中文標題在手機會把最後一兩個字擠到下一行（390 寬時 03 標題剩一個「會」）。全站 `text-style-nowrap` 在 ≤767 會改回 `normal`，用不上；所以新增本頁 class `meetup_phrase`（只有 `display: inline-block`），把每個詞組包起來，只在詞組之間換行。Webflow 對同一元素套兩個 class 會當成 combo，所以漸層 span 外面再包一層 `meetup_phrase`。03 標題第一句後有一個 `br`。
- 實測換行（staging）：360 以上每行都在詞組之間斷開（390：「掌握最新產品資訊，」「拓展照護專業」「與交流機會」；414 以上兩行）；320 寬時漸層詞組「掌握最新產品資訊，」比螢幕寬，只能在詞組內斷成「掌握最新產」「品資訊，」，其他標題都正常。
- H3：03 四個 H3 拿掉 `meetup_stack-h3`，用 h3 標籤樣式。
- 03 icon：每張卡的 `meetup_row-no` 最前面放一個 Icon-! 元件實例（`3a1201c4-7a7b-97c6-cb1c-9ef65673a4ac`，元件內是漸層驚嘆號 HtmlEmbed，量到桌機 48px、手機 40px），刪除四條 `meetup_row-no-line`。編號 01～04 這輪先保留，05 玻璃花那輪依使用者要求刪除。
- 照護夥伴 → 智齡夥伴：02 H2、02 第二段、03 第 3 列照片 alt、便當格第 3、5 格 alt。使用者語音輸入的「置頂夥伴」解讀為「智齡夥伴」。
- 05 邀請區 `meetup_invite`（本頁新 class）：relative、flex 直排置中、`overflow: clip`、`isolation: isolate`、最小高度 42rem（手機 36rem）、內距 6rem 2rem 13rem（手機 3.5rem 1rem 10rem；05 玻璃花那輪改 6rem 2rem 6rem，手機 6.5rem 1rem）、圓角 2.5rem（手機 1.5rem）、陰影 `0 40px 80px -40px rgba(0,120,140,0.45)`。裡面沿用 Hero 的 class：藍底 `meetup_hero-wash`、裝飾層 `meetup_hero-art`（光 `meetup_hero-glow.is-1`、顆粒 `meetup_hero-grain`、花瓣扇 `meetup_hero-fan` 與七片 `meetup_hero-petal`，05 玻璃花那輪換成 `meetup_invite-bloom`），裝飾都 `aria-hidden`；最上層是玻璃卡 `meetup_glass.is-next`。白色玻璃卡在青色底上，文字是黑色，區塊本身不是深色。
- 05 文案：H2「下一次，我們現場見！」改「等你來見面會！」，第二段「關注智齡官方 LINE，不錯過下一次見面會。」改「關注智齡官方 LINE，一起共襄盛舉。」；按鈕文字「加入智齡 LINE 官方帳號」沒改（05 玻璃花那輪改了，見下節）。

## 05 品牌漸層＋玻璃卡片（2026-12-10）

使用者：「標題是一起共襄盛舉，按鈕改回加 LINE 原來的字。背景不是很好，再改一下，一些 gradient 跟玻璃的卡片，不需要一定用同樣的形狀。」

- H2（`d7e20acb-...ece9`）：「一起」＋`gradient-headline` 漸層「共襄盛舉」（詞組 span `40003add` 內），刪除「！」span。
- CTA Button 實例 `fb69318c-5822-a601-4d0c-e48fe70bf9e9` 的 Text prop 改回「加入智齡 LINE 官方帳號」，連結不變。全站按鈕的逐字動畫（`data-button-animate-chars`）會把空白吃掉，畫面看起來是「加入智齡LINE官方帳號」，改版前就是這樣，不是這輪造成。
- 漸層 `meetup_invite-gradient`（本頁新 class，`aria-hidden` 元素 `54244a20`，放在 art 前）：absolute、inset 0、z-index −1、不接收滑鼠；背景三團 radial（左上淡青 #9df8ff 90%、中間白 40%、右下紫 #b15dff 60%）疊在 125° 線性漸層 #00b2c0 → #3b58ff（62%）→ #b15dff 上。MCP 寫入漸層時會丟掉 `var()`，所以用色碼，色值都是 Jubo 品牌色。
- 玻璃卡片 `meetup_invite-tile`（本頁新 class）：absolute、1px 白 70% 邊、圓角 2rem（手機 1.5rem）、白 55% → 14% 的 135° 漸層、柔和陰影加上緣內光；不用 backdrop blur（後面是平的漸層，模糊看不出差別，也比較省效能）。六個 combo 都只露出一部分，被面板邊緣裁掉：

| combo | 桌機 | 形狀／角度 | 767px 以下 |
|---|---|---|---|
| `is-1` | 左 −3%、上 −6%，20×13rem | 圓角卡 −10° | 左 −14%、上 −3%，12×8rem |
| `is-2` | 左 8%、下 −8%，15×15rem | 方塊 14° | 左 6%、下 −5%，8×8rem |
| `is-3` | 右 −4%、上 6%，17×11rem | 圓角卡 12° | 右 −16%、上 3%，11×7rem |
| `is-4` | 右 9%、下 −5%，11×11rem | 圓形 | 右 4%、下 −3%，6.5rem |
| `is-5` | 左 16%、上 40%，6×6rem | 小方塊 20°、圓角 1.25rem | 隱藏 |
| `is-6` | 右 15%、上 52%，13×3.5rem | 膠囊 −8° | 隱藏 |

- 結構：art（`aria-hidden`）裡有兩層 `meetup_invite-tiles`（absolute、inset 0、不接收滑鼠）：遠層 `90924cb9`（`is-4`～`is-6`）、近層 `f9a79053`（`is-1`～`is-3`），再來是原本的顆粒 `a1ead002`。捲動時近層 60→−60px、遠層 24→−24px（`i-16f87fe0`），有前後景深。手機只留上下兩排卡片，不壓到文字。
- `meetup_invite` 陰影改 `0 40px 80px -40px rgba(59,88,255,0.45)`（藍色）。
- 刪除：05 的藍底 `373810c9`、光 `f8ecd96b`、整朵花 `97460e83` 與十二片花瓣，以及 class `meetup_invite-bloom`、`meetup_invite-petal`（`is-1`～`is-12`）。Hero 的藍底、光、花瓣照舊。
- 先在 staging 注入三種原型看過桌機與手機：A 淡色極光＋扇形卡堆（顆粒在淺底上太雜）、B 品牌漸層＋裁切玻璃卡（採用）、C 淺色網格漸層＋大面板。

## 網址、名稱與分享資訊（2026-12-10）

使用者請 ChatGPT 把網址改到 resources 底下，接著要做 QR 給設計師，所以網址之後不再改。使用者說「client events」，實際讀回的 slug 是 `customer-event`。

- 正式網址：`https://www.jubo-health.com/resources/customer-event`；canonical 也是這個。QR 建議加 UTM：`https://www.jubo-health.com/resources/customer-event?utm_source=welcome-pack&utm_medium=qr`。舊的 `/meetup` 在 staging 已是 404（正式站從沒發布過 `/meetup`）。2026-12-10 正式站已上線，apex 301 到 www。
- 頁面名稱：「客戶見面會（Customer Event）」→「智齡客戶見面會」（同資料夾的頁面都用簡潔中文名，如「智齡三三分享會」）。
- SEO 標題：「智齡客戶見面會｜與智齡夥伴一起成長｜Jubo 智齡科技」。
- meta description：「每年春秋，智齡走訪北、中、南，與智齡夥伴面對面相聚：新產品與功能發表、長照專業與積分課程、IoT 合作廠商現場體驗，還有午茶交流與抽獎。關注智齡官方 LINE，掌握下一場見面會消息。」（全部取自頁面現有文案）
- 分享標題（og:title，不跟 SEO 同步）：「智齡客戶見面會｜一期一會，專屬智齡夥伴的交流時光」；分享說明：「新產品發表、長照專業與積分課程、IoT 設備現場體驗、午茶交流與抽獎。每年春秋，從北到南，期待與你相聚。」
- 分享縮圖：Hero 開場動畫結束後的畫面（Jubo Logo、「客戶見面會」、副標、玻璃花瓣），1200×630 JPG、121,842 bytes，資產 `6b1a5e9d96bfff748823e015`（`customer-event-og-1200x630.jpg`，alt「Jubo 智齡客戶見面會：一期一會，專屬智齡夥伴的交流時光」）。主體在中間，被裁成正方形時也不太會切到字。原本的縮圖是活動照片 WebP（`6b17c3fba41c56c74a67afc3`，資產保留）。
- 收錄設定：正式站仍排除 sitemap，頁面輸出 `<meta name="robots" content="noindex">`。2026-12-14 已用 `data_sitemap_tool` 在 Designer 打開收錄（`includeInSitemap: true`），下一次整站發布後 sitemap 會多這頁、noindex 會拿掉。

## 05 玻璃花與文案收尾（2026-12-10，花已被品牌漸層＋玻璃卡片取代）

使用者要求：最後的 CTA 改成「一起共襄盛舉」；05 跟開頭還是要有點不一樣，可以變換設計但同樣風格；03 的 01、02、03 不需要，直接刪掉只用標題；05 花瓣拿掉毛玻璃；開場鎖捲動最多約 3 秒。

- CTA：按鈕（CTA Button 元件實例 `fb69318c-5822-a601-4d0c-e48fe70bf9e9` 的 Text prop）由「加入智齡 LINE 官方帳號」改「一起共襄盛舉」，連結不變（https://lin.ee/Clf7lXr，新分頁）。第二段原本就是「關注智齡官方 LINE，一起共襄盛舉。」，按鈕再說一次會重複，所以第二段改成「關注智齡官方 LINE，掌握下一場見面會消息。」，保留「這顆按鈕是加 LINE」的提示。
- 05 玻璃花：Hero 是由下往上翻起的七片半扇，05 改成十二片花瓣圍成一整朵花，在玻璃卡後方置中。`meetup_invite-bloom`（本頁新 class）：absolute、left 50%、上下 0、margin 上下 auto、寬高 64rem、margin-left −32rem（手機 44rem、−22rem）、不接收滑鼠，放在 `meetup_hero-art`（`aria-hidden`）最後。花瓣 `meetup_invite-petal`（本頁新 class）：absolute、left 50%、bottom 50%、寬 8.5rem（手機 6rem）、高 50%、負 margin 置中、50% 圓角、白色 1px 半透明邊、由中心往外的淡白 → 淡青 → 白漸層、內陰影、`transform-origin: 50% 100%`（以花心為軸），沒有 backdrop-filter；combo `is-1`～`is-12` 依序旋轉 0°、30°、…、330°。
- 置中：第一次 staging 讀回發現平板與手機花偏右。花比容器寬時，`left: 0; right: 0; margin: auto` 會改成靠左對齊（CSS 規定水平方向負 margin 時從左邊算起），所以改成 `left: 50%` 加負一半寬度的 margin-left；第二次讀回四種寬度花心和面板中心偏移都是 0。
- 原本 05 的花瓣扇 `meetup_hero-fan`（`a1038663`）與七片 `meetup_hero-petal` 已刪除；Hero 自己的花瓣扇與這兩個 class 照舊使用。
- 03：四個編號元素（`04992f43`、`97491a51`、`9ef1a05b`、`6abe181d`）刪除，`meetup_row-no` 只剩 Icon-!，在標題上方；`meetup_row-no-text` class 已無元素使用，刪除（`custom-code/` 與 Slater selector 清單沒有引用）。
- `meetup_invite` 內距：桌機下方 13rem 改 6rem（花在中間，不用再替下方花瓣扇留空間），手機上下 6.5rem，讓手機上下都看得到花瓣。
- 開場鎖捲動：保底上限 6 秒改 3 秒，見上方。

| 列 | 標題 | 說明 | 照片 | 版面 |
|---|---|---|---|---|
| 01 | 新產品與功能發表 | 第一時間掌握智齡最新產品、系統功能與未來發展，並與產品團隊直接交流。 | 平板示範系統 | 照片左 |
| 02 | 長照專業與積分課程 | 邀請各領域專家分享產業趨勢與實務經驗，提升照護專業，同時累積長照積分。 | 專業主題分享 | 照片右 |
| 03 | IoT 合作廠商進駐 | 與智齡系統串接的 IoT 合作廠商現場設攤，你可以親手試用設備、了解如何與智齡系統搭配，並直接向廠商諮詢。 | IoT 廠商攤位：廠商拿照護床墊樣品向夥伴說明（DSC_2920，使用者指定，2026-12-10 換） | 照片左 |
| 04 | 夥伴交流與精彩活動 | 享用精心準備的午茶點心，與其他機構夥伴交流經驗，還有豐富的互動與抽獎活動。 | 午茶點心 | 照片右 |

文案照使用者 2026-12-10 第三版原樣；第 3 列 2026-12-10 依使用者要求由「智慧照護設備展示」改成「IoT 合作廠商進駐」，說明寫得更具體（現場設攤、親手試用、了解怎麼和智齡系統搭配）。

## Our Moments 便當格

`meetup_gallery`：桌機 4 欄、列高 15rem；平板列高 11rem；手機 2 欄、列高 10rem。`img-mask.is-meetup-gallery` 改 `aspect-ratio: auto`、高 100%。

| 順序 | 照片 | combo | 桌機 | 手機 |
|---|---|---|---|---|
| 1 | 全體大合照（新） | `is-feature` | 3 欄 × 2 列 | 2 欄 × 1 列 |
| 2 | Jubo 扭蛋機（直式，DSC_1800，2026-12-10 換掉裁切太多的頒獎照） | `is-tall` | 1 欄 × 2 列 | 1 × 1 |
| 3 | 主視覺牆前三人合照（新） | — | 1 × 1 | 1 × 1 |
| 4 | Jubo 麥克風方塊（新） | — | 1 × 1 | 1 × 1 |
| 5 | 智齡團隊成員笑著與智齡夥伴交談（DSC_1463，2026-12-10 換；DSC_1340 的同事已離職不能用） | — | 1 × 1 | 1 × 1 |
| 6 | 空會場 | `is-wide` | 1 × 1 | 2 欄 × 1 列 |

## Class

2026-12-10 05 品牌漸層＋玻璃卡片這輪：新增 `meetup_invite-gradient`、`meetup_invite-tiles`、`meetup_invite-tile`（combo `is-1`～`is-6`），本頁專用；修改 `meetup_invite`（陰影）；刪除 `meetup_invite-bloom`、`meetup_invite-petal`（含 `is-1`～`is-12`；刪除前元素已移除，`custom-code/` 與 Slater selector 清單沒有引用）。沒有修改任何全站 class 或共用元件。

2026-12-10 05 玻璃花這輪：新增 `meetup_invite-bloom`、`meetup_invite-petal`（combo `is-1`～`is-12`），本頁專用；修改 `meetup_invite`（內距）；刪除 `meetup_row-no-text`（刪除前頁面 0 個元素使用，`custom-code/` 與 Slater selector 清單沒有引用）。沒有修改任何全站 class 或共用元件。

2026-12-10 文案與標題規範這輪：新增 `meetup_invite`、`meetup_phrase`（本頁專用）。修改 `meetup_glass.is-next`（置中、寬 100%、最大 38rem，刪平板與手機覆寫）、`meetup_cta-wrap`（置中）。H2 改用全站 `text-align-center`＋`gradient-headline`，沒有修改任何全站 class。刪除本頁已無元素使用的 class（刪除前查過頁面 0 個元素使用，`custom-code/` 與 Slater selector 清單都沒有引用）：

- 標題：`meetup_section-h2`、`meetup_stack-h3`、`meetup_next-title`、`meetup_hero-h1`
- 舊 eyebrow 編號：`meetup_section-header`、`meetup_section-label`、`meetup_section-num`、`meetup_section-name`
- 這輪拿掉的元素：`meetup_next-grid`、`meetup_row-no-line`、`img-mask.is-meetup-next`（只刪 combo，共用 `img-mask` 不動）
- 舊 Hero：`meetup_hero-bg`、`meetup_hero-overlay`、`meetup_hero-button`、`meetup_hero-fact`、`meetup_hero-facts`、`meetup_hero-fact-label`、`meetup_hero-fact-value`、`meetup_hero-pills`、`meetup_hero-pane`、`meetup_hero-arch`、`meetup_hero-bar`、`meetup_hero-link`、`meetup_hero-actions`、`meetup_hero-p`、`meetup_hero-cta`
- 舊卡片：`meetup_glass-icon`、`meetup_glass-pill`、`meetup_glass-text`、`meetup_glass-title`、`meetup_stack-cut`、`meetup_stack-cut-fill`

[本機動態審稿](preview/index.html) 是更早一輪的重建，裡面還有這些 class 名稱，是歷史紀錄，不跟著改。

2026-12-10 連續漸層這輪新增（本頁專用）：`meetup_hero-copy`、`meetup_hero-mist`、`meetup_flow`（combo `is-team`、`is-exp`、`is-photos`、`is-next`）。修改：`section_meetup-team`、`section_meetup-photos`（加 isolation）、`section_meetup-experience`（拿掉底色與漸層，加 position relative、isolation）、`section_meetup-next`（拿掉底色，加 position relative、isolation）、`meetup_hero-wash`（漸層改成文字高度的壓暗帶）、`meetup_row-no-line`（`transform-origin: 0% 50%`，短線由左畫出）。元素：Hero 新增霧與文字外框（Logo、H1、副標移入）；02～05 各新增一個流動光。

2026-12-10 刪除花瓣細線標記後已無元素使用：`meetup_petal-mark`（`is-next`）、`meetup_petal-mark-leaf`（`is-1`～`is-5`）。class 本身未刪。

2026-12-10 最後一輪（品牌色顆粒光）：修改 `meetup_hero-glow.is-1`（桌機與手機的位置、尺寸、四層 radial-gradient、blur；拿掉圓角、aspect-ratio、底色變數與不透明度）。`meetup_hero-grain` 原本已無元素使用，這輪改成 WebP 顆粒平鋪（z-index 1→0，拿掉 opacity 0.16 與 soft-light 混色）並套到新元素上。新增資產 `meetup-hero-grain.webp`。base `meetup_hero-glow` 不動。

2026-12-10 稍晚滿版 Hero：新增 `meetup_hero-wash`；修改 `meetup_hero-panel`（拿掉圓角與底色、`min-height: 100svh`、置中、內距 2／10rem，手機 2／6rem，刪平板 padding-top 與手機 min-height）、`meetup_hero-fan`（桌機 bottom −42%）。元素：刪除 Hero 外層 `padding-global`／`container-large`／`hero_component`（class 本身不動）；最後一片花瓣加 `data-meetup-intro="last"`。

2026-12-10 B 版新增（本頁專用）：`meetup_glass`（combo `is-purpose`、`is-row`、`is-row.is-flip`、`is-next`）、`meetup_rows`、`meetup_row`（`is-flip`）、`meetup_row-no`、`meetup_row-no-text`、`meetup_row-no-line`、`meetup_petal-mark`（`is-next`）、`meetup_petal-mark-leaf`（`is-1`～`is-5`）、`meetup_purpose-p.is-lead`、`img-mask.is-meetup-next`。修改：`meetup_team-grid`、`img-mask.is-meetup-team`、`img-mask.is-meetup-stack`、`meetup_purpose-p`、`meetup_stack-h3`、`meetup_stack-text`、`meetup_next-grid`（拿掉白底卡片外框）、`meetup_next-title`、`meetup_stack-p`、`meetup_cta-wrap`、`meetup_section-h2`；Hero 的 `meetup_hero-panel`、`meetup_hero-glow.is-1`、`meetup_hero-petal` 改青色。改 B 版後已無元素使用：`meetup_purpose-text`、`meetup_stack`、`meetup_stack-cut`、`meetup_stack-cut-fill`，以及 `product-scroll-card_*` 的 `is-meetup-stack`／`is-stack-2`～`is-stack-4` combo（共用 base class 不動）。

2026-12-10 花瓣 Hero 新增（本頁專用）：`meetup_hero-fan`、`meetup_hero-petal`（`is-1`～`is-7`）。修改：`meetup_hero-panel` 底色改 180° 藍色漸層、內容靠上、上方留白 7／6／5rem；`meetup_hero-logo` 由左上角 absolute 改文件流內置中（刪 left／top，加 margin-bottom）；`meetup_hero-glow.is-1` 改到標題後方。改花瓣後已無元素使用：`meetup_hero-arch`（`is-1`～`is-5`）、`meetup_hero-bar`（全部）、`meetup_hero-glow` `is-2`／`is-3`、`meetup_hero-grain`（2026-12-10 最後一輪已重新使用）。

2026-12-10 新增（本頁專用）：`meetup_hero-arch`（`is-1`～`is-5`）、`meetup_hero-logo`、`meetup_hero-subline`、`meetup_stack-note`。2026-12-10 修改：`meetup_hero-panel` 由 4×4 grid 改置中 flex＋藍色漸層；`meetup_hero-type` 由 `display: contents` 改 flex；`meetup_hero-char`、`meetup_hero-note` 改白色變數，char 字重 500；char `is-1`～`is-5` 清空格線位置；光暈、長條、顆粒改色；`meetup_stack-p`、`meetup_section-p` 加 `text-wrap: balance`，`meetup_purpose-p` 加 `text-wrap: pretty`（避免手機單字成行）。

2026-12-09 新增（本頁專用）：`meetup_hero-art`、`meetup_hero-glow`（`is-1`～`is-3`）、`meetup_hero-pane`（`is-1`～`is-3`）、`meetup_hero-bar`（`is-1`～`is-5`）、`meetup_hero-grain`、`meetup_hero-type`、`meetup_hero-char`（`is-1`～`is-5`）、`meetup_hero-note`（`is-brand`、`is-sub`、`is-vertical`）、`img-mask.is-meetup-gallery.is-feature`、`.is-tall`；前一輪的 `meetup_purpose-text`、`meetup_purpose-p`（`is-emphasis`）、`meetup_gallery`、`section_meetup-photos`、`section_meetup-to-top`、`meetup_to-top-wrap`、`meetup_to-top-icons`、`meetup_stack-cut`、`meetup_stack-cut-fill`、`product-scroll-card_content_wrap.is-meetup-stack`。

本輪修改：`meetup_hero-panel` 由置中 flex 改 4×4 grid＋漸層底；`meetup_gallery` 改 4 欄便當格；`img-mask.is-meetup-gallery`、`.is-wide` 改 auto 比例。

（2026-12-10 文案與標題規範這輪已刪除其中一批，見本節開頭）已無元素使用、尚未刪除：`meetup_hero-pane`（`is-1`～`is-3`）、`meetup_hero-bar` `is-2`～`is-5`、`meetup_hero-note` `is-brand`／`is-vertical`、`meetup_purpose-p.is-emphasis`、`is-stack-5`、`meetup_hero-bg`、`meetup_hero-overlay`、`meetup_hero-h1`、`meetup_hero-p`、`meetup_hero-cta`、`meetup_hero-facts*`、`meetup_masthead*`、`section_meetup-welcome`、`meetup_role-*`，以及更早輪次的 `meetup_card-*`、`meetup_glass-*`、`meetup_orb`、`meetup_eyebrow` 等。刪除前要先對照 Slater selector 清單。

## IX3

26 組頁面 scope（11 組進場與 Hero，加上 15 組捲動視差；連續漸層那輪新增 15 組，文案與標題規範這輪隨 05 大合照刪掉 `i-ad560ed7`，05 品牌漸層這輪新增 `i-16f87fe0`）；`list_interactions` 在本頁另有 4 組全站互動，共 30，[讀回定義](ix3-cards.json)。進場動畫動的是照片與玻璃卡、捲動視差動的是照片框或照片內層，同一個元素同一個屬性不會同時被兩組動畫控制。

| ID | 作用 |
|---|---|
| `i-2e3e2c6e`「Meetup • full-screen hero intro (wash, grain, brand glow, slow petal flip)」（2026-12-10 稍晚改寫，最後一輪再改） | 載入：0s 藍底層由下往上升起（1s power3.inOut）；0.75s 顆粒淡入（0.9s，藍底快升完才出現，白色頁面上不會先看到顆粒）；0.8s 品牌色光淡入、由 0.6 倍放大；0.85s Logo 跳出；0.95s 五字每 0.07s 依序跳上來（back.out，有一點回彈）；1.4s 副標淡入；1.55～2.51s 七片花瓣由左到右每 0.16s 一片，以底邊為軸從平躺 90° 翻起到直立（rotationX，透視 1000px，1.4s back.out），停在各自的扇形角度；1.5s 起花瓣扇由 −3° 緩緩擺正（4.5s）；reduced-motion 直接跳到結尾。最後一輪前花瓣是每片 0.95s、間隔 0.09s |
| `i-bcaa9bcd`「Meetup • hero scroll-out parallax (fan, glow, copy, mist)」 | Hero 捲出時 scrub 視差：花瓣扇下沉 90px、光暈下移 18%、文字外框上移 120px 並在前 70% 淡出、底部霧高度放大到 1.8 倍；reduced-motion 不播 |
| `i-ce239908`「Meetup • team header enters」 | 02 標題：Section Tag 由 0.85 倍彈出（0.6s back.out），0.12s 後 H2 由下方 40% 上浮淡入（0.9s expo.out）。原本整個標題框一起上浮，花瓣細線標記動作已刪除 |
| `i-dcf5972f`（B 版改寫） | 02 團隊照片 1.08→1 淡入，0.3s 玻璃卡上浮 40px 淡入，0.6s 起卡內兩段文字每 0.14s 上浮 16px 淡入 |
| `i-4e805994` | 03 標題：Tag 彈出＋H2 上浮，同 02 |
| `i-403c9208`、`i-122dc6ed`、`i-bce9f285`、`i-c50b6216`（B 版新增） | 03 四列各自進場：照片 1.08→1 淡入，0.25s 玻璃卡上浮淡入，0.4s Icon-! 由 0.4 倍彈出（0.7s back.out），0.5s 起 H3、說明每 0.12s 上浮淡入（2026-12-10 短線畫出動作換成 icon 彈出；05 玻璃花那輪隨編號刪除拿掉編號滑入；原四組瑞士切卡 scrub 已刪除） |
| `i-61e469ff` | 04 標題：Tag 彈出、H2 上浮、0.24s 說明上浮；0.3s 起六張照片每 0.1s 依序上浮 |
| `i-fa0b11ac`「Meetup • closing invite (brand gradient, glass cards, card pops)」（2026-12-10 05 品牌漸層這輪改寫） | 05 邀請區進入畫面 75% 時播放：0s 品牌漸層由 1.15 倍縮回淡入（1.6s expo.out）；0.25s 起近層三張玻璃卡每 0.1s 由 0.6 倍、下方 90px 彈出（1.1s back.out）；0.4s 顆粒淡入，遠層三個形狀同樣彈出（下方 60px）；0.6s 白色玻璃卡由 0.92 倍、下方 48px 彈出；0.9s Tag 彈出；1.0s 標題由下方 50% 跳上來；1.15s 起兩段文字依序；1.4s LINE 按鈕由 0.85 倍彈出；reduced-motion 直接跳到結尾。玻璃卡的 CSS 旋轉角度動畫時保留。前一版是十二片花瓣長出、整朵花轉正，更早是七片花瓣翻起與大合照 |
| `i-16f87fe0`「Meetup • parallax: invite glass card layers」（2026-12-10 新增） | 05 進入到離開畫面（scrub 1）：近層玻璃卡 60→−60px、遠層 24→−24px；reduced-motion 不播 |
| `i-5fe15489`、`i-75c8857b`、`i-5807ad6c`（連續漸層新增） | 03、04、05 的流動光隨捲動 80→−80px（區塊進入畫面到離開畫面，scrub 1）；reduced-motion 不播 |
| `i-8c66c7d5`、`i-4f342b5d`、`i-75e8d767`、`i-b7b42441`、`i-ca843d58`（同上） | 02、03 四列的照片框隨捲動 30→−30px，和壓在上面的玻璃卡產生前後層次；reduced-motion 不播（05 大合照的 `i-ad560ed7` 2026-12-10 隨照片刪除） |
| `i-1dc2194f`、`i-87d31015`、`i-8759d4cc`、`i-90b39451`、`i-39e41805`、`i-be67ea1c`（同上） | 04 六張相簿照片放大 1.14 倍，在框內隨捲動 −6%→6% 上下移（框本身是進場動畫的目標，所以動內層照片）；reduced-motion 不播 |

[ix3-interactions.json](ix3-interactions.json) 是更早一輪的定義，供本機 preview 使用，是歷史紀錄。
