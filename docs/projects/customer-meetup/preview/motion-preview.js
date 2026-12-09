/* Local review adapter for the saved native IX3 definitions. Not production code. */
(async () => {
  const state = window.__meetupMotionPreview = { ready: false, bindings: 0, skipped: 0, errors: [] };
  if (!window.gsap || !window.ScrollTrigger || !window.SplitText) {
    state.errors.push('Preview animation dependencies unavailable'); state.ready = true; return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const definitions = await fetch('../ix3-interactions.json').then(r => { if (!r.ok) throw new Error('IX3 snapshot unavailable'); return r.json(); });
  await document.fonts.ready;
  const ease = { 0: 'none', 5: 'power2.out', 8: 'power3.out', 26: 'expo.out' };
  const find = (target, trigger) => {
    if (target.extensionKey === 'wf:inst') return [...document.querySelectorAll('[data-native-id]')].filter(el => el.dataset.nativeId === target.value[1]);
    if (target.extensionKey === 'wf:selector') return [...document.querySelectorAll(target.value)];
    if (target.extensionKey === 'wf:trigger-only') return trigger ? [trigger] : [];
    throw new Error(`Unsupported preview target: ${target.extensionKey}`);
  };
  const values = (action, end) => Object.fromEntries(Object.entries(action.properties['wf:transform'] || {}).map(([key, pair]) => {
    let value = Array.isArray(pair) ? pair[end ? 1 : 0] : pair;
    if (key === 'opacity' && typeof value === 'string' && value.endsWith('%')) value = parseFloat(value) / 100;
    return [key, value];
  }));
  let context, splits = [];
  function initialize() {
    context?.revert(); splits.forEach(split => split.revert()); splits = [];
    state.bindings = 0; state.skipped = 0;
    context = gsap.context(() => {
      definitions.forEach(definition => {
        const width = innerWidth;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const breakpoint = width <= 478 ? 'tiny' : width <= 767 ? 'small' : width <= 991 ? 'medium' : 'main';
        const condition = definition.conditionalPlayback?.find(row => row.type === 'prefers-reduced-motion' && reduced)
          || definition.conditionalPlayback?.find(row => row.type === 'breakpoint' && row.breakpoints.includes(breakpoint));
        if (condition) {
          if (condition.behavior === 'skip-to-end') definition.timelines.forEach(t => t.actions.forEach(a => {
            if (a.targets.some(target => target.extensionKey === 'wf:trigger-only')) {
              definition.triggers.forEach(tr => find(tr.target).forEach(el => gsap.set(el, values(a, true))));
            } else a.targets.forEach(target => gsap.set(find(target), values(a, true)));
          }));
          state.skipped++; return;
        }
        definition.triggers.forEach(trigger => {
          const targets = trigger.extensionKey === 'wf:load' ? [null] : find(trigger.target);
          targets.forEach(element => {
            const timeline = gsap.timeline({ paused: trigger.extensionKey !== 'wf:load' });
            definition.timelines.forEach(group => group.actions.forEach(action => {
              let elements = action.targets.flatMap(target => find(target, element));
              if (!elements.length) throw new Error(`Missing target: ${action.name}`);
              if (action.splitText) {
                const split = SplitText.create(elements, { type: action.splitText.type, mask: action.splitText.mask });
                splits.push(split); elements = split[action.splitText.type];
              }
              timeline.fromTo(elements, values(action, false), {
                ...values(action, true), duration: action.timing.duration,
                ease: ease[action.timing.ease] || 'power3.out', stagger: action.timing.stagger,
              }, action.timing.position || 0);
            }));
            if (element) {
              const config = trigger.config.scrollTriggerConfig;
              ScrollTrigger.create({ trigger: element, start: config.start, end: config.end, scrub: config.scrub,
                animation: timeline, toggleActions: 'play none none none' });
              if (!config.scrub && element.getBoundingClientRect().bottom < 0) timeline.progress(1);
            }
            state.bindings++;
          });
        });
      });
    });
    ScrollTrigger.refresh(); state.ready = true;
  }
  try { initialize(); } catch (error) { state.errors.push(String(error)); state.ready = true; throw error; }
  let resize;
  addEventListener('resize', () => { clearTimeout(resize); resize = setTimeout(initialize, 160); });
})();
