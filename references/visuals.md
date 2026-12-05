# Visuals

**Core rule:** the strongest single sign of a non-slop SaaS site is a **specific visual of the actual product**
(UI, output, code, or a working widget) in the first screen. The weakest: an orb/gradient/stock image any product could use.

## Product screenshots (default for B2B and AI tools)
- Crop to **one task on one screen**. Real UI type must be readable at 1440 and at 390. Crop, don't shrink.
- Realistic, consistent sample data (names, amounts, dates). Label it: "Example data" / "Product preview".
- Subtle frame or border, not a 3D tilt; no blur, no glow behind it.
- Same fonts/radii/colours as the real app. Light and dark versions if the app has both.
- **Never:** a screenshot of another product, lorem data, fake metrics presented as real.

## No product yet? Build an honest mock UI
HTML/CSS mock of the key screen (sidebar, one main panel, 3–4 data rows), using the site's tokens, labelled
"Concept" or "Illustration". Better than any stock image. Keep it simple and believable; no fake customer logos inside it.

## Code and CLI (dev tools)
Real, runnable code, ≤12 lines, syntax highlighted, Copy button, framework tabs, and the outcome next to it.
Same code as the real quickstart. **Don't:** pseudo-code, fake terminal with only window dots, mono font everywhere.

## Diagrams
The real architecture or workflow in 4–7 nodes; flat SVG in the brand palette; labelled arrows; alt text.
Animate only to show sequence, with a pause. **Don't:** decorative node-graph backgrounds or glowing neural-net art.

## Interactive heroes
Works without sign-up, loads fast, sample default value, clear reset, phone-friendly controls, no layout shift.

## Illustration and metaphor
Only when the metaphor is the product's real concept (a calendar, a map, a desk) **and** real UI is visible within one scroll.
Mascots, orbs, robots, glass spheres as the *only* visual mostly appeared on weaker sites.

## Photos
Real team/office/customer photos only. No stock photos passed off as real people or places.
If none: no people photos. Product visuals do the work. Licensed category photos (credited) and generated atmosphere
are allowed only as labelled stand-ins, in the order of the picture ladder (`hand-made.md` §4).

## Logos and badges
Customer logos only with permission, shown monochrome. Security/compliance badges only if held (with honest status).
App store badges only for live stores. A broken logo wall is worse than none.

## Icons
One icon set, one stroke width, used for function (navigation, status), not decoration. No emoji as icons.
No icon-in-a-tinted-square above every feature (`icon-tiles`), no ✨ for AI (`sparkle-icon`, BAN). Stroke matches the text
weight beside it; `currentColor` (`hand-made.md` §7).

## Images: technical
- Formats: AVIF/WebP with fallbacks; SVG for logos and diagrams.
- Always `width`/`height` (or `aspect-ratio`) to stop layout jumps.
- Hero/LCP image: **not** lazy-loaded, `fetchpriority="high"`. Others: `loading="lazy"`.
- Alt text says what the image shows ("Invoice list with three overdue invoices highlighted"). Decorative images: `alt=""`.
- No important text baked into images (it can't be translated or read by screen readers).

## OG / social preview image
1200×630, product name + one-line promise + product visual, readable when small. Make one per key page if possible.
Bangla site: Bangla text in the OG image, rendered with a real Bangla font.
