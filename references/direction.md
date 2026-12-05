# Direction: subject → default twin → three directions → plan (mandatory)

Do this **before writing any page code**. Output goes in `DESIGN.md` (from `assets/DESIGN.template.md`).
v2.0 makes §2a, §4 and §4a **mandatory and written**: a page built without a written default twin and three
directions is the page people call AI-made. Why: models average what they have seen ("distributional convergence",
Anthropic, *Improving frontend design through Skills*), and banning a look only moves you to the next default.
The fix is to write the default down, then choose away from it on purpose.

## 1. Pick the subtype (decides hero, CTA, nav, pricing, proof)

| Subtype | Hero model | Main action | See |
|---|---|---|---|
| B2B SaaS | Product UI crop | Start free + Book a demo | `saas-pages.md` §B2B |
| AI tool | Live example / prompt box with a real answer | Try it / Start free | §AI tool |
| Dev tool / API | Install command + code + docs link | Copy command / Start project | §Dev tool |
| Consumer / prosumer app | App UI in device frame + store/OS badge | Download for [OS] | §App |
| Pre-launch / waitlist | Promise + labelled concept visual + email field | Join waitlist | §Pre-launch |
| Solo-founder micro-SaaS | The tool itself, working | Use it now | §Micro-SaaS |
| **Founder / personal brand** (one-person website, multi-product maker) | Identity sentence + real portrait + "what I'm building" ledger | Explore products / Message me | §Founder |

Never give a solo tool an enterprise page, or an enterprise product a one-pager.

## 2. Concept sentence

One sentence that ties the look to **this product's world**, not to "modern SaaS".
- Weak: "A clean, modern, professional landing page for an AI productivity tool."
- Strong: "Feels like a well-kept lab notebook: ruled lines, precise labels, one red margin note for what matters."
- Strong: "Like an airport departures board for your deploys: dense, calm, everything has a status."

Sources for the concept: the product's core object (invoice, call, map, deploy, lesson), its users' world
(clinic, studio, classroom, terminal), the brand name, and the S1 reference sites (feel only).

## 2a. Subject inventory (mandatory, 5 lines)

Before any look, list what only this product has. Each line must be checkable in the brief or the product:
1. **Core object** the user handles (invoice, deploy, lesson, shipment, patient file).
2. **The scene** where it is used (shop counter at night, CI terminal, clinic front desk, phone on a bus).
3. **Real artefacts** you can show (screens, outputs, code, photos, documents, numbers with a source).
4. **Brand facts** as values: name, logo, colour as a hex value, typeface, mascot (or "none yet").
5. **Words the buyer uses** for the problem (from reviews, support tickets, the founder's notes).

If line 3 is empty, the hero becomes a labelled mock of line 1 in the scene of line 2, never decoration.

## 2b. Focal object and brand shape (mandatory, v2.1)

Write two lines in DESIGN.md before the token plan:
- **Focal object:** what owns the first screen (≥ 35%; ≥ 55% for a product hero), its kind, and its density plan
  (≥ 12 readable items, real states). Pick the hero H1–H6 and the spine S1–S5 from `compositions.md`.
- **Brand shape:** one recurring shape from the subject's world (a row, a ticket, a tile, a timeline node) used in the
  hero, one section and the favicon. Not a shape from a reference site or a national flag.
Then set exact values from `premium-craft.md` (type scale and tracking, two text tones, rings, one lift, controls).

## 3. Token plan (write it, then build from it)

- **Colour:** 4–6 named roles: `bg`, `surface`, `text`, `muted`, `accent`, optional `accent-2`/`signal`. One accent used with intent. See `color-tokens.md`.
- **Type:** display face + body face (+ mono only for code). Sizes from a scale. Bangla → `typography.md`.
- **Space:** one spacing scale; section padding rule; max content width.
- **Shape:** one radius policy (e.g. 6px everywhere, 999px only for tags) and one shadow policy (e.g. none; borders instead).
- **Motion:** pick a **motion personality** (Precise · Calm · Tactile · Kinetic-editorial · Data-live · Playful-brand),
  name the ONE signature moment, list the 2–4 supporting patterns (P1–P13) and which sections stay still, plus the
  reduced-motion behaviour. See `motion.md` §3–5.
- **Craft target:** the Craft bar in `craft.md` §8 (aim ≥ 90/100); note which lines are at risk (e.g. no screenshots yet).
- **Composition:** one recipe R1–R7 and 0–2 approved treatments from `ui-modern.md`; note them in DESIGN.md.
  Prefer product-forward modern layouts (`components.md`, `assets/sections/`) over flat centred templates.
- **Signature move:** ONE memorable thing tied to the concept (e.g. a live status board hero, a hand-drawn margin note,
  a terminal that types the real install). Not three.

## 4. Default twin (mandatory; the step that removes most slop)

Write the **default twin** in DESIGN.md: *"The page any AI tool would make for this prompt is: [layout], [palette],
[fonts], [hero visual], [section order], [H1]."* Be concrete: "centred H1 with an italic accent word, pill badge,
violet button + ghost button, glow orb, logo strip, 6 icon cards, 3 testimonials, pricing, FAQ, Inter".
Also write the **second-wave twin**: "cream #F4F1EA, Instrument Serif headlines, terracotta accent, mono meta labels,
hairline rules, numbered sections". Your plan must differ from **both** on at least 4 of: layout, palette, type,
hero subject, section order, surface/shape, motion, voice. Then compare with `slop-tells.md` (BAN list); for every
match you didn't choose for a reason, change it and write why. Typical swaps:

| If your plan has… | Try instead |
|---|---|
| Orb / abstract art hero | The product doing its job (UI crop, output, working widget) |
| Eyebrow label over every heading | Plain headings, maybe one label on the hero |
| 6 identical feature cards | 3–5 feature rows, each a different layout with its own UI crop |
| Accent-coloured last word in H1 | Plain H1. Colour only the phrase that *is* the positioning, or nothing |
| Purple/blue gradient + glow | Brand colour, flat; one gradient moment max |
| Cream + serif + terracotta "by default" | Choose palette from the concept and the brand |
| Near-black + neon accent "by default" | Only for dev tools/brands that fit; else light |
| Stat strip | Real proof or nothing |
| Fade-up on every section, blob/aurora, typewriter H1 | One signature motion that shows the product/person; 2–4 purposeful patterns; ≥ 1/3 of sections still |
| Tailwind blue / teal-on-dark / neon-on-black / cream+terracotta "by default" | Palette derived from the brand colour in OKLCH with tinted neutrals (`color-tokens.md` §2) |
| Founder site as a SaaS landing page (feature grid, pricing) | Identity → building ledger → journey → writing → contact (`saas-pages.md` §Founder) |

**Override rule:** the user's explicit words win. If they ask for dark + purple, do it well, note it in DESIGN.md and
add a waiver with the reason to `.unslopsite/waivers.json` so the lint reports it as a choice, not a tell.

## 4a. Three directions, then pick one (mandatory)

Write three short directions (4 lines each: concept sentence, palette, type, hero + signature move). They must differ
from each other on **at least 3 axes** (layout, palette, type, hero subject, density, shape, motion, voice), and each
must name the real reference site it borrows a quality from (`reference-sites.md`). Pick one and say why in one line
(fit to subject, buyer, proof available). In Guided/Detailed mode show all three to the user (§6); otherwise pick and
record. Three variations of the same template (same layout, different colours) do not count.

**Cross-project history:** read `.unslopsite/history.json` in the project and, when present, `~/.unslopsite/history.json`
(the agent's own record of earlier projects). Reject a direction that repeats the last project's palette family,
display font, or hero model. After choosing, append:
`{"date": "2026-11-30", "project": "name", "direction": "data-instrument", "accent": "#0F6E5C", "display": "font", "body": "font", "hero": "product crop"}`.
If you can't write to the home folder, keep it in the project only and say so.

## 4b. Surface, mirror test and plan critique (mandatory, v3.0)

**Surface type** sets how much expression the page can carry (idea from Impeccable's surface modes, rewritten):
*Persuade* (landing, pricing, launch: full commitment, one bold signature) · *Operate* (app screens, dashboards: precision
and familiar patterns beat expression) · *Read* (docs, blog, changelog: comprehension first) · *Show* (portfolio, founder
work: the work leads, the interface recedes). Pick it per page, not per product: a dev tool's docs are *Read*.

**Mirror test** (idea from Hallmark, rewritten): imagine the neighbouring prompt ("a landing page for another invoicing
tool"). Would it get this same hero shape, palette family, section order and signature? If yes, change at least one
decision and write which one and why in DESIGN.md.

**Plan critique** before any code. Score the written plan 1–5 on six axes; anything below 3 is revised first. Name the
weakest axis and the fix. Never invent a weakness to fill the field.
| Axis | 3 | 5 |
|---|---|---|
| Argument | has a tone | says something a visitor could disagree with |
| Hierarchy | needs a second look | one focal object wins the squint test |
| Execution | a few loose details | exact values for type, space, edges and states are written |
| Specificity | fits the category | could belong to no other product (the signature uses this product's real material) |
| Restraint | one decoration too many | removed something you liked |
| Variety | differs from history on 3 axes | shares almost nothing with the last three projects |

## 5. Directions (starting points, not templates)

`assets/directions.json` lists 11 directions (product-forward, technical-precise, editorial-clear,
friendly-tactile, data-instrument, bold-typographic, product-world-metaphor, bilingual-local, founder-ledger,
launch-stage, calm-trust), each with "best for", palette and type approach, layout habits, signature-move ideas,
a **motion personality** with its signature motion, and its own failure mode.
Pick by subtype + audience + references. Then **make it specific** with the concept sentence.
Don't reuse the same direction and palette you used for the previous project (history check in §4a).
If the user gave reference sites, describe *what* you take from each (e.g. "Linear: the restraint, one product
window, no decoration") and what you won't take. If they gave none, pick 2 from `reference-sites.md` by subtype.

## 6. Show it before building (Guided/Detailed)

Show the three directions from §4a as two lines each (concept sentence + "light, warm white, one deep green accent,
big product screenshot, plain bold headings"), mark one *(recommended)*, and ask which, with **You decide** as an option.
Add the default twin in one line so they see what you are steering away from.
In Quick/Decide-everything mode, include it in the playback instead of asking.

## 6. Register, range and the X-factor (mandatory, v4.0)

**Why this exists.** The BulkListCleaner sample (v3.1) passed lint, scored 4.0 on its own benchmark and still got "okay,
but the UI could have been better". Diagnosis from its screenshots: the default quiet "Linear/Stripe light" look, seven
two-column split sections in a row, the last three sections with no picture at all, a product mock at 50% of the first
screen, and nothing a visitor would remember tomorrow. It was correct and forgettable. The fix is to choose a register
and an X-factor on purpose. Ideas below come from studio-grade (arjunkshah12345-hash/studio-grade, MIT; 99 studio sites
measured), rewritten.

**Register:** how loud the page is allowed to be. Pick one from the niche and the visitor's job:
- *Quiet*: trust first, low contrast of motion, generous space (clinic, law, finance, nonprofit, luxury).
- *Confident*: clear opinion, strong type, one bold picture or device (most SaaS, local services, education).
- *Loud*: big type, colour fields, kinetic moments (events, creators, agencies, youth brands, launches).
Quiet is not empty: a quiet page still needs a picture that only this business could show.

**Five range axes** (write a value for each in `DESIGN.md`; at least two must differ from the niche's default twin):
1. Ground: light paper · white · tinted · dark · photographic.
2. Type genre: grotesk · humanist sans · serif/editorial · mono-led · display/expressive (Bangla: Hind Siliguri, Anek,
   Tiro or Noto Serif Bengali pairings).
3. Image medium: real photography · product UI · diagram/data · illustration from the subject · typography only.
4. Composition: centred · split · editorial asymmetry · full-bleed · grid/catalogue · scroll scene.
5. Motion feel: still · precise · calm · tactile · kinetic.

**Direction families** (studio-grade's names, as vocabulary): Engineered Dark, Ledger Light, Warm Paper, Editorial Motion,
Quiet Luxury Commerce, Cinematic Place, Institutional, Deep-Tech Spec, Playful System, Immersive, Bright Product.
Ledger Light is where agent-made SaaS pages land by default; choosing it needs a reason in `DESIGN.md`.

**X-factor (one per site):** one surprising picture plus one sharp line that only this business could own. Examples:
a clinic's real chair-side view with the day's real open slots; a fintech's fee table set as big as a hero; a bakery's
4 a.m. oven with the bake schedule. Never dress the page as the metaphor (no tooth-shaped buttons, no coin confetti).

**Motif:** one shape from the subject's world, used 3–5 times in changing roles (hero detail, section divider, list
marker, favicon, empty state). Not a decorative blob; a thing from the business (a slot chip, a ticket stub, a tooth
chart cell, a receipt edge).

## 7. Section rhythm: break the template (mandatory, v4.0)

Agent pages repeat one block (split row, split row, split row) because each section is written alone. Plan the page as a
sequence instead. In the homepage outline, every section names **its structure** and **how it differs from the one
above** (lotfb86 local-business-rebuild has the same rule; idea only):
- No two sections in a row share a structure (`split`, `grid`, `stack`, `full-bleed`, `table`, `scroll scene`).
- At most 40% of sections are two-column splits.
- At least one full-bleed moment after the hero (a real photo band, a wide table, a big diagram, a dark band).
- Every major section has a visual anchor (photo, product UI, diagram, map, table); no three text-only sections in a row.
- Density changes on purpose: a dense section (price table, schedule) next to an airy one (one quote, one photo).
`lint-slop.mjs` and `critique.mjs` measure this (`same-rhythm`, `word-stretch`); the plan should make the flags impossible.

## 8. Default twin of the niche (from the teardown)

The generic AI twin in §4 is not enough for a real niche. Write a second line from `TEARDOWN.md` screenshots: *"Every
competitor in this niche shows: …"* (Dhaka dental, Dec 2026: blue/teal on white, a smiling-patient or clinic-room hero,
"perfect smile" headlines, stat strips of years and patients, icon grids of treatments, no prices). Differ from it on at
least 3 of the five range axes, while keeping the table stakes (hours, map, doctors, contact) that visitors expect.
