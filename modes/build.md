# Build mode: a new site or page from facts

For: "make me a website / landing page / homepage / pricing page", docs or a PRD, or a clear product description.
Coming from Idea or Discover? `RESEARCH.md` and the approved plan replace Steps 1–3: start at Step 4.
**No `RESEARCH.md` yet? Run `modes/discover.md` first** (light for a one-page site, standard otherwise). Its prompt
analysis, teardown, inferred requirements and site plan feed Steps 1–3. If its page list has more than one page, follow
`modes/site.md` alongside this file.
Load as you go: `references/intake.md` + `question-bank.md` (Step 2) · `direction.md`, `page-anatomy.md`,
`compositions.md`, `hand-made.md` §8 (Step 4) · `hand-made.md` §2–5, `premium-craft.md`, `ui-modern.md`, `components.md`, `copy.md`, `copy-tells.md`,
`seo-copy.md` (Step 5) · `self-critique.md`, `taste-benchmark.md` (Step 6). Others only when the step names them.

## Step 1. Look (no questions yet)
- Docs/PRD/description → name, one-liner, audience, features, stage, pricing, tone, every **claim with its evidence**.
- Code, routes or docs for a product → a **feature inventory** (feature · route · action · result text · source file;
  `references/feature-demos.md` §2). Never invent a feature.
- Material: what can the page **show**? Screenshots, a running app (capture it), photos, real numbers, named quotes,
  logos they may use. This decides the composition more than any style choice.
- Write a 5–8 line *What I found*, with conflicts and gaps.

## Step 2. Intake: one batch (`references/intake.md`, `question-bank.md`)
Levels: **Guided** (default) · **Quick** (≤ 3) · **Detailed** · **Decide-everything** (blockers only). Material is always the
first question when it is missing: *"What can the page show? Screenshots or a link to your app, photos, real numbers, a
quote with a name. Or say 'go ahead' and I'll build with labelled illustrations."*

## Step 3. Brief
Fill `assets/BRIEF.template.md` → `BRIEF.md`. Tag each line *you said / from your docs / I decided because…*.
Positioning first (alternative → capability → value → best-fit buyer → category; `copy.md` §1), then the visitor's **job**
and where its action sits (`page-anatomy.md` §1), 3 H1/sub/CTA options, the page list and a homepage outline.
Feature demos only if the content warrants them (`feature-demos.md` §1). Show a one-screen summary; wait for "go"
(Decide-everything: show it with the 3 biggest assumptions and continue unless they object).

## Step 4. Direction: written before any code (`references/direction.md`)
1. Subject inventory, **default twin** (what any AI would make for this prompt) **and the niche's default twin** from
   the teardown (`direction.md` §8), surface type, focal object + brand shape (hero H1–H6, spine S1–S5 in
   `compositions.md`), the **signature** (`page-anatomy.md` §2).
   **Register, five range axes, X-factor and motif** (`direction.md` §6), and the section rhythm plan (§7): every
   homepage section names its structure and how it differs from the one above.
2. **Three directions** that differ on ≥ 3 axes; check `.unslopsite/history.json` so this project doesn't repeat the last
   one's palette, display font or hero. Pick one, say why.
3. **Mirror test + plan critique** (`direction.md` §4b): would a neighbouring prompt get this exact page? Change one decision
   if yes. Score the plan on six axes; anything < 3 is revised before code.
4. Components from `RESEARCH.md` §8 (`component-selection.md`: pattern first, licence checked, slop list passed).
   Token plan in `DESIGN.md` (`assets/DESIGN.template.md`): palette from the brand colour (OKLCH, `color-tokens.md`), type
   chosen by criteria (`typography.md`), spacing, radius/shadow policy, one signature motion (`motion.md`).
5. **Choose by looking** (default when the brand look is not fixed; `hand-made.md` §8): build 2–3 hero-only directions as
   small HTML files (`.unslopsite/variants/`) that differ on ≥ 2 of composition, type voice, colour/material; run
   `node scripts/compare.mjs` on them and show `compare.html` with one line each and a recommendation. "You decide" or no
   answer → the recommended one. Refine it; never blend. Skip only if the user said "just build it".

## Step 5. Build: hero first
- **Stack:** existing project → its stack. New → plain HTML/CSS unless a framework is already in use. Say it in one line.
- **Hero stage:** build the nav and the first screen only. Screenshot at 1440 and 390, then a **cold hero review**
  (`self-critique.md` §Hero review). Build the rest only after the hero passes.
- **Exact values** from `premium-craft.md` (type scale, tracking, two text tones, rings, one lift, controls, floor CSS §10).
  Founder pages start from `assets/sections/founder-*.html`; other sections from `assets/sections/` (adapt, never ship scaffolds).
- **Screen budget** (`page-anatomy.md` §3): ~80 words of body copy per screen at most; fullness comes from scale and real
  pictures, never from more words. 6–9 sections for a homepage.
- **Product truth** when there are counts, plans, auth or tools: one data source, meta matches the page, auth-aware CTAs,
  nav sized to working routes (`product-truth.md`).
- **Words first** with Copy mode's method (`modes/copy.md` §2–4); SEO copy per page (`seo-copy.md`).
- **Floor and alive layer** (`hand-made.md` §2–3): real links and buttons, visible focus, zoom on, labelled fields; every
  control answers hover (pointer devices only), press and focus; empty/loading/error states where needed. Content
  visible without JS; the H1 is never hidden or typed out; reveals never leave opacity 0.
- **Pictures by the ladder** (`hand-made.md` §4): the owner's real material first, then the product rebuilt in HTML,
  a mechanism diagram, licensed photos, generated atmosphere last (never a fake product, person or place). One real
  picture on the first screen; no 3-screen stretch of only words.
- **Proof of research** (`hand-made.md` §5): three owner-only details per page (a dated number, a place, a decision with
  its reason, an admission, the buyer's own words). Competitor-swap test on the H1, subhead and every section heading.
- Speed and SEO built in: ≤ 500 KB first load, JS ≤ 100 KB (≤ 30 KB static), CSS ≤ 60 KB, ≤ 4 font files, titles, meta,
  JSON-LD, OG, sitemap (`a11y-perf-seo.md`).
- Host tools (Lovable, v0, Bolt, Cursor): paste DESIGN.md's *Project instructions* block into the tool's persistent rules.

## Step 6. Verify: critique loop (max 3 rounds, `self-critique.md`)
`node scripts/critique.mjs <target> --round N` (or your browser tool + `qa-checklist.md` + `hand-made.md` §9). Hover, press and tab through the page yourself: screenshots cannot show states. Open every slice. Fresh reviewer
answers first word **ship / fix / rebuild**. Fix ≤ 5 things per round, biggest first. Gate: SKILL.md §3. Then
`node scripts/benchmark.mjs <target> --refs <best local competitor>,<best-in-class> --phone` (or `--subtype <niche>`),
score honestly and get the hostile verdict (`taste-benchmark.md` §4: avg ≥ 4.3, Imagery ≥ 4, verdict not "okay");
then the Craft bar (`craft.md` §8).

## Step 7. Hand over
SKILL.md §4, plus the side-by-side benchmark image, the launch checklist (`a11y-perf-seo.md`), and for founder sites the
monthly check (`saas-pages.md` §Founder). Log the build in `.unslopsite/history.json` (palette, display font, hero, spine).
