# Hand-made: what makes a site feel built by a person who did the research (v3.1)

Why this file exists: avoiding AI tells is half the job. The other half is the failure on the far side, a page so
stripped of tells that it feels empty and dead (cinematic-ui calls it "anti-slop slop"; our own `pale-empty` fixture and
Al Amin's first test page showed it). Pass 7 (Dec 2026) read 61 top skills; the ones whose output looks made (taste-skill,
Hallmark, interface-design, unslop-anything, jakubkrehel/skills, Emil Kowalski's) all add something the plain
rule lists lack: **real material, a working floor, and a page that answers the hand**. Ideas are rewritten in our words;
no code or text copied. Sources and stars: `docs/research.md`.

Use it in Build (Step 4–5), Redesign (Step 4) and Polish (`harden`, `bolder`). Audit uses §6 as judged checks.

## 1. The two failures, side by side
| Too generated | Too stripped ("anti-slop slop") |
|---|---|
| purple glow, gradient H1, badge pill, identical cards | grey type on off-white, no picture, one weight, no colour band |
| invented proof, stock lines, sparkles | nothing to prove anything: no number, no photo, no product |
| everything animates | nothing answers the mouse, the press or the keyboard |
| a template's section order | a wall of short paragraphs, every heading with a subtitle |
Lint names: left column = BAN/CAP tells (`slop-tells.md`); right column = `word-wall`, `pale-on-pale`,
`no-product-visual`, `no-hover-states`, `subtitle-reflex`, `small-focal`. **Both columns fail the gate.**

## 2. Floor (never ships, not waivable): `lint-slop` reports it as WEB FLOOR
The floor is not taste. A visitor who cannot use the page never sees the design.
- **Real controls.** Going somewhere = `<a href>`. Doing something = `<button>`. A clickable `div`/`span` is unreachable by
  keyboard and silent to screen readers (`clickable-div`).
- **Visible focus.** Never `outline: none` without a `:focus-visible` ring in the palette (`focus-removed`).
- **Zoom stays on.** No `user-scalable=no` or `maximum-scale=1` (`zoom-disabled`). Inputs ≥ 16px so iOS does not zoom.
- **Fields have labels.** A placeholder is a hint, not a label (`placeholder-label`). Errors sit next to the field, in words,
  and keep what was typed.
- Plus the existing floor: contrast 4.5:1 body / 3:1 large, alt text, no sideways scroll at 390, content visible without JS,
  `prefers-reduced-motion` honoured, heading order without skips.

## 3. Alive: every control answers (lint: `no-hover-states`, `no-press-state`)
A static page with zero hover, press or focus states reads as a mock-up, not a product. The starter `assets/tokens.css`
ships this layer; keep it and extend it in the brand's own voice.
- **Hover** (only inside `@media (hover: hover) and (pointer: fine)`, so phones don't get stuck states): buttons shift
  fill or border; text links change underline colour; a linked card rises 2px; a photo inside a frame scales 1.02–1.03.
- **Press** (`:active`): the button moves 1px down or scales ~0.985 for 90ms. This one detail is felt by everyone.
- **Focus** (`:focus-visible`): a 2px ring in the accent, offset 2–3px, instant (no transition on the ring).
- **Feedback timing:** 90–240ms for hover/press; entrances ≤ 700ms; nothing loops forever unless it shows the product.
- **Small finishes people notice without naming:** `::selection` in the brand tint, caret and `accent-color` themed,
  an SVG favicon in the brand mark, `text-wrap: balance` on headings, tabular numbers in tables and prices.
- **Not alive:** tilt cards, magnetic buttons, cursor followers, parallax on text, a fade-in on every section.

## 4. Pictures: the ladder (lint: `word-wall`, `no-product-visual`, `small-focal`)
A page of only words is the most common way a careful build still looks unfinished. Climb the ladder from the top; stop at
the first rung you can honestly reach. Never skip to the bottom because it is easier.
1. **The owner's real material:** product screenshots or a screen recording, photos of the person, team, place or work,
   real documents (an invoice, a report, a contract) with private data blurred.
2. **The product rebuilt in HTML/CSS** from its real screens and real feature list: dense, exact, labelled
   "Illustration with sample data" when the data is sample (`feature-demos.md`, `premium-craft.md` §6).
3. **A diagram of the real mechanism:** input → what the product does → output, with the real names of steps.
4. **Licensed photography** that shows the category's world (Unsplash, Pexels; credit in the footer). Never presented as
   the owner's customers, team, office or product.
5. **Generated imagery** (the agent's image tool) only for atmosphere or texture, never as a fake product screen, fake
   person, fake customer or fake place, and never when rungs 1–3 are possible. Say in the hand-over which images are generated.
6. **Type as the picture:** a typographic composition with one huge real fact. Declare it with `data-focal` and a reason
   in `DESIGN.md`.
At least one real picture (rungs 1–4) on the first screen and one every 2–3 screens on a long page. Captions only when
they add a fact; never a caption that narrates the picture.

## 5. Proof of research: one detail only this owner could know
What makes a page feel researched by a person is not polish; it is specifics a template cannot have. Each page carries
at least **three** of these, all real (or `[[CONFIRM]]`):
- a number from the owner's own work (with its date), a named place, a named tool or partner, a price, a limit;
- a decision with its reason ("We only take 6 clients a quarter, so each gets a weekly call");
- a real admission ("Not for teams over 20: no SSO yet");
- the buyer's own words from research (`RESEARCH.md`): the phrase they use for the problem, not the category jargon;
- a real artefact: a screenshot, a document, a photo of the workspace, a code sample that runs.
**Competitor-swap test** (copy and design): replace the brand name and logo with the closest competitor's. Every line and
the first screen that still fits them is generic. Rewrite it around a mechanism, a number, a place or a decision.
**Reference-collision test** (design): if the hero's layout, type silhouette and reveal order match one famous site you
looked at, change at least two of those three.

## 6. Second-wave "tasteful default" (2026): avoid it as hard as the purple one
Models now produce a calmer default that many skills even recommend. It is still a template:
white cards + 1px grey borders + one blue accent; a tinted square holding one icon above every feature (`icon-tiles`);
pulsing "live" dots and "All systems operational" with nothing live behind them (`status-dot`); a ✨ on anything AI
(`sparkle-icon`, BAN); a one-line subtitle under every heading (`subtitle-reflex`); mono or tracked-caps labels and
01/02/03 numbers on everything (`eyebrows`, `decorative-numbering`); "No credit card · Cancel anytime · Setup in
minutes" stacked under the button (`reassurance-stack`); "Simple. Fast. Secure." (`staccato`); text that narrates the
screen, "Click the button below" (`botsplaining`). A badge, dot or "LIVE" label stays only if it renders from real
state (a real status, a real count). Note: several popular skills (Dec 2026) still *recommend* mono caps overlines and
section numbers. That advice is why they became a tell; we reject it.

## 7. Details that separate studio work from template work (exact, cheap)
- Nested corners: outer radius = inner radius + padding (`radius-nesting` note). Past ~24px padding, treat as separate surfaces.
- Icons: one set; stroke matches the text weight beside it; `currentColor`; outline by default, filled for the active state.
- Shadows for elevation, borders for structure; keep `border: 1px solid transparent` under a shadow ring for forced-colours mode.
- Optical alignment beats geometric: a play icon shifts toward its point; an icon-side button padding is ~2px less.
- Scrollable menus and dialogs: `overscroll-behavior: contain`.
- Token names that evoke the product world (`--ledger`, `--paper`, `--signal`) instead of `--gray-700`: someone reading
  only the tokens should guess what the product is.

## 8. Choosing a direction by looking (Build, Idea, Redesign rebuild)
Non-coders choose better from pictures than from words. When the look is not already fixed by a brand:
build **2–3 hero-only directions** that differ on at least two of: composition, type voice, colour/material. Run
`node scripts/compare.mjs a.html b.html c.html --notes "…|…|…"` and show `.unslopsite/compare/compare.html`
(or screenshots) with one line each and a recommendation. If the user says "you decide" or does not answer, take the
recommended one and say why in one line. Refine the chosen one; never blend two into a compromise.

## 9. Checklist before "done" (adds to `qa-checklist.md`)
- [ ] WEB FLOOR: 0 open (`lint-slop` line "WEB FLOOR").
- [ ] Hover, press and focus answer on buttons, links and linked cards (try it; screenshots cannot show it).
- [ ] At least one real picture on the first screen; no 3-screen stretch without one.
- [ ] Three owner-only details on the page; competitor-swap test passed.
- [ ] No icon tiles, sparkles, live dots without state, stacked reassurance lines or subtitle-under-every-heading.
- [ ] Generated images, stand-in photos and sample data are named as such in the hand-over.
