/*! Jubo AI Hub 頁面動態。來源：repo custom-code/jubo-ai-hub/motion.js（修改時先改 repo，再更新 Webflow 頁尾的 commit 與 integrity）。
 * 使用站上已載入的 GSAP 3.15＋ScrollTrigger，不重複載入、不初始化 Lenis。沒有 GSAP 或 WebGL 時，頁面仍是完整的靜態版面。
 * 星芒層次：一個 WebGL1 canvas、一次 draw call，形狀取自品牌規範的星芒外框（custom-code/brand/jubo-ai/star-flare.json）。
 * 狀態機是下方的純物件 state；DOM 只透過 data-hub-* 屬性反映狀態。 */
(function () {
  'use strict';
  var root = document.querySelector('[data-hub-root]');
  if (!root || root.hasAttribute('data-hub-ready')) return;
  root.setAttribute('data-hub-ready', '');

  var gsap = window.gsap, ST = window.ScrollTrigger;
  if (gsap && ST) gsap.registerPlugin(ST); else gsap = null;
  var mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var PIN_QUERY = '(min-width: 992px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)';

  function $(s, el) { return (el || root).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || root).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t, a, b) { t = clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  var state = {
    mode: 'flow',                      // 'pin'（桌機釘選）或 'flow'（一般捲動）
    reduced: mqReduced.matches,
    stage: { progress: 0, dive: 0, beat: 'hero' },
    portal: { reveal: 0, pop: 0, drift: 0, x: 0, y: 0, tx: 0, ty: 0, visible: true, activeUntil: 0 },
    demo: { step: 3, live: false, played: false, hold: false, holdAt: 0 },
    filter: 'all'
  };
  root.setAttribute('data-hub-mode', 'flow');

  /* ------------------------------------------------------------------ *
   * 星芒層次（Star flare depth composition）
   * ------------------------------------------------------------------ */
  /* profiles:start — 由 build.py --sync-profiles 依 custom-code/brand/jubo-ai/star-flare.json 寫入，勿手改 */
  var RHO = { frame: '8pOCkh2Rxo96jjmNBIzZirmJoYiVh5GGloWkhLuD2oIBgjCBZoCkf+h+NX6IfeF8QXynexV7h3oAen95A3mOeB14sndNd+12knY9dux1oHVZdRh123SidG90QXQXdPFz0XO1c55zi3N8c3JzbXNsc3BzeHOFc5ZzrXPIc+ZzCnQzdGB0k3TKdAV1RnWMddZ1JnZ7dtV2NHeZdwR4dHjqeGZ56Hlvev56knsufNB8eX0pfuB+oH9ogDeBEILygt2D04TThd+G+IcgiVqKq4sjjcV9hnXJcFNtkGpEaEtmkmQLY61hcGBRX0teW11+XLNb91pKWqpZFlmNWA9YmlcvV8xWcVYfVtRVkFVTVRxV7VTDVJ9UglRqVFhUS1RFVENUR1RQVF5UclSKVKhUzFT0VCJVVVWNVctVDlZWVqRW+FZRV7BXFVh/WPBYZ1nlWWpa9VqHWyBcwVxpXRle0l6SX1xgLmELYvFi4WPcZOJl9GYSaD1pdWq8axJtd27tb3RxD3O9dIB2WXhLelZ8fH7AgCKDp4VQiCGLHI5HkaSUOpgMnCKgg6Q3qUeuv7OruRzAJMfYzlXXu+Az6/L2iv+a9jDx7uvp5h7ijd0y2QnVENFDzaHJJ8bTwqK/kryjudG2HLSCsQKvmqxJqg+o6qXZo9uh8J8Wnk6clZrsmFKXxpVIlNeSc5EbkM+Ojo1ZjC6LDYr3iOmH5obrhfmEEIQvg1WChIG6gPh/PX+Jftx9NX2VfPx7aXvcelV603lYeeJ4cngHeKJ3QnfodpJ2Qnb2dbB1bnUxdfp0xnSYdG50SXQpdA109nPjc9Vzy3PHc8Zzy3PTc+Bz83MJdCR0RHRodJF0v3TydCl1ZnWnde11OXaJdt92OneadwB4a3jceFJ5z3lSett6ansAfJx8P33pfZt+VH8UgN6Ar4GJgmyDWoRRhVSGYod+iKmJ54pAjMyN5HqIdFNwGm12ajloSGaRZAljqGFoYEVfOV5EXWJcklvRWh9aelnhWFRY0VdZV+pWhFYmVtFVg1U+Vf9Ux1SVVGtUR1QpVBFU/1P0U+1T7VPyU/1TDlQkVEBUYVSIVLVU51QeVVtVnlXmVTNWhlbfVj1XoVcLWHtY8VhuWfFZeloLW6JbQFzmXJRdSV4GX8xfmmByYVNiPWMyZDJlPGZTZ3VopGngaitshG3sbmZw8HGNcz51A3feeNB623wCf0WBpoMphs+InYuUjriRD5WcmGWcb6DDpGipZq7Ls6O5/b/sxojO7dY+4Knqafb//1L24vCf65jmzeE73d/YtdS70O/MTMnSxX3CTL88vEy5e7bFsyuxq65DrPOpuaeTpYOjhaGan8Cd95s/mpaY/JZwlQ==', star: 'j28lbtFsj2tfakBpMWgwZzxmVWV8ZK9j7WI3Yoxh7GBVYMhfRV/KXlhe712OXTZd5VycXFpcIFztW8FbnVuAW2lbWltRW1BbVltjW3hbk1u3W+JbFVxPXJJc3VwwXYtd8F1dXtNeU1/cX29gDmG2YWtiKmP3Y8dkm2V8ZmpnZmhyaYxquGv1bEVuqW8hcbFyWXQadvh39HkQfFB+toBFgwOG8ogYjKGPeZOXlwGcwaDepWSrX7Hdt+2+o8YTz1bYq+J77m33//+58lzmQNs+0TfICsCguOGxuasYpu+gMJzQl8aTCZCRjFeJV4aKg+yAeX4ufAh6AngcdlN0pHIOcY9vJW7RbI9rX2pAaTFoMGc8ZlVlfGSvY+1iN2KMYexgVWDIX0Vfyl5YXu9djl02XeVcnFxaXCBc7VvBW51bgFtpW1pbUVtQW1ZbY1t4W5Nbt1viWxVcT1ySXN1cMF2LXfBdXV7TXlNf3F9vYA5htmFrYipj92PHZJtlfGZqZ2ZocmmMarhr9WxFbqlvIXGxcll0Gnb4d/R5EHxQfraARYMDhvKIGIyhj3mTl5cBnMGg3qVkq1+x3bftvqPGE89W2Kvie+5t9///ufJc5kDbPtE3yArAoLjhsbmrGKbvoDCc0JfGkwmQkYxXiVeGioPsgHl+LnwIegJ4HHZTdKRyDnGPbyVu0WyPa19qQGkxaDBnPGZVZXxkr2PtYjdijGHsYFVgyF9FX8peWF7vXY5dNl3lXJxcWlwgXO1bwVudW4BbaVtaW1FbUFtWW2NbeFuTW7db4lsVXE9cklzdXDBdi13wXV1e015TX9xfb2AOYbZha2IqY/djx2SbZXxmamdmaHJpjGq4a/VsRW6pbyFxsXJZdBp2+Hf0eRB8UH62gEWDA4byiBiMoY95k5eXAZzBoN6lZKtfsd237b6jxhPPVtir4nvubff//7nyXOZA2z7RN8gKwKC44bG5qxim76AwnNCXxpMJkJGMV4lXhoqD7IB5fi58CHoCeBx2U3Skcg5xj28lbtFsj2tfakBpMWgwZzxmVWV8ZK9j7WI3Yoxh7GBVYMhfRV/KXlhe712OXTZd5VycXFpcIFztW8FbnVuAW2lbWltRW1BbVltjW3hbk1u3W+JbFVxPXJJc3VwwXYtd8F1dXtNeU1/cX29gDmG2YWtiKmP3Y8dkm2V8ZmpnZmhyaYxquGv1bEVuqW8hcbFyWXQadvh39HkQfFB+toBFgwOG8ogYjKGPeZOXlwGcwaDepWSrX7Hdt+2+o8YTz1bYq+J77m33//+58lzmQNs+0TfICsCguOGxuasYpu+gMJzQl8aTCZCRjFeJV4aKg+yAeX4ufAh6AngcdlN0pHIOcQ==' };
  /* profiles:end */

  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    '#ifdef GL_OES_standard_derivatives',
    '#extension GL_OES_standard_derivatives : enable',
    '#endif',
    'precision highp float;',
    'uniform vec2 uC;uniform vec3 uTop;uniform float uR,uZoom,uStar,uStarA,uEnv,uAurora,uReveal,uGain,uH,uBot;uniform sampler2D uP;',
    'const float N=512.;const float PI=3.14159265;const float LR=.2776317;', // LR = ln(1.32)：相鄰兩層的比例
    'float gRv;',
    'float tx(float i,float row){vec4 t=texture2D(uP,vec2((mod(i,N)+.5)/N,row));return (t.r*65280.+t.g*255.)/65535.;}',
    'float rho(float th,float row){float u=(th+PI)/(2.*PI)*N-.5;float i=floor(u);return mix(tx(i,row),tx(i+1.,row),u-i);}',
    // 愈靠中心愈亮（品牌規範的星芒層次）：淺色階 → Teal Air → Jubo Teal
    'vec3 ramp(float s){vec3 c=mix(vec3(.875,.992,.992),vec3(.737,.980,.984),smoothstep(.2,.5,s));',
    'c=mix(c,vec3(.533,.965,.973),smoothstep(.5,.9,s));c=mix(c,vec3(.227,.937,.953),smoothstep(.9,1.4,s));',
    'c=mix(c,vec3(.125,.929,.945),smoothstep(1.4,2.,s));return mix(c,vec3(0.,.698,.753),smoothstep(2.,4.6,s));}',
    // 一層：整層同一個顏色與透明度，邊緣是清楚的；愈外層愈透明，最後只剩細線
    'vec4 band(float bi,float bf,float th){float so=exp((bi+1.-uZoom)*LR);vec3 c=ramp(so);',
    'float w=.5+.5*sin(th+bi*1.7+.6);vec3 au=mix(vec3(.682,.827,.325),vec3(.827,.843,.188),w);', // Aurora 的兩個黃綠色
    'c=mix(c,au,uAurora*smoothstep(.4,1.15,so)*(.25+.75*w));',
    'c+=.04*cos(2.*(th+.41));',                    // 沿長軸方向略亮，和品牌原圖每一層的光澤一致
    'c*=1.-.07*pow(1.-bf,3.)*smoothstep(.2,.5,so);', // 內層落在外層上的柔和陰影；中心收成一整片，不再細分
    'float a=(1.-smoothstep(uEnv*.36,uEnv,so))*(1.-smoothstep(gRv*.6,gRv+1e-3,so));return vec4(c*a,a);}',
    'void main(){vec2 d=gl_FragCoord.xy-uC;d.y=-d.y;float r=length(d)+1e-4;float th=atan(d.y,d.x);',
    'gRv=uReveal*(uEnv*2.2+.8);',
    'float s=r/(uR*rho(th,.25));float k=log(s)/LR+uZoom;float bi=floor(k);float bf=k-bi;',
    '#ifdef GL_OES_standard_derivatives',
    'float w=fwidth(k)*1.25;',
    '#else',
    'float w=1.6/(r*LR);',
    '#endif',
    'w=clamp(w,1e-4,.5);',
    'vec4 px=mix(band(bi-1.,1.,th),band(bi,bf,th),smoothstep(0.,w,bf));',
    'float ln=1.-smoothstep(w*.35,w*1.1,min(bf,1.-bf));',                                   // 每一層邊界上的細線
    'float la=smoothstep(.3,.62,s)*(1.-smoothstep(uEnv*.9,uEnv*2.,s))*(1.-smoothstep(gRv*.6,gRv+1e-3,s));',
    'float l=ln*la*mix(.26,.5,px.a);px=px*(1.-l)+vec4(mix(vec3(0.,.698,.753),vec3(1.),px.a),1.)*l;',
    'float ss=r/(max(uStar,1e-3)*rho(th,.75));',
    '#ifdef GL_OES_standard_derivatives',
    'float sw=fwidth(ss)*.9;',
    '#else',
    'float sw=1.6/max(uStar,1.);',
    '#endif',
    'float sm=(1.-smoothstep(1.-sw,1.+sw,ss))*uStarA;float g=clamp(exp(-max(ss-1.,0.)*3.4)*.5*uStarA,0.,1.);',
    'px=px*(1.-g)+vec4(g);px=px*(1.-sm)+vec4(sm);',
    'gl_FragColor=px*uGain*mix(1.,smoothstep(uTop.x,uTop.y,uH-gl_FragCoord.y),uTop.z)*smoothstep(0.,max(uBot,1e-3),gl_FragCoord.y);}' // 桌機首屏靠近導覽列處淡出；手機底部淡出
  ].join('\n');

  function decode(b64) {
    var bin = window.atob(b64), n = bin.length >> 1, out = new Uint8Array(n * 2);
    for (var i = 0; i < n; i++) { out[i * 2] = bin.charCodeAt(i * 2 + 1); out[i * 2 + 1] = bin.charCodeAt(i * 2); } // 高位元組、低位元組
    return out;
  }

  function createPortal(mount) {
    var canvas = document.createElement('canvas');
    canvas.className = 'jah-canvas'; canvas.setAttribute('aria-hidden', 'true');
    var opts = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' };
    var gl; try { gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts); } catch (e) { gl = null; }
    if (!gl) return null;
    var hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    if (!hp || !hp.precision) return null;
    gl.getExtension('OES_standard_derivatives');
    function shader(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var vs = shader(gl.VERTEX_SHADER, VERT), fs = shader(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;
    var prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var N = 512, rows = [decode(RHO.frame), decode(RHO.star)], data = new Uint8Array(N * 2 * 4);
    for (var row = 0; row < 2; row++) for (var i = 0; i < N; i++) { var o = (row * N + i) * 4; data[o] = rows[row][i * 2]; data[o + 1] = rows[row][i * 2 + 1]; data[o + 3] = 255; }
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var U = {}; ['uC', 'uTop', 'uH', 'uBot', 'uR', 'uZoom', 'uStar', 'uStarA', 'uEnv', 'uAurora', 'uReveal', 'uGain', 'uP'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1i(U.uP, 0);
    gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
    mount.appendChild(canvas);
    var self = { canvas: canvas, w: 0, h: 0, dpr: 1, lost: false };
    self.resize = function () {
      var r = mount.getBoundingClientRect(), w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      dpr = Math.min(dpr, Math.sqrt(3.2e6 / (w * h)));                 // 像素總量上限，避免大螢幕過重
      var cw = Math.round(w * dpr), ch = Math.round(h * dpr);
      if (cw !== canvas.width || ch !== canvas.height) { canvas.width = cw; canvas.height = ch; gl.viewport(0, 0, cw, ch); }
      self.w = w; self.h = h; self.dpr = cw / w;
    };
    self.draw = function (p) {
      if (self.lost) return;
      var d = self.dpr;
      gl.uniform2f(U.uC, p.cx * d, (self.h - p.cy) * d); gl.uniform3f(U.uTop, 24 * d, 184 * d, p.top); gl.uniform1f(U.uH, canvas.height); gl.uniform1f(U.uBot, p.bottom * d);
      gl.uniform1f(U.uR, p.R * d); gl.uniform1f(U.uZoom, p.zoom); gl.uniform1f(U.uStar, p.star * d); gl.uniform1f(U.uStarA, p.starA);
      gl.uniform1f(U.uEnv, p.env); gl.uniform1f(U.uAurora, p.aurora); gl.uniform1f(U.uReveal, p.reveal); gl.uniform1f(U.uGain, p.gain);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    self.coverage = function (p) {                                      // 驗收用：重畫一次，取 8×8 個點，回傳有畫到的比例
      self.draw(p); var px = new Uint8Array(4), n = 0;
      for (var i = 0; i < 64; i++) { gl.readPixels(Math.floor((i % 8 + .5) / 8 * canvas.width), Math.floor((Math.floor(i / 8) + .5) / 8 * canvas.height), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (px[3] > 8) n++; }
      return n / 64;
    };
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); self.lost = true; root.removeAttribute('data-hub-gl'); });
    return self;
  }

  // 桌機：首屏往上貼齊頁面頂端（導覽列疊在上面），第一個畫面才是滿版。導覽列高度量一次，寫進 CSS 變數。
  function fitNav() {
    root.style.setProperty('--jah-nav', '0px');
    var top = Math.round(root.getBoundingClientRect().top + (window.pageYOffset || 0));
    root.style.setProperty('--jah-nav', (top > 0 && top < 240 ? top : 0) + 'px');
  }
  fitNav();
  if (ST) ST.addEventListener('refreshInit', fitNav); else window.addEventListener('resize', fitNav);

  var stageEl = $('[data-hub-stage]'), stagePin = stageEl && $('[data-hub-pin]', stageEl), mount = $('[data-hub-portal]');
  var portal = mount ? createPortal(mount) : null;
  var last = {};

  // 畫面參數：由 state 推導，沒有其他隱藏狀態。
  function params() {
    var W = portal.w, H = portal.h, wide = W >= 992, s = state.portal;
    var d = state.mode === 'pin' ? state.stage.dive : 0;
    // 桌機：星芒在右側；平板與手機：星芒在文字下方，貼齊首屏底部（與 page.css 的 portal-origin 一致）
    var R0 = wide ? Math.min(W * .27, H * .5) : Math.min(W * .58, 520);
    var x0 = wide ? W * .73 : W * .5, y0 = wide ? H * .52 : H - R0 * .95;
    var R1 = Math.max(W, H * 1.6);                                     // 潛入後：畫面裡只剩靠中心的淺色層
    var e = smooth(d, 0, 1), p = state.mode === 'pin' ? state.stage.progress : 0;
    return {
      cx: lerp(x0, W * .5, e) + s.x, cy: lerp(y0, H * .5, e) + s.y,
      R: R0 * Math.pow(R1 / R0, d),
      star: R0 * .11 * Math.pow(10, d) * s.pop, starA: 1 - smooth(d, .3, .75),
      zoom: s.drift - 5 * state.stage.progress,
      env: lerp(wide ? 2.4 : 1.9, 3.2, smooth(d, 0, .7)), gain: lerp(1, .86, e), aurora: .5 * smooth(p, .5, .95), reveal: s.reveal,
      top: wide ? 1 - smooth(d, .05, .5) : 0, bottom: wide ? 0 : R0 * .5
    };
  }
  function render() { if (!portal) return; last = params(); portal.draw(last); }

  var raf = 0, prevT = 0, frameNo = 0;
  function tick(t) {
    raf = 0;
    if (!portal || portal.lost || !state.portal.visible || document.hidden) return;
    var dt = prevT ? Math.min((t - prevT) / 1000, .05) : 0; prevT = t;
    var s = state.portal, busy = t < s.activeUntil;
    if (!state.reduced) {
      s.drift -= dt * .04;                                              // 靜止時各層極慢地向外流動
      s.x += (s.tx - s.x) * Math.min(1, dt * 4); s.y += (s.ty - s.y) * Math.min(1, dt * 4);
    }
    if (busy || (frameNo++ & 1) === 0) render();                        // 沒有互動時降到約 30fps
    if (!state.reduced) raf = window.requestAnimationFrame(tick);
  }
  function wake() { if (!raf && portal && !portal.lost) { prevT = 0; raf = window.requestAnimationFrame(tick); } }
  function touch() { state.portal.activeUntil = window.performance.now() + 250; if (state.reduced) render(); else wake(); }

  function initPortal() {
    if (!portal) return;
    portal.resize(); root.setAttribute('data-hub-gl', 'on');
    var s = state.portal;
    if (state.reduced || !gsap) { s.reveal = 1; s.pop = 1; render(); }
    else {
      gsap.to(s, { pop: 1, duration: 1.2, ease: 'back.out(1.7)', delay: .15, onUpdate: touch });
      gsap.to(s, { reveal: 1, duration: 2.6, ease: 'expo.out', delay: .3, onUpdate: touch });
    }
    var rt = 0;
    function fit() { window.clearTimeout(rt); rt = window.setTimeout(function () { portal.resize(); touch(); }, 120); }
    window.addEventListener('resize', fit);
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(mount);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { state.portal.visible = es[0].isIntersecting; if (state.portal.visible) wake(); }, { rootMargin: '10% 0px' }).observe(stageEl);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
    if (mqFine.matches) stageEl.addEventListener('pointermove', function (e) {
      if (state.reduced) return;
      var r = stageEl.getBoundingClientRect();
      state.portal.tx = ((e.clientX - r.left) / r.width - .5) * 22; state.portal.ty = ((e.clientY - r.top) / Math.max(r.height, 1) - .5) * 14; wake();
    }, { passive: true });
    wake();
  }

  /* ------------------------------------------------------------------ *
   * 示意操作：按一下 → AI 正在思考 → 文字結果（等專業確認）
   * ------------------------------------------------------------------ */
  var demoEl = $('[data-hub-demo]'), demoPin = demoEl && $('[data-hub-pin]', demoEl);
  var STATUS = ['按一下，整理這一班的重點', '收到，開始整理', 'AI 正在思考', '已整理 3 個重點，每一行都標明來源'];
  var demo = {
    timers: [],
    status: demoEl && $('[data-hub-status]', demoEl),
    items: demoEl ? $$('[data-hub-step-item]', demoEl) : [],
    set: function (n) {
      state.demo.step = n; demoEl.setAttribute('data-hub-step', n);
      if (this.status && this.status.textContent !== STATUS[n]) this.status.textContent = STATUS[n];
      this.items.forEach(function (el) { if (+el.getAttribute('data-hub-step-item') === Math.max(n, 1)) el.setAttribute('data-on', ''); else el.removeAttribute('data-on'); });
    },
    clear: function () { this.timers.forEach(window.clearTimeout); this.timers = []; },
    play: function () {
      var self = this; self.clear(); self.set(1);
      self.timers.push(window.setTimeout(function () { self.set(2); }, 450), window.setTimeout(function () { self.set(3); }, 450 + 2400));
    },
    live: function (on) {
      state.demo.live = on; this.clear();
      if (on) { demoEl.setAttribute('data-hub-live', ''); this.set(0); } else { demoEl.removeAttribute('data-hub-live'); this.set(3); }
    }
  };
  function initDemo() {
    if (!demoEl) return;
    var run = $('[data-hub-run]', demoEl);
    if (run) run.addEventListener('click', function (e) {
      e.preventDefault();
      if (!state.demo.live) return;
      state.demo.hold = true; state.demo.holdAt = state.demo.progress || 0; state.demo.played = true; demo.play();
    });
    if (state.reduced) return;                                          // 減少動態：直接顯示完成狀態
    demo.live(true);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es, io) {
      if (!es[0].isIntersecting || state.mode === 'pin' || state.demo.played) return;
      state.demo.played = true; demo.play(); io.disconnect();
    }, { threshold: .55 }).observe($('.jubo-ai-hub_screen', demoEl) || demoEl);
  }

  /* ------------------------------------------------------------------ *
   * 桌機釘選：首屏潛入星芒，敘事一句一句出現；示意操作隨捲動推進
   * ------------------------------------------------------------------ */
  function markBeat(name) {
    if (state.stage.beat === name) return; state.stage.beat = name;
    $$('[data-hub-dot]').forEach(function (el) { if (el.getAttribute('data-hub-dot') === name) el.setAttribute('data-on', ''); else el.removeAttribute('data-on'); });
  }
  function buildPin() {
    var beats = $$('[data-hub-beat]', stageEl), hero = beats[0], rest = beats.slice(1), marks = [[0, 'hero']];
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: stagePin, start: 'top top', end: '+=' + (rest.length * 100 + 60) + '%', pin: true, scrub: .8, anticipatePin: 1, invalidateOnRefresh: true
      },
      onUpdate: function () {                                           // 跟著補間後的時間走，畫面與狀態才會一致
        var t = tl.time(), name = 'hero'; state.stage.progress = tl.progress();
        marks.forEach(function (m) { if (t >= m[0] - .05) name = m[1]; }); markBeat(name); touch();
      }
    });
    var art = !portal && $('.jubo-ai-hub_portal-origin', stageEl);      // 沒有 WebGL：靜態星芒圖用位移與縮放做同一段潛入
    if (art) tl.to(art, { x: function () { return -stagePin.offsetWidth * .23; }, y: function () { return -stagePin.offsetHeight * .02; }, scale: 3.4, opacity: .5, duration: 2.2, ease: 'power2.inOut' }, .4);
    tl.to(state.stage, { dive: 1, duration: 2.2, ease: 'power2.inOut' }, .4)
      .to(hero, { autoAlpha: 0, y: -48, duration: .7, ease: 'power2.in' }, .3);
    var at = 2.3;
    rest.forEach(function (b, i) {
      var parts = $$('.jubo-ai-hub_beat-inner > *', b);
      marks.push([at, b.getAttribute('data-hub-beat')]);
      tl.set(b, { autoAlpha: 1 }, at)
        .fromTo(parts, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: .6, stagger: .08, ease: 'power3.out' }, at);
      if (i < rest.length - 1) tl.to(b, { autoAlpha: 0, y: -36, duration: .4, ease: 'power2.in' }, at + 1.85);
      at += 2.3;
    });
    tl.to({}, { duration: .7 });
    markBeat('hero'); $$('[data-hub-dot="hero"]').forEach(function (el) { el.setAttribute('data-on', ''); });

    if (demoPin) ST.create({
      trigger: demoPin, start: 'top top', end: '+=150%', pin: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: function (self) {
        var p = self.progress; state.demo.progress = p;
        if (state.demo.hold && Math.abs(p - state.demo.holdAt) < .07) return;
        state.demo.hold = false; demo.clear(); demo.set(p < .08 ? 0 : p < .24 ? 1 : p < .58 ? 2 : 3);
      },
      onLeaveBack: function () { state.demo.hold = false; demo.clear(); demo.set(0); }
    });
  }
  function initModes() {
    if (!gsap || !stagePin) return;
    gsap.matchMedia().add(PIN_QUERY, function () {
      state.mode = 'pin'; root.setAttribute('data-hub-mode', 'pin');
      if (portal) portal.resize();
      buildPin(); touch();
      return function () {
        state.mode = 'flow'; root.setAttribute('data-hub-mode', 'flow');
        state.stage.progress = 0; state.stage.dive = 0; state.stage.beat = '';
        $$('[data-hub-dot]').forEach(function (el) { el.removeAttribute('data-on'); });
        if (state.demo.live) { demo.clear(); demo.set(state.demo.played ? 3 : 0); }
        window.requestAnimationFrame(function () { if (portal) { portal.resize(); touch(); } });
      };
    });
  }

  /* ------------------------------------------------------------------ *
   * 最新上線：把 CMS 輸出的日期統一顯示成 2026.08。
   * 沒有 JS 時保留 Webflow 輸出的日期文字，內容一樣可讀。
   * ------------------------------------------------------------------ */
  function initUpdates() {
    $$('[data-hub-list="updates"] [data-hub-bind="date"]').forEach(function (el) {
      var raw = el.textContent.trim();
      if (!raw || !(/[A-Za-z]{3}/.test(raw) || /^\d{4}-\d{2}-\d{2}/.test(raw))) return;   // 只轉換不會誤判月日順序的格式
      var d = new Date(raw); if (isNaN(d.getTime())) return;
      var m = d.getMonth() + 1;
      el.setAttribute('data-date', raw);
      el.textContent = d.getFullYear() + '.' + (m < 10 ? '0' : '') + m;
    });
  }

  /* ------------------------------------------------------------------ *
   * AI 功能目錄：依產品線篩選（資料來自 CMS Collection List）
   * ------------------------------------------------------------------ */
  function initCatalog() {
    var wrap = $('[data-hub-catalog]'); if (!wrap) return;
    var cards = $$('[data-hub-card]', wrap); if (!cards.length) return;
    var rows = cards.map(function (card) {
      var st = $('[data-hub-bind="status"]', card); if (st) st.setAttribute('data-status', st.textContent.trim());
      var link = $('[data-hub-bind="link"]', card); if (link && /^(#|)$/.test(link.getAttribute('href') || '')) link.hidden = true;
      var lines = $$('[data-hub-line]', card).filter(function (el) { return !el.classList.contains('w-condition-invisible'); }).map(function (el) { return el.getAttribute('data-hub-line'); });
      return { item: card.closest('.w-dyn-item') || card.parentElement, card: card, lines: lines };
    });
    var chips = $$('[data-hub-filter-key]', wrap);
    var live = document.createElement('div'); live.className = 'jah-sr'; live.setAttribute('aria-live', 'polite'); wrap.appendChild(live);
    function match(row, key) { return key === 'all' || row.lines.indexOf(key) > -1; }
    chips.forEach(function (chip) {
      var key = chip.getAttribute('data-hub-filter-key'), n = rows.filter(function (r) { return match(r, key); }).length;
      var c = $('[data-hub-count]', chip); if (c) c.textContent = n;
      if (!n) chip.hidden = true;
      chip.addEventListener('click', function (e) { e.preventDefault(); apply(key); });
    });
    function apply(key) {
      if (state.filter === key) return; state.filter = key;
      chips.forEach(function (chip) { chip.setAttribute('aria-pressed', chip.getAttribute('data-hub-filter-key') === key ? 'true' : 'false'); });
      var shown = [];
      rows.forEach(function (r) { var on = match(r, key); r.item.hidden = !on; if (on) shown.push(r.card); });
      live.textContent = '顯示 ' + shown.length + ' 項功能';
      if (gsap && !state.reduced) gsap.fromTo(shown, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .5, stagger: .04, ease: 'power2.out', overwrite: true, clearProps: 'opacity,visibility,transform' });
      if (ST) ST.refresh();
    }
    if (gsap && !state.reduced) {
      gsap.set(cards, { autoAlpha: 0, y: 28 });
      ST.batch(cards, { start: 'top 90%', once: true, onEnter: function (batch) { gsap.to(batch, { autoAlpha: 1, y: 0, duration: .8, stagger: .07, ease: 'power3.out', overwrite: true, clearProps: 'opacity,visibility,transform' }); } });
    }
  }

  initPortal(); initDemo(); initUpdates(); initModes(); initCatalog();
  if (ST) { ST.sort(); ST.refresh(); }                                  // 釘選段落在前，後面的觸發點才會算對位置
  if (mqReduced.addEventListener) mqReduced.addEventListener('change', function () { window.location.reload(); });

  // 驗收與除錯用：讀取狀態、跳到釘選段落的指定進度。
  window.__juboAiHub = {
    state: state,
    snapshot: function () {                                             // GSAP 會在被補間的物件上掛 _gsap，這裡只取資料欄位
      var o = {}; Object.keys(state).forEach(function (k) {
        var v = state[k]; if (v && typeof v === 'object') { o[k] = {}; Object.keys(v).forEach(function (j) { if (j !== '_gsap') o[k][j] = v[j]; }); } else o[k] = v;
      }); return o;
    },
    portal: function () { return portal ? { w: portal.w, h: portal.h, dpr: portal.dpr, lost: portal.lost, last: last, coverage: portal.coverage(params()) } : null; },
    demo: demo,
    goTo: function (which, p) {
      if (!ST) return false;
      var el = which === 'demo' ? demoPin : stagePin, t = ST.getAll().filter(function (x) { return x.trigger === el; })[0]; if (!t) return false;
      var y = t.start + (t.end - t.start) * p;
      if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
      ST.update(); return true;
    }
  };
})();
