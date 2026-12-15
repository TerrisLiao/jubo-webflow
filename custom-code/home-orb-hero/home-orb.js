/* 首頁 hero 的球（日出版，測試）。只用在 Webflow Draft 頁 home-orb-hero-draft；正式首頁沒有載入這支。
 * head.html 先在 <html> 設 data-home-orb（hero 照片藏起來），這支在 .section_hero 最前面放一層裝飾（aria-hidden）：
 *   - 進頁時球放大、低低地停在標題下方，只露出上緣一道慢慢呼吸的光（日出）；往下捲時球升起、縮小，停在四張產品畫面卡片中間。
 *   - 球停好之後，四張卡片輪流送一道光進球（卡片的紀錄化成光）：光頭碰到看得到的球緣（泡泡半徑 1.02 倍）的同一刻，球緣在那個方向亮起、球脹大再回彈。
 *     卡片和球重疊時，光從卡片中心出發、畫在卡片上面（另一層 .home-orb_beams）；不重疊時從卡片朝向球的那一邊出發。
 *   - 球的影格是 Jubo AI 頁的 idle 循環（../jubo-ai-hub/orb-frames.js 的 window.JUBO_AI_ORB），等 load 之後才下載；下載完之前顯示靜態圖。
 *   - 減少動態：球直接停在卡片中間的靜態圖，沒有捲動、影格與光。Save-Data：只用靜態圖。
 *   - 找不到 hero 的結構時拿掉 data-home-orb，照片恢復顯示。
 * 只動 transform 與 opacity；canvas 只在看得到、分頁在前景時才畫。不載入 GSAP 或 Lenis，也不碰站上既有的那一份（捲動只讀 scrollY）。
 */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement, win = window;
  if (!root.hasAttribute('data-home-orb') || win.__homeOrb) return;
  var sec = doc.querySelector('.section_hero');
  var imgw = sec && sec.querySelector('.hero_image-wrapper'), hdr = sec && sec.querySelector('.section-header_wrapper');
  if (!sec || !imgw || !hdr) { root.removeAttribute('data-home-orb'); return; }

  var BUBBLE = { cy: 0.5056, r: 0.296 };   // 球心與半徑，佔影格高度的比例（和 jubo-ai-hub/motion.js 相同）
  var RIM = 1.02;                          // 看得到的球緣＝半徑的 1.02 倍
  var S0 = 1.85;                           // 日出時放大的倍數
  var FPS = 24, EVERY = 2.4;               // 影格速度；卡片每隔幾秒送一道光
  var reduce = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var lite = !!(navigator.connection && navigator.connection.saveData);
  var state = win.__homeOrb = { mode: reduce ? 'still' : 'rise', p: 0, frames: 0, fired: 0, beams: 0 };

  function el(cls, tag) { var e = doc.createElement(tag || 'div'); e.className = cls; return e; }
  var layer = el('home-orb_layer'), over = el('home-orb_beams'), orb = el('home-orb'), body = el('home-orb_body'), still = el('home-orb_still'),
      cv = el('home-orb_canvas', 'canvas'), dawn = el('home-orb_dawn'), rim = el('home-orb_rim');
  layer.setAttribute('aria-hidden', 'true'); over.setAttribute('aria-hidden', 'true');
  cv.width = 960; cv.height = 720;
  body.appendChild(still); body.appendChild(cv);
  orb.appendChild(body); orb.appendChild(dawn); orb.appendChild(rim); layer.appendChild(orb);
  var cards = Array.prototype.slice.call(sec.querySelectorAll('.hero-ui-wrapper'));
  var beams = cards.map(function () { var b = el('home-orb_beam'); over.appendChild(b); return b; });
  state.beams = beams.length;
  sec.insertBefore(layer, sec.firstChild); sec.appendChild(over);
  if (reduce || lite) root.setAttribute('data-home-orb', 'still');

  // 位置：球心＝產品畫面區的中心；大小依畫面區決定（桌機最大 600px）。日出時往下推，讓放大後的球緣落在按鈕下方約 2.5rem。
  var g = { D: 0, ty0: 0, end: 1 }, lastY = -1;
  function layout() {
    var s = sec.getBoundingClientRect(), iw = imgw.getBoundingClientRect(), hd = hdr.getBoundingClientRect(), w = win.innerWidth;
    var D = w >= 768 ? Math.min(600, iw.height * 0.92, iw.width * 0.5) : Math.min(iw.width * 0.62, iw.height * 0.92);
    D = Math.max(120, Math.round(D));
    var cx = iw.left + iw.width / 2 - s.left, cy = iw.top + iw.height / 2 - s.top;
    var rem = parseFloat(win.getComputedStyle(root).fontSize) || 16;
    var H = D / (2 * BUBBLE.r), W = H * 4 / 3, top = D / 2 - H * BUBBLE.cy;
    orb.style.width = orb.style.height = D + 'px';
    orb.style.left = (cx - D / 2).toFixed(1) + 'px'; orb.style.top = (cy - D / 2).toFixed(1) + 'px';
    cv.style.cssText = 'width:' + W.toFixed(1) + 'px;height:' + H.toFixed(1) + 'px;left:' + (D / 2 - W / 2).toFixed(1) + 'px;top:' + top.toFixed(1) + 'px';
    still.style.cssText = 'width:' + H.toFixed(1) + 'px;height:' + H.toFixed(1) + 'px;left:' + (D / 2 - H / 2).toFixed(1) + 'px;top:' + top.toFixed(1) + 'px';
    var mid = iw.top + win.pageYOffset + iw.height / 2;
    g = { D: D, ty0: reduce ? 0 : Math.max(0, hd.bottom - s.top + 2.5 * rem + S0 * D * RIM / 2 - cy),
          end: Math.min(900, Math.max(200, (mid - win.innerHeight / 2) * 0.85)) };
    lastY = -1; rise();
  }
  function rise() {
    var y = win.pageYOffset;
    if (y === lastY) return; lastY = y;
    var p = reduce ? 1 : Math.min(1, Math.max(0, y / g.end)), e = 1 - Math.pow(1 - p, 3), sc = reduce ? 1 : S0 + (1 - S0) * e;
    orb.style.transform = 'translate3d(0,' + (g.ty0 * (1 - e)).toFixed(1) + 'px,0) scale(' + sc.toFixed(4) + ')';
    dawn.style.opacity = reduce ? '0' : Math.max(0, 1 - p * 1.6).toFixed(3);
    state.p = p;
  }

  // 影格：Jubo AI 頁的 idle 循環（96 格、4 秒），全部解碼完才淡入，相鄰兩格依時間混合
  var frames = [], ready = false, t0 = 0, asked = false, ctx = cv.getContext('2d');
  function loadFrames() {
    if (asked) return; asked = true;
    var M = win.JUBO_AI_ORB, ids = M && M.clips && M.clips.idle ? M.clips.idle.split(',') : [];
    var left = ids.length;
    ids.forEach(function (id, i) {
      var im = new Image();
      im.onload = function () { (im.decode ? im.decode() : Promise.resolve()).catch(function () {}).then(done); };
      im.src = M.base + id + '_' + M.name + 'idle-' + ('000' + i).slice(-4) + '.webp';
      frames[i] = im;
    });
    function done() { if (--left) return; ready = true; t0 = performance.now(); state.frames = frames.length; draw(t0); root.setAttribute('data-home-orb', 'live'); }
  }
  function draw(now) {
    var t = (now - t0) / 1000 * FPS, i = Math.floor(t), f = t - i, n = frames.length;
    ctx.globalAlpha = 1; ctx.drawImage(frames[i % n], 0, 0);
    if (f > 0.02) { ctx.globalAlpha = f; ctx.drawImage(frames[(i + 1) % n], 0, 0); }
  }

  // 光：從卡片出發，停在看得到的球緣；球緣在光來的方向亮起（光暈圖最亮處在 9 點鐘，所以轉「方向 − 180°」）
  var order = null, k = 0, rimRun = 'b';
  function fire() {
    var o = orb.getBoundingClientRect(), L = over.getBoundingClientRect();
    var ox = o.left + o.width / 2, oy = o.top + o.height / 2, R = o.width / 2 * RIM;
    if (!order) order = cards.map(function (c, i) { var r = c.getBoundingClientRect(); return [Math.atan2(r.top + r.height / 2 - oy, r.left + r.width / 2 - ox), i]; })
      .sort(function (a, b) { return a[0] - b[0]; }).map(function (a) { return a[1]; });   // 依方向繞一圈
    for (var tries = 0; tries < order.length; tries++) {
      var i = order[k++ % order.length], c = cards[i].getBoundingClientRect();
      if (!c.width) continue;
      var mx = c.left + c.width / 2, my = c.top + c.height / 2, ux = ox - mx, uy = oy - my;
      var t = Math.min(ux ? c.width / 2 / Math.abs(ux) : 1, uy ? c.height / 2 / Math.abs(uy) : 1, 1);   // 卡片中心往球心那條線離開卡片的點
      var sx = mx + ux * t, sy = my + uy * t;
      if (Math.sqrt((ox - sx) * (ox - sx) + (oy - sy) * (oy - sy)) - R < 48) { sx = mx; sy = my; }   // 卡片疊在球上：從卡片中心出發
      var dx = ox - sx, dy = oy - sy, run = Math.sqrt(dx * dx + dy * dy) - R;
      if (run < 48) continue;                                    // 卡片中心也在球裡：這張不送
      var b = beams[i], ab = b.getAttribute('data-run') === 'a' ? 'b' : 'a';
      b.style.cssText = 'left:' + (sx - L.left).toFixed(1) + 'px;top:' + (sy - L.top).toFixed(1) + 'px;width:' + run.toFixed(1) + 'px;--run:' + run.toFixed(1) + 'px;transform:rotate(' + Math.atan2(dy, dx).toFixed(4) + 'rad)';
      b.setAttribute('data-run', ab);
      rimRun = rimRun === 'a' ? 'b' : 'a';
      rim.style.setProperty('--r', (Math.atan2(-dy, -dx) * 180 / Math.PI - 180).toFixed(1) + 'deg');
      rim.setAttribute('data-run', rimRun); body.setAttribute('data-run', rimRun);
      state.fired++;
      return;
    }
  }

  var inView = true, next = 0;
  if ('IntersectionObserver' in win) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }).observe(layer);
  function tick(now) {
    win.requestAnimationFrame(tick);
    rise();
    if (!inView || doc.hidden) { next = 0; return; }
    if (ready) draw(now);
    if (state.p >= 0.9 && beams.length && win.innerWidth >= 768) {
      if (!next) next = now + 600;
      else if (now >= next) { fire(); next = now + EVERY * 1000; }
    } else next = 0;
  }

  var timer = 0;
  win.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(function () { order = null; layout(); }, 150); });
  layout();
  if (reduce) return;
  win.requestAnimationFrame(tick);
  if (lite) return;
  if (doc.readyState === 'complete') { layout(); loadFrames(); }
  else { win.addEventListener('load', function () { layout(); loadFrames(); }); setTimeout(loadFrames, 6000); }
})();
