#!/usr/bin/env node
// Redesign safety net (modes/redesign.md §3): record what a site WIRES before a redesign, then check the new version kept it.
// Idea credited to Hallmark's `sloplint --before / --kept` (github.com/Nutlope/hallmark, MIT); this is an independent rewrite.
//
// Usage:
//   node scripts/kept.mjs --before <folder | file.html | url> [more…] [--out .unslopsite/kept-before.json]
//   node scripts/kept.mjs --after  <folder | file.html | url> [more…] [--record .unslopsite/kept-before.json] [--json]
// Reads HTML plus JSX/TSX/Vue/Svelte/Astro source (static, no browser). A URL is fetched as served HTML (pages built only by
// JavaScript: point it at the source folder instead).
// MUST keep (missing = FAIL): links (href), form actions, field names, buttons/handlers, test hooks (data-testid), script
//   sources, tracking IDs (GA/GTM/Meta/Plausible…).
// SHOULD keep (missing = WARN): page titles, meta descriptions, canonical URLs, headings (h1–h3), element ids, images.
// Drop something on purpose: add it to .unslopsite/dropped.json  {"link:/blog": "owner is retiring the blog (intake answer 4)"}.
// Exit: 0 = ran and nothing MUST-keep is missing · 2 = usage · 4 = a MUST-keep item is missing and not in dropped.json.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from './_lib.mjs';

const args = parseArgs(process.argv.slice(2), ['before', 'after', 'json', 'help']);
if (args.help || !args._.length || (!args.before && !args.after)) {
  console.log('Usage: node scripts/kept.mjs --before <target…> [--out file] | --after <target…> [--record file] [--json]');
  process.exit(args.help ? 0 : 2);
}
const SRC = /\.(html?|jsx|tsx|vue|svelte|astro|mdx)$/i;
const SKIP = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'out', '.unslopsite', '.hallmark', 'coverage']);

async function collect(targets) {
  const docs = [];
  for (const t of targets) {
    if (/^https?:\/\//i.test(t)) {
      try { const r = await fetch(t, { redirect: 'follow' }); docs.push({ file: t, text: await r.text() }); }
      catch (e) { console.error(`Could not fetch ${t}: ${e.message}`); }
      continue;
    }
    const walk = p => {
      const st = fs.statSync(p);
      if (st.isDirectory()) { for (const f of fs.readdirSync(p)) if (!SKIP.has(f)) walk(path.join(p, f)); }
      else if (SRC.test(p)) docs.push({ file: p, text: fs.readFileSync(p, 'utf8') });
    };
    walk(t);
  }
  return docs;
}

const clean = s => s.replace(/<[^>]+>|\{[^}]*\}/g, ' ').replace(/&amp;/g, '&').replace(/&[#\w]+;/g, ' ').replace(/\s+/g, ' ').trim();
const normHref = h => {
  h = h.trim();
  if (/^(javascript:|data:|#$|\{)/i.test(h) || !h) return null;
  h = h.replace(/^https?:\/\/[^/]+(?=\/)/i, m => m.toLowerCase()).replace(/(^|\/)index\.html?$/i, '$1').replace(/\.html?$/i, '');
  if (!/^[a-z]+:|^\/\//i.test(h)) h = '/' + h.replace(/^(\.\/|\/)+/, '');
  return h.length > 1 ? h.replace(/\/$/, '') : h;
};

function extract(docs) {
  const must = new Map(), should = new Map();
  const put = (m, key, file) => { if (!m.has(key)) m.set(key, file); };
  for (const { file, text } of docs) {
    const t = text.replace(/<!--[\s\S]*?-->/g, '');
    for (const m of t.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)) { const h = normHref(m[1]); if (h && !/\.(css|ico|png|svg|woff2?|webmanifest)$/i.test(h) && !/fonts\.(googleapis|gstatic)/.test(h)) put(must, `link:${h}`, file); }
    for (const m of t.matchAll(/<form\b[^>]*>/gi)) {
      const action = (m[0].match(/\baction\s*=\s*["']([^"']*)["']/i) || [])[1] ?? '(same page)';
      put(must, `form:${normHref(action) || action}`, file);
    }
    for (const m of t.matchAll(/<(input|select|textarea)\b[^>]*\bname\s*=\s*["']([^"']+)["']/gi)) put(must, `field:${m[2]}`, file);
    for (const m of t.matchAll(/\bdata-testid\s*=\s*["']([^"']+)["']/gi)) put(must, `testid:${m[1]}`, file);
    for (const m of t.matchAll(/\bon(click|submit|change)\s*=\s*["{]([^"}]{1,60})/gi)) put(must, `handler:${m[1].toLowerCase()}:${m[2].trim().replace(/\(.*$/, '')}`, file);
    for (const m of t.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)) put(must, `script:${m[1].replace(/\?.*$/, '')}`, file);
    for (const m of t.matchAll(/\b(G-[A-Z0-9]{6,12}|GTM-[A-Z0-9]{4,10}|UA-\d{4,10}-\d{1,4}|AW-\d{6,12})\b/g)) put(must, `tracking:${m[1]}`, file);
    if (/fbq\(\s*['"]init['"]/.test(t)) put(must, 'tracking:meta-pixel', file);
    if (/plausible\.io\/js/.test(t)) put(must, 'tracking:plausible', file);
    for (const m of t.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)) { const v = clean(m[1]); if (v) put(should, `title:${v}`, file); }
    for (const m of t.matchAll(/<meta\b[^>]*name\s*=\s*["']description["'][^>]*>/gi)) { const v = (m[0].match(/content\s*=\s*["']([^"']*)["']/i) || [])[1]; if (v) put(should, `description:${v.trim()}`, file); }
    for (const m of t.matchAll(/<link\b[^>]*rel\s*=\s*["']canonical["'][^>]*>/gi)) { const v = (m[0].match(/href\s*=\s*["']([^"']*)["']/i) || [])[1]; if (v) put(should, `canonical:${v}`, file); }
    for (const m of t.matchAll(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/gi)) { const v = clean(m[2]); if (v && v.length < 160) put(should, `heading:${v.toLowerCase()}`, file); }
    for (const m of t.matchAll(/\bid\s*=\s*["']([A-Za-z][\w:-]*)["']/g)) put(should, `id:${m[1]}`, file);
    for (const m of t.matchAll(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)) if (!/^data:/i.test(m[1])) put(should, `image:${path.basename(m[1].replace(/\?.*$/, ''))}`, file);
  }
  return { must: Object.fromEntries(must), should: Object.fromEntries(should) };
}

const docs = await collect(args._);
if (!docs.length) { console.error('No HTML or component source found in the target.'); process.exit(2); }
const rec = extract(docs);

if (args.before) {
  const out = typeof args.out === 'string' ? args.out : '.unslopsite/kept-before.json';
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ recorded: new Date().toISOString(), targets: args._, files: docs.length, ...rec }, null, 2));
  console.log(`Recorded ${Object.keys(rec.must).length} must-keep and ${Object.keys(rec.should).length} should-keep items from ${docs.length} file(s) → ${out}`);
  process.exit(0);
}

const recordPath = typeof args.record === 'string' ? args.record : '.unslopsite/kept-before.json';
if (!fs.existsSync(recordPath)) { console.error(`No record at ${recordPath}. Run --before on the old site first.`); process.exit(2); }
const before = JSON.parse(fs.readFileSync(recordPath, 'utf8'));
let dropped = {};
for (const p of ['.unslopsite/dropped.json', path.join(path.dirname(recordPath), 'dropped.json')]) if (fs.existsSync(p)) { dropped = JSON.parse(fs.readFileSync(p, 'utf8')); break; }
const lostMust = Object.keys(before.must).filter(k => !(k in rec.must));
const lostShould = Object.keys(before.should).filter(k => !(k in rec.should));
const fail = lostMust.filter(k => !(k in dropped));
const report = { record: recordPath, fail, waived: lostMust.filter(k => k in dropped).map(k => ({ item: k, reason: dropped[k] })), warn: lostShould, added: Object.keys(rec.must).filter(k => !(k in before.must)) };
if (args.json) console.log(JSON.stringify(report, null, 2));
else {
  console.log(`# Kept check (before: ${before.targets.join(', ')} → after: ${args._.join(', ')})`);
  console.log(`FAIL (must keep, now missing): ${fail.length}`); for (const k of fail) console.log(`  - ${k}   (was in ${before.must[k]})`);
  if (report.waived.length) { console.log(`Dropped on purpose: ${report.waived.length}`); for (const w of report.waived) console.log(`  - ${w.item}: ${w.reason}`); }
  console.log(`WARN (should keep, now missing): ${lostShould.length}`); for (const k of lostShould.slice(0, 40)) console.log(`  - ${k}`);
  if (lostShould.length > 40) console.log(`  … ${lostShould.length - 40} more (use --json)`);
  console.log(`New must-keep items in the redesign: ${report.added.length}`);
  console.log(fail.length ? 'KEPT GATE: OPEN. Restore each FAIL item, or record why in .unslopsite/dropped.json and tell the owner.' : 'KEPT GATE: passed.');
}
process.exit(fail.length ? 4 : 0);
