/*! Jubo AI 頁（走讀版）動態。來源：repo custom-code/jubo-ai-hub/motion.js（修改時先改 repo，再更新 Webflow 頁尾的 commit 與 integrity）。
 * 不載入任何函式庫、不碰 Lenis 與 Slater：捲動進度直接由區段位置算出，只在區段看得到時才跑 requestAnimationFrame。
 * 沒有 JS、不支援 canvas 或使用者要求減少動態時，頁面是完整的靜態版面（靜態資料環、30 億、全部清單與產品說明）。
 * 狀態集中在下方的 state；DOM 只透過 data-hub-* 屬性與少數 inline transform 反映狀態。 */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  var hero = doc.querySelector('[data-hub="dive"]');
  if (!hero || html.hasAttribute('data-hub-ready')) return;
  html.setAttribute('data-hub-ready', '');

  var mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var PIN_QUERY = '(min-width: 992px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';
  var mqPin = window.matchMedia(PIN_QUERY);

  function $(s, el) { return (el || doc).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t, a, b) { t = clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function onChange(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
  function press(el, fn) {
    el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
    el.addEventListener('click', fn);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
  }

  var state = {
    mode: 'flow',                 // 'pin'（桌機釘住）或 'flow'（一般捲動）
    reduced: mqReduced.matches,
    dive: 0,                      // 首屏潛入進度 0–1
    ledger: -1,                   // 資料清單進度 0–1（-1：尚未開始）
    filter: 'all',
    current: null                 // 目前選取的產品項目
  };

  /* ------------------------------------------------------------------ *
   * 版面模式與導覽列高度
   * ------------------------------------------------------------------ */
  var nav = $('.section_nav');
  function measure() {
    html.style.setProperty('--jah-nav', (nav ? nav.offsetHeight : 0) + 'px');
    state.mode = mqPin.matches ? 'pin' : 'flow';
    state.reduced = mqReduced.matches;
    html.setAttribute('data-hub-mode', state.mode);
  }
  measure();

  /* ------------------------------------------------------------------ *
   * 資料環：把靜態 SVG 裡的每一圈文字畫到 2D canvas，沿圓周慢慢轉。
   * 桌機釘住時（pin）：右側面板隨捲動展開成滿版，資料環朝圓心放大，白色圓心最後蓋滿畫面，接到下一段。
   * ------------------------------------------------------------------ */
  var stage = $('[data-hub-stage]', hero), slot = $('[data-hub-slot]', hero), ringsBox = $('[data-hub-rings]', hero), core = $('[data-hub-core]', hero);
  var copy = $('[data-hub-copy]', hero), hint = $('[data-hub-hint]', hero);
  var rings = $$('[data-ring]', ringsBox).map(function (t, i) {
    return { text: t.textContent, r: +t.getAttribute('data-r'), size: +t.getAttribute('data-size'), tone: t.getAttribute('data-tone') === '1',
             alpha: +t.getAttribute('data-alpha'), speed: (i % 2 ? -1 : 1) * (0.012 + 0.006 * ((i * 7) % 5)), glyphs: null };
  });
  var FONT = 'Poppins, "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif', CORE_BASE = 128;   // 圓心在桌機的半徑（16rem 的一半）
  var canvas = null, ctx = null, dpr = 1, W = 0, H = 0, K = 1, coreR = CORE_BASE, colours = null, heroVisible = true, raf = 0, spin = 0, lastT = 0, clipWas = null;
  var rest = { l: 0, t: 0, r: 0, b: 0, cx: 0, cy: 0 };   // 面板在首屏裡的原位（距離四邊）與圓心

  function setupCanvas() {
    if (!ringsBox || !slot || !rings.length) return;
    canvas = doc.createElement('canvas'); canvas.className = 'jah-canvas';
    ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) { canvas = null; return; }
    ringsBox.insertBefore(canvas, ringsBox.firstChild);
    html.setAttribute('data-hub-canvas', 'on');
  }
  function sizeCanvas() {
    if (!canvas) return;
    var st = stage.getBoundingClientRect(), s = slot.getBoundingClientRect();
    if (state.mode === 'pin') { rest.l = s.left - st.left; rest.t = s.top - st.top; rest.r = st.right - s.right; rest.b = st.bottom - s.bottom; W = Math.round(st.width); H = Math.round(st.height); }
    else { rest.l = rest.t = rest.r = rest.b = 0; W = Math.round(s.width); H = Math.round(s.height); }
    rest.cx = rest.l + s.width / 2; rest.cy = rest.t + s.height / 2;
    dpr = Math.min(window.devicePixelRatio || 1, W > 1600 ? 1.5 : 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    coreR = core && core.offsetWidth ? core.offsetWidth / 2 : CORE_BASE; K = coreR / CORE_BASE;
    var cs = getComputedStyle(html);
    colours = { ink: (cs.getPropertyValue('--neutral--black') || '#151717').trim(), accent: (cs.getPropertyValue('--primary--accent') || '#00b2c0').trim() };
    // 每一圈的字距（以圓心角表示），與字級成正比，所以放大時不必重算。
    rings.forEach(function (g) {
      ctx.font = '300 100px ' + FONT;
      var chars = Array.from(g.text), widths = chars.map(function (c) { return ctx.measureText(c).width / 100; });
      var total = widths.reduce(function (a, b) { return a + b; }, 0), acc = 0;
      g.glyphs = chars.map(function (c, i) { var a = (acc + widths[i] / 2) / total * Math.PI * 2; acc += widths[i]; return { c: c, a: a }; });
    });
  }
  function drawRings() {
    if (!ctx) return;
    var pin = state.mode === 'pin', p = pin ? state.dive : 0;
    var open = smooth(p, 0.04, 0.42);                       // 面板展開成滿版
    var wl = rest.l * (1 - open), wt = rest.t * (1 - open), wr = W - rest.r * (1 - open), wb = H - rest.b * (1 - open);
    var cx = lerp(rest.cx, W / 2, open), cy = lerp(rest.cy, H / 2, open);
    var zEnd = Math.hypot(W / 2, H / 2) / coreR * 1.06;     // 圓心蓋滿畫面所需的倍率
    var zoom = 1 + (zEnd - 1) * Math.pow(clamp((p - 0.1) / 0.86, 0, 1), 2.6);
    var fadeAll = 1 - smooth(p, 0.78, 0.95), lift = 1 + 1.4 * smooth(p, 0.06, 0.45);
    if (pin) {
      var clip = 'inset(' + wt.toFixed(1) + 'px ' + (W - wr).toFixed(1) + 'px ' + (H - wb).toFixed(1) + 'px ' + wl.toFixed(1) + 'px round ' + (32 * (1 - open)).toFixed(1) + 'px)';
      if (clip !== clipWas) { ringsBox.style.clipPath = clip; ringsBox.style.webkitClipPath = clip; clipWas = clip; }
    } else if (clipWas !== null) { ringsBox.style.clipPath = ''; ringsBox.style.webkitClipPath = ''; clipWas = null; }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var far = Math.hypot(Math.max(cx - wl, wr - cx), Math.max(cy - wt, wb - cy));
    for (var k = 0; k < rings.length && fadeAll > 0.01; k++) {
      var g = rings[k], R = g.r * K * zoom, f = g.size * K * zoom;
      if (R - f > far || f < 4) continue;
      var alpha = clamp(g.alpha * lift, 0, 0.9) * fadeAll;
      if (alpha < 0.01) continue;
      ctx.font = '300 ' + (f * dpr).toFixed(1) + 'px ' + FONT;
      ctx.fillStyle = g.tone ? colours.accent : colours.ink; ctx.globalAlpha = alpha;
      var rot = spin * g.speed, m = f * 0.8;
      for (var i = 0; i < g.glyphs.length; i++) {
        var gl = g.glyphs[i], a = gl.a + rot, sn = Math.sin(a), cs2 = Math.cos(a), x = cx + R * sn, y = cy - R * cs2;
        if (x < wl - m || x > wr + m || y < wt - m || y > wb + m) continue;
        ctx.setTransform(cs2 * dpr, sn * dpr, -sn * dpr, cs2 * dpr, x * dpr, y * dpr);
        ctx.fillText(gl.c, 0, 0);
      }
    }
    ctx.globalAlpha = 1;
    // 圓心（白色圓盤）跟著同一個中心點與倍率；裡面的標誌先淡出，圓盤最後蓋滿畫面。
    if (core) {
      core.style.transform = pin ? 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0) scale(' + zoom.toFixed(4) + ')' : '';
      var inner = (1 - smooth(p, 0.16, 0.36)).toFixed(3);
      for (var n = 0; n < core.children.length; n++) core.children[n].style.opacity = inner;
    }
    if (copy) { var out = smooth(p, 0.02, 0.2); copy.style.opacity = (1 - out).toFixed(3); copy.style.transform = out ? 'translate3d(' + (-48 * out).toFixed(1) + 'px,0,0)' : ''; copy.style.pointerEvents = out > 0.6 ? 'none' : ''; }
    if (hint) hint.style.visibility = p > 0.04 ? 'hidden' : '';
  }
  function heroProgress() {
    if (state.mode !== 'pin') return 0;
    var r = hero.getBoundingClientRect(), span = r.height - window.innerHeight;
    return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
  }
  function frame(now) {
    raf = 0;
    if (!heroVisible || doc.hidden) return;
    if (!state.reduced) { spin += Math.min(64, now - (lastT || now)) / 1000; }
    lastT = now;
    state.dive = heroProgress();
    drawRings();
    if (!state.reduced) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && ctx) { lastT = 0; raf = requestAnimationFrame(frame); } }

  /* ------------------------------------------------------------------ *
   * 資料：捲動時從 00 數到 30，資料清單逐列印出（釘住時跟著捲動，其餘情況進場時播一次）
   * ------------------------------------------------------------------ */
  var ledger = $('[data-hub="ledger"]'), countEl = ledger && $('[data-hub-count]', ledger), rows = ledger ? $$('[data-hub-row]', ledger) : [];
  var target = countEl ? parseInt(countEl.getAttribute('data-hub-count'), 10) || 0 : 0, ledgerVisible = false, ledgerRaf = 0, played = false;
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function renderLedger(q) {
    if (!ledger) return;
    state.ledger = q;
    if (countEl) countEl.textContent = pad(Math.round(target * smooth(q, 0.02, 0.82)));
    var last = -1;
    rows.forEach(function (row, i) {
      var on = q >= 0.05 + i * 0.165;
      if (on) { row.setAttribute('data-on', ''); last = i; } else row.removeAttribute('data-on');
    });
    rows.forEach(function (row, i) { if (i === last && q < 0.94) row.setAttribute('data-current', ''); else row.removeAttribute('data-current'); });
  }
  function ledgerFrame() {
    ledgerRaf = 0;
    if (!ledgerVisible || state.mode !== 'pin') return;
    var r = ledger.getBoundingClientRect(), span = r.height - window.innerHeight;
    renderLedger(span > 0 ? clamp(-r.top / span, 0, 1) : 1);
    ledgerRaf = requestAnimationFrame(ledgerFrame);
  }
  function playLedgerOnce() {           // flow 模式：進場時播一次
    if (played) return; played = true;
    if (state.reduced) { renderLedger(1); return; }
    var start = performance.now();
    (function step(now) { var q = clamp((now - start) / 2200, 0, 1); renderLedger(q); if (q < 1) requestAnimationFrame(step); })(start);
  }
  function setupLedger() {
    if (!ledger) return;
    if (state.reduced) { ledger.removeAttribute('data-hub-live'); renderLedger(1); return; }
    ledger.setAttribute('data-hub-live', '');
    renderLedger(state.mode === 'pin' ? 0 : (played ? 1 : 0));
  }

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
    thinkTimers.push(setTimeout(function () { pipe.setAttribute('data-hub-think', '2'); if (label) label.textContent = 'AI 正在思考'; }, 620));
    thinkTimers.push(setTimeout(function () { pipe.setAttribute('data-hub-think', '3'); if (label) label.textContent = 'Jubo AI'; }, 1750));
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

  /* ------------------------------------------------------------------ *
   * 能力清單：依 CMS 的「能力類型」把對應的產品列在每一項底下（產品只維護在 CMS 一處）
   * ------------------------------------------------------------------ */
  function setupAbilities() {
    var items = $$('[data-hub-ability]'), explorerBox = explorer && $('.jubo-ai-hub_explorer', explorer);
    items.forEach(function (el) {
      var type = el.getAttribute('data-hub-ability'), box = $('[data-hub-ability-products]', el);
      if (!type || !box) return;
      products.filter(function (p) { return p.type === type; }).forEach(function (p) {
        var a = doc.createElement('a'); a.className = 'jubo-ai-hub_chip is-link'; a.href = '#' + (explorerBox && explorerBox.id ? explorerBox.id : 'ai-products'); a.textContent = p.name;
        a.addEventListener('click', function () { applyFilter('all'); select(p, { keep: true }); });
        box.appendChild(a);
      });
    });
    if (!items.length || state.reduced || !('IntersectionObserver' in window)) return;
    var wrap = items[0].parentElement; wrap.setAttribute('data-hub-live', '');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.setAttribute('data-on', ''); else e.target.removeAttribute('data-on'); }); }, { rootMargin: '-30% 0px -30% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------ *
   * 章節指示（桌機）
   * ------------------------------------------------------------------ */
  function setupRail() {
    var rail = $('[data-hub-rail]'), chapters = $$('[data-hub-chapter]').filter(function (s) { return s.id; });
    if (!rail || chapters.length < 2 || !('IntersectionObserver' in window)) return;
    var links = chapters.map(function (s) {
      var a = doc.createElement('a'); a.className = 'jubo-ai-hub_rail-item'; a.href = '#' + s.id;
      var l = doc.createElement('span'); l.className = 'jubo-ai-hub_rail-label'; l.textContent = s.getAttribute('data-hub-chapter');
      var d = doc.createElement('span'); d.className = 'jubo-ai-hub_rail-dot';
      a.appendChild(l); a.appendChild(d); rail.appendChild(a); return a;
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var i = chapters.indexOf(e.target); links.forEach(function (a, j) { if (i === j) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); } });
    }, { rootMargin: '-45% 0px -50% 0px' });
    chapters.forEach(function (s) { io.observe(s); });
    var first = chapters[0], last = chapters[chapters.length - 1];
    function toggle() { var a = first.getBoundingClientRect().top < window.innerHeight * 0.5, b = last.getBoundingClientRect().bottom > window.innerHeight * 0.4; if (a && b) rail.setAttribute('data-on', ''); else rail.removeAttribute('data-on'); }
    window.addEventListener('scroll', toggle, { passive: true }); toggle();
  }

  /* ------------------------------------------------------------------ *
   * 啟動
   * ------------------------------------------------------------------ */
  setupCanvas(); sizeCanvas();
  setupExplorer(); setupAbilities(); formatDates(doc); setupLedger(); setupRail();
  if (ctx) drawRings();

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { heroVisible = es[0].isIntersecting; if (heroVisible) kick(); }).observe(hero);
    if (ledger) new IntersectionObserver(function (es) {
      ledgerVisible = es[0].isIntersecting;
      if (!ledgerVisible) return;
      if (state.mode === 'pin') { if (!ledgerRaf) ledgerRaf = requestAnimationFrame(ledgerFrame); } else playLedgerOnce();
    }, { threshold: [0, 0.35] }).observe(state.mode === 'pin' ? ledger : ($('.jubo-ai-hub_ledger', ledger) || ledger));
    if (explorer && panel) {
      var seen = false;
      new IntersectionObserver(function (es) { if (es[0].isIntersecting && !seen) { seen = true; if (state.current) { think(panel); } } }, { threshold: 0.35 }).observe(panel);
    }
  } else { renderLedger(1); }
  kick();

  var resizeT = 0;
  function relayout() { measure(); sizeCanvas(); setupLedger(); if (ctx) { state.dive = heroProgress(); drawRings(); } kick(); if (ledgerVisible && state.mode === 'pin' && !ledgerRaf) ledgerRaf = requestAnimationFrame(ledgerFrame); }
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(relayout, 150); });
  onChange(mqReduced, relayout); onChange(mqPin, relayout);
  doc.addEventListener('visibilitychange', function () { if (!doc.hidden) kick(); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { sizeCanvas(); if (ctx) drawRings(); });

  window.__jahState = state;       // 驗收腳本讀取用
})();
