#!/usr/bin/env node
// Audit mode (modes/audit.md): one command that gathers the evidence and writes a scored report skeleton.
// Runs lint-slop.mjs (--json) and shoot.mjs (1440 + 390) on the target, then writes .unslopsite/audit/AUDIT.md with:
// the AI-look verdict, pre-filled scores where a measurement exists, P0/P1/P2 fixes from the evidence, and the judged
// rows the agent must fill from the screenshots. It never changes the audited site.
//
// v3.1: web-floor failures go to P0; every run is saved in .unslopsite/visits/ and the report opens with what changed
// since the last audit of the same target.
// Usage:
//   node scripts/audit-report.mjs <url | file.html | folder> [--out .unslopsite/audit] [--no-shots]
// Without Playwright it falls back to lint-slop --static and says the visual checks were not run.
// Exit: 0 = report written · 2 = usage.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs, ensureDir } from './_lib.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs(process.argv.slice(2), ['no-shots', 'help']);
if (args.help || !args._.length) {
  console.log('Usage: node scripts/audit-report.mjs <url|file.html|folder> [--out .unslopsite/audit] [--no-shots]');
  process.exit(args.help ? 0 : 2);
}
const target = args._[0];
const out = ensureDir(typeof args.out === 'string' ? args.out : '.unslopsite/audit');
const run = (script, extra) => spawnSync(process.execPath, [path.join(here, script), target, ...extra], { encoding: 'utf8', maxBuffer: 64 << 20 });

let lint, mode = 'browser';
let r = run('lint-slop.mjs', ['--json']);
if (r.status === 3 || !r.stdout.trim().startsWith('{')) { mode = 'static'; r = run('lint-slop.mjs', ['--json', '--static']); }
try { lint = JSON.parse(r.stdout); } catch { console.error('lint-slop did not return JSON:\n' + (r.stderr || r.stdout).slice(0, 800)); process.exit(1); }
fs.writeFileSync(path.join(out, 'lint.json'), JSON.stringify(lint, null, 2));

let shots = null;
if (!args['no-shots'] && mode === 'browser') {
  const s = run('shoot.mjs', ['--out', path.join(out, 'shots'), '--slices']);
  const rp = path.join(out, 'shots', 'shoot-report.json');
  if (s.status === 0 && fs.existsSync(rp)) shots = JSON.parse(fs.readFileSync(rp, 'utf8'));
}

// ---------- evidence → findings
const flags = lint.flags || [];
const byId = Object.fromEntries(flags.map(f => [f.id, f]));
const bans = lint.bans || [];
const tells = lint.tells || [];
const perf = lint.perf || {};
const P0 = [], P1 = [], P2 = [];
const TRUTH = new Set(['unsourced-proof', 'brief-leak', 'fake-proof', 'placeholder']);
const floor = lint.floor || [];
for (const id of floor) P0.push(`**${id}** (web floor: some visitors cannot use the page): ${byId[id]?.msg || 'see lint.json'}`);
for (const id of bans.filter(b => !floor.includes(b))) (TRUTH.has(id) ? P0 : P1).push(`**${id}** (BAN-tier): ${byId[id]?.msg || 'see lint.json'}`);
for (const id of tells.filter(t => !bans.includes(t))) P2.push(`**${id}**: ${byId[id]?.msg || 'see lint.json'}`);
if ((lint.placeholders || []).length) P0.push(`Open placeholders on the page: ${lint.placeholders.slice(0, 5).join(' | ')}`);
const vps = shots ? shots.pages.flatMap(p => p.viewports.map(v => ({ ...v, page: p.name }))) : [];
for (const v of vps) {
  if (v.horizontalOverflowPx > 0) P0.push(`Sideways scroll at ${v.width}px on ${v.page} (${v.horizontalOverflowPx}px): ${(v.overflowElements || []).slice(0, 3).join(', ')}`);
  if ((v.brokenImages || []).length) P0.push(`Broken images at ${v.width}px: ${v.brokenImages.slice(0, 3).join(', ')}`);
  if (v.h1Visible === false) P0.push(`H1 not visible at ${v.width}px on ${v.page}`);
  if ((v.motion?.stillInvisibleCount || 0) > 0) P1.push(`${v.motion.stillInvisibleCount} element(s) still invisible after load at ${v.width}px (scroll reveals that never finish; content must show without motion)`);
  if ((v.consoleErrors || []).length) P1.push(`${v.consoleErrors.length} console error(s) at ${v.width}px: ${v.consoleErrors[0].slice(0, 120)}`);
  if (v.width < 500 && v.tapTargetsUnder24px > 0) P2.push(`${v.tapTargetsUnder24px} tap target(s) under 24px on phone`);
}
const uniq = a => [...new Set(a)];
for (const f of lint.finish || []) P2.push(`Finish: ${f}`);

// ---------- scores (0–10). Measured where possible; judged rows are left for the agent.
const clamp = n => Math.max(0, Math.min(10, Math.round(n)));
const notSlop = clamp(10 - (lint.total || 0) * 0.6 - bans.length * 0.5);
let speed = null;
if (perf.measured) {
  speed = 10;
  if (perf.lcp > 2500) speed -= perf.lcp > 4000 ? 4 : 2;
  if (perf.totalKB > 500) speed -= perf.totalKB > 1500 ? 3 : 1.5;
  if (perf.jsKB > 100) speed -= 1.5;
  if (perf.fontFiles > 4) speed -= 1;
  if (perf.cls > 0.1) speed -= 2;
  speed = clamp(speed);
}
const finishText = (lint.finish || []).join(' ');
const seoMiss = ['meta description', 'JSON-LD', 'canonical', 'title', 'Open Graph', 'favicon', 'lang'].filter(k => finishText.toLowerCase().includes(k.toLowerCase())).length;
const seo = clamp(10 - seoMiss * 1.5);
const tier = (lint.tellTier || 'low').toUpperCase();
const verdict = tier === 'HIGH' ? 'Looks generated: a visitor who has seen AI sites will likely notice.'
  : tier === 'MEDIUM' ? 'Some generated-looking patterns: noticeable to designers, fixable without a rebuild.'
  : 'Few or no generated-looking patterns found by the checks (judge the screenshots before agreeing).';
const shotList = vps.map(v => `- ${v.page} ${v.width}px: ${path.relative(process.cwd(), v.files.firstScreen)}`).join('\n');

// ---------- visits: keep a dated record so the next audit can say what got better or worse (idea: unslop-anything).
const visitsDir = ensureDir(path.join(path.dirname(out), 'visits'));
const stamp = new Date(); const pad = n => String(n).padStart(2, '0');
const visitName = `${stamp.getFullYear()}-${pad(stamp.getMonth() + 1)}-${pad(stamp.getDate())}-${pad(stamp.getHours())}${pad(stamp.getMinutes())}.json`;
const prevFiles = fs.readdirSync(visitsDir).filter(f => f.endsWith('.json') && f !== visitName).sort();
let prev = null; try { if (prevFiles.length) prev = JSON.parse(fs.readFileSync(path.join(visitsDir, prevFiles.at(-1)), 'utf8')); } catch { prev = null; }
const visit = { target, date: stamp.toISOString(), mode, notSlop, seo, speed, tells: tells.length, bans: bans.length, floor: floor.length, tellIds: tells, P0: uniq(P0).length, P1: uniq(P1).length };
if (prev && prev.target !== target) prev = null;
fs.writeFileSync(path.join(visitsDir, visitName), JSON.stringify(visit, null, 2));
const delta = (k, better = 'up') => { if (!prev || prev[k] == null || visit[k] == null) return ''; const d = visit[k] - prev[k]; if (!d) return `${k} same (${visit[k]})`; const good = better === 'up' ? d > 0 : d < 0; return `${k} ${prev[k]} → ${visit[k]} (${good ? 'better' : 'worse'})`; };
const sinceLast = prev ? [delta('notSlop'), delta('seo'), delta('speed'), delta('tells', 'down'), delta('bans', 'down'), delta('floor', 'down'), delta('P0', 'down')].filter(Boolean).join(' · ') : '';
const fixedTells = prev ? (prev.tellIds || []).filter(t => !tells.includes(t)) : [];
const newTells = prev ? tells.filter(t => !(prev.tellIds || []).includes(t)) : [];

const md = `# Site audit: ${target}
Date: ${new Date().toLocaleDateString('en-CA')} · Checks: ${mode === 'browser' ? 'browser render (1440 + 390) + lint' : 'static source lint only (no browser: visual and speed checks NOT run)'}
Evidence: \`${path.relative(process.cwd(), path.join(out, 'lint.json'))}\`${shots ? `, screenshots in \`${path.relative(process.cwd(), path.join(out, 'shots'))}\`` : ''}

${prev ? `## Since the last audit (${prev.date.slice(0, 10)})
- ${sinceLast || 'no measured change'}
- Gone: ${fixedTells.join(', ') || 'none'} · New: ${newTells.join(', ') || 'none'}

` : ''}## 1. Verdict (2 lines)
- **AI-look: ${tier}** (${tells.length} distinct patterns, ${bans.length} BAN-tier; Krebs scale 0–1 low · 2–3 medium · 4+ high). ${verdict}
- **Overall:** [judge after filling §2: one sentence a non-designer understands]

## 2. Scores (0–10, higher is better)
| Area | Score | Evidence (what you saw, where) |
|---|---|---|
| Not-slop (distinctive, made for this product) | ${notSlop} (lint) → [confirm from screenshots] | ${tells.slice(0, 8).join(', ') || 'no patterns flagged'} |
| Visual craft (focal object, type, spacing, edges) | [judge] | [premium-craft.md §8 checklist; taste-benchmark.md if needed] |
| Clarity and UX (what it is, who for, what to do next in 5 s) | [judge] | [H1: "${(lint.h1 || '').slice(0, 90)}"] |
| Copy and message | [judge] | [copy-tells found: ${tells.filter(t => /words|phrases|frame|cast|headings|h1|cta|leak|botspl|reassur|stacc|subtitle/.test(t)).join(', ') || 'none'}] |
| Trust and product truth (real proof, numbers agree, honest states) | [judge] | [product-truth.md; unsourced proof: ${bans.includes('unsourced-proof') ? 'YES' : 'none flagged'}] |
| SEO basics | ${seo} (checks) | ${(lint.finish || []).filter(f => /meta|JSON-LD|canonical|title|lang|OG|favicon/i.test(f)).join('; ') || 'title, meta, canonical, OG present'} |
| Speed | ${speed ?? 'not measured'} | ${perf.measured ? `LCP ${perf.lcp} ms (lab, one load) · ${perf.totalKB} KB total · JS ${perf.jsKB} KB · ${perf.fontFiles} font files · CLS ${perf.cls}` : 'needs a browser run'} |
| Accessibility and phone | [judge] | ${floor.length ? `web floor open: ${floor.join(', ')}; ` : 'web floor checks passed; '}[390px screenshot; contrast; tap targets] |
| **Total** | [sum]/80 | |

## 3. Fixes by priority
P0 = broken, untrue or blocking (fix before anything else) · P1 = makes the site look generated or slow · P2 = polish.
For each fix write: problem a visitor feels → fix in plain words → effort (small/medium/large) → evidence.
### P0
${uniq(P0).map(x => `- ${x}`).join('\n') || '- none found by the checks [add judged P0s]'}
### P1
${uniq(P1).map(x => `- ${x}`).join('\n') || '- none found by the checks [add judged P1s]'}
### P2
${uniq(P2).slice(0, 15).map(x => `- ${x}`).join('\n') || '- none'}

## 4. What already works (keep it)
- [at least 2 specific things, with where]

## 5. Judged checks the lint cannot do (yes/no + where)
1. Squint test: does the first screen look like a template seen this year? Which?
2. Mirror test: would a competitor's prompt get this same page? Swap in a competitor's name and logo: does any line still only fit this product?
3. Focal object: does one real thing (product, work, person) own the first screen?
4. Signature: what would a visitor remember tomorrow?
5. Rhythm: 3+ sections in a row with the same shape?
6. Screen budget: any screen over ~80 words of body copy?
7. Phone: anything cramped, clipped or hidden at 390px?
8. Alive: hover a button, a link and a card, press a button, tab through the page. Does each answer (hover, press, focus ring)?
9. Hand-made: is there one real detail only this owner could know (a number, a place, a photo, a decision with its reason)?

## 6. Recommendation
- Lightest fix that settles the P0/P1 list: **polish** (only the tells) / **refresh** (new look, same layout) / **rebuild** (same content, new layout) / **reimagine**.
- Why, in one line. What only a deeper level would fix.

Screenshots:
${shotList || '- none (static run): ask for screenshots at laptop and phone width, or use the agent\'s browser tool'}
`;
fs.writeFileSync(path.join(out, 'AUDIT.md'), md);
console.log(`Wrote ${path.relative(process.cwd(), path.join(out, 'AUDIT.md'))} · AI-look ${tier} (${tells.length} patterns, ${bans.length} BAN) · P0 ${uniq(P0).length} · P1 ${uniq(P1).length} · P2 ${uniq(P2).length} · ${mode}`);
if (prev) console.log(`Since last audit: ${sinceLast || 'no measured change'}`);
console.log('Next: open the screenshots, fill every [judge] cell with evidence, then report in plain words (modes/audit.md §4).');
