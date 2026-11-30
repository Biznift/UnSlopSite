# Design plan
> Written before building. Updated when the design changes. Keep the history at the bottom.

## Subject inventory (direction.md §2a)
Core object: … · Scene: … · Real artefacts: … · Brand facts (name, logo, hex, typeface): … · Buyer's words: …

## Default twin (mandatory, direction.md §4)
First-wave twin (what any AI tool would make): …
Second-wave twin ("tasteful" default: cream/serif/terracotta, mono meta labels, hairlines): …
My plan differs on (≥ 4 axes): …

## Three directions (mandatory, direction.md §4a)
| # | Concept sentence | Palette | Type | Hero + signature move | Borrowed quality (reference-sites.md) |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
Picked: … because …
History check (`.unslopsite/history.json`): last project used … → this one differs in …

## Concept sentence
…

## Subtype and hero model
Subtype: … · Hero model: … · Direction (from directions.json): … made specific by: …

## Reference sites (feel only)
| Site | What I take | What I won't take |
|---|---|---|

## Tokens
| Role | Value | Note |
|---|---|---|
| --bg | | |
| --surface | | |
| --text | | |
| --muted | | contrast ≥ 4.5:1 on --bg |
| --accent | | |
| --signal | | optional |

Type: display … / body … / mono (code only) … · Scale ratio … · Body size …
Bangla (if any): font … · line-height … · no letter-spacing
Spacing scale … · Container … · Section padding …
Radius policy … · Shadow policy …
Colour source: … (brand colour / product world / content; e.g. "#006A4E from the logo") → brand hue H = …
Motion personality: Precise · Calm · Tactile · Kinetic-editorial · Data-live · Playful-brand (pick one, say why)
Signature motion (one): … (what it shows about the product/person)
Supporting patterns (2–4, from motion.md P1–P13): …
Still sections (≥ 1/3): …
Reduced-motion behaviour: …

## Focal object and brand shape (v2.1, compositions.md §1)
Focal object (what owns the first screen, ≥ 35%): … · Kind: product UI / working tool / DOM mock / real photo / artefact / type-led (`data-focal`, reason: …)
Density plan (≥ 12 readable items, real states): …
Brand shape (one recurring shape from the subject's world, used in hero + one section + favicon): …
Hero (H1–H6) and spine (S1–S5) from compositions.md: …

## Composition (from references/ui-modern.md)
Recipe: R1 Asymmetric · R2 Stacked · R3 Tool-hero · R4 Chapters · R5 Sticky story · R6 Bento · R7 Editorial (pick one)
Approved treatments (0–2): light nav blur · brand wash · grain · product chrome · dark band · hairlines · none (say why)
Section starters used: `assets/sections/…`

## Signature move (one)
…

## Default check
The default I'd produce for any similar product: …
What I changed and why:
- …
Tells kept on purpose (user asked / it carries meaning):
- …

## Waivers (`.unslopsite/waivers.json`)
| Lint id | Reason from the brief/brand |
|---|---|

## Project instructions for a host tool (Lovable Knowledge, v0, Bolt, Cursor rules)
Paste this block into the tool's persistent instructions so every later prompt keeps the direction:
```
Design system for <product>: concept "<concept sentence>".
Colours (hex): bg … surface … text … muted … accent … (accent only on the primary button and 1–2 highlights).
Type: display … (headings), body … ; mono only for code. Sentence case headings. Radius … ; shadows … .
Layout: recipe …; product visual owns the first screen; sections vary in shape; no identical card grids.
Never: purple/indigo unless listed above, gradient text, glow shadows, orbs/blobs, pill badge above the H1,
uppercase eyebrow labels, coloured card stripes, 01/02/03 numbering, "A · B · C" meta labels, stat banners,
emoji icons, fade-up on every section, invented testimonials/logos/numbers ([[CONFIRM: …]] instead),
hype words (unlock, seamless, supercharge, revolutionize), "It's not X, it's Y", "Get Started"+"Learn More".
```

## History
| Date | Change | Why |
|---|---|---|

## Verify: critique rounds (references/self-critique.md)
| Round | BAN open | Distinct tells | Fresh-eyes top issue | Fixed |
|---|---|---|---|---|

## Verify: taste benchmark (references/taste-benchmark.md; gate: every axis ≥ 3, average ≥ 4.0)
| Round | References | Hierarchy | Spacing | Type | Focal | Detail | Biggest gap |
|---|---|---|---|---|---|---|---|

## Verify: Craft bar (references/craft.md §8; open BAN caps at 80, 4+ tells at 70)
| Area | Score | Missing |
|---|---|---|
| Total | __/100 | |
