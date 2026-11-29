# Layout and spacing

## System
- **Spacing scale** (px): 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Use only these.
- **Section padding:** vary on purpose — hero often tighter on copy / looser on visual; proof 48–64px;
  statement/chapters 96–128px desktop; phone 56–72px. Same padding on every section = template tell.
- **Content width:** text ≤ 65ch; page container 1120–1280px; full-bleed and **intentional bleed** (product past
  the right edge) are allowed per `ui-modern.md` recipes.
- **Grid:** 12 columns desktop, 4 on phone; gutters 24–32px. Hero asymmetric default: ~5/7 or 40/60 split.
- **Radius policy:** pick one value (e.g. 8px) + `999px` only for tags/pills. Product frames may use one step larger (12–16). Many different radii = template mix.
- **Shadow policy:** prefer hairline borders + surface steps; at most one soft tinted elevation (`craft.md` §5).

## Composition (modern default)
- **Name a recipe** from `ui-modern.md` (R1–R7) before coding. Start from `assets/sections/`.
- **Left-align the hero** when a visual sits beside it (R1). Centred short copy is fine when the product
  stage below owns the screen (R2).
- **Pixel budget:** at 1440, the product visual should own **≥ ~55%** of the first-screen *visual* area
  unless R3 (tool-is-hero) or R7 (editorial) is chosen on purpose.
- **Vary section structure.** Alternate: big UI crop → quiet proof → statement → chapter (flip sides) →
  dense table → CTA band. Never repeat the same card grid three times.
- **Hierarchy per section:** one heading, one short paragraph, one visual, one optional link. No eyebrow +
  heading + sub + 6 cards + CTA every time.
- **Cards only when items are truly parallel** (plans, integrations, posts). Features are usually rows or chapters.
- **Alignment:** everything snaps to the grid; the H1, paragraph and buttons share a left edge (unless R2 centres a short intro).
- **Above the fold (1440×900 and 390×844):** H1, sub, primary CTA and part of the product visual are visible.

## Phone (390px)
- Hero visual stacks below the H1 at full width; crop it, don't shrink it to unreadable.
- CTA visible on the first screen; nav collapses to a menu but the primary CTA stays visible.
- Tap targets ≥ 44×44px; no horizontal scroll; sticky bars ≤ 72px tall.
- Long words (German, Bangla) must wrap in buttons. Never fixed-width buttons.
- Tables become stacked cards or scroll inside their own container, with a visible hint.
