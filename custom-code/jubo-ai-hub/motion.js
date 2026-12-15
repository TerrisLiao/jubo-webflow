/*! Jubo AI 頁（影片敘事版）動態。來源：repo custom-code/jubo-ai-hub/motion.js（修改時先改 repo，再更新 Webflow 頁尾的 commit 與 integrity）。
 * 泡泡球是預先算好的影格序列（Blender，見 custom-code/brand/jubo-ai/blender/），畫在 2D canvas 上：
 *   桌機（data-hub-mode="pin"）：整段釘住，捲動進度決定場景、球的位置與影格（待機 → 讀取 → 思考 → 產出）。
 *   其餘（"flow"）：一般捲動的版面，每個場景的球在看得到時各自播放自己那一段；減少動態時只有靜態圖。
 * 不載入任何函式庫、不碰 Lenis 與 Slater：捲動進度直接由區段位置算出，只在看得到時才跑 requestAnimationFrame。
 * 沒有 JS 或影格載入失敗時，頁面是完整的靜態版面（每個場景一張靜態的球、全部清單與產品說明）。
 * 狀態集中在下方的 state；DOM 只透過 data-hub-* 屬性、少數 CSS 變數與 inline transform 反映狀態。 */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  var film = doc.querySelector('[data-hub="film"]');
  if (!film || html.hasAttribute('data-hub-ready')) return;
  html.setAttribute('data-hub-ready', '');

  var mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqPin = window.matchMedia('(min-width: 992px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)');

  function $(s, el) { return (el || doc).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t, a, b) { t = clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function onChange(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
  function flag(el, name, on) { if (on) el.setAttribute(name, ''); else el.removeAttribute(name); }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function press(el, fn) {
    el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
    el.addEventListener('click', fn);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
  }

  var state = {
    mode: 'flow',                 // 'pin'（桌機釘住）或 'flow'（一般捲動）
    reduced: mqReduced.matches,
    p: 0,                         // 影片段的捲動進度 0–1
    scene: 'hero',                // 目前的場景
    frame: -1,                    // 畫面上的影格
    loaded: 0,                    // 已載入的影格數
    filter: 'all',
    current: null                 // 目前選取的產品項目
  };

  /* ------------------------------------------------------------------ *
   * 影片的時間表。進度 p 是整段釘住區的 0–1。
   *   TL    每個場景出現的區間
   *   KEYS  進度 → 影格（影片：0–36 待機，37–97 讀取，100–167 思考，169–200 迸發，200–226 收成品牌星芒）
   *   SEG   一般捲動時，每個場景各自播放的影格區間
   * ------------------------------------------------------------------ */
  var TL = { hero: [0, 0.085], statement: [0.115, 0.255], data: [0.285, 0.525], think: [0.555, 0.785], answer: [0.815, 1.01] };
  var KEYS = [[0, 0], [0.255, 36], [0.30, 60], [0.50, 94], [0.57, 122], [0.77, 164], [0.815, 172], [0.86, 190], [0.91, 212], [1, 224]];
  var SEG = { hero: [0, 36], data: [62, 94], think: [122, 164], answer: [172, 224] };
  var BUBBLE = { cy: 0.5056, r: 0.296 };   // 球心與半徑，佔影格高度的比例（算圖量出來的）
  var CROP = 0.94;                         // 靜態圖與小畫布取影格中央的正方形，邊長佔影格高度的比例

  var stage = $('[data-hub-stage]', film), host = $('[data-hub-orb]', film), nav = $('.section_nav');
  var scenes = $$('[data-hub-scene]', film).map(function (el) {
    var name = el.getAttribute('data-hub-scene'), t = TL[name] || [0, 0];
    return { el: el, name: name, a: t[0], b: t[1], on: false, step: -2, o: null,
      slot: $('[data-hub-slot]', el), steps: $$('[data-hub-step]', el), tabs: $$('[data-hub-tab]', el),
      fill: $('[data-hub-fill]', el), pill: $('[data-hub-pill]', el), words: $('[data-hub-words]', el), count: $('[data-hub-count]', el), chars: 0 };
  });

  /* ------------------------------------------------------------------ *
   * 影格：依需要排隊載入，畫的時候取最近一張已載入的
   * ------------------------------------------------------------------ */
  // 影格的位置：預設是 data-hub-frames 資料夾下的 0000.webp、0001.webp…。放在 Webflow Assets 時每張的網址都不同，
  // 由頁尾程式碼先給 window.JUBO_AI_ORB = { base, name, ids }，ids 依影格順序排列（網址是 base + id + '_' + name + 0000.webp）。
  var MAN = window.JUBO_AI_ORB || null;
  if (MAN && typeof MAN.ids === 'string') MAN.ids = MAN.ids.split(',');
  if (MAN && !(MAN.ids && MAN.ids.length)) MAN = null;
  var BASE = film.getAttribute('data-hub-frames') || '', COUNT = MAN ? MAN.ids.length : parseInt(film.getAttribute('data-hub-frame-count'), 10) || 0;
  function frameUrl(i) { var n = ('000' + i).slice(-4) + '.webp'; return MAN ? MAN.base + MAN.ids[i] + '_' + MAN.name + n : BASE + n; }
  var frames = new Array(COUNT), ok = new Uint8Array(COUNT), asked = new Uint8Array(COUNT), queue = [], inflight = 0, dirty = false;
  function load(i) {
    var im = new Image(); inflight++;
    im.onload = function () { frames[i] = im; ok[i] = 1; state.loaded++; inflight--; dirty = true; pump(); kick(); };
    im.onerror = function () { inflight--; pump(); };
    im.src = frameUrl(i);
  }
  function pump() { while (inflight < 6 && queue.length) load(queue.shift()); }
  function want(a, b, stride) { for (var i = a; i <= b && i < COUNT; i += stride || 1) if (!asked[i]) { asked[i] = 1; queue.push(i); } pump(); }
  function nearest(i) {
    if (ok[i]) return i;
    for (var d = 1; d < COUNT; d++) { if (i - d >= 0 && ok[i - d]) return i - d; if (i + d < COUNT && ok[i + d]) return i + d; }
    return -1;
  }
  function wantAll() { want(0, 36, 2); want(37, COUNT - 1, 6); want(0, COUNT - 1, 3); want(0, COUNT - 1, 1); }

  /* ------------------------------------------------------------------ *
   * 版面模式、導覽列高度、每個場景裡球的位置
   * ------------------------------------------------------------------ */
  var canvas = null, ctx = null, vw = 0, vh = 0;
  function measure() {
    html.style.setProperty('--jah-nav', (nav ? nav.offsetHeight : 0) + 'px');
    state.mode = mqPin.matches && COUNT > 0 ? 'pin' : 'flow';
    state.reduced = mqReduced.matches;
    html.setAttribute('data-hub-mode', state.mode);
    vw = window.innerWidth; vh = window.innerHeight;
    if (state.mode !== 'pin') return;
    html.setAttribute('data-hub-measure', '');          // 量位置時先拿掉場景進出場的位移
    var s = stage.getBoundingClientRect();
    scenes.forEach(function (sc) {
      if (!sc.slot) return;
      var r = sc.slot.getBoundingClientRect();
      sc.o = { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2, d: r.width };
    });
    html.removeAttribute('data-hub-measure');
  }
  function setupCanvas() {
    if (canvas || !host) return;
    canvas = doc.createElement('canvas'); canvas.width = 960; canvas.height = 720;
    ctx = canvas.getContext('2d');
    if (!ctx) { canvas = null; return; }
    host.appendChild(canvas);
  }

  /* ------------------------------------------------------------------ *
   * 釘住的舞台：場景、步驟、球的位置與影格都由進度算出
   * ------------------------------------------------------------------ */
  function setSteps(sc, k) {
    if (k === sc.step) return;
    sc.step = k;
    sc.steps.forEach(function (el, i) { flag(el, 'data-current', i === k); flag(el, 'data-past', k >= 0 && i < k); });
    sc.tabs.forEach(function (el, i) { el.classList.toggle('is-current', i === k); });
    if (sc.pill && sc.steps.length) { var base = sc.pill.getAttribute('data-hub-pill'); sc.pill.textContent = k >= 0 ? base + ' · ' + sc.steps[k].getAttribute('data-hub-step') : base; }
  }
  function setScenes(p) {
    var at = state.scene;
    scenes.forEach(function (sc) {
      var on = p >= sc.a && p < sc.b;
      if (on !== sc.on) { sc.on = on; flag(sc.el, 'data-on', on); }
      if (!on) return;
      at = sc.name;
      var q = (p - sc.a) / (sc.b - sc.a), n = sc.steps.length || sc.tabs.length;
      if (sc.steps.length) setSteps(sc, clamp(Math.floor((q - 0.06) / 0.88 * n), 0, n - 1));
      else if (n) setSteps(sc, clamp(Math.floor((q - 0.3) / 0.5 * n), -1, n - 1));   // 產出場景：迸發之後才依序亮起三步
      if (sc.fill) sc.fill.style.setProperty('--f', clamp((q - 0.06) / 0.88, 0, 1).toFixed(3));
      if (sc.words) sc.words.style.setProperty('--lit', Math.round((sc.chars + 5) * clamp((q - 0.04) / 0.72, 0, 1)));
      if (sc.count) { var v = pad(Math.round((parseInt(sc.count.getAttribute('data-hub-count'), 10) || 0) * smooth(q, 0.02, 0.55))); if (sc.count.textContent !== v) sc.count.textContent = v; }
    });
    if (at !== state.scene || !stage.hasAttribute('data-hub-at')) { state.scene = at; stage.setAttribute('data-hub-at', at); }
  }
  function orbAt(p) {
    var list = scenes.filter(function (sc) { return sc.o; });
    for (var i = 0; i < list.length; i++) {
      var sc = list[i], next = list[i + 1];
      if (!next || p < next.a + 0.02) {
        var push = 1 + 0.05 * clamp((p - sc.a) / (sc.b - sc.a), 0, 1);               // 場景內緩慢推近
        if (!next || p <= sc.b - 0.012) return { x: sc.o.x, y: sc.o.y, d: sc.o.d * push };
        var t = smooth(p, sc.b - 0.012, next.a + 0.02);
        return { x: lerp(sc.o.x, next.o.x, t), y: lerp(sc.o.y, next.o.y, t), d: lerp(sc.o.d * push, next.o.d, t) };
      }
    }
    return null;
  }
  var lastTransform = '';
  function place(p) {
    var o = orbAt(p); if (!o || !host) return;
    var hostW = vh * 4 / 3, scale = o.d / (2 * BUBBLE.r * vh);
    var tr = 'translate3d(' + (o.x - scale * hostW / 2).toFixed(1) + 'px,' + (o.y - scale * vh * BUBBLE.cy).toFixed(1) + 'px,0) scale(' + scale.toFixed(4) + ')';
    if (tr !== lastTransform) { host.style.transform = tr; lastTransform = tr; }
  }
  function scrub(p) {
    for (var i = 1; i < KEYS.length; i++) if (p <= KEYS[i][0]) return lerp(KEYS[i - 1][1], KEYS[i][1], (p - KEYS[i - 1][0]) / (KEYS[i][0] - KEYS[i - 1][0]));
    return KEYS[KEYS.length - 1][1];
  }
  function hold(p, a, b) { return smooth(p, a - 0.03, a) * (1 - smooth(p, b, b + 0.03)); }
  function frameAt(p, t) {
    var idle = 18 - 18 * Math.cos(t * 2 * Math.PI / 5.2);                             // 待機：0–36 來回呼吸
    var f = lerp(idle, scrub(p), smooth(p, 0.215, 0.255));
    f += 4 * Math.sin(t * 1.3) * hold(p, 0.33, 0.48) + 7 * Math.sin(t * 0.9) * hold(p, 0.60, 0.74) + 3 * Math.sin(t * 1.6) * smooth(p, 0.93, 0.98);   // 停在場景裡時仍微微流動
    return clamp(f, 0, COUNT - 1);
  }
  var cur = 0;
  function draw(i) {
    var k = nearest(clamp(Math.round(i), 0, COUNT - 1));
    if (k < 0 || !ctx || (k === state.frame && !dirty)) return;
    ctx.drawImage(frames[k], 0, 0, canvas.width, canvas.height);
    state.frame = k; dirty = false;
    if (!html.hasAttribute('data-hub-film')) html.setAttribute('data-hub-film', 'on');
  }
  function progress() {
    var r = film.getBoundingClientRect(), span = r.height - vh;
    return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
  }
  function seek(sc, q) {                                                               // 捲到某個場景的某個位置（q：場景內 0–1）
    var r = film.getBoundingClientRect(), span = r.height - vh, top = window.pageYOffset + r.top + span * (sc.a + (Math.min(sc.b, 1) - sc.a) * q);
    if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(top); else window.scrollTo({ top: top, behavior: 'smooth' });
  }

  /* ------------------------------------------------------------------ *
   * 一般捲動：每個場景的球各自播放自己那一段
   * ------------------------------------------------------------------ */
  var players = [];
  function setupPlayers() {
    if (players.length || !('IntersectionObserver' in window)) return;
    scenes.forEach(function (sc) {
      var seg = SEG[sc.name]; if (!seg || !sc.slot) return;
      var c = doc.createElement('canvas'); c.className = 'jah-canvas'; c.width = c.height = 540;
      var x = c.getContext('2d'); if (!x) return;
      sc.slot.appendChild(c);
      var pl = { sc: sc, seg: seg, ctx: x, vis: false, t0: 0, last: -1 };
      players.push(pl);
      new IntersectionObserver(function (es) {
        pl.vis = es[0].isIntersecting;
        if (pl.vis && state.mode === 'flow' && !state.reduced) { want(seg[0], seg[1], 2); want(seg[0], seg[1], 1); if (!pl.t0) pl.t0 = performance.now(); kick(); }
      }, { rootMargin: '25% 0px' }).observe(sc.slot);
    });
  }
  function playFrame(pl, now) {
    var a = pl.seg[0], b = pl.seg[1], t = (now - pl.t0) / 1000, f;
    if (pl.sc.name === 'answer') f = t < 2.6 ? lerp(a, b - 8, smooth(t, 0, 2.6)) : b - 8 + 4 * Math.sin((t - 2.6) * 1.5);   // 迸發一次，停在星芒
    else f = (a + b) / 2 - (b - a) / 2 * Math.cos(t * 2 * Math.PI / (pl.sc.name === 'think' ? 6.5 : 5.2));
    var k = nearest(clamp(Math.round(f), a, b));
    if (k < a || k > b || k === pl.last) return;
    var im = frames[k], side = im.naturalHeight * CROP;
    pl.ctx.drawImage(im, (im.naturalWidth - side) / 2, (im.naturalHeight - side) / 2, side, side, 0, 0, 540, 540);
    pl.last = k; flag(pl.sc.slot, 'data-hub-live', true);
  }

  /* ------------------------------------------------------------------ *
   * 迴圈：只在影片段看得到、分頁在前景時才跑
   * ------------------------------------------------------------------ */
  var raf = 0, filmVisible = true;
  function tick(now) {
    raf = 0;
    if (doc.hidden) return;
    if (state.mode === 'pin') {
      if (!filmVisible) return;
      var p = state.p = progress();
      setScenes(p); place(p);
      cur += (frameAt(p, now / 1000) - cur) * 0.22;
      draw(cur);
      raf = requestAnimationFrame(tick);
    } else if (!state.reduced) {
      var any = false;
      players.forEach(function (pl) { if (pl.vis) { any = true; playFrame(pl, now); } });
      if (any) raf = requestAnimationFrame(tick);
    }
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  function resetFlow() {                                                               // 離開釘住模式：所有場景、卡片、文字回到靜態版面
    scenes.forEach(function (sc) {
      sc.on = false; sc.step = -2; sc.el.removeAttribute('data-on');
      sc.steps.forEach(function (el) { el.removeAttribute('data-current'); el.removeAttribute('data-past'); });
      sc.tabs.forEach(function (el) { el.classList.remove('is-current'); });
      if (sc.pill) sc.pill.textContent = sc.pill.getAttribute('data-hub-pill');
      if (sc.words) sc.words.style.removeProperty('--lit');
      if (sc.count) sc.count.textContent = sc.count.getAttribute('data-hub-count');
      if (sc.slot && state.reduced) sc.slot.removeAttribute('data-hub-live');
    });
    stage.removeAttribute('data-hub-at'); if (host) host.style.transform = ''; lastTransform = '';
  }
  function layout() {
    measure();
    if (state.mode === 'pin') {
      setupCanvas(); wantAll(); dirty = true;
      scenes.forEach(function (sc) { if (sc.slot) sc.slot.removeAttribute('data-hub-live'); });
      state.p = progress(); setScenes(state.p); place(state.p);
    } else {
      resetFlow();
      if (!state.reduced && COUNT > 0) { setupPlayers(); players.forEach(function (pl) { pl.last = -1; }); }
    }
    kick();
  }

  // 開場白：把每個字包成 span，釘住時逐字亮起
  scenes.forEach(function (sc) {
    if (!sc.words) return;
    var text = sc.words.textContent, frag = doc.createDocumentFragment(), n = 0;
    sc.words.setAttribute('aria-label', text);
    Array.prototype.forEach.call(text, function (ch) {
      var s = doc.createElement('span'); s.textContent = ch; s.setAttribute('aria-hidden', 'true'); s.style.setProperty('--i', n++); frag.appendChild(s);
    });
    sc.chars = n; sc.words.textContent = ''; sc.words.appendChild(frag);
  });
  // 底部的步驟列：點一下捲到那一步
  scenes.forEach(function (sc) {
    var n = sc.tabs.length;
    sc.tabs.forEach(function (el, i) { el.addEventListener('click', function () { if (state.mode === 'pin') seek(sc, sc.steps.length ? 0.06 + 0.88 * (i + 0.5) / n : 0.3 + 0.5 * (i + 0.5) / n); }); });
    // 鍵盤走到不在畫面上的場景時，把那個場景捲出來
    sc.el.addEventListener('focusin', function () { if (state.mode === 'pin' && !sc.on) seek(sc, 0.3); });
  });

  /* ------------------------------------------------------------------ *
   * 產品目錄：篩選、選取、「讀資料 → 思考 → 產出」
   * ------------------------------------------------------------------ */
  var explorer = $('[data-hub="explorer"]'), panel = explorer && $('[data-hub-panel]', explorer), countLabel = explorer && $('[data-hub-count-label]', explorer);
  var products = explorer ? $$('[data-hub-product-row]', explorer).map(function (row) {
    var item = row.parentElement, detail = $('[data-hub-product-detail]', item);
    var lines = $$('.category-tag[data-hub-show]', detail).filter(function (t) { return !t.classList.contains('w-condition-invisible'); }).map(function (t) { return t.getAttribute('data-hub-show'); });
    return { item: item, row: row, detail: detail, lines: lines, name: ($('[data-hub-bind="name"]', row) || row).textContent.trim(), type: ($('[data-hub-bind="type"]', row) || row).textContent.trim() };
  }) : [];
  var MONTHS = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
  function formatDates(scope) {         // Webflow 的日期欄位印成「August 1, 2026」，這裡改成 2026.08
    $$('[data-hub-date]', scope).forEach(function (el) {
      var m = /^([A-Za-z]+)\s+\d{1,2},\s*(\d{4})$/.exec(el.textContent.trim()), iso = /^(\d{4})-(\d{2})/.exec(el.textContent.trim());
      if (m && MONTHS[m[1].toLowerCase()]) el.textContent = m[2] + '.' + pad(MONTHS[m[1].toLowerCase()]);
      else if (iso) el.textContent = iso[1] + '.' + iso[2];
    });
  }
  function chipify(scope) {             // 「讀取的資料」以頓號分開，排成一顆顆標籤
    $$('[data-hub-chips]', scope).forEach(function (el) {
      if (el.firstElementChild) return;
      var parts = el.textContent.split(/[、,，]/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (!parts.length) return;
      el.textContent = '';
      parts.forEach(function (p, i) { var c = doc.createElement('div'); c.className = 'jubo-ai-hub_chip'; c.style.setProperty('--i', i); c.textContent = p; el.appendChild(c); });
    });
  }
  var thinkTimers = [];
  function think(scope) {
    thinkTimers.forEach(clearTimeout); thinkTimers = [];
    var pipe = $('.jubo-ai-hub_pipe', scope), label = $('.jubo-ai-hub_pipe-state', scope);
    if (!pipe) return;
    if (state.reduced) { pipe.removeAttribute('data-hub-think'); if (label) label.textContent = 'Jubo AI'; return; }
    pipe.setAttribute('data-hub-think', '1'); if (label) label.textContent = '讀取資料';
    thinkTimers.push(setTimeout(function () { pipe.setAttribute('data-hub-think', '2'); if (label) label.textContent = 'AI 正在思考'; }, 700));
    thinkTimers.push(setTimeout(function () { pipe.setAttribute('data-hub-think', '3'); if (label) label.textContent = 'Jubo AI'; }, 1900));
  }
  function select(p, opts) {
    if (!p) return;
    opts = opts || {};
    var same = state.current === p;
    if (same && window.innerWidth <= 991 && !opts.keep) { p.item.removeAttribute('data-current'); p.row.setAttribute('aria-pressed', 'false'); state.current = null; return; }
    products.forEach(function (o) { o.item.removeAttribute('data-current'); o.row.setAttribute('aria-pressed', 'false'); });
    p.item.setAttribute('data-current', ''); p.row.setAttribute('aria-pressed', 'true'); state.current = p;
    var wide = panel && window.innerWidth > 991;      // 桌機：說明放進右側面板；平板以下：在清單裡展開
    if (panel) {
      var clone = p.detail.cloneNode(true); clone.removeAttribute('data-hub-product-detail');
      panel.textContent = ''; panel.appendChild(clone);
    }
    if (!opts.quiet) think(wide ? panel : p.detail);
  }
  function applyFilter(key) {
    state.filter = key;
    var shown = [];
    products.forEach(function (p) { var ok = key === 'all' || p.lines.indexOf(key) > -1; p.item.hidden = !ok; if (ok) shown.push(p); });
    $$('[data-hub-filter]', explorer).forEach(function (b) { var on = b.getAttribute('data-hub-filter') === key; b.classList.toggle('is-current', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    if (countLabel) countLabel.textContent = key === 'all' ? '共 ' + products.length + ' 項' : shown.length + ' 項';
    if (shown.length && shown.indexOf(state.current) < 0 && window.innerWidth > 991) select(shown[0]);
  }
  function setupExplorer() {
    if (!explorer || !products.length) return;
    formatDates(explorer); chipify(explorer);
    $$('.jubo-ai-hub_status', explorer).forEach(function (s) { s.setAttribute('data-status', s.textContent.trim()); });
    explorer.setAttribute('data-hub-enhanced', '');
    products.forEach(function (p) { press(p.row, function () { select(p); }); });
    $$('[data-hub-filter]', explorer).forEach(function (b) {
      var key = b.getAttribute('data-hub-filter');
      if (key !== 'all' && !products.some(function (p) { return p.lines.indexOf(key) > -1; })) { b.hidden = true; return; }
      press(b, function () { applyFilter(key); });
    });
    applyFilter('all');
    if (window.innerWidth > 991) select(products[0], { quiet: true });
  }
  // 能力卡：依 CMS 的「能力類型」把對應的產品列在每張卡底下（產品只維護在 CMS 一處）
  function setupAbilities() {
    var box = explorer && $('.jubo-ai-hub_explorer', explorer);
    $$('[data-hub-ability]').forEach(function (el) {
      var type = el.getAttribute('data-hub-ability'), slot = $('[data-hub-ability-products]', el);
      if (!type || !slot) return;
      products.filter(function (p) { return p.type === type; }).forEach(function (p) {
        var a = doc.createElement('a'); a.className = 'jubo-ai-hub_chip is-link'; a.href = '#' + (box && box.id ? box.id : 'ai-products'); a.textContent = p.name;
        a.addEventListener('click', function () { applyFilter('all'); select(p, { keep: true }); });
        slot.appendChild(a);
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * 啟動
   * ------------------------------------------------------------------ */
  setupExplorer(); setupAbilities(); formatDates(doc);
  layout();

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { filmVisible = es[0].isIntersecting; if (filmVisible) kick(); }).observe(film);
    if (explorer && panel) {
      var seen = false;
      new IntersectionObserver(function (es) { if (es[0].isIntersecting && !seen) { seen = true; if (state.current) think(panel); } }, { threshold: 0.35 }).observe(panel);
    }
  }
  var resizeT = 0;
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(layout, 150); });
  onChange(mqReduced, layout); onChange(mqPin, layout);
  doc.addEventListener('visibilitychange', function () { if (!doc.hidden) kick(); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { if (state.mode === 'pin') { measure(); place(state.p); } });
  window.addEventListener('load', function () { if (state.mode === 'pin') { measure(); place(state.p); } });

  window.__jahState = state;       // 驗收腳本讀取用
})();
