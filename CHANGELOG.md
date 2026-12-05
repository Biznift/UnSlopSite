# Changelog

All notable changes to this skill. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [4.0.0] - 2026-12-05
Why: Al Amin found the BulkListCleaner v3.1 sample "okay, the UI could have been better" and asked for a skill that, from
any client prompt in any niche, analyses the prompt, researches the niche and real competitors, infers what the client did
not say, researches UI components, writes copy with no AI slop, and builds a modern professional site. Research (pass 8)
is in `docs/research.md` § v4.0. Measured diagnosis of "okay": 6 of 7 BLC sections were the same side-by-side split, the
last 3 had no picture, the register stayed Quiet with no X-factor, and the self-score had no hostile reading.
### Added
- `modes/discover.md` (light / standard / deep): prompt analysis → niche research → competitor teardown → inferred
  requirements → page plan → component plan → copy platform → direction brief, one checkpoint, a gate. Build, Site, Idea
  and Redesign run it first when there is no `RESEARCH.md`.
- `modes/site.md`: multi-page sites (information architecture, one shell plus page types, content model, SEO per page,
  build order, sitemap/robots/hreflang, hand-over per page).
- `scripts/teardown.mjs`: loads 3–6 competitor URLs, saves 1440 / 390 / full-page screenshots, writes `teardown.json`
  and `TEARDOWN.md` (23-signal matrix, table stakes ≥ 60%, gaps ≤ 34%, per-site facts, failed/blocked sites). Retries
  once, detects Cloudflare/HTTP blocks, ignores consent buttons.
- `references/discovery.md`, `references/niche-playbooks.md` (method + 12 archetypes), `references/inferred-requirements.md`
  (universal, per archetype, Bangladesh specifics incl. the Personal Data Protection Act 2026), `references/component-selection.md`
  (decision order, 20 libraries with stars and licences, 14-row component slop list, niche fit).
- `direction.md` §6 register (Quiet / Confident / Loud), five ranges, X-factor and motif (vocabulary adapted from
  studio-grade, MIT); §7 section rhythm; §8 niche default twin.
- CAP flags: `modest-focal` (product hero focal 20–40% of the first screen), `same-rhythm` (≥ 3 same layouts in a row or
  ≥ 60% splits), `word-stretch` (≥ 3 sections in a row with picture share < 6%). The craft report now lists each section's
  layout and picture share.
- `benchmark.mjs` niche reference sets (clinic, fintech, commerce, hospitality, education, nonprofit, local); worksheet
  adds a hostile verdict and the v4 gate (average ≥ 4.3, every axis ≥ 3.5, Imagery ≥ 4, no axis below the weaker reference,
  verdict not "okay").
- `examples/dental-dhaka/`: eight-page sample (incl. Bangla home) built from a one-line prompt; fictional clinic, real
  competitor teardown; BRIEF, TEARDOWN, RESEARCH, DESIGN and benchmark score included.
- Evals: 5 routing cases (discover / site), fixture `split-rhythm`, 5 selftest rows (22 total).
### Changed
- `SKILL.md` router: Discover row, "Discover runs first", Discover / Build / Site gates. `modes/build.md` and
  `modes/idea.md` call Discover; `assets/RESEARCH.template.md` rewritten (12 sections); `assets/DESIGN.template.md` gains
  register, rhythm and components. Self-critique, craft, taste-benchmark and slop-tells updated for the new gate and flags.
- Good fixtures enlarged so their product focal clears 40% (linear.app measures 45%, stripe.com 74%).
### Fixed
- `৳` (U+09F3) and `৲` no longer count as Bangla script, so taka prices on English pages do not trigger Bangla checks.
- "Items in focal" was blank for figure mocks; text items are now counted for every non-flat focal (SVG text included).
- Sticky or fixed navs no longer float mid-page in full-page screenshots: `shoot.mjs` pins them for the capture and
  restores them after (`pinnedBars` in the report).

## [3.1.1] - 2026-12-05
Why: make the GitHub README enough for a first-time visitor to understand the skill, every feature, and how to install it; add a sample landing page they can open in a browser.
### Added
- `examples/unslopsite/index.html`: a self-contained sample landing page built from README facts only (no invented metrics or testimonials).
### Changed
- Rewrote `README.md`: one-line pitch, table of contents, quick start (installer + manual paths), six modes with English and Bangla prompts, a full feature list (checker tiers, web floor, craft, copy lint, hand-made guide, compositions, compare, audit history, idea research, facts rule), output files, demo, a short comparison drawn from `docs/research.md`, folder map, and FAQ. Credit wording is unchanged.

## [3.1.0] - 2026-12-05
Why: Al Amin asked for a wider market study (at least 50 top-rated related skills) and a skill whose sites are top-notch in
UI/UX with no trace of AI slop, and that feel hand-made after research. We read 59 skill repos + 7 lists (stars verified via
the GitHub API on 2026-12-05); findings and the full table are in `docs/research.md`. Main gaps: no web floor checks, the
"anti-slop slop" failure (stripped, dead pages; our own starter CSS had no hover or press states), the 2026 tasteful default
only partly detected, looks chosen by reading instead of looking, audits without memory.
### Added
- `references/hand-made.md`: the two failures side by side; web floor; the alive layer (hover on pointer devices, press,
  focus, small finishes); the picture ladder (owner material → product in HTML → diagram → licensed photo → generated
  atmosphere, never a fake product/person/place); proof of research (three owner-only details, competitor-swap and
  reference-collision tests); the second-wave tasteful default; studio details (nested radius, icon stroke, optical
  alignment, token names); choosing a direction by looking; a done checklist.
- `scripts/_floor.mjs` (browser + static): FLOOR flags `zoom-disabled`, `focus-removed`, `clickable-div`,
  `placeholder-label` (block the gate, reported apart from the AI-look count); BAN `sparkle-icon`; CAP `icon-tiles`,
  `status-dot`, `subtitle-reflex`, `no-hover-states`, `word-wall`; notes `no-press-state`, `radius-nesting`; finish items for
  ungated hover and heading skips.
- Copy tells in `_tells.mjs` (also used by `copy-lint.mjs`): `botsplaining`, `reassurance-stack`, `staccato`.
- `scripts/compare.mjs`: 2–3 directions or before/after side by side at 1440 and 390 → `.unslopsite/compare/compare.html`.
- `audit-report.mjs`: web-floor failures go to P0; every run saved in `.unslopsite/visits/`; the report opens with
  "Since the last audit"; judged checks 8 (alive) and 9 (hand-made); competitor swap in the mirror check.
- `evals/selftest.mjs`: runs every checker on the fixtures with expected results (17 rows); `evals/fixtures/tasteful-default/`;
  4 new routing cases (alive, picture, follow-up audit, show looks first).
- `docs/research.md`: the 59-skill study with verified stars, what we took and what we rejected.
### Changed
- `assets/tokens.css`: ships the alive layer (button hover/press, link underline colour, linked-card lift, image zoom in a
  frame), all hover inside `@media (hover: hover) and (pointer: fine)`.
- `lint-slop.mjs`: inlines local `file://` stylesheets before browser checks (they were unreadable to scripts, so CSS checks
  silently passed); static mode reads linked local stylesheets outside the folder; prints a WEB FLOOR line.
- Build: Step 4.5 "choose by looking" is the default when the brand look isn't fixed; Step 5 adds floor + alive layer,
  picture ladder, proof of research. Redesign: compare.mjs before/after; the new site must pass the floor. Polish: new verbs
  `alive` and `picture`; `harden` starts with the floor. Audit: 9 judged checks, follow-up comparison. Copy: competitor swap,
  mechanism over feeling. Idea: owner-only material. `seo-copy.md` §7: answer first, comparison blocks, honest `llms.txt`,
  agent-readable = accessible. `visuals.md`, `slop-tells.md`, `copy-tells.md` §4a, `qa-checklist.md` updated.
- SKILL.md gate: empty WEB FLOOR, controls answer hover/press/focus, a real picture on the first screen, three owner-only details.

## [3.0.0] - 2026-12-01
Why: Al Amin asked for one skill that can redesign, rebuild, build from scratch, audit, write web copy and turn a bare idea
into a researched site, after a deep read of Impeccable, Superdesign, "hawlmark" (Hallmark, Nutlope/hallmark) and the other
top skills. He chose the structure: ONE router skill with mode files, automatic mode choice for non-technical users, low
token use. Research (per-skill strengths, weaknesses, licences, packaging) is in the maintainer's knowledge base, pass 6.
Packaging evidence: the `skills` CLI installs only a repo's root SKILL.md; taste-skill 2.1.x consolidated to "one repo, one
skill" so agents stop picking the wrong one; Impeccable and Hallmark ship one skill with verbs.
### Added
- `modes/`: `build.md`, `idea.md`, `redesign.md`, `audit.md`, `polish.md`, `copy.md`. Each lists only the references it loads.
- Idea mode: time-boxed web research (buyers' words, 5–10 competitors, feature matrix, pricing as shown, search intent, how
  the category's sites look) with URL + date for every fact, observed vs inferred, untrusted-input rule, `RESEARCH.md` and a
  site plan, then ONE approval checkpoint before building (`assets/RESEARCH.template.md`).
- Audit mode + `scripts/audit-report.mjs`: one command runs lint + screenshots and writes `.unslopsite/audit/AUDIT.md` with
  the AI-look verdict, eight 0–10 scores (measured where possible), P0/P1/P2 fixes with evidence, judged checks and a
  recommended level.
- Copy mode + `scripts/copy-lint.mjs` (no browser, no dependencies) + `assets/COPY.template.md` + fixtures `evals/fixtures/copy/`.
- Polish mode: scope-sovereign verbs mapped from plain words (bolder, quieter, distill, typeset, colour, motion/calm,
  de-slop, harden, section).
- Redesign: `scripts/kept.mjs --before/--after` records and checks links, forms, fields, handlers, test hooks, scripts and
  tracking IDs (FAIL) plus titles, headings, ids, images (WARN); `.unslopsite/dropped.json` for deliberate drops; the fresh
  reviewer answers "what did the old page do better?". Idea credited to Hallmark (MIT), independent code.
- `references/page-anatomy.md`: where the action sits and how the page ends per visitor job (sign up, install, try,
  download, waitlist, hire, follow, buy, visit), the signature, the ~80-word screen budget, page jobs.
- `direction.md` §4b: surface type (Persuade/Operate/Read/Show), the mirror test, a six-axis plan critique before code.
- `self-critique.md`: hero-first stage with a cold hero review; reviewer first word ship/fix/rebuild/recapture.
- `premium-craft.md` §10: floor CSS (overflow-x clip, `minmax(0,1fr)`, capped container, tokens, instant focus ring).
- `slop-tells.md`: "shared menus become the next default", with the ui-ux-pro-max homepage as the worked example.
- `evals/routing.json` (21 routing cases incl. Bangla) and 8 new trigger queries.
### Changed
- `SKILL.md` is now a lean router (≈ 90 lines): mode picking from the situation, shared rules, per-mode gates, hand-over and
  the creator credit for every mode. The old Steps 1–7 moved to `modes/build.md` (hero first, screen budget, variants).
- `references/redesign.md` keeps levels and the keep/change matrix; review content moved to `modes/audit.md`.
- `critique.mjs`: mirror and screen-budget questions; the hostile-reviewer prompt starts with a one-word verdict.
- `lint-slop.mjs`: shared word lists and regexes moved to `_tells.mjs` (used by `copy-lint.mjs` too); output unchanged.
- Mode A/B/C wording replaced by mode names in `intake.md`, `color-tokens.md`, `rubric.md`, `audit-site.mjs`, evals.
- README: six-mode table, one-skill install note, new examples, credits; plugin and marketplace manifests 3.0.0.
### Unchanged
- `references/credit.md` (byte-identical); the never-invent and `[[CONFIRM]]` rules.

## [2.1.0] - 2026-12-01
Why: pages built with v2.0 passed the slop lint but still looked like a careful template. Al Amin's verdict on the
v2.0 showcase was "the UI isn't that good", and the plain v2.0 test page was too empty. An audit found the cause: the
skill was mostly bans plus self-graded checks, with few exact positive values, no composition for a founder without a
portrait, no measure of focal-object size or density, and no comparison against real top sites. Measurements from
linear.app, vercel.com, stripe.com, raycast.com, resend.com, framer.com, rauno.me, paco.me, leerob.com and
brittanychiang.com (2026-12-01) are in `premium-craft.md` §9 and the maintainer's knowledge base, pass 5.
### Added
- `references/premium-craft.md`: exact values for type scale, display tracking, H1:body ratio, two text tones, container
  and section spacing, rings, the layered lift, radii, controls, the focal object's density, atmosphere, a detail
  checklist, and the measured reference table.
- `references/compositions.md`: the mandatory focal-object rule, the brand-shape step, named heroes H1–H6 (incl. the
  *Split workbench* for founders without a portrait) and page spines S1–S5.
- `references/taste-benchmark.md` + `scripts/benchmark.mjs`: screenshot the first screen next to two reference sites,
  measure the same craft values on each, build a side-by-side PNG and a 5-axis scoring worksheet with a gate.
- `scripts/_craft.mjs`: lint flags `small-focal` (BAN), `thin-focal`, `pale-on-pale`, `flat-hierarchy`, `poster-h1`,
  `brief-leak` (BAN), and notes `loose-display`, `font-cdn`.
- `shoot.mjs --slices` (one shot per screen height; `critique.mjs` uses it) and an ffprobe check for `--video` recordings.
- Founder partials: `assets/sections/founder-workbench-hero.html`, `founder-ventures.html`, `founder-path.html`,
  `founder-links.html`. Premium tokens in `tokens.css` (`--surface-raised`, `--text-2`, `--faint`, `--ring`, `--lift`,
  `--highlight`, display tracking, zeroed for Bangla).
- Fixture `evals/fixtures/pale-empty/` (the "too empty" founder page with a brief leak).
- `references/product-truth.md` wired into `SKILL.md` Step 5 and the reference map (one data source, auth CTAs, nav size, states).
- `assets/readme-cover.svg`: GitHub-safe cover for the repository homepage.
### Changed
- `SKILL.md`: v2.1 rules 5–8 (focal object, exact values, no brief leaks, taste benchmark), Direction §2b, the benchmark
  in the gate, the Craft bar capped at 85 when the benchmark average is below 4.0.
- `self-critique.md` and `critique.mjs`: open slices, craft measurements and four new questions (focal, empty, leaks, taste).
- `typography.md` §Loading: self-host or inline subset fonts, fallback metric overrides for CLS, offline hand-over.
- `copy-tells.md` §5a: brief leaks. `direction.md` §2b, `saas-pages.md` (founder without a portrait), `craft.md`,
  `slop-tells.md`, `qa-checklist.md`, `reference-sites.md`, `DESIGN.template.md`, `evals/rubric.md`, `evals/README.md`.
- `evals/fixtures/good` and `good-bn`: the hero mock is now a dense, larger focal object (the old 3-row mock fails v2.1).
- `copy-tells.md`: explicit three-beat slogan row; `reference-sites.md`: pattern-class table (ledger, pricing, calm trust).
- `qa-checklist.md`: product-truth failure checks.
- `README.md`: clearer first screen, badges, mode table, collapsed install paths, shorter v2 highlights; version badge 2.1.0.
### Removed
- Duplicate orphans `references/banned-phrases.md` and `references/feel-references.md` (folded into `copy-tells.md` / `reference-sites.md`).

## [2.0.0] - 2026-11-30
Why: a site built with v1.x was publicly called out as AI-generated. v1 removed the first-wave tells (purple glow,
orbs, six cards) but its own advice and starters matched the second wave (cream + serif + terracotta, mono
"A · B · C" labels, hairlines, a list of now-flagged fonts), and its self-scored Craft bar let recognisable pages ship.
Research (competitor skills, Slop Patterns, Krebs, Google and FTC primary docs) is in the maintainer's knowledge base, pass 4.
### Added
- `references/reference-sites.md`: real benchmarks by subtype, what to take and what not to copy.
- `references/copy-tells.md`: second-wave copy tells (contrast frames, negation runs, self-answered questions, virtue
  words, default cast, stock lines, template headings, CTA pairs) with rewrite moves and the over-correction trap.
- `references/seo-copy.md`: one intent and query per page, placement without stuffing, intent by page type, page
  templates, Google's scaled-content and doorway rules, trust signals, answer-first blocks (labelled a heuristic).
- `references/self-critique.md` + `scripts/critique.mjs`: screenshot + lint worksheet, fresh-eyes hostile-reviewer
  prompt, max 3 rounds, hand-over gate, waivers.
- `scripts/_tells.mjs`: ~45 deterministic detectors (visual, copy, performance) used by `lint-slop.mjs`.
- `evals/fixtures/second-wave/`: the 2026 "tasteful" template, expected HIGH.
### Changed
- **Breaking: direction is mandatory and written.** `direction.md`: subject inventory, default twin (first and second
  wave), three directions differing on ≥ 3 axes with a borrowed reference quality, cross-project
  `.unslopsite/history.json`. DESIGN template gains these, waivers, critique rounds and a pasteable
  "project instructions" block for Lovable/v0/Bolt/Cursor.
- **Breaking: `lint-slop.mjs` v2.** BAN/CAP tiers, distinct-tell count (Krebs: 0–1 low, 2–3 medium, 4+ high), second-wave
  visual tells, copy tells, lab LCP/CLS and page-weight budgets, `.unslopsite/waivers.json`; `--strict` also fails on
  any unwaived BAN-tier tell. JSON gains `tells`, `tellTier`, `bans`, `perf`.
- `slop-tells.md` rewritten as BAN/CAP/CONTEXT tables with a fix and a source per tell.
- `typography.md`: the "observed pairings" list (Instrument Serif, Fraunces, Bricolage, Geist, DM Sans, Sora) replaced
  by criteria-based choice with a history check.
- `ui-modern.md`: caps on each approved treatment (no floating pill nav, no hairlines + grain + mono stack).
- `craft.md`: themed browser surfaces; an open BAN caps the Craft bar at 80, 4+ tells at 70.
- `copy.md`: A/B/C diagnosis, Julian Shapiro's formula and reviewer questions, decompose-and-lock, ration the punch,
  declined claims name their unlock, FTC 16 CFR 465.
- `a11y-perf-seo.md`: static-page JS, CSS, third-party and WebGL budgets; lint measures them.
- Mock labels "Illustration · sample data" → "Illustration with sample data" (the dot form is template chrome).
- `SKILL.md`: v2 hard rules, mandatory direction step, critique loop and gate, new references.

## [1.3.0] - 2026-11-29
### Added
- `references/ui-modern.md`: modern composition recipes (R1–R7), approved treatments (nav blur, brand wash, grain, chrome, dark band), modernity contract (product ≥55% first-screen visual area).
- `references/components.md`: nav, product frame, hero, chapters, bento, pricing table, CTA, footer anatomies.
- `assets/sections/`: copy-paste HTML starters (nav, asymmetric/stacked heroes, proof, feature chapter, bento, pricing table, CTA band, footer).
- Craft bar line **Composition & surface** (+ product frame points); DESIGN/BRIEF fields for recipe and treatments.
### Changed
- **Intake is one shot:** read full context, ask all remaining questions in a single message; unanswered → You-decide for this product (`intake.md`, `SKILL.md`, `question-bank.md` M3).
- `layout-spacing.md`, `section-patterns.md`, `direction.md`, `slop-tells.md`, `color-tokens.md`: modern defaults without reopening slop loopholes (flat "safe boring" called out).

## [1.2.0] - 2026-11-29
### Added
- `references/feature-demos.md`: show the real logged-in product working.
  - a gate (use demos only when the content warrants them)
  - feature extraction from routes, nav, APIs, schema, UI strings and docs into a sourced inventory
  - picking 3–5 flows and scripting each as a YAML storyboard
  - a light DOM mock (`aria-hidden` + `inert`) labelled "Illustration · sample data"
  - reduced-motion / no-JS end state, a ≤ 25 KB budget, honesty rules and a demo-slop table
- `references/credit.md`: one rotating, honest creator-credit line about Al Amin, only as the last line of the final delivery, in the user's language. Skipped for client or white-label work, or on request.
- Founder site (`saas-pages.md` §Founder):
  - proof-first identity and build-time live data
  - /now and build log, venture mini-demo cards
  - one primary CTA by visitor type
  - bilingual URLs + hreflang, ⌘K menu
  - monthly post-launch check, before/after compare, founder slop list
- BRIEF template: positioning, H1/CTA options, tagline `[[CONFIRM]]`, feature-demo inventory and flows.
- Lint (`lint-slop.mjs`), new checks:
  - long titles and off-length meta descriptions
  - missing JSON-LD, and JSON-LD ratings to verify
  - product mocks without a sample-data label
  - `aria-hidden` mocks with focusable children
  - more filler phrases
### Changed
- `references/copy.md` rewritten:
  - positioning (5 blanks), buyer's-words mining, three line tests
  - 8 hero formulas with real examples, a subhead rule, the tagline recipe
  - CTA rules, a section-by-section job table, homepage order by site type
  - objections and risk reversal, word lists, rhythm, self-review
- `references/a11y-perf-seo.md`:
  - CWV budgets table, LCP/INP/CLS/font/media tactics, perf-safe motion
  - title/description patterns, a JSON-LD table (FAQ rich results gone since 2026-05-07; no invented ratings)
  - OG images, crawling, comparison/use-case pages, programmatic-SEO caution
  - AI search and an honestly framed `llms.txt`
  - launch checklist additions
- SKILL.md:
  - Look builds a feature inventory
  - Brief writes positioning and the demo decision
  - Build writes words first, adds demos only when warranted, and builds SEO/speed in
  - Hand over adds the monthly check offer and the credit line
- Wiring: `motion.md` P1, `section-patterns.md` (Demo + founder blocks), `qa-checklist.md` and the craft bar lines 6/10/12.
- Good fixtures now include Organization JSON-LD.

## [1.1.0] - 2026-11-29
### Added
- `references/motion.md` rewritten into a **motion system**:
  - frequency/purpose gate
  - motion tokens (durations, easings, `linear()` spring)
  - a matcher (6 motion personalities by product, brand and content)
  - a per-page budget (one signature moment, 2–4 supporting patterns, ≥ 1/3 still)
  - a 13-pattern library (P1 animated product-UI card … P13 view transitions), with optional Motion / GSAP / Lottie / WebGL rules
  - reduced-motion and performance rules
  - a motion-slop table
- `assets/motion.css` + `assets/motion.js`: a copy-paste vanilla motion layer. No build step and no dependencies; it works in a single HTML file and is reduced-motion safe. `window.SiteMotion.finish()` is available for screenshots.
- `references/craft.md`:
  - hierarchy, density and rhythm
  - "invisible details" checklist (Rauno-style)
  - interactive-state matrix
  - cards with depth
  - imagery treatment
  - the **Craft bar, scored out of 100** (hand over at ≥ 90 with an honest score)
- **Founder / personal-brand subtype** (one-person website) in `saas-pages.md`, `direction.md` and `section-patterns.md`, with a multi-product rule.
- `directions.json`:
  - every direction now has a motion personality, a signature motion and supporting patterns
  - 3 new directions: `founder-ledger`, `launch-stage`, `calm-trust`
- Intake rule for existing thin reviews and ratings (Mode B).
- Hand-over step "Serve & share the preview", including local servers, temporary tunnels, and a note for egress-restricted environments.
- `evals/fixtures/motion-slop/`, a page with typical AI motion slop.

### Changed
- `references/color-tokens.md` rewritten:
  - colour sources in order (brand → product world → content → personality)
  - a full OKLCH palette derived from one brand colour, with tinted neutrals and dark values
  - semantic colours and a second accent
  - palettes by personality
  - when gradients are tasteful
  - dark-theme rules
  - a colour-slop table that goes beyond purple
- `lint-slop.mjs`:
  - New motion-slop checks:
    - reveal on (almost) every section
    - preloader
    - hidden or typewriter H1 (still hidden after 700ms)
    - custom cursor
    - UI transitions over 800ms
    - no `prefers-reduced-motion`
    - `transition: all` / layout properties
    - endless loops without a Pause control
  - New colour-default notes: Tailwind blue, teal on dark, neon on black, white + slate.
  - `identical-cards` skips one-column, full-width rows (ledgers, lists) and needs the same structure.
  - "pill above H1" ignores identity blocks (portrait + name) and elements beside the H1.
  - Overlay check ignores decorative `pointer-events: none` layers.
  - Arrows no longer count as emoji.
- `shoot.mjs`:
  - The main-button check finds the first prominent hero link or button (incl. Explore, Message, Read, Contact, Visit).
  - Full-page captures scroll slowly, jump motion to its end state, and report content still invisible after scrolling.
  - New `--video`, `--reduced-motion` and `--scale` options.
  - The 2× phone file size is explained in the output.
- `audit-site.mjs`:
  - new `--top-level` option
  - the owner's social profiles (header/footer/contact, `rel="me"`, same handle) are separated from third-party links
  - share buttons and messaging links (WhatsApp/Telegram) are listed
- `_lib.mjs` prefers a full `playwright` install over a bare `playwright-core`, so browsers and ffmpeg versions match.
- `SKILL.md` routes to the new references; the version is now 1.1.0.

## [1.0.0] - 2026-11-29
### Added
- `SKILL.md` router with three modes: new build, redesign (Refresh / Rebuild / Reimagine), review only.
- Plain-language intake: Quick / Guided / Detailed / Decide-everything levels, max 3 questions per message,
  "You decide" on every question, replies in the user's language (incl. Bangla).
- "Decide for me" contract: decides choices, never facts; `[[CONFIRM: …]]` placeholders.
- References: intake, question bank, redesign + review, direction, dated slop tells (2026-11), typography (incl. Bangla),
  colour tokens, layout, SaaS page sets (6 subtypes), section patterns, copy, visuals, motion, accessibility/speed/SEO
  floor + launch checklist, QA checklist, glossary (English + Bangla).
- Assets: BRIEF and DESIGN templates, `tokens.css` starter, `directions.json` (8 starting directions).
- Scripts: `shoot.mjs` (1440/390 screenshots + overflow/console/broken-image checks), `lint-slop.mjs`
  (weighted AI-look flags, finish basics, Bangla checks, placeholder list; `--static` mode without a browser),
  `audit-site.mjs` (read-only redesign inventory + `--compare` old vs new).
- Evals: trigger queries, intake scenarios, build briefs, rubric, test fixtures.
- Claude Code plugin + marketplace manifests.
