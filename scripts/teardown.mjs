#!/usr/bin/env node
// Competitor teardown (v4.0): visit 2-6 real competitor or reference sites, save what a visitor sees, and pull out the
// same facts from each one so you can compare them side by side. Discovery mode uses this (references/discovery.md §3).
// It measures; it does not judge. You still read every site and write the "what to beat" lines yourself.
//
// Usage: node scripts/teardown.mjs <url> [url ...] [--out .unslopsite] [--niche "dental clinic, Dhaka"] [--no-phone] [--merge]
//   --merge keeps sites from an earlier run's teardown.json (same host = replaced), so you can add a competitor later.
// Writes: <out>/research/teardown/<host>-1440.png, -390.png, -full.png (capped), teardown.json and TEARDOWN.md.
// Exit: 0 = written (failed sites are listed, not fatal) · 1 = every site failed · 3 = Playwright missing.
import fs from 'node:fs';
import path from 'node:path';
import { loadPlaywright, launch, toUrl, parseArgs, ensureDir, settle, dismissConsent, slug, INSTALL_HINT } from './_lib.mjs';
import { visualTellsInPage, scoreVisual, copyTells } from './_tells.mjs';
import { craftInPage } from './_craft.mjs';

const args = parseArgs(process.argv.slice(2), ['help', 'no-phone', 'merge']);
if (args.help || !args._.length) { console.log('Usage: node scripts/teardown.mjs <url> [url ...] [--out .unslopsite] [--niche "label"] [--no-phone] [--merge]'); process.exit(args.help ? 0 : 2); }
const out = ensureDir(path.join(path.resolve(args.out || '.unslopsite'), 'research', 'teardown'));
let pw; try { pw = await loadPlaywright(); } catch { console.error(INSTALL_HINT); process.exit(3); }
if (!pw) { console.error(INSTALL_HINT); process.exit(3); }
const browser = await launch(pw);

/** Runs in the page: facts a visitor (and a search engine) would find. Plain data only. */
function factsInPage() {
  const vis = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 1 && r.height > 1 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const t = s => (s || '').replace(/\s+/g, ' ').trim();
  const vh = innerHeight; const body = document.body.innerText || '';
  const meta = n => document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.getAttribute('content') || '';
  const links = [...document.querySelectorAll('a[href]')];
  const href = a => a.getAttribute('href') || '';
  const header = document.querySelector('header, [role=banner], nav');
  const nav = header ? [...header.querySelectorAll('a')].filter(vis).map(a => t(a.innerText)).filter(x => x && x.length < 40) : [];
  const footer = document.querySelector('footer, [role=contentinfo]');
  const cta = [...document.querySelectorAll('a,button')].filter(e => { if (!vis(e)) return false; const r = e.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) return false; const cs = getComputedStyle(e); const filled = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent'; return filled && t(e.innerText).length > 1 && t(e.innerText).length < 40 && !/^(accept|reject|allow|decline|agree|ok|got it|manage|customi[sz]e|cookie)/i.test(t(e.innerText)) && !e.closest('[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i]'); })
    .map(e => ({ text: t(e.innerText), href: e.getAttribute('href') || '' })).slice(0, 8);
  const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent).join('\n');
  const ldTypes = [...new Set([...jsonLd.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map(m => m[1]))];
  const scripts = [...document.querySelectorAll('script[src],iframe[src]')].map(s => s.src).join(' ') + ' ' + [...document.querySelectorAll('script:not([src])')].map(s => s.textContent.slice(0, 4000)).join(' ');
  const html = document.documentElement.outerHTML.slice(0, 400000);
  const forms = [...document.querySelectorAll('form')].filter(vis).map(f => ({ fields: [...f.querySelectorAll('input:not([type=hidden]):not([type=submit]),select,textarea')].map(i => i.labels?.[0]?.innerText?.trim() || i.getAttribute('placeholder') || i.name || i.type).slice(0, 12), required: f.querySelectorAll('[required],[aria-required=true]').length }));
  const imgs = [...document.querySelectorAll('img')].filter(vis);
  const inV = e => { const r = e.getBoundingClientRect(); const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)); return h * Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)); };
  const mediaEls = [...document.querySelectorAll('img,video,picture,canvas,svg,iframe')].filter(e => vis(e) && !(e.tagName === 'IMG' && e.closest('picture')) && !(e.closest('a,button') && e.tagName === 'svg'));
  const bgMax = Math.max(0, ...[...document.querySelectorAll('body *')].filter(e => /url\(/.test(getComputedStyle(e).backgroundImage) && vis(e)).map(inV));
  const firstImgArea = Math.min(1, Math.max(bgMax, mediaEls.reduce((a, e) => a + inV(e), 0)) / (innerWidth * vh));
  const ff = e => e ? getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim() : '';
  const h1 = document.querySelector('h1');
  const btn = cta.length ? [...document.querySelectorAll('a,button')].find(e => t(e.innerText) === cta[0].text) : null;
  const has = re => re.test(body);
  return {
    title: document.title, description: meta('description'), lang: document.documentElement.lang || '', ogImage: !!meta('og:image'),
    canonical: !!document.querySelector('link[rel=canonical]'), ldTypes, hreflang: document.querySelectorAll('link[hreflang]').length,
    h1: h1 ? t(h1.innerText) : '', h1Count: document.querySelectorAll('h1').length,
    outline: [...document.querySelectorAll('h2,h3')].filter(vis).map(h => h.tagName[1] + ' ' + t(h.innerText)).filter(x => x.length > 2).slice(0, 30),
    nav: [...new Set(nav)].slice(0, 14), footerLinks: footer ? footer.querySelectorAll('a').length : 0,
    legal: [...new Set(links.map(a => t(a.innerText).toLowerCase()).filter(x => /privacy|terms|refund|cookie|disclaimer|গোপনীয়তা|শর্ত/.test(x)))].slice(0, 6),
    ctas: cta, words: body.split(/\s+/).filter(Boolean).length,
    contact: {
      tel: links.filter(a => href(a).startsWith('tel:')).length, whatsapp: links.filter(a => /wa\.me|whatsapp/i.test(href(a))).length,
      email: links.filter(a => href(a).startsWith('mailto:')).length, map: !!document.querySelector('iframe[src*="google.com/maps"],iframe[src*="maps.google"],a[href*="maps.app.goo.gl"],a[href*="google.com/maps"]'),
      hours: has(/\b(\d{1,2}(:\d{2})?\s?(am|pm))\b.*\b(\d{1,2}(:\d{2})?\s?(am|pm))\b|opening hours|open (daily|every)|সময়সূচি|খোলা/i),
      address: has(/\b(road|rd\.|house|floor|level|avenue|street|sector|block)\b|রোড|বাড়ি/i),
    },
    forms, booking: /calendly|setmore|zocdoc|practo|doctime|simplybook|acuity|squareup|cal\.com|booksy|nexhealth|localmed|opencare|dentally/i.exec(scripts + ' ' + html)?.[0] || (has(/book (an )?appointment|book online|book now|appointment|অ্যাপয়েন্টমেন্ট|সিরিয়াল/i) ? 'text only' : ''),
    prices: (body.match(/(৳|Tk\.?|BDT|\$|USD|€|£)\s?\d[\d,]*/gi) || []).length,
    trust: {
      reviews: has(/testimonial|review|what (our )?(patients|clients|customers) say|রিভিউ/i), rating: has(/\b[45]\.\d\b\s*(\/\s*5|stars?|★|out of 5)|\brating\s*:?\s*[45]\.\d|★★★★|based on \d+ (google )?reviews/i),
      years: (body.match(/\b\d{1,2}\+?\s*(years|yrs)\b/i) || [''])[0], credentials: [...new Set((body.match(/\b(BDS|FCPS|MDS|MS|PhD|FRCS|DDS|DMD|ISO\s?\d+|accredited|certified|licensed|regulated)\b/g) || []))].slice(0, 6),
      team: (body.match(/\bDr\.?\s+[A-Z][a-z]+/g) || []).length, beforeAfter: has(/before\s*(&|and|\/)\s*after/i), gallery: has(/gallery|smile gallery|our work|case stud/i),
      faq: !!document.querySelector('details') || has(/frequently asked|FAQ/i), press: has(/as seen (on|in)|featured in|press/i),
    },
    social: [...new Set(links.map(a => (href(a).match(/facebook|instagram|youtube|linkedin|tiktok|twitter|x\.com/i) || [])[0]).filter(Boolean).map(s => s.toLowerCase()))],
    integrations: [...new Set((scripts.match(/googletagmanager|gtag\(|fbq\(|connect\.facebook\.net|hotjar|clarity\.ms|tawk\.to|crisp\.chat|intercom|livechat|messenger|recaptcha|stripe|sslcommerz|bkash|paypal|hubspot/gi) || []).map(s => s.toLowerCase()))],
    tech: /wp-content|wp-includes/.test(html) ? 'WordPress' : /wix\.com|wixstatic/.test(html) ? 'Wix' : /cdn\.shopify/.test(html) ? 'Shopify' : /webflow/.test(html) ? 'Webflow' : /__next|_next\/static/.test(html) ? 'Next.js' : /squarespace/.test(html) ? 'Squarespace' : /framer/.test(html) ? 'Framer' : '',
    images: { count: imgs.length, noAlt: imgs.filter(i => !i.hasAttribute('alt')).length, stock: imgs.filter(i => /unsplash|pexels|shutterstock|istock|freepik|depositphotos|gettyimages|adobestock/i.test(i.currentSrc || i.src)).length, firstScreenMediaShare: +firstImgArea.toFixed(2) },
    look: { h1Font: ff(h1), bodyFont: ff(document.querySelector('p')), bg: getComputedStyle(document.body).backgroundColor, h1Color: h1 ? getComputedStyle(h1).color : '', ctaBg: btn ? getComputedStyle(btn).backgroundColor : '' },
    bangla: (body.match(/[\u0980-\u09F1\u09F4-\u09FF]/g) || []).length, height: document.documentElement.scrollHeight,
    text: { body: body.slice(0, 60000), headings: [...document.querySelectorAll('h1,h2,h3')].map(h => h.innerText), buttons: [...document.querySelectorAll('a,button')].map(b => b.innerText).filter(x => x && x.length < 40) },
  };
}

const sites = [];
for (const raw of args._) {
  let url; try { url = toUrl(raw); } catch (e) { sites.push({ url: raw, error: e.message }); continue; }
  const host = (() => { try { return new URL(url).hostname.replace(/^www\./, '') || 'local-' + slug(url); } catch { return 'site'; } })();
  const s = { url, host, shots: {} }; sites.push(s);
  const t0 = Date.now(); let bytes = 0, requests = 0;
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, userAgent: undefined });
  const page = await ctx.newPage();
  page.on('response', r => { requests++; const l = Number(r.headers()['content-length'] || 0); if (l) bytes += l; });
  try {
    let resp; try { resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); } catch { await page.waitForTimeout(3000); resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); }
    s.status = resp ? resp.status() : null; s.domMs = Date.now() - t0;
    await settle(page, 2500); await dismissConsent(page).catch(() => {}); await page.waitForTimeout(500);
    s.finalUrl = page.url();
    const title = await page.title().catch(() => '');
    if ((s.status && s.status >= 400) || /attention required|just a moment|access denied|you have been blocked|captcha|verify you are human/i.test(title))
      throw new Error(`blocked or failed (HTTP ${s.status ?? '?'}, "${title.slice(0, 60)}"): open it in a browser and note it by hand`);
    const base = path.join(out, host.replace(/[^\w.-]/g, '_'));
    await page.screenshot({ path: `${base}-1440.png` }); s.shots.desktop = `${base}-1440.png`;
    s.facts = await page.evaluate(factsInPage);
    s.craft = await page.evaluate(craftInPage).catch(() => null);
    const v = await page.evaluate(visualTellsInPage).catch(() => null);
    const { text, ...facts } = s.facts; s.facts = facts;
    s.tells = [...(v ? scoreVisual(v, null) : []), ...copyTells(text.body, text.headings, text.buttons, facts.h1)].filter(f => f.weight > 0).map(f => f.id);
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(600);
    await page.evaluate(() => { for (const el of document.querySelectorAll('body *')) { const p = getComputedStyle(el).position; if (p === 'sticky') el.style.setProperty('position', 'relative', 'important'); else if (p === 'fixed') { const r = el.getBoundingClientRect(); if (r.top < innerHeight / 2) { el.style.setProperty('position', 'absolute', 'important'); el.style.setProperty('top', r.top + 'px', 'important'); } else el.style.setProperty('display', 'none', 'important'); } } });
    const h = Math.min(await page.evaluate(() => document.documentElement.scrollHeight), 9000);
    await page.screenshot({ path: `${base}-full.png`, clip: { x: 0, y: 0, width: 1440, height: h }, fullPage: true }); s.shots.full = `${base}-full.png`;
    s.weightKb = Math.round(bytes / 1024); s.requests = requests;
  } catch (e) { s.error = e.message.split('\n')[0]; }
  await ctx.close();
  if (!s.error && !args['no-phone']) {
    const pc = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    const pp = await pc.newPage();
    try { await pp.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); await settle(pp, 2000); await dismissConsent(pp).catch(() => {});
      const f = path.join(out, `${host.replace(/[^\w.-]/g, '_')}-390.png`); await pp.screenshot({ path: f }); s.shots.phone = f;
      s.phone = await pp.evaluate(() => ({ overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), stickyCta: [...document.querySelectorAll('a,button')].some(e => { const r = e.getBoundingClientRect(); return r.bottom > innerHeight - 120 && r.top < innerHeight && /fixed|sticky/.test(getComputedStyle(e).position + getComputedStyle(e.parentElement).position); }) }));
    } catch (e) { s.phoneError = e.message.split('\n')[0]; }
    await pc.close();
  }
  console.log(`${s.error ? '✗' : '✓'} ${host}${s.error ? ' — ' + s.error : ''}`);
}
await browser.close();

if (args.merge) {
  try { const prev = JSON.parse(fs.readFileSync(path.join(out, 'teardown.json'), 'utf8')).sites || [];
    for (const p of prev) if (!sites.some(s => s.host === p.host) && !p.error) sites.push(p); } catch { /* no earlier run */ }
}
const ok = sites.filter(s => !s.error);
fs.writeFileSync(path.join(out, 'teardown.json'), JSON.stringify({ niche: args.niche || '', date: new Date().toISOString(), sites }, null, 2));
if (!ok.length) { console.error('Every site failed to load. Check the URLs, or try again later.'); process.exit(1); }

// Matrix: one row per signal, one column per site. Table stakes = most sites have it. Gaps = almost nobody does.
const yes = v => (Array.isArray(v) ? v.length > 0 : !!v);
const SIGNALS = [
  ['Clear H1 (one, readable)', s => s.facts.h1Count === 1 && s.facts.h1.length > 8], ['Call link (tel:)', s => s.facts.contact.tel], ['WhatsApp link', s => s.facts.contact.whatsapp],
  ['Online booking (tool or form)', s => /text only/.test(s.facts.booking) ? s.facts.forms.length : s.facts.booking], ['Form on home page', s => s.facts.forms.length],
  ['Prices shown', s => s.facts.prices >= 2], ['Opening hours', s => s.facts.contact.hours], ['Address', s => s.facts.contact.address], ['Map', s => s.facts.contact.map],
  ['Reviews / testimonials', s => s.facts.trust.reviews], ['Team names (Dr. …)', s => s.facts.trust.team >= 2], ['Credentials', s => s.facts.trust.credentials],
  ['Before/after or gallery', s => s.facts.trust.beforeAfter || s.facts.trust.gallery], ['FAQ', s => s.facts.trust.faq], ['Privacy / terms links', s => s.facts.legal],
  ['JSON-LD structured data', s => s.facts.ldTypes?.length], ['Meta description', s => s.facts.description.length > 50], ['Social profile links', s => s.facts.social],
  ['Bangla content', s => s.facts.bangla > 50], ['Big visual in first screen (≥ 30%)', s => s.facts.images.firstScreenMediaShare >= 0.3], ['No stock photo hosts', s => !s.facts.images.stock],
  ['No phone overflow', s => s.phone && !s.phone.overflow], ['AI-look tells < 2', s => s.tells.length < 2],
];
const rows = SIGNALS.map(([label, fn]) => { const cells = ok.map(s => { try { return yes(fn(s)); } catch { return false; } }); return { label, cells, n: cells.filter(Boolean).length }; });
const stakes = rows.filter(r => r.n >= Math.ceil(ok.length * 0.6)).map(r => r.label);
const gaps = rows.filter(r => r.n <= Math.floor(ok.length * 0.34)).map(r => r.label);
const md = [];
md.push(`# Competitor teardown${args.niche ? ` — ${args.niche}` : ''}`, '', `Measured ${new Date().toISOString().slice(0, 10)} by scripts/teardown.mjs. Facts below are what the page showed at that moment; re-check before quoting them. Screenshots sit next to this file.`, '');
md.push('## Matrix', '', `| Signal | ${ok.map(s => s.host).join(' | ')} |`, `|---|${ok.map(() => ':-:').join('|')}|`);
for (const r of rows) md.push(`| ${r.label} | ${r.cells.map(c => (c ? '✓' : '–')).join(' | ')} |`);
md.push('', `**Table stakes** (most of them have it, so you need it too): ${stakes.join('; ') || 'none'}.`, '', `**Gaps** (almost nobody does it well, so it can set you apart): ${gaps.join('; ') || 'none'}.`, '');
for (const s of ok) {
  const f = s.facts, c = s.craft || {};
  md.push(`## ${s.host}`, '', `- URL: ${s.finalUrl || s.url} (HTTP ${s.status ?? '?'}, ${s.requests} requests, ~${s.weightKb} KB counted, DOM ready ${s.domMs} ms)${f.tech ? ` · built with ${f.tech}` : ''}`,
    `- Title: ${f.title || '–'}`, `- Meta description: ${f.description || '–'}`, `- H1: ${f.h1 || '–'}${f.h1Count > 1 ? ` (${f.h1Count} H1s)` : ''}`,
    `- Nav: ${f.nav.join(' · ') || '–'}`, `- First-screen buttons: ${f.ctas.map(x => `"${x.text}"${x.href ? ` → ${x.href.slice(0, 60)}` : ''}`).join(', ') || '–'}`,
    `- Contact: tel ${f.contact.tel}, WhatsApp ${f.contact.whatsapp}, email ${f.contact.email}, map ${f.contact.map ? 'yes' : 'no'}, hours ${f.contact.hours ? 'yes' : 'no'} · booking: ${f.booking || 'none found'} · forms: ${f.forms.map(x => `[${x.fields.join(', ')}]`).join(' ') || 'none'}`,
    `- Trust: reviews ${f.trust.reviews ? 'yes' : 'no'}, rating shown ${f.trust.rating ? 'yes' : 'no'}, ${f.trust.years || 'no years claim'}, credentials ${f.trust.credentials.join('/') || '–'}, named doctors/people ${f.trust.team}, before/after ${f.trust.beforeAfter ? 'yes' : 'no'}, FAQ ${f.trust.faq ? 'yes' : 'no'}`,
    `- SEO: lang "${f.lang}", JSON-LD ${f.ldTypes.join(', ') || 'none'}, OG image ${f.ogImage ? 'yes' : 'no'}, canonical ${f.canonical ? 'yes' : 'no'}, hreflang ${f.hreflang}, legal links ${f.legal.join(', ') || 'none'}`,
    `- Look: H1 ${f.look.h1Font || '?'} ${c.h1 ? `${c.h1.size}px/${c.h1.weight}` : ''}, body ${f.look.bodyFont || '?'}, background ${f.look.bg}, first button ${f.look.ctaBg || '–'} · first-screen media ${Math.round(f.images.firstScreenMediaShare * 100)}% · ${f.images.count} images (${f.images.stock} from stock hosts, ${f.images.noAlt} without alt) · ${f.words} words · page ${f.height}px tall`,
    `- Integrations seen: ${f.integrations.join(', ') || 'none'} · social: ${f.social.join(', ') || 'none'}`,
    `- AI-look tells: ${s.tells.join(', ') || 'none'}`, `- Outline: ${f.outline.slice(0, 16).join(' / ') || '–'}`, '',
    '  Read it yourself and fill in: positioning in one line · what they do best · what they do badly · one thing to beat.', '');
}
const failed = sites.filter(s => s.error);
if (failed.length) md.push('## Could not load', '', ...failed.map(s => `- ${s.url}: ${s.error}`), '');
fs.writeFileSync(path.join(out, 'TEARDOWN.md'), md.join('\n'));
console.log(`Wrote ${path.relative(process.cwd(), path.join(out, 'TEARDOWN.md'))} (${ok.length} site(s), ${failed.length} failed).`);
