# Craft: the visual quality bar

"No slop" is the floor. This file covers the ceiling: the details that make a site feel **designed by someone who
cares**. Use it in Step 5 (Build) and score with the **Craft bar** (§8) in Step 6 (Verify). Aim for **≥ 90/100** before
you hand over. Report the score honestly, along with what is missing.

## 1. Hierarchy: one thing first
- **Squint test.** In the 1440 and 390 screenshots, blur your eyes. You should see, in order: the H1, the product or identity visual, the primary CTA, then the section headings. If two things fight for first place, shrink one.
- **The type scale is meaningful.** Use 3–4 sizes per screen, not 7. Each section has one dominant element: a heading, a visual or a number.
- **Weight and colour carry hierarchy before size does.** Put secondary information in `--muted`. Don't make it smaller *and* lighter *and* uppercase.
- **The accent appears in 1–2 places per screen**, and the primary CTA is the first one the eye finds.

## 2. Density and rhythm
- **Vary section density.** Follow a dense product section with an airy statement, then a structured list. Same-height sections with the same padding are a template tell.
- **Spacing has rules.** Use one spacing scale. The space inside a group is smaller than the space between groups (law of proximity). Section padding is 96–160px on desktop and 64–96px on mobile.
- **Text measure:** 60–75 characters for body text. Headlines balance (`text-wrap: balance`); paragraphs avoid orphans (`text-wrap: pretty`).
- **Use the grid on purpose.** Align left edges across sections. Break the grid once for the signature visual, not everywhere.

## 3. Invisible details (the Rauno checklist)
Most of these come from Rauno Freiberg's Web Interface Guidelines (interfaces.rauno.me) and Emil Kowalski's design-engineering skill.
- [ ] `-webkit-font-smoothing: antialiased`, a subset of fonts actually used, and `font-display: swap`.
- [ ] `font-variant-numeric: tabular-nums` on prices, tables, counters and dates.
- [ ] Font weight does **not** change on hover or selection, because that shifts layout.
- [ ] `::selection` uses the brand (accent-soft background). Gradient text, if any, unsets on selection.
- [ ] Focus rings are visible, on-brand and follow the radius (`outline` with offset, or a `box-shadow` ring).
- [ ] Hover effects are gated to `(hover: hover) and (pointer: fine)`, so tapping on phones doesn't flash them.
- [ ] Clickable rows and cards have no dead zones. The whole row is the link, with padding instead of gaps between items.
- [ ] Copy actions confirm **inline** ("Copied ✓" next to the button for 1.5s), not with a toast.
- [ ] Decorative layers (glows, gradients, masks) use `pointer-events: none`.
- [ ] Inputs are ≥ 16px on mobile (no iOS zoom), have the right `type`, sit inside a `<form>` and have a label that focuses the input.
- [ ] In-page anchors scroll smoothly *with an offset* for a sticky header (`scroll-margin-top`), and the sticky header doesn't cover headings.
- [ ] Icons are the same family, stroke width and optical size. Icon-only buttons have an `aria-label`.
- [ ] Images have a fixed aspect ratio (no CLS), `alt`, and `loading="lazy"` below the fold.
- [ ] Favicon, `theme-color`, OG image and a 404 page (multi-page) exist.
- [ ] External links that leave the site show an ↗ and open in the same tab unless there's a reason. Outbound social links have `rel="me noopener"`.
- [ ] Bangla: `lang="bn"` on the Bangla text, line-height 1.7–1.9, no letter-spacing (see typography.md).
- [ ] **Browser surfaces themed** (v2.0; generators skip these, Impeccable craft-floor): `::selection`, `:focus-visible`,
  `caret-color` and `accent-color` on forms, `color-scheme` (+ `<meta name="theme-color">`) matching the theme,
  `text-wrap: balance` on headings, `text-underline-offset` on links, scrollbar colour on dark sites. The lint reports
  missing ones as `unthemed-surfaces`.
- [ ] Never `transition: all`; animate named properties (Vercel Web Interface Guidelines).

## 4. Interactive states (every control, all of them)
| State | Button | Link | Card / row | Input | Tab |
|---|---|---|---|---|---|
| Rest | Clear affordance | Underline or colour | Border or fill | Border ≥ 3:1 | Muted label |
| Hover (pointer) | Fill shift `--accent-strong` | Underline thickens or moves | Lift 2px plus shadow, or bg `--surface-2` | Border darkens | Text darkens |
| Focus-visible | Ring | Ring | Ring on the whole card | Ring plus label colour | Ring |
| Active / press | Scale .97 | — | Scale .995 or none | — | Indicator slides |
| Selected / current | — | `aria-current` style | `aria-selected` style | — | Indicator |
| Disabled / loading | Opacity .5 plus spinner inside, no layout shift | — | — | Muted | — |

## 5. Cards with depth (instead of identical boxes)
- **Depth comes from three things:** a surface step (bg → surface), a 1px line, and a **soft two-layer shadow** with a tint of the brand hue: `0 1px 2px oklch(20% .02 H / .06), 0 8px 24px -8px oklch(20% .02 H / .12)`. Not grey `rgba(0,0,0,.1)` everywhere.
- **Inner highlight on dark surfaces:** `inset 0 1px 0 oklch(100% 0 0 / .06)`.
- **Radius family:** at most 2–3 radii, e.g. 6 for controls, 12 for cards and 20 for the big visual. Nested radius equals the outer radius minus the padding.
- **Each card shows content, not decoration.** A small mock, a real number, a real screenshot crop or a real name. Not an icon in a tinted square.
- **Size follows importance.** The flagship is bigger. Uniform grids only for truly uniform things (a team, an integration list).

## 6. Imagery treatment
- **Product UI is the hero image.** Build it in HTML/CSS for crispness and motion, or use a real screenshot at 2× in a consistent frame (same radius, shadow and chrome every time).
- **Crop to the point.** Show the 30% of the UI that proves the claim, at a readable size, not a whole dashboard at 40%.
- **People photos:** use real photos only, colour-graded toward the palette (a slight warm or cool shift, consistent across photos), cropped consistently (same eye line in circles or squares). Never use stock people standing in for customers.
- **Illustration:** use it only with one consistent style that the brand owns. Mixed icon packs and 3D blobs are slop.
- **Logos of other companies** only when the relationship is real and allowed. Show them in monochrome, at the same optical size.

## 7. Section craft for "one-person" and small-team sites
See `saas-pages.md` → Founder subtype. Craft notes:
- The identity block shows the name, a real portrait, the role and where they're based. It sits beside the H1, not stacked as a pill above it.
- Products are a **ledger** (name, one line, status, link ↗) or a **featured + list** arrangement, not a grid of equal cards.
- Writing is a list with dates. "Now" is a short dated paragraph. The timeline uses real years.

## 8. Craft bar: score out of 100
Score each line honestly from screenshots, the lint output and a keyboard pass. **Hand over at ≥ 90.**
**v2.0 gates on the score:** any open BAN-tier tell from `lint-slop.mjs` (not waived with a reason) caps the total at
**80**, and 4+ distinct tells cap it at **70**, whatever the other lines say. v1.x let self-scored "92/100" pages ship
with a recognisable template; the cap stops that. Score after the fresh-eyes critique (`self-critique.md`), not before. **v2.1:** also cap at **85** when the taste
benchmark (`taste-benchmark.md`) average is below 4.3 (v4.0); exact values for every line are in `premium-craft.md`. At < 90, fix the lowest lines first (max 3 loops), then report the remaining gaps.

| # | Area | Points | Full marks when |
|---|---|---|---|
| 1 | First screen | 10 | Product or identity is visible and specific; H1 says what or who in plain words; one primary CTA |
| 2 | Hierarchy | 8 | Squint test passes at 1440 and 390; 3–4 type sizes per screen; accent finds the CTA first |
| 3 | Colour | 8 | Palette derived from brand, world or content (source written down); tinted neutrals; contrast passes; no colour slop |
| 4 | Typography | 7 | 1–2 families with a reason; balanced headings; measure 60–75ch; tabular numbers; Bangla rules if relevant |
| 5 | Layout and density | 7 | Varied section rhythm; consistent spacing scale; grid alignment; no identical-card filler |
| 6 | **Composition & surface** | **10** | Named `ui-modern.md` recipe; product owns ≥55% of first-screen visual area (or justified R3/R7); ≥3 distinct section layouts; hairline/surface depth; 0–2 approved treatments used with intent — not flat "safe boring", not slop stack |
| 7 | Motion (purpose) | 10 | One signature moment that shows the product or person; 2–4 supporting patterns; ≥ 1/3 still; every motion has a named job; feature demos (if used) show real flows, one per section |
| 8 | Motion (quality) | 5 | Tokens used; UI ≤ 300ms; ease-out; transform/opacity only; reduced-motion variant; loops pausable |
| 9 | Interactive states | 7 | Every control has hover, focus-visible and press; cards and rows fully clickable; inline feedback |
| 10 | Invisible details | 5 | ≥ 14 of the 18 items in §3, browser surfaces themed |
| 11 | Content truth and copy | 10 | Every claim real or marked `[[CONFIRM]]`; no invented proof; real links; H1/sub pass the copy tests (`copy.md` §18); demo data labelled sample |
| 12 | Mobile 390 | 5 | No overflow; tap targets ≥ 24px (44 for primary); readable; demo adapts |
| 13 | Performance, accessibility, SEO | 5 | Within the CWV budgets; no CLS; landmarks, alt, labels; works without JS; unique title/meta, true JSON-LD, OG image |
| 14 | Product frame / imagery | 3 | Chrome or consistent frame; crop to one task; readable UI type; sample label when needed (`components.md` §4) |
| | **Total** | **100** | |

Write the score table into the hand-over or the `DESIGN.md` "Verify" section, e.g. `Craft 92/100 — lost 4 on
imagery (screenshots pending), 4 on content (2 [[CONFIRM]] items)`. Never claim 100 if a line isn't fully met.
