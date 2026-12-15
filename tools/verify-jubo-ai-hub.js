#!/usr/bin/env node
// Browser acceptance for the Jubo AI page preview (custom-code/jubo-ai-hub): official-site components + scroll walkthrough.
// Usage: node tools/verify-jubo-ai-hub.js <preview.html> [output-directory]
// Build the preview first: python3 custom-code/jubo-ai-hub/build.py --shell <published /ai/jubo-ai html> --site-css <site css> --out <dir>
// (the shell is a saved copy of the published page, so navbar, footer, site CSS, the kept original sections, Lenis and Slater are real).
// Limits: IX3 runs through the preview's emulator, not the Webflow runtime; the two Collection Lists are rendered from
// features.json, not from the CMS; SwiftShader is not real GPU performance.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PREVIEW = process.argv[2] && path.resolve(process.argv[2]);
const OUT = path.resolve(process.argv[3] || '/tmp/jubo-ai-hub');
if (!PREVIEW || !fs.existsSync(PREVIEW)) { console.error('Usage: node tools/verify-jubo-ai-hub.js <preview.html> [out]'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });

const FEATURES = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'custom-code', 'jubo-ai-hub', 'features.json'), 'utf8')).items;
const COUNTS = { all: FEATURES.length };
for (const key of ['residential', 'daycare', 'homecare', 'project']) COUNTS[key] = FEATURES.filter(f => f.lines.includes(key)).length;
const DATED = Math.min(5, FEATURES.filter(f => f.date).length);
// Section order inside .all-sections-wrapper: data → what it becomes → products, then the original sections, verbatim.
const ORDER = ['section_ai-hub-hero', 'ai-data', 'ai-abilities', 'ai-products', 'ai-suite', 'ai-copilot', 'ai-why', 'ai-updates', 'section_cta', 'section_footer'];
// Copy that must survive from the published /ai/jubo-ai page.
const ORIGINAL = ['30 億', '照護紀錄', '生命徵象', '交班紀錄', '家訪紀錄', '家屬訊息', '快速查詢', '自動摘要', '異常提醒', '內容生成', '管理洞察',
  'Jubo AI Suite', '專為照護工作打造的 AI 智慧助理', '同樣是', '減少幻覺設計', '個資合規', '系統資料整合', '專業人員主導', '想了解更多 Jubo AI'];
const BANNED = ['自家訓練', '不用於訓練', '多因子', 'AES', '去識別化'];   // claims not yet confirmed by R&D / security
const report = [];
const STEPS = (process.env.STEPS || '1,2,3,4,5').split(',');   // STEPS=3,4 runs only those parts
const assert = (ok, message) => { if (!ok) throw new Error(message); };
const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined;

async function open(browser, width, height, options = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: options.reduced ? 'reduce' : 'no-preference', javaScriptEnabled: options.js !== false, hasTouch: width < 992, isMobile: width < 768 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(m.text())) errors.push(m.text()); });
  await page.goto('file://' + PREVIEW, { waitUntil: options.js === false ? 'load' : 'networkidle', timeout: 90000 }).catch(() => {});
  if (options.js !== false) await page.addStyleTag({ content: '[fs-cc="banner"],[fs-cc]{display:none!important}' }).catch(() => {});
  await page.waitForTimeout(options.js === false ? 800 : 2600);
  return { page, context, errors };
}
const html = page => page.evaluate(() => ({ mode: document.documentElement.dataset.hubMode, canvas: document.documentElement.dataset.hubCanvas || null }));
const go = async (page, y, wait = 900) => { await page.evaluate(y => { if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y); await page.waitForTimeout(wait); };
const box = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), height: Math.round(r.height) }; }, sel);
// Progress 0–1 through a pinned section (its height minus one viewport).
const pin = async (page, sel, p) => { const b = await box(page, sel); const vh = page.viewportSize().height; await go(page, b.top + (b.height - vh) * p); };
const shot = (page, name) => page.screenshot({ path: path.join(OUT, name + '.png') });
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const ledger = page => page.evaluate(() => ({ count: document.querySelector('[data-hub-count]').textContent.trim(), rows: document.querySelectorAll('[data-hub-row]').length, on: document.querySelectorAll('[data-hub-row][data-on]').length }));
const shown = page => page.evaluate(() => [...document.querySelectorAll('.jubo-ai-hub_product')].filter(e => !e.hidden).length);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.POC_CHROMIUM_PATH || undefined, proxy, args: ['--use-gl=swiftshader'] });

  // 1. Desktop: structure, original content, dive, pinned counter, explorer, chips, rail, kept sections.
  if (STEPS.includes('1')) {
    const { page, context, errors } = await open(browser, 1440, 900);
    const s = await html(page);
    assert(s.mode === 'pin' && s.canvas === 'on', `desktop mode ${s.mode}, canvas ${s.canvas}`);
    const dom = await page.evaluate(() => ({
      order: [...document.querySelectorAll('.all-sections-wrapper > *')].map(e => e.id || e.className.split(' ')[0]),
      text: document.querySelector('.all-sections-wrapper').innerText, h1: document.querySelectorAll('h1').length,
      tags: [...document.querySelectorAll('.section_ai-hub-data .section_tag, .section_ai-hub-abilities .section_tag, .section_ai-hub-products .section_tag')].map(e => e.textContent.trim()),
      products: document.querySelectorAll('.jubo-ai-hub_product').length,
      updates: [...document.querySelectorAll('.section_ai-hub-updates .w-dyn-item')].filter(e => e.offsetParent).length,
      cta: document.querySelector('.section_ai-hub-hero .cta-button').getAttribute('href'),
    }));
    assert(dom.order.join() === ORDER.join(), `section order ${dom.order}`);
    assert(dom.h1 === 1, `h1 count ${dom.h1}`);
    assert(dom.tags.join() === '我們收集哪些資料,資料變成什麼,實際有哪些產品', `narrative tags ${dom.tags}`);
    for (const t of ORIGINAL) assert(dom.text.includes(t), `original content missing: ${t}`);
    for (const w of BANNED) assert(!dom.text.includes(w), `unapproved claim on page: ${w}`);
    assert(dom.products === COUNTS.all, `products ${dom.products}`);
    assert(dom.updates === DATED, `updates should list the ${DATED} dated items, got ${dom.updates}`);
    assert(dom.cta === '#ai-products', `hero button ${dom.cta}`);
    assert(await overflow(page) <= 1, 'desktop horizontal overflow');
    await shot(page, 'desktop-01-hero');

    // Dive: copy leaves, the panel opens to the full viewport, the page hands over to the data section.
    await pin(page, '.section_ai-hub-hero', .5);
    const dive = await page.evaluate(() => { const r = document.querySelector('[data-hub-rings]').getBoundingClientRect(); return { copy: +getComputedStyle(document.querySelector('[data-hub-copy]')).opacity, w: Math.round(r.width), clip: getComputedStyle(document.querySelector('[data-hub-rings]')).clipPath }; });
    assert(dive.copy < .05, `dive: hero copy should be gone at 50%, opacity ${dive.copy}`);
    assert(dive.w >= 1440 && /inset\(0px/.test(dive.clip), `dive: panel should be full-bleed at 50%: ${JSON.stringify(dive)}`);
    await shot(page, 'desktop-02-dive');

    await pin(page, '#ai-data', 0); const l0 = await ledger(page);
    await pin(page, '#ai-data', .5); const l1 = await ledger(page); await shot(page, 'desktop-03-data-mid');
    await pin(page, '#ai-data', .98); const l2 = await ledger(page); await shot(page, 'desktop-04-data-end');
    assert(l0.count === '00' && l0.on === 0, `ledger start ${JSON.stringify(l0)}`);
    assert(+l1.count > 0 && +l1.count < 30 && l1.on > 0 && l1.on < 5, `ledger middle ${JSON.stringify(l1)}`);
    assert(l2.count === '30' && l2.rows === 5 && l2.on === 5, `ledger end ${JSON.stringify(l2)}`);

    // Explorer: filters, selection, think sequence.
    const ex = await box(page, '.jubo-ai-hub_explorer'); await go(page, ex.top - 110, 1600);
    for (const [key, n] of Object.entries(COUNTS).reverse()) {
      await page.click(`[data-hub-filter="${key}"]`); await page.waitForTimeout(500);
      const label = await page.evaluate(() => document.querySelector('[data-hub-count-label]').textContent.trim());
      assert(await shown(page) === n, `filter ${key}: shown ${await shown(page)}, expected ${n}`);
      assert(label === (key === 'all' ? `共 ${n} 項` : `${n} 項`), `filter ${key}: label ${label}`);
    }
    await page.waitForTimeout(2200);
    await page.locator('.jubo-ai-hub_product-row', { hasText: '交班紀錄 AI' }).click();
    await page.waitForTimeout(250);
    const think1 = await page.evaluate(() => document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe').getAttribute('data-hub-think'));
    await page.waitForTimeout(900);
    const think2 = await page.evaluate(() => ({ n: document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe').getAttribute('data-hub-think'), label: document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe-state').textContent.trim() }));
    await shot(page, 'desktop-05-thinking');
    await page.waitForTimeout(1500);
    const think3 = await page.evaluate(() => ({ n: document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe').getAttribute('data-hub-think'), label: document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe-state').textContent.trim(), title: document.querySelector('[data-hub-panel] h3').textContent.trim() }));
    assert(think1 === '1' && think2.n === '2' && think2.label === 'AI 正在思考', `think sequence ${think1} → ${JSON.stringify(think2)}`);
    assert(think3.n === '3' && think3.label === 'Jubo AI' && think3.title === '交班紀錄 AI', `think result ${JSON.stringify(think3)}`);
    await shot(page, 'desktop-06-product');

    // Ability chip → the product in the explorer.
    const ab = await box(page, '#ai-abilities'); await go(page, ab.top + 200);
    await page.locator('.jubo-ai-hub_chip.is-link', { hasText: '家訪紀錄 AI' }).first().click(); await page.waitForTimeout(3200);
    const chip = await page.evaluate(() => ({ title: document.querySelector('[data-hub-panel] h3').textContent.trim(), top: Math.round(document.querySelector('.jubo-ai-hub_explorer').getBoundingClientRect().top) }));
    assert(chip.title === '家訪紀錄 AI' && chip.top > -40 && chip.top < 400, `ability chip ${JSON.stringify(chip)}`);

    // Kept original sections still work (Webflow tabs and the N-Copilot accordion come from the published page).
    for (const [i, sel] of ['#ai-suite', '#ai-copilot', '#ai-why', '#ai-updates', '.section_cta'].entries()) { const b = await box(page, sel); await go(page, b.top - 40); await shot(page, `desktop-07-section-${i}`); }
    const kept = await page.evaluate(() => ({ suite: document.querySelectorAll('#ai-suite .tab-content__item').length, copilot: document.querySelectorAll('#ai-copilot .solutions-basic-model_accordion').length, why: document.querySelectorAll('#ai-why .single-stats_wrapper').length, rows: document.querySelectorAll('#ai-why .why-us_items').length }));
    assert(kept.suite === 3 && kept.copilot === 5 && kept.why === 4 && kept.rows === 10, `kept sections ${JSON.stringify(kept)}`);

    // Chapter rail: shown only between the first and last chapter, so it is gone at the closing CTA.
    assert(!(await page.locator('.jubo-ai-hub_rail-item').first().isVisible()), 'rail should be hidden at the closing CTA');
    await go(page, (await box(page, '#ai-why')).top - 40);
    assert(await page.locator('.jubo-ai-hub_rail-item').first().isVisible(), 'rail should be visible inside the chapters');
    await page.locator('.jubo-ai-hub_rail-item', { hasText: '資料' }).first().click(); await page.waitForTimeout(2500);
    const rail = await page.evaluate(() => Math.round(document.querySelector('#ai-data').getBoundingClientRect().top));
    assert(Math.abs(rail) < 8, `rail should scroll to the data section, off by ${rail}`);
    assert(errors.length === 0, 'desktop console errors: ' + errors.join(' | '));
    report.push(`desktop 1440×900: pin, section order, original content, dive, counter 00→30, ${COUNTS.all} products and filters, think sequence, chip, rail, no errors`);
    await context.close();
  }

  // 2. Other desktop sizes: still pinned, the hero fits the first screen and clears the navbar.
  if (STEPS.includes('2')) for (const [w, h] of [[1920, 1080], [1366, 657], [1024, 768]]) {
    const { page, context, errors } = await open(browser, w, h);
    assert((await html(page)).mode === 'pin', `${w}×${h} should pin`);
    const fit = await page.evaluate(() => { const nav = document.querySelector('.section_nav').getBoundingClientRect(); const c = document.querySelector('[data-hub-copy]').getBoundingClientRect(); const p = document.querySelector('[data-hub-slot]').getBoundingClientRect(); const b = document.querySelector('.section_ai-hub-hero .cta-button').getBoundingClientRect(); return { nav: Math.round(nav.bottom), top: Math.round(Math.min(c.top, p.top)), bottom: Math.round(Math.max(c.bottom, p.bottom)), vh: innerHeight, button: Math.round(b.width) }; });
    assert(fit.top >= fit.nav - 1 && fit.bottom <= fit.vh, `${w}×${h} hero does not fit: ${JSON.stringify(fit)}`);
    assert(fit.button < 320, `${w}×${h} hero button stretched to ${fit.button}px`);
    assert(await overflow(page) <= 1, `${w}×${h} horizontal overflow`);
    await shot(page, `desktop-${w}-hero`);
    await pin(page, '#ai-data', .98);
    const d = await page.evaluate(() => { const s = document.querySelector('.jubo-ai-hub_pin').getBoundingClientRect(); const k = document.querySelector('[data-hub="ledger"] .jubo-ai-hub_ledger, .jubo-ai-hub_ledger').getBoundingClientRect(); return { top: Math.round(k.top), bottom: Math.round(k.bottom), vh: innerHeight, pinTop: Math.round(s.top) }; });
    assert(d.pinTop === 0 && d.top >= 0 && d.bottom <= d.vh, `${w}×${h} data pin does not fit: ${JSON.stringify(d)}`);
    await shot(page, `desktop-${w}-data`);
    assert(errors.length === 0, `${w}×${h} console errors: ` + errors.join(' | '));
    report.push(`desktop ${w}×${h}: pin, hero and data pin fit`); await context.close();
  }

  // 3. Tablet and phone: normal scrolling, no pin, no horizontal overflow, counter plays once, accordion explorer.
  if (STEPS.includes('3')) for (const [name, w, h] of [['tablet', 820, 1180], ['phone', 390, 844], ['small-phone', 360, 640]]) {
    const { page, context, errors } = await open(browser, w, h);
    assert((await html(page)).mode === 'flow', `${name} should not pin`);
    const heroH = (await box(page, '.section_ai-hub-hero')).height, dataH = (await box(page, '#ai-data')).height;
    assert(heroH < h * 1.8 && dataH < h * 2.2, `${name}: sections must not keep pin heights (hero ${heroH}, data ${dataH})`);
    assert(await overflow(page) <= 1, `${name} horizontal overflow`);
    await shot(page, `${name}-01-hero`);
    const d = await box(page, '#ai-data'); await go(page, d.top - 40, 3400);
    const l = await ledger(page);
    assert(l.count === '30' && l.on === 5, `${name}: counter should play to the end, got ${JSON.stringify(l)}`);
    await shot(page, `${name}-02-data`);
    const ex = await box(page, '.jubo-ai-hub_explorer'); await go(page, ex.top - 20);
    await page.click('[data-hub-filter="homecare"]'); await page.waitForTimeout(600);
    assert(await shown(page) === COUNTS.homecare, `${name} filter`);
    await page.locator('.jubo-ai-hub_product-row:visible').first().click(); await page.waitForTimeout(700);
    const open1 = await page.evaluate(() => { const c = document.querySelector('.jubo-ai-hub_product[data-current] [data-hub-product-detail]'); return c ? Math.round(c.getBoundingClientRect().height) : 0; });
    assert(open1 > 80, `${name}: tapping a product should open its detail in place (height ${open1})`);
    await shot(page, `${name}-03-products`);
    const u = await box(page, '#ai-updates'); await go(page, u.top - 20); await shot(page, `${name}-04-updates`);
    assert(await overflow(page) <= 1, `${name} horizontal overflow after scroll`);
    assert(errors.length === 0, `${name} console errors: ` + errors.join(' | '));
    report.push(`${name} ${w}×${h}: flow, no overflow, counter plays once, filter and accordion`); await context.close();
  }

  // 4. Reduced motion: no pin, finished counter, all text visible.
  if (STEPS.includes('4')) {
    const { page, context, errors } = await open(browser, 1440, 900, { reduced: true });
    assert((await html(page)).mode === 'flow', 'reduced motion should not pin');
    const l = await ledger(page);
    assert(l.count === '30' && l.on === 5, `reduced: counter should be final, got ${JSON.stringify(l)}`);
    const d = await box(page, '#ai-data'); await go(page, d.top - 40);
    const dim = await page.evaluate(() => [...document.querySelectorAll('.all-sections-wrapper [data-hub-row], .section_ai-hub-abilities .jubo-ai-hub_ability, .section_ai-hub-hero h1, .section_ai-hub-hero p')].filter(e => e.offsetParent && +getComputedStyle(e).opacity < .99).length);
    assert(dim === 0, `reduced: ${dim} elements dimmed or hidden`);
    await shot(page, 'reduced-01-data');
    assert(errors.length === 0, 'reduced console errors: ' + errors.join(' | '));
    report.push('reduced motion: flow, counter final, nothing dimmed'); await context.close();
  }

  // 5. No JavaScript: one full-page capture; markup already holds the final state (30, five rows, every product detail).
  if (STEPS.includes('5')) {
    const { page, context } = await open(browser, 1440, 900, { js: false });
    await page.screenshot({ path: path.join(OUT, 'nojs-full.png'), fullPage: true });
    const src = fs.readFileSync(PREVIEW, 'utf8');
    assert(/data-hub-count="30"[^>]*>30</.test(src), 'no-JS: counter markup should read 30');
    assert((src.match(/data-hub-product-detail=""/g) || []).length === COUNTS.all, 'no-JS: every product needs its detail in the markup');   // attribute form only; the inline script also names the hook
    report.push('no JavaScript: full page captured, final state is in the markup'); await context.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'report.txt'), report.join('\n') + '\n');
  console.log(report.map(r => 'PASS  ' + r).join('\n'));
})().catch(e => { console.error('FAIL  ' + e.message); process.exit(1); });
