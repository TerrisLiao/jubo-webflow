// Homepage hero proposal (2026-12-15, round 3): a LOCAL mockup only. It opens the live homepage in a headless browser,
// hides the hero photo and puts the Jubo AI orb (idle loop) and the Blender light sprites in its place. Nothing is
// written to Webflow and the homepage is not changed. Variants: core (orb behind the four glass cards), horizon,
// rise ("sunrise": the orb rises under the headline, then settles among the cards on scroll; the proposed one).
//
//   MEDIA=<build.py --media folder: idle/0000…0095.webp and jubo-ai-light-{comet,thread,corona}.webp> \
//     node tools/mock-homepage-orb-hero.js <core|horizon|rise> <outPrefix> ["scrollY:tenthsOfSecond,…"] [videoSeconds]
//
// Screenshots: <outPrefix>-<y>-<t>.png at DPR 2 (DPR env). Video: <outPrefix>.webm, 1440×900, scrolls to the last y.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const MEDIA = process.env.MEDIA;
if (!MEDIA || !fs.existsSync(path.join(MEDIA, 'idle', '0000.webp'))) { console.error('MEDIA must point at a folder with idle/0000.webp'); process.exit(2); }
const [variant, out] = [process.argv[2] || 'rise', process.argv[3] || 'mock-home'];
const shots = (process.argv[4] || '0:6,620:9').split(',').map(s => s.split(':').map(Number));
const videoSec = +(process.argv[5] || 0), DPR = +(process.env.DPR || 2);

(async () => {
  const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined;
  const browser = await chromium.launch({ proxy });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: videoSec ? 1 : DPR,
    ...(videoSec ? { recordVideo: { dir: path.dirname(out), size: { width: 1440, height: 900 } } } : {}) });
  const page = await ctx.newPage();
  // serve the orb frames and light sprites from this machine under the page's own origin
  await page.route('**/__mock/**', r => {
    const f = MEDIA + '/' + new URL(r.request().url()).pathname.split('/__mock/')[1];
    fs.existsSync(f) ? r.fulfill({ path: f, headers: { 'content-type': 'image/webp', 'cache-control': 'max-age=3600' } }) : r.fulfill({ status: 404 });
  });
  await page.goto('https://www.jubo-health.com/', { waitUntil: 'networkidle', timeout: 90000 }).catch(e => console.log('goto', e.message));
  await page.addStyleTag({ content: '[fs-cc="banner"],.cookie_component,[fs-cc]{display:none!important}' });
  await page.evaluate(variant => {
    const M = '/__mock/';
    const wrap = document.querySelector('.hero_main-img-wrapper'), hero = document.querySelector('.hero_image-wrapper');
    const photo = wrap.querySelector('.img-parallax-wrapper');
    photo.style.visibility = 'hidden';
    const css = document.createElement('style');
    css.textContent = `
      .mk-orb{position:absolute;left:50%;pointer-events:none;z-index:0}
      .mk-orb canvas{position:absolute;display:block;-webkit-mask-image:radial-gradient(circle closest-side,#000 58%,transparent 92%);mask-image:radial-gradient(circle closest-side,#000 58%,transparent 92%)}
      .mk-corona{position:absolute;left:-37.5%;top:-37.5%;width:175%;height:175%;background:url(${M}jubo-ai-light-corona.webp) 0 0/100% 100% no-repeat;opacity:0;transform-origin:50% 50%}
      .mk-beam{position:absolute;height:3rem;margin-top:-1.5rem;transform-origin:0 50%;pointer-events:none;z-index:1;
        -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 90%,transparent)}
      .mk-beam::after{content:"";position:absolute;top:50%;left:0;width:130%;aspect-ratio:4/1;background:url(${M}jubo-ai-light-comet.webp) 0 0/100% 100% no-repeat;opacity:0;transform:translate3d(-82%,-50%,0);transform-origin:82% 50%}
      .mk-beam.is-out::after{background-image:url(${M}jubo-ai-light-thread.webp)}
      .mk-beam[data-run="a"]::after{animation:mk-dart-a 1.15s linear both}
      .mk-beam[data-run="b"]::after{animation:mk-dart-b 1.15s linear both}
      .mk-corona[data-run="a"]{animation:mk-rim-a 1.6s ease-out .75s both}
      .mk-corona[data-run="b"]{animation:mk-rim-b 1.6s ease-out .75s both}
      @keyframes mk-dart-a{0%{opacity:0;transform:translate3d(-82%,-50%,0) scaleX(.5);animation-timing-function:cubic-bezier(.52,0,.28,1)}12%{opacity:1}76%{opacity:1;transform:translate3d(-11%,-50%,0) scaleX(1);animation-timing-function:cubic-bezier(.5,0,.75,.5)}100%{opacity:0;transform:translate3d(-9%,-50%,0) scaleX(.1)}}
      @keyframes mk-dart-b{0%{opacity:0;transform:translate3d(-82%,-50%,0) scaleX(.5);animation-timing-function:cubic-bezier(.52,0,.28,1)}12%{opacity:1}76%{opacity:1;transform:translate3d(-11%,-50%,0) scaleX(1);animation-timing-function:cubic-bezier(.5,0,.75,.5)}100%{opacity:0;transform:translate3d(-9%,-50%,0) scaleX(.1)}}
      @keyframes mk-rim-a{0%{opacity:0;transform:rotate(var(--r)) scale(.97)}24%{opacity:1;transform:rotate(var(--r)) scale(1)}100%{opacity:0;transform:rotate(var(--r)) scale(1.04)}}
      @keyframes mk-rim-b{0%{opacity:0;transform:rotate(var(--r)) scale(.97)}24%{opacity:1;transform:rotate(var(--r)) scale(1)}100%{opacity:0;transform:rotate(var(--r)) scale(1.04)}}
      .hero-ui-wrapper{z-index:2}
    `;
    document.head.appendChild(css);

    // Orb geometry: the bubble edge is 229 px from the centre of a 960×720 frame, centre at (0.5, 0.5056).
    const hb = hero.getBoundingClientRect();
    const D = variant === 'horizon' ? 1080 : 600;              // bubble diameter in CSS px
    const cy = variant === 'horizon' ? -120 + D / 2 : 330;      // bubble centre, relative to the top of .hero_image-wrapper
    const H = D * 720 / 458, W = H * 4 / 3;
    const orb = document.createElement('div'); orb.className = 'mk-orb';
    orb.style.cssText = `top:${cy - D / 2}px;width:${D}px;height:${D}px;margin-left:${-D / 2}px`;
    const cv = document.createElement('canvas'); cv.width = 960; cv.height = 720;
    cv.style.cssText = `width:${W}px;height:${H}px;left:${D / 2 - W / 2}px;top:${D / 2 - H * 0.5056}px`;
    orb.appendChild(cv);
    const corona = document.createElement('div'); corona.className = 'mk-corona'; orb.appendChild(corona);
    // anchor the orb to the full-width section, so a large orb is not cut to the container's rectangle
    const sec = document.querySelector('.section_hero'), sb = sec.getBoundingClientRect();
    orb.style.top = (hb.top - sb.top + cy - D / 2) + 'px';
    sec.style.position = 'relative'; sec.insertBefore(orb, sec.firstChild);
    hero.style.position = 'relative';
    if (variant === 'horizon') { document.querySelector('.section_hero').style.overflow = 'hidden'; }

    // play the idle loop at 24 fps (the real page uses orb-frames.js + motion.js; this is a stand-in)
    const g = cv.getContext('2d'), imgs = [];
    for (let i = 0; i < 96; i++) { const im = new Image(); im.src = `${M}idle/${String(i).padStart(4, '0')}.webp`; imgs.push(im); }
    const t0 = performance.now();
    (function draw(t) { const im = imgs[Math.floor((t - t0) / (1000 / 24)) % 96]; if (im.complete && im.naturalWidth) g.drawImage(im, 0, 0); requestAnimationFrame(draw); })(t0);

    // Light threads: each card sends its record into the orb in turn; the rim lights where it arrives.
    const cards = [...document.querySelectorAll('.hero-ui-wrapper')];
    const ob = () => { const r = orb.getBoundingClientRect(), h = hero.getBoundingClientRect(); return { x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2, rad: r.width / 2 }; };
    // rise: at the top of the page the orb is large and sits low like a sunrise under the headline; scrolling lifts it into the cards
    let p = 1;
    if (variant === 'rise') {
      const S0 = 1.85, end = 520;
      let rise = () => { p = Math.min(1, Math.max(0, scrollY / end)); const e = 1 - Math.pow(1 - p, 3);
        orb.style.transform = `translate3d(0,${(1 - e) * 95}px,0) scale(${S0 + (1 - S0) * e})`; };
      // steady sunrise rim light (same Blender corona, turned to 12 o'clock) that breathes slowly and fades out as the orb rises
      const dawn = document.createElement('div'); dawn.className = 'mk-dawn'; orb.appendChild(dawn);
      const st = document.createElement('style');
      st.textContent = `.mk-dawn{position:absolute;left:-37.5%;top:-37.5%;width:175%;height:175%;transform:rotate(90deg)}
        .mk-dawn::before{content:"";position:absolute;inset:0;background:url(/__mock/jubo-ai-light-corona.webp) 0 0/100% 100% no-repeat;animation:mk-breathe 4.8s ease-in-out infinite}
        @keyframes mk-breathe{0%,100%{opacity:.62;transform:scale(.995)}50%{opacity:1;transform:scale(1.012)}}`;
      document.head.appendChild(st);
      const rise0 = rise; rise = () => { rise0(); dawn.style.opacity = String(Math.max(0, 1 - p * 1.6)); };
      orb.style.transformOrigin = '50% 50%'; orb.style.willChange = 'transform'; rise();
      addEventListener('scroll', () => rise(), { passive: true }); if (window.lenis) lenis.on('scroll', () => rise());
    }
    const beams = cards.map(c => { const b = document.createElement('div'); b.className = 'mk-beam'; hero.appendChild(b); return b; });
    function aim() {
      const o = ob(), h = hero.getBoundingClientRect();
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        // start at the card edge that faces the orb
        const cx = Math.min(Math.max(o.x + h.left, r.left), r.right) - h.left, cyy = Math.min(Math.max(o.y + h.top, r.top), r.bottom) - h.top;
        const dx = o.x - cx, dy = o.y - cyy, dist = Math.hypot(dx, dy), len = Math.max(40, dist - o.rad * 0.97);
        const b = beams[i]; b.style.left = cx + 'px'; b.style.top = cyy + 'px'; b.style.width = len + 'px';
        b.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
        b.dataset.deg = (Math.atan2(-dy, -dx) * 180 / Math.PI).toFixed(1);   // direction orb → card
      });
    }
    aim(); addEventListener('resize', aim); addEventListener('scroll', aim, { passive: true });
    let k = 0;
    function fire() {
      aim();
      if (p < 0.9) return;   // sunrise: the steady rim light carries the first screen
      const i = k % cards.length, b = beams[i], run = (Math.floor(k / cards.length) % 2) ? 'b' : 'a';
      b.dataset.run = run;
      corona.style.setProperty('--r', (+b.dataset.deg - 180) + 'deg');   // the corona's brightest point is at 9 o'clock
      corona.dataset.run = corona.dataset.run === 'a' ? 'b' : 'a';
      k++;
    }
    setTimeout(() => { fire(); setInterval(fire, 2200); }, 900);
  }, variant);

  if (videoSec) {
    // top of the page (sunrise) → a smooth scroll down → the orb settles among the cards and the records flow in
    await page.waitForTimeout(3400);
    await page.evaluate(y => { if (window.lenis) lenis.scrollTo(y, { duration: 2.2 }); else scrollTo({ top: y, behavior: 'smooth' }); }, shots[shots.length - 1][0]);
    await page.waitForTimeout(videoSec * 1000);
    const v = page.video(); await ctx.close(); fs.renameSync(await v.path(), out + '.webm');
  } else {
    for (const [y, t] of shots) {
      await page.evaluate(y => { if (window.lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); }, y);
      await page.waitForTimeout(t * 100);
      await page.screenshot({ path: `${out}-${y}-${t}.png` });
    }
    await ctx.close();
  }
  await browser.close();
})();
