#!/usr/bin/env node
// Browser acceptance for the Jubo AI hub structure prototype v12 (feature catalog, spark thinking states, flagship tabs).
// Usage: node tools/verify-jubo-ai-hub-v12.js [output-directory]
// Opens the canonical file directly (file://). Requires Node Playwright and Chromium;
// set POC_CHROMIUM_PATH to override the browser.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'custom-code/poc/jubo-ai-hub-v12.html');
const OUT = path.resolve(process.argv[2] || '/tmp/hub-v12');
fs.mkdirSync(OUT, { recursive: true });

const COUNTS = { '全部': 11, '住宿型': 6, '日照型': 2, '居服型': 4, '專案': 1 };
const report = [];
const assert = (ok, message) => { if (!ok) throw new Error(message); };

async function open(browser, viewport, extra) {
  const ctx = await browser.newContext(Object.assign({ viewport, deviceScaleFactor: 1 }, extra));
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL, { waitUntil: 'load' });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  await page.evaluate(() => document.fonts.ready);
  return { ctx, page, errors };
}
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const jump = (page, sel) => page.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel);

(async () => {
  const executablePath = process.env.POC_CHROMIUM_PATH || chromium.executablePath();
  const browser = await chromium.launch({ executablePath });

  for (const [name, viewport] of [['1440', { width: 1440, height: 900 }], ['991', { width: 991, height: 800 }], ['375', { width: 375, height: 812 }]]) {
    const { ctx, page, errors } = await open(browser, viewport);
    assert(await overflow(page) === 0, name + ': horizontal overflow');

    // The spark keeps the brand mark's aspect ratio (247.84 : 119.69).
    const ratio = await page.evaluate(() => { const r = document.querySelector('.subnav .spark').getBoundingClientRect(); return r.width / r.height; });
    assert(Math.abs(ratio - 247.84 / 119.69) < 0.02, name + ': spark aspect ratio ' + ratio);

    // Hero demo: idle -> thinking -> done, three steps ticked, result visible.
    await jump(page, '[data-demo]');
    await page.waitForFunction(() => juboAIHub.state() === 'thinking', null, { timeout: 4000 });
    assert(await page.evaluate(() => document.querySelector('[data-spark]').dataset.state === 'thinking'), name + ': spark not thinking');
    await page.waitForFunction(() => juboAIHub.state() === 'done', null, { timeout: 6000 });
    await page.waitForTimeout(900);
    assert(await page.evaluate(() => document.querySelectorAll('[data-step][data-ok]').length) === 3, name + ': steps not ticked');
    assert(await page.evaluate(() => getComputedStyle(document.querySelector('.result')).opacity) === '1', name + ': result hidden');
    await page.screenshot({ path: path.join(OUT, name + '-hero-done.png') });
    await page.click('[data-replay]');
    assert(await page.evaluate(() => juboAIHub.state()) === 'thinking', name + ': replay did not restart');

    // Catalog: every filter shows the expected number of cards.
    await jump(page, '.filters');
    for (const [line, n] of Object.entries(COUNTS)) {
      await page.click(`.filter[data-line="${line}"]`);
      const shown = await page.evaluate(() => document.querySelectorAll('.fcard:not([hidden])').length);
      assert(shown === n, `${name}: filter ${line} shows ${shown}, expected ${n}`);
      assert(await page.evaluate(l => document.querySelector(`.filter[data-line="${l}"]`).getAttribute('aria-pressed'), line) === 'true', name + ': aria-pressed');
    }
    await page.click('.filter[data-line="全部"]');
    assert(await page.evaluate(() => document.querySelectorAll('.fcard .spark').length) === 11, name + ': every card carries the spark');
    // N.Copilot appears as wordmark only: no spark sits inside its title.
    assert(await page.evaluate(() => !!document.querySelector('.fcard[data-id="ncopilot"] h3 svg') && !document.querySelector('.fcard[data-id="ncopilot"] h3 .spark')), name + ': N.Copilot wordmark');
    await page.screenshot({ path: path.join(OUT, name + '-catalog.png') });

    // Feature detail dialog: opens, closes with the button and with Escape, focus returns to the card.
    await page.click('.fcard[data-id="handover"]');
    assert(await page.evaluate(() => document.querySelector('dialog').open), name + ': dialog did not open');
    assert(await page.evaluate(() => document.querySelector('#dlg-title').textContent) === '交班紀錄 AI', name + ': dialog title');
    await page.screenshot({ path: path.join(OUT, name + '-dialog.png') });
    await page.click('[data-close]');
    assert(await page.evaluate(() => !document.querySelector('dialog').open), name + ': dialog did not close');
    await page.click('.fcard[data-id="amy"]');
    assert(await page.evaluate(() => document.querySelector('dialog .cta a').getAttribute('href')) === '/ai/amy', name + ': Amy link');
    await page.keyboard.press('Escape');
    assert(await page.evaluate(() => !document.querySelector('dialog').open && document.activeElement.dataset.id === 'amy'), name + ': Escape / focus return');

    // Flagship tabs: click and arrow keys.
    await jump(page, '.tabs');
    await page.click('#tab-nc');
    assert(await page.evaluate(() => !document.getElementById('panel-nc').hidden && document.getElementById('panel-amy').hidden && document.getElementById('panel-ibee').hidden), name + ': tab click');
    await page.keyboard.press('ArrowRight');
    assert(await page.evaluate(() => document.activeElement.id === 'tab-amy' && !document.getElementById('panel-amy').hidden), name + ': tab arrow key');
    await page.mouse.move(2, 2);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, name + '-flagship.png') });

    // Annotation layer.
    await page.click('[data-notes-toggle]');
    assert(await page.evaluate(() => [...document.querySelectorAll('.note')].filter(n => getComputedStyle(n).display !== 'none').length) === 6, name + ': notes');
    assert(await overflow(page) === 0, name + ': overflow with notes');
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({ path: path.join(OUT, name + '-full-notes.png'), fullPage: true });
    await page.click('[data-notes-toggle]');
    await page.screenshot({ path: path.join(OUT, name + '-full.png'), fullPage: true });

    const screens = await page.evaluate(() => +(document.documentElement.scrollHeight / innerHeight).toFixed(1));
    assert(errors.length === 0, name + ': console errors ' + errors.join(' | '));
    report.push(`${name}: pass (${screens} viewports tall)`);
    await ctx.close();
  }

  // Reduced motion: the demo shows its finished state without animating.
  {
    const { ctx, page, errors } = await open(browser, { width: 1440, height: 900 }, { reducedMotion: 'reduce' });
    assert(await page.evaluate(() => juboAIHub.state()) === 'done', 'reduced: demo not finished');
    assert(await page.evaluate(() => getComputedStyle(document.querySelector('[data-spark]')).animationName) === 'none', 'reduced: spark still animating');
    assert(await page.evaluate(() => getComputedStyle(document.querySelector('.result li:last-child')).opacity) === '1', 'reduced: result hidden');
    assert(errors.length === 0, 'reduced: console errors');
    report.push('reduced-motion: pass');
    await ctx.close();
  }

  await browser.close();
  console.log(report.join('\n'));
  console.log('screenshots: ' + OUT);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
