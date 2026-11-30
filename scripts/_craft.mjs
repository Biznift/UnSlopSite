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
    const items = f.kind === 'mock' || f.kind === 'declared' || f.kind === 'table' ? leafText(f.el).length : null;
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
  out.fontCdn = !!document.querySelector('link[href*="fonts.googleapis.com"],link[href*="use.typekit"],link[href*="fonts.bunny"]');
  return out;
}

/** Turns craftInPage() output into lint flags. */
export function scoreCraft(c) {
  const flags = []; if (!c) return flags;
  const add = (id, weight, msg) => flags.push({ id, weight, msg });
  if (c.focal && c.focal.share < 0.2) add('small-focal', 2, `The biggest visual in the first screen (${c.focal.tag}) covers ${Math.round(c.focal.share * 100)}% of it. Give one focal object ≥ 35% (≥ 55% for a product hero), or mark a type-led composition with data-focal and say why in DESIGN.md (compositions.md §1).`);
  if (c.focal && (c.focal.kind === 'mock' || c.focal.kind === 'declared') && c.focal.textItems !== null && c.focal.textItems < 10 && c.focal.share >= 0.2)
    add('thin-focal', 1, `The focal object shows only ${c.focal.textItems} readable items. Premium mocks are dense and exact: ≥ 12 items, real states, counters that agree (premium-craft.md §6).`);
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
