#!/usr/bin/env node
// Browser acceptance for the Jubo AI Hub page (custom-code/jubo-ai-hub): Webflow DOM + IX3 + GSAP pin + WebGL star-flare portal.
// Usage: node tools/verify-jubo-ai-hub.js <preview.html> [output-directory]
// Build the preview first: python3 custom-code/jubo-ai-hub/build.py --shell <published page html> --cta <glass button html> --out <dir>
// (the shell is a saved copy of a published jubo-health.com page, so navbar, footer, site CSS, GSAP, Lenis and Slater are real).
// Limits: IX3 runs through the preview's emulator, not the Webflow runtime; the two Collection Lists are rendered from
// features.json, not from the CMS; SwiftShader is not real GPU performance.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PREVIEW = process.argv[2] && path.resolve(process.argv[2]);
const OUT = path.resolve(process.argv[3] || '/tmp/jubo-ai-hub');
if (!PREVIEW || !fs.existsSync(PREVIEW)) { console.error('Usage: node tools/verify-jubo-ai-hub.js <preview.html> [out]'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });

const BEATS = ['hero', 'native', 'suite', 'data', 'principle'];
const SECTIONS = ['stage', 'demo', 'why', 'catalog', 'flagship', 'updates', 'trust', 'close'];
const COUNTS = { all: 11, residential: 6, daycare: 2, homecare: 4, project: 1 };
const UPDATES = ['2026.08', '2026.07', '2026.07'];   // dated items in features.json, newest first
const LINKED = 3;                                      // items in features.json with a link
const BANNED = ['自家訓練', '不用於訓練', '多因子', 'AES', '去識別化'];   // claims not yet confirmed by R&D / security
const report = [];
const STEPS = (process.env.STEPS || '1,2,3,4,5,6').split(',');   // STEPS=5,6 runs only those parts
const assert = (ok, message) => { if (!ok) throw new Error(message); };
const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined;
const launch = extra => chromium.launch({ executablePath: process.env.POC_CHROMIUM_PATH || undefined, proxy, args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', ...extra] });

async function open(browser, width, height, options = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: options.reduced ? 'reduce' : 'no-preference', javaScriptEnabled: options.js !== false, deviceScaleFactor: options.dpr || 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/GPU stall|WebGL|Failed to load resource|ERR_/.test(m.text())) errors.push(m.text()); });
  await page.goto('file://' + PREVIEW, { waitUntil: options.js === false ? 'load' : 'networkidle', timeout: 90000 });
  if (options.js !== false) await page.addStyleTag({ content: '[fs-cc="banner"]{display:none!important}' });
  await page.waitForTimeout(options.js === false ? 500 : 4200);
  return { page, context, errors };
}
const hub = page => page.evaluate(() => ({ ...window.__juboAiHub.snapshot(), gl: document.querySelector('[data-hub-root]').getAttribute('data-hub-gl'), portal: window.__juboAiHub.portal() }));
const scrollTo = (page, y) => page.evaluate(y => { if (window.lenis) window.lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y);
const toSel = async (page, sel, offset = 80) => { await page.evaluate(([s, o]) => { const y = document.querySelector(s).getBoundingClientRect().top + window.scrollY - o; if (window.lenis) window.lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, [sel, offset]); await page.waitForTimeout(1500); };
const shot = (page, name) => page.screenshot({ path: path.join(OUT, name + '.png') });
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
// Share of sampled canvas points the shader painted (read back right after a draw).
const painted = async page => { const p = await page.evaluate(() => window.__juboAiHub.portal()); return p ? p.coverage : 0; };

(async () => {
  const browser = await launch([]);

  // 1. Desktop: pinned narrative, WebGL on, every beat reachable, demo follows scroll and click, catalog filters.
  if (STEPS.includes('1')) {
    const { page, context, errors } = await open(browser, 1440, 900);
    const s = await hub(page);
    assert(s.mode === 'pin', `desktop mode ${s.mode}`);
    assert(s.gl === 'on' && s.portal && !s.portal.lost, `desktop WebGL ${s.gl}`);
    const dom = await page.evaluate(() => {
      const root = document.querySelector('[data-hub-root]');
      return { lang: root.lang, text: root.innerText, sections: [...root.children].map(x => x.className.replace('section_ai-hub-', '')),
        beats: [...root.querySelectorAll('[data-hub-beat]')].map(x => x.dataset.hubBeat), cards: root.querySelectorAll('[data-hub-card]').length,
        canvases: document.querySelectorAll('canvas').length, h1: document.querySelectorAll('h1').length,
        updates: [...root.querySelectorAll('.jubo-ai-hub_updates-list > .w-dyn-item')].filter(x => x.offsetParent).map(x => x.querySelector('[data-hub-bind="date"]').textContent.trim()),
        cardLinks: [...root.querySelectorAll('.jubo-ai-hub_card-link')].filter(x => getComputedStyle(x).display !== 'none').map(a => a.getAttribute('href')),
        cta: [...root.querySelectorAll('[data-hub-close-actions] a')].map(a => a.getAttribute('href')), stageTop: Math.round(root.querySelector('[data-hub-stage]').getBoundingClientRect().top + window.scrollY) };
    });
    assert(dom.lang === 'zh-Hant-TW', 'root lang');
    assert(dom.sections.join() === SECTIONS.join(), `section order ${dom.sections}`);
    assert(dom.beats.join() === BEATS.join(), `beat order ${dom.beats}`);
    assert(dom.cards === COUNTS.all, `catalog cards ${dom.cards}`);
    assert(dom.updates.join() === UPDATES.join(), `updates should list only dated items, newest first, as YYYY.MM: ${dom.updates}`);
    assert(dom.cardLinks.length === LINKED && dom.cardLinks.every(h => h && h !== '#'), `card links ${dom.cardLinks}`);
    assert(dom.canvases === 1, `WebGL canvases ${dom.canvases}`);
    assert(dom.h1 === 1, `h1 count ${dom.h1}`);
    assert(dom.stageTop === 0, `stage should start at the top of the page under the navbar, got ${dom.stageTop}`);
    assert(dom.cta.includes('/contact') && dom.cta.includes('/security'), `close actions ${dom.cta}`);
    for (const w of BANNED) assert(!dom.text.includes(w), `unapproved claim on page: ${w}`);
    assert(await overflow(page) <= 1, 'desktop horizontal overflow');
    assert(await painted(page) > .15, 'portal canvas is blank');
    await shot(page, 'desktop-01-hero');

    const seen = [];
    for (const [i, p] of [0, .1, .16, .3, .5, .72, .96].entries()) {
      await page.evaluate(p => window.__juboAiHub.goTo('stage', p), p); await page.waitForTimeout(1500);
      const st = await hub(page); seen.push(st.stage.beat);
      const vis = await page.evaluate(() => [...document.querySelectorAll('[data-hub-beat]')].filter(b => +getComputedStyle(b).opacity > .5 && getComputedStyle(b).visibility !== 'hidden').map(b => b.dataset.hubBeat));
      if (p >= .3) assert(vis.length === 1 && vis[0] === st.stage.beat, `stage ${p}: visible beats ${vis} vs state ${st.stage.beat}`);
      await shot(page, `desktop-02-stage-${i}`);
    }
    assert(seen[0] === 'hero' && BEATS.every(b => seen.includes(b)), `beats reached ${seen}`);
    const dive = (await hub(page)).stage.dive; assert(dive > .99, `dive should finish, got ${dive}`);

    const steps = [];
    for (const p of [.02, .16, .4, .9]) { await page.evaluate(p => window.__juboAiHub.goTo('demo', p), p); await page.waitForTimeout(1300); steps.push((await hub(page)).demo.step); await shot(page, `desktop-03-demo-${steps.length}`); }
    assert(steps.join() === '0,1,2,3', `demo steps by scroll ${steps}`);
    await page.evaluate(() => window.__juboAiHub.goTo('demo', .02)); await page.waitForTimeout(800);
    await page.click('[data-hub-run]'); await page.waitForTimeout(900);
    assert((await hub(page)).demo.step === 2, 'click should start thinking');
    assert(await page.evaluate(() => document.querySelector('[data-hub-status]').textContent) === 'AI 正在思考', 'thinking status text');
    await page.waitForTimeout(2600);
    assert((await hub(page)).demo.step === 3, 'click sequence should end on the result');
    const lines = await page.evaluate(() => [...document.querySelectorAll('.jubo-ai-hub_ai-line')].map(l => +getComputedStyle(l).opacity));
    assert(lines.length === 3, 'three result lines'); await page.waitForTimeout(900);

    await toSel(page, '[data-hub-filter]', 200);
    const counts = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-hub-filter-key]')].map(c => [c.dataset.hubFilterKey, +c.querySelector('[data-hub-count]').textContent])));
    assert(JSON.stringify(counts) === JSON.stringify(COUNTS), `filter counts ${JSON.stringify(counts)}`);
    for (const [key, n] of Object.entries(COUNTS).reverse()) {
      await page.focus(`[data-hub-filter-key="${key}"]`); await page.keyboard.press('Enter'); await page.waitForTimeout(900);
      const r = await page.evaluate(() => ({ shown: [...document.querySelectorAll('[data-hub-card]')].filter(c => c.offsetParent).length, pressed: [...document.querySelectorAll('[aria-pressed="true"]')].map(c => c.dataset.hubFilterKey).join(), live: document.querySelector('.jah-sr').textContent }));
      assert(r.shown === n && r.pressed === key, `filter ${key}: shown ${r.shown}, pressed ${r.pressed}`);
      if (key !== 'all') assert(r.live === `顯示 ${n} 項功能`, `live region ${r.live}`);
      if (key === 'residential') await shot(page, 'desktop-05-catalog-filtered');
    }
    for (const [i, sel] of ['.section_ai-hub-why', '.section_ai-hub-catalog', '.section_ai-hub-flagship', '.section_ai-hub-updates', '.section_ai-hub-trust', '.section_ai-hub-close'].entries()) { await toSel(page, sel, 0); await shot(page, `desktop-04-section-${i}`); }
    const hidden = await page.evaluate(() => [...document.querySelectorAll('[data-hub-root] [data-ix-rise], [data-hub-root] [data-hub-card]')].filter(e => e.offsetParent && +getComputedStyle(e).opacity < .99).length);
    assert(hidden === 0, `${hidden} elements still hidden after scrolling through`);
    assert(errors.length === 0, 'desktop console errors: ' + errors.join(' | '));
    report.push('desktop 1440×900: pin, WebGL, 5 beats, demo by scroll and click, filters, no errors');
    await context.close();
  }

  // 2. Small laptop: still pinned, hero clears the navbar and fits the first screen.
  if (STEPS.includes('2')) {
    const { page, context, errors } = await open(browser, 1366, 657);
    assert((await hub(page)).mode === 'pin', 'laptop should pin');
    const fit = await page.evaluate(() => { const nav = document.querySelector('.section_nav, nav').getBoundingClientRect(); const a = document.querySelector('[data-ix-intro="lockup"]').getBoundingClientRect(); const b = document.querySelector('[data-ix-intro="actions"]').getBoundingClientRect(); return { nav: nav.bottom, top: a.top, bottom: b.bottom, vh: innerHeight }; });
    assert(fit.top >= fit.nav - 1 && fit.bottom <= fit.vh, `laptop hero does not fit: ${JSON.stringify(fit)}`);
    await shot(page, 'laptop-01-hero');
    await page.evaluate(() => window.__juboAiHub.goTo('stage', .72)); await page.waitForTimeout(1500); await shot(page, 'laptop-02-data');
    await page.evaluate(() => window.__juboAiHub.goTo('demo', .9)); await page.waitForTimeout(1500);
    const d = await page.evaluate(() => { const s = document.querySelector('.jubo-ai-hub_demo').getBoundingClientRect(); return { top: s.top, bottom: s.bottom, vh: innerHeight }; });
    assert(d.top >= 0 && d.bottom <= d.vh, `laptop demo does not fit the pin: ${JSON.stringify(d)}`);
    await shot(page, 'laptop-03-demo');
    assert(errors.length === 0, 'laptop console errors: ' + errors.join(' | '));
    report.push('laptop 1366×657: pin, hero and demo fit'); await context.close();
  }

  // 3. Tablet and phone: normal scrolling, no pin, no horizontal overflow, demo plays once in view.
  if (STEPS.includes('3')) for (const [name, w, h] of [['tablet', 820, 1180], ['phone', 390, 844], ['small-phone', 360, 640]]) {
    const { page, context, errors } = await open(browser, w, h);
    const s = await hub(page);
    assert(s.mode === 'flow', `${name} mode ${s.mode}`);
    assert(await page.evaluate(() => document.querySelectorAll('.pin-spacer').length) === 0, `${name} must not pin`);
    assert(await overflow(page) <= 1, `${name} horizontal overflow`);
    const hero = await page.evaluate(() => { const a = document.querySelector('[data-ix-intro="actions"]').getBoundingClientRect(); const c = window.__juboAiHub.portal(); const top = document.querySelector('[data-hub-portal]').getBoundingClientRect().top; return { textBottom: Math.round(a.bottom), fillTop: Math.round(top + c.last.cy - c.last.R * .533 * c.last.env) }; });
    assert(hero.fillTop >= hero.textBottom - 4, `${name}: portal overlaps the hero text ${JSON.stringify(hero)}`);
    await shot(page, `${name}-01-hero`);
    await toSel(page, '.jubo-ai-hub_screen', 120); await page.waitForTimeout(4200);
    assert((await hub(page)).demo.step === 3, `${name}: demo should autoplay to the result`);
    await shot(page, `${name}-02-demo`);
    await toSel(page, '[data-hub-filter]', 80); await page.click('[data-hub-filter-key="homecare"]'); await page.waitForTimeout(900);
    assert(await page.evaluate(() => [...document.querySelectorAll('[data-hub-card]')].filter(c => c.offsetParent).length) === COUNTS.homecare, `${name} filter`);
    await shot(page, `${name}-03-catalog`);
    await toSel(page, '.section_ai-hub-close', 40); await shot(page, `${name}-04-close`);
    assert(await overflow(page) <= 1, `${name} horizontal overflow after scroll`);
    assert(errors.length === 0, `${name} console errors: ` + errors.join(' | '));
    report.push(`${name} ${w}×${h}: flow, no overflow, demo autoplay, filter`); await context.close();
  }

  // 4. Reduced motion: no pin, finished demo, one still frame, everything readable.
  if (STEPS.includes('4')) {
    const { page, context, errors } = await open(browser, 1440, 900, { reduced: true });
    const s = await hub(page);
    assert(s.mode === 'flow' && s.reduced, `reduced mode ${s.mode}`);
    assert(!s.demo.live && s.demo.step === 3, 'reduced: demo should show the finished state');
    assert(await page.evaluate(() => document.querySelectorAll('.pin-spacer').length) === 0, 'reduced must not pin');
    const drift = s.portal.last.zoom; await page.waitForTimeout(1200);
    assert((await hub(page)).portal.last.zoom === drift, 'reduced: portal must be still');
    assert(await painted(page) > .1, 'reduced: portal should still be drawn once');
    const invisible = await page.evaluate(() => [...document.querySelectorAll('[data-hub-root] h1,[data-hub-root] h2,[data-hub-root] h3,[data-hub-root] p,[data-hub-root] [data-hub-card]')].filter(e => e.offsetParent && (+getComputedStyle(e).opacity < .99)).length);
    assert(invisible === 0, `reduced: ${invisible} text elements hidden`);
    await shot(page, 'reduced-01-hero'); await toSel(page, '.jubo-ai-hub_screen', 160); await shot(page, 'reduced-02-demo');
    assert(errors.length === 0, 'reduced console errors: ' + errors.join(' | '));
    report.push('reduced motion: flow, still portal, finished demo, all text visible'); await context.close();
  }
  await browser.close();

  // 5. No WebGL: the static star-flare artwork stands in, the page still pins and works.
  if (STEPS.includes('5')) {
    const b = await launch(['--disable-gpu', '--disable-3d-apis']);
    const { page, context, errors } = await open(b, 1440, 900);
    const s = await hub(page);
    assert(s.gl === null && s.portal === null, `no-WebGL: gl ${s.gl}`);
    assert(s.mode === 'pin', 'no-WebGL should still pin');
    assert(await page.evaluate(() => { const a = document.querySelector('.jubo-ai-hub_portal-art'); return a && getComputedStyle(a.parentElement).visibility === 'visible' && a.getBoundingClientRect().width > 400; }), 'no-WebGL: static artwork missing');
    await shot(page, 'nowebgl-01-hero');
    await page.evaluate(() => window.__juboAiHub.goTo('stage', .5)); await page.waitForTimeout(1500); await shot(page, 'nowebgl-02-beat');
    assert(errors.length === 0, 'no-WebGL console errors: ' + errors.join(' | '));
    report.push('no WebGL: static artwork, pin works'); await context.close(); await b.close();
  }

  // 6. No JavaScript: every section is readable as a normal page.
  if (STEPS.includes('6')) {
    const b = await launch([]);
    const { page, context } = await open(b, 1440, 900, { js: false });
    const r = await page.evaluate(() => { const root = document.querySelector('[data-hub-root]'); const vis = e => e.offsetParent && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .99;
      return { beats: [...root.querySelectorAll('[data-hub-beat]')].filter(vis).length, cards: [...root.querySelectorAll('[data-hub-card]')].filter(vis).length, lines: [...root.querySelectorAll('.jubo-ai-hub_ai-line')].filter(vis).length, art: !!root.querySelector('.jubo-ai-hub_portal-art'),
        updates: [...root.querySelectorAll('.jubo-ai-hub_updates-list > .w-dyn-item')].filter(x => x.offsetParent).length,
        cardLinks: [...root.querySelectorAll('.jubo-ai-hub_card-link')].filter(x => getComputedStyle(x).display !== 'none').length }; });
    assert(r.beats === 5 && r.cards === COUNTS.all && r.lines === 3 && r.art, `no-JS: ${JSON.stringify(r)}`);
    assert(r.updates === UPDATES.length && r.cardLinks === LINKED, `no-JS lists (CSS only): ${JSON.stringify(r)}`);
    await shot(page, 'nojs-01-hero');
    report.push('no JavaScript: 5 beats, 11 cards and the demo result are readable'); await context.close(); await b.close();
  }

  fs.writeFileSync(path.join(OUT, 'report.txt'), report.join('\n') + '\n');
  console.log(report.map(r => 'PASS  ' + r).join('\n'));
})().catch(e => { console.error('FAIL  ' + e.message); process.exit(1); });
