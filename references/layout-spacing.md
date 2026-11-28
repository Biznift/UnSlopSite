# Layout and spacing

## System
- **Spacing scale** (px): 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Use only these.
- **Section padding:** 96–128px desktop, 56–72px phone. Same rhythm everywhere unless a section is deliberately different.
- **Content width:** text ≤ 65ch; page container 1120–1280px; full-bleed only for deliberate moments.
- **Grid:** 12 columns desktop, 4 on phone; gutters 24–32px.
- **Radius policy:** pick one value (e.g. 8px) + `999px` only for tags/pills. Many different radii = template mix.
- **Shadow policy:** none, or one soft elevation level. Borders often look more precise than shadows.

## Composition
- **Left-align the hero** when a visual sits beside it. Centred heroes are fine with a strong product visual below.
- **Vary section structure.** Alternate: big UI crop → text-light proof → split feature rows → dense table → CTA band.
  Benchmarks never repeat the same card grid three times.
- **Hierarchy per section:** one heading, one short paragraph, one visual, one optional link. No eyebrow + heading + sub + 6 cards + CTA every time.
- **Cards only when items are truly parallel** (plans, integrations, posts). Features are usually better as rows.
- **Alignment:** everything snaps to the grid; the H1, paragraph and buttons share a left edge.
- **Above the fold (1440×900 and 390×844):** H1, sub, primary CTA and part of the product visual are visible.

## Phone (390px)
- Hero visual stacks below the H1 at full width; crop it, don't shrink it to unreadable.
- CTA visible on the first screen; nav collapses to a menu but the primary CTA stays visible.
- Tap targets ≥ 44×44px; no horizontal scroll; sticky bars ≤ 72px tall.
- Long words (German, Bangla) must wrap in buttons. Never fixed-width buttons.
- Tables become stacked cards or scroll inside their own container, with a visible hint.
