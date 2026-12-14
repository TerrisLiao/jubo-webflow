// 把站上實際 CSS 套進 wf_build.html（Designer 寫入的同一段 HTML／CSS），用 ix3_payload 的時間軸跳到幾個時間點截圖，
// 抓站上全域樣式（h3、ul.List、p、image-wrapper.is-layered…）造成的跑版。
// 用法：CSS=<jubo-health.webflow.shared.*.css> OUT=<輸出資料夾> GSAP_PATH=<gsap.min.js> node sitecheck.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const CSS = process.env.CSS, OUT = process.env.OUT || 'sitecheck';
const PAY = JSON.parse(fs.readFileSync('ix3_payload.json', 'utf8'));
const IDS = Object.fromEntries(fs.readFileSync('ids.txt', 'utf8').trim().split('\n').map(l => l.split(' ')).map(([k, v]) => [v, k]));
const html = fs.readFileSync('wf_build.html', 'utf8'), css = fs.readFileSync('wf_build.css', 'utf8');
fs.mkdirSync(OUT, { recursive: true });
const page = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="file://${path.resolve(CSS)}"><style>${css}</style></head>
<body><section class="section_amy-s4"><div class="padding-global"><div class="container-large">
<div class="product-features-cards_component">${html}</div></div></div></section></body></html>`;
fs.writeFileSync(path.join(OUT, 'sitecheck.html'), page);
const TIMES = { 1: [0.05, 2.3, 4.8, 9.5], 2: [0.05, 2.6, 3.3, 8.2] };
(async () => {
  const b = await chromium.launch(); const errs = []; const report = {};
  for (const w of [1440, 991, 390]) {
    const q = await b.newPage({ viewport: { width: w, height: 1000 } });
    q.on('pageerror', e => errs.push(e.message));
    // 只讀本機檔案；站上 CSS 裡的字型與圖片 URL 不連網（避免卡住），字型退回系統字
    await q.route('**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await q.goto('file://' + path.resolve(OUT, 'sitecheck.html'), { waitUntil: 'domcontentloaded' });
    await q.addScriptTag({ path: process.env.GSAP_PATH });
    await q.evaluate(([PAY, IDS]) => {
      const EN = { 0: 'none', 4: 'power2.in', 5: 'power2.out', 9: 'power3.inOut', 14: 'back.out', 26: 'expo.out' };
      window.TL = {};
      for (const c of [1, 2]) {
        const item = document.querySelectorAll('.product-scroll-card_item')[c - 1];
        const tl = gsap.timeline({ paused: true });
        for (const a of PAY[c].timelines[0].actions) {
          const els = a.targets.map(t => item.querySelector(`[data-mg="${IDS[t.value[1]]}"]`));
          const v = { duration: a.timing.duration, ease: EN[a.timing.ease], overwrite: false }, f = {};
          for (const [k, [x0, x]] of Object.entries(a.properties['wf:transform'] || {})) { v[k] = k === 'opacity' ? parseFloat(x) / 100 : x; f[k] = k === 'opacity' ? parseFloat(x0) / 100 : x0; }
          for (const [k, [x0, x]] of Object.entries(a.properties['wf:style'] || {})) { v[k] = x; f[k] = x0; }
          if (a.tt === 2) tl.fromTo(els, f, v, a.timing.position); else tl.to(els, v, a.timing.position);
        }
        window.TL[c] = tl;
      }
    }, [PAY, IDS]);
    report[w] = {};
    for (const c of [1, 2]) {
      const item = (await q.$$('.product-scroll-card_item'))[c - 1];
      const stage = await item.$('.image-wrapper');
      for (const t of TIMES[c]) {
        await q.evaluate(([c, t]) => { window.TL[c].time(t); }, [c, t]);
        await stage.screenshot({ path: path.join(OUT, `w${w}-c${c}-t${t}.png`) });
      }
      await item.screenshot({ path: path.join(OUT, `w${w}-c${c}-card.png`) });
      report[w][c] = await q.evaluate(c => {
        const item = document.querySelectorAll('.product-scroll-card_item')[c - 1];
        const st = item.querySelector('.image-wrapper').getBoundingClientRect(), it = item.getBoundingClientRect();
        const left = item.querySelector('.product-scroll-card_content-left').getBoundingClientRect();
        const over = [...item.querySelectorAll('.product-scroll-card_content-left *')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible').length;
        return { item: [Math.round(it.width), Math.round(it.height)], stage: [Math.round(st.width), Math.round(st.height)], left: [Math.round(left.width), Math.round(left.height)], stageInsideItem: st.right <= it.right + 1 && st.left >= it.left - 1, clippedText: over };
      }, c);
    }
    await q.close();
  }
  console.log(JSON.stringify(report), 'errors', errs); await b.close();
})();
