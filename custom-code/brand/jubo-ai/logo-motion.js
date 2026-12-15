/*!
 * Jubo AI 星芒標誌動畫（logo-motion.js）
 * 吃 build_logo_motion.py 產出的拆解 SVG（data-part／data-clip 標記），用 GSAP 編排四個狀態：
 *   intro()  星芒亮起 → 光沿長軸展開 → 兩片翼自光軸張開 → 星芒退成負形 → 字標逐字到位
 *   idle()   靜止的正式標誌，偶爾一道掃光與星芒閃爍
 *   think()  星芒在缺口裡四分之一圈一拍地轉，光暈呼吸，掃光來回
 *   answer() 星芒一閃、光圈擴散，回到正式標誌
 * 結束與靜止狀態一定是原稿的幾何與顏色；動畫只用遮罩、位移、等比縮放、旋轉、透明度，不拉伸標誌。
 * 用法：var logo = JuboAILogoMotion.create(svgElement, gsap); logo.intro().then(logo.idle);
 */
(function (global) {
  'use strict';
  var C = { x: 123.92, y: 59.845 };      // 標誌中心（兩片翼的 180° 對稱中心）
  var WING = 72, STREAK = 340;           // 翼的遮罩高度、光軸遮罩長度（標誌座標）

  function create(root, gsap, options) {
    options = options || {};
    var reduced = options.reducedMotion != null ? options.reducedMotion
      : !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var q = function (s) { return root.querySelector(s); };
    var qa = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
    var el = {
      a: q('[data-part="blade-a"]'), b: q('[data-part="blade-b"]'), blades: q('[data-part="blades"]'),
      clipA: q('[data-clip="blade-a"]'), clipB: q('[data-clip="blade-b"]'), clipF: q('[data-clip="flare"]'),
      flare: q('[data-part="flare"]'), star: q('[data-part="star"]'), halo: q('[data-part="halo"]'),
      ring: q('[data-part="ring"]'), sweep: q('[data-part="sweep"]'), letters: qa('[data-part="letter"]')
    };
    var origin = C.x + ' ' + C.y, loop = null;

    function wings(h) {                    // 兩片翼自光軸往上、往下張開
      el.clipA.setAttribute('y', C.y + 2 - h); el.clipA.setAttribute('height', h);
      el.clipB.setAttribute('height', h);
    }
    function streak(w) {                   // 光沿長軸自中心往兩端展開
      el.clipF.setAttribute('x', C.x - w / 2); el.clipF.setAttribute('width', w);
    }
    function stop() { if (loop) { loop.kill(); loop = null; } }

    /** 正式標誌的靜止狀態：只剩兩片翼與字標。 */
    function rest() {
      stop(); wings(WING); streak(STREAK);
      gsap.set([el.a, el.b, el.blades], { opacity: 1, x: 0, y: 0, scale: 1, svgOrigin: origin });
      gsap.set(el.letters, { opacity: 1, y: 0, scale: 1 });
      gsap.set([el.flare, el.star, el.halo, el.ring, el.sweep], { opacity: 0 });
      gsap.set(el.star, { scale: 1, rotation: 0, svgOrigin: origin });
      gsap.set(el.ring, { scale: 1, svgOrigin: origin });
      root.setAttribute('data-logo-state', 'rest');
    }

    function sweepTween(tl, at, duration) {  // 一道沿長軸掃過兩片翼的高光
      tl.fromTo(el.sweep, { x: -210, opacity: 0 }, { x: 150, duration: duration || 0.9, ease: 'power2.inOut' , immediateRender: false }, at)
        .to(el.sweep, { opacity: 1, duration: 0.2, ease: 'none' }, at)
        .to(el.sweep, { opacity: 0, duration: 0.3, ease: 'none' }, at + (duration || 0.9) - 0.3);
    }

    function buildIntro() {
      var tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } }), w = { h: 0 }, s = { w: 0 };
      tl.add(function () { root.setAttribute('data-logo-state', 'intro'); }, 0)
        .set([el.a, el.b], { opacity: 1 }, 0)
        .set(el.letters, { opacity: 0, y: 14 }, 0)
        .set(el.flare, { opacity: 0 }, 0)
        .fromTo(w, { h: 0 }, { h: 0, duration: 0.01, onUpdate: function () { wings(w.h); } }, 0)
        .fromTo(s, { w: 0 }, { w: 0, duration: 0.01, onUpdate: function () { streak(s.w); } }, 0)
        // 1. 星芒亮起：四角星從一個點轉四分之一圈長出來
        .fromTo(el.halo, { opacity: 0, scale: 0.3, svgOrigin: origin }, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, 0.05)
        .fromTo(el.star, { opacity: 0, scale: 0, rotation: -90, svgOrigin: origin }, { opacity: 1, scale: 1.12, rotation: 0, duration: 0.7, ease: 'back.out(1.6)' }, 0.1)
        .to(el.star, { scale: 1, duration: 0.35, ease: 'power2.inOut' }, 0.8)
        // 2. 光沿長軸往兩端展開
        .to(el.flare, { opacity: 1, duration: 0.15, ease: 'none' }, 0.62)
        .to(s, { w: STREAK, duration: 0.7, ease: 'expo.out', onUpdate: function () { streak(s.w); } }, 0.62)
        // 3. 兩片翼自光軸張開，沿軸向各自滑進定位
        .to(w, { h: WING, duration: 0.95, ease: 'expo.out', onUpdate: function () { wings(w.h); } }, 0.86)
        .fromTo(el.a, { x: 20, y: -6.4 }, { x: 0, y: 0, duration: 0.95, ease: 'expo.out' }, 0.86)
        .fromTo(el.b, { x: -20, y: 6.4 }, { x: 0, y: 0, duration: 0.95, ease: 'expo.out' }, 0.86)
        // 4. 光退去，星芒留下成為兩片翼之間的負形
        .to(el.flare, { opacity: 0, duration: 0.5, ease: 'power2.out' }, 1.15)
        .to(el.star, { opacity: 0, scale: 0.86, duration: 0.5, ease: 'power2.in' }, 1.2)
        .to(el.halo, { opacity: 0, duration: 0.8, ease: 'power2.out' }, 1.3);
      sweepTween(tl, 1.35, 0.9);
      // 5. 字標逐字到位
      tl.to(el.letters, { opacity: 1, y: 0, duration: 0.6, stagger: 0.045, ease: 'power3.out' }, 1.3)
        .add(function () { root.setAttribute('data-logo-state', 'rest'); }, '>');
      return tl;
    }

    function buildThink() {                // 一圈 1.2 秒：四角星轉四分之一圈剛好回到原形，所以接得上
      var tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: 'power2.inOut' } });
      tl.fromTo(el.star, { rotation: 0, scale: 0.92 }, { rotation: 90, scale: 1.1, duration: 0.6, ease: 'power3.inOut', svgOrigin: origin , immediateRender: false }, 0)
        .to(el.star, { scale: 0.92, duration: 0.6, ease: 'sine.inOut' }, 0.6)
        .fromTo(el.halo, { scale: 0.82, opacity: 0.55, svgOrigin: origin }, { scale: 1.08, opacity: 1, duration: 0.6, ease: 'sine.inOut' , immediateRender: false }, 0)
        .to(el.halo, { scale: 0.82, opacity: 0.55, duration: 0.6, ease: 'sine.inOut' }, 0.6)
        .fromTo(el.blades, { opacity: 0.72 }, { opacity: 0.9, duration: 0.6, ease: 'sine.inOut' , immediateRender: false }, 0)
        .to(el.blades, { opacity: 0.72, duration: 0.6, ease: 'sine.inOut' }, 0.6);
      sweepTween(tl, 0.1, 1.0);
      return tl;
    }

    function buildAnswer() {
      var tl = gsap.timeline({ paused: true });
      tl.add(function () { root.setAttribute('data-logo-state', 'answer'); }, 0)
        .to(el.star, { scale: 1.55, opacity: 0, duration: 0.5, ease: 'expo.out', svgOrigin: origin }, 0)
        .fromTo(el.ring, { scale: 0.7, opacity: 0.8, svgOrigin: origin }, { scale: 3.4, opacity: 0, duration: 0.9, ease: 'expo.out' , immediateRender: false }, 0)
        .to(el.halo, { opacity: 0, scale: 1.3, duration: 0.7, ease: 'power2.out' }, 0)
        .to(el.blades, { opacity: 1, duration: 0.3, ease: 'none' }, 0)
        .fromTo(el.blades, { scale: 0.975, svgOrigin: origin }, { scale: 1, duration: 0.7, ease: 'back.out(2.2)' , immediateRender: false }, 0)
        .add(function () { root.setAttribute('data-logo-state', 'rest'); }, '>');
      return tl;
    }

    function buildTwinkle() {              // 待機時偶爾出現的一次閃爍
      var tl = gsap.timeline({ paused: true });
      tl.fromTo(el.star, { opacity: 0, scale: 0.5, rotation: 0, svgOrigin: origin }, { opacity: 0.9, scale: 1, rotation: 90, duration: 0.55, ease: 'power2.out' , immediateRender: false }, 0)
        .to(el.star, { opacity: 0, scale: 0.9, duration: 0.5, ease: 'power2.in' }, 0.55);
      sweepTween(tl, 0.15, 0.9);
      return tl;
    }

    function play(tl) { return new Promise(function (done) { tl.eventCallback('onComplete', done); tl.play(0); }); }

    var api = {
      el: el, rest: rest, stop: stop, reduced: reduced,
      intro: function () { stop(); if (reduced) { rest(); return Promise.resolve(); } return play(buildIntro()); },
      idle: function () {
        rest(); if (reduced) return;
        loop = gsap.timeline({ repeat: -1, repeatDelay: 3.6, delay: 2.4 }).add(buildTwinkle().paused(false));
      },
      think: function () {
        stop(); wings(WING);
        gsap.set(el.star, { opacity: 1, rotation: 0, scale: 1, svgOrigin: origin });
        gsap.set(el.halo, { opacity: 0.8, scale: 1, svgOrigin: origin });
        root.setAttribute('data-logo-state', 'think');
        if (reduced) return;
        loop = buildThink().play(0);
      },
      answer: function () { stop(); if (reduced) { rest(); return Promise.resolve(); } return play(buildAnswer()); },
      /** 完整示範（進場 → 思考兩拍半 → 回答 → 靜止），可用 time() 逐格取樣，給預覽影片用。 */
      demo: function () {
        stop(); rest();
        wings(0); streak(0); gsap.set(el.letters, { opacity: 0, y: 14 });   // 起始畫面是空的
        var tl = gsap.timeline({ paused: true });
        tl.add(buildIntro().paused(false), 0.3);
        var t = tl.duration() + 0.7, think = buildThink().repeat(2).paused(false);
        tl.add(function () { root.setAttribute('data-logo-state', 'think'); }, t)
          .fromTo(el.star, { opacity: 0, scale: 0.5, svgOrigin: origin }, { opacity: 1, scale: 0.92, duration: 0.35, ease: 'power2.out' , immediateRender: false }, t)
          .fromTo(el.halo, { opacity: 0, scale: 0.6, svgOrigin: origin }, { opacity: 0.55, scale: 0.82, duration: 0.35, ease: 'power2.out' , immediateRender: false }, t)
          .to(el.blades, { opacity: 0.72, duration: 0.35, ease: 'none' }, t)
          .add(think, t + 0.35);
        tl.add(buildAnswer().paused(false), tl.duration());
        tl.to({}, { duration: 1.1 });
        return tl;
      }
    };
    rest();
    return api;
  }

  global.JuboAILogoMotion = { create: create, centre: C };
})(window);
