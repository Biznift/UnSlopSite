/* unslopsite · motion.js v1.1.0 (MIT). No build step, no dependencies, ~9 KB.
   Paste inside <script> at the end of <body> (or load with defer). Pairs with motion.css.
   Patterns (attributes): data-reveal / data-reveal-item, data-spotlight, data-tilt, data-count,
   data-demo (+ data-step, data-type-text, data-demo-toggle), data-sticky-story, data-tabs, data-marquee, data-pulse.
   window.SiteMotion.finish() jumps every pattern to its end state (used by shoot.mjs before full-page captures). */
(() => {
  const d = document, root = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $$ = (s, el = d) => [...el.querySelectorAll(s)];
  if (!reduce) root.classList.add('motion-ok');           // hidden start states exist only from here on
  const once = (els, fn, opts = { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }) => {
    if (!('IntersectionObserver' in window)) return els.forEach(fn);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }), opts);
    els.forEach((el) => io.observe(el));
  };

  /* Group reveal, once. Stagger index per group. */
  $$('[data-reveal]').forEach((g) => {
    $$('[data-reveal-item], [data-line] > span', g).forEach((c, i) => c.style.setProperty('--i', i));
  });
  if (reduce) $$('[data-reveal]').forEach((g) => g.classList.add('is-in'));
  else once($$('[data-reveal]'), (g) => g.classList.add('is-in'));

  /* Cursor-aware spotlight: one listener per card, rAF-throttled. */
  if (finePointer) $$('[data-spotlight]').forEach((el) => {
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`); });
    });
  });

  /* Tilt: max 3deg, pointer only, not under reduced motion. */
  if (finePointer && !reduce) $$('[data-tilt]').forEach((el) => {
    const max = Math.min(Number(el.dataset.tilt) || 3, 4);
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.setProperty('--ry', `${x * max}deg`); el.style.setProperty('--rx', `${-y * max}deg`); });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  });

  /* Count-up: ONLY for real, sourced numbers. The final number is in the HTML (no-JS and screen readers get it). */
  const fmt = (n, el) => (el.dataset.countDecimals ? n.toFixed(+el.dataset.countDecimals) : Math.round(n).toLocaleString(el.dataset.countLocale || undefined));
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count); if (Number.isNaN(end) || reduce) return;
    const t0 = performance.now(), dur = 900;
    const tick = (t) => { const p = Math.min((t - t0) / dur, 1); el.textContent = fmt(end * (1 - Math.pow(1 - p, 3)), el); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  $$('[data-count]').forEach((el) => el.setAttribute('aria-label', el.textContent.trim()));
  once($$('[data-count]'), countUp, { threshold: 0.6 });

  /* Scripted product demo: steps play in DOM order; data-step="ms" = time to hold that step.
     Loops (data-demo-loop) pause off-screen and with a visible toggle (WCAG 2.2.2). */
  const demos = [];
  $$('[data-demo]').forEach((demo) => {
    const steps = $$('[data-step]', demo); const loop = demo.hasAttribute('data-demo-loop');
    const toggle = demo.querySelector('[data-demo-toggle]') || d.querySelector(`[data-demo-toggle="${demo.id}"]`);
    const st = { demo, steps, i: -1, timer: 0, playing: !reduce, visible: false, typing: 0, run: 0 };
    const showAll = () => { clearTimeout(st.timer); demo.dataset.at = steps.length - 1; steps.forEach((s) => { s.classList.add('is-on'); $$('[data-type-text]', s).concat(s.matches('[data-type-text]') ? [s] : []).forEach((t) => { t.textContent = t.dataset.typeText; t.classList.remove('is-typing'); }); }); };
    const type = (el, done) => {
      const text = el.dataset.typeText || ''; let n = 0; el.textContent = ''; el.classList.add('is-typing'); const run = st.run;
      const speed = Number(el.dataset.typeSpeed) || 38;
      const go = () => { if (run !== st.run) { el.textContent = text; el.classList.remove('is-typing'); return; } el.textContent = text.slice(0, ++n); if (n < text.length) st.typing = setTimeout(go, speed); else { el.classList.remove('is-typing'); done(); } };
      go();
    };
    const next = () => {
      if (!st.playing || !st.visible) return;
      st.run += 1; clearTimeout(st.timer);
      st.i += 1;
      if (st.i >= steps.length) { if (!loop) return; st.i = 0; steps.forEach((s) => s.classList.remove('is-on')); demo.dispatchEvent(new CustomEvent('demo:reset')); }
      const s = steps[st.i]; s.classList.add('is-on'); demo.dataset.at = st.i;
      const hold = Number(s.dataset.step) || 1200;
      const typers = s.matches('[data-type-text]') ? [s] : $$('[data-type-text]', s);
      if (typers.length) type(typers[0], () => { st.timer = setTimeout(next, hold); });
      else st.timer = setTimeout(next, hold);
    };
    st.showAll = showAll; st.next = next; demos.push(st);
    if (reduce) showAll();
    if (toggle) {
      const label = () => { toggle.setAttribute('aria-pressed', String(!st.playing)); toggle.textContent = st.playing ? (toggle.dataset.pauseLabel || 'Pause') : (toggle.dataset.playLabel || 'Play'); };
      toggle.addEventListener('click', () => { st.playing = !st.playing; clearTimeout(st.timer); st.run += 1; if (st.playing) next(); else if (reduce) showAll(); label(); });
      label();
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; demo.classList.toggle('is-offscreen', !e.isIntersecting); clearTimeout(st.timer); if (!st.visible) st.run += 1; else if (st.playing) next(); }, { threshold: 0.35 }).observe(demo);
  });

  /* Sticky storytelling: the step nearest the middle of the viewport is active. */
  $$('[data-sticky-story]').forEach((story) => {
    const steps = $$('[data-story-step]', story), panels = $$('[data-story-panel]', story);
    const set = (n) => { story.dataset.active = n; steps.forEach((s, i) => s.classList.toggle('is-active', i === n)); panels.forEach((p, i) => p.classList.toggle('is-active', i === n)); };
    set(0);
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) set(steps.indexOf(e.target)); }), { rootMargin: '-45% 0px -45% 0px' }); steps.forEach((s) => io.observe(s)); }
  });

  /* Tabs with a sliding indicator (interactive demo). Markup: [data-tabs] > [role=tablist] > [role=tab]*, [role=tabpanel]*, optional [data-tab-indicator]. */
  $$('[data-tabs]').forEach((box) => {
    const tabs = $$('[role="tab"]', box), panels = $$('[role="tabpanel"]', box), ind = box.querySelector('[data-tab-indicator]');
    const select = (i, focus) => {
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
      panels.forEach((p, j) => { p.hidden = i !== j; });
      if (ind) { const t = tabs[i]; const v = box.querySelector('[role="tablist"]').getAttribute('aria-orientation') === 'vertical' && getComputedStyle(t.parentElement).flexDirection.startsWith('column');
        ind.style.transform = v ? `translateY(${t.offsetTop}px)` : `translateX(${t.offsetLeft}px)`; ind.style.width = v ? '' : `${t.offsetWidth}px`; ind.style.height = v ? `${t.offsetHeight}px` : ''; }
      box.dispatchEvent(new CustomEvent('tabs:select', { detail: { index: i } }));
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => { t.addEventListener('click', () => select(i)); t.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); select((i + k + tabs.length) % tabs.length, true); } }); });
    box.selectTab = (i) => select(i);
    select(Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')));
    addEventListener('resize', () => select(Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'))));
  });

  /* Marquee: clone once for a seamless loop (clone hidden from AT); pause button support; static under reduced motion. */
  $$('[data-marquee]').forEach((m) => {
    const track = m.querySelector('[data-marquee-track]'); if (!track || reduce) return;
    [...track.children].forEach((c) => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.setAttribute('inert', ''); track.appendChild(k); });
    const btn = m.querySelector('[data-marquee-toggle]') || d.querySelector(`[data-marquee-toggle="${m.id}"]`);
    if (btn) btn.addEventListener('click', () => { const p = m.classList.toggle('is-paused'); btn.setAttribute('aria-pressed', String(p)); btn.textContent = p ? 'Play' : 'Pause'; });
  });

  /* Pause looping CSS animations off-screen. */
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting))); $$('[data-pulse], [data-marquee]').forEach((el) => io.observe(el)); }

  /* For screenshots / print: jump to end states. */
  const finish = () => {
    $$('[data-reveal]').forEach((g) => g.classList.add('is-in'));
    $$('[data-count]').forEach((el) => { el.textContent = el.getAttribute('aria-label') || el.textContent; });
    demos.forEach((st) => { st.playing = false; st.run += 1; st.showAll(); });
  };
  addEventListener('beforeprint', finish);
  window.SiteMotion = { finish, reduce };
})();
