#!/usr/bin/env node
// Copy-only lint for Copy mode (modes/copy.md): checks a copy deck (COPY.md), plain text or HTML for the copy tells in
// references/copy-tells.md, hype/filler words, unsourced proof, brief leaks and open [[CONFIRM]] placeholders.
// No browser, no dependencies. Flags are evidence for a rewrite, not verdicts.
//
// Usage:
//   node scripts/copy-lint.mjs <COPY.md | file.txt | file.html | folder> [--json] [--strict]
// Markdown: "# " lines are the H1 (first one) and headings; lines starting "CTA:", "Button:" or "[" ... "]" are buttons.
// Exit: 0 = ran · 2 = usage · 4 = --strict and a weight >= 2 flag, a brief leak, or unsourced proof is open.
// Bangla copy: the detectors are English-only; use references/copy-tells.md §6 (Bangla) by hand and say so.
import fs from 'node:fs';
import path from 'node:path';
import { FILLER, PLACEHOLDER_RE, PROOF_RE, copyTells } from './_tells.mjs';
import { briefLeak } from './_craft.mjs';
import { parseArgs } from './_lib.mjs';

const args = parseArgs(process.argv.slice(2), ['json', 'strict', 'help']);
if (args.help || !args._.length) {
  console.log('Usage: node scripts/copy-lint.mjs <COPY.md|file.txt|file.html|folder> [--json] [--strict]');
  process.exit(args.help ? 0 : 2);
}

const files = [];
const walk = p => {
  const st = fs.statSync(p);
  if (st.isDirectory()) {
    for (const f of fs.readdirSync(p)) if (!f.startsWith('.') && f !== 'node_modules') walk(path.join(p, f));
  } else if (/\.(md|markdown|txt|html?)$/i.test(p)) files.push(p);
};
for (const t of args._) walk(t);

const strip = html => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&[#\w]+;/g, ' ');

function parts(file) {
  const raw = fs.readFileSync(file, 'utf8');
  if (/\.html?$/i.test(file)) {
    const grab = re => [...raw.matchAll(re)].map(m => strip(m[1]).replace(/\s+/g, ' ').trim()).filter(Boolean);
    const h1 = grab(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)[0] || '';
    return { text: strip(raw), headings: grab(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi), buttons: grab(/<(?:a|button)[^>]*>([\s\S]*?)<\/(?:a|button)>/gi), h1 };
  }
  const lines = raw.split(/\r?\n/);
  // Skip notes meant for the owner, never page copy: HTML comments and lines starting "Note:" / "Why:" / "> ".
  const body = lines.filter(l => !/^\s*(note|why|source|decision)s?\s*:/i.test(l) && !/^\s*>/.test(l)).join('\n').replace(/<!--[\s\S]*?-->/g, '');
  const bl = body.split('\n');
  const headings = bl.filter(l => /^#{1,3}\s/.test(l)).map(l => l.replace(/^#+\s*/, '').trim());
  const h1Line = bl.find(l => /^\s*(H1|Headline)\s*:/i.test(l));
  const h1 = h1Line ? h1Line.replace(/^\s*(H1|Headline)\s*:\s*/i, '').trim() : (bl.find(l => /^#\s/.test(l)) || '').replace(/^#\s*/, '');
  const buttons = [
    ...bl.filter(l => /^\s*[-*]?\s*(CTA|Button|Primary|Secondary)\s*:/i.test(l)).map(l => l.replace(/^\s*[-*]?\s*\w+\s*:\s*/, '')),
    ...[...body.matchAll(/\[([^\]\n]{2,40})\](?!\()/g)].map(m => m[1]).filter(b => !/^\s*CONFIRM/i.test(b)),
  ];
  return { text: body.replace(/[#*_`>|]/g, ' '), headings, buttons, h1 };
}

const results = [];
let failing = false;
for (const f of files) {
  const p = parts(f);
  const flags = copyTells(p.text, p.headings, p.buttons, p.h1);
  flags.push(...briefLeak(p.text));
  const filler = FILLER.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(p.text));
  const proof = [...new Set((p.text.match(PROOF_RE) || []).map(s => s.trim()))];
  const placeholders = [...new Set((p.text.match(PLACEHOLDER_RE) || []).map(s => s.trim()))];
  if (proof.length) flags.push({ id: 'unsourced-proof', weight: 3, msg: `Numbers or ratings that need a source the owner confirmed: ${proof.slice(0, 5).join(' | ')}. Source it or make it [[CONFIRM]].` });
  if (filler.length >= 2) flags.push({ id: 'filler', weight: 1, msg: `Filler words: ${filler.join(', ')}. Replace each with the fact it hides.` });
  const words = p.text.split(/\s+/).filter(Boolean).length;
  const h1Words = p.h1 ? p.h1.split(/\s+/).length : 0;
  if (h1Words > 12) flags.push({ id: 'long-h1', weight: 1, msg: `H1 has ${h1Words} words. Aim for ≤ 10 (screen budget, references/page-anatomy.md §3).` });
  const open = flags.filter(x => x.weight >= 2 || x.id === 'brief-leak' || x.id === 'unsourced-proof');
  if (open.length) failing = true;
  results.push({ file: f, words, h1: p.h1, flags, placeholders, open: open.map(x => x.id) });
}

if (args.json) console.log(JSON.stringify(results, null, 2));
else {
  for (const r of results) {
    console.log(`\n${r.file} · ${r.words} words · H1: ${r.h1 ? `"${r.h1.slice(0, 90)}"` : '(none found)'}`);
    if (!r.flags.length) console.log('  no copy tells found');
    for (const x of r.flags.sort((a, b) => b.weight - a.weight)) console.log(`  [${x.weight >= 2 ? 'FIX' : x.weight ? 'CHECK' : 'NOTE'}] ${x.id}: ${x.msg}`);
    if (r.placeholders.length) console.log(`  open placeholders (${r.placeholders.length}): ${r.placeholders.slice(0, 6).join(' | ')}`);
  }
  console.log(`\nCOPY GATE: ${failing ? 'OPEN (fix every FIX line, brief leak and unsourced proof)' : 'clean'} · ${files.length} file(s)`);
}
process.exit(args.strict && failing ? 4 : 0);
