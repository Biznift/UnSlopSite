// Second-wave "AI-look" tells (v2.0). Shared by lint-slop.mjs (static + browser) and critique.mjs.
// Sources and thresholds: references/slop-tells.md (BAN / CAP / CONTEXT), built from Krebs' design-slop-cop,
// the Slop Patterns taxonomy (MIT), Anthropic frontend-design, Impeccable, Gesso anti-slop and taste-skill copy tells.
// Every check reports a FLAG with evidence, not a verdict. Single signals appear on human sites too.

/** Flags that are BAN-tier: one occurrence is a tell unless the brief/brand asked for it (waive with a reason). */
// Shared with lint-slop.mjs and copy-lint.mjs.
export const FILLER = ['seamless', 'seamlessly', 'effortless', 'effortlessly', 'unlock', 'supercharge', 'revolutionize', 'revolutionise',
  'revolutionary', 'elevate', 'empower', 'cutting-edge', 'next-gen', 'next-generation', 'game-changer', 'game-changing',
  'leverage', 'streamline', 'transform your', 'all-in-one', 'unprecedented', 'unleash', 'skyrocket',
  'frictionless', 'best-in-class', 'state-of-the-art', 'reimagined', 'turbocharge', "in today's fast-paced", 'ever-evolving landscape', 'one-stop shop'];
export const PLACEHOLDER_RE = /\[\[\s*CONFIRM[^\]]*\]\]|\[\s*PLACEHOLDER[^\]]*\]|\[PRICE TBD\]|lorem ipsum|update this description|your company name|company name here|example\.com\/your/gi;
export const PROOF_RE = /\b(trusted|loved|used|chosen|relied on)\s+by\s+(over\s+)?[\d,.]+\s*[km]?\+?\s*(teams|users|customers|companies|developers|businesses|people|founders|creators|brands)\b|\b[\d,.]+\s*[km]?\+\s*(happy\s+)?(users|customers|teams|companies|developers|downloads)\b|\b[45](\.\d)?\s*\/\s*5\b|★★★★★|\b\d{2}(\.\d)?%\s+(faster|more|increase|boost|less)\b/gi;

export const BANS = new Set([
  'purple-accent', 'gradient-text', 'h1-accent-phrase', 'hero-badge', 'eyebrow-stacking', 'identical-cards',
  'orb', 'aurora-blobs', 'colored-glow', 'accent-stripe', 'stat-banner', 'unsourced-proof', 'floating-chips',
  'decorative-numbering', 'emoji-icons', 'meta-dot-chrome', 'placeholder-images', 'gradient-avatars',
  'hype-words', 'self-answered', 'virtue-words', 'stock-phrases', 'default-cast', 'love-footer',
  'weightless-h1', 'builder-leftovers', 'reveal-everything', 'preloader', 'hero-motion', 'fake-dashboard',
  'brief-leak', 'small-focal',
  // v3.1 web floor (scripts/_floor.mjs): never ships. FLOOR ids are gated but not counted as AI-look tells.
  'zoom-disabled', 'focus-removed', 'clickable-div', 'placeholder-label', 'sparkle-icon',
]);

/** v3.1: accessibility floor. Blocks the gate like a BAN, but is reported apart from the AI-look count (human sites fail it too). */
export const FLOOR = new Set(['zoom-disabled', 'focus-removed', 'clickable-div', 'placeholder-label']);

const HYPE = ['unlock', 'unleash', 'elevate', 'empower', 'supercharge', 'turbocharge', 'seamless', 'seamlessly', 'effortless',
  'effortlessly', 'revolutionize', 'revolutionise', 'revolutionary', 'cutting-edge', 'game-changer', 'game-changing',
  'next-gen', 'next-generation', 'state-of-the-art', 'best-in-class', 'world-class', 'leverage', 'harness', 'streamline',
  'frictionless', 'unparalleled', 'unprecedented', 'skyrocket', 'transformative', 'delve', 'tapestry', 'robust', 'holistic',
  'synergy', 'reimagine', 'reimagined', 'paradigm', 'myriad', 'plethora', 'testament to', 'boasts'];
const VIRTUE = ['genuinely', 'truly', 'quietly', 'fundamentally', 'thoughtfully', 'meticulously', 'passionate about',
  'passionately', 'deeply committed', 'we care deeply', 'honestly'];
const STOCK = ["in today's fast-paced", 'in today’s fast-paced', 'ever-evolving landscape', 'look no further', 'say goodbye to',
  "whether you're a", 'whether you’re a', 'at your fingertips', 'in just a few clicks', 'one-stop shop', 'take it to the next level',
  'unlock the power', 'the future of', 'join thousands of', 'trusted by teams worldwide', 'imagine a world where',
  'ready to transform', "we've all been there", 'let’s be honest', "let's be honest", "here's the thing", 'all-in-one platform',
  'work smarter', 'made simple', 'designed with you in mind', 'built for the modern', 'for modern teams', 'let that sink in'];
const CAST = ['priya', 'marcus chen', 'elara', 'sarah j.', 'lena m.', 'amara okafor', 'daniel okafor', 'jane doe', 'john doe',
  'acme', 'nimbus', 'lumen', 'halcyon', 'brightloop', 'kestrel', 'northwind', 'zenith', 'vertex', 'apex corp'];

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const findWords = (text, list) => list.filter(w => new RegExp(`(^|[^\\p{L}])${esc(w)}($|[^\\p{L}])`, 'iu').test(text));

/**
 * Copy tells from visible text. `headings` = array of heading strings (h1–h3), `buttons` = button/CTA labels.
 * Returns [{ id, weight, msg }].
 */
export function copyTells(text, headings = [], buttons = [], h1 = '') {
  const flags = [];
  const add = (id, weight, msg) => flags.push({ id, weight, msg });
  const t = (text || '').replace(/\s+/g, ' ');
  const hype = findWords(t, HYPE);
  if (hype.length >= 2) add('hype-words', 2, `Hype words that stand in for facts: ${hype.slice(0, 8).join(', ')}. Replace each with the fact it hides (copy-tells.md §1).`);
  else if (hype.length) add('hype-words', 0, `One hype word: ${hype[0]}. Fine only if literal.`);
  const contrast = t.match(/\b(it|this|that|we|they)?\s*(is|’s|'s|are)n[’']?t\s+just\s+(about\s+)?[^.?!]{2,60}[.,;—–-]\s*(it|this|that)?\s*(is|’s|'s)\s+(about\s+)?|\bnot\s+just\s+[^.?!]{2,50},?\s+but\s+|\b(it|this)[’']s\s+not\s+(a|an|the)\s+[^.?!]{2,40}[.,]\s*(it|this)[’']s\s+(a|an|the)\s+/gi) || [];
  const substitutes = (t.match(/\b(rather than|instead of|without the)\b/gi) || []).length;
  if (contrast.length >= 2 || (contrast.length && substitutes >= 3)) add('contrast-frame', 2, `"It's not X, it's Y" frames (${contrast.length}) + substitutes (${substitutes}): e.g. "${contrast[0].trim().slice(0, 70)}". Cap 1; state Y with its reason.`);
  else if (contrast.length) add('contrast-frame', 1, `A "not just X, it's Y" frame: "${contrast[0].trim().slice(0, 70)}". Fine once; check it isn't the page's key line.`);
  const negRuns = t.match(/\bNo [^.?!]{2,30}[.,]\s*No [^.?!]{2,30}[.,]\s*(No|Zero) /g) || [];
  if (negRuns.length) add('negation-run', 1, `Negation run: "${negRuns[0].slice(0, 70)}". Say what happens instead; keep one true absence near the CTA.`);
  const selfQ = t.match(/\b(The result|The best part|The catch|The secret|The difference|The outcome|Why|What changed)\?\s+[A-Z0-9]/g) || [];
  const colonReveal = t.match(/\b(One thing|Here's the deal|The best part|The secret|The answer)\s*:/gi) || [];
  if (selfQ.length + colonReveal.length) add('self-answered', 2, `Self-answered question / colon reveal (${[...selfQ, ...colonReveal].slice(0, 3).join(' | ')}). Just say it.`);
  const tails = (t.match(/,\s+(ensuring|enabling|allowing|empowering|helping you|making it|giving you)\s+/gi) || []).length;
  if (tails >= 3) add('ing-tails', 1, `${tails} sentences end with an ", ensuring/enabling …" tail. End at the claim.`);
  const virtue = findWords(t, VIRTUE);
  if (virtue.length) add('virtue-words', virtue.length >= 2 ? 2 : 1, `Virtue words about ourselves: ${virtue.join(', ')}. Show it with a fact or an admission instead.`);
  const stock = findWords(t, STOCK);
  if (stock.length) add('stock-phrases', stock.length >= 2 ? 2 : 1, `Stock lines: ${stock.slice(0, 6).join(' | ')}. Delete; name the buyer and the thing.`);
  const cast = findWords(t, CAST);
  if (cast.length) add('default-cast', 1, `Default model names/companies: ${cast.join(', ')}. Use names from the brief, or local names labelled sample data.`);
  if (/made with\s*(❤️|♥|❤|love)|built with\s*(❤️|♥|❤|love)/i.test(t)) add('love-footer', 1, '"Made with ❤️" footer line. Keep the legal row only.');
  const emDash = (t.match(/—/g) || []).length; const words = t.split(' ').length || 1;
  if (emDash >= 6 && emDash / words > 1 / 120) add('em-dash-cadence', 1, `${emDash} em dashes (~1 per ${Math.round(words / emDash)} words). Use commas, colons and full stops in short copy.`);
  const excl = (t.match(/[a-z]!\s/gi) || []).length;
  if (excl >= 3) add('exclamations', 1, `${excl} exclamation marks in body copy. Remove them.`);
  // v3.1 (pass 7: unslop-ui U3/U4/U8, unslop-seo, stop-slop): botsplaining, reassurance stacks, staccato slogans.
  const bots = t.match(/\b(click|tap|press) (the button|here|below|the link)\b|\bscroll down to\b|\bthis (chart|section|page|graph|table|form|card) (shows|displays|lets you|allows you|below)\b|\bbelow,? you(['’]ll| will) find\b|\buse the (form|button) below\b/gi) || [];
  if (bots.length) add('botsplaining', bots.length >= 2 ? 2 : 1, `Text that narrates the screen (${bots.slice(0, 3).join(' | ')}). Visitors can see it; cut the line or say what they get.`);
  const reassure = ['no credit card', 'cancel anytime', 'cancel any time', 'no spam', 'unsubscribe anytime', 'unsubscribe at any time', 'free forever', 'no strings attached', 'no setup required', 'set up in minutes', 'setup in minutes', 'no commitment'].filter(w => t.toLowerCase().includes(w));
  if (reassure.length >= 2) add('reassurance-stack', reassure.length >= 3 ? 2 : 1, `Stacked reassurance lines: ${reassure.join(' · ')}. Keep the one true line a buyer worries about, next to the button.`);
  const stac = (t.match(/(?<=^|\s)((?:[A-Z][\w’'-]*(?:\s[\w’'-]+)?[.!]\s+){3,})/g) || []).filter(m => m.split(/[.!]/).filter(x => x.trim()).every(x => x.trim().split(/\s+/).length <= 2));
  if (stac.length) add('staccato', 1, `Staccato slogan run: "${stac[0].trim().slice(0, 60)}". Write one sentence that names the thing and what it does.`);
  // Headings
  const hs = headings.map(h => h.trim()).filter(h => h.length > 3);
  const tri = hs.filter(h => /^([A-Z][\w’'-]*\.?\s*){1,3}\.\s+([A-Z][\w’'-]*\.?\s*){1,3}\.\s+([A-Z][\w’'-]*\.?\s*){1,3}\.?$/.test(h));
  const twoFrag = hs.filter(h => /^[^.?!]{3,40}\.\s+[^.?!]{3,40}\.$/.test(h));
  if (tri.length || twoFrag.length >= 2) add('fragment-headings', 1, `Fragment headings (${[...tri, ...twoFrag].slice(0, 3).map(h => `"${h}"`).join(', ')}). Cap 1; use plain sentence headings.`);
  const longHs = hs.filter(h => h.split(/\s+/).length >= 3);
  const titleCase = longHs.filter(h => h.split(/\s+/).filter(w => /^[a-z]/i.test(w) && w.length > 3).every(w => /^[A-Z]/.test(w)));
  if (longHs.length >= 4 && titleCase.length / longHs.length >= 0.8) add('title-case', 0, `${titleCase.length}/${longHs.length} headings in Title Case. Sentence case reads more human (unless it's the house style).`);
  const whyHeads = hs.filter(h => /^(why (it matters|choose|us)|what we do differently|how (it|you get there)|everything you need|built for)/i.test(h));
  if (whyHeads.length >= 2) add('template-headings', 1, `Template section headings: ${whyHeads.slice(0, 3).join(' | ')}. Name what the section holds.`);
  // H1
  const h = (h1 || '').trim();
  if (h) {
    const weightless = /^(build|ship|work|grow|scale|move|create|launch|do)\s+\w+(er)?\.\s+(build|ship|work|grow|scale|move|create|launch|do)\s+\w+(er)?\.?$/i.test(h)
      || /^the\s+(ai[- ]powered|all[- ]in[- ]one|modern|smart|ultimate|next[- ]gen\w*)\s+\w+(\s+\w+)?\s+for\s+(modern|today|every|all)/i.test(h)
      || /^(your|the)\s+(all[- ]in[- ]one|ultimate|smart)\s+/i.test(h)
      || /^(unlock|elevate|supercharge|transform|revolutioni[sz]e)\b/i.test(h);
    if (weightless) add('weightless-h1', 2, `H1 "${h.slice(0, 80)}" could belong to any product. Say what you sell and for whom (Julian Shapiro's litmus test).`);
  }
  // Buttons
  const labels = buttons.map(b => b.trim().toLowerCase());
  if (labels.includes('get started') && labels.includes('learn more')) add('generic-cta-pair', 1, '"Get Started" + "Learn More" pair. Name the action: verb + object ("Scan my site").');
  return flags;
}

/** Runs inside the page (Playwright evaluate). Must be self-contained. */
export function visualTellsInPage() {
  const vw = innerWidth, vh = innerHeight;
  const all = [...document.querySelectorAll('body *')];
  const vis = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const own = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
  const rgb = c => { const m = (c || '').match(/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[, /]+([\d.]+))?/); return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] } : null; };
  const hsl = c => { const r = c.r / 255, g = c.g / 255, b = c.b / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2; if (!d) return { h: 0, s: 0, l }; const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; return { h, s, l }; };
  const isPurple = c => { if (!c || c.a < 0.3) return false; const x = hsl(c); return x.h >= 240 && x.h <= 295 && x.s >= 0.35 && x.l > 0.2 && x.l < 0.85; };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c && c.a > 0.5) return c; } return { r: 255, g: 255, b: 255, a: 1 }; };
  const res = { samples: {} };
  const sample = (k, v) => { (res.samples[k] ||= []); if (res.samples[k].length < 3) res.samples[k].push(String(v).slice(0, 90)); };

  // Purple filled CTAs
  res.purpleCtas = 0;
  for (const el of document.querySelectorAll('a,button,[role=button],[class*=btn],[class*=button],[class*=cta]')) {
    if (!vis(el)) continue; const cs = getComputedStyle(el);
    const bg = rgb(cs.backgroundColor); const grad = (cs.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(rgb);
    if ((bg && bg.a >= 0.5 && isPurple(bg)) || grad.some(isPurple) || (isPurple(rgb(cs.color)) && !/^rgb\((0, 0, 238|85, 26, 139)\)/.test(cs.color) && el.closest('nav,header,footer') === null && el.tagName === 'A' && parseFloat(cs.fontSize) >= 15)) { res.purpleCtas++; sample('purple', el.innerText.trim() || el.className); }
  }
  // Coloured glow shadows
  res.glows = 0;
  for (const el of all) {
    const sh = getComputedStyle(el).boxShadow; if (!sh || sh === 'none') continue;
    const parts = sh.split(/,(?![^(]*\))/);
    if (parts.some(p => { const c = rgb(p); const nums = (p.replace(/rgba?\([^)]+\)/, '').match(/-?[\d.]+px/g) || []).map(parseFloat); const blur = nums[2] || 0; if (!c || c.a < 0.12 || blur < 15) return false; const x = hsl(c); return x.s > 0.35 && x.l > 0.2 && x.l < 0.9; })) { res.glows++; sample('glow', sh); }
  }
  // Accent stripe on card edges
  res.stripes = 0;
  for (const el of all) {
    if (/^(BLOCKQUOTE|HR|TABLE|TD|TH|TR|BUTTON|INPUT|FOOTER|LI|A)$/.test(el.tagName) || el.closest('blockquote,footer,nav')) continue;
    const r = el.getBoundingClientRect(); if (r.width < 120 || r.height < 60) continue;
    const cs = getComputedStyle(el); const L = parseFloat(cs.borderLeftWidth) || 0, T = parseFloat(cs.borderTopWidth) || 0, R = parseFloat(cs.borderRightWidth) || 0, B = parseFloat(cs.borderBottomWidth) || 0;
    const side = L >= 2 && L <= 10 && L > R + 1 && L > T + 1 ? cs.borderLeftColor : T >= 2 && T <= 10 && T > B + 1 && T > L + 1 && T > R + 1 ? cs.borderTopColor : null;
    if (side) { const c = rgb(side); if (c && c.a > 0.3 && hsl(c).s >= 0.25 && el.querySelector('h2,h3,h4,strong,p')) { res.stripes++; sample('stripe', own(el.querySelector('h2,h3,h4,strong,p')) || el.className); } }
  }
  // Glass panels
  res.glass = 0;
  for (const el of all) {
    const cs = getComputedStyle(el); const bf = cs.backdropFilter || cs.webkitBackdropFilter;
    if (!bf || bf === 'none' || !/blur/.test(bf) || el.closest('header,nav') || ['HEADER', 'NAV'].includes(el.tagName)) continue;
    const bg = rgb(cs.backgroundColor); const r = el.getBoundingClientRect();
    if (r.width > 120 && r.height > 60 && (!bg || bg.a < 0.85)) res.glass++;
  }
  // Floating pill nav
  const head = document.querySelector('header,nav,[role=banner]');
  res.floatingPillNav = false;
  {
    const tops = all.filter(e => { const p = getComputedStyle(e).position; return (p === 'fixed' || p === 'sticky') && e.querySelectorAll('a').length >= 3 && e.getBoundingClientRect().top < 60; }).slice(0, 10);
    for (const el of [...(head ? [head, ...head.querySelectorAll('*')].slice(0, 40) : []), ...tops]) {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      if ((cs.position === 'fixed' || cs.position === 'sticky') && r.width > vw * 0.5 && r.width < vw - 16 && r.top >= 6 && parseFloat(cs.borderRadius) >= 14) { res.floatingPillNav = true; break; }
    }
  }
  // Aurora blobs: big blurred absolutely positioned decor
  res.blobs = all.filter(el => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); const m = cs.filter.match(/blur\(([\d.]+)px\)/); return m && +m[1] >= 30 && r.width > 150 && r.height > 150 && /absolute|fixed/.test(cs.position) && !own(el); }).length;
  // Dot/line grid wallpaper in hero
  const heroEl = document.querySelector('h1')?.closest('section,header,main > div,div') || null;
  res.gridWallpaper = !!heroEl && [heroEl, ...heroEl.querySelectorAll('*')].slice(0, 60).some(el => /radial-gradient\([^)]*1px|linear-gradient\([^)]*1px[^)]*\)\s*,\s*linear-gradient/.test(getComputedStyle(el).backgroundImage) && /\d+px \d+px/.test(getComputedStyle(el).backgroundSize));
  // H1 font/colour mix
  const h1 = document.querySelector('h1'); res.h1Mix = false;
  if (h1) {
    const base = getComputedStyle(h1);
    for (const s of h1.querySelectorAll('span,em,i,strong,mark,b')) {
      const cs = getComputedStyle(s); if (!own(s)) continue;
      if (cs.fontFamily !== base.fontFamily || cs.fontStyle !== base.fontStyle || cs.color !== base.color || (cs.backgroundImage.includes('gradient') && /text/.test(cs.backgroundClip + cs.webkitBackgroundClip))) { res.h1Mix = true; sample('h1mix', own(s)); break; }
    }
  }
  // Hero badge: small pill just above the H1
  res.heroBadge = false;
  if (h1) {
    const hr = h1.getBoundingClientRect();
    for (const el of all) {
      const t = (el.innerText || '').trim(); if (!t || t.length > 50 || el.contains(h1) || el.querySelector('h1') || el.closest('nav,header,[role=banner]') || /fixed|sticky/.test(getComputedStyle(el).position)) continue;
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      if (r.bottom <= hr.top + 4 && hr.top - r.bottom < 56 && r.height < 44 && r.width < 420 && (parseFloat(cs.borderRadius) >= 10) && (rgb(cs.backgroundColor)?.a > 0.05 || parseFloat(cs.borderTopWidth) > 0)) { if (!/\b(20\d\d|v\d|\d+\.\d)/i.test(t)) { res.heroBadge = true; sample('badge', t); } break; }
    }
  }
  // Fonts
  const fam = el => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim();
  res.headingFont = h1 ? fam(h1) : null;
  const p = [...document.querySelectorAll('p')].find(vis); res.bodyFont = p ? fam(p) : null;
  // Middle-dot / em-dash meta chrome & mono micro-labels
  res.metaDots = 0; res.monoLabels = 0;
  for (const el of all) {
    const t = own(el); if (!t || t.length > 70 || !vis(el) || el.closest('footer')) continue;
    const cs = getComputedStyle(el); const fs = parseFloat(cs.fontSize);
    if (/\S\s[·•|]\s\S/.test(t) && fs <= 15 && (cs.textTransform === 'uppercase' || /monospace|mono/i.test(cs.fontFamily) || parseFloat(cs.letterSpacing) > 0.5)) { res.metaDots++; sample('meta', t); }
    if (/mono|courier|consolas|menlo/i.test(cs.fontFamily) && fs <= 13 && !el.closest('pre,code,kbd,samp,[class*=code],[class*=terminal]') && /[A-Za-z]{3}/.test(t)) res.monoLabels++;
  }
  // Decorative numbering 01 / 02 / 03
  const nums = all.filter(el => /^0[1-9](\s*[\/—–.-].*)?$/.test(own(el)) && vis(el)).length; res.zeroNumbers = nums;
  // Stat banner: row of ≥3 siblings each with a big number + short label
  res.statBanner = 0;
  for (const el of all) {
    const kids = [...el.children]; if (kids.length < 3 || kids.length > 5) continue;
    const ok = kids.filter(k => { const t = (k.innerText || '').trim(); const m = t.match(/^[$৳€£]?[\d.,]+\s*[%+KkMm×x★]?\+?\s*\n?.{0,30}$/s); if (!m) return false; const big = [...k.querySelectorAll('*'), k].some(e => parseFloat(getComputedStyle(e).fontSize) >= 28 && /\d/.test(own(e))); return big; });
    if (ok.length >= 3) { res.statBanner++; sample('stat', el.innerText.replace(/\s+/g, ' ').slice(0, 80)); }
  }
  // Floating chips over hero visual
  res.floatingChips = 0;
  if (heroEl) for (const el of heroEl.querySelectorAll('*')) { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); const t = (el.innerText || '').trim(); if (cs.position === 'absolute' && r.top < vh && r.width < 260 && r.height < 90 && /[+−-]?\d+%|★|\blive\b|streak|\+\d/i.test(t) && t.length < 40) { res.floatingChips++; sample('chip', t); } }
  // Placeholder image services / gradient initial avatars
  res.placeholderImgs = [...document.images].filter(i => /pravatar|picsum|placehold|placekitten|dummyimage|via\.placeholder|source\.unsplash|randomuser\.me|ui-avatars/i.test(i.currentSrc || i.src)).length;
  res.gradientAvatars = all.filter(el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width >= 24 && r.width <= 64 && Math.abs(r.width - r.height) < 2 && parseFloat(cs.borderRadius) >= r.width / 2 - 1 && cs.backgroundImage.includes('gradient') && /^[A-Z]{1,2}$/.test((el.innerText || '').trim()); }).length;
  // Fake dashboard numbers
  res.fakeDash = /\$12,345|\$1,234|total revenue\s*\$?\d|\+12\.5%|\$45,231/i.test(document.body.innerText) ? 1 : 0;
  // Uniform section rhythm
  const secs = [...document.querySelectorAll('main section, body > section')].filter(vis);
  const pads = secs.map(s => getComputedStyle(s).paddingTop);
  res.sections = secs.length;
  res.uniformPadding = secs.length >= 5 && new Set(pads).size === 1 && parseFloat(pads[0]) >= 48;
  // Card-kit: many cards with the same radius + same soft shadow
  const cardSig = {};
  for (const el of all) { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); if (r.width < 160 || r.height < 100 || cs.boxShadow === 'none' || parseFloat(cs.borderRadius) < 8) continue; const k = cs.borderRadius + '|' + cs.boxShadow; cardSig[k] = (cardSig[k] || 0) + 1; }
  res.cardKit = Math.max(0, ...Object.values(cardSig));
  // Section order (conveyor belt)
  const hText = [...document.querySelectorAll('h2,h3')].map(h => h.innerText.toLowerCase());
  const order = ['trusted|loved by|logos|used by', 'feature|everything you need', 'how it works|in \\d steps|three steps', 'testimonial|what (our )?(customers|users) say|loved by|wall of love', 'pricing|plans', 'faq|frequently asked', 'ready to|get started|start (your|today)'];
  res.conveyor = order.filter(re => hText.some(h => new RegExp(re).test(h))).length;
  // Perma-dark low-contrast body
  const bodyBg = bgOf(document.body); res.dark = lum(bodyBg) < 0.03;
  if (res.dark) { const ps = [...document.querySelectorAll('p')].filter(vis).slice(0, 30); const low = ps.filter(q => { const c = rgb(getComputedStyle(q).color); const b = bgOf(q); if (!c) return false; const L1 = lum(c), L2 = lum(b); return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05) < 7; }).length; res.darkLowContrast = ps.length ? low / ps.length : 0; }
  // Browser surfaces themed?
  const css = [...document.styleSheets].map(s => { try { return [...s.cssRules].map(r => r.cssText).join('\n'); } catch { return ''; } }).join('\n');
  const rootCs = getComputedStyle(document.documentElement); const hd = document.querySelector('h1,h2');
  const selBg = getComputedStyle(document.body, '::selection').backgroundColor;
  const unreadable = !css.trim(); // file:// stylesheets can't be read: fall back to computed styles, assume focus ok
  res.surfaces = {
    selection: /::selection/.test(css) || (!!selBg && !/^rgba?\(0, 0, 0, 0\)$/.test(selBg) && selBg !== 'rgb(0, 0, 0)' && selBg !== ''),
    focusVisible: /:focus-visible/.test(css) || unreadable,
    colorScheme: /color-scheme/.test(css) || !!document.querySelector('meta[name=color-scheme]') || (rootCs.colorScheme && rootCs.colorScheme !== 'normal'),
    textWrap: /text-wrap:\s*(balance|pretty)/.test(css) || (!!hd && /balance|pretty/.test(getComputedStyle(hd).textWrap || getComputedStyle(hd).textWrapStyle || '')),
  };
  // Builder leftovers
  res.builder = [/lovable|bolt\.new|v0\.dev|replit|framer|webflow|wix|base44/i.test(document.querySelector('meta[name=generator]')?.content || '') && 'generator meta',
    /^(vite \+ react|react app|my app|untitled)$/i.test(document.title.trim()) && `title "${document.title}"`,
    /made in framer|built with (lovable|bolt|v0|replit)|edit with lovable/i.test(document.body.innerText) && 'builder badge'].filter(Boolean);
  // Images without dimensions (CLS)
  res.imgNoDims = [...document.images].filter(i => !i.getAttribute('width') && !i.getAttribute('height') && !/aspect-ratio/.test(i.getAttribute('style') || '')).length;
  return res;
}

/** Turn page metrics into flags. */
export function scoreVisual(v, phone) {
  const flags = []; const add = (id, weight, msg) => flags.push({ id, weight, msg });
  const s = k => (v.samples[k] || []).join(' | ');
  if (v.purpleCtas >= 1) add('purple-accent', 2, `${v.purpleCtas} indigo/violet filled button(s)/link(s) (hue 240–295°): ${s('purple')}. Use the brand colour as a hex value unless purple IS the brand.`);
  if (v.glows >= 2) add('colored-glow', 2, `${v.glows} coloured glow shadows (blur ≥ 15px): neutral shadows or 1px borders instead.`);
  if (v.stripes >= 2) add('accent-stripe', 2, `${v.stripes} cards with a coloured stripe on the left/top edge (${s('stripe')}). Use a full border, a tint or a leading icon.`);
  if (v.glass >= 2) add('glass-panels', 1, `${v.glass} translucent blurred panels outside the nav. Solid surfaces; blur only where content scrolls under a bar.`);
  if (v.floatingPillNav) add('floating-pill-nav', 1, 'Detached floating pill navbar. A full-width bar or plain header reads more designed.');
  if (v.blobs >= 1) add('aurora-blobs', 2, `${v.blobs} big blurred decorative blob(s). Give the hero a real subject.`);
  if (v.gridWallpaper) add('grid-wallpaper', 0, 'Dot/line grid wallpaper behind the hero. Fine once if it means something (graph paper for a CAD tool).');
  if (v.h1Mix) add('h1-accent-phrase', 2, `H1 has a word/phrase in another font, style or colour ("${s('h1mix')}"). Plain H1; emphasis by words.`);
  if (v.heroBadge) add('hero-badge', 2, `Pill badge above the H1 ("${s('badge')}"). Delete it, or make it a dated release link.`);
  const tmplFonts = /space grotesk|instrument serif|fraunces|geist|syne|sora|bricolage|young serif|dm sans|plus jakarta|outfit|manrope/i;
  const fonts = [v.headingFont, v.bodyFont].filter(Boolean);
  if (fonts.some(f => tmplFonts.test(f))) add('templated-font', 1, `Font often seen on generated sites: ${fonts.filter(f => tmplFonts.test(f)).join(', ')}. Fine with a written reason in DESIGN.md (typography.md §1).`);
  if (v.headingFont && v.bodyFont && /^inter$/i.test(v.headingFont) && /^inter$/i.test(v.bodyFont)) add('inter-everything', 1, 'Inter for headings and body. Give the display text its own voice or set a strong scale.');
  if (v.metaDots >= 1) add('meta-dot-chrome', v.metaDots >= 2 ? 2 : 1, `Template chrome "A · B · C" labels (${s('meta')}). Write plain labels that add information.`);
  if (v.monoLabels >= 4) add('mono-costume', 1, `${v.monoLabels} small monospace labels outside code. Mono is for code and data.`);
  if (v.zeroNumbers >= 3) add('decorative-numbering', 1, `${v.zeroNumbers} "01/02/03" markers. Number only a real sequence the user follows.`);
  if (v.statBanner) add('stat-banner', 2, `Stat banner row (${s('stat')}). Real, sourced numbers inside the sentence they prove, or none.`);
  if (v.floatingChips >= 2) add('floating-chips', 2, `${v.floatingChips} floating metric chips on the hero (${s('chip')}). Real annotations only.`);
  if (v.placeholderImgs) add('placeholder-images', 2, `${v.placeholderImgs} image(s) from placeholder services (pravatar/picsum/unsplash source…). Real or labelled assets.`);
  if (v.gradientAvatars >= 2) add('gradient-avatars', 2, `${v.gradientAvatars} gradient initial-letter avatars (no real person behind them).`);
  if (v.fakeDash) add('fake-dashboard', 1, 'Stock dashboard numbers ($12,345 / +12.5%). Mock the product\'s own objects with labelled sample data.');
  if (v.uniformPadding) add('uniform-rhythm', 1, `All ${v.sections} sections share the same padding. Vary spacing: tight groups, generous separations.`);
  if (v.cardKit >= 8) add('card-kit', 1, `${v.cardKit} boxes with the identical radius + soft shadow (the "SaaS card kit"). Mix surfaces: rows, tables, product frames, plain text.`);
  if (v.conveyor >= 6) add('conveyor-belt', 1, `Stock section order (${v.conveyor}/7 of logos→features→how it works→testimonials→pricing→FAQ→CTA). Order by this buyer's questions.`);
  if (v.dark && v.darkLowContrast > 0.5) add('perma-dark-grey', 1, 'Dark page with mid-grey body text (< 7:1 on most paragraphs). Lift body text contrast; choose dark from the use scene.');
  if (v.builder.length) add('builder-leftovers', 2, `Builder leftovers: ${v.builder.join(', ')}.`);
  const missing = Object.entries(v.surfaces).filter(([, ok]) => !ok).map(([k]) => k);
  if (missing.length >= 3) add('unthemed-surfaces', 0, `Browser surfaces left at defaults: ${missing.join(', ')} (craft.md §3).`);
  if (v.imgNoDims >= 2) add('img-no-dimensions', 0, `${v.imgNoDims} <img> without width/height (layout shift risk).`);
  if (phone && phone.floatingChips >= 2 && !v.floatingChips) add('floating-chips', 1, 'Floating chips on the phone hero.');
  return flags;
}

/** Static (source text) approximations of the visual tells. */
export function staticVisual(text) {
  const flags = []; const add = (id, weight, msg) => flags.push({ id, weight, msg });
  const n = re => (text.match(re) || []).length;
  const purple = n(/\b(bg|from|via|to|text|border|ring)-(indigo|violet|purple|fuchsia)-[3-7]00\b|#(6366f1|4f46e5|7c3aed|8b5cf6|a855f7|9333ea|6d28d9|a78bfa|c084fc|818cf8)\b/gi);
  if (purple >= 2) add('purple-accent', 2, `${purple} indigo/violet utility classes or hex values. Use the brand colour unless purple IS the brand.`);
  const glow = n(/shadow-(indigo|violet|purple|fuchsia|blue|cyan|emerald|pink)-\d{3}|box-shadow:[^;]*0\s+0\s+(1[5-9]|[2-9]\d)px\s+(rgba?\((?!0,\s*0,\s*0)|#(?!000))/gi);
  if (glow >= 2) add('colored-glow', 2, `${glow} coloured glow shadows. Neutral shadows or borders.`);
  const stripe = n(/\bborder-l-[2-8]\b[^"']*\bborder-(?!gray|slate|zinc|neutral|stone)[a-z]+-\d{3}|border-left:\s*[2-8]px\s+solid\s+(?!#?(e5e5e5|ddd|ccc|eee))/gi);
  if (stripe >= 2) add('accent-stripe', 2, `${stripe} coloured left-edge stripes on cards.`);
  const blob = n(/\bblur-(2xl|3xl)\b|filter:\s*blur\((3\d|[4-9]\d|\d{3})px\)/gi);
  if (blob >= 1) add('aurora-blobs', 2, `${blob} heavy blur decor (blur-3xl / blur(≥30px)). Give the hero a real subject.`);
  const fonts = [...new Set((text.match(/space grotesk|instrument serif|fraunces|geist|syne|bricolage grotesque|young serif|plus jakarta sans|\bsora\b/gi) || []).map(s => s.toLowerCase()))];
  if (fonts.length) add('templated-font', 1, `Fonts often seen on generated sites: ${fonts.join(', ')}. Keep only with a written reason (typography.md §1).`);
  if (n(/[A-Z]{2,}[^<\n]{0,20}\s·\s[A-Z]{2,}/g) >= 1 || n(/>\s*[^<]{2,25}\s·\s[^<]{2,25}\s·\s[^<]{2,25}\s*</g) >= 2) add('meta-dot-chrome', 1, 'Middle-dot meta strings ("A · B · C"). Plain labels that add information.');
  if (n(/>\s*0[1-9]\s*(<|[\/—–.])/g) >= 3) add('decorative-numbering', 1, '"01/02/03" markers. Number only a real sequence.');
  if (n(/pravatar\.cc|picsum\.photos|placehold\.co|via\.placeholder|source\.unsplash\.com|randomuser\.me|ui-avatars\.com/gi)) add('placeholder-images', 2, 'Placeholder image services in the source.');
  const glass = n(/backdrop-blur(-\w+)?\b|backdrop-filter:\s*blur/gi);
  if (glass >= 4) add('glass-panels', 1, `${glass} backdrop-blur uses. Blur only the nav bar, if anything.`);
  if (/<meta[^>]+name=["']generator["'][^>]+(lovable|bolt|v0|replit|framer|wix|base44)/i.test(text) || /<title>\s*(vite \+ react|react app|my app)\s*<\/title>/i.test(text)) add('builder-leftovers', 2, 'Builder leftovers (generator meta or default title).');
  if (n(/\$12,345|\$45,231|total revenue[^<]{0,10}\$\d/gi)) add('fake-dashboard', 1, 'Stock dashboard numbers. Use the product\'s own objects, labelled sample data.');
  return flags;
}

/** Extract headings / buttons / h1 from raw HTML for static mode. */
export function htmlParts(html) {
  const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const grab = re => [...html.matchAll(re)].map(m => strip(m[1]));
  return { headings: grab(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi), buttons: grab(/<(?:a|button)[^>]*>([\s\S]*?)<\/(?:a|button)>/gi).filter(t => t.length < 40), h1: grab(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)[0] || '' };
}

/** Page weight + Core Web Vitals lab numbers (runs in page). */
export function perfInPage() {
  return new Promise(resolve => {
    const out = { lcp: null, cls: 0 };
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) out.lcp = Math.round(e.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch {}
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) out.cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch {}
    setTimeout(() => {
      const res = performance.getEntriesByType('resource');
      const nav = performance.getEntriesByType('navigation')[0];
      const size = e => e.transferSize || e.encodedBodySize || 0;
      const by = t => res.filter(e => t(e)).reduce((a, e) => a + size(e), 0);
      out.measured = res.some(e => size(e) > 0) || (nav && size(nav) > 0);
      out.totalKB = Math.round((by(() => true) + (nav ? size(nav) : 0)) / 1024);
      out.jsKB = Math.round(by(e => e.initiatorType === 'script' || /\.m?js(\?|$)/.test(e.name)) / 1024);
      out.cssKB = Math.round(by(e => /\.css(\?|$)/.test(e.name) || (e.initiatorType === 'link' && /css/.test(e.name))) / 1024);
      out.fontFiles = res.filter(e => /\.(woff2?|ttf|otf)(\?|$)/.test(e.name) || /fonts\.gstatic/.test(e.name)).length;
      out.imgKB = Math.round(by(e => e.initiatorType === 'img' || /\.(png|jpe?g|webp|avif|gif|svg)(\?|$)/.test(e.name)) / 1024);
      out.thirdParty = [...new Set(res.map(e => { try { return new URL(e.name).host; } catch { return ''; } }).filter(h => h && h !== location.host && !/fonts\.(googleapis|gstatic)\.com/.test(h)))].slice(0, 8);
      out.cls = Math.round(out.cls * 1000) / 1000;
      resolve(out);
    }, 1200);
  });
}

/** House budgets (references/a11y-perf-seo.md §Budgets). */
export function scorePerf(p) {
  const flags = []; const add = (id, weight, msg) => flags.push({ id, weight, msg });
  if (!p) return flags;
  if (p.lcp && p.lcp > 2500) add('lcp-slow', 1, `Lab LCP ${p.lcp} ms on this machine (budget ≤ 2500 ms; field p75 is what Google uses).`);
  if (p.cls > 0.1) add('cls-high', 1, `Layout shift ${p.cls} (budget ≤ 0.1). Size images/embeds, reserve space, use font metric overrides.`);
  if (p.measured) {
    if (p.totalKB > 500) add('page-weight', 1, `First load ~${p.totalKB} KB (budget ≤ 500 KB for a marketing page).`);
    if (p.jsKB > 100) add('js-weight', 1, `~${p.jsKB} KB of JavaScript (budget ≤ 100 KB; a static page needs ≤ 30 KB).`);
  }
  if (p.fontFiles > 4) add('font-files', 0, `${p.fontFiles} font files (budget ≤ 4; subset, variable fonts, 2 families).`);
  if (p.thirdParty?.length > 3) add('third-party', 0, `${p.thirdParty.length} third-party hosts: ${p.thirdParty.join(', ')}.`);
  return flags;
}

/** Krebs-style distinct-tell tier: 0–1 low, 2–3 medium, 4+ high. */
export const tellTier = n => (n >= 4 ? 'high' : n >= 2 ? 'medium' : 'low');
