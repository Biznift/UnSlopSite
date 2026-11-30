# Compositions (v2.1): named heroes and page spines, with when to use each

`ui-modern.md` R1–R7 are SaaS recipes. v2.0 had no named composition for a **founder / one-person site without a
portrait**, so builds fell back to a text-only page (too empty) or a poster H1 beside a decorative shape (it looked like
rauno.me's yellow disc, a famous template-like move). This file fixes that. Pick **one hero (H)** and **one spine (S)**
and write both names in DESIGN.md. Exact values: `premium-craft.md`. Starters: `assets/sections/`.

## 1. The focal-visual rule (mandatory, every page type)

The first screen at 1440 has **one focal object** that is specific to this subject and owns ≥ 35% of the viewport
area (≥ 55% for product heroes). Allowed focal objects, in order of strength:
1. The real product UI (screenshot or faithful crop).
2. A working tool or a labelled DOM mock of the subject's core object (dense, `premium-craft.md` §6).
3. A real photo of the person, team, place or thing (never stock passed off as real).
4. A real artefact: code that runs, a document, a chart with sourced numbers, a map.
5. **Type-led** focal (a statement composition or a large index), only when DESIGN.md declares the concept typographic
   *and* the subject is already known to the audience. Mark the element with `data-focal`.

Decoration is never the focal object: shapes, orbs, flags, discs, gradients, 3D blobs, abstract grids.
`lint-slop.mjs` flags `hero-no-focal` (BAN tier) when nothing in the first screen qualifies.

**Brand shape step (Direction, 1 line in DESIGN.md):** name the one shape that recurs (the product's own object: a
row, a card, a ticket, a tile, a timeline node) and reuse it in the hero, a section and the favicon. A shape borrowed
from the reference site or the flag of a country is not a brand shape.

## 2. Heroes

| Name | Layout (1440) | Use when | Avoid when |
|---|---|---|---|
| **H1 Split workbench** | Copy 5/12 left, focal object 7/12 right, bleeding 80–120px past the container; copy top-aligned ~40px below the object's top | Product or founder-with-products; the object explains the work | No product, no artefact |
| **H2 Stage below** | Short H1 (≤ 2 lines) + lede left or centred, then a full-width product stage ≥ 50vh | The UI *is* the argument (Linear-class) | Unknown product where the H1 must carry the category |
| **H3 Tool is the hero** | Working input + result in the first screen, sample filled | Calculators, generators, converters, micro-SaaS | Tools that need sign-up |
| **H4 Portrait + index** | Real portrait 4/12, identity sentence and a venture index 8/12 | Founder with a good real photo | No real photo (never use an avatar or AI portrait) |
| **H5 Statement + artefact** | Large typographic statement 7/12 + one real artefact card 5/12 (latest video, latest post, a product card) | Writers, educators, known names | Nothing real to show in the artefact |
| **H6 Index sidebar** | Fixed left column with name, role, section links; scrolling right column of entries (brittanychiang.com pattern) | Long CV, many projects, developers | Short pages (looks empty) |

Founder default with no portrait: **H1 Split workbench** with the flagship product as the object and the other ventures
in its sidebar (identity + products in one object). That is what v2.1's demo uses.

## 3. Page spines (section order and shape)

| Name | Order | Use for |
|---|---|---|
| **S1 Product chapters** | Hero → proof → 3–5 job chapters (each a different layout) → pricing → FAQ → CTA | B2B SaaS, AI tools |
| **S2 Dev tool** | Hero with install → code + result → integrations → docs links → pricing → CTA | APIs, CLIs |
| **S3 Founder ventures** | Hero → ventures bento (uneven, flagship dark) → path (3–4 dated steps on one rule) → teaching / writing (dark band) → contact link list | One-person sites with several products |
| **S4 Founder writer** | Statement hero → latest writing/video list → about → projects → contact | Writers, educators |
| **S5 Micro-SaaS** | Tool hero → how it works (3 steps on the tool) → pricing → FAQ | Single-purpose tools |

Rhythm rules: no two adjacent sections share a background **and** a shape. At most one dark band. Two-column section
heads (`premium-craft.md` §3) on at most 3 sections. Vary density: dense object → airy statement → structured list.

## 4. Section shapes worth knowing (pick, don't stack)

- **Uneven bento:** 7/5 then 4/4/4 on a 12-col grid, 16px gaps; the flagship tile dark with a live widget; each other
  tile shows something real (a sample of the product, a role, a link). No icon-only tiles, no lorem.
- **Path on a rule:** 3–4 steps, the year large (48–64px, −0.045em), a 1px rule behind the years, the current step in the
  accent ink. Dates only if real.
- **Link list:** 64px rows, name 20px/600 left, handle muted right, arrow that moves 2px on hover; whole row clickable.
- **Media + communities:** one large media card (7/12) beside 2 stacked join cards (5/12), all inside one dark band.
- **Comparison table:** for pricing with feature differences (`components.md`).

## 5. What the starters give you

`assets/sections/founder-workbench-hero.html` (H1 for founders), `founder-ventures.html` (S3 bento),
`founder-path.html` (path on a rule), `founder-links.html` (contact link list). Adapt tokens and words; never ship
the sample data unlabelled.
