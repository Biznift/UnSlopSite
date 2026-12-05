#!/usr/bin/env node
// Script self-test (v3.1): runs every checker on the fixtures and compares with what each fixture is built to show.
// Usage: node evals/selftest.mjs [--static-only]
// Needs Node 18+; browser rows need Playwright (they are skipped, and said so, without it). Exit 1 if any row fails.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fx = n => path.join(root, 'evals', 'fixtures', n);
const staticOnly = process.argv.includes('--static-only');
const node = (script, args, cwd = root) => spawnSync(process.execPath, [path.join(root, 'scripts', script), ...args], { encoding: 'utf8', cwd, maxBuffer: 64 << 20 });
const lint = (target, extra = []) => { const r = node('lint-slop.mjs', [target, '--json', ...extra]); try { return { ...JSON.parse(r.stdout), exit: r.status }; } catch { return { error: (r.stderr || r.stdout).slice(0, 300), exit: r.status }; } };

let havePw = !staticOnly;
if (havePw) { const probe = lint(fx('good')); if (probe.exit === 3 || probe.error) havePw = false; }
const rows = [];
const check = (name, ok, detail) => rows.push({ name, ok: !!ok, detail });
const has = (r, ...ids) => ids.every(id => (r.flags || []).some(f => f.id === id && f.weight > 0));

// Static rows (no browser)
for (const [n, expectClean] of [['good', true], ['good-bn', true], ['slop', false], ['tasteful-default', false]]) {
  const r = lint(fx(n), ['--static']);
  check(`static ${n}: ${expectClean ? 'clean' : 'high'}`, expectClean ? (r.bans || []).length === 0 && r.level === 'low' : r.level === 'high', `level ${r.level}, bans ${(r.bans || []).join(',') || 'none'}`);
}
{ const r = lint(fx('tasteful-default'), ['--static']); check('static tasteful-default: floor + copy tells', (r.floor || []).length === 4 && has(r, 'sparkle-icon', 'botsplaining', 'reassurance-stack', 'staccato'), `floor ${(r.floor || []).join(',')}`); }

// Browser rows
if (havePw) {
  for (const n of ['good', 'good-bn']) { const r = lint(fx(n), ['--strict']); check(`browser ${n}: --strict passes`, r.exit === 0 && !(r.tells || []).length && !(r.floor || []).length, `exit ${r.exit}, tells ${(r.tells || []).join(',') || 'none'}`); }
  { const r = lint(fx('tasteful-default')); check('browser tasteful-default: web floor + second-wave tells', (r.floor || []).length === 4 && has(r, 'sparkle-icon', 'icon-tiles', 'status-dot', 'subtitle-reflex', 'botsplaining'), `floor ${(r.floor || []).join(',')}; tells ${(r.tells || []).join(',')}`); }
  { const r = lint(fx('second-wave')); check('browser second-wave: high + no-hover + word-wall', r.tellTier === 'high' && has(r, 'no-hover-states', 'word-wall', 'card-kit'), `${(r.tells || []).length} tells`); }
  { const r = lint(fx('slop')); check('browser slop: high, sparkle BAN', r.tellTier === 'high' && (r.bans || []).includes('sparkle-icon'), `${(r.bans || []).length} bans`); }
  { const r = lint(fx('motion-slop')); check('browser motion-slop: motion BANs', has(r, 'reveal-everything', 'preloader', 'hero-motion'), `${(r.tells || []).length} tells`); }
  { const r = lint(fx('pale-empty')); check('browser pale-empty: empty + brief leak', has(r, 'no-product-visual', 'pale-on-pale', 'brief-leak'), (r.tells || []).join(',')); }
  { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'unslop-cmp-'));
    const r = node('compare.mjs', [fx('second-wave'), fx('good'), '--out', tmp]);
    check('compare.mjs writes compare.html with screenshots', r.status === 0 && fs.existsSync(path.join(tmp, 'compare.html')) && fs.readdirSync(tmp).filter(f => f.endsWith('.png')).length === 4, r.stdout.trim() || r.stderr.slice(0, 200)); }
  { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'unslop-aud-'));
    const a = node('audit-report.mjs', [fx('tasteful-default'), '--no-shots'], tmp);
    const md = fs.existsSync(path.join(tmp, '.unslopsite/audit/AUDIT.md')) ? fs.readFileSync(path.join(tmp, '.unslopsite/audit/AUDIT.md'), 'utf8') : '';
    check('audit-report: floor in P0 + visit saved', a.status === 0 && /web floor/.test(md) && fs.readdirSync(path.join(tmp, '.unslopsite/visits')).length === 1, a.stdout.split('\n')[0]); }
  // v4.0 rows
  { const r = lint(fx('split-rhythm')); const d = r.details?.desktop || {};
    check('v4 split-rhythm: same-rhythm + word-stretch', has(r, 'same-rhythm', 'word-stretch'), (d.craft?.sections || []).map(s => s.layout).join(' '));
    check('v4 ৳ in English text is not Bangla', !d.bangla && !(r.finish || []).some(f => /Bangla/.test(f)), d.bangla ? `bangla chars ${d.bangla.chars}` : 'no Bangla block'); }
  { const r = lint(fx('good')); const f = r.details?.desktop?.craft?.focal;
    check('v4 figure mock reports items in focal', f && f.kind === 'figure' && f.textItems >= 12, f ? `${f.kind} ${Math.round(f.share * 100)}%, ${f.textItems} items` : 'no focal'); }
  { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'unslop-shoot-'));
    const r = node('shoot.mjs', [fx('split-rhythm'), '--out', tmp, '--widths', '1440', '--json']);
    let pinned = 0; try { pinned = JSON.parse(r.stdout).pages[0].viewports[0].pinnedBars; } catch {}
    check('v4 shoot: sticky bar pinned for the full-page shot', r.status === 0 && pinned >= 1, `pinned ${pinned}`); }
  { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'unslop-td-'));
    const r = node('teardown.mjs', [fx('good'), fx('slop'), '--no-phone', '--niche', 'fixture'], tmp);
    const md = fs.existsSync(path.join(tmp, '.unslopsite/research/teardown/TEARDOWN.md')) ? fs.readFileSync(path.join(tmp, '.unslopsite/research/teardown/TEARDOWN.md'), 'utf8') : '';
    check('v4 teardown.mjs: matrix + 2 sites + shots', r.status === 0 && /## Matrix/.test(md) && /Table stakes/.test(md) && fs.readdirSync(path.join(tmp, '.unslopsite/research/teardown')).filter(f => f.endsWith('.png')).length >= 4, r.stdout.trim().split('\n').pop()); }
}

// Copy + kept (no browser)
{ const r = node('copy-lint.mjs', [fx('copy/slop.md'), '--strict']); check('copy-lint slop.md --strict fails', r.status === 4, `exit ${r.status}`); }
{ const r = node('copy-lint.mjs', [fx('copy/good.md'), '--strict']); check('copy-lint good.md --strict passes', r.status === 0, `exit ${r.status}`); }
{ const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'unslop-kept-'));
  const b = node('kept.mjs', ['--before', fx('old-site')], tmp); const a = node('kept.mjs', ['--after', fx('old-site')], tmp); const bad = node('kept.mjs', ['--after', fx('good')], tmp);
  check('kept.mjs: same site passes, different site fails', b.status === 0 && a.status === 0 && bad.status === 4, `before ${b.status} after ${a.status} other ${bad.status}`); }

const w = Math.max(...rows.map(r => r.name.length));
for (const r of rows) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name.padEnd(w)}  ${r.detail}`);
if (!havePw) console.log('\nBrowser rows skipped: Playwright not found (npm i -D playwright && npx playwright install chromium).');
const failed = rows.filter(r => !r.ok).length;
console.log(`\n${rows.length - failed}/${rows.length} passed`);
process.exit(failed ? 1 : 0);
