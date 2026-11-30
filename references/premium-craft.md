# Premium craft recipes (v2.1): exact values, not adjectives

**Why this file exists.** v2.0 removed the AI tells, but its pages still looked like "a careful template". Al Amin's verdict
on the v2.0 showcase was "the UI isn't that good". The cause was too many bans and too few positive values: no tracking
rule for display type, no shadow recipe, no detail density in mocks, no button spec, ranges where a senior designer
uses exact numbers. This file gives the numbers. They were **measured on 2026-12-01** from linear.app, vercel.com,
stripe.com, raycast.com, resend.com, framer.com, rauno.me, paco.me, leerob.com and brittanychiang.com (computed styles
at 1440×900; raw table in §9). Use the values as defaults. Change them only with a written reason in DESIGN.md.

Premium is mostly **restraint plus precision**: few sizes, tight display type, quiet secondary text, 1px rings instead
of borders, layered soft shadows, and one dense, believable focal object.

## 1. Type: the scale a senior designer uses

| Role | 1440 desktop | 390 phone | Weight | Tracking | Leading |
|---|---|---|---|---|---|
| H1 (product or founder hero) | 56–72px (`clamp(2.5rem, 1.4rem + 3.4vw, 4rem)`) | 36–42px | 600–680 (variable: 640–660) | **−0.03 to −0.045em** | 1.0–1.08 |
| H2 (section) | 40–56px | 30–34px | 600–660 | −0.025 to −0.035em | 1.05–1.12 |
| H3 / card title | 20–28px | 19–22px | 600 | −0.015 to −0.025em | 1.15–1.25 |
| Lede (hero sub) | 18–20px | 16.5–17px | 400 | 0 | 1.55–1.6 |
| Body | 16–17px | 16px | 400 | 0 | 1.6 |
| UI / meta / captions | 12.5–14px | 12.5–13px | 450–560 | 0 to −0.005em | 1.4 |

- **Ratio H1 : body ≥ 3.3** (Linear 64/15, Resend 96/18, Framer 54/18). Below 2.4 the page reads flat (`flat-hierarchy` lint).
- **Track display type negative.** Every measured premium site with an H1 ≥ 40px tracks it −0.02 to −0.06em (Vercel −0.06,
  Resend −0.05, Framer −0.04, Linear −0.022). Untracked 64px Inter is the "default page" look.
- **Don't go poster-size by reflex.** 96px+ condensed headlines across 4 lines read as a template poster unless the
  concept is typographic (direction `bold-typographic`). The hero headline should end within 2–4 lines at 1440.
- **Detail text is where "designed" shows.** Linear renders 700+ text nodes at 12–14px on its homepage, mostly inside
  product UI. A premium page is calm at the large sizes and **dense and exact at the small sizes**.
- 3–4 sizes per screen. Weight changes of ≥ 100 between roles; never bold body copy for emphasis in more than 4 places.

## 2. Text colour: two tones, not one

Premium sites run **two text tones**: `--ink` for headings and key words (~L 0.2 on light, ~L 0.96 on dark) and `--muted`
for paragraphs and meta (~L 0.5 on light: Linear's body is rgb(138,143,152) on near-black; Resend rgb(161,164,165)).
Add `--ink-2` (~L 0.36) for body copy you want read, `--faint` (~L 0.68) for captions and table headers. Bold a product name
inside a muted paragraph with `--ink`: that is how the eye scans a lede. Contrast still ≥ 4.5:1 for body, 3:1 for ≥ 24px.

## 3. Space and width

- **Container 1200px** (1120–1280) with 32px side padding desktop, 20px phone. Text measure 30–34em in ledes, 65ch body.
- **Section padding 96–128px desktop** (Linear 128, Framer 120, Resend 96), 72–88px phone. Hero top padding 56–80px.
- **Section head → content gap 48–64px.** Heading-to-paragraph 16–24px. Inside cards 20–28px padding.
- **Two-column section head** (heading left 5/12, short muted paragraph right 7/12, aligned to the baseline) is the
  premium alternative to "eyebrow + centred H2 + centred sub". Use it on 1–3 sections, not all.
- Grid: 12 columns, gutters 16px for bento/card grids (tight gaps look intentional), 48–64px between text columns.

## 4. Edges, depth and surfaces (the biggest visible upgrade)

- **Rings, not borders.** `box-shadow: 0 0 0 1px oklch(L C H / .08)` on surfaces (Framer: `0 0 0 1px rgba(255,255,255,.1)` on
  dark). A ring doesn't change layout, sits crisply on any background and lets you stack a shadow in one property.
- **Layered elevation, one per page** (for the focal object only):
  ```css
  --lift: 0 1px 1px oklch(0.2 0.03 260 / .04), 0 2px 4px oklch(0.2 0.03 260 / .04),
          0 8px 16px -4px oklch(0.2 0.03 260 / .06), 0 24px 48px -12px oklch(0.2 0.03 260 / .14);
  ```
  Linear uses 4 stacked low-opacity layers; Stripe two layers with negative spread (`0 30px 60px -10px`). One big blur
  with 25% black is the cheap version.
- **Inset highlight on dark controls:** `inset 0 1px 0 oklch(1 0 0 / .14)` on a dark button or tile (Raycast's
  `rgba(255,255,255,.15) 0 1px 1px inset`). It reads as a physical edge.
- **Surface steps:** `bg` (page, L ≈ 0.965–0.975) → `surface` (cards, L ≈ 0.995) → `surface-2` (toolbars, sidebars,
  L ≈ 0.975). White cards on a very light grey page, never white on white.
- **Radius policy:** outer frame 12–14px, inner 7–8px (inner = outer − padding gap), pills 999px for status only.
  Measured: Linear 8/12, Raycast 11/12, Framer 8/15/20, Stripe 4/6. Max 3 radii plus 999.
- **One dark band per page** at most, for the section that should feel different (teaching, CTA, a flagship card).

## 5. Controls

| Control | Value |
|---|---|
| Primary button | 44px tall (36px in nav), 16–18px side padding, radius 9–10px, ink fill, inset highlight + 2-layer shadow, 15px/580 label, icon 16px after the label |
| Secondary | Same size, `surface` fill + 1px ring, no border |
| Press | `transform: scale(.98)` for 120ms; hover only under `(hover:hover) and (pointer:fine)` |
| Nav | 64px, full-width, sticky; transparent until scroll, then `color-mix(bg 82%)` + blur 12px + 1px bottom line |
| Status pill | 11.5–12px/560, tinted soft fill with the darker tone as text, no ring |
| Keyboard hint | 11px, ring, `surface` fill (⌘K) |

## 6. The focal object (mandatory; see `compositions.md` §1)

Every page has **one focal object** that owns the first screen: the product UI, a working tool, a real photo, or (for a
type-led concept, declared in DESIGN.md) a typographic composition. It must be **dense and exact**:
- ≥ 12 distinct readable text items (sidebar items, column heads, rows, counters, status) for a UI mock; 8–12 data rows.
- Realistic sample data in the subject's world (local names and companies for a Bangladeshi founder; real file names).
- Real states: one row running, some done, one error; counters that agree with the rows.
- Window chrome: 44px top bar on `surface-2`, three 10px neutral dots *or* a breadcrumb, never both plus a fake URL.
- Width ≥ 55% of the hero at 1440; it may **bleed** 80–120px past the container on the right.
- Labelled honestly below it: "Illustration with sample data" (muted, 12.5px), plus a replay control if animated.

A 4-row mock with large empty space inside it is the most common "AI showcase" look. Fill the frame or crop it.

## 7. Background atmosphere (pick 0–1)

- **Masked grid:** 48px grid lines in `--line-2`, masked by a radial gradient behind the focal object, opacity ≤ .7.
- **Soft brand wash:** one radial tint ≤ 8% chroma behind the focal object.
- **None,** with a reason (type-led or photo-led pages).

## 8. Detail checklist (run after the first screenshot)

- [ ] H1 tracked negative; H1:body ≥ 3.3; heading ends in 2–4 lines.
- [ ] Two text tones visible in every section (ink headings, muted paragraphs); bold names in ink inside the lede.
- [ ] Every surface has a ring; exactly one element has the layered `--lift`.
- [ ] Focal object has ≥ 12 readable items, real states, honest label.
- [ ] Section padding 96–128px; one section breaks rhythm (dark band or full-bleed).
- [ ] Buttons 44px with inset highlight; nav gains its line only on scroll.
- [ ] Icons one family, 1.6–1.8 stroke, 14–16px. Small square colour tiles for entities (ventures, projects) use the same
      hues everywhere they appear (sidebar and cards).
- [ ] Numbers tabular. No ALL-CAPS labels beyond 2.
- [ ] Fonts self-hosted or inlined, `font-display: swap`, metric overrides for the fallback (`typography.md` §Loading).

## 9. Measured reference values (2026-12-01, 1440×900, computed styles)

| Site | H1 size / weight / tracking / leading | Body | Radii (most used) | Shadow style | Section pad |
|---|---|---|---|---|---|
| linear.app | 64px (h2 48) / 510 / −0.022em / 1.0 | 15px muted grey on #08090a | 8, 12, pill | 4-layer low-opacity stack | 128px |
| vercel.com | 56–64px / 450 / −0.06em / 1.0 | 16px | 6, pill, 8 | none (rings) | n/a |
| stripe.com | 48px / 300 / −0.02em / 1.15 | 16px | 4, 6 | 2-layer, negative spread | n/a |
| raycast.com | 64px / 600 / 0 / 1.1 | 18px | 12, 11, 6 | inset highlight + ring | n/a |
| resend.com | 96px serif / 400 / −0.01em / 1.0 (h2 56 / −0.05em) | 18px muted | pill, 16, 6 | none | 96px |
| framer.com | 54px / 500 / −0.04em / 1.0 | 18px at 60% white | 8, 15, 20 | 1px rings | 120px |
| rauno.me | 75px statement / 400 | n/a | 12 | none | n/a |
| paco.me / leerob.com | 16px / 42px serif, measure 600–640px | 16–17px, leading 1.6–1.75 | ~0 | none | n/a |

Personal sites of famous designers (paco.me, leerob.com) are almost text-only. **That works because the visitor already
knows them.** An unknown founder needs a focal object; copying their minimalism produces the "too empty" page.

## 10. Floor CSS (v3.0; every page, never waived)
- `html, body { overflow-x: clip; }`: never `overflow: hidden` on the page and never `width: 100vw` (both cause sideways
  scroll or broken sticky headers).
- Grid tracks that hold images or long words use `minmax(0, 1fr)`; display headings get `overflow-wrap: break-word; min-width: 0`.
- The container is capped (e.g. `max-width: 1200–1280px; margin-inline: auto`): at 1920 the gutters grow, the measure doesn't.
- Every colour and font goes through a token in `:root`; no literal colours past the token block.
- `:focus-visible` on every interactive element, instant (no transition on the ring).
- One primary button style, one container width, one radius per nesting level per page.
- Labels, tags and table heads are the body face a step smaller, sentence case, untracked (no tracked capitals).
Floor items adapted from Hallmark's Floor (github.com/Nutlope/hallmark, MIT) and the Vercel Web Interface Guidelines.
