#!/usr/bin/env node
// Self-critique loop, step 1: shoot the page, lint it, and write .unslopsite/critique.md, a worksheet the
// agent (or a fresh-eyes sub-agent) fills in while LOOKING at the screenshots. See references/self-critique.md.
//
// Usage: node scripts/critique.mjs <url | file.html | folder> [--out .unslopsite] [--round N]
// Exit:  0 = worksheet written · 1 = page failed · 3 = Playwright missing
// It never decides "AI-made or not". It lists flags, screenshot paths and the questions a hostile reviewer asks.
import path from 'node:path';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs, ensureDir } from './_lib.mjs';

const args = parseArgs(process.argv.slice(2), ['help']);
if (args.help || !args._.length) { console.log('Usage: node scripts/critique.mjs <url|file.html|folder> [--out .unslopsite] [--round N]'); process.exit(args.help ? 0 : 2); }
const here = path.dirname(fileURLToPath(import.meta.url));
const out = ensureDir(path.resolve(args.out || '.unslopsite'));
const round = Number(args.round || 1);
const shotsDir = ensureDir(path.join(out, 'shots', `round-${round}`));
const target = args._[0];

const run = (script, extra) => {
  try { return execFileSync(process.execPath, [path.join(here, script), target, ...extra], { encoding: 'utf8', maxBuffer: 64 << 20 }); }
  catch (e) { if (e.status === 3) { console.error(e.stdout || e.stderr); process.exit(3); } if (e.status === 4 || e.status === 0) return e.stdout; if (e.stdout) return e.stdout; console.error('Failed: ' + (e.stderr || e.message).split('\n')[0]); process.exit(1); }
};
const lint = JSON.parse(run('lint-slop.mjs', ['--json']));
run('shoot.mjs', ['--out', shotsDir, '--slices']);
const allShots = fs.readdirSync(shotsDir).filter(f => /\.png$/.test(f)).sort();
const shots = allShots.filter(f => !/-slice-/.test(f)).map(f => path.relative(process.cwd(), path.join(shotsDir, f)));
const slices = allShots.filter(f => /-slice-/.test(f)).map(f => path.relative(process.cwd(), path.join(shotsDir, f)));
const c = lint.details?.desktop?.craft || null;

const rows = lint.flags.filter(f => f.weight > 0 || f.waived).map(f => `| ${f.id} | ${f.waived ? 'waived' : lint.bans.includes(f.id) ? 'BAN' : 'CAP'} | ${f.msg.replace(/\|/g, '/').slice(0, 180)} | _what you see in the shot_ | _the fix, from slop-tells.md_ |`);
const md = `# Critique, round ${round}

Target: ${lint.url || target}
Lint: ${lint.tells.length} distinct tells (${lint.tellTier.toUpperCase()}), ${lint.bans.length} open BAN-tier, weighted ${lint.total} (${lint.level}).
H1: "${lint.h1 || ''}"

## Screenshots (open every one before writing a word)
${shots.map(s => `- ${s}`).join('\n') || '- (none written; check shoot.mjs output)'}

## Slices at real size (v2.1: open these; the full-page shot is a thumbnail)
${slices.map(s => `- ${s}`).join('\n') || '- (none)'}

## Craft measurements (premium-craft.md targets in brackets)
${c ? `- H1: ${Math.round(c.h1?.size || 0)}px, tracking ${c.h1?.trackingEm}em [−0.02 to −0.045], ${c.h1?.lines} lines [2–4], H1:body ${c.ratio} [≥ 3.3]
- Focal object: ${c.focal ? `${c.focal.tag} (${c.focal.kind}), ${Math.round(c.focal.share * 100)}% of the first screen [≥ 35%; ≥ 55% product hero], ${c.focal.textItems ?? '–'} readable items [≥ 12 in a mock]` : 'none found'}
- Small detail text in the first screen: ${c.smallTextFirstScreen} · 1px rings: ${c.rings} · darkest large surface L=${c.surfaces?.minLum} · dark share ${Math.round((c.surfaces?.darkShare || 0) * 100)}%` : '- (browser mode only)'}

## Lint flags (confirm each against the screenshot; a flag is a lead, not a verdict)
| id | tier | lint says | evidence in the shot | fix |
|---|---|---|---|---|
${rows.join('\n') || '| (none) | | | | |'}

## Tells the lint cannot see (answer each with yes/no + where)
1. Squint test: does the first screen look like a template you have seen this year? Which one?
2. Default twin: would a generic "${'modern SaaS landing page'}" prompt give you this same layout? What is different?
3. Subject: is the product, the place or the person visible in the first screen, or only decoration?
4. Rhythm: do 3+ sections in a row share one shape (heading + grid of cards)?
5. Copy: read the H1 and first paragraph aloud. Could a competitor paste them unchanged?
6. Proof: is every number, logo, quote and name real and sourced, or a [[CONFIRM]] placeholder?
7. Type and colour: are the fonts and accent from DESIGN.md with a written reason, or from habit?
8. Phone: at 390px, is anything cramped, clipped, overlapping or hidden?
9. Focal: does ONE specific object own the first screen, dense and honest (premium-craft.md §6)? Or is it small, sparse or decorative?
10. Empty: is any stretch of the page (a slice) mostly empty background with one line of text?
11. Leaks: does any sentence talk about the page, the brief or the process instead of the subject ("not an agency", "this page is")?
12. Mirror: would a neighbouring prompt in this category get this same hero, palette and section order (direction.md §4b)?
13. Screen budget: does any screen carry more than ~80 words of body copy (page-anatomy.md §3)?
14. Taste: run \`node scripts/benchmark.mjs ${target} --round ${round}\` and score against two references (taste-benchmark.md).

## Hostile reviewer prompt (give this to a fresh sub-agent with the screenshots, not your reasoning)
> You are a designer who posts "this site is AI-generated" call-outs. Look only at these screenshots.
> First word: ship, fix, rebuild (the first screen fails as a whole) or recapture (a screenshot is blank or wrong).
> Then list every detail that gives it away, most damning first, each with where it is on the page (at most 8).
> Name any heading that would pass unchanged on a competitor's page. Then name the 3 changes that would make you
> unsure it was generated. On a redesign, also answer: what did the old page do better? No praise.

## Verdict for this round
- Open BAN-tier tells: ${lint.bans.length} (must be 0, or waived with the brief's reason in .unslopsite/waivers.json)
- Distinct tells: ${lint.tells.length} (target 0–1; 2–3 = keep fixing; 4+ = redo the direction)
- Next round fixes (max 5, biggest first):
  1.
`;
fs.writeFileSync(path.join(out, 'critique.md'), md);
console.log(`Wrote ${path.relative(process.cwd(), path.join(out, 'critique.md'))} · ${lint.tells.length} tells (${lint.tellTier}) · ${lint.bans.length} open BAN · ${shots.length} screenshots in ${path.relative(process.cwd(), shotsDir)}`);
