#!/usr/bin/env node
// Deterministic "AI-look" and finish checks for a rendered page.
// Reports FLAGS, not verdicts: well-designed human sites trip single signals too.
// Weights come from a Nov 2026 review of 68 AI-built vs 20 human-built SaaS sites
// (see references/slop-tells.md). Combinations matter more than any one flag.
//
// Usage:
//   node scripts/lint-slop.mjs <url | file.html | folder> [--json] [--strict]
//   node scripts/lint-slop.mjs <file.html | folder> --static     (no browser; source-text checks only)
// Exit: 0 = ran (flags or not) · 1 = page failed to load · 3 = Playwright missing
//       --strict: also exit 4 if open placeholders, a "high" AI-look level, or any unwaived BAN-tier tell remain.
// Waivers: .unslopsite/waivers.json  {"flag-id": "reason the brief asked for it"}  (in the cwd or the target folder).
// v2.0: second-wave tells (scripts/_tells.mjs), copy tells, page-weight budgets, distinct-tell tier (Krebs: 4+ = high).
// v3.1: web floor + alive layer (scripts/_floor.mjs): zoom-disabled, focus-removed, clickable-div, placeholder-label,
//       sparkle-icon (BAN), icon-tiles, status-dot, subtitle-reflex, no-hover-states, word-wall; botsplaining, staccato.
// v2.1: premium-craft checks (scripts/_craft.mjs): small-focal, thin-focal, pale-on-pale, flat-hierarchy, poster-h1, brief-leak.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, launch, toUrl, parseArgs, settle, INSTALL_HINT } from './_lib.mjs';
import { FILLER, PLACEHOLDER_RE, PROOF_RE } from './_tells.mjs';
import { BANS, FLOOR, copyTells, visualTellsInPage, scoreVisual, staticVisual, htmlParts, perfInPage, scorePerf, tellTier } from './_tells.mjs';
import { craftInPage, scoreCraft, briefLeak } from './_craft.mjs';
import { floorInPage, scoreFloor, staticFloor } from './_floor.mjs';

const args = parseArgs(process.argv.slice(2), ['json', 'strict', 'static', 'help']);
if (args.help || !args._.length) {
  console.log('Usage: node scripts/lint-slop.mjs <url|file.html|folder> [--json] [--strict] [--static]');
  process.exit(args.help ? 0 : 2);
}


// --------------------------------------------------------------------------------------------
// Static mode: read source files, no browser.
// --------------------------------------------------------------------------------------------
function staticLint(target) {
  const files = [];
  const walk = p => {
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      for (const f of fs.readdirSync(p)) if (!['node_modules', '.git', '.unslopsite', 'dist', 'build', '.next'].includes(f)) walk(path.join(p, f));
    } else if (/\.(html?|css|jsx?|tsx?|vue|svelte|astro|mdx?)$/i.test(p)) files.push(p);
  };
  walk(path.resolve(target));
  const all = files.map(f => [f, fs.readFileSync(f, 'utf8')]);
  // Linked local stylesheets outside the folder (e.g. a shared tokens.css) are part of the page too.
  for (const [f, src] of all.filter(([f]) => /\.html?$/i.test(f))) {
    for (const m of src.matchAll(/<link[^>]+rel=["']?stylesheet["']?[^>]*href=["']([^"'#?]+\.css)["']|<link[^>]+href=["']([^"'#?]+\.css)["'][^>]*rel=["']?stylesheet/gi)) {
      const href = m[1] || m[2]; if (/^(https?:)?\/\//i.test(href)) continue;
      const p = path.resolve(path.dirname(f), href);
      if (fs.existsSync(p) && !all.some(([x]) => x === p)) all.push([p, fs.readFileSync(p, 'utf8')]);
    }
  }
  const text = all.map(([, s]) => s).join('\n');
  const html = all.filter(([f]) => /\.html?$/i.test(f)).map(([, s]) => s).join('\n');
  const strip = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ');
  const visible = strip(html || text);
  const count = re => (text.match(re) || []).length;
  const flags = [];
  const add = (id, weight, msg) => flags.push({ id, weight, msg });
  // Eyebrow labels: CSS classes that are uppercase + letter-spaced, counted where used; plus Tailwind "uppercase tracking-wide*".
  const eyebrowClasses = new Set();
  for (const m of text.matchAll(/\.([a-z][\w-]*)\s*\{[^}]*\}/gi)) if (/text-transform\s*:\s*uppercase/i.test(m[0]) && /letter-spacing\s*:\s*(0?\.[1-9]|[1-9])/i.test(m[0])) eyebrowClasses.add(m[1]);
  let upperTracked = 0;
  for (const c of eyebrowClasses) upperTracked += (text.match(new RegExp(`class(Name)?=["'][^"']*\\b${c}\\b`, 'g')) || []).length;
  upperTracked += count(/class(Name)?=["'][^"']*\buppercase\b[^"']*\btracking-(wide|wider|widest)\b|class(Name)?=["'][^"']*\btracking-(wide|wider|widest)\b[^"']*\buppercase\b/g);
  if (upperTracked >= 5) add('eyebrow-stacking', 3, `${upperTracked} uppercase letter-spaced labels in the markup. Seen on 34/68 AI-built vs 3/20 human-built sites. Keep 0–2.`);
  else if (upperTracked >= 3) add('eyebrows', 1, `${upperTracked} uppercase letter-spaced labels. Fine up to 2.`);
  const gradText = count(/background-clip\s*:\s*text|bg-clip-text/gi);
  if (gradText) add('gradient-text', 1, `${gradText} gradient-clipped text rule(s). Fine once as a brand moment; not on headlines by default.`);
  const emoji = (visible.match(/\p{Extended_Pictographic}/gu) || []).filter(e => !/[©®™✓✔★☆\u2190-\u21FF\u2934\u2935\u27A1\u2B05-\u2B07]/.test(e)).length;
  if (emoji >= 3) add('emoji-icons', 1, `${emoji} emoji in page text. Use one icon set instead of emoji as icons.`);
  // Motion (source-level)
  const hasMotion = /@keyframes|transition\s*:|animation\s*:|\.animate\(|gsap|framer-motion|motion\/react|data-aos/i.test(text);
  if (hasMotion && !/prefers-reduced-motion|useReducedMotion|reducedMotion/i.test(text)) add('no-reduced-motion', 1, 'Animations but no prefers-reduced-motion handling (references/motion.md §6).');
  const aos = count(/data-aos=|data-sal=|class(Name)?=["'][^"']*\b(wow|animate__animated)\b/gi);
  const inviewCount = count(/whileInView|<[a-z][^>]*\sdata-(reveal|scroll-reveal)[\s=>]/gi);
  const sectionCount = count(/<section[\s>]/gi);
  if (aos >= 6 || (sectionCount >= 4 && inviewCount >= sectionCount * 0.8)) add('reveal-everything', 2, `Scroll reveal on (almost) every section (${aos || inviewCount} reveal markers, ${sectionCount} sections). Reveal 1–3 groups; leave ≥ 1/3 still.`);
  if (/class(Name)?=["'][^"']*\b(pre-?loader|page-?loader|splash-screen|loading-screen)\b|id=["'](pre-?loader|splash)/i.test(text)) add('preloader', 2, 'A preloader / splash screen. Remove it.');
  if (/typed\.js|typewriter-effect|new Typed\(|<h1[^>]*class=["'][^"']*typewriter/i.test(text)) add('hero-motion', 2, 'Typewriter effect on the hero. Keep the H1 visible at first paint.');
  const transAll = count(/transition\s*:\s*all\b|\btransition-all\b/g);
  const slowDur = count(/transition[^;{}]*\b(0?\.(8|9)\d*s|[1-9](\.\d+)?s|[89]\d\ds*ms|[1-9]\d{3}ms)\b|duration-(700|1000)\b/g);
  if (transAll >= 5) add('costly-transitions', 0, `${transAll} "transition: all". Name the properties; animate transform/opacity.`);
  if (slowDur >= 2) add('slow-ui-motion', 1, `${slowDur} transitions of ~800ms or longer. UI feedback is 120–240ms; entrances ≤ 700ms.`);
  if (count(/(transition(-property)?\s*:[^;{}]*\b(width|height|top|left|margin|padding)\b)/g) >= 3) add('layout-animation', 0, 'Transitions on layout properties (width/height/top/margin/padding). Use transform/opacity.');
  const proof = [...new Set((visible.match(PROOF_RE) || []).map(s => s.trim()))];
  if (proof.length) add('unsourced-proof', 3, `Proof-style claims, check each is real and sourced: ${proof.slice(0, 5).join(' | ')}`);
  const fill = FILLER.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(visible));
  const placeholders = [...new Set((text.match(PLACEHOLDER_RE) || []).map(s => s.trim()))];
  const finish = [];
  if (html) {
    if (!/<title>[^<]{3,}<\/title>/i.test(html)) finish.push('missing <title>');
    if (!/<meta[^>]+name=["']description["']/i.test(html)) finish.push('missing meta description');
    if (!/<link[^>]+rel=["'][^"']*icon/i.test(html)) finish.push('missing favicon <link>');
    if (!/property=["']og:image["']/i.test(html)) finish.push('missing og:image (social preview)');
    if (!/<html[^>]+lang=/i.test(html)) finish.push('missing <html lang>');
    if (!/name=["']viewport["']/i.test(html)) finish.push('missing viewport meta');
    const h1s = (html.match(/<h1[\s>]/gi) || []).length; if (h1s !== 1) finish.push(`${h1s} <h1> tags (want exactly 1 per page)`);
    const noAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/gi) || []).length; if (noAlt) finish.push(`${noAlt} <img> without alt`);
  }
  const parts = htmlParts(html || '');
  for (const f of [...staticVisual(text), ...staticFloor(text, html), ...copyTells(visible, parts.headings, parts.buttons, parts.h1), ...briefLeak(visible)]) if (!flags.some(x => x.id === f.id)) flags.push(f);
  return { mode: 'static', files: files.length, flags, filler: fill, placeholders, finish, h1: parts.h1 };
}

// --------------------------------------------------------------------------------------------
// Browser mode: computed styles at 1440 and 390.
// --------------------------------------------------------------------------------------------
function pageChecks({ FILLER, PLACEHOLDER_SRC, PROOF_SRC }) {
  const vw = innerWidth, vh = innerHeight;
  const all = [...document.querySelectorAll('body *')];
  const visibleEl = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const ownText = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
  const bodyText = document.body ? document.body.innerText : '';
  const res = {};

  // Eyebrows: small, uppercase (styled or literal), letter-spaced labels.
  const eyebrows = all.filter(el => {
    const t = ownText(el); if (t.length < 3 || t.length > 60 || !visibleEl(el)) return false;
    const cs = getComputedStyle(el); const fs = parseFloat(cs.fontSize); const ls = parseFloat(cs.letterSpacing) || 0;
    const upper = cs.textTransform === 'uppercase' || (/[A-Z]{3}/.test(t) && t === t.toUpperCase());
    return upper && fs <= 14.5 && ls >= 0.5 && !el.closest('nav,header,footer,button,a');
  });
  res.eyebrows = eyebrows.length;
  res.eyebrowSamples = eyebrows.slice(0, 6).map(e => ownText(e).slice(0, 30));

  // Gradient text + purple hues.
  const hue = c => { const m = c.match(/rgba?\((\d+)[, ]+(\d+)[, ]+(\d+)/); if (!m) return null; const [r, g, b] = [m[1] / 255, m[2] / 255, m[3] / 255];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (d < 0.15) return null; let h;
    if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h = Math.round(h * 60); if (h < 0) h += 360;
    const l = (mx + mn) / 2, s = d / (1 - Math.abs(2 * l - 1)); return { h, s }; };
  let gradText = 0, purple = 0, orbs = 0, offsetShadows = 0;
  const radii = new Set();
  for (const el of all) {
    const cs = getComputedStyle(el);
    const clip = cs.backgroundClip || cs.webkitBackgroundClip;
    if ((clip === 'text' || cs.webkitBackgroundClip === 'text') && cs.backgroundImage.includes('gradient')) gradText++;
    const colours = (cs.backgroundImage + ' ' + cs.backgroundColor).match(/rgba?\([^)]+\)/g) || [];
    if (colours.some(c => { const x = hue(c); return x && x.h >= 255 && x.h <= 300 && x.s > 0.4; })) purple++;
    const r = el.getBoundingClientRect();
    if (r.width > 200 && r.height > 200 && (/radial-gradient/.test(cs.backgroundImage) || cs.backgroundColor !== 'rgba(0, 0, 0, 0)') && /blur\((\d{2,})px\)/.test(cs.filter) && (cs.borderRadius.includes('%') ? parseFloat(cs.borderRadius) >= 30 : parseFloat(cs.borderRadius) >= r.width / 3)) orbs++;
    if (/rgb\(0, 0, 0\) [3-9]px [3-9]px 0px/.test(cs.boxShadow)) offsetShadows++;
    if (r.width > 0 && cs.borderRadius !== '0px' && parseFloat(cs.borderRadius) < 900) radii.add(cs.borderRadius);
  }
  Object.assign(res, { gradText, purple, orbs, offsetShadows, distinctRadii: radii.size });

  // Emoji (exclude ✓ ★ © etc.)
  res.emoji = (bodyText.match(/\p{Extended_Pictographic}/gu) || []).filter(e => !/[©®™✓✔★☆\u2190-\u21FF\u2934\u2935\u27A1\u2B05-\u2B07]/.test(e)).length;

  // H1
  const h1s = [...document.querySelectorAll('h1')];
  res.h1Count = h1s.length;
  const h1 = h1s[0];
  if (h1) {
    const hs = getComputedStyle(h1);
    res.h1 = h1.innerText.trim().replace(/\s+/g, ' ').slice(0, 160);
    res.h1Words = res.h1.split(' ').length;
    res.h1Centered = hs.textAlign === 'center';
    res.h1AccentPhrase = [...h1.querySelectorAll('span,em,strong,i,b,mark')].some(s => {
      const c = getComputedStyle(s); return s.innerText.trim() && (c.color !== hs.color || c.fontStyle === 'italic' || c.backgroundImage.includes('gradient') || c.fontFamily !== hs.fontFamily);
    });
    // Pill badge just above the H1
    const hr = h1.getBoundingClientRect();
    res.pillAboveH1 = all.some(el => {
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); const t = el.innerText?.trim() || '';
      return r.height >= 18 && r.height <= 44 && r.bottom <= hr.top + 2 && r.bottom >= hr.top - 140 && r.right > hr.left && r.left < hr.left + Math.min(hr.width, 900) && t.length >= 3 && t.length <= 70
        && parseFloat(cs.borderRadius) >= r.height / 2 - 1 && (cs.borderStyle !== 'none' || cs.backgroundColor !== 'rgba(0, 0, 0, 0)') && !el.closest('nav,header')
        // An identity block (portrait + name) is not a badge.
        && !el.querySelector('img,picture') && !el.closest('[data-identity],address') && !(el.parentElement && el.parentElement.querySelector(':scope > img, :scope > picture'));
    });
  }

  // Product / real visual in the first screen
  const firstVisual = [...document.querySelectorAll('img,svg,video,canvas,picture,pre,code,table,figure,iframe,input,textarea,[role=img],[data-focal]')].find(el => {
    const r = el.getBoundingClientRect(); if (el.closest('nav,header') && r.height < 80) return false;
    const big = (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') ? r.width >= 220 : (r.width >= 240 && r.height >= (/^(TABLE|PRE|CODE|FIGURE)$/.test(el.tagName) ? 80 : 120));
    return big && r.top < vh && r.bottom > 0 && visibleEl(el);
  });
  // A large mock UI built from divs counts too: a box in the first screen with ≥8 descendants and borders/background.
  const mockUi = !firstVisual && all.some(el => { const r = el.getBoundingClientRect(); if (r.width < 300 || r.height < 140 || r.top > vh || el.closest('nav,header')) return false;
    if (el.querySelector('h1')) return false; const cs = getComputedStyle(el); return el.querySelectorAll('*').length >= 12 && (cs.borderStyle !== 'none' || cs.boxShadow !== 'none'); });
  res.visualInFirstScreen = !!firstVisual || mockUi;

  // Identical card grids (≥3 equal-size siblings each with a heading + text, laid out side by side, same structure).
  // Skipped: single-column stacks of full-width rows (ledgers, lists, timelines) — those are lists, not card grids.
  let identicalGroups = 0, maxIdentical = 0;
  const sig = k => [...k.querySelectorAll('*')].slice(0, 12).map(e => e.tagName).join('.');
  for (const parent of document.querySelectorAll('body *')) {
    const kids = [...parent.children].filter(visibleEl); if (kids.length < 3) continue;
    const cardish = kids.filter(k => k.querySelector('h3,h4,h5,strong') && k.querySelector('p,span'));
    if (cardish.length < 3) continue;
    const pw = parent.getBoundingClientRect().width;
    const rects = cardish.map(k => k.getBoundingClientRect());
    const lefts = new Set(rects.map(r => Math.round(r.left / 8)));
    if (lefts.size === 1 || rects.every(r => r.width >= pw * 0.7)) continue;   // full-width rows / one column
    const sizes = cardish.map((k, i) => Math.round(rects[i].width / 4) + 'x' + Math.round(rects[i].height / 8) + ':' + sig(k));
    const top = Math.max(...Object.values(sizes.reduce((a, s) => (a[s] = (a[s] || 0) + 1, a), {})));
    if (top >= 3) { identicalGroups++; maxIdentical = Math.max(maxIdentical, top); }
  }
  Object.assign(res, { identicalGroups, maxIdentical });

  // Overlays covering H1 / CTA on load
  const ctaRe = /start|try|get|sign ?up|join|book|download|demo|install|শুরু|যোগ/i;
  const cta = [...document.querySelectorAll('a,button')].find(b => { const r = b.getBoundingClientRect(); return r.top >= 0 && r.top < vh && ctaRe.test(b.innerText || ''); });
  const targets = [h1, cta].filter(Boolean).map(e => e.getBoundingClientRect());
  res.overlayCoversHero = all.some(el => {
    const cs = getComputedStyle(el); if (!(cs.position === 'fixed' || cs.position === 'sticky') || !visibleEl(el)) return false;
    if (el.closest('header,nav') || el.tagName === 'HEADER' || el.tagName === 'NAV') return false;
    // Decorative layers (blur/fade masks) don't block anyone: skip pointer-events:none and empty transparent boxes.
    if (cs.pointerEvents === 'none' || (/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor) && cs.backgroundImage === 'none' && !(el.innerText || '').trim())) return false;
    const r = el.getBoundingClientRect(); if (r.height < 40) return false;
    return targets.some(t => !(r.right < t.left || r.left > t.right || r.bottom < t.top || r.top > t.bottom));
  });

  // FAQ on a multi-page site's home
  const h2s = [...document.querySelectorAll('h2')].map(h => h.innerText.trim());
  res.h2Count = h2s.length;
  res.hasFaq = h2s.some(t => /faq|frequently asked|questions|প্রশ্ন/i.test(t));
  const links = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'));
  res.linksToPricingPage = links.some(h => /(^|\/)pricing(\.html)?\/?($|[?#])/i.test(h || '') && !/^#/.test(h));
  res.isHome = location.pathname === '/' || /\/index\.html?$/i.test(location.pathname);

  // Motion checks (see references/motion.md §7)
  const sheetsText = [...document.styleSheets].map(sh => { try { return [...sh.cssRules].map(r => r.cssText).join('\n'); } catch { return ''; } }).join('\n');
  const scriptsText = [...document.scripts].map(x => x.textContent).join('\n');
  res.motion = {};
  res.motion.reducedMotionRule = /prefers-reduced-motion/.test(sheetsText) || /prefers-reduced-motion/.test(scriptsText);
  const anims = document.getAnimations ? document.getAnimations() : [];
  res.motion.running = anims.length;
  res.motion.infinite = anims.filter(a => { try { return a.effect.getTiming().iterations === Infinity && a.effect.target && visibleEl(a.effect.target.nodeType === 1 ? a.effect.target : a.effect.target.parentElement || document.body); } catch { return false; } }).length;
  res.motion.pauseControl = [...document.querySelectorAll('button,[role=button]')].some(b => /pause|stop|play|থাম/i.test((b.innerText || '') + (b.getAttribute('aria-label') || '')));
  let transitioned = 0, transitionAll = 0, layoutProps = 0, slowUi = 0;
  for (const el of all) {
    const cs = getComputedStyle(el); const durs = cs.transitionDuration.split(',').map(x => parseFloat(x) * (x.includes('ms') ? 1 : 1000));
    if (!durs.some(x => x > 0)) continue; transitioned++;
    const props = cs.transitionProperty.split(',').map(x => x.trim());
    if (props.includes('all')) transitionAll++;
    if (props.some(p => /^(width|height|top|left|right|bottom|margin.*|padding.*|max-height)$/.test(p))) layoutProps++;
    if (el.matches('a,button,[role=button],input,select,summary') && Math.max(...durs) > 800) slowUi++;
  }
  Object.assign(res.motion, { transitioned, transitionAll, layoutProps, slowUi });
  res.motion.longKeyframes = (sheetsText.match(/animation(-duration)?\s*:[^;]*?\b([1-9]\.\d+|[2-9])s\b/g) || []).length;
  // Sections hidden for a reveal at load (below the fold), and AOS-style attributes.
  const sections = [...document.querySelectorAll('main > section, body > section, main > div > section, [data-section]')].filter(sct => sct.getBoundingClientRect().top > vh);
  const hiddenAtLoad = sections.filter(sct => { const els = [sct, ...sct.querySelectorAll(':scope > *, :scope > * > *')].slice(0, 6); return els.some(e => { const c = getComputedStyle(e); return +c.opacity < 0.05 || (c.transform !== 'none' && +c.opacity < 0.6); }); }).length;
  res.motion.sectionsBelowFold = sections.length; res.motion.sectionsHiddenForReveal = hiddenAtLoad;
  res.motion.aosAttrs = document.querySelectorAll('[data-aos],[data-sal],[data-scroll],.wow,.animate__animated').length;
  res.motion.preloader = all.some(el => { const cs = getComputedStyle(el); if (!/(pre-?loader|page-?loader|splash|loading-screen)/i.test(el.id + ' ' + el.className)) return false; return cs.position === 'fixed' || cs.position === 'absolute'; });
  res.motion.typewriter = !!(h1 && (/typ(e|ing)-?writer|typed|typing/i.test(h1.className + ' ' + [...h1.querySelectorAll('*')].map(e => e.className).join(' ')) || /typed\.js|typewriter-effect|new Typed\(/i.test(scriptsText)));
  res.motion.customCursor = all.some(el => /cursor-(follower|dot|glow|blob)|custom-cursor|mouse-follower/i.test(el.className + '')) || getComputedStyle(document.body).cursor === 'none';
  // Colour defaults beyond purple: Tailwind blue, teal/cyan on dark, neon on black, untinted white + slate.
  const rgb = c => (c.match(/\d+(\.\d+)?/g) || []).slice(0, 3).map(Number);
  const lum = ([r, g, b]) => [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const bodyBg = (() => { for (const e of [document.body, document.documentElement, document.querySelector('main')].filter(Boolean)) { const c = getComputedStyle(e).backgroundColor; if (!/rgba\(0, 0, 0, 0\)/.test(c)) return c; } return 'rgb(255, 255, 255)'; })();
  const dark = lum(rgb(bodyBg)) < 0.05;
  const btnBgs = [...document.querySelectorAll('a,button')].filter(visibleEl).map(b => getComputedStyle(b).backgroundColor).filter(c => !/rgba\(0, 0, 0, 0\)/.test(c));
  const accents = [...btnBgs, ...[...document.querySelectorAll('a')].slice(0, 40).map(a => getComputedStyle(a).color)];
  res.colour = {
    tailwindBlue: btnBgs.filter(c => /rgb\((59, 130, 246|37, 99, 235|29, 78, 216|99, 102, 241|79, 70, 229)\)/.test(c)).length,
    tealOnDark: dark && accents.some(c => { const x = hue(c); return x && x.h >= 170 && x.h <= 200 && x.s > 0.5; }),
    neonOnBlack: dark && accents.some(c => { const x = hue(c); const [r, g, b] = rgb(c); return x && x.h >= 75 && x.h <= 150 && x.s > 0.7 && Math.max(r, g, b) > 200; }),
    whiteSlate: /rgb\(255, 255, 255\)/.test(bodyBg) && /rgb\((15, 23, 42|30, 41, 59|51, 65, 85|71, 85, 105|0, 0, 0)\)/.test(getComputedStyle(document.body).color),
  };

  // Text checks
  const lower = bodyText.toLowerCase();
  res.filler = FILLER.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(lower));
  res.proof = [...new Set((bodyText.match(new RegExp(PROOF_SRC, 'gi')) || []).map(s => s.trim()))].slice(0, 8);
  const html = document.documentElement.outerHTML;
  res.placeholders = [...new Set((html.match(new RegExp(PLACEHOLDER_SRC, 'gi')) || []).map(s => s.trim()))].slice(0, 30);
  const ctas = [...document.querySelectorAll('a,button')].filter(b => /btn|button|cta/i.test(b.className + '') || b.tagName === 'BUTTON').map(b => (b.innerText || '').trim()).filter(t => t && t.length < 40);
  res.genericCtas = ctas.filter(t => /^(learn more|submit|click here|get started now)$/i.test(t));

  // Fonts
  const fam = new Set(); for (const el of document.querySelectorAll('h1,h2,h3,p,a,button,li')) fam.add(getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim());
  res.fontFamilies = [...fam].filter(f => !/mono|courier|consolas|menlo/i.test(f));

  // Finish
  const q = s => document.querySelector(s);
  res.finish = {
    title: document.title.trim(), metaDescription: q('meta[name=description]')?.content?.trim() || null,
    favicon: !!q('link[rel~=icon]'), ogImage: !!q('meta[property="og:image"]'), ogTitle: !!q('meta[property="og:title"]'),
    lang: document.documentElement.lang || null, viewport: !!q('meta[name=viewport]'), canonical: !!q('link[rel=canonical]'),
    imgNoAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
    year: (bodyText.match(/©\s*(\d{4})/) || [])[1] || null,
    legalLinks: links.some(h => /privacy|terms|legal|গোপনীয়তা/i.test(h || '')) || /privacy|terms/i.test(bodyText.slice(-3000)),
    skipLink: [...document.querySelectorAll('a[href^="#"]')].slice(0, 3).some(a => /skip|main|content|মূল/i.test((a.innerText || a.textContent) + a.getAttribute('href'))),

    jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].map(x => x.textContent).join('\n'),
  };
  // Product-demo mocks (feature-demos.md): big aria-hidden subtrees
  const mocks = [...document.querySelectorAll('[aria-hidden="true"]')].filter(e => e.querySelectorAll('*').length > 25 && !e.parentElement?.closest('[aria-hidden="true"]'));
  const labelRe = /illustrat|sample data|example data|sample|concept|নমুনা|উদাহরণ/i;
  res.demos = {
    count: mocks.length,
    unlabelled: mocks.filter(m => !labelRe.test((m.parentElement?.innerText || '') + ' ' + (m.getAttribute('data-label') || ''))).length,
    focusableInside: mocks.filter(m => !m.hasAttribute('inert') && m.querySelector('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])')).length,
  };

  // Bangla
  // ৳ (U+09F3) and ৲ (U+09F2) are currency signs used in English text too; they are not Bangla script.
  const BN = /[\u0980-\u09F1\u09F4-\u09FF]/;
  const bnChars = (bodyText.match(/[\u0980-\u09F1\u09F4-\u09FF]/g) || []).length;
  if (bnChars > 20) {
    const bnEls = [...document.querySelectorAll('h1,h2,h3,p,li,a,button')].filter(e => BN.test(ownText(e)));
    const fonts = new Set(bnEls.map(e => getComputedStyle(e).fontFamily));
    const known = /hind siliguri|noto sans bengali|noto serif bengali|anek bangla|tiro bangla|baloo da|atma|galada|alkatra|mina|solaimanlipi|kalpurush|bangla|bengali/i;
    res.bangla = {
      chars: bnChars,
      fontDeclared: [...fonts].some(f => known.test(f)),
      letterSpaced: bnEls.filter(e => (parseFloat(getComputedStyle(e).letterSpacing) || 0) > 0.3).length,
      tightBody: bnEls.filter(e => e.tagName === 'P').filter(e => { const cs = getComputedStyle(e); const lh = parseFloat(cs.lineHeight); return lh && lh / parseFloat(cs.fontSize) < 1.55; }).length,
      italic: bnEls.filter(e => getComputedStyle(e).fontStyle === 'italic').length,
      langBn: document.documentElement.lang.startsWith('bn') || !!document.querySelector('[lang^=bn]'),
    };
  }
  return res;
}

function score(desk, phone, overflow) {
  const flags = [];
  const add = (id, weight, msg) => flags.push({ id, weight, msg });
  const d = desk;
  // Content signals (strongest in the review)
  if (!d.visualInFirstScreen) add('no-product-visual', 3, 'No focal visual (product UI, mock, code, working input, real photo, or a declared data-focal composition) in the first screen at 1440px. The strongest move is showing the product or person (compositions.md §1).');
  if (phone && !phone.visualInFirstScreen && d.visualInFirstScreen) add('no-product-visual-phone', 1, 'Product visual is not in the first screen on phone (390px).');
  if (d.proof.length) add('unsourced-proof', 3, `Proof-style claims, check each is real and has a source: ${d.proof.join(' | ')}`);
  if (d.eyebrows >= 5) add('eyebrow-stacking', 3, `${d.eyebrows} tiny uppercase letter-spaced labels (e.g. ${d.eyebrowSamples.join(', ')}). Seen on 34/68 AI-built vs 3/20 human-built sites. Keep 0–2.`);
  else if (d.eyebrows >= 3) add('eyebrows', 1, `${d.eyebrows} tiny uppercase labels. Fine up to 2; more starts to look templated.`);
  if (d.maxIdentical >= 6) add('identical-cards', 2, `A grid of ${d.maxIdentical} identical cards. Group features into 3–5 rows with different layouts and real UI.`);
  else if (d.identicalGroups >= 3) add('repeated-card-grids', 1, `${d.identicalGroups} separate identical-card grids. Vary section structure.`);
  if (d.orbs) add('orb', 2, `${d.orbs} large blurred round gradient shape(s) (the "glowing orb"). Replace with the product.`);
  if (d.overlayCoversHero || phone?.overlayCoversHero) add('overlay-covers-hero', 2, 'A fixed banner/popup covers the headline or main button on load (desktop or phone).');
  if (d.hasFaq && d.isHome && d.linksToPricingPage) add('faq-on-home', 1, 'FAQ on the homepage of a multi-page site. Top SaaS sites put FAQ on /pricing (2/20 vs 28/68 AI-built).');
  // Visual signals (weak alone; count only in combination)
  const combo = [];
  if (d.gradText) combo.push(`${d.gradText} gradient text`);
  if (d.purple >= 3) combo.push(`purple/violet colour on ${d.purple} elements`);
  if (d.emoji >= 3) combo.push(`${d.emoji} emoji`);
  if (d.h1AccentPhrase) combo.push('accent-coloured/italic phrase in H1');
  if (d.pillAboveH1) combo.push('pill badge above H1');
  if (d.offsetShadows >= 3) combo.push(`${d.offsetShadows} hard offset shadows`);
  if (d.filler.length >= 3) combo.push(`filler words: ${d.filler.join(', ')}`);
  if (combo.length >= 3) add('default-stack', 2, `Several common AI defaults together: ${combo.join('; ')}. Each is fine alone; together they read as a template.`);
  else if (combo.length) add('style-notes', 0, `Notes (fine alone, check they're intended): ${combo.join('; ')}.`);
  if (d.distinctRadii > 6) add('radius-mix', 0, `${d.distinctRadii} different corner radii. Pick one radius policy.`);
  if (d.fontFamilies.length > 3) add('font-mix', 1, `${d.fontFamilies.length} font families (${d.fontFamilies.join(', ')}). Use 2 + mono for code.`);
  if (d.genericCtas.length) add('generic-cta', 1, `Generic button labels: ${[...new Set(d.genericCtas)].join(', ')}. Name the action ("Start free").`);
  if (d.h1Words > 14) add('long-h1', 0, `H1 is ${d.h1Words} words. Aim for ≤12.`);
  // Motion (references/motion.md §7)
  const m = d.motion || {};
  if ((m.sectionsBelowFold >= 4 && m.sectionsHiddenForReveal / m.sectionsBelowFold >= 0.7) || m.aosAttrs >= 6) add('reveal-everything', 2, `The same scroll reveal on most sections (${m.sectionsHiddenForReveal}/${m.sectionsBelowFold} sections hidden until scrolled${m.aosAttrs ? `, ${m.aosAttrs} AOS-style attributes` : ''}). Reveal 1–3 groups; leave ≥ 1/3 of sections still.`);
  if (m.preloader) add('preloader', 2, 'A preloader / splash screen. Visitors wait for nothing; remove it.');
  if (d.h1HiddenAtStart || m.typewriter) add('hero-motion', 2, `${m.typewriter ? 'Typewriter effect on the H1' : 'H1 starts invisible on load'}. The first read (and LCP) must be visible at first paint; put motion in the product demo instead.`);
  if (m.customCursor) add('custom-cursor', 1, 'Custom cursor / cursor follower. Keep the native pointer; a spotlight inside one card is enough.');
  if (m.infinite >= 3) add('endless-loops', 0, `${m.infinite} endless animations running (often fine inside a product demo; benchmarks have many). Decorative loops: one at most, paused off-screen.`);
  if (m.slowUi) add('slow-ui-motion', 1, `${m.slowUi} button/link transition(s) longer than 800ms. UI feedback is 120–240ms.`);
  if (m.transitionAll >= 5 || m.layoutProps >= 3) add('costly-transitions', 0, `${m.transitionAll} element(s) with "transition: all" and ${m.layoutProps} animating layout properties (width/height/top/margin). Name properties; animate transform/opacity.`);
  if ((m.running > 0 || m.transitioned >= 8) && !m.reducedMotionRule) add('no-reduced-motion', 1, 'Animations/transitions but no prefers-reduced-motion rule. Ship a gentler variant (references/motion.md §6).');
  const c = d.colour || {};
  const cdef = [c.tailwindBlue >= 2 && 'Tailwind blue/indigo buttons', c.tealOnDark && 'teal/cyan on dark', c.neonOnBlack && 'neon green on near-black', c.whiteSlate && 'untinted white + slate/black text'].filter(Boolean);
  if (cdef.length) add('colour-defaults', cdef.length >= 2 ? 1 : 0, `Colour defaults: ${cdef.join('; ')}. Fine if it is the brand; otherwise derive from the brand (references/color-tokens.md §2).`);
  const total = flags.reduce((a, f) => a + f.weight, 0);
  const level = total >= 8 ? 'high' : total >= 4 ? 'medium' : 'low';

  const f = d.finish; const finish = [];
  if (!f.title) finish.push('missing <title>');
  if (!f.metaDescription) finish.push('missing meta description');
  else if (/update this|description here|built (on|with) (replit|lovable|bolt)/i.test(f.metaDescription)) finish.push(`template meta description: "${f.metaDescription.slice(0, 80)}"`);
  if (!f.favicon) finish.push('missing favicon');
  if (!f.ogImage) finish.push('missing og:image (social preview picture)');
  if (!f.ogTitle) finish.push('missing og:title');
  if (!f.lang) finish.push('missing <html lang>');
  if (!f.viewport) finish.push('missing viewport meta (phones)');
  if (d.h1Count !== 1) finish.push(`${d.h1Count} H1 headings (want exactly 1)`);
  if (f.imgNoAlt) finish.push(`${f.imgNoAlt} image(s) without alt`);
  if (!f.canonical) finish.push('no canonical link (fine for a single local page; add before launch)');
  if (!f.legalLinks) finish.push('no Privacy/Terms links found');
  if (!f.skipLink) finish.push('no "skip to content" link');
  if (f.title && f.title.length > 65) finish.push(`title is ${f.title.length} chars (aim ≤ 60; see a11y-perf-seo.md §Search)`);
  if (f.metaDescription && (f.metaDescription.length < 50 || f.metaDescription.length > 170)) finish.push(`meta description is ${f.metaDescription.length} chars (aim 120–160)`);
  if (!f.jsonLd) finish.push('no JSON-LD structured data (Organization/WebSite, or Person for a founder site)');
  if (/aggregateRating|"review"/i.test(f.jsonLd || '')) finish.push('JSON-LD has a rating/review: confirm it is real and visible on the page (never invent ratings)');
  const dm = d.demos || {};
  if (dm.unlabelled) finish.push(`${dm.unlabelled} product mock(s) without a visible "Illustration with sample data" label nearby (feature-demos.md)`);
  if (dm.focusableInside) finish.push(`${dm.focusableInside} aria-hidden mock(s) contain focusable elements: add inert`);
  if (f.year && +f.year < new Date().getFullYear()) finish.push(`footer year © ${f.year} looks stale`);
  if (overflow) finish.push(`phone layout scrolls sideways by ${overflow}px`);
  if (m.infinite && !m.pauseControl) finish.push(`${m.infinite} endless animation(s) but no Pause/Stop button (WCAG 2.2.2 for motion over 5s)`);
  if (d.bangla) {
    const b = d.bangla;
    if (!b.fontDeclared) finish.push('Bangla text without a Bangla web font in the font stack (conjuncts may break). See references/typography.md');
    if (b.letterSpaced) finish.push(`${b.letterSpaced} Bangla element(s) have letter-spacing (remove it)`);
    if (b.tightBody) finish.push(`${b.tightBody} Bangla paragraph(s) with line-height < 1.55 (use ~1.8)`);
    if (b.italic) finish.push(`${b.italic} Bangla element(s) in italic (Bangla has no italic)`);
    if (!b.langBn) finish.push('Bangla text but no lang="bn" on the page or block');
  }
  return { flags, total, level, finish };
}

/** Replace <link rel=stylesheet href="file:..."> with <style> holding the same text (same cascade, now readable). */
async function inlineLocalCss(page) {
  const hrefs = await page.evaluate(() => [...document.querySelectorAll('link[rel~=stylesheet]')].map(l => l.href).filter(h => h.startsWith('file:'))).catch(() => []);
  const css = {};
  for (const h of hrefs) { try { css[h] = fs.readFileSync(fileURLToPath(h), 'utf8'); } catch { /* missing file: leave the link */ } }
  if (!Object.keys(css).length) return;
  await page.evaluate(map => { for (const l of document.querySelectorAll('link[rel~=stylesheet]')) { if (map[l.href] === undefined) continue; const st = document.createElement('style'); st.textContent = map[l.href]; st.dataset.inlinedFrom = l.getAttribute('href'); l.replaceWith(st); } }, css).catch(() => {});
}

async function browserLint(target) {
  const pw = await loadPlaywright();
  if (!pw) { console.error(INSTALL_HINT + '\nTip: run with --static for source-only checks.'); process.exit(3); }
  const browser = await launch(pw);
  const url = toUrl(target);
  const run = async (w, h, mobile) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(700); // a short entrance (≤ ~500ms) is fine; still hidden or half-typed after 700ms is not
    const early = await page.evaluate(() => { const h = document.querySelector('h1'); if (!h) return null; const cs = getComputedStyle(h); return { opacity: +cs.opacity, len: h.innerText.trim().length, clip: cs.clipPath }; }).catch(() => null);
    if (url.startsWith('file:')) await inlineLocalCss(page); // file:// sheets are unreadable to scripts; inline them so CSS checks see them
    await settle(page, 1000);
    const r = await page.evaluate(pageChecks, { FILLER, PLACEHOLDER_SRC: PLACEHOLDER_RE.source, PROOF_SRC: PROOF_RE.source });
    r.overflow = await page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - innerWidth));
    r.h1HiddenAtStart = !!(early && (early.opacity < 0.05 || (r.h1 && early.len < r.h1.length * 0.5)));
    r.v2 = await page.evaluate(visualTellsInPage).catch(() => null);
    r.text = await page.evaluate(() => ({ body: document.body.innerText, headings: [...document.querySelectorAll('h1,h2,h3')].map(h => h.innerText), buttons: [...document.querySelectorAll('a,button')].map(b => b.innerText).filter(t => t && t.length < 40) })).catch(() => ({ body: '', headings: [], buttons: [] }));
    if (!mobile) r.perf = await page.evaluate(perfInPage).catch(() => null);
    if (!mobile) r.craft = await page.evaluate(craftInPage).catch(() => null);
    if (!mobile) r.floor = await page.evaluate(floorInPage).catch(e => ({ error: String(e).slice(0, 200) }));
    await ctx.close();
    return r;
  };
  try {
    const desk = await run(1440, 900, false);
    const phone = await run(390, 844, true);
    const s = score(desk, phone, phone.overflow > 1 ? phone.overflow : 0);
    const fl = desk.floor && !desk.floor.error ? scoreFloor(desk.floor) : { flags: [], finish: desk.floor?.error ? [`floor checks failed to run: ${desk.floor.error}`] : [] };
    s.finish.push(...fl.finish);
    const extra = [...(desk.v2 ? scoreVisual(desk.v2, phone.v2) : []), ...copyTells(desk.text.body, desk.text.headings, desk.text.buttons, desk.h1), ...scorePerf(desk.perf), ...scoreCraft(desk.craft), ...fl.flags, ...briefLeak(desk.text.body)];
    for (const f of extra) {
      if (s.flags.some(x => x.id === f.id)) continue;
      if (f.id === 'aurora-blobs' && s.flags.some(x => x.id === 'orb')) continue;
      if (f.id === 'h1-accent-phrase' && s.flags.some(x => x.id === 'default-stack')) f.weight = 1;
      s.flags.push(f);
    }
    s.total = s.flags.reduce((a, f) => a + f.weight, 0);
    s.level = s.total >= 8 ? 'high' : s.total >= 4 ? 'medium' : 'low';
    const { text: _t1, ...deskOut } = desk; const { text: _t2, ...phoneOut } = phone;
    return { mode: 'browser', url, ...s, perf: desk.perf, placeholders: desk.placeholders, filler: desk.filler, h1: desk.h1, details: { desktop: deskOut, phone: phoneOut } };
  } finally { await browser.close(); }
}

function loadWaivers(target) {
  const dirs = [process.cwd()];
  try { const p = path.resolve(target); dirs.push(fs.statSync(p).isDirectory() ? p : path.dirname(p)); } catch { /* url */ }
  for (const d of dirs) { const f = path.join(d, '.unslopsite', 'waivers.json'); try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { /* none */ } }
  return {};
}

let result;
try {
  if (args.static) {
    const r = staticLint(args._[0]);
    const total = r.flags.reduce((a, f) => a + f.weight, 0);
    result = { ...r, total, level: total >= 8 ? 'high' : total >= 4 ? 'medium' : 'low' };
  } else result = await browserLint(args._[0]);
} catch (e) { console.error('Could not lint: ' + e.message.split('\n')[0]); process.exit(1); }
const waivers = loadWaivers(args._[0]);
for (const f of result.flags) if (waivers[f.id] && f.weight > 0) { f.waived = String(waivers[f.id]); f.weight = 0; f.msg += ` (waived: ${f.waived})`; }
result.total = result.flags.filter(f => !FLOOR.has(f.id)).reduce((a, f) => a + f.weight, 0);
result.level = result.total >= 8 ? 'high' : result.total >= 4 ? 'medium' : 'low';
result.floor = result.flags.filter(f => f.weight > 0 && FLOOR.has(f.id)).map(f => f.id);
result.tells = result.flags.filter(f => f.weight > 0 && !FLOOR.has(f.id)).map(f => f.id);
result.tellTier = tellTier(result.tells.length);
result.bans = [...result.tells.filter(id => BANS.has(id)), ...result.floor];

if (args.json) console.log(JSON.stringify(result, null, 2));
else {
  console.log(`\nGATE: ${result.bans.length ? 'OPEN BANS ' + result.bans.length : 'no BAN-tier tells'} · distinct tells ${result.tells.length} (${result.tellTier.toUpperCase()}; 4+ = high) · weighted ${result.total} (${result.level.toUpperCase()})  [${result.mode} mode]`);
  if (result.floor.length) console.log(`WEB FLOOR (never ships; not counted as AI-look): ${result.floor.join(', ')}`);
  if (result.bans.length) console.log(`BAN-tier (fix, or waive with the brief's reason in .unslopsite/waivers.json): ${result.bans.join(', ')}`);
  if (result.h1) console.log(`H1: "${result.h1}"`);
  const shown = result.flags.filter(f => f.weight > 0).sort((a, b) => b.weight - a.weight);
  const notes = result.flags.filter(f => f.weight === 0);
  if (!shown.length) console.log('  No weighted flags.');
  for (const f of shown) console.log(`  [${f.weight}] ${f.id}: ${f.msg}`);
  for (const f of notes) console.log(`  [note] ${f.id}: ${f.msg}`);
  if (result.filler?.length && !shown.some(f => f.id === 'default-stack')) console.log(`  [note] words to question: ${result.filler.join(', ')} (ask "what does this specifically mean?")`);
  if (result.perf) { const p = result.perf; console.log(`\nSpeed (lab, this machine): LCP ${p.lcp ?? '?'} ms · CLS ${p.cls} · ${p.measured ? `~${p.totalKB} KB total, JS ${p.jsKB} KB, CSS ${p.cssKB} KB, images ${p.imgKB} KB` : 'sizes not measurable (file:// or cache); serve over http for weights'} · fonts ${p.fontFiles} file(s)`); }
  console.log(`\nFinish basics: ${result.finish.length ? result.finish.length + ' to fix' : 'all present'}`);
  for (const f of result.finish) console.log(`  - ${f}`);
  console.log(`\nOpen placeholders: ${result.placeholders.length}`);
  for (const p of result.placeholders) console.log(`  - ${p}`);
  console.log('\nA flag the brief explicitly asked for is fine. Say so in DESIGN.md. Always look at the screenshots too.');
}
if (args.strict && (result.placeholders.length || result.level === 'high' || result.bans.length)) process.exit(4);
process.exit(0);
