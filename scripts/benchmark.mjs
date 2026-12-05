#!/usr/bin/env node
// Taste benchmark (v2.1): put your first screen next to 2 real reference sites, measure the same craft values on all
// three, and write a scoring worksheet. "No AI tells" is the floor; this step asks "does it hold up next to the best?".
// See references/taste-benchmark.md.
//
// Usage: node scripts/benchmark.mjs <url | file.html | folder> [--refs url1,url2] [--subtype saas|ai|dev|founder|consumer|clinic|fintech|commerce|hospitality|education|nonprofit|local]
//          [--out .unslopsite] [--round N] [--phone]
// Writes: <out>/benchmark/round-N/side-by-side-1440.png (+ -390 with --phone), one PNG per site, and <out>/benchmark.md.
// Exit: 0 = written · 1 = your page failed · 3 = Playwright missing. A reference that fails to load is skipped and noted.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadPlaywright, launch, toUrl, parseArgs, ensureDir, settle, dismissConsent, INSTALL_HINT } from './_lib.mjs';
import { craftInPage } from './_craft.mjs';

const REFS = {
  saas: ['https://linear.app', 'https://stripe.com'],
  ai: ['https://www.raycast.com', 'https://linear.app'],
  dev: ['https://vercel.com', 'https://resend.com'],
  founder: ['https://brittanychiang.com', 'https://rauno.me'],
  consumer: ['https://www.raycast.com', 'https://www.framer.com'],
  // v4: niches beyond software. Best practice: --refs <strongest local competitor from TEARDOWN.md>,<one of these>.
  clinic: ['https://www.parsleyhealth.com', 'https://www.dentologie.com'],
  fintech: ['https://mercury.com', 'https://wise.com'],
  commerce: ['https://www.allbirds.com', 'https://www.glossier.com'],
  hospitality: ['https://www.sweetgreen.com', 'https://www.acehotel.com'],
  education: ['https://www.khanacademy.org', 'https://www.masterclass.com'],
  nonprofit: ['https://www.charitywater.org', 'https://www.khanacademy.org'],
  local: ['https://www.parsleyhealth.com', 'https://wise.com'],
};
const args = parseArgs(process.argv.slice(2), ['help', 'phone']);
if (args.help || !args._.length) { console.log('Usage: node scripts/benchmark.mjs <url|file.html|folder> [--refs url1,url2] [--subtype saas|ai|dev|founder|consumer|clinic|fintech|commerce|hospitality|education|nonprofit|local] [--out .unslopsite] [--round N] [--phone]'); process.exit(args.help ? 0 : 2); }
const out = ensureDir(path.resolve(args.out || '.unslopsite'));
const round = Number(args.round || 1);
const dir = ensureDir(path.join(out, 'benchmark', `round-${round}`));
const refs = (args.refs ? String(args.refs).split(',') : REFS[args.subtype || 'saas'] || REFS.saas).map(s => s.trim()).filter(Boolean).slice(0, 3);
let pw; try { pw = await loadPlaywright(); } catch { console.error(INSTALL_HINT); process.exit(3); }
if (!pw) { console.error(INSTALL_HINT); process.exit(3); }
const browser = await launch(pw);
const widths = args.phone ? [[1440, 900], [390, 844]] : [[1440, 900]];
const sites = [{ label: 'Yours', url: toUrl(args._[0]), mine: true }, ...refs.map(u => { const url = toUrl(u); const h = new URL(url).hostname.replace(/^www\./, ''); return { label: h || path.basename(path.dirname(new URL(url).pathname)) || 'reference', url }; })];

for (const s of sites) {
  s.shots = {};
  for (const [w, h] of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 600, hasTouch: w < 600 });
    const page = await ctx.newPage();
    try {
      await page.goto(s.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await settle(page, 2500); await dismissConsent(page).catch(() => {}); await page.waitForTimeout(400);
      const f = path.join(dir, `${s.mine ? 'yours' : s.label.replace(/[^\w.-]/g, '_')}-${w}.png`);
      await page.screenshot({ path: f }); s.shots[w] = f;
      if (w === 1440) s.craft = await page.evaluate(craftInPage).catch(() => null);
    } catch (e) { s.error = e.message.split('\n')[0]; }
    await ctx.close();
  }
  if (s.mine && s.error) { console.error(`Your page failed: ${s.error}`); await browser.close(); process.exit(1); }
}

// Side-by-side composite: render the shots in a plain HTML grid, then screenshot it.
const ok = sites.filter(s => !s.error);
for (const [w, h] of widths) {
  const scale = w === 1440 ? 0.5 : 0.8; const cw = Math.round(w * scale), ch = Math.round(h * scale);
  const html = `<!doctype html><body style="margin:0;background:#e9e9ea;font:600 15px system-ui;padding:24px;display:flex;gap:20px">${ok.map(s => `<figure style="margin:0"><figcaption style="margin-bottom:8px;color:#222">${s.label}</figcaption><img src="${pathToFileURL(s.shots[w]).href}" style="width:${cw}px;height:${ch}px;display:block;border-radius:6px;box-shadow:0 0 0 1px #0002,0 8px 24px #0002"></figure>`).join('')}</body>`;
  const tmp = path.join(dir, `_compose-${w}.html`); fs.writeFileSync(tmp, html);
  const ctx = await browser.newContext({ viewport: { width: ok.length * (cw + 20) + 28, height: ch + 80 } });
  const page = await ctx.newPage(); await page.goto(pathToFileURL(tmp).href); await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(dir, `side-by-side-${w}.png`) }); await ctx.close(); fs.rmSync(tmp);
}
await browser.close();

const fmt = c => !c ? '| n/a | | | | | |' : `| ${c.h1 ? `${Math.round(c.h1.size)}px / ${c.h1.trackingEm}em / ${c.h1.lines} lines` : 'none'} | ${c.ratio ?? '?'} | ${c.focal ? `${c.focal.kind} ${Math.round(c.focal.share * 100)}%` : 'none'} | ${c.focal?.textItems ?? '–'} | ${c.smallTextFirstScreen} | ${c.rings} |`;
const rel = f => path.relative(process.cwd(), f);
const md = `# Taste benchmark, round ${round}

Open **${rel(path.join(dir, 'side-by-side-1440.png'))}**${args.phone ? ` and **${rel(path.join(dir, 'side-by-side-390.png'))}**` : ''} before writing a word.
References: ${ok.filter(s => !s.mine).map(s => s.url).join(', ') || 'none loaded'}${sites.filter(s => s.error && !s.mine).map(s => `\n- skipped ${s.url}: ${s.error} (score against references/premium-craft.md §9 instead)`).join('')}

## Measured (first screen, 1440×900)
| Site | H1 size / tracking / lines | H1:body | Focal object (share of screen) | Items in focal | Text ≤ 14px | 1px rings |
|---|---|---|---|---|---|---|
${ok.map(s => `| ${s.label} |${fmt(s.craft).slice(1)}`).join('\n')}

Targets (premium-craft.md): tracking −0.02 to −0.045em · H1:body ≥ 3.3 · focal ≥ 35% (≥ 55% product hero) · ≥ 12 items in a mock · rings on surfaces.

## Score 1–5 per axis (be the harshest designer you know; 3 = "fine template", 5 = "would sit on the reference's site")
| Axis | Yours | ${ok.filter(s => !s.mine).map(s => s.label).join(' | ')} | Evidence (what in the shot) |
|---|---|${ok.filter(s => !s.mine).map(() => '---|').join('')}---|
| Hierarchy (one thing first, squint test) | | ${ok.filter(s => !s.mine).map(() => '|').join(' ')} |
| Spacing and rhythm (scale, gaps, alignment) | | ${ok.filter(s => !s.mine).map(() => '|').join(' ')} |
| Type (size, tracking, tones, measure) | | ${ok.filter(s => !s.mine).map(() => '|').join(' ')} |
| Imagery / focal object (specific, dense, honest) | | ${ok.filter(s => !s.mine).map(() => '|').join(' ')} |
| Detail (rings, shadows, states, small text) | | ${ok.filter(s => !s.mine).map(() => '|').join(' ')} |

## Verdict from a hostile reviewer (required, v4)
Give the side-by-side image to a fresh reviewer (a sub-agent, or yourself after a break) with: "You are a design director
who rejects 9 of 10 pages. Is the first site *okay*, *good* or *best in its niche*? Name the one thing that makes it look
like a template." Paste the answer here verbatim. "Okay" fails the gate whatever the scores say.

## Gate (v4)
- Every axis of yours ≥ 3.5 (Imagery ≥ 4), average ≥ 4.3, no axis below the weaker reference, and the verdict is not "okay".
- A score of 4 or 5 needs evidence a stranger could check in the shot; "looks clean" is not evidence.
- If not: name the single biggest gap ("their focal object is 60% of the screen and dense; mine is 17% and has 4 rows"),
  fix it, re-run with --round ${round + 1}. Max 3 rounds; report the final scores honestly at hand-over.
- Never copy the reference: borrow the *quality* (density, restraint, depth), not its layout, words or images.
`;
fs.writeFileSync(path.join(out, 'benchmark.md'), md);
console.log(md.split('\n').slice(0, 12).join('\n'));
console.log(`\nWorksheet: ${rel(path.join(out, 'benchmark.md'))}`);
