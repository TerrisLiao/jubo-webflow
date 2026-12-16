#!/usr/bin/env node
// Browser acceptance for the Jubo AI page preview (custom-code/jubo-ai-hub), immersive film version:
// a pinned stage of seven scenes; scroll only picks the scene, everything inside a scene runs on time
// (the orb plays a seamless loop of pre-rendered frames, text types out, tags pop, cards cycle).
// Usage: node tools/verify-jubo-ai-hub.js <preview.html> [output-directory]
// Build the preview first: python3 custom-code/jubo-ai-hub/frames.py <graded loops> <media dir>, then
//   python3 custom-code/jubo-ai-hub/build.py --shell <published /ai/jubo-ai html> --site-css <site css> --media <media dir> --out <dir>
// (the shell is a saved copy of the published page, so navbar, footer, site CSS, the kept original sections, Lenis and Slater are real).
// The preview is served from a local HTTP server so the script can read the orb canvas back.
// Limits: IX3 runs through the preview's emulator, not the Webflow runtime; frames load from disk, so this says nothing about
// loading time on a real network; frame pacing is measured in headless Chromium on this machine, not on a visitor's device.
const { chromium } = require('playwright');
const fs = require('fs');
const http = require('http');
const path = require('path');

const PREVIEW = process.argv[2] && path.resolve(process.argv[2]);
const OUT = path.resolve(process.argv[3] || '/tmp/jubo-ai-hub');
if (!PREVIEW || !fs.existsSync(PREVIEW)) { console.error('Usage: node tools/verify-jubo-ai-hub.js <preview.html> [out]'); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });

// Scenes in order, the loop each one's orb plays, and the sections that follow the film.
const SCENES = [['hero', 'idle'], ['statement', 'idle'], ['compare', 'idle'], ['data', 'read'], ['think', 'think'], ['answer', 'answer'], ['people', 'answer']];
const ORDER = ['section_ai-hub-film', 'ai-copilot', 'ai-suite', 'section_cta', 'section_footer'];   // Terris round 2: N-Copilot first
const BUBBLE = { cy: 0.5056, r: 0.296 };
const FPS = 24;
// Copy that must be on the page, and copy that must be gone (Terris 2026-12-15, round 2: the Codex copy deck).
// Only the film's copy: the kept original sections (N.Copilot, Suite, CTA) get their new copy in Webflow, not in this preview.
const MUST = ['Jubo AI', '讓 AI 真正理解', '把時間花在', '真正重要的事情上', '為照護工作設計', '從日常需求出發', '自行使用 AI 工具', '資料準備', '工作銜接',
  '依據資料整理', '重視資料保護', '配合工作流程', '由專業人員確認', '30 億', '累積對照護工作的理解', '照護紀錄', '生命徵象', '交班紀錄', '家訪紀錄', '家屬訊息',
  '從查找紀錄', '到掌握工作重點', '快速查詢', '自動摘要', '異常提醒', '內容生成', '管理洞察', '更快找到需要的資料', 'AI 是你的得力助理', '專業判斷交給你',
  '值班護理師判讀', '交接班人員核對', '負責人員確認後傳送', '機構主管評估', '整理完成，請確認內容',
  '把更多時間', '留給照護', 'Jubo AI 協助整理照護紀錄、草擬文書，讓照護團隊有更多時間陪伴長輩，了解他們和家屬的需要。',
  '住宿型機構', '察覺長輩日常的細微變化', '日照中心',
  '陪長輩做喜歡的活動', '居家服務', '傾聽長輩與家屬的照顧需求'];
const GONE = ['往下捲', '看看有哪些產品', '做進產品裡的', '最近更新', '最新進展', '為簡單而生', '同樣是 AI', '通用型 AI', '減少幻覺設計', '交給負責的人', '永遠來自照顧的人'];
const BANNED = ['自家訓練', '不用於訓練', '多因子', 'AES', '去識別化'];   // claims not yet confirmed by R&D / security
const report = [];
const STEPS = (process.env.STEPS || '1,2,3,4,5,6').split(',');   // STEPS=3,4 runs only those parts
const assert = (ok, message) => { if (!ok) throw new Error(message); };
const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined;
const TYPES = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

let BASE = '';
function serve() {
  const root = path.dirname(PREVIEW);
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'max-age=600' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => { BASE = `http://127.0.0.1:${server.address().port}/${path.basename(PREVIEW)}`; resolve(server); }));
}

async function open(browser, width, height, options = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: options.reduced ? 'reduce' : 'no-preference', javaScriptEnabled: options.js !== false, hasTouch: width < 992, isMobile: width < 768 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_|has been blocked by CORS|Access-Control-Allow-Origin/.test(m.text())) errors.push(m.text()); });
  await page.goto(BASE, { waitUntil: 'load', timeout: 90000 }).catch(() => {});
  if (options.js !== false) await page.addStyleTag({ content: '[fs-cc="banner"],[fs-cc]{display:none!important}' }).catch(() => {});
  await page.waitForTimeout(options.js === false ? 800 : 2600);
  return { page, context, errors };
}
const st = page => page.evaluate(() => ({ mode: document.documentElement.dataset.hubMode, film: document.documentElement.dataset.hubFilm || null, nav: document.documentElement.dataset.hubNav || null,
  idx: window.__jahState.idx, scene: window.__jahState.scene, orb: window.__jahState.orb, ready: Object.keys(window.__jahState.ready), drawn: window.__jahState.drawn }));
const go = async (page, y, wait = 900) => { await page.evaluate(y => { if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y); }, y); await page.waitForTimeout(wait); };
const box = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), height: Math.round(r.height) }; }, sel);
// Scroll to scene i of the pinned film, q (0–1) of the way through that scene's stretch of scroll.
const toScene = async (page, i, q = 0.5, wait = 1700) => { const b = await box(page, '[data-hub="film"]'); const vh = page.viewportSize().height; await go(page, b.top + (b.height - vh) * (i + q) / SCENES.length, wait); };
const shot = (page, name) => page.screenshot({ path: path.join(OUT, name + '.png') });
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const navOpacity = page => page.evaluate(() => +getComputedStyle(document.querySelector('.section_nav')).opacity);
// The site's own page background (fixed, 50px blur, gradients that never stop moving) is rested while the stage covers the viewport.
const siteBg = page => page.evaluate(() => { const e = document.querySelector('.home-gradient-bg'); const cs = e && getComputedStyle(e);
  return { cover: document.documentElement.hasAttribute('data-hub-cover'), vis: cs ? cs.visibility : 'none', play: cs ? cs.animationPlayState.split(',')[0].trim() : 'none' }; });
// Proof that resting it changes nothing on screen: paint that background two loud colours and compare the four corners of the viewport.
// The orb canvases are hidden and CSS animations paused meanwhile, so the only thing that can differ between the two shots is that background.
// Returns how many corners let the page background show through.
const seeThrough = async page => {
  const { width, height } = page.viewportSize(), s = Math.max(24, Math.round(Math.min(width, height) * 0.12)), grabs = [];
  for (const colour of ['#ff00ff', '#00ff00']) {
    await page.evaluate(c => { let t = document.getElementById('jah-probe'); if (!t) { t = document.createElement('style'); t.id = 'jah-probe'; document.head.appendChild(t); }
      t.textContent = `.home-gradient-bg{visibility:visible!important;animation:none!important;filter:none!important;background:${c}!important}canvas{visibility:hidden!important}*,*::before,*::after{animation-play-state:paused!important}`; }, colour);
    await page.waitForTimeout(150);
    const set = [];
    for (const [x, y] of [[0, 0], [width - s, 0], [0, height - s], [width - s, height - s]]) set.push(await page.screenshot({ clip: { x, y, width: s, height: s } }));
    grabs.push(set);
  }
  await page.evaluate(() => { const t = document.getElementById('jah-probe'); if (t) t.remove(); });
  return grabs[0].filter((b, i) => !b.equals(grabs[1][i])).length;
};
const verb = (page, name) => page.evaluate(n => { const el = document.querySelector(`[data-hub-scene="${n}"] [data-hub-status]`); return { text: el.textContent, list: el.getAttribute('data-hub-status').split('|') }; }, name);
const loaded = page => page.waitForFunction(n => Object.keys(window.__jahState.ready).length >= n, 5, { timeout: 60000 });
// The pinned stage right now: active scenes, where the orb's bubble is against the active scene's slot, and whether the bubble covers any text.
const stage = page => page.evaluate(B => {
  const on = [...document.querySelectorAll('[data-hub-scene][data-on]')];
  const host = document.querySelector('[data-hub-orb]').getBoundingClientRect();
  const c = { x: host.left + host.width / 2, y: host.top + host.height * B.cy, r: host.height * B.r };
  const slot = on[0] && on[0].querySelector('[data-hub-slot]').getBoundingClientRect();
  const hits = [], out = [];
  if (on[0]) for (const el of on[0].querySelectorAll('.jubo-ai-hub_scene-head, .jubo-ai-hub_logo, .jubo-ai-hub_statement, .jubo-ai-hub_chips, .jubo-ai-hub_side > *, .jubo-ai-hub_foot')) {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const dx = Math.max(r.left - c.x, 0, c.x - r.right), dy = Math.max(r.top - c.y, 0, c.y - r.bottom);
    if (Math.hypot(dx, dy) < c.r - 2) hits.push(el.className.split(' ')[0]);
    if (r.top < -1 || r.bottom > innerHeight + 1 || r.left < -1 || r.right > innerWidth + 1) out.push(el.className.split(' ')[0]);
  }
  return { on: on.map(e => e.dataset.hubScene), at: document.querySelector('[data-hub-stage]').dataset.hubAt, hits, out,
    off: slot ? Math.round(Math.hypot(c.x - (slot.left + slot.width / 2), c.y - (slot.top + slot.height / 2))) : -1, d: slot ? Math.round(slot.width) : 0, bubble: Math.round(c.r * 2) };
}, BUBBLE);
// Reads the orb canvas back at a given frame of the 4 s loop (waits for that phase), as a small greyscale thumbnail.
const grab = (page, frame) => page.evaluate(async ([frame, FPS]) => {
  const cv = document.querySelector('[data-hub-orb] canvas'), t = document.createElement('canvas'); t.width = 96; t.height = 72;
  const x = t.getContext('2d', { willReadFrequently: true });
  const n = window.__jahClips.idle.n;
  await new Promise(done => { const wait = () => { const f = performance.now() / 1000 * FPS % n; if (Math.floor(f) === frame && f - frame < 0.45) done(); else requestAnimationFrame(wait); }; requestAnimationFrame(wait); });
  await new Promise(r => requestAnimationFrame(r));
  x.drawImage(cv, 0, 0, 96, 72);
  const d = x.getImageData(0, 0, 96, 72).data, out = [];
  for (let i = 0; i < d.length; i += 4) out.push((d[i] + d[i + 1] + d[i + 2]) / 3);
  return out;
}, [frame, FPS]);
const diff = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length;
// rAF pacing over `ms`: what a visitor sees as smoothness. Also how many orb frames were drawn meanwhile.
const pacing = (page, ms) => page.evaluate(ms => new Promise(done => {
  const gaps = []; let last = 0; const d0 = window.__jahState.drawn, t0 = performance.now();
  const step = now => { if (last) gaps.push(now - last); last = now; if (now - t0 < ms) requestAnimationFrame(step); else { gaps.sort((a, b) => a - b); done({ frames: gaps.length, median: +gaps[gaps.length >> 1].toFixed(1), p95: +gaps[Math.floor(gaps.length * 0.95)].toFixed(1), long: gaps.filter(g => g > 50).length, drawn: window.__jahState.drawn - d0 }); } };
  requestAnimationFrame(step);
}), ms);
const typed = (page, name) => page.evaluate(name => {
  const el = document.querySelector(`[data-hub-scene="${name}"] [data-hub-type]`), spans = [...el.querySelectorAll('span')];
  return { typed: +el.style.getPropertyValue('--typed') || 0, total: spans.length, shown: spans.filter(s => +getComputedStyle(s).opacity > 0.5).length, caret: !!el.querySelector('[data-caret]'),
    thinking: el.closest('[data-hub-trace]').hasAttribute('data-hub-thinking') };
}, name);
const current = (page, name) => page.evaluate(name => {
  const sc = document.querySelector(`[data-hub-scene="${name}"]`);
  return { card: [...sc.querySelectorAll('[data-hub-step]')].findIndex(e => e.hasAttribute('data-current')), tabs: [...sc.querySelectorAll('[data-hub-tab]')].map(e => +e.classList.contains('is-current')).join('') };
}, name);

async function step(name, fn) {
  try { const detail = await fn(); report.push({ name, ok: true, detail }); console.log('PASS', name, detail ? JSON.stringify(detail) : ''); }
  catch (e) { report.push({ name, ok: false, detail: String(e.message || e) }); console.log('FAIL', name, String(e.message || e)); }
}

(async () => {
  const server = await serve();
  const browser = await chromium.launch({ proxy });

  if (STEPS.includes('1')) await step('1 desktop 1440×900: immersive entry, seven scenes, orb glides to each slot and plays that scene\'s loop', async () => {
    const { page, context, errors } = await open(browser, 1440, 900);
    const s0 = await st(page);
    assert(s0.mode === 'pin' && s0.film === 'on', `stage not pinned or orb not drawing: ${JSON.stringify(s0)}`);
    assert(s0.nav === 'hide' && await navOpacity(page) < 0.05, 'navbar is not hidden on entry');
    const hero = await page.evaluate(() => { const h = document.querySelector('[data-hub-scene="hero"]'); const img = h.querySelector('.jubo-ai-hub_logo-mark');
      return { logo: h.querySelector('.jubo-ai-hub_logo').textContent.trim(), mark: img.complete && img.naturalWidth > 0, h1: h.querySelector('h1').textContent.trim(), tags: h.querySelectorAll('.section_tag').length, links: h.querySelectorAll('a').length, kids: h.children.length }; });
    assert(hero.logo === 'Jubo AI' && hero.mark, `hero logo missing: ${JSON.stringify(hero)}`);
    assert(hero.tags === 0 && hero.links === 0 && hero.kids === 2, `hero must be logo + headline + orb only: ${JSON.stringify(hero)}`);
    await shot(page, '1-hero');
    await loaded(page);
    const seen = [];
    for (let i = 0; i < SCENES.length; i++) {
      await toScene(page, i, 0.5, 2300);
      const s = await st(page), g = await stage(page);
      assert(s.idx === i && s.scene === SCENES[i][0], `scene ${i}: expected ${SCENES[i][0]}, got ${s.scene}`);
      assert(g.on.length === 1 && g.on[0] === SCENES[i][0] && g.at === SCENES[i][0], `scene ${i}: active scenes ${g.on}`);
      assert(s.orb === SCENES[i][1], `scene ${i}: orb should play ${SCENES[i][1]}, plays ${s.orb}`);
      assert(g.off <= 4, `scene ${i}: orb is ${g.off}px from its slot`);
      assert(Math.abs(g.bubble - g.d) <= 3, `scene ${i}: bubble ${g.bubble}px vs slot ${g.d}px`);
      assert(!g.hits.length && !g.out.length, `scene ${i}: orb covers ${g.hits} / outside the stage ${g.out}`);
      seen.push(`${s.scene}:${s.orb}`);
      await page.waitForTimeout(1800);
      await shot(page, `1-scene-${i}-${SCENES[i][0]}`);
    }
    assert(await overflow(page) <= 0, 'horizontal overflow');
    assert(!errors.length, `console errors: ${errors.slice(0, 3).join(' | ')}`);
    await context.close();
    return { scenes: seen };
  });

  if (STEPS.includes('2')) await step('2 motion runs on time, not on scroll: seamless 4 s loop, steady frame pacing, scroll inside a scene changes nothing', async () => {
    const { page, context } = await open(browser, 1440, 900);
    await loaded(page);
    await toScene(page, 4, 0.3, 2600);                       // think: the fastest-moving loop
    const before = await page.evaluate(() => document.querySelector('[data-hub-orb]').style.transform);
    // The canvas can only be read back when the frames come from this origin (the local build). With frames on the Webflow CDN
    // the browser refuses (tainted canvas); the loop check is then skipped and said so, pacing and the rest still run.
    let same = null, far = null;
    try {
      const a = await grab(page, 10), half = await grab(page, 58), b = await grab(page, 10);
      same = diff(a, b); far = diff(a, half);
    } catch (e) { if (!/tainted/.test(String(e))) throw e; }
    if (same !== null) {
      assert(same < 1.2, `the loop does not come back to the same picture after 4 s (mean difference ${same.toFixed(2)})`);
      assert(far > same * 4 && far > 1.5, `the orb is not moving: half a loop apart differs by only ${far.toFixed(2)}`);
    }
    const bg = await siteBg(page);
    assert(bg.cover && bg.vis === 'hidden' && bg.play === 'paused', `the site's page background is not resting behind the stage: ${JSON.stringify(bg)}`);
    const pace = await pacing(page, 3000);                    // no scrolling during these 3 s
    assert(pace.drawn >= pace.frames * 0.9, `orb drew ${pace.drawn} times in ${pace.frames} display frames without any scrolling`);
    assert(pace.median <= 20 && pace.p95 <= 34 && pace.long <= 2, `frame pacing: ${JSON.stringify(pace)}`);
    await toScene(page, 4, 0.7, 700);                        // scroll within the same scene
    const s = await st(page), after = await page.evaluate(() => document.querySelector('[data-hub-orb]').style.transform);
    assert(s.idx === 4 && after === before, 'scrolling inside a scene moved the orb or changed the scene');
    const leak = await seeThrough(page);
    assert(leak === 0, `the page background shows through the stage in ${leak} corner(s), so hiding it would change the picture`);
    await context.close();
    return { loop: same === null ? 'not readable: frames are cross-origin' : +same.toFixed(2), halfLoop: far === null ? null : +far.toFixed(2), pace, siteBackground: 'rested, invisible behind the stage' };
  });

  if (STEPS.includes('3')) await step('3 scene timelines: statement lights up and tags pop one by one, comparison rows, typing thinking mode, cards cycle, burst then star', async () => {
    const { page, context, errors } = await open(browser, 1440, 900);
    await loaded(page);
    // statement: chips wait, then pop with a stagger
    await toScene(page, 1, 0.5, 250);
    const chips0 = await page.evaluate(() => [...document.querySelectorAll('[data-hub-scene="statement"] .jubo-ai-hub_chip')].map(c => +getComputedStyle(c).opacity));
    assert(chips0.every(o => o < 0.05), `statement tags visible before their cue: ${chips0}`);
    await page.waitForTimeout(3200);
    const chips = await page.evaluate(() => { const box = document.querySelector('[data-hub-scene="statement"] [data-hub-pop]');
      return { popped: box.hasAttribute('data-hub-popped'), delays: [...box.children].map(c => parseFloat(getComputedStyle(c).animationDelay)), opacity: [...box.children].map(c => +getComputedStyle(c).opacity),
        lit: [...document.querySelectorAll('[data-hub-words] span')].every(s => +getComputedStyle(s).opacity > 0.99), text: document.querySelector('[data-hub-words]').textContent }; });
    assert(chips.popped && chips.delays.length === 4 && chips.delays.every((d, i) => i === 0 || d > chips.delays[i - 1]) && chips.opacity.every(o => o > 0.99), `tags did not pop one by one: ${JSON.stringify(chips)}`);
    assert(chips.lit && chips.text.length <= 28, `statement not fully lit or too long: ${chips.text}`);
    // comparison: rows arrive in pairs
    await toScene(page, 2, 0.5, 1400);
    const rowsEarly = await page.evaluate(() => [...document.querySelectorAll('[data-hub-row]')].filter(r => !r.hasAttribute('data-hub-wait')).length);
    await page.waitForTimeout(5400);   // the Jubo AI column follows the beam through the orb: card at 4.35 s, last row fades in by about 6 s
    const rows = await page.evaluate(() => ({ shown: [...document.querySelectorAll('[data-hub-row]')].filter(r => +getComputedStyle(r).opacity > 0.99).length, chips: [...document.querySelectorAll('[data-hub-scene="compare"] .jubo-ai-hub_chip')].map(c => c.textContent.trim()) }));
    assert(rowsEarly > 0 && rowsEarly < 8 && rows.shown === 8, `comparison rows: ${rowsEarly} early, ${rows.shown} at the end`);
    const cmp = await page.evaluate(() => { const c = document.querySelector('[data-hub-scene="compare"] [data-hub-reveal]'), img = c.querySelector('.jubo-ai-hub_logo-mark');
      return { open: !c.hasAttribute('data-hub-wait') && +getComputedStyle(c).opacity > 0.99, logo: c.querySelector('.jubo-ai-hub_logo').textContent.trim(), mark: img.complete && img.naturalWidth > 0,
        run: document.querySelector('[data-hub-scene="compare"] [data-hub-beams]').getAttribute('data-hub-run'),
        through: [...document.querySelectorAll('[data-hub-scene="compare"] [data-hub-slot] > .jah-pass, [data-hub-scene="compare"] [data-hub-slot] > .jah-core')].filter(e => e.getAttribute('aria-hidden') === 'true').length,
        pulse: document.querySelector('[data-hub-scene="compare"]').getAttribute('data-hub-pulse') }; });
    assert(cmp.open && cmp.logo === 'Jubo AI' && cmp.mark && /^[ab]$/.test(cmp.run || ''), `comparison: the Jubo AI card with its logo should be out after the beam: ${JSON.stringify(cmp)}`);
    assert(cmp.through === 2 && /^[ab]$/.test(cmp.pulse || ''), `comparison: the light should pass through the orb (pass + core, aria-hidden) and hand over to the card: ${JSON.stringify(cmp)}`);
    assert(rows.chips.join() === '依據資料整理,重視資料保護,配合工作流程,由專業人員確認', `comparison tags: ${rows.chips}`);
    // data: counter counts up, the trace types out token by token, cards follow the words, then keep cycling
    await toScene(page, 3, 0.5, 500);
    const t0 = await typed(page, 'data');
    await page.waitForTimeout(1300);
    const t1 = await typed(page, 'data'), c1 = await current(page, 'data');
    const v1 = await verb(page, 'data');
    await page.waitForTimeout(1200);
    const c2 = await current(page, 'data');
    await page.waitForTimeout(1300);
    const t2 = await typed(page, 'data'), v2 = await verb(page, 'data');
    assert(t0.typed === 0 && t1.typed > 0 && t1.typed < t1.total && t2.typed > t1.typed, `typing is not progressive: ${t0.typed} → ${t1.typed} → ${t2.typed} of ${t1.total}`);
    assert(t1.caret && t1.thinking && t1.shown <= t1.typed + 1, `typing state: ${JSON.stringify(t1)}`);
    assert(c2.card === c1.card, `the first card should stay up while the typing pauses on its name (slower cards): ${c1.card} → ${c2.card}`);
    assert(v1.list.length >= 4 && v1.list.length <= 7 && v1.list.includes(v1.text) && v1.list.includes(v2.text) && v1.text !== v2.text, `thinking mode should rotate 4–7 status words: ${JSON.stringify([v1, v2.text])}`);
    await page.waitForFunction(() => { const el = document.querySelector('[data-hub-scene="data"] [data-hub-type]'); return +el.style.getPropertyValue('--typed') >= el.querySelectorAll('span').length; }, null, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(800);
    const t3 = await typed(page, 'data'), c3 = await current(page, 'data'), count = await page.evaluate(() => document.querySelector('[data-hub-count]').textContent);
    assert(t3.typed === t3.total && t3.shown === t3.total && !t3.caret, `typing did not finish: ${JSON.stringify(t3)}`);
    assert(count === '30', `counter ended on ${count}`);
    assert(c3.card === 4 && c3.tabs === '00001', `after the last word the fifth card should be current: ${JSON.stringify(c3)}`);
    await page.waitForTimeout(4200);
    const c4 = await current(page, 'data');
    assert(c4.card !== c3.card, 'cards do not keep cycling on their own');
    await page.click('[data-hub-scene="data"] [data-hub-tab]:nth-child(3)');
    await page.waitForTimeout(500);
    const c5 = await current(page, 'data');
    assert(c5.card === 2 && c5.tabs === '00100', `tab click: ${JSON.stringify(c5)}`);
    // think → answer: burst once, then the star loop; the three steps stay lit; then the repeating spark → glow → burst → four lights
    await toScene(page, 4, 0.5, 2600);
    await toScene(page, 5, 0.5, 500);
    const mid = await st(page);
    await shot(page, '3-answer-burst');
    await page.waitForTimeout(6800);
    const a = await typed(page, 'answer');
    // pinned: every 5.4 s the star sparks, the rim glows, the orb bursts and four lights go to the four cards at once (no single current card)
    const hands = await page.evaluate(() => { const sc = document.querySelector('[data-hub-scene="answer"]'), hs = [...sc.querySelectorAll('[data-hub-hand]')], rays = [...sc.querySelectorAll('.jah-ray')];
      return { out: hs.filter(h => !h.hasAttribute('data-hub-wait') && +getComputedStyle(h).opacity > 0.99).length, current: hs.filter(h => h.hasAttribute('data-current')).length,
        faces: hs.filter(h => { const i = h.querySelector('img'); return i.complete && i.naturalWidth > 0; }).length,
        pulse: sc.getAttribute('data-hub-pulse'), rays: rays.length, aimed: rays.filter(r => parseFloat(r.style.width) > 20 && parseFloat(r.style.getPropertyValue('--jah-run')) === parseFloat(r.style.width) && r.getAttribute('aria-hidden') === 'true').length,
        spark: sc.querySelectorAll('.jah-spark[aria-hidden="true"]').length }; });
    assert(mid.orb === 'answer' && a.typed === a.total && !a.thinking, `answer scene: ${JSON.stringify({ orb: mid.orb, a })}`);
    assert(hands.out === 4 && hands.current === 0 && hands.faces === 4 && /^[ab]$/.test(hands.pulse || '') && hands.rays === 4 && hands.aimed === 4 && hands.spark === 1, `hand-off cards and burst: ${JSON.stringify(hands)}`);
    await shot(page, '3-answer-star');
    // people: the photos come out of the white as the light sweeps over them, then one at a time is brought forward
    await toScene(page, 6, 0.5, 600);
    const p0 = await page.evaluate(() => [...document.querySelectorAll('[data-hub-person]')].filter(p => p.hasAttribute('data-hub-wait')).length);
    await page.waitForTimeout(4600);
    const people = await page.evaluate(() => { const ps = [...document.querySelectorAll('[data-hub-person]')];
      return { out: ps.filter(p => !p.hasAttribute('data-hub-wait')).length, current: ps.filter(p => p.hasAttribute('data-current')).length,
        photos: ps.filter(p => { const i = p.querySelector('img'); return i.complete && i.naturalWidth > 0 && i.alt.length > 8; }).length, run: document.querySelector('[data-hub-people]').getAttribute('data-hub-run') }; });
    assert(p0 === 3 && people.out === 3 && people.current === 1 && people.photos === 3 && /^[ab]$/.test(people.run || ''), `people scene: ${p0} waiting at first, then ${JSON.stringify(people)}`);
    await shot(page, '3-people');
    assert(!errors.length, `console errors: ${errors.slice(0, 3).join(' | ')}`);
    await context.close();
    return { typing: [t0.typed, t1.typed, t2.typed, t3.typed], firstCard: c1.card, verbs: [v1.text, v2.text], tagDelays: chips.delays };
  });

  if (STEPS.includes('4')) await step('4 page content: order, copy, navbar stays hidden, smooth scroll starts at load, other desktop sizes fit', async () => {
    const { page, context, errors } = await open(browser, 1440, 900);
    const info = await page.evaluate(() => ({ order: [...document.querySelector('.all-sections-wrapper').children].map(e => e.id || e.className.split(' ')[0]),
      h1: document.querySelectorAll('h1').length, ids: ['ai-products', 'ai-updates'].filter(i => document.getElementById(i)), all: document.body.textContent.replace(/\s+/g, ' ') }));
    assert(info.order.join() === ORDER.join(), `section order: ${info.order}`);
    const missing = MUST.filter(t => !info.all.includes(t)), still = GONE.filter(t => info.all.includes(t)), banned = BANNED.filter(t => info.all.includes(t));
    assert(!missing.length, `missing copy: ${missing}`); assert(!still.length, `copy that should be gone: ${still}`); assert(!banned.length, `unconfirmed claims: ${banned}`);
    assert(info.h1 === 1 && !info.ids.length, `h1 count ${info.h1}, parked sections on the page: ${info.ids}`);
    // Lenis (the site's smooth scroll, started by Slater on the load event) must not wait for the orb frames:
    // no frame may start downloading before the load event, and window.lenis exists soon after it
    await page.waitForFunction(() => !!window.lenis, null, { timeout: 8000 }).catch(() => {});
    const lenis = await page.evaluate(() => { const nav = performance.getEntriesByType('navigation')[0], end = nav ? nav.loadEventStart : 0;
      return { lenis: !!window.lenis, early: performance.getEntriesByType('resource').filter(r => /\/(idle|read|think|answer|burst)\/\d{4}\.webp$|jubo-ai-orb-[a-z]+-\d{4}\.webp$/.test(r.name) && r.startTime < end).length, load: Math.round(end) }; });
    assert(lenis.lenis && lenis.early === 0, `smooth scroll: ${JSON.stringify(lenis)}`);
    // navbar: hidden on entry and stays hidden, also back at the very top after a look down the page and with the pointer at the top edge;
    // only keyboard focus brings it out (and only while focus is inside it)
    const b = await box(page, '[data-hub="film"]');
    await go(page, b.top + 900, 700); await go(page, 0, 900);
    await page.mouse.move(700, 300); await page.mouse.move(700, 20); await page.waitForTimeout(800);
    assert((await st(page)).nav === 'hide' && await navOpacity(page) < 0.05, `navbar came back: ${JSON.stringify(await st(page))} opacity ${await navOpacity(page)}`);
    // the first link in the markup sits inside the closed mega menu (zero size, cannot take focus): use the first one that is laid out
    await page.evaluate(() => { const a = [...document.querySelectorAll('.section_nav a[href], .section_nav button')].find(x => x.getBoundingClientRect().width > 0); if (a) a.focus(); });
    await page.waitForTimeout(800);
    const navFocus = await navOpacity(page);
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.waitForTimeout(800);
    assert(navFocus > 0.95 && await navOpacity(page) < 0.05, `keyboard focus should show the navbar only while focus is inside it: ${navFocus}`);
    await go(page, b.top + b.height + 200, 1200);
    await shot(page, '4-after-film');
    const bg = await siteBg(page);
    assert(!bg.cover && bg.vis === 'visible' && bg.play === 'running', `the site's page background did not come back after the film: ${JSON.stringify(bg)}`);
    assert(await seeThrough(page) > 0, 'the see-through probe found nothing after the film, where the page background is in plain view');
    assert(!errors.length, `console errors: ${errors.slice(0, 3).join(' | ')}`);
    await context.close();
    const fit = [];
    // Desktop, then portrait tablets and phones (pinned too since 2026-12-16: one orb, scenes stacked top to bottom; 375×548 is an iPhone SE with Safari's bars showing)
    for (const [w, h] of [[1920, 1080], [1366, 680], [1280, 720], [1024, 768], [820, 1180], [768, 1024], [430, 740], [390, 844], [390, 664], [375, 548], [360, 640]]) {
      const v = await open(browser, w, h);
      const m = await st(v.page);
      assert(m.mode === 'pin' && (w < 992) === (await v.page.evaluate(() => window.__jahState.phone)), `${w}×${h} is not pinned: ${JSON.stringify(m)}`);
      for (let i = 0; i < SCENES.length; i++) {
        await toScene(v.page, i, 0.5, 2300);
        const g = await stage(v.page);
        assert(g.off <= 4 && !g.hits.length && !g.out.length, `${w}×${h} scene ${SCENES[i][0]}: off ${g.off}px, covers ${g.hits}, outside ${g.out}`);
        if (w < 992 ? w === 390 && h === 664 || i === 2 : i === 0 || i === 2 || i === 3) await shot(v.page, `4-${w}x${h}-${SCENES[i][0]}`);
      }
      assert(await overflow(v.page) <= 0, `${w}×${h}: horizontal overflow`);
      fit.push(`${w}×${h}`);
      await v.context.close();
    }
    // Phone: the two comparison cards share one place, so the light swaps the generic card for Jubo AI; the answer's rays go up and down to the cards above and below the orb
    const ph = await open(browser, 390, 664);
    await ph.page.waitForFunction(() => window.__jahState.ready.idle && window.__jahState.ready.answer, null, { timeout: 60000 });
    await toScene(ph.page, 2, 0.5, 2500);
    const before = await ph.page.evaluate(() => { const sc = document.querySelector('[data-hub-scene="compare"]');
      return { revealed: sc.hasAttribute('data-hub-revealed'), generic: +getComputedStyle(sc.querySelector('.jubo-ai-hub_side.is-left')).opacity, jubo: +getComputedStyle(sc.querySelector('[data-hub-reveal]')).opacity }; });
    await ph.page.waitForTimeout(5200);
    const after = await ph.page.evaluate(() => { const sc = document.querySelector('[data-hub-scene="compare"]');
      return { revealed: sc.hasAttribute('data-hub-revealed'), generic: +getComputedStyle(sc.querySelector('.jubo-ai-hub_side.is-left')).opacity, jubo: +getComputedStyle(sc.querySelector('[data-hub-reveal]')).opacity }; });
    assert(!before.revealed && before.generic > 0.99 && before.jubo < 0.01 && after.revealed && after.generic < 0.01 && after.jubo > 0.99, `phone comparison swap: ${JSON.stringify({ before, after })}`);
    await toScene(ph.page, 5, 0.5, 4500);
    const rays = await ph.page.evaluate(() => [...document.querySelectorAll('[data-hub-scene="answer"] .jah-ray')].map(r => +(/rotate\(([-\d.]+)rad\)/.exec(r.style.transform) || [0, 0])[1]));
    assert(rays.length === 4 && rays.every(a => Math.abs(Math.sin(a)) > 0.4), `phone answer rays should point up and down at the cards: ${rays}`);
    await shot(ph.page, '4-390x664-answer-rays');
    assert(!ph.errors.length, `phone console errors: ${ph.errors.slice(0, 3).join(' | ')}`);
    await ph.context.close();
    return { order: info.order, smoothScroll: lenis, fit, phoneSwap: after, phoneRays: rays.map(a => +(a * 180 / Math.PI).toFixed(0)) };
  });

  if (STEPS.includes('5')) await step('5 landscape phones and short windows: normal scroll, each scene plays its own loop and its text once', async () => {
    const out = [];
    for (const [w, h] of [[844, 390], [667, 375], [960, 600]]) {
      const { page, context, errors } = await open(browser, w, h);
      const s = await st(page);
      assert(s.mode === 'flow' && s.nav === 'hide', `${w}×${h}: ${JSON.stringify(s)}`);
      const bg0 = await siteBg(page);
      assert(bg0.cover && bg0.vis === 'hidden', `${w}×${h}: the site's page background is not resting behind the film: ${JSON.stringify(bg0)}`);
      assert(await seeThrough(page) === 0, `${w}×${h}: the page background shows through the film`);
      await page.waitForFunction(() => window.__jahState.ready.idle, null, { timeout: 60000 });
      const names = await page.evaluate(() => [...document.querySelectorAll('[data-hub-scene]')].map(e => e.dataset.hubScene));
      for (const name of names) {
        const b = await box(page, `[data-hub-scene="${name}"]`);
        await go(page, b.top - 10, name === 'answer' ? 5200 : 3600);
        // reading and thinking pause on every card name now (slower on request), so wait for their typing to finish
        if (name === 'data' || name === 'think') await page.waitForFunction(n => { const t = document.querySelector(`[data-hub-scene="${n}"] [data-hub-type]`);
          return !t || +getComputedStyle(t).getPropertyValue('--typed') >= t.querySelectorAll('span').length; }, name, { timeout: 20000 }).catch(() => {});
        if (w === 844 || name === 'hero') await shot(page, `5-${w}-${name}`);
      }
      const end = await page.evaluate(() => ({
        hidden: [...[...document.querySelectorAll('[data-hub-type] span, [data-hub-words] span, [data-hub-row], [data-hub-pop] > *')].filter(e => +getComputedStyle(e).opacity < 0.99),
          ...document.querySelectorAll('[data-hub-scene] [data-hub-wait]')].map(e => `${e.closest('[data-hub-scene]').dataset.hubScene}:${e.className || e.parentNode.className}:${(e.textContent || '').trim().slice(0, 12)}`),
        live: document.querySelectorAll('[data-hub-live]').length, slots: [...document.querySelectorAll('[data-hub-slot]')].filter(e => e.querySelector('img')).length,
        count: document.querySelector('[data-hub-count]').textContent }));
      assert(!end.hidden.length, `${w}×${h}: ${end.hidden.length} pieces of text never appeared: ${end.hidden.join(' / ')}`);
      assert(end.live === end.slots, `${w}×${h}: ${end.live} of ${end.slots} orbs are playing`);
      assert(end.count === '30', `${w}×${h}: counter ${end.count}`);
      assert(await overflow(page) <= 0, `${w}×${h}: horizontal overflow`);
      assert(!errors.length, `${w}×${h} console errors: ${errors.slice(0, 3).join(' | ')}`);
      out.push(`${w}×${h}: ${end.live} orbs`);
      await context.close();
    }
    return out;
  });

  if (STEPS.includes('6')) await step('6 reduced motion and no JavaScript: a complete static page', async () => {
    const r = await open(browser, 1440, 900, { reduced: true });
    const a = await r.page.evaluate(() => ({ mode: document.documentElement.dataset.hubMode, canvases: document.querySelectorAll('[data-hub-live]').length,
      hidden: [...document.querySelectorAll('[data-hub-type] span, [data-hub-words] span, [data-hub-row], [data-hub-pop] > *, .jubo-ai-hub_card')].filter(e => +getComputedStyle(e).opacity < 0.99).length,
      stills: [...document.querySelectorAll('.jubo-ai-hub_still')].filter(i => i.getBoundingClientRect().width > 0 && getComputedStyle(i).visibility !== 'hidden').length, count: document.querySelector('[data-hub-count]').textContent }));
    assert(a.mode === 'flow' && a.canvases === 0 && a.hidden === 0 && a.stills === 5 && a.count === '30', `reduced motion: ${JSON.stringify(a)}`);
    await shot(r.page, '6-reduced');
    assert(!r.errors.length, `reduced motion console errors: ${r.errors.slice(0, 3).join(' | ')}`);
    await r.context.close();
    const n = await open(browser, 1440, 900, { js: false });
    const b = await n.page.evaluate(() => ({ nav: +getComputedStyle(document.querySelector('.section_nav')).opacity, attr: document.documentElement.getAttribute('data-hub-nav'),
      hidden: [...document.querySelectorAll('.jubo-ai-hub_scene *')].filter(e => e.children.length === 0 && e.textContent.trim() && (+getComputedStyle(e).opacity < 0.99 || getComputedStyle(e).display === 'none')).length,
      stills: [...document.querySelectorAll('.jubo-ai-hub_still')].filter(i => i.getBoundingClientRect().width > 0).length, text: document.body.textContent.replace(/\s+/g, ' ') }));
    const missing = MUST.filter(t => !b.text.includes(t));
    assert(b.nav > 0.95 && b.attr === null, 'without JavaScript the navbar must stay visible');
    assert(b.hidden === 0 && b.stills === 5 && !missing.length, `no JS: hidden ${b.hidden}, stills ${b.stills}, missing ${missing}`);
    await shot(n.page, '6-nojs');
    await n.context.close();
    return { reduced: a, noJs: { nav: b.nav, stills: b.stills } };
  });

  await browser.close(); server.close();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 1));
  const failed = report.filter(r => !r.ok).length;
  console.log(failed ? `${failed} of ${report.length} FAILED` : `${report.length} of ${report.length} PASS`, '→', OUT);
  process.exit(failed ? 1 : 0);
})();
