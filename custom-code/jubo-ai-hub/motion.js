/*! Jubo AI 頁（沉浸式影片敘事版）動態。來源：repo custom-code/jubo-ai-hub/motion.js（修改時先改 repo，再更新 Webflow 頁尾的 commit 與 integrity）。
 * 泡泡球是預先算好的循環影格（Blender，見 custom-code/brand/jubo-ai/blender/）：四個狀態各一段 4 秒的無縫循環，四段同相位，
 * 另有一段只播一次的「迸發」。畫在 2D canvas 上，一律照時間播放，不跟著捲動走：
 *   桌機與直向的手機、平板（data-hub-mode="pin"）：整段釘住，捲動只決定「現在是哪一幕」。換幕時球滑到新位置、溶接到那一幕的循環，文字照時間出場。
 *     一次捲動（滾輪一格、觸控板一滑、手指一滑、方向鍵／PageDown／空白鍵）只換一幕，見下方「一次捲動換一幕」。
 *     手機與桌機是同一套時間表，只有版面不同（head.html 寬 ≤991 的區塊）：每一幕上下排、只有一顆球。
 *   其餘（"flow"：橫向的手機、矮的視窗、減少動態）：一般捲動的版面，每個場景的球在看得到時播放自己的循環，文字在捲到時出場一次；減少動態時只有靜態圖、文字直接顯示。
 * 不載入任何函式庫、不改 Lenis 與 Slater 的設定：只讀區段位置決定哪一幕，只在看得到時才跑 requestAnimationFrame；
 * 釘住時的滾輪由這裡先接住（Lenis 收不到），換幕用站上那一個 Lenis 的 scrollTo 跳過去，沒有 Lenis 時用原生捲動。
 * 沒有 JS 或影格載入失敗時，頁面是完整的靜態版面（每個場景一張靜態的球、全部文字）。
 * 狀態集中在下方的 state；DOM 只透過 data-hub-* 屬性、少數 CSS 變數與 inline transform 反映狀態。 */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  var film = doc.querySelector('[data-hub="film"]');
  if (!film || html.hasAttribute('data-hub-ready')) return;
  html.setAttribute('data-hub-ready', '');

  var mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqPin = window.matchMedia('(min-width: 992px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)');
  // 直向的手機、平板也釘住（Terris 2026-12-16：手機也要像電腦版那樣只有一顆球）；橫向的手機太矮，維持一般捲動
  var mqPhone = window.matchMedia('(max-width: 991px) and (min-height: 480px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)');

  function $(s, el) { return (el || doc).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function onChange(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
  function flag(el, name, on) { if (on) el.setAttribute(name, ''); else el.removeAttribute(name); }
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function setVar(el, name, v) { if (el['_' + name] !== v) { el['_' + name] = v; if (v === null) el.style.removeProperty(name); else el.style.setProperty(name, v); } }
  function press(el, fn) {
    el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
    el.addEventListener('click', fn);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
  }

  var state = {
    mode: 'flow',                 // 'pin'（釘住）或 'flow'（一般捲動）
    phone: false,                 // 釘住、而且是手機的直向版面（寬 ≤991）
    reduced: mqReduced.matches,
    idx: -1,                      // 釘住時目前是第幾幕
    scene: '',                    // 目前的場景名稱
    orb: '',                      // 釘住的球正在播放（或正要溶接過去）的狀態
    nav: html.getAttribute('data-hub-nav') === 'hide' ? 'hide' : 'show',
    ready: {},                    // 已載入完成的循環
    drawn: 0,                     // 已畫出的畫面數（驗收用）
    filter: 'all',
    current: null                 // 目前選取的產品項目
  };

  /* ------------------------------------------------------------------ *
   * 循環影格：每段全部載入後才播放；播放時只把接下來幾格解碼成 ImageBitmap，畫過的就釋放
   * ------------------------------------------------------------------ */
  var FPS = 24;            // 影格的算圖幀率；畫面更新率更高時，相鄰兩格依時間混合，動起來不會一格一格跳
  var AHEAD = 6;           // 預先解碼的格數
  var CROP = 0.94;         // 靜態圖與小畫布取影格中央的正方形，邊長佔影格高度的比例
  var BUBBLE = { cy: 0.5056, r: 0.296 };   // 球心與半徑，佔影格高度的比例（算圖量出來的）
  // 影格的位置：預設是 data-hub-frames 資料夾下的 <段名>/0000.webp…。放在 Webflow Assets 時每張的網址都不同，
  // 由排在前面的 orb-frames.js（本機預覽則是頁尾程式碼）先給 window.JUBO_AI_ORB = { base, name, clips: { 段名: 'id,id,…' } }（網址是 base + id + '_' + name + 段名 + '-0000.webp'）。
  // Webflow 以檔案內容去重：內容跟舊檔相同的影格會沿用舊檔的檔名，這種段落另外在 files: { 段名: [檔名前綴, 起始編號] } 註明。
  var MAN = window.JUBO_AI_ORB && window.JUBO_AI_ORB.clips ? window.JUBO_AI_ORB : null;
  var BASE = film.getAttribute('data-hub-frames') || '';
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var clips = {};
  (film.getAttribute('data-hub-clips') || '').split(',').forEach(function (part) {
    var m = /^\s*([a-z]+):(\d+)\s*$/.exec(part); if (!m) return;
    var ids = MAN && MAN.clips[m[1]] ? String(MAN.clips[m[1]]).split(',') : null;
    if (MAN && !ids) return;
    var f = MAN && MAN.files && MAN.files[m[1]];
    clips[m[1]] = { name: m[1], n: ids ? ids.length : +m[2], ids: ids, file: f ? f[0] : MAN ? MAN.name + m[1] + '-' : '', off: f ? +f[1] || 0 : 0, loop: m[1] !== 'burst', img: [], ok: 0, asked: false, ready: false, bmp: {}, wait: {}, used: 0 };
  });
  var HAS = !!clips.idle && !saveData;
  function frameUrl(c, i) { var n = ('000' + (i + c.off)).slice(-4) + '.webp'; return c.ids ? MAN.base + c.ids[i] + '_' + c.file + n : BASE + c.name + '/' + n; }
  // 影格等頁面的 load 事件之後才開始下載：用 new Image() 載入的圖會延後 load 事件，而站上 Slater 要等到 load 才啟動 Lenis（平滑捲動）。
  // 四百多張影格若在 load 之前開始下載，平滑捲動要等它們全部下載完才會出現。首屏在這之前顯示靜態的球。最多等 6 秒。
  var loaded = doc.readyState === 'complete';
  function go() { if (loaded) return; loaded = true; pump(); }
  if (!loaded) { window.addEventListener('load', go); setTimeout(go, 6000); }
  var queue = [], inflight = 0;
  function loadFrame(c, i) {
    var im = new Image(); inflight++; im.decoding = 'async';
    im.onload = function () { c.img[i] = im; inflight--; if (++c.ok === c.n) { c.ready = true; state.ready[c.name] = true; kick(); } pump(); };
    im.onerror = function () { inflight--; pump(); };
    im.src = frameUrl(c, i);
  }
  function pump() { if (!loaded) return; while (inflight < 8 && queue.length) { var q = queue.shift(); loadFrame(q[0], q[1]); } }
  function want(name, first) {
    var c = clips[name]; if (!c || !HAS) return;
    if (!c.asked) { c.asked = true; for (var i = 0; i < c.n; i++) queue.push([c, i]); }
    if (first) { var mine = [], rest = []; queue.forEach(function (q) { (q[0] === c ? mine : rest).push(q); }); queue = mine.concat(rest); }   // 眼前這一幕要用的先載
    pump();
  }
  var canBitmap = typeof createImageBitmap === 'function', tickId = 0;
  function decode(c, i) {
    c.wait[i] = 1;
    createImageBitmap(c.img[i]).then(function (b) { delete c.wait[i]; c.bmp[i] = b; }, function () { delete c.wait[i]; c.bmp[i] = c.img[i]; });
  }
  function ensure(c, k) {                        // 接下來幾格先解碼；視窗外的釋放
    var i, j, d;
    for (j = 0; j <= AHEAD; j++) {
      i = c.loop ? (k + j) % c.n : Math.min(k + j, c.n - 1);
      if (c.bmp[i] || c.wait[i] || !c.img[i]) continue;
      if (canBitmap) decode(c, i); else c.bmp[i] = c.img[i];
    }
    for (var key in c.bmp) {
      i = +key; d = c.loop ? (i - k + c.n) % c.n : i - k;
      if (c.loop ? (d > AHEAD + 1 && d < c.n - 1) : (d < -1 || d > AHEAD + 1)) release(c, i);
    }
  }
  function release(c, i) { var b = c.bmp[i]; if (b && b.close) b.close(); delete c.bmp[i]; }
  function sweep() { for (var n in clips) { var c = clips[n]; if (c.used < tickId - 90) for (var key in c.bmp) release(c, +key); } }

  /* ------------------------------------------------------------------ *
   * 畫面：一張 canvas 播放某個狀態的循環，換狀態時溶接。釘住的大球與一般捲動時每個場景的小球都是同一套
   *   a 是底層、b 是正在溶入的那一層；循環的格數由全域時間決定，所以所有循環、所有畫面永遠同相位
   * ------------------------------------------------------------------ */
  function Screen(canvas, crop) { this.c = canvas; this.x = canvas.getContext('2d'); this.crop = crop; this.a = null; this.b = null; this.t0 = 0; this.dur = 0; this.snap = null; this.target = ''; this.going = ''; this.burst = false; this.chain = false; this.warm = 0; this.replay = 0; }
  function blit(scr, im, alpha) {
    var x = scr.x, W = scr.c.width, H = scr.c.height;
    x.globalAlpha = alpha;
    if (scr.crop) { var side = im.height * CROP; x.drawImage(im, (im.width - side) / 2, (im.height - side) / 2, side, side, 0, 0, W, H); }
    else x.drawImage(im, 0, 0, W, H);
  }
  function paint(scr, s, w, now) {
    if (s.frozen) { scr.x.globalAlpha = w; scr.x.drawImage(scr.snap, 0, 0); return; }
    var c = s.clip, f = c.loop ? (now / 1000 * FPS) % c.n : Math.min(Math.max(0, now - s.t0) / 1000 * FPS, c.n - 1);
    var k = Math.floor(f), fr = f - k, k1 = c.loop ? (k + 1) % c.n : Math.min(k + 1, c.n - 1);
    c.used = tickId; ensure(c, k);
    var A = c.bmp[k] || c.img[k], B = c.bmp[k1] || c.img[k1];
    if (!A) return;
    // 兩格依時間混合，再以 w 疊在底層上：先畫 A（a1），再畫 B（a2），合起來正好是 w·((1−fr)·A + fr·B)
    var a2 = B && k1 !== k ? w * fr : 0, a1 = a2 < 1 ? w * (a2 ? 1 - fr : 1) / (1 - a2) : 0;
    blit(scr, A, a1); if (a2 > 0.004) blit(scr, B, a2);
  }
  function freeze(scr) {                         // 溶接到一半又換目標：把畫面上的樣子凍結下來當起點，不會跳一下
    if (!scr.snap) { scr.snap = doc.createElement('canvas'); scr.snap.width = scr.c.width; scr.snap.height = scr.c.height; }
    scr.snap.getContext('2d').drawImage(scr.c, 0, 0);
    scr.a = { frozen: true }; scr.b = null;
  }
  function warm(c, now, from) {                  // 換過去之前先把眼前兩格解碼好，第一格就不必在畫的當下同步解碼（那會卡一下）
    if (!canBitmap) return true;
    var k = c.loop ? Math.floor(now / 1000 * FPS) % c.n : from || 0, k1 = c.loop ? (k + 1) % c.n : Math.min(k + 1, c.n - 1);
    c.used = tickId; ensure(c, k);
    return !!c.bmp[k] && !!c.bmp[k1];
  }
  function show(scr, name, now, dur, from) {     // from：一次播完的段落（迸發）從第幾格開始
    var c = clips[name]; if (!c || !c.ready) return false;
    if (!warm(c, now, from)) { if (!scr.warm) scr.warm = now; if (now - scr.warm < 250) return false; }   // 最多等四分之一秒
    scr.warm = 0;
    var t0 = now - (from || 0) * 1000 / FPS;
    if (!scr.a) { scr.a = { clip: c, t0: t0 }; return true; }
    if (scr.b) freeze(scr);
    scr.b = { clip: c, t0: t0 }; scr.t0 = now; scr.dur = dur;
    return true;
  }
  function tickScreen(scr, now) {
    var t = scr.target;
    if (t && scr.going !== t) {
      if (t === 'answer' && scr.burst && scr.a && clips.burst && clips.burst.ready && clips.answer && clips.answer.ready) { if (show(scr, 'burst', now, 300)) { scr.going = t; scr.chain = true; } }
      else if (show(scr, t, now, 700)) { scr.going = t; scr.chain = false; }
      else want(t, true);
    }
    if (!scr.a) return false;
    // 產出的每一輪：蓄力到最亮的那一刻，從迸發段的白色光核（第 PULSE_FROM 格）重播，播完再溶回星芒的循環
    if (scr.replay && now >= scr.replay) {
      if (now - scr.replay > 600 || scr.going !== 'answer' || scr.chain || !clips.burst || !clips.burst.ready) scr.replay = 0;
      else if (show(scr, 'burst', now, 160, PULSE_FROM)) { scr.replay = 0; scr.chain = true; }
    }
    if (scr.chain) {                             // 迸發播完前一點開始溶進品牌星芒的循環
      var top = scr.b || scr.a;
      warm(clips.answer, now);                   // 迸發還在播的時候，接在後面的循環先解碼好
      if (top.clip === clips.burst && !(scr.b && scr.a.clip === clips.burst) && (now - top.t0) / 1000 * FPS >= clips.burst.n - 1 - 0.45 * FPS) {
        if (scr.b) freeze(scr);
        scr.b = { clip: clips.answer, t0: now }; scr.t0 = now; scr.dur = 450; scr.chain = false;
      }
    }
    paint(scr, scr.a, 1, now);
    if (scr.b) { var w = smooth((now - scr.t0) / scr.dur); paint(scr, scr.b, w, now); if (w >= 1) { scr.a = scr.b; scr.b = null; } }
    scr.x.globalAlpha = 1;
    return true;
  }

  /* ------------------------------------------------------------------ *
   * 場景與每一幕的時間表（單位：秒，從進到那一幕算起）
   * ------------------------------------------------------------------ */
  var stage = $('[data-hub-stage]', film), host = $('[data-hub-orb]', film), nav = $('.section_nav');
  var EVERY = 3.6;         // 讀取、思考：打完之後每幾秒換下一張卡
  var HOLD = 2.1;          // 讀取、思考：打到一張卡的名稱後停多久再繼續打（Terris：卡片換得太快）
  var VERB = 1.9;          // 思考模式的狀態字每幾秒換一個
  var scenes = $$('[data-hub-scene]', film).map(function (el, i) {
    var slot = $('[data-hub-slot]', el), status = $('[data-hub-status]', el);
    return { el: el, name: el.getAttribute('data-hub-scene'), i: i, on: false, t0: 0, playing: false, seen: false, step: -2, base: null, o: null,
      slot: slot, orb: (slot && slot.getAttribute('data-hub-slot')) || 'idle',
      steps: $$('[data-hub-step]', el), tabs: $$('[data-hub-tab]', el), fill: $('[data-hub-fill]', el),
      words: $('[data-hub-words]', el), count: $('[data-hub-count]', el), type: $('[data-hub-type]', el), trace: $('[data-hub-trace]', el),
      rows: $$('[data-hub-row]', el), pops: $$('[data-hub-pop]', el), chars: 0, spans: [], sched: [], keyAt: [], typeAt: 0.6, typeEnd: 0, popAt: 0.4, end: 1,
      status: status, verbs: status ? status.getAttribute('data-hub-status').split('|') : null, label: status ? status.textContent : '', verb: -1,
      beams: $('[data-hub-beams]', el), reveal: $('[data-hub-reveal]', el), hands: $$('[data-hub-hand]', el),
      crowd: $('[data-hub-people]', el), persons: $$('[data-hub-person]', el), run: null, runK: -1, orbK: 0, lit: -2, handAt: 0.5 };
  });
  // 每一幕的光：run 是光束／掃光第一次出現的時間與之後每隔幾秒再來一次；orbAt 是這一幕裡球換成哪一段循環
  scenes.forEach(function (sc) {
    // 比較（head.html 的光束；第五輪）：1.5 秒光射向球、2.5 秒光頭碰到左緣（同一刻左緣亮起、球脹大）→ 光從左到右穿過球心、球心亮起 →
    // 3.36 秒到右緣、右緣亮起 → 3.4 秒從右邊送出、4.34 秒抵達，Jubo AI 卡片同時彈出（之後每一輪卡片外框亮起）；每 7.5 秒一輪
    if (sc.name === 'compare') {
      sc.run = { el: sc.beams, first: 1.5, every: 7.5 }; sc.orbAt = [[2.5, 'read'], [6.6, 'idle']]; sc.revealAt = 4.35;   // 手機另外延後（retime）
      if (sc.slot) ['jah-pass', 'jah-core'].forEach(function (c) { var d = doc.createElement('div'); d.className = c; d.setAttribute('aria-hidden', 'true'); sc.slot.appendChild(d); });
    }
    if (sc.hands.length) sc.run = { el: sc.beams, first: 0.3, every: 2.6 };   // 一般捲動（手機、平板）：輪流強調一張卡
    if (sc.hands.length && sc.beams && sc.slot) {   // 釘住時：每 PULSE 秒迸發一次，四道光同時送給四個人（head.html 的 jah-ray、jah-spark）
      sc.rays = sc.hands.map(function () { var r = doc.createElement('div'); r.className = 'jah-ray'; r.setAttribute('aria-hidden', 'true'); sc.beams.appendChild(r); return r; });
      var sp = doc.createElement('div'); sp.className = 'jah-spark'; sp.setAttribute('aria-hidden', 'true'); sc.slot.appendChild(sp);
    }
    if (sc.persons.length) sc.run = { el: sc.crowd, first: 0.8, every: 7 };
  });
  var HAND_ORDER = [0, 2, 1, 3];   // 交給人員確認：左上、右上、左下、右下
  var PULSE = 5.4;                 // 產出：星芒閃光 → 球緣亮起 → 迸發 → 光送到四個人，每幾秒一輪（Terris：每次 spark 之後 glow，再像爆炸一樣把知識給其他人）
  var PULSE_FROM = 8;              // 迸發段的第 8 格是白色光核：星芒閃光、球緣亮起蓄力之後才接上去
  var REPLAY_AT = 800;             // 一輪開始後幾毫秒換成迸發段（head.html：0 閃光、0.3–0.85 蓄力、0.92 迸開；第 12 格起是往外的光芒）
  var RIM = 1.02;                  // 看得到的球緣＝slot 半徑的 1.02 倍（影格量出來的）；光從這裡出去、在這裡碰到球
  function spanify(el) {                         // 每個字（英數字以一個詞為單位）包成 span，--i 是第幾個；換行（br）留著
    var frag = doc.createDocumentFragment(), tokens = [], spans = [], text = '';
    Array.prototype.forEach.call(el.childNodes, function (node) {
      if (node.nodeType !== 3) { frag.appendChild(node.cloneNode(true)); text += node.textContent; return; }
      var part = node.nodeValue.replace(/\s+/g, ' ');
      (part.match(/[A-Za-z0-9]+ ?|[\s\S]/g) || []).forEach(function (tk) {
        var s = doc.createElement('span'); s.textContent = tk; s.style.setProperty('--i', tokens.length); frag.appendChild(s); tokens.push(tk); spans.push(s);
      });
      text += part;
    });
    el.textContent = ''; el.appendChild(frag);
    return { text: text, tokens: tokens, spans: spans };
  }
  scenes.forEach(function (sc) {
    if (sc.words) sc.chars = spanify(sc.words).tokens.length;
    if (sc.type) {
      // 打字的節奏：中文一個字約 50 毫秒、英數一個詞 70 毫秒，逗號頓號停一下、句號破折號停久一點；用固定的亂數讓每次都一樣
      // 有卡片的場景（讀取、思考）：打到一張卡的名稱就停 HOLD 秒，卡片看得清楚了再往下打
      var sp = spanify(sc.type), t = 0, seed = 7, offs = [], pos = 0;
      var keys = sc.steps.length ? sc.steps.map(function (el) { return el.getAttribute('data-hub-step'); }) : sc.tabs.map(function (el) { return el.textContent.trim(); });
      var ends = keys.map(function (key) { var at = key ? sp.text.indexOf(key) : -1; return at < 0 ? -1 : at + key.length; });
      sc.spans = sp.spans;
      sp.tokens.forEach(function (tk) {
        seed = (seed * 9301 + 49297) % 233280;
        t += /[A-Za-z0-9]/.test(tk) ? 0.07 : 0.034 + 0.03 * seed / 233280;
        sc.sched.push(t); pos += tk.length; offs.push(pos);
        if (sc.steps.length && ends.indexOf(pos) > -1) t += HOLD;
        else if (/[，、]/.test(tk)) t += 0.16; else if (/[。：；—？！]/.test(tk)) t += 0.26;
      });
      sc.typeEnd = t;
      // 打到某一步的名稱時，那一步跟著亮起
      sc.keyAt = keys.map(function (key) {
        var at = key ? sp.text.indexOf(key) : -1; if (at < 0) return -1;
        for (var j = 0; j < offs.length; j++) if (offs[j] >= at + key.length) return sc.sched[j];
        return -1;
      });
    }
    var half = sc.rows.length / 2;
    if (sc.revealAt) {             // 比較：左邊（自行使用 AI 工具）先一列一列出現 → 光束穿過球 → 右邊 Jubo AI 的卡片彈出，再一列一列出現
      sc.rows = sc.rows.map(function (el, j) { return { el: el, at: j < half ? 0.45 + j * 0.22 : sc.revealAt + 0.35 + (j - half) * 0.2 }; });
      sc.popAt = sc.revealAt + 0.35 + half * 0.2 + 0.45;
    } else {
      sc.rows = sc.rows.map(function (el, j) { return { el: el, at: 0.45 + (j % half) * 0.34 + (j >= half ? 0.17 : 0) }; });   // 左右一對一對出現
      sc.popAt = sc.words ? 1.25 : sc.rows.length ? 0.45 + half * 0.34 + 0.3 : 0.4;
    }
    sc.pops = sc.pops.map(function (el) { $$('.jubo-ai-hub_chip', el).forEach(function (c, j) { c.style.setProperty('--i', j); }); return { el: el, done: false }; });
    sc.persons.forEach(function (el, j) { el._at = 0.65 + 1.8 * (j + 0.5) / sc.persons.length; });   // 掃光經過那張照片時亮起
    sc.end = Math.max(1.4, sc.popAt + 1.2, sc.type ? 2 + sc.typeEnd + 0.6 : 0, sc.hands.length ? 3.4 : 0, sc.persons.length ? 3.6 : 0);
    sc.tabs.forEach(function (el, i) {
      if (!sc.steps.length) return;
      el.addEventListener('click', function () { if (state.mode === 'pin' && sc.on) sc.base = { k: i, e: (performance.now() - sc.t0) / 1000 + 4, every: EVERY }; });
    });
  });

  // 比較：手機上兩張卡疊在同一個位置，光把「自行使用 AI 工具」換成 Jubo AI，所以第一張卡多留 d 秒讓人看完再換
  function retime(sc, d) {
    if (!sc.revealAt) return;
    var half = sc.rows.length / 2;
    sc.run.first = 1.5 + d; sc.orbAt = [[2.5 + d, 'read'], [6.6 + d, 'idle']]; sc.revealAt = 4.35 + d;
    sc.rows.forEach(function (r, j) { if (j >= half) r.at = sc.revealAt + 0.35 + (j - half) * 0.2; });
    sc.popAt = sc.revealAt + 0.35 + half * 0.2 + 0.45;
  }
  var PHONE_HOLD = 1.2;

  function setSteps(sc, k) {
    if (k === sc.step) return;
    sc.step = k;
    var n = sc.steps.length || sc.tabs.length, fillAll = !sc.steps.length;      // 沒有卡片的場景（產出）：走過的步驟都留著亮
    sc.steps.forEach(function (el, i) { flag(el, 'data-current', i === k); flag(el, 'data-past', k >= 0 && i < k); });
    sc.tabs.forEach(function (el, i) { el.classList.toggle('is-current', fillAll ? i <= k : i === k); });
    if (sc.fill) sc.fill.style.setProperty('--f', (n ? clamp((k + 1) / n, 0, 1) : 0).toFixed(3));
  }
  function lightUp(list, k) { list.forEach(function (el, i) { flag(el, 'data-current', i === k); }); }
  function setVerb(sc, i) {                      // 思考模式的狀態字（擷取紀錄…、推理中…），每換一個就重新播一次淡入
    if (!sc.status || sc.verb === i) return;
    sc.verb = i;
    if (i < 0) { sc.status.textContent = sc.label; sc.status.removeAttribute('data-hub-verb'); return; }
    sc.status.textContent = sc.verbs[i];
    sc.status.setAttribute('data-hub-verb', sc.status.getAttribute('data-hub-verb') === 'a' ? 'b' : 'a');
  }
  function setRun(sc, k, side) {                 // 光束／掃光：a、b 輪流換，CSS 動畫才會每次重播
    if (!sc.run || !sc.run.el || k === sc.runK) return;
    sc.runK = k;
    var ab = k % 2 ? 'b' : 'a', pulse = state.mode === 'pin' && (sc.name === 'compare' || sc.rays);
    if (k < 0) {
      sc.run.el.removeAttribute('data-hub-run'); sc.run.el.removeAttribute('data-hub-side'); sc.el.removeAttribute('data-hub-pulse');
      if (host && (host.getAttribute('data-hub-pulse') || '').indexOf(sc.name + '-') === 0) host.removeAttribute('data-hub-pulse');
      return;
    }
    if (sc.rays && pulse) aim(sc);
    sc.run.el.setAttribute('data-hub-run', ab);
    if (side) sc.run.el.setAttribute('data-hub-side', side); else sc.run.el.removeAttribute('data-hub-side');
    if (!pulse) return;
    if (host) host.setAttribute('data-hub-pulse', sc.name + '-' + ab);   // 球跟著光脹大、回彈（head.html 的 jah-gulp、jah-charge）
    sc.el.setAttribute('data-hub-pulse', ab);      // 產出：四張卡同時收到；比較：Jubo AI 卡片外框亮起
    if (sc.rays && pin) pin.replay = performance.now() + REPLAY_AT;
  }
  function aim(sc) {                             // 四道光：從球緣（RIM）指向每張卡朝向球的那一邊的中點（桌機卡片在左右兩側；手機在上下）
    var b = sc.beams.getBoundingClientRect(), s = sc.slot.getBoundingClientRect();
    var cx = s.left + s.width / 2, cy = s.top + s.height / 2, R = s.width / 2 * RIM;
    sc.rays.forEach(function (ray, i) {
      var h = sc.hands[i].getBoundingClientRect();
      var tx = state.phone ? h.left + h.width / 2 : h.left > cx ? h.left : h.right, ty = state.phone ? (h.top > cy ? h.top : h.bottom) : h.top + h.height / 2;
      var dx = tx - cx, dy = ty - cy, d = Math.sqrt(dx * dx + dy * dy), a = Math.atan2(dy, dx);
      ray.style.left = (cx - b.left + R * Math.cos(a)).toFixed(1) + 'px';
      ray.style.top = (cy - b.top + R * Math.sin(a)).toFixed(1) + 'px';
      var run = Math.max(24, d - R).toFixed(1) + 'px';
      ray.style.width = run; ray.style.setProperty('--jah-run', run);   // 光頭從球緣走到卡片邊
      ray.style.transform = 'rotate(' + a.toFixed(4) + 'rad)';
    });
  }
  function settleParts(sc, wait) {               // 比較的 Jubo AI 卡、交給人員確認、照片：wait 是進場前，否則直接顯示
    setVerb(sc, -1); setRun(sc, -1); sc.orbK = 0; sc.lit = -2;
    if (sc.reveal) { flag(sc.reveal, 'data-hub-wait', wait); flag(sc.el, 'data-hub-revealed', !wait); }   // 手機：卡片換成 Jubo AI 之後，第一張卡淡出
    sc.hands.concat(sc.persons).forEach(function (el) { flag(el, 'data-hub-wait', wait); el.removeAttribute('data-current'); });
  }
  // 進場前的樣子：文字還沒出現、標籤還沒跳出來、數字從 00 開始
  function arm(sc) {
    settleParts(sc, true);
    sc.base = null; sc.playing = false;
    if (sc.words) setVar(sc.words, '--lit', 0);
    if (sc.type) { setVar(sc.type, '--typed', 0); caret(sc, -1); }
    if (sc.trace) sc.trace.removeAttribute('data-hub-thinking');
    sc.pops.forEach(function (p) { p.done = false; p.el.removeAttribute('data-hub-popped'); p.el.setAttribute('data-hub-wait', ''); });
    sc.rows.forEach(function (r) { r.el.setAttribute('data-hub-wait', ''); });
    if (sc.count) sc.count.textContent = '00';
    setSteps(sc, -1);
  }
  // 靜態版面：全部直接顯示
  function rest(sc) {
    settleParts(sc, false);
    sc.base = null; sc.playing = false; sc.on = false; sc.el.removeAttribute('data-on');
    if (sc.words) setVar(sc.words, '--lit', null);
    if (sc.type) { setVar(sc.type, '--typed', null); caret(sc, -1); }
    if (sc.trace) sc.trace.removeAttribute('data-hub-thinking');
    sc.pops.forEach(function (p) { p.done = true; p.el.removeAttribute('data-hub-popped'); p.el.removeAttribute('data-hub-wait'); });
    sc.rows.forEach(function (r) { r.el.removeAttribute('data-hub-wait'); });
    if (sc.count) sc.count.textContent = sc.count.getAttribute('data-hub-count');
    sc.step = -2; sc.steps.forEach(function (el) { el.removeAttribute('data-current'); el.removeAttribute('data-past'); });
    sc.tabs.forEach(function (el) { el.classList.remove('is-current'); });
  }
  function caret(sc, i) {
    if (sc.caret === i) return;
    if (sc.caret >= 0 && sc.spans[sc.caret]) sc.spans[sc.caret].removeAttribute('data-caret');
    sc.caret = i;
    if (i >= 0 && sc.spans[i]) sc.spans[i].setAttribute('data-caret', '');
  }
  function play(sc, now) {
    var e = (now - sc.t0) / 1000, n = sc.steps.length || sc.tabs.length, i;
    if (sc.words) setVar(sc.words, '--lit', Math.round((sc.chars + 5) * clamp((e - 0.25) / 1.0, 0, 1)));
    for (i = 0; i < sc.rows.length; i++) if (e >= sc.rows[i].at && sc.rows[i].el.hasAttribute('data-hub-wait')) sc.rows[i].el.removeAttribute('data-hub-wait');
    for (i = 0; i < sc.pops.length; i++) if (e >= sc.popAt && !sc.pops[i].done) { sc.pops[i].done = true; sc.pops[i].el.removeAttribute('data-hub-wait'); sc.pops[i].el.setAttribute('data-hub-popped', ''); }
    if (sc.count) { var v = pad(Math.round((parseInt(sc.count.getAttribute('data-hub-count'), 10) || 0) * smooth((e - 0.2) / 1.3))); if (sc.count.textContent !== v) sc.count.textContent = v; }
    var te = e - sc.typeAt, typed = 0;
    if (sc.type) {
      while (typed < sc.sched.length && sc.sched[typed] <= te) typed++;
      setVar(sc.type, '--typed', typed);
      var typing = te >= -0.3 && typed < sc.sched.length;
      caret(sc, typing && typed > 0 ? typed - 1 : -1);
      if (sc.trace) flag(sc.trace, 'data-hub-thinking', sc.steps.length ? e >= 0 : typing);   // 讀取、思考：整幕都在進行；產出：打完就結束
    }
    if (sc.verbs) setVerb(sc, sc.trace && sc.trace.hasAttribute('data-hub-thinking') ? Math.floor(Math.max(0, e) / VERB) % sc.verbs.length : -1);
    // 比較：Jubo AI 的卡片在光束穿過球之後彈出；球在光束進來時換成「讀取」，卡片出現後回到待機
    if (sc.reveal && e >= sc.revealAt && sc.reveal.hasAttribute('data-hub-wait')) { sc.reveal.removeAttribute('data-hub-wait'); sc.el.setAttribute('data-hub-revealed', ''); }
    if (sc.orbAt && pin && state.mode === 'pin' && sc.orbK < sc.orbAt.length && e >= sc.orbAt[sc.orbK][0]) { pin.target = sc.orbAt[sc.orbK][1]; want(pin.target, true); sc.orbK++; }
    // 交給人員確認：星芒迸發後四張卡依序彈出，之後光束輪流送往其中一張
    for (i = 0; i < sc.hands.length; i++) { var h = sc.hands[HAND_ORDER[i]]; if (h && e >= sc.handAt + i * 0.25 && h.hasAttribute('data-hub-wait')) h.removeAttribute('data-hub-wait'); }
    // 照片：掃光經過時亮起，之後輪流強調其中一張
    for (i = 0; i < sc.persons.length; i++) if (e >= sc.persons[i]._at && sc.persons[i].hasAttribute('data-hub-wait')) sc.persons[i].removeAttribute('data-hub-wait');
    if (sc.persons.length) { var pk = e < 3.4 ? -1 : Math.floor((e - 3.4) / 3.2) % sc.persons.length; if (pk !== sc.lit) { sc.lit = pk; lightUp(sc.persons, pk); } }
    if (sc.rays && state.mode === 'pin') {       // 產出（釘住）：卡片都出來之後，每 PULSE 秒迸發一次，四張卡同時收到
      var p0 = sc.handAt + sc.hands.length * 0.25 + 0.9;
      setRun(sc, e < p0 ? -1 : Math.floor((e - p0) / PULSE));
    } else if (sc.run) {
      var first = sc.hands.length ? sc.handAt - 0.2 : sc.run.first, rk = e < first ? -1 : Math.floor((e - first) / sc.run.every);
      var hk = sc.hands.length && rk >= 1 ? HAND_ORDER[(rk - 1) % sc.hands.length] : -1;
      setRun(sc, rk, hk < 0 ? null : hk < 2 ? 'l' : 'r');
      if (sc.hands.length && hk !== sc.lit) { sc.lit = hk; lightUp(sc.hands, hk); }
    }
    if (n) {
      var k = sc.steps.length ? 0 : -1;
      if (sc.base) k = (sc.base.k + Math.floor(Math.max(0, e - sc.base.e) / sc.base.every)) % n;
      else {
        for (i = 0; i < n; i++) if (sc.keyAt[i] >= 0 && te >= sc.keyAt[i]) k = i;
        if (sc.steps.length && state.mode === 'pin' && te >= sc.typeEnd + 1.2) sc.base = { k: (k + 1) % n, e: e, every: EVERY };   // 打完之後每 EVERY 秒換下一張，一直循環
      }
      setSteps(sc, e < 0 ? (sc.steps.length ? 0 : -1) : k);
    }
    if (state.mode !== 'pin' && e > sc.end) sc.playing = false;
  }

  /* ------------------------------------------------------------------ *
   * 版面模式、導覽列高度、每個場景裡球的位置
   * ------------------------------------------------------------------ */
  var pin = null, vw = 0, vh = 0, hw = 0, hh = 0;
  function measure() {
    html.style.setProperty('--jah-nav', (nav ? nav.offsetHeight : 0) + 'px');
    state.mode = mqPin.matches || mqPhone.matches ? 'pin' : 'flow';
    state.phone = state.mode === 'pin' && !mqPin.matches;
    state.reduced = mqReduced.matches;
    html.setAttribute('data-hub-mode', state.mode);
    // 舞台高度用量的：手機瀏覽器的網址列收起、展開時 innerHeight 會變，但舞台與球的畫布是 100vh（網址列收起時的高度），不會變
    vw = window.innerWidth; vh = (state.mode === 'pin' && stage.offsetHeight) || window.innerHeight;
    // 球的畫布：桌機是 133vh × 100vh，手機縮成看得到高度的 70%（head.html），放大倍率接近 1，合成層小很多；位置一律用量到的大小算
    hh = (host && host.offsetHeight) || vh; hw = (host && host.offsetWidth) || hh * 4 / 3;
    scenes.forEach(function (sc) { retime(sc, state.phone ? PHONE_HOLD : 0); });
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
  function setupPin() {
    if (pin || !host || !HAS) return;
    var c = doc.createElement('canvas'); c.width = 960; c.height = 720;
    if (!c.getContext('2d')) return;
    host.appendChild(c); pin = new Screen(c, false);
  }
  function place(sc, glide) {                    // 球移到這一幕的位置；換幕時用 CSS transition 滑過去
    if (!host || !sc || !sc.o) return;
    var scale = sc.o.d / (2 * BUBBLE.r * hh);
    var t = 'translate3d(' + (sc.o.x - scale * hw / 2).toFixed(1) + 'px,' + (sc.o.y - scale * hh * BUBBLE.cy).toFixed(1) + 'px,0) scale(' + scale.toFixed(4) + ')';
    if (!glide && host._t === t) return;           // 手機捲動時網址列收放會觸發 resize：位置沒變就不動，正在滑動的球不會被打斷
    host._t = t;
    flag(host, 'data-hub-glide', !!glide);
    host.style.transform = t;
  }
  function progress() {
    var r = film.getBoundingClientRect(), span = r.height - vh;
    return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
  }
  function sceneAt(p) {                          // 往回捲時多留一點餘裕，停在交界處不會來回跳
    var n = scenes.length, cur = state.idx, i = clamp(Math.floor(p * n), 0, n - 1);
    if (cur >= 0 && i < cur && p > cur / n - 0.012) i = cur;
    return i;
  }
  function enter(i, now, instant) {
    var prev = scenes[state.idx], sc = scenes[i];
    if (prev && prev !== sc) { prev.on = false; prev.el.removeAttribute('data-on'); arm(prev); }
    state.idx = i; state.scene = sc.name;
    sc.on = true; sc.el.setAttribute('data-on', ''); stage.setAttribute('data-hub-at', sc.name);
    var burst = sc.orb === 'answer' && !!prev && prev.orb === 'think' && i > prev.i && !instant;   // 從「思考」往下進到「產出」：先迸發一次
    sc.handAt = burst ? 1.7 : 0.5;
    sc.typeAt = sc.hands.length ? sc.handAt + 1.3 : burst ? 1.9 : 0.6;
    sc.t0 = now + (instant ? 0 : 350); sc.base = null;
    place(sc, !instant);
    state.orb = sc.orb; want(sc.orb, true);
    if (pin) { pin.burst = burst; pin.target = sc.orb; if (burst) pin.going = ''; }
    if (scenes[i + 1]) want(scenes[i + 1].orb);
  }
  /* ------------------------------------------------------------------ *
   * 一次捲動換一幕（Terris 2026-12-16：要往下滑好幾次才換，改成只要有捲動的動作就換）
   * 釘住時，滾輪、觸控板、手指一滑、方向鍵／PageDown／空白鍵都只換一幕：直接跳到那一幕在影片段裡的位置。
   * 舞台是 sticky，跳過去畫面不會動，只有換幕的動畫。觸控板放手後的慣性在同一個手勢裡，不會再換第二幕。
   * 最後一幕再往下：平滑捲到下一個區塊；從下面往上捲回來：停在最後一幕。第一幕往上、影片段外面都照原本的捲動。
   * 滾輪在 window 的捕獲階段攔下，站上的 Lenis（Slater 建立）收不到這次捲動；Lenis 停止時（Cookie 設定開著）不處理。
   * ------------------------------------------------------------------ */
  var LOCK = 700;          // 換幕後多久才接受下一次捲動（毫秒）；球滑過去要 1.15 秒，這時已經看得出換到哪
  var KEY_LOCK = 400;      // 按鍵可以快一點
  var GAP = 220;           // 滾輪事件間隔超過這個（而且力道沒有在減弱），就算新的一次捲動
  var SLOW = 500;          // 間隔超過這個，不管力道都算新的一次（慣性中頁面卡住不到半秒，不會誤判）
  var SWIPE = 28;          // 手指滑多少像素算一次
  var gest = { at: -1e9, lock: 0, last: 0, prev: 0, hold: false, out: false, input: -1e9 };   // input：使用者最後一次滾輪、按鍵或觸控的時間
  function lenisOK() { var l = window.lenis; return l && l.scrollTo ? l : null; }
  function filmTop() { return window.pageYOffset + film.getBoundingClientRect().top; }
  function spot(i) {                             // 第 i 幕在影片段裡的捲動位置（那一段的正中間；第一幕是影片段開頭）
    var span = film.offsetHeight - vh;
    return Math.round(filmTop() + (i > 0 ? span * (i + 0.5) / scenes.length : 0));
  }
  function jump(y) {                             // 瞬間跳到 y（舞台釘住，看不出捲動）
    var l = lenisOK();
    if (l) l.scrollTo(y, { immediate: true, force: true });
    else { try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); } }
    wasIn = inFilm(); lastY = window.pageYOffset;   // 自己跳的不算「從外面捲進來」
    kick();
  }
  function inFilm() {                            // 舞台正釘在畫面上
    if (state.mode !== 'pin' || state.idx < 0) return false;
    var r = film.getBoundingClientRect();
    return r.top <= 1 && r.bottom >= vh - 1;
  }
  function busy(now, min) { return now - gest.at < (gest.out ? gest.lock : Math.min(gest.lock, min)); }
  function step(dir, now) {                      // dir：+1 下一幕、-1 上一幕。回傳 false 表示交給原本的捲動
    var i = state.idx + dir;
    if (i < 0) return false;
    gest.at = now; gest.hold = true; gest.out = false; gest.lock = LOCK;
    if (i < scenes.length) { jump(spot(i)); return true; }
    var y = filmTop() + film.offsetHeight, l = lenisOK();   // 最後一幕之後：平滑捲到下一個區塊
    gest.out = true; gest.lock = 1300;
    if (l) l.scrollTo(y, { duration: 1.2, lock: true, force: true });
    else window.scrollTo({ top: y, behavior: 'smooth' });
    return true;
  }
  function wheel(e) {
    if (e.ctrlKey || state.mode !== 'pin' || (window.lenis && window.lenis.isStopped)) return;
    gest.input = performance.now();
    var dy = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? vh : 1);
    if (!dy || Math.abs(e.deltaX) > Math.abs(dy)) return;          // 左右滑（上一頁手勢）不攔
    if (e.target && e.target.closest && e.target.closest('[data-lenis-prevent]')) return;
    entry();                                     // 捲進影片段的那一格還沒發 scroll 事件時，先接住
    var now = performance.now(), a = Math.abs(dy);
    var t = e.timeStamp > 0 && Math.abs(e.timeStamp - now) < 1000 ? e.timeStamp : now;   // 用事件發生的時間量間隔：頁面忙一下時不會誤判成新的一次
    var gap = t - gest.last;
    // 新的一次捲動：停了比較久；或停了一下而且力道沒有在減弱（滑鼠一格一格）；或力道突然加倍（慣性還沒停又滑了一次）。
    // 力道在減弱的就是慣性的尾巴，中間卡了一下也不算新的一次
    var fresh = gap > SLOW || (gap > GAP && a >= gest.prev && a >= 4) || (a > 24 && a > 2 * gest.prev);
    gest.last = t; gest.prev = a;
    if (fresh && !busy(now, LOCK)) gest.hold = false;
    if (gest.hold) { e.preventDefault(); e.stopPropagation(); return; }   // 同一次捲動的後續（含慣性）一律吞掉
    if (!inFilm() || (state.idx === 0 && dy < 0)) return;
    if (step(dy > 0 ? 1 : -1, now)) { e.preventDefault(); e.stopPropagation(); }
  }
  function typing(el) { return el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)); }
  function key(e) {
    if (state.mode !== 'pin' || e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key, t = e.target, dir = 0;
    if (k === 'ArrowDown' || k === 'PageDown') dir = 1;
    else if (k === 'ArrowUp' || k === 'PageUp') dir = -1;
    else if (k === ' ' || k === 'Spacebar') dir = e.shiftKey ? -1 : 1;
    if (!dir || typing(t)) return;                 // Home、End 等照原本的走
    gest.input = performance.now(); entry();
    if (e.defaultPrevented || (window.lenis && window.lenis.isStopped) || !inFilm()) return;
    if (dir && (k === ' ' || k === 'Spacebar') && t && t.closest && t.closest('a,button,[role="button"],summary,label')) return;
    var now = performance.now();
    if (busy(now, KEY_LOCK)) { e.preventDefault(); return; }
    if (state.idx === 0 && dir < 0) return;
    if (step(dir, now)) e.preventDefault();
  }
  var touch = null;
  function touchStart(e) { var p = e.touches[0]; touch = e.touches.length === 1 && p ? { x: p.clientX, y: p.clientY, mode: '' } : null; }
  function touchMove(e) {
    if (!touch || state.mode !== 'pin' || (window.lenis && window.lenis.isStopped)) return;
    var p = e.touches[0], dx = p.clientX - touch.x, dy = p.clientY - touch.y;   // dy > 0：手指往下拉＝往上捲
    gest.input = performance.now();
    if (!touch.mode) {
      entry();
      if (touch.mode) { if (e.cancelable) e.preventDefault(); return; }
      if (Math.abs(dx) < 3 && Math.abs(dy) < 3) { if (inFilm() && e.cancelable) e.preventDefault(); return; }
      touch.mode = !inFilm() || (state.idx === 0 && dy > 0 && Math.abs(dy) >= Math.abs(dx)) || gest.out ? 'native' : 'step';
    }
    if (touch.mode !== 'step') return;
    if (e.cancelable) e.preventDefault();
    if (touch.done || Math.abs(dy) < SWIPE || Math.abs(dy) < Math.abs(dx)) return;
    var now = performance.now();
    if (busy(now, LOCK)) return;
    touch.done = true;
    step(dy < 0 ? 1 : -1, now);
  }
  // 從影片段外面捲進來（Lenis 的平滑捲動或手機的慣性還在走）：停在最靠近的那一端，不會一口氣滑過好幾幕
  var wasIn = false, lastY = 0, lifted = -1e9;
  function brake() {                             // 手指或慣性還在捲：根元素暫時不能捲，瀏覽器就停下這次捲動
    var was = html.style.overflow;
    html.style.overflow = 'hidden';
    setTimeout(function () { html.style.overflow = was; }, 160);
  }
  function entry() {
    var y = window.pageYOffset, on = inFilm(), now = performance.now();
    if (gest.out && now - gest.at > gest.lock) gest.out = false;   // 平滑捲出去的那一段結束了
    // 只在使用者自己捲進來時（1.2 秒內有滾輪、按鍵或觸控）才接住；程式捲動（回到頂端、錨點連結）照原本的走
    var user = now - gest.input < 1200 || !!touch || now - lifted < 1500;
    if (on && !wasIn && !gest.out && user && y !== lastY) {     // Lenis 收尾時每格移動不到 1px，也要接得住
      var t = spot(y < lastY ? scenes.length - 1 : 0);
      gest.at = now; gest.lock = 400; gest.hold = true;
      if (touch || now - lifted < 1500) { brake(); if (touch) { touch.mode = 'step'; touch.done = true; } }
      if (Math.abs(t - y) > 2) { jump(t); return; }
    }
    wasIn = on; lastY = y;
  }
  // 鍵盤走到不在畫面上的場景時，跳到那一幕
  scenes.forEach(function (sc) { sc.el.addEventListener('focusin', function () { if (state.mode === 'pin' && !sc.on) jump(spot(sc.i)); }); });

  /* ------------------------------------------------------------------ *
   * 一般捲動：每個場景的球各自播放，文字捲到時出場一次
   * ------------------------------------------------------------------ */
  var players = [], watching = false;
  function setupFlow() {
    if (watching || !('IntersectionObserver' in window)) return;
    watching = true;
    scenes.forEach(function (sc) {
      new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting || state.mode !== 'flow' || state.reduced || sc.seen) return;
        sc.seen = true; sc.t0 = performance.now() + 150; sc.handAt = 0.5; sc.typeAt = sc.hands.length ? 1.8 : 0.6; sc.playing = true; kick();
      }, { rootMargin: '0px 0px -25% 0px' }).observe(sc.el);   // 場景上緣進到畫面下方四分之一就開始；用比例門檻的話，比三個畫面還高的場景（小手機上的「運用」）永遠不會開始
      if (!HAS || !sc.slot || !$('.jubo-ai-hub_still', sc.slot)) return;
      var c = doc.createElement('canvas'); c.className = 'jah-canvas'; c.width = c.height = 540;
      if (!c.getContext('2d')) return;
      sc.slot.appendChild(c);
      var pl = { sc: sc, scr: new Screen(c, true), vis: false };
      players.push(pl);
      new IntersectionObserver(function (es) {
        pl.vis = es[0].isIntersecting;
        if (!pl.vis || state.mode !== 'flow' || state.reduced) return;
        want(sc.orb, true);
        if (sc.orb === 'answer') { want('burst'); if (!pl.scr.a) { want('think'); pl.scr.target = 'think'; pl.first = true; } }
        else pl.scr.target = sc.orb;
        kick();
      }, { rootMargin: '25% 0px' }).observe(sc.slot);
    });
  }

  /* ------------------------------------------------------------------ *
   * 迴圈：只在影片段看得到、分頁在前景時才跑
   * ------------------------------------------------------------------ */
  var raf = 0, filmVisible = true;
  function tick(now) {
    raf = 0;
    if (doc.hidden) return;
    tickId++;
    if (tickId % 120 === 0) sweep();
    if (state.mode === 'pin') {
      if (!filmVisible) return;
      var i = sceneAt(progress());
      if (i !== state.idx) enter(i, now, false);
      var sc = scenes[state.idx];
      if (sc) play(sc, now);
      if (pin && tickScreen(pin, now)) { state.drawn++; if (!html.hasAttribute('data-hub-film')) html.setAttribute('data-hub-film', 'on'); }
      raf = requestAnimationFrame(tick);
    } else if (!state.reduced) {
      var any = false;
      scenes.forEach(function (s) { if (s.playing) { any = true; play(s, now); } });
      players.forEach(function (pl) {
        if (!pl.vis) return;
        any = true;
        if (pl.first && pl.scr.a && clips.burst && clips.burst.ready && clips.answer && clips.answer.ready) { pl.first = false; pl.scr.burst = true; pl.scr.target = 'answer'; }   // 產出：第一次看到時迸發一次，之後停在星芒
        if (tickScreen(pl.scr, now)) { state.drawn++; flag(pl.sc.slot, 'data-hub-live', true); }
      });
      if (any) raf = requestAnimationFrame(tick);
    }
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  function layout() {
    var was = state.mode;
    measure();
    if (state.mode === 'pin') {
      setupPin(); want('idle', true);
      if (was !== 'pin' || state.idx < 0) {
        scenes.forEach(function (sc) { sc.on = false; sc.el.removeAttribute('data-on'); arm(sc); if (sc.slot) sc.slot.removeAttribute('data-hub-live'); });
        state.idx = -1; enter(sceneAt(progress()), performance.now(), true);
        ['read', 'think', 'burst', 'answer'].forEach(function (n) { want(n); });
      } else place(scenes[state.idx], false);
    } else {
      state.idx = -1; stage.removeAttribute('data-hub-at'); html.removeAttribute('data-hub-film');
      if (host) { host.style.transform = ''; host._t = ''; host.removeAttribute('data-hub-glide'); }
      if (state.reduced || !('IntersectionObserver' in window)) scenes.forEach(function (sc) { rest(sc); if (sc.slot) sc.slot.removeAttribute('data-hub-live'); });
      else { scenes.forEach(function (sc) { sc.on = false; sc.el.removeAttribute('data-on'); if (sc.seen) rest(sc); else arm(sc); sc.step = -2; setSteps(sc, -1); }); setupFlow(); }
    }
    cover();
    kick();
  }

  /* 導覽列：這一頁一直收起（Terris 2026-12-15：往上捲回首屏也不要出現）。只在鍵盤 focus 進到導覽列時由 head 的 CSS 暫時顯示，
   * 所以這裡不需要程式；導覽列不是固定在畫面上的，捲過影片段之後本來就不在畫面裡。 */

  /* ------------------------------------------------------------------ *
   * 站上的頁面背景：舞台蓋滿畫面時讓它休息
   * 那一層是固定滿版、50px 模糊、漸層位置持續變動，躲在舞台不透明的天空後面看不到，
   * 卻讓瀏覽器每一格都重畫整個畫面。這裡只加屬性，樣式在這一頁的 head；不動共用元件本身。
   * ------------------------------------------------------------------ */
  var covered = null;
  function cover() {
    var r = stage.getBoundingClientRect(), on = r.top < 1 && r.bottom > window.innerHeight - 1;
    if (on !== covered) { covered = on; flag(html, 'data-hub-cover', on); }
  }
  window.addEventListener('scroll', function () { cover(); entry(); }, { passive: true });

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
  wasIn = inFilm(); lastY = window.pageYOffset;
  window.addEventListener('wheel', wheel, { passive: false, capture: true });
  window.addEventListener('keydown', key);
  window.addEventListener('touchstart', touchStart, { passive: true });
  window.addEventListener('touchmove', touchMove, { passive: false });
  window.addEventListener('touchend', function () { touch = null; lifted = performance.now(); }, { passive: true });
  window.addEventListener('touchcancel', function () { touch = null; lifted = performance.now(); }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { filmVisible = es[0].isIntersecting; if (filmVisible) kick(); }).observe(film);
    if (explorer && panel) {
      var seen = false;
      new IntersectionObserver(function (es) { if (es[0].isIntersecting && !seen) { seen = true; if (state.current) think(panel); } }, { threshold: 0.35 }).observe(panel);
    }
  }
  var resizeT = 0;
  window.addEventListener('resize', function () { clearTimeout(resizeT); resizeT = setTimeout(layout, 150); });
  onChange(mqReduced, layout); onChange(mqPin, layout); onChange(mqPhone, layout);
  doc.addEventListener('visibilitychange', function () { if (!doc.hidden) kick(); });
  function settle() { if (state.mode === 'pin') { measure(); place(scenes[state.idx], false); } }
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(settle);
  window.addEventListener('load', settle);

  window.__jahState = state;       // 驗收腳本讀取用
  window.__jahClips = clips;
})();
