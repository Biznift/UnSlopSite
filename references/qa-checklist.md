# QA checklist (verify step)

Run after each build loop. **Max 3 loops**: fix the top 3 problems each time, then hand over.

## 1. Automated (if Node + Playwright are available)
```bash
node scripts/shoot.mjs <url-or-index.html> --out .unslopsite/shots      # 1440 + 390 screenshots, overflow, console errors, broken images
node scripts/lint-slop.mjs <url-or-index.html>                           # BAN/CAP tells, distinct-tell count, copy tells, speed, finish gaps, [[CONFIRM]] list
node scripts/critique.mjs <url-or-index.html> --round 1                  # v2.0: both of the above + .unslopsite/critique.md worksheet
node scripts/lint-slop.mjs <url-or-index.html> --strict                  # the hand-over gate: exit 4 if an unwaived BAN, high level or placeholder remains
```
Serve the site first if it needs a dev server (`npm run dev`), then pass the local URL.
Scripts accept a local `.html` file path too. Exit code is 0 unless the page failed to load (or `--strict` fails).
Check order when fixing (Vercel guidelines and ui-ux-pro-max agree): accessibility → touch/phone → performance → style.

## 2. Look at the screenshots yourself (the step that matters most)
Open the 1440 and 390 PNGs and answer honestly:
1. **5-second test:** from the first screen only, can a stranger say what it is, for whom, and what to do next?
2. **Product visible** in the first screen (desktop and phone)?
3. **Swap test** on the H1: could a competitor use it unchanged?
4. **Slop scan** (`slop-tells.md` BAN/CAP): eyebrows over every heading? orb/stock hero? identical card grids or a
   card kit? fake proof or a stat banner? second-wave look (cream + serif + terracotta, mono "A · B · C" labels,
   floating pill nav, hairlines everywhere)? Count distinct tells: target ≤ 1.
4b. **Default twin:** put the screenshot next to the default twin in DESIGN.md. If they could swap, redo the direction.
4c. **Fresh eyes:** the hostile-reviewer prompt in `.unslopsite/critique.md` answered by a sub-agent or cold (`self-critique.md`).
5. **One signature move** visible and tied to the concept, or a stack of effects?
5b. **Motion:** one signature motion that shows the product or person; 2–4 supporting patterns; ≥ 1/3 of sections
    still; every control has hover/focus/press; reduced-motion version readable (`shoot.mjs --reduced-motion`);
    nothing still invisible after scrolling (shoot report). See `motion.md` §7–8.
5b2. **Feature demos (if used):** real features only (inventory sources), "Illustration with sample data" label visible,
    `aria-hidden` + `inert`, ≤ 6 s loop, pauses off-screen, end state under reduced motion, readable at 390 px (`feature-demos.md` §10).
5b3. **Copy:** H1 passes the 5-second, picture/falsify/only-us and swap tests; one primary CTA per screen; objections in FAQ; warning words rewritten (`copy.md` §18); no copy tells (`copy-tells.md`); each page's primary query placed once in title/H1/first 100 words without stuffing (`seo-copy.md`).
5c. **Colour:** derived from the brand (source written in DESIGN.md), tinted neutrals, no colour slop (`color-tokens.md` §8).
5d. **Craft bar** scored out of 100 (`craft.md` §8). Hand over at ≥ 90 with the honest score.
6. **Hierarchy:** is the primary button the first thing the eye finds after the headline?
7. **Rhythm:** do consecutive sections look different in structure?
8. **Phone:** CTA on first screen, nothing cut off, text readable, nothing overlapping, menu works.
9. **Overlays:** does any banner/popup cover the H1 or CTA?
10. **Bangla (if any):** conjuncts render, line-height comfortable, no letter-spacing.
11. **Product truth** (`product-truth.md`): counts agree everywhere; meta matches live vs planned; auth CTAs correct;
    full name or safe fallback; nav has no empty/coming-soon items; no duplicate tool lists; content visible with motion off.

### v2.1 premium checks (from the slices, not the full-page thumbnail)
- [ ] One focal object owns the first screen (≥ 35%), dense (≥ 12 items) and labelled if it is a mock.
- [ ] H1 tracked −0.02 to −0.045em, 2–4 lines, ≥ 3.3× body; two text tones in every section.
- [ ] Rings on surfaces, one layered lift, 44px buttons with an inset highlight.
- [ ] No slice that is mostly empty background; no sentence about the page or the brief.
- [ ] Taste benchmark run; every axis ≥ 3, average ≥ 4.0 (`taste-benchmark.md`).
- [ ] Fonts self-hosted or inlined; CLS ≤ 0.1; works offline when handed over as a file.

### v3.1 hand-made checks (`hand-made.md` §9)
- `lint-slop` prints **WEB FLOOR**: must be empty (real links/buttons, focus ring, zoom on, labelled fields).
- Hover, press and tab through the page yourself: every control answers. Screenshots cannot show this.
- One real picture on the first screen; no 3-screen stretch of only words; three owner-only details; competitor swap passed.

## 3. Finish basics (lint covers most)
Title · meta description · favicon · OG image · `lang` · one H1 · alt text · canonical · 404 · privacy/terms links ·
footer year · no console errors · no broken images · no horizontal scroll at 390 · title ≤ ~60 chars · description 120–160 ·
JSON-LD present and true (no invented ratings) · sitemap/robots · lab LCP ≤ 2.5 s, CLS ≤ 0.1 · first load ≤ 500 KB,
JS ≤ 100 KB (static ≤ 30 KB), CSS ≤ 60 KB, ≤ 4 font files · browser surfaces themed (`a11y-perf-seo.md`, `craft.md` §3).

## 4. Manual fallback (no Node/Playwright, or a chat builder like Lovable/Bolt)
- Ask the host tool for its preview, or ask the user to send screenshots at laptop and phone size.
- Use the browser's device toolbar (390px wide) if you can drive a browser.
- Go through sections 2 and 3 by reading the code and the screenshots. Say clearly: "These checks were manual."

## 5. Report each loop (short)
```
Round 2/3: fixed: hero now shows the invoice screen; removed 6 eyebrow labels; phone CTA visible.
Still open: [[CONFIRM: pricing]], [[CONFIRM: 2 customer quotes]]. Lint: 0 BAN, 1 distinct tell (floating nav, waived: matches app toolbar).
```
