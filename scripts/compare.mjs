#!/usr/bin/env node
// Side-by-side page for choosing between directions (Build / Idea: 2–3 hero directions) or for before/after (Redesign).
// Non-coders choose by looking, not by reading CSS: this writes one HTML page with the first screen of every option at
// laptop (1440) and phone (390) width, labelled A/B/C, plus a link to open each one.
// Ideas: Hallmark's compare.html, oil-ui / huashu-design "show three directions first". Our own code.
//
// Usage:
//   node scripts/compare.mjs <a.html|url> <b.html|url> [c.html|url] [--labels "Before,After"] [--out .unslopsite/compare]
//        [--notes "one line per option, separated by |"]
// Without Playwright the page uses live frames instead of screenshots (open it in a browser; same result, slower).
// Exit: 0 = written · 2 = usage.
import fs from 'node:fs';
import path from 'node:path';
import { loadPlaywright, launch, toUrl, parseArgs, settle, ensureDir } from './_lib.mjs';

const args = parseArgs(process.argv.slice(2), ['help']);
if (args.help || args._.length < 2) {
  console.log('Usage: node scripts/compare.mjs <a> <b> [c] [--labels "A,B,C"] [--notes "a|b|c"] [--out .unslopsite/compare]');
  process.exit(args.help ? 0 : 2);
}
const out = ensureDir(path.resolve(typeof args.out === 'string' ? args.out : '.unslopsite/compare'));
const targets = args._.slice(0, 4);
const labels = typeof args.labels === 'string' ? args.labels.split(',').map(s => s.trim()) : targets.map((_, i) => String.fromCharCode(65 + i));
const notes = typeof args.notes === 'string' ? args.notes.split('|').map(s => s.trim()) : [];
const urls = targets.map(t => toUrl(t));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rel = p => path.relative(out, p).split(path.sep).join('/');

const shots = [];
const pw = await loadPlaywright();
if (pw) {
  const browser = await launch(pw);
  try {
    for (let i = 0; i < urls.length; i++) {
      const row = { desk: null, phone: null };
      for (const [k, w, h, mobile] of [['desk', 1440, 900, false], ['phone', 390, 844, true]]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
        const page = await ctx.newPage();
        try { await page.goto(urls[i], { waitUntil: 'domcontentloaded', timeout: 45000 }); await settle(page, 600);
          const f = path.join(out, `${labels[i].replace(/[^a-z0-9]+/gi, '-').toLowerCase() || i}-${w}.png`);
          await page.screenshot({ path: f }); row[k] = f;
        } catch (e) { row[k] = null; console.error(`Could not load ${targets[i]} at ${w}px: ${e.message.split('\n')[0]}`); }
        await ctx.close();
      }
      shots.push(row);
    }
  } finally { await browser.close(); }
}

const cols = urls.map((u, i) => {
  const s = shots[i];
  const desk = s?.desk ? `<img src="${rel(s.desk)}" alt="${esc(labels[i])} at laptop width" loading="lazy">` : `<iframe src="${esc(u)}" title="${esc(labels[i])} at laptop width" loading="lazy"></iframe>`;
  const phone = s?.phone ? `<img class="ph" src="${rel(s.phone)}" alt="${esc(labels[i])} at phone width" loading="lazy">` : '';
  return `<article><h2>${esc(labels[i])}</h2>${notes[i] ? `<p>${esc(notes[i])}</p>` : ''}<div class="pair"><div class="d">${desk}</div>${phone ? `<div class="p">${phone}</div>` : ''}</div><a href="${esc(u)}">Open ${esc(labels[i])} full page</a></article>`;
}).join('\n');
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Compare: ${esc(labels.join(' / '))}</title>
<style>body{margin:0;font:15px/1.5 system-ui,sans-serif;background:#f4f3f0;color:#1d1d1b}header{padding:20px 28px}h1{font-size:20px;margin:0}
main{display:grid;grid-template-columns:repeat(${urls.length},minmax(0,1fr));gap:20px;padding:0 28px 28px}article{background:#fff;border:1px solid #ddd9d0;border-radius:10px;padding:14px}
h2{font-size:18px;margin:0 0 6px}article p{margin:0 0 10px;color:#55524b}.pair{display:grid;grid-template-columns:minmax(0,1fr) 22%;gap:10px;align-items:start}
.pair img,.pair iframe{width:100%;border:1px solid #e6e2da;border-radius:6px;display:block}.pair iframe{aspect-ratio:16/10;height:auto}
a{display:inline-block;margin-top:10px;color:inherit}@media (max-width:900px){main{grid-template-columns:1fr}}</style></head><body>
<header><h1>Pick one: ${esc(labels.join(' · '))}</h1><p>First screen at laptop width (left) and phone width (right). Tell me the letter, or "mix A's colours with B's layout".</p></header>
<main>${cols}</main></body></html>`;
const file = path.join(out, 'compare.html');
fs.writeFileSync(file, html);
console.log(`Wrote ${path.relative(process.cwd(), file)} (${shots.length ? 'screenshots' : 'live frames: Playwright not found'}) · ${labels.join(', ')}`);
