#!/usr/bin/env node
// Read-only inventory of an existing site, for redesigns (Redesign mode) and audits (Audit mode).
// Lists pages, titles, descriptions, H1s, forms and where they send, tracking scripts, images
// without alt, OG/favicon, plus site-wide colours, fonts, logo and social links.
// It never changes anything.
//
// Usage:
//   node scripts/audit-site.mjs <https://site.com | folder-with-html> [--max 25] [--top-level] [--out .unslopsite/audit]
//   --top-level   only pages one level deep (/, /pricing, /blog) — skips /blog/post-1 etc. Good for big blogs/shops.
// Social links are split into the owner's own profiles (header/nav/footer, rel="me", social/contact blocks, or
// repeated on most pages) and third-party links (in body text, e.g. citing someone else), plus share buttons.
//   node scripts/audit-site.mjs --compare old/site-audit.json new/site-audit.json
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadPlaywright, launch, parseArgs, settle, ensureDir, INSTALL_HINT } from './_lib.mjs';

const args = parseArgs(process.argv.slice(2), ['json', 'help', 'compare', 'top-level']);
if (args.help || !args._.length) {
  console.log('Usage: node scripts/audit-site.mjs <url|folder> [--max 25] [--top-level] [--out dir]\n       node scripts/audit-site.mjs --compare old.json new.json');
  process.exit(args.help ? 0 : 2);
}

// ---------------------------------------------------------------- compare mode
if (args.compare) {
  const [a, b] = args._.map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
  const key = p => p.path;
  const A = new Map(a.pages.map(p => [key(p), p])), B = new Map(b.pages.map(p => [key(p), p]));
  const lines = ['# What changed / what stayed', ''];
  const missing = [...A.keys()].filter(k => !B.has(k));
  const added = [...B.keys()].filter(k => !A.has(k));
  lines.push(`Pages: ${A.size} before → ${B.size} after.`);
  lines.push(missing.length ? `**Missing in new site (need a redirect or approval):** ${missing.join(', ')}` : 'All old page addresses still exist.');
  if (added.length) lines.push(`New pages: ${added.join(', ')}`);
  lines.push('');
  for (const [k, p] of A) {
    const q = B.get(k); if (!q) continue;
    const diffs = [];
    if (p.title !== q.title) diffs.push(`title: "${p.title}" → "${q.title}"`);
    if (p.description !== q.description) diffs.push(`description changed`);
    if (p.h1 !== q.h1) diffs.push(`H1: "${p.h1}" → "${q.h1}"`);
    const fa = p.forms.map(f => f.action).sort().join('|'), fb = q.forms.map(f => f.action).sort().join('|');
    if (fa !== fb) diffs.push(`**form destinations changed**: [${fa}] → [${fb}]`);
    if (p.lang !== q.lang) diffs.push(`lang: ${p.lang} → ${q.lang}`);
    if (diffs.length) lines.push(`- ${k}: ${diffs.join('; ')}`);
  }
  const ta = new Set(a.site.tracking), tb = new Set(b.site.tracking);
  const lostT = [...ta].filter(t => !tb.has(t));
  lines.push('', lostT.length ? `**Tracking missing in new site:** ${lostT.join(', ')}` : `Tracking kept: ${[...ta].join(', ') || 'none found'}`);
  if (a.site.favicon && !b.site.favicon) lines.push('**Favicon missing in new site.**');
  if (a.site.ogImage && !b.site.ogImage) lines.push('**Social preview image missing in new site.**');
  console.log(lines.join('\n'));
  process.exit(0);
}

// ---------------------------------------------------------------- audit mode
const target = args._[0];
const max = Number(args.max || 25);
const outDir = ensureDir(path.resolve(args.out || '.unslopsite/audit'));
const pw = await loadPlaywright();
if (!pw) { console.error(INSTALL_HINT + '\nNo-script fallback: references/redesign.md §Procedure step 1.'); process.exit(3); }
const browser = await launch(pw);

let startUrls = [], origin = null, isLocal = false;
if (/^https?:\/\//i.test(target)) {
  origin = new URL(target).origin;
  startUrls = [target];
  // Try sitemap.xml (and one level of sitemap index).
  try {
    const sm = await (await fetch(origin + '/sitemap.xml', { signal: AbortSignal.timeout(10000) })).text();
    let locs = [...sm.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => m[1]);
    if (/<sitemapindex/i.test(sm)) {
      const subs = locs.slice(0, 3); locs = [];
      for (const s of subs) { try { const t = await (await fetch(s, { signal: AbortSignal.timeout(10000) })).text(); locs.push(...[...t.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => m[1])); } catch {} }
    }
    startUrls.push(...locs.filter(u => u.startsWith(origin)));
  } catch { /* no sitemap */ }
} else {
  isLocal = true;
  const root = path.resolve(target);
  if (!fs.existsSync(root)) { console.error('Not found: ' + target); process.exit(1); }
  const files = [];
  const walk = p => { for (const f of fs.readdirSync(p)) { if (['node_modules', '.git', '.unslopsite'].includes(f)) continue; const fp = path.join(p, f);
    if (fs.statSync(fp).isDirectory()) walk(fp); else if (/\.html?$/i.test(f)) files.push(fp); } };
  if (fs.statSync(root).isDirectory()) walk(root); else files.push(root);
  if (!files.length) { console.error('No .html files found. For a framework project (Next.js, Astro, Vite…) start the dev server and pass its URL.'); process.exit(1); }
  startUrls = files.map(f => pathToFileURL(f).href);
  origin = 'file://';
}

const topLevel = !!args['top-level'];
const depthOk = u => { if (!topLevel || origin === 'file://') return true; try { return new URL(u).pathname.split('/').filter(Boolean).length <= 1; } catch { return false; } };
const skippedDeep = new Set();
const seen = new Set(), queue = [...new Set(startUrls)].filter(u => depthOk(u) || (skippedDeep.add(u), false)), pages = [];
const norm = u => { try { const x = new URL(u); x.hash = ''; if (x.protocol !== 'file:') x.search = ''; return x.href.replace(/\/$/, '') || x.href; } catch { return null; } };
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

while (queue.length && pages.length < max) {
  const u = norm(queue.shift()); if (!u || seen.has(u)) continue; seen.add(u);
  const page = await ctx.newPage();
  let status = null, rawTextLen = null;
  try {
    const resp = await page.goto(u, { waitUntil: 'domcontentloaded', timeout: 45000 });
    status = resp ? resp.status() : null;
    if (!isLocal && resp) { const raw = await resp.text(); rawTextLen = raw.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ').length; }
    await settle(page, 800);
    const info = await page.evaluate(() => {
      const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
      const meta = n => q(`meta[name="${n}"]`)?.content?.trim() || null, prop = n => q(`meta[property="${n}"]`)?.content?.trim() || null;
      const html = document.documentElement.outerHTML;
      const tracking = new Set();
      const T = [[/G-[A-Z0-9]{6,12}/g, 'Google Analytics'], [/UA-\d{4,10}-\d+/g, 'Google Analytics (UA)'], [/GTM-[A-Z0-9]{4,9}/g, 'Google Tag Manager'],
        [/AW-\d{6,12}/g, 'Google Ads']];
      for (const [re, name] of T) for (const m of html.match(re) || []) tracking.add(`${name} ${m}`);
      const scripts = qa('script[src]').map(s => s.src).join(' ') + ' ' + qa('script:not([src])').map(s => s.textContent.slice(0, 2000)).join(' ');
      const S = [['fbq(', 'Meta Pixel'], ['connect.facebook.net', 'Meta Pixel'], ['plausible.io', 'Plausible'], ['umami', 'Umami'], ['usefathom', 'Fathom'],
        ['hotjar', 'Hotjar'], ['clarity.ms', 'Microsoft Clarity'], ['segment.com', 'Segment'], ['mixpanel', 'Mixpanel'], ['posthog', 'PostHog'],
        ['snap.licdn.com', 'LinkedIn Insight'], ['analytics.tiktok', 'TikTok Pixel'], ['intercom', 'Intercom'], ['crisp.chat', 'Crisp'], ['tawk.to', 'Tawk.to'],
        ['vercel-insights', 'Vercel Analytics'], ['va.vercel-scripts', 'Vercel Analytics'], ['cloudflareinsights', 'Cloudflare Web Analytics']];
      for (const [needle, name] of S) if (scripts.toLowerCase().includes(needle)) tracking.add(name);
      const forms = qa('form').map(f => ({ action: f.getAttribute('action') || '(handled by JavaScript)', method: (f.getAttribute('method') || 'get').toLowerCase(),
        fields: [...f.querySelectorAll('input,textarea,select')].filter(i => i.type !== 'hidden' && i.type !== 'submit').map(i => i.name || i.type || i.tagName.toLowerCase()).slice(0, 12) }));
      const embeds = qa('iframe[src]').map(i => { try { return new URL(i.src).hostname; } catch { return i.src.slice(0, 60); } });
      return {
        title: document.title.trim(), description: meta('description'), h1: q('h1')?.innerText.trim().replace(/\s+/g, ' ').slice(0, 160) || null,
        h1Count: qa('h1').length, h2: qa('h2').map(h => h.innerText.trim().replace(/\s+/g, ' ').slice(0, 80)).filter(Boolean).slice(0, 20),
        canonical: q('link[rel=canonical]')?.href || null, lang: document.documentElement.lang || null, robots: meta('robots'),
        ogTitle: prop('og:title'), ogImage: prop('og:image'), favicon: q('link[rel~=icon]')?.href || null, generator: meta('generator'),
        forms, tracking: [...tracking], embeds: [...new Set(embeds)],
        images: document.images.length, imagesNoAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
        words: (document.body?.innerText || '').split(/\s+/).filter(Boolean).length,
        links: qa('a[href]').map(a => a.href),
        mailto: [...new Set(qa('a[href^="mailto:"]').map(a => a.getAttribute('href').slice(7).split('?')[0]))],
        tel: [...new Set(qa('a[href^="tel:"]').map(a => a.getAttribute('href').slice(4)))],
        ...(() => {
          const SOC = /(^|\.)(twitter|x|linkedin|facebook|instagram|youtube|github|tiktok|discord|threads|bsky|medium|dribbble|behance|pinterest|reddit)\.(com|app|net)\/|youtu\.be\//i;
          const SHARE = /sharer\.php|intent\/tweet|share\?url|sharing\/share-offsite|shareArticle|pinterest\.com\/pin\/create/i;
          const MSG = /^https?:\/\/(wa\.me|api\.whatsapp\.com|t\.me|m\.me|discord\.gg)\//i;
          const own = new Set(), other = new Set(), share = new Set(), messaging = new Set();
          for (const a of qa('a[href]')) {
            const h = a.href; if (MSG.test(h)) { messaging.add(h.split('?')[0]); continue; }
            if (SHARE.test(h)) { share.add(new URL(h).hostname); continue; }
            if (!SOC.test(h)) continue;
            const ownish = a.closest('header,nav,footer,address,[class*="social" i],[class*="contact" i],[id*="contact" i],[class*="connect" i],[id*="connect" i]') || /\bme\b/.test(a.rel);
            (ownish ? own : other).add(h.replace(/\?.*$/, '').replace(/\/$/, ''));
          }
          // Same handle as an owner profile (e.g. youtube.com/@alaminjh vs linkedin.com/in/alaminjh) → also the owner's.
          const handle = h => { try { const seg = new URL(h).pathname.split('/').filter(Boolean).pop() || ''; return seg.toLowerCase().replace(/[^a-z0-9]/g, ''); } catch { return ''; } };
          const ownHandles = [...own].map(handle).filter(x => x.length >= 4);
          for (const h of [...other]) { const x = handle(h); if (x.length >= 4 && ownHandles.some(o => o === x || o.startsWith(x) || x.startsWith(o))) { other.delete(h); own.add(h); } }
          return { social: [...own].slice(0, 15), socialOther: [...other].filter(h => !own.has(h)).slice(0, 15), shareButtons: [...share], messaging: [...messaging] };
        })(),
        logo: (() => { const l = q('header img, nav img, header svg, [class*="logo" i] img, [class*="logo" i] svg, a[aria-label*="home" i] img');
          return l ? (l.tagName === 'IMG' ? (l.currentSrc || l.src).slice(0, 120) : 'inline SVG') : null; })(),
        fonts: [...new Set(qa('h1,h2,h3,p,a,button').map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()))].slice(0, 6),
        colors: (() => { const c = {}; const bump = (k, w = 1) => { if (!k || /rgba\(0, 0, 0, 0\)/.test(k)) return; c[k] = (c[k] || 0) + w; };
          bump(getComputedStyle(document.body).backgroundColor, 5); bump(getComputedStyle(document.body).color, 3);
          for (const b of qa('a,button')) { const s = getComputedStyle(b); if (/btn|button|cta/i.test(b.className + '') || b.tagName === 'BUTTON') { bump(s.backgroundColor, 3); } }
          for (const h of qa('h1,h2')) bump(getComputedStyle(h).color, 1);
          return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k]) => k); })(),
      };
    });
    const p = { url: u, path: isLocal ? path.relative(path.resolve(target), new URL(u).pathname) || path.basename(new URL(u).pathname) : (new URL(u).pathname || '/'), status, ...info };
    if (rawTextLen !== null) p.builtByJavaScript = rawTextLen < 200 && info.words > 80;
    pages.push(p);
    if (!isLocal) for (const l of info.links) { const n = norm(l); if (n && n.startsWith(origin) && !seen.has(n) && !/\.(pdf|png|jpe?g|gif|svg|webp|zip|mp4)$/i.test(n)) { if (depthOk(n)) queue.push(n); else skippedDeep.add(n); } }
  } catch (e) {
    pages.push({ url: u, path: u, status, error: e.message.split('\n')[0], forms: [], tracking: [] });
  }
  await page.close();
}
await browser.close();

const uniq = arr => [...new Set(arr.flat().filter(Boolean))];
const ok = pages.filter(p => !p.error);
const site = {
  target, scannedAt: new Date().toISOString(), pagesScanned: pages.length, capped: pages.length >= max,
  tracking: uniq(ok.map(p => p.tracking)), fonts: uniq(ok.map(p => p.fonts)).slice(0, 8), colors: uniq(ok.map(p => p.colors)).slice(0, 8),
  logo: ok.find(p => p.logo)?.logo || null,
  // Owner's profiles: in header/footer/contact blocks on any page, or linked from at least half the pages.
  social: (() => { const cnt = {}; for (const p of ok) for (const h of new Set([...(p.social || []), ...(p.socialOther || [])])) cnt[h] = (cnt[h] || 0) + 1;
    return uniq([...ok.map(p => p.social || []), Object.keys(cnt).filter(h => ok.length > 2 && cnt[h] >= ok.length / 2)]); })(),
  socialOther: [], shareButtons: uniq(ok.map(p => p.shareButtons || [])), messaging: uniq(ok.map(p => p.messaging || [])),
  topLevelOnly: topLevel, deeperPagesSkipped: skippedDeep.size, emails: uniq(ok.map(p => p.mailto)), phones: uniq(ok.map(p => p.tel)),
  favicon: ok.some(p => p.favicon), ogImage: ok.some(p => p.ogImage), languages: uniq(ok.map(p => p.lang)), generator: uniq(ok.map(p => p.generator)),
  formDestinations: uniq(ok.map(p => p.forms.map(f => f.action))), embeds: uniq(ok.map(p => p.embeds)),
};
site.socialOther = uniq(ok.map(p => p.socialOther || [])).filter(h => !site.social.includes(h)).slice(0, 25);
for (const p of pages) delete p.links;
const out = { site, pages };
fs.writeFileSync(path.join(outDir, 'site-audit.json'), JSON.stringify(out, null, 2));

const esc = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const md = [`# Site audit: ${target}`, '', `Scanned ${pages.length} page(s)${site.capped ? ` (capped at ${max}; use --max to scan more)` : ''} on ${site.scannedAt}. Read-only; nothing was changed.${topLevel ? ` Top-level pages only; ${site.deeperPagesSkipped} deeper page(s) found but not scanned.` : ''}`, '',
  '## Site-wide', `- Logo: ${site.logo || 'not found'}`, `- Colours (most used): ${site.colors.join(', ') || '-'}`, `- Fonts: ${site.fonts.join(', ') || '-'}`,
  `- Languages: ${site.languages.join(', ') || 'no lang attribute'}`, `- Tracking (keep these): ${site.tracking.join(', ') || 'none found'}`,
  `- Form destinations (keep these): ${site.formDestinations.join(', ') || 'no forms'}`, `- Embeds: ${site.embeds.join(', ') || 'none'}`,
  `- Contact: ${[...site.emails, ...site.phones].join(', ') || 'none found'}`, `- Messaging (owner): ${site.messaging.join(', ') || 'none'}`,
  `- Social, the owner's own profiles (keep these): ${site.social.join(', ') || 'none'}`,
  `- Social, third-party links in content (not the owner's; don't put in the footer): ${site.socialOther.join(', ') || 'none'}`,
  ...(site.shareButtons.length ? [`- Share buttons to: ${site.shareButtons.join(', ')}`] : []),
  `- Favicon: ${site.favicon ? 'yes' : '**missing**'} · Social preview image: ${site.ogImage ? 'yes' : '**missing**'}`, `- Built with (generator tag): ${site.generator.join(', ') || 'unknown'}`, '',
  '## Pages', '| Page | Status | Title | Description | H1 | Forms | Img no alt |', '|---|---|---|---|---|---|---|',
  ...pages.map(p => p.error ? `| ${esc(p.path)} | error | ${esc(p.error)} | | | | |` :
    `| ${esc(p.path)} | ${p.status ?? ''} | ${esc(p.title)} | ${p.description ? esc(p.description.slice(0, 90)) : '**missing**'} | ${esc(p.h1) || '**none**'}${p.h1Count > 1 ? ` (+${p.h1Count - 1})` : ''} | ${p.forms.map(f => esc(f.action)).join(', ') || '-'} | ${p.imagesNoAlt} |`),
  '', '## Notes',
  ...(pages.some(p => p.builtByJavaScript) ? ['- Some pages are built by JavaScript (little text in the raw HTML). Search engines may see less than visitors do.'] : []),
  '- Treat this as a draft. Confirm anything important with the owner (especially where forms send and which tracking must stay).',
  '- Next: screenshots with scripts/shoot.mjs, then fill the keep/change table in BRIEF.md.'];
fs.writeFileSync(path.join(outDir, 'site-audit.md'), md.join('\n'));
if (args.json) console.log(JSON.stringify(out, null, 2)); else console.log(md.join('\n') + `\n\nSaved: ${path.relative(process.cwd(), path.join(outDir, 'site-audit.json'))} and site-audit.md`);
process.exit(0);
