// Web floor + "alive" layer checks (v3.1). Shared by lint-slop.mjs (static + browser).
// Why: pass 7 (Dec 2026) read 61 top skills. unslop-anything, taste-skill, hallmark and the a11y skills all gate on a
// "web floor" (real controls, visible focus, zoom on, labelled fields) that our lint did not measure, and the second-wave
// "tasteful default" (icon tiles, pulsing status dots, sparkle icons, a subtitle under every heading) was only partly
// covered. The other failure ("anti-slop slop", cinematic-ui's term) is the opposite: a page so stripped that it feels
// dead: no hover or press states, no pictures, only words. These checks measure both. Our own code; ideas credited in
// references/hand-made.md. Every check is a FLAG with evidence, not a verdict.

/** Runs in the page (Playwright page.evaluate). */
export function floorInPage() {
  const vw = innerWidth, vh = innerHeight;
  const vis = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const out = {};
  // CSS text from readable sheets (file:// sheets may be unreadable: then the CSS checks are skipped, never guessed).
  let css = '', unreadable = 0, hoverRules = 0, hoverGated = 0, activeRules = 0, focusVisibleRules = 0, selectionRule = false, outlineKilled = 0;
  const walk = (rules, inHoverMedia) => {
    for (const r of rules) {
      if (r.cssRules && r.media) { walk(r.cssRules, inHoverMedia || /hover\s*:\s*hover/.test(r.media.mediaText)); continue; }
      if (r.cssRules && !r.selectorText) { walk(r.cssRules, inHoverMedia); continue; }
      const sel = r.selectorText || ''; const body = r.style ? r.style.cssText : '';
      if (/:hover/.test(sel)) { hoverRules++; if (inHoverMedia) hoverGated++; }
      if (/:active/.test(sel)) activeRules++;
      if (/:focus-visible/.test(sel)) focusVisibleRules++;
      if (/::selection/.test(sel)) selectionRule = true;
      if (/outline(-style)?\s*:\s*(none|0)\b/.test(body) && /(:focus|^\s*\*|\bbutton\b|\ba\b|\binput\b)/.test(sel) && !/:focus-visible/.test(sel)) outlineKilled++;
      css += sel + '{' + body + '}\n';
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, false); } catch { unreadable++; } }
  out.cssReadable = css.length > 0;
  out.css = { hoverRules, hoverGated, activeRules, focusVisibleRules, selectionRule, outlineKilled, unreadable };
  // Zoom
  const vp = document.querySelector('meta[name=viewport]');
  const vpc = (vp && vp.content || '').toLowerCase().replace(/\s/g, '');
  out.zoomDisabled = /user-scalable=(no|0)/.test(vpc) || /maximum-scale=(1(\.0)?|0?\.\d+)(,|$)/.test(vpc);
  // Real controls: clickable non-controls
  const SEM = /^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY|LABEL|OPTION|DETAILS|VIDEO|AUDIO)$/;
  const clickable = [...document.querySelectorAll('body *')].filter(el => {
    if (SEM.test(el.tagName) || el.closest('a,button,label,summary,[role=button],[role=link],[role=tab],[role=menuitem],[aria-hidden=true],[inert]')) return false;
    if (el.hasAttribute('tabindex') || el.querySelector('a[href],button,input,select,textarea,label,summary')) return false;
    if (el.hasAttribute('onclick')) return true;
    const cs = getComputedStyle(el);
    if (cs.cursor !== 'pointer' || !vis(el)) return false;
    const p = el.parentElement; return !(p && getComputedStyle(p).cursor === 'pointer');
  });
  out.clickableDivs = clickable.length;
  out.clickableSamples = clickable.slice(0, 4).map(e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : ''));
  // Labelled fields
  const fields = [...document.querySelectorAll('input,textarea,select')].filter(i => !/^(hidden|submit|button|reset|image|checkbox|radio)$/i.test(i.type || '') && vis(i));
  out.unlabelled = fields.filter(i => {
    if (i.getAttribute('aria-label') || i.getAttribute('aria-labelledby') || i.closest('label')) return false;
    if (i.id && document.querySelector(`label[for="${CSS.escape(i.id)}"]`)) return false;
    return true;
  }).length;
  // Interactive elements that need states
  const controls = [...document.querySelectorAll('a[href],button,[role=button]')].filter(vis);
  out.controls = controls.length;
  // Sparkle icons
  out.sparkle = (document.body.innerText.match(/✨|✦|❇/g) || []).length + document.querySelectorAll('[class*=sparkle i],[data-lucide=sparkles],svg.lucide-sparkles,[class*=lucide-sparkles]').length;
  // Icon tiles: small square tinted boxes holding one icon, repeated (the 2026 "tasteful default").
  const tiles = [...document.querySelectorAll('body *')].filter(el => {
    if (el.closest('nav,footer,a,button')) return false;
    const r = el.getBoundingClientRect(); if (r.width < 28 || r.width > 72 || Math.abs(r.width - r.height) > 4) return false;
    const cs = getComputedStyle(el); const bg = cs.backgroundColor; const tinted = bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
    if (!tinted || parseFloat(cs.borderTopLeftRadius) < 6) return false;
    const kids = [...el.children]; if (kids.length !== 1 && !(kids.length === 0 && /\p{Extended_Pictographic}/u.test(el.textContent))) return false;
    return kids.length === 0 || /^(svg|i|img|span)$/i.test(kids[0].tagName);
  });
  const sizes = {}; for (const t of tiles) { const k = Math.round(t.getBoundingClientRect().width / 4) * 4; sizes[k] = (sizes[k] || 0) + 1; }
  out.iconTiles = Math.max(0, ...Object.values(sizes));
  // Pulsing status dots outside product mocks
  out.statusDots = [...document.querySelectorAll('body *')].filter(el => {
    if (el.closest('[aria-hidden=true],[data-mock],[data-demo]')) return false;
    const r = el.getBoundingClientRect(); if (r.width < 4 || r.width > 14 || Math.abs(r.width - r.height) > 2) return false;
    const cs = getComputedStyle(el); if (parseFloat(cs.borderTopLeftRadius) < r.width / 2 - 1) return false;
    return cs.animationName && cs.animationName !== 'none';
  }).length;
  // Subtitle reflex: (almost) every section heading has a short line right under it.
  const h2s = [...document.querySelectorAll('main h2, section h2, h2')].filter(vis);
  const subbed = h2s.filter(h => { const n = h.nextElementSibling; return n && n.tagName === 'P' && n.innerText.trim().split(/\s+/).length <= 28; });
  out.h2 = h2s.length; out.subtitled = subbed.length;
  // Heading order
  let prev = 0, skips = 0; for (const h of document.querySelectorAll('h1,h2,h3,h4,h5,h6')) { const l = +h.tagName[1]; if (prev && l > prev + 1) skips++; prev = l; }
  out.headingSkips = skips;
  // Nested radius: an inner box rounder than the box around it (outer radius should be inner + padding).
  let radiusBad = 0;
  for (const el of document.querySelectorAll('body *')) {
    const p = el.parentElement; if (!p || !vis(el)) continue;
    const ce = getComputedStyle(el), cp = getComputedStyle(p);
    const rc = parseFloat(ce.borderTopLeftRadius), rp = parseFloat(cp.borderTopLeftRadius), pad = parseFloat(cp.paddingTop);
    const boxed = cs => (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.borderTopStyle !== 'none' || cs.boxShadow !== 'none');
    if (rp >= 8 && rc > 0 && pad >= 4 && pad <= 24 && boxed(ce) && boxed(cp) && rc >= rp) radiusBad++;
  }
  out.radiusBad = radiusBad;
  // Pictures across the whole page (real media or a declared focal / product frame), excluding logos and icons.
  const media = [...document.querySelectorAll('img,picture,video,canvas,svg,iframe,[data-focal],figure,[role=img]')].filter(el => {
    if (!vis(el) || el.closest('nav,footer,a,button')) return false; const r = el.getBoundingClientRect(); return r.width * r.height >= vw * vh * 0.06;
  });
  out.bigVisuals = media.length;
  out.screens = +(document.documentElement.scrollHeight / vh).toFixed(1);
  return out;
}

/** Browser findings → flags. Weight 3 = BAN-tier floor (never ships), 2 = strong tell, 1 = tell, 0 = note. */
export function scoreFloor(f) {
  const flags = []; if (!f) return { flags, finish: [] };
  const add = (id, weight, msg) => flags.push({ id, weight, msg });
  const finish = [];
  if (f.zoomDisabled) add('zoom-disabled', 3, 'The viewport meta turns zoom off (user-scalable=no / maximum-scale=1). People with low vision cannot enlarge the page. Remove it (references/hand-made.md §Floor).');
  if (f.cssReadable && f.css.outlineKilled && !f.css.focusVisibleRules) add('focus-removed', 3, `Focus outlines removed (${f.css.outlineKilled} rule(s)) with no :focus-visible style in their place. Keyboard users get lost. Add a visible ring in the palette.`);
  if (f.clickableDivs) add('clickable-div', 3, `${f.clickableDivs} clickable element(s) that are not links or buttons (${f.clickableSamples.join(', ')}). Keyboards and screen readers cannot reach them. Use <a href> to go somewhere, <button> to do something.`);
  if (f.unlabelled) add('placeholder-label', 3, `${f.unlabelled} form field(s) without a label (a placeholder is not a label). Add a visible <label>.`);
  if (f.sparkle) add('sparkle-icon', 3, `${f.sparkle} sparkle icon(s) (✨ / lucide sparkles): the most recognised "AI feature" mark. Name what the feature does instead.`);
  if (f.iconTiles >= 3) add('icon-tiles', 2, `${f.iconTiles} same-size tinted squares each holding one icon: the 2026 "tasteful default" feature row. Drop the tiles; let a real picture, a number that matters or the text carry each item.`);
  if (f.statusDots) add('status-dot', 1, `${f.statusDots} pulsing dot(s) outside a product mock. A live dot must mean something live; otherwise remove it.`);
  if (f.h2 >= 4 && f.subtitled / f.h2 >= 0.85) add('subtitle-reflex', 1, `${f.subtitled}/${f.h2} section headings have a one-line subtitle under them. Keep a subtitle only where it adds a fact the heading lacks.`);
  if (f.radiusBad >= 3) add('radius-nesting', 0, `${f.radiusBad} inner boxes as round as (or rounder than) the box around them. Outer radius = inner radius + padding.`);
  if (f.cssReadable && f.controls >= 3 && f.css.hoverRules === 0) add('no-hover-states', 2, `${f.controls} links/buttons but no :hover style anywhere. The page feels dead under the mouse. Give links, buttons and linked cards a designed hover, press (:active) and focus state (references/hand-made.md §Alive).`);
  else if (f.cssReadable && f.controls >= 3 && f.css.activeRules === 0) add('no-press-state', 0, 'No :active (pressed) style. A button that answers the press (a 1–2px move or a darker fill) feels made.');
  if (f.screens >= 3 && f.bigVisuals === 0) add('word-wall', 2, `${f.screens} screens of page and not one real picture, product frame or diagram. Avoiding slop left it empty ("anti-slop slop"). Add the product, the work, a real photo or a diagram (references/hand-made.md §Pictures).`);
  if (f.cssReadable && f.css.hoverRules >= 3 && f.css.hoverGated === 0) finish.push('hover styles are not wrapped in @media (hover: hover): on phones a tapped card can stay stuck in its hover look');
  if (f.headingSkips) finish.push(`${f.headingSkips} heading level skip(s) (e.g. h2 → h4): screen readers use the outline`);
  return { flags, finish };
}

/** Static (no browser) floor checks on source text. */
export function staticFloor(text, html) {
  const flags = []; const add = (id, weight, msg) => flags.push({ id, weight, msg });
  const t = text || '', h = html || '';
  if (/<meta[^>]+name=["']viewport["'][^>]+(user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b)/i.test(h)) add('zoom-disabled', 3, 'The viewport meta turns zoom off. Remove user-scalable=no / maximum-scale=1.');
  if (/outline\s*:\s*(none|0)\b/i.test(t) && !/:focus-visible/.test(t)) add('focus-removed', 3, 'outline: none with no :focus-visible style anywhere. Add a visible focus ring.');
  const divClicks = (h.match(/<(div|span|li|article|section|img|p|td|tr)\b[^>]*\sonclick=/gi) || []).length;
  if (divClicks) add('clickable-div', 3, `${divClicks} element(s) with onclick that are not links or buttons. Use <a href> or <button>.`);
  const labels = (h.match(/<label\b/gi) || []).length + (h.match(/aria-label(ledby)?=/gi) || []).length;
  const fields = (h.match(/<(input|textarea)\b(?![^>]*type=["']?(hidden|submit|button|checkbox|radio))[^>]*>/gi) || []).length;
  if (fields > labels) add('placeholder-label', 3, `${fields} form field(s) but only ${labels} label(s). A placeholder is not a label.`);
  const sparkle = (t.match(/✨|lucide-sparkles|data-lucide=["']sparkles|class=["'][^"']*sparkle/gi) || []).length;
  if (sparkle) add('sparkle-icon', 3, `${sparkle} sparkle icon(s). Name what the feature does instead.`);
  const controls = (h.match(/<(a\s[^>]*href|button)\b/gi) || []).length;
  if (controls >= 3 && /<style|\.css/i.test(t) && !/:hover|hover:/.test(t)) add('no-hover-states', 2, `${controls} links/buttons but no hover style in the source. Give them designed hover, press and focus states.`);
  return flags;
}
