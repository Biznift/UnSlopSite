// Premium-craft checks (v2.1). Shared by lint-slop.mjs (flags) and benchmark.mjs (measurements).
// Values and reasons: references/premium-craft.md and references/compositions.md.
// These measure the ceiling (focal object, hierarchy, surfaces) where _tells.mjs measures the floor (AI tells).

/** Runs in the page (Playwright page.evaluate). Measures the first screen and the whole page. */
export function craftInPage() {
  const vw = innerWidth, vh = innerHeight, vArea = vw * vh;
  const vis = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const inView = r => Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
  const chrome = el => !!el.closest('nav,footer') || [...document.querySelectorAll('header')].some(h => h.contains(el) && h.getBoundingClientRect().height < 160);
  const leafText = root => [...root.querySelectorAll('*')].filter(e => vis(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 0));
  const out = {};
  // Type hierarchy
  const h1 = document.querySelector('h1');
  if (h1) { const cs = getComputedStyle(h1); const fs = parseFloat(cs.fontSize); const ls = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing);
    const lh = parseFloat(cs.lineHeight) || fs * 1.2; out.h1 = { lang: (h1.closest('[lang]') || document.documentElement).getAttribute('lang') || '', size: fs, weight: +cs.fontWeight, trackingEm: +(ls / fs).toFixed(3), lines: Math.round(h1.getBoundingClientRect().height / lh) }; }
  const p = [...document.querySelectorAll('main p, p')].find(x => vis(x) && x.innerText.trim().length > 60);
  if (p) out.bodySize = parseFloat(getComputedStyle(p).fontSize);
  if (out.h1 && out.bodySize) out.ratio = +(out.h1.size / out.bodySize).toFixed(2);
  // Focal object: the largest real visual in the first screen (media, data-focal, or a dense DOM mock).
  const cands = [];
  for (const el of document.querySelectorAll('img,picture,video,canvas,iframe,svg,[role=img],[data-focal],figure,pre,table')) {
    if (chrome(el) || !vis(el)) continue; if (el.tagName === 'svg' && el.closest('a,button')) continue;
    const r = el.getBoundingClientRect(); const a = inView(r); if (a > 0) cands.push({ el, a, kind: el.matches('[data-focal]') ? 'declared' : el.tagName.toLowerCase() });
  }
  for (const el of document.querySelectorAll('body *')) {
    if (chrome(el) || el.querySelector('h1')) continue;
    const r = el.getBoundingClientRect(); if (r.width < 280 || r.height < 160 || r.top > vh) continue;
    const cs = getComputedStyle(el); const boxed = cs.boxShadow !== 'none' || cs.borderStyle !== 'none' || (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== getComputedStyle(document.body).backgroundColor);
    if (!boxed || el.querySelectorAll('*').length < 12) continue;
    if (r.width * r.height > vArea * 0.9) continue; // a whole-page wrapper is not an object
    cands.push({ el, a: inView(r), kind: 'mock' });
  }
  cands.sort((x, y) => y.a - x.a);
  const f = cands[0];
  if (f) {
    // Count readable items in anything that is not a flat image (figure mocks, pre, svg diagrams, tables, declared focal).
    const flat = /^(img|picture|video|canvas|iframe)$/.test(f.kind);
    const items = flat ? null : leafText(f.el).length + (f.kind === 'svg' ? f.el : f.el).querySelectorAll('svg text').length;
    out.focal = { kind: f.kind, share: +(f.a / vArea).toFixed(3), textItems: items, tag: f.el.tagName.toLowerCase() + (f.el.className && typeof f.el.className === 'string' ? '.' + f.el.className.trim().split(/\s+/)[0] : '') };
  }
  out.smallTextFirstScreen = leafText(document.body).filter(e => { const r = e.getBoundingClientRect(); return r.top < vh && r.bottom > 0 && parseFloat(getComputedStyle(e).fontSize) <= 14; }).length;
  // Surfaces over the whole page: pale-on-pale = every big surface light, no dark band, no imagery, no strong fill.
  const rgb = c => (c.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const sat = ([r, g, b]) => { const mx = Math.max(r, g, b) / 255, mn = Math.min(r, g, b) / 255; const l = (mx + mn) / 2; return mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1)); };
  const docArea = Math.max(1, document.documentElement.scrollWidth * document.documentElement.scrollHeight);
  let dark = 0, strong = 0, media = 0; const lums = []; const counted = new Set();
  const bodyBg = rgb(getComputedStyle(document.body).backgroundColor); if (bodyBg.length >= 3 && (bodyBg[3] ?? 1) > 0.5) lums.push(lum(bodyBg));
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect(); const a = r.width * r.height; if (a < 2500 || !vis(el)) continue;
    if (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/.test(el.tagName)) { media += a; continue; }
    const c = rgb(getComputedStyle(el).backgroundColor); if (c.length < 3 || (c[3] ?? 1) < 0.5) continue;
    const L = lum(c); if (a > vArea * 0.04) lums.push(L);
    if (L < 0.2) { if (![...counted].some(d => d.contains(el))) { dark += a; counted.add(el); } } else if (sat(c) > 0.45 && L < 0.6) strong += a;
  }
  out.surfaces = { minLum: lums.length ? +Math.min(...lums).toFixed(3) : null, darkShare: +(dark / docArea).toFixed(3), strongShare: +(strong / docArea).toFixed(3), mediaShare: +(media / docArea).toFixed(3) };
  out.rings = [...document.querySelectorAll('body *')].filter(e => /0px 0px 0px 1px/.test(getComputedStyle(e).boxShadow)).length;
  // v4: section rhythm. Each big section gets a layout signature (stack / split / gridN) and a picture share, so a page
  // made of the same split row again and again, or long runs of words with no picture, shows up as a number.
  const secs = [...document.querySelectorAll('main > section, main > div > section, main > article, body > section, body > div > section')]
    .filter((s, i, a) => vis(s) && s.getBoundingClientRect().height > 220 && !a.some(o => o !== s && o.contains(s)));
  // The section's main structure = the side-by-side row that covers the most area (a small two-column heading above a
  // big four-card row is a grid4 section, not a split).
  const layoutOf = s => {
    const W = s.getBoundingClientRect().width; const q = [[s, 0]]; let best = { area: 0, n: 1 };
    while (q.length) {
      const [el, d] = q.shift(); const kids = [...el.children].filter(k => vis(k) && k.getBoundingClientRect().width > W * 0.16);
      // Side by side = vertical ranges overlap and horizontal ranges don't (works with align-items: center).
      const rs = kids.map(k => k.getBoundingClientRect());
      rs.forEach((a, i) => { const row = [a, ...rs.filter((b, j) => j !== i && b.top < a.bottom - 8 && b.bottom > a.top + 8 && (b.left >= a.right - 4 || b.right <= a.left + 4))];
        const area = row.reduce((x, r) => x + r.width * r.height, 0); if (row.length >= 2 && area > best.area) best = { area, n: row.length }; });
      if (d < 5) kids.forEach(k => q.push([k, d + 1]));
    }
    const sa = s.getBoundingClientRect(); if (best.area < sa.width * sa.height * 0.25) return 'stack';
    return best.n === 2 ? 'split' : 'grid' + Math.min(best.n, 4);
  };
  out.sections = secs.slice(0, 24).map(s => {
    const r = s.getBoundingClientRect(); const area = Math.max(1, r.width * r.height); let m = 0;
    for (const e of s.querySelectorAll('img,picture,video,canvas,iframe,svg,figure,[data-focal],[role=img],pre,table')) {
      if (e.parentElement && e.parentElement.closest('figure,[data-focal],picture') && e.parentElement.closest('figure,[data-focal],picture') !== e && s.contains(e.parentElement.closest('figure,[data-focal],picture'))) continue;
      const er = e.getBoundingClientRect(); if (er.width * er.height > 4000) m += er.width * er.height;
    }
    return { layout: layoutOf(s), pic: +Math.min(1, m / area).toFixed(2), h: Math.round(r.height), id: s.id || (s.className && typeof s.className === 'string' ? s.className.trim().split(/\s+/)[0] : '') };
  });
  out.fontCdn = !!document.querySelector('link[href*="fonts.googleapis.com"],link[href*="use.typekit"],link[href*="fonts.bunny"]');
  return out;
}

/** Turns craftInPage() output into lint flags. */
export function scoreCraft(c) {
  const flags = []; if (!c) return flags;
  const add = (id, weight, msg) => flags.push({ id, weight, msg });
  if (c.focal && c.focal.share < 0.2) add('small-focal', 2, `The biggest visual in the first screen (${c.focal.tag}) covers ${Math.round(c.focal.share * 100)}% of it. Give one focal object ≥ 35% (≥ 55% for a product hero), or mark a type-led composition with data-focal and say why in DESIGN.md (compositions.md §1).`);
  if (c.focal && c.focal.kind !== 'table' && c.focal.textItems !== null && c.focal.textItems < 10 && c.focal.share >= 0.2)
    add('thin-focal', 1, `The focal object shows only ${c.focal.textItems} readable items. Premium mocks are dense and exact: ≥ 12 items, real states, counters that agree (premium-craft.md §6).`);
  if (c.focal && c.focal.share >= 0.2 && c.focal.share < 0.4 && !/^(img|picture|video|canvas|iframe)$/.test(c.focal.kind))
    add('modest-focal', 1, `The product object (${c.focal.tag}) covers ${Math.round(c.focal.share * 100)}% of the first screen. Reference product heroes measure 45–75% (linear.app 45%, stripe.com 74%, Dec 2026); aim for ≥ 55%: make it bigger, let it bleed off an edge, or move secondary text out of the hero (premium-craft.md §6).`);
  if (c.sections && c.sections.length >= 4) {
    const sig = c.sections.map(s => s.layout); let run = 1, best = 1;
    for (let i = 1; i < sig.length; i++) { run = sig[i] === sig[i - 1] ? run + 1 : 1; best = Math.max(best, run); }
    const splits = sig.filter(x => x === 'split').length;
    if (best >= 3 || splits / sig.length >= 0.6) add('same-rhythm', 1, `Sections repeat one structure (${sig.join(' → ')}). ${best >= 3 ? `${best} in a row share a layout` : `${splits} of ${sig.length} are two-column splits`}. Break it: a full-bleed picture, a wide table, a stacked editorial block or a band of a different colour (direction.md §7).`);
    let words = 0, worst = 0; for (const s of c.sections) { words = s.pic < 0.06 ? words + 1 : 0; worst = Math.max(worst, words); }
    if (worst >= 3) add('word-stretch', 1, `${worst} sections in a row have no picture, mock or diagram (< 6% of their area). Every major section needs a visual anchor (hand-made.md §4).`);
  }
  if (c.ratio && c.ratio < 2.4) add('flat-hierarchy', 1, `H1 is only ${c.ratio}× the body size. Premium pages run ≥ 3.3× (premium-craft.md §1).`);
  if (c.h1 && !/^bn/i.test(c.h1.lang) && c.h1.size >= 40 && c.h1.trackingEm > -0.01) add('loose-display', 0, `H1 at ${c.h1.size}px is tracked ${c.h1.trackingEm}em. Track display type −0.02 to −0.045em (premium-craft.md §1).`);
  if (c.h1 && c.h1.lines >= 5) add('poster-h1', 1, `H1 wraps to ${c.h1.lines} lines at 1440. End it in 2–4 lines: shorter words or a smaller size (premium-craft.md §1).`);
  const s = c.surfaces;
  if (s && s.minLum !== null && s.minLum > 0.6 && s.darkShare < 0.02 && s.strongShare < 0.01 && s.mediaShare < 0.03)
    add('pale-on-pale', 2, `Every large surface is light (darkest L=${s.minLum}), with no dark band, strong fill or imagery (media ${Math.round(s.mediaShare * 100)}% of the page). It reads empty. Add the focal object, one dark band or real imagery (premium-craft.md §4).`);
  if (c.fontCdn) add('font-cdn', 0, 'Fonts load from a third-party CDN. Self-host (or inline a subset) with font-display: swap and fallback metric overrides to avoid layout shift and offline fallback (typography.md §Loading).');
  return flags;
}

// Words from the brief, the prompt or the build notes that leaked into the page. A real visitor never needs them.
const LEAK = [
  /\bnot an agency\b/i, /\bthis (page|site|website|section) (is|was|will|shows|exists)\b/i, /\bas (requested|instructed|per the brief)\b/i,
  /\b(per|from|in) the brief\b/i, /\bthe (user|client) (asked|wants|said|requested)\b/i, /\bplaceholder (text|copy|image)\b/i,
  /\b(sample|dummy|filler) (copy|text)\b/i, /\b(tagline|headline|hero) (goes|here)\b/i, /\breplace (this|me|with)\b/i,
  /\b(TODO|FIXME)\b/, /\bnote to (self|dev|designer)\b/i, /\bdesigned to look\b/i, /\bnot (ai|AI)[- ]generated\b/i,
  /\b(signature move|default twin|concept sentence|composition recipe|focal object)\b/i,
];
/** Brief / prompt / process words visible on the page. */
export function briefLeak(text) {
  const t = (text || '').replace(/\s+/g, ' ');
  const hits = [...new Set(LEAK.map(re => (t.match(re) || [])[0]).filter(Boolean))];
  return hits.length ? [{ id: 'brief-leak', weight: 3, msg: `Words from the brief or build notes are on the page: "${hits.slice(0, 4).join('", "')}". Visitors never see instructions; rewrite as a fact about the subject or cut it (copy-tells.md §Brief leaks).` }] : [];
}
