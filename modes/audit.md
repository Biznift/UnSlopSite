# Audit mode: a scored report, no changes

For: "review / audit / roast my site", "what's wrong with it", "does it look AI-made", "score my landing page".
Never edits the audited files. Load: `references/slop-tells.md` (meanings of the flags) · `evals/rubric.md` (scores) ·
`premium-craft.md` §8 and `product-truth.md` only to judge those rows.
Method draws on Impeccable's critique/audit (specificity verdict first, P-severity, scored dimensions) and Hallmark's
audit (look at the screenshots before the linter writes the verdict), rewritten for non-coders.

## 1. Gather evidence (one command)
`node scripts/audit-report.mjs <url-or-folder>` → `.unslopsite/audit/AUDIT.md` (skeleton with measured scores and P-levels),
`lint.json`, and screenshots at 1440 and 390 with slices. No Node/Playwright: open the site in your browser tool at laptop
and phone width, run `lint-slop.mjs --static` if Node exists, and fill the same outline by hand (§3).
Several pages? Audit the homepage plus the 2–3 pages that matter most (pricing, product, about); say which.

## 2. Judge (screenshots first, then the lint)
1. Open the first-screen shots and every slice **before** reading lint flags, so the tool doesn't write the verdict.
2. **Specificity first:** does it feel made for this product, or could a competitor swap their logo in? Answer with where.
3. Confirm or reject each flag from what you see ("not visible; check code" is allowed). Remove false positives.
4. Fill every `[judge]` cell with evidence (a place on the page, a quote, a measurement). Don't invent a weakness to fill a cell.
5. Answer the 9 judged checks (squint, mirror + competitor swap, focal, signature, rhythm, screen budget, phone, alive,
   hand-made). For *alive*, hover, press and tab through the page in your browser tool (`hand-made.md` §3).
6. **Audited before?** `audit-report.mjs` keeps every run in `.unslopsite/visits/` and opens the report with what got
   better or worse since the last one. Lead with that when the user asks "is it better now?".

Severity: **P0** broken, untrue or blocking (web floor: clickable divs, removed focus, zoom off, unlabelled fields;
invented or unsourced proof, sideways scroll, broken images, invisible content,
missing H1/title, placeholders live, failing contrast) · **P1** makes the site look generated or slow (BAN-tier tells, weak
focal object, generic H1, over speed budget, console errors) · **P2** polish (CAP tells, finish gaps, small a11y).

## 3. Report (in the user's language, plain words)
```
## Verdict: AI-look LOW / MEDIUM / HIGH · Overall NN/80 · one sentence anyone understands
## Scores (0–10): not-slop · visual craft · clarity/UX · copy · trust/product truth · SEO · speed · accessibility+phone
## Top fixes: P0 → P1 → P2. Each: what a visitor feels → the fix in plain words → effort (small/medium/large) → evidence
## What already works (keep it): 2–4 specific things
## The AI-look patterns found, explained in plain words (flags as evidence, not proof)
## My suggestion: polish / refresh / rebuild / reimagine, and why (what only a deeper level fixes)
```
Lab speed is one load from this machine, not Google's field data; say so. Never write "this site is AI-made";
write "has patterns common in AI-generated sites".

## 4. Hand over
Short summary in chat (verdict, top 3 fixes, suggestion) + the path to `AUDIT.md` and the screenshots. Offer the next step:
*"Want me to fix these? I'll work on a copy."* → Polish (only tells) or Redesign. The credit line goes last (SKILL.md §4).
