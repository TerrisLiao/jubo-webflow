#!/usr/bin/env node
// Browser acceptance for the Jubo AI page preview (custom-code/jubo-ai-hub), film version:
// a pinned stage whose pre-rendered orb is scrubbed by scroll, plus the product explorer and the kept original sections.
// Usage: node tools/verify-jubo-ai-hub.js <preview.html> [output-directory]
// Build the preview first: python3 custom-code/jubo-ai-hub/frames.py <film pngs> <media dir>, then
//   python3 custom-code/jubo-ai-hub/build.py --shell <published /ai/jubo-ai html> --site-css <site css> --media <media dir> --out <dir>
// (the shell is a saved copy of the published page, so navbar, footer, site CSS, the kept original sections, Lenis and Slater are real).
// Limits: IX3 runs through the preview's emulator, not the Webflow runtime; the two Collection Lists are rendered from
// features.json, not from the CMS; frames load from disk, so this says nothing about loading time on a real network.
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
// Section order inside .all-sections-wrapper: the film (data → what it becomes → products), the explorer, then the original sections, verbatim.
const ORDER = ['section_ai-hub-film', 'ai-products', 'ai-suite', 'ai-copilot', 'ai-why', 'ai-updates', 'section_cta', 'section_footer'];
const SCENES = ['hero', 'statement', 'data', 'think', 'answer'];
// Where each scene sits on the film's 0–1 progress (same numbers as TL in motion.js) and the frames its orb should show.
const TL = { hero: [0, 0.085], statement: [0.115, 0.255], data: [0.285, 0.525], think: [0.555, 0.785], answer: [0.815, 1] };
const FRAMES = { hero: [0, 36], statement: [0, 40], data: [52, 100], think: [112, 172], answer: [185, 226] };
const BUBBLE = { cy: 0.5056, r: 0.296 };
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
  await page.goto('file://' + PREVIEW, { waitUntil: 'load', timeout: 90000 }).catch(() => {});
  if (options.js !== false) await page.addStyleTag({ content: '[fs-cc="banner"],[fs-cc]{display:none!important}' }).catch(() => {});
  await page.waitForTimeout(options.js === false ? 800 : 2600);
  return { page, context, errors };
}
const html = page => page.evaluate(() => ({ mode: document.documentElement.dataset.hubMode, film: document.documentElement.dataset.hubFilm || null, loaded: window.__jahState.loaded, count: +document.querySelector('[data-hub="film"]').dataset.hubFrameCount }));
const go = async (page, y, wait = 900) => { await page.evaluate(y => { if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y); await page.waitForTimeout(wait); };
const box = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), height: Math.round(r.height) }; }, sel);
// Progress 0–1 through the pinned film (its height minus one viewport).
const film = async (page, p, wait = 1500) => { const b = await box(page, '[data-hub="film"]'); const vh = page.viewportSize().height; await go(page, b.top + (b.height - vh) * p, wait); };
const within = (name, q) => TL[name][0] + (TL[name][1] - TL[name][0]) * q;
const shot = (page, name) => page.screenshot({ path: path.join(OUT, name + '.png') });
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const shown = page => page.evaluate(() => [...document.querySelectorAll('.jubo-ai-hub_product')].filter(e => !e.hidden).length);
// What the stage shows right now: active scenes, the frame drawn, and how far the orb's bubble is from the active scene's slot.
const stage = (page, bubble) => page.evaluate(B => {
  const on = [...document.querySelectorAll('[data-hub-scene][data-on]')], sc = on[0], host = document.querySelector('[data-hub-orb]').getBoundingClientRect();
  const out = { on: on.map(e => e.dataset.hubScene), frame: window.__jahState.frame, at: document.querySelector('[data-hub-stage]').dataset.hubAt };
  if (sc) {
    const slot = sc.querySelector('[data-hub-slot]').getBoundingClientRect();
    out.off = Math.round(Math.hypot(host.left + host.width / 2 - (slot.left + slot.width / 2), host.top + host.height * B.cy - (slot.top + slot.height / 2)));
    out.size = +(2 * B.r * host.height / slot.width).toFixed(3);
    out.step = [...sc.querySelectorAll('[data-hub-step]')].findIndex(e => e.hasAttribute('data-current'));
    out.tab = [...sc.querySelectorAll('[data-hub-tab]')].findIndex(e => e.classList.contains('is-current'));
    const pill = sc.querySelector('[data-hub-pill]'); out.pill = pill ? pill.textContent.trim() : '';
    const count = sc.querySelector('[data-hub-count]'); out.count = count ? count.textContent.trim() : '';
    const words = sc.querySelector('[data-hub-words]'); if (words) { const s = [...words.querySelectorAll('span')]; out.lit = s.filter(e => +getComputedStyle(e).opacity > .9).length; out.chars = s.length; }
    // every block of the scene inside the screen, none on top of the next
    const kids = [...sc.children].filter(e => getComputedStyle(e).display !== 'none').map(e => e.getBoundingClientRect());
    out.fit = kids.every((k, i) => k.bottom <= innerHeight + 1 && k.left >= -1 && k.right <= innerWidth + 1 && (!i || k.top >= kids[i - 1].bottom - 1));
    const nav = document.querySelector('.section_nav'); out.clear = !nav || scrollY > 10 || kids[0].top >= nav.getBoundingClientRect().bottom - 1;
  }
  return out;
}, bubble);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.POC_CHROMIUM_PATH || undefined, proxy });

  // 1. Desktop: structure, original content, the film scene by scene, explorer, chips, kept sections.
  if (STEPS.includes('1')) {
    const { page, context, errors } = await open(browser, 1440, 900);
    const s = await html(page);
    assert(s.mode === 'pin' && s.film === 'on', `desktop mode ${s.mode}, film ${s.film}`);
    assert(s.count > 200 && s.loaded === s.count, `frames loaded ${s.loaded} of ${s.count}`);
    const dom = await page.evaluate(() => ({
      order: [...document.querySelectorAll('.all-sections-wrapper > *')].map(e => e.id || e.className.split(' ')[0]),
      text: document.querySelector('.all-sections-wrapper').textContent, h1: document.querySelectorAll('h1').length,
      tags: [...document.querySelectorAll('.section_ai-hub-film [data-hub-scene]:not([data-hub-scene="hero"]) .section_tag, .section_ai-hub-products .section_tag')].map(e => e.textContent.trim()),
      scenes: [...document.querySelectorAll('[data-hub-scene]')].map(e => e.dataset.hubScene),
      products: document.querySelectorAll('.jubo-ai-hub_product').length,
      updates: [...document.querySelectorAll('.section_ai-hub-updates .w-dyn-item')].filter(e => e.offsetParent).length,
      cta: document.querySelector('.section_ai-hub-film .cta-button').getAttribute('href'),
    }));
    assert(dom.order.join() === ORDER.join(), `section order ${dom.order}`);
    assert(dom.scenes.join() === SCENES.join(), `scenes ${dom.scenes}`);
    assert(dom.h1 === 1, `h1 count ${dom.h1}`);
    assert(dom.tags.join() === '我們收集哪些資料,資料變成什麼,實際有哪些產品', `narrative tags ${dom.tags}`);
    for (const t of ORIGINAL) assert(dom.text.includes(t), `original content missing: ${t}`);
    for (const w of BANNED) assert(!dom.text.includes(w), `unapproved claim on page: ${w}`);
    assert(dom.products === COUNTS.all, `products ${dom.products}`);
    assert(dom.updates === DATED, `updates should list the ${DATED} dated items, got ${dom.updates}`);
    assert(dom.cta === '#ai-products', `hero button ${dom.cta}`);
    assert(await overflow(page) <= 1, 'desktop horizontal overflow');

    // The orb is alive before any scrolling: the frame keeps changing in the hero.
    const f0 = (await stage(page, BUBBLE)).frame; await page.waitForTimeout(700); const f1 = (await stage(page, BUBBLE)).frame;
    assert(f0 !== f1 && f0 <= 36 && f1 <= 36, `hero orb should breathe through the idle frames, got ${f0} then ${f1}`);
    await shot(page, 'desktop-01-hero');

    // Scene by scene: exactly one scene shows, the orb sits in that scene's slot and shows that state's frames.
    for (const [i, name] of SCENES.entries()) {
      await film(page, within(name, name === 'answer' ? .8 : .55));
      const st = await stage(page, BUBBLE);
      assert(st.on.join() === name && st.at === name, `${name}: scenes on ${st.on}, sky ${st.at}`);
      assert(st.off <= 6 && st.size > .98 && st.size < 1.08, `${name}: orb is ${st.off}px from its slot, size ratio ${st.size}`);
      assert(st.frame >= FRAMES[name][0] && st.frame <= FRAMES[name][1], `${name}: frame ${st.frame} outside ${FRAMES[name]}`);
      assert(st.fit, `${name}: blocks overlap or leave the screen`);
      await shot(page, `desktop-0${i + 1}-${name}`);
    }
    // Statement lights up character by character.
    await film(page, within('statement', .08)); const w0 = await stage(page, BUBBLE);
    await film(page, within('statement', .45)); const w1 = await stage(page, BUBBLE);
    await film(page, within('statement', .95)); const w2 = await stage(page, BUBBLE);
    assert(w0.lit < 12 && w1.lit > w0.lit + 15 && w1.lit < w1.chars && w2.lit === w2.chars, `statement lit ${w0.lit} → ${w1.lit} → ${w2.lit} of ${w2.chars}`);
    // Data: the counter runs 00 → 30 and the five source cards step through, one at a time.
    await film(page, within('data', .005)); const d0 = await stage(page, BUBBLE);
    await film(page, within('data', .3)); const d1 = await stage(page, BUBBLE);
    await film(page, within('data', .97)); const d2 = await stage(page, BUBBLE);
    assert(d0.count === '00' && d0.step === 0, `data start ${JSON.stringify(d0)}`);
    assert(+d1.count > 0 && +d1.count < 30 && d1.step >= 1 && d1.step === d1.tab, `data middle ${JSON.stringify(d1)}`);
    assert(d2.count === '30' && d2.step === 4 && d2.tab === 4 && d2.pill === '讀取資料 · 家屬訊息', `data end ${JSON.stringify(d2)}`);
    const visibleCards = await page.evaluate(() => [...document.querySelectorAll('[data-hub-scene="data"] [data-hub-step]')].filter(e => +getComputedStyle(e).opacity > .5).length);
    assert(visibleCards === 1, `data: one card at a time, ${visibleCards} visible`);
    // A tab scrolls to its step.
    await page.locator('[data-hub-scene="data"] [data-hub-tab]').nth(1).click(); await page.waitForTimeout(2600);
    const t1 = await stage(page, BUBBLE);
    assert(t1.on.join() === 'data' && t1.step === 1, `tab click should bring step 2, got ${JSON.stringify(t1)}`);
    // Think and answer.
    await film(page, within('think', .5)); const k = await stage(page, BUBBLE);
    assert(k.step === 2 && k.pill === 'AI 正在思考 · 異常提醒', `think middle ${JSON.stringify(k)}`);
    await film(page, within('answer', .1)); const a0 = await stage(page, BUBBLE);
    await film(page, within('answer', .97)); const a1 = await stage(page, BUBBLE);
    assert(a0.tab === -1 && a1.tab === 2 && a1.frame >= 205, `answer ${JSON.stringify(a0)} → ${JSON.stringify(a1)}`);

    // Explorer: filters, selection, think sequence.
    const ex = await box(page, '.jubo-ai-hub_explorer'); await go(page, ex.top - 110, 1600);
    for (const [key, n] of Object.entries(COUNTS).reverse()) {
      await page.click(`[data-hub-filter="${key}"]`); await page.waitForTimeout(500);
      const label = await page.evaluate(() => document.querySelector('[data-hub-count-label]').textContent.trim());
      assert(await shown(page) === n, `filter ${key}: shown ${await shown(page)}, expected ${n}`);
      assert(label === (key === 'all' ? `共 ${n} 項` : `${n} 項`), `filter ${key}: label ${label}`);
    }
    await page.waitForTimeout(2400);
    await page.locator('.jubo-ai-hub_product-row', { hasText: '交班紀錄 AI' }).click();
    await page.waitForTimeout(250);
    const think1 = await page.evaluate(() => document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe').getAttribute('data-hub-think'));
    await page.waitForTimeout(1000);
    const think2 = await page.evaluate(() => ({ n: document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe').getAttribute('data-hub-think'), label: document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe-state').textContent.trim(), still: [...document.querySelectorAll('[data-hub-panel] [data-hub-still]')].filter(e => +getComputedStyle(e).opacity > .5).map(e => e.dataset.hubStill).join() }));
    await shot(page, 'desktop-06-thinking');
    await page.waitForTimeout(1700);
    const think3 = await page.evaluate(() => ({ n: document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe').getAttribute('data-hub-think'), label: document.querySelector('[data-hub-panel] .jubo-ai-hub_pipe-state').textContent.trim(), title: document.querySelector('[data-hub-panel] h3').textContent.trim() }));
    assert(think1 === '1' && think2.n === '2' && think2.label === 'AI 正在思考' && think2.still === 'think', `think sequence ${think1} → ${JSON.stringify(think2)}`);
    assert(think3.n === '3' && think3.label === 'Jubo AI' && think3.title === '交班紀錄 AI', `think result ${JSON.stringify(think3)}`);
    await shot(page, 'desktop-07-product');

    // Ability chip (on the ability card of the think scene) → the product in the explorer.
    const chipStep = await page.evaluate(() => [...document.querySelectorAll('[data-hub-scene="think"] [data-hub-step]')].findIndex(c => [...c.querySelectorAll('.jubo-ai-hub_chip.is-link')].some(a => a.textContent.trim() === '家訪紀錄 AI')));
    assert(chipStep >= 0, 'no ability card lists 家訪紀錄 AI');
    await film(page, within('think', .06 + .88 * (chipStep + .5) / 5));
    await page.locator('[data-hub-scene="think"] [data-hub-step][data-current] .jubo-ai-hub_chip.is-link', { hasText: '家訪紀錄 AI' }).click(); await page.waitForTimeout(3200);
    const chip = await page.evaluate(() => ({ title: document.querySelector('[data-hub-panel] h3').textContent.trim(), top: Math.round(document.querySelector('.jubo-ai-hub_explorer').getBoundingClientRect().top) }));
    assert(chip.title === '家訪紀錄 AI' && chip.top > -40 && chip.top < 400, `ability chip ${JSON.stringify(chip)}`);

    // Kept original sections still work (Webflow tabs and the N-Copilot accordion come from the published page).
    for (const [i, sel] of ['#ai-suite', '#ai-copilot', '#ai-why', '#ai-updates', '.section_cta'].entries()) { const b = await box(page, sel); await go(page, b.top - 40); await shot(page, `desktop-08-section-${i}`); }
    const kept = await page.evaluate(() => ({ suite: document.querySelectorAll('#ai-suite .tab-content__item').length, copilot: document.querySelectorAll('#ai-copilot .solutions-basic-model_accordion').length, why: document.querySelectorAll('#ai-why .single-stats_wrapper').length, rows: document.querySelectorAll('#ai-why .why-us_items').length }));
    assert(kept.suite === 3 && kept.copilot === 5 && kept.why === 4 && kept.rows === 10, `kept sections ${JSON.stringify(kept)}`);
    assert(errors.length === 0, 'desktop console errors: ' + errors.join(' | '));
    report.push(`desktop 1440×900: pin, ${s.count} frames, section order, original content, five scenes (one at a time, orb in its slot, right frames), statement lights up, counter 00→30, cards and tabs step, ${COUNTS.all} products and filters, think sequence, chip, kept sections, no errors`);
    await context.close();
  }

  // 2. Other desktop sizes: still pinned; every scene fits the screen, the hero clears the navbar, the orb sits in its slot.
  if (STEPS.includes('2')) for (const [w, h] of [[1920, 1080], [1366, 680], [1024, 768], [1280, 720]]) {
    const { page, context, errors } = await open(browser, w, h);
    assert((await html(page)).mode === 'pin', `${w}×${h} should pin`);
    for (const name of SCENES) {
      await film(page, within(name, name === 'hero' ? 0 : .5), 1300);
      const st = await stage(page, BUBBLE);
      assert(st.on.join() === name, `${w}×${h} ${name}: scenes on ${st.on}`);
      assert(st.fit && st.clear, `${w}×${h} ${name}: does not fit the screen (fit ${st.fit}, clears navbar ${st.clear})`);
      assert(st.off <= 6, `${w}×${h} ${name}: orb ${st.off}px from its slot`);
      if (name === 'hero' || name === 'data') await shot(page, `desktop-${w}-${name}`);
    }
    const button = await page.evaluate(() => Math.round(document.querySelector('.section_ai-hub-film .cta-button').getBoundingClientRect().width));
    assert(button < 320, `${w}×${h} hero button stretched to ${button}px`);
    assert(await overflow(page) <= 1, `${w}×${h} horizontal overflow`);
    assert(errors.length === 0, `${w}×${h} console errors: ` + errors.join(' | '));
    report.push(`desktop ${w}×${h}: pin, all five scenes fit, orb in its slot`); await context.close();
  }

  // 3. Tablet and phone: normal scrolling, no pin, no horizontal overflow, each scene's orb plays its own frames, accordion explorer.
  if (STEPS.includes('3')) for (const [name, w, h] of [['tablet', 820, 1180], ['phone', 390, 844], ['small-phone', 360, 640]]) {
    const { page, context, errors } = await open(browser, w, h);
    assert((await html(page)).mode === 'flow', `${name} should not pin`);
    const st = await page.evaluate(() => ({
      position: getComputedStyle(document.querySelector('[data-hub-stage]')).position, scenes: [...document.querySelectorAll('[data-hub-scene]')].map(e => Math.round(e.getBoundingClientRect().height)),
      cards: [...document.querySelectorAll('[data-hub-step]')].filter(e => +getComputedStyle(e).opacity > .99 && e.offsetParent).length,
      count: document.querySelector('[data-hub-count]').textContent.trim(), live: document.querySelector('[data-hub-scene="hero"] [data-hub-slot]').hasAttribute('data-hub-live'),
      dim: [...document.querySelectorAll('[data-hub-words] span')].filter(e => +getComputedStyle(e).opacity < .99).length,
    }));
    assert(st.position !== 'sticky' && st.scenes.every(v => v > 100), `${name}: stage must flow (${JSON.stringify(st)})`);
    assert(st.cards === 10 && st.count === '30' && st.dim === 0, `${name}: all ten cards, 30 and the whole statement should show (${JSON.stringify(st)})`);
    assert(st.live, `${name}: the hero orb should be playing its frames`);
    assert(await overflow(page) <= 1, `${name} horizontal overflow`);
    await shot(page, `${name}-01-hero`);
    const d = await box(page, '#ai-data'); await go(page, d.top - 40, 2200);
    const live = await page.evaluate(() => document.querySelector('[data-hub-scene="data"] [data-hub-slot]').hasAttribute('data-hub-live'));
    assert(live, `${name}: the data scene's orb should play when it is on screen`);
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
    report.push(`${name} ${w}×${h}: flow, no overflow, ten cards and full statement visible, orbs play per scene, filter and accordion`); await context.close();
  }

  // 4. Reduced motion: no pin, no frame playback (stills only), final counter, all text visible.
  if (STEPS.includes('4')) {
    const { page, context, errors } = await open(browser, 1440, 900, { reduced: true });
    const s = await html(page);
    assert(s.mode === 'flow' && s.loaded === 0, `reduced motion should not pin or load frames (mode ${s.mode}, loaded ${s.loaded})`);
    // The stills below the fold are lazy: bring each one into view before counting the loaded ones.
    for (const el of await page.locator('.jubo-ai-hub_still').all()) { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); }
    await page.waitForFunction(() => [...document.querySelectorAll('.jubo-ai-hub_still')].every(e => e.complete), null, { timeout: 8000 }).catch(() => {});
    const st = await page.evaluate(() => ({
      live: document.querySelectorAll('[data-hub-live]').length, count: document.querySelector('[data-hub-count]').textContent.trim(),
      stills: [...document.querySelectorAll('.jubo-ai-hub_still')].filter(e => e.complete && e.naturalWidth > 0 && getComputedStyle(e).visibility === 'visible').length,
      dim: [...document.querySelectorAll('.section_ai-hub-film h1, .section_ai-hub-film h2, [data-hub-words] span, [data-hub-step], .jubo-ai-hub_side > *')].filter(e => e.offsetParent && +getComputedStyle(e).opacity < .99).length,
      moving: document.getAnimations().filter(a => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest('[data-hub]')).length,
    }));
    assert(st.live === 0 && st.stills === 4, `reduced: four stills and no playing canvas (${JSON.stringify(st)})`);
    assert(st.count === '30' && st.dim === 0, `reduced: final counter and nothing dimmed (${JSON.stringify(st)})`);
    assert(st.moving === 0, `reduced: ${st.moving} animations still running in the page's own sections`);
    const d = await box(page, '#ai-data'); await go(page, d.top - 40);
    await shot(page, 'reduced-01-data');
    assert(errors.length === 0, 'reduced console errors: ' + errors.join(' | '));
    report.push('reduced motion: flow, stills only, counter final, nothing dimmed, nothing animating'); await context.close();
  }

  // 5. No JavaScript: one full-page capture; markup already holds the final state (30, ten cards, a still per scene, every product detail).
  if (STEPS.includes('5')) {
    const { page, context } = await open(browser, 1440, 900, { js: false });
    await page.screenshot({ path: path.join(OUT, 'nojs-full.png'), fullPage: true });
    const st = await page.evaluate(() => ({
      stills: [...document.querySelectorAll('.jubo-ai-hub_still')].filter(e => e.offsetParent && getComputedStyle(e).visibility === 'visible').length,
      cards: [...document.querySelectorAll('[data-hub-step]')].filter(e => e.offsetParent && +getComputedStyle(e).opacity > .99).length,
      statement: +getComputedStyle(document.querySelector('[data-hub-words]')).opacity, h1: document.querySelector('h1').getBoundingClientRect().height > 20,
    }));
    assert(st.stills === 4 && st.cards === 10 && st.statement === 1 && st.h1, `no-JS: ${JSON.stringify(st)}`);
    const src = fs.readFileSync(PREVIEW, 'utf8');
    assert(/data-hub-count="30"[^>]*>30</.test(src), 'no-JS: counter markup should read 30');
    assert((src.match(/data-hub-product-detail=""/g) || []).length === COUNTS.all, 'no-JS: every product needs its detail in the markup');   // attribute form only; the inline script also names the hook
    report.push('no JavaScript: full page captured, four stills, ten cards and every product detail are in the markup'); await context.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'report.txt'), report.join('\n') + '\n');
  console.log(report.map(r => 'PASS  ' + r).join('\n'));
})().catch(e => { console.error('FAIL  ' + e.message); process.exit(1); });
