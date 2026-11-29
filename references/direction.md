# Direction: concept → plan → default check

Do this **before writing any page code**. Output goes in `DESIGN.md` (from `assets/DESIGN.template.md`).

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

## 4. Default check (the step that removes most slop)

Write: *"The default I'd produce for any similar product is: ___."* Then compare your plan with it and with
`slop-tells.md`. For every match you didn't choose for a reason, change it and write why in DESIGN.md.
Typical swaps:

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

**Override rule:** the user's explicit words win. If they ask for dark + purple, do it well and note it.

## 5. Directions (starting points, not templates)

`assets/directions.json` lists 11 directions (product-forward, technical-precise, editorial-clear,
friendly-tactile, data-instrument, bold-typographic, product-world-metaphor, bilingual-local, founder-ledger,
launch-stage, calm-trust), each with "best for", palette and type approach, layout habits, signature-move ideas,
a **motion personality** with its signature motion, and its own failure mode.
Pick by subtype + audience + references. Then **make it specific** with the concept sentence.
Don't reuse the same direction and palette you used for the previous project in this repo. Check DESIGN.md history.
If the user gave reference sites, describe *what* you take from each (e.g. "Linear: the restraint, one product
window, no decoration") and what you won't take.

## 6. Show it before building (Guided/Detailed)

Two lines for the user: concept sentence + "light, warm white, one deep green accent, big product screenshot,
plain bold headings". Ask "Sound right?" with options **Yes (recommended) · Bolder · Calmer · You decide**.
In Quick/Decide-everything mode, include it in the playback instead of asking.
