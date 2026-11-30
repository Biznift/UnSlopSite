# Colour system

Colour should come **from the brand, the product's world and the content**, not from a framework's default palette.
A palette is a set of roles working together: ground, surfaces, text, muted text, lines, one accent and the semantic
colours. Swapping only the hue of the button looks like the same template in a different shirt.

## 1. Where the colour comes from (in this order)
1. **The existing brand** (Redesign, or a logo the user has). Read the logo, favicon and current CSS (`audit-site.mjs` lists colours). Keep the brand hue and extend it; don't replace it.
2. **The product's world.** Take it from a material, place or object the product touches: ledger paper and banker's green (accounting), terminal phosphor (CLI), ink and newsprint (writing), the flag or the local landscape (a local brand), the colour of the thing being made (food, textiles).
3. **The content.** Photos and screenshots the site will show. Sample 2–3 colours from them so the UI and the imagery belong together.
4. **Personality** (table in §4) only when 1–3 give nothing.

Write the source in DESIGN.md, e.g. "Accent: #006A4E from the founder's logo and the Bangladesh flag."

## 2. Derive a full palette from one brand colour (OKLCH)
Convert the brand colour to OKLCH: `oklch(L C H)`. Keep **H**, then build:

| Role | Light theme | Dark theme | Note |
|---|---|---|---|
| `--bg` | L 97–98.5%, C 0.004–0.012, brand H | L 14–18%, C 0.01–0.02, brand H | Neutrals **tinted toward the brand hue**, not grey-slate |
| `--surface` | L 99–100% or 1 step from bg | L 18–22% | Or a 1px line instead of a fill |
| `--surface-2` | L 94–96% | L 22–26% | Insets, code, table headers |
| `--line` | L 88–91%, C ≤ 0.02 | L 30–34% | Hairlines; must be visible on a phone |
| `--text` | L 18–24%, C 0.01–0.03 | L 92–96% | Not pure black/white |
| `--muted` | L 42–50% | L 68–74% | **≥ 4.5:1 on bg**, the most common failure |
| `--accent` | Brand colour as-is (if it passes 4.5:1 with white text) | Lightness raised 8–15%, chroma lowered ~15% | Primary button, key links, one highlight |
| `--accent-ink` | Text on accent (white or L 15%) | Same | Check contrast |
| `--accent-soft` | L 93–95%, C 0.03–0.05 | L 26–30%, C 0.04–0.06 | Tags, selected rows, focus halos |
| `--accent-strong` | L −8–10% from accent | L +5% | Hover and pressed states |

Build the **scale** for charts and mock UIs by keeping H and C and stepping L: 97, 93, 86, 76, 64, 52, 42, 33, 25, 18.
Lower C at the very light and very dark ends so tints don't go neon.

```css
:root{
  --brand-h: 167;                                  /* #006A4E = oklch(46.5% .095 167) */
  --bg: oklch(97.8% .008 var(--brand-h));
  --surface: oklch(99.4% .004 var(--brand-h));
  --surface-2: oklch(95% .012 var(--brand-h));
  --line: oklch(89.5% .016 var(--brand-h));
  --text: oklch(22% .02 var(--brand-h));
  --muted: oklch(46% .02 var(--brand-h));
  --accent: #006A4E;                               /* the real brand value, kept exact */
  --accent-strong: oklch(from var(--accent) calc(l - .08) c h);
  --accent-soft: oklch(94% .035 var(--brand-h));
  --accent-ink: #fff;
}
@media (prefers-color-scheme: dark){ :root{ /* see dark column; only if you ship dark */ } }
```

`oklch(from …)` (relative colour) and `color-mix(in oklch, …)` are in all current browsers. Keep the brand's exact hex
for the accent itself.

## 3. Semantic colours and a second colour
- **Success, warning, danger and info** each get their own hue. Pull them slightly toward the brand's warmth or coolness and keep their lightness and chroma equal to each other so none shouts.
- Semantic colours are never the only cue. Add an icon or a word.
- **A second accent** is allowed when the brand truly has two colours, e.g. a flag's green and red. The second one gets one job only: a live dot, one badge or the logo mark. Use it at ≤ 2% of the pixels.
- **Charts and mock UIs** use the brand scale plus at most two neutral-friendly hues. Sample data gets muted colour.

## 4. Palettes by personality (when no brand exists)
These are starting points. Always tint the neutrals toward the chosen hue.

| Personality | Ground | Accent family | Avoid |
|---|---|---|---|
| Precise / technical | Near-white or graphite with a cool tint | One saturated signal: signal orange, electric green-yellow, cobalt | Neon green on pure black |
| Trustworthy / money | Paper white with a warm tint | Deep green, ink blue, oxblood | Tailwind blue-600 |
| Calm / health / care | Soft warm white | Sage, teal-grey, clay (muted) | Mint-and-white "wellness app" |
| Bold / opinionated | High contrast black and white | One loud colour at scale (yellow, red, ultramarine) | Gradients |
| Friendly / tactile | Warm light | Two friendly hues (tomato and butter, grass and sky) | Pastel rainbow on every card |
| Local / cultural | From the place: flag, textile, architecture | Real cultural colours, used respectfully | Stereotype props |

## 5. Gradients: when they are tasteful
**Fine when:**
- the gradient is the **brand asset** (Stripe's signature gradient is its identity), used once per page
- it is a subtle **lighting** gradient on a surface: same hue, ΔL ≤ 4%
- it is a **data** gradient in a chart or heatmap
- it is a mask fade at the edge of a scroller

**Not fine:**
- purple→blue or pink→purple anything
- gradient text on the H1 by default
- blurred orbs or aurora behind the hero
- a gradient border glowing on every card
- animated, spinning or conic gradients as decoration

When you do use one, use 2 stops from the brand scale, interpolate `in oklch`, and use it once per page.

## 6. Dark theme rules
- The ground is a tinted dark (L 14–18%), not #000. Lift surfaces by lightness, not shadow.
- Lower the accent's chroma, raise its lightness, and re-check `--muted` and `--line` contrast.
- **Avoid:** glow on every card, neon on black, and large `backdrop-filter` blurs everywhere.
- Ship dark only if the product is dark, the audience expects it (developers) or the brand is dark. Offer both only if both are maintained.
- When switching theme, don't let hover transitions fire.

## 7. Contrast
- Text needs ≥ 4.5:1.
- Large text (≥ 24px, or ≥ 19px bold) needs ≥ 3:1.
- Meaningful icons, input borders and focus rings need ≥ 3:1.
- Check `--muted` on `--bg` and on `--surface`, and check text on the accent.
- **Quick check:** look at the 390px screenshot. If any grey label is hard to read on a phone in daylight, darken it.

## 8. Colour slop: avoid as a default
These are recognisable AI and template defaults. Any of them is fine when the brand **really** owns it. Write down why in DESIGN.md.

| Slop | Looks like | Instead |
|---|---|---|
| Indigo, violet or purple gradients (Tailwind `indigo-500`, `violet-500`) | The #1 tell | Brand or world colour |
| Tailwind `blue-500`/`blue-600` on white with slate greys | "Generated SaaS" default | Tinted neutrals and a considered hue |
| Teal or cyan on dark, teal→blue gradient | "AI startup" default | One signal colour from the product |
| Neon or acid green on near-black | "Hacker" cliché | Graphite and one restrained signal |
| Cream, serif and terracotta (beige, off-white, everything centred) | The newer "tasteful AI" default | A ground chosen for this brand and content |
| Pure #fff with pure #000 text and `slate-*` greys | Unconsidered | Tinted ground and text |
| Glow and blur on dark (glassmorphism everywhere) | Effect instead of design | Solid surfaces, 1px lines. **Exception:** one light sticky-nav blur over a busy hero (`ui-modern.md` §2) with a solid fallback — not glass cards site-wide |
| Rainbow icon tiles (each card a different pastel) | Template | One accent; differences shown by content |
| Accent on everything (headings, icons, borders, links) | No hierarchy | Accent at ≤ 5–10% of pixels, on the CTA first |

`lint-slop.mjs` flags purple/indigo, gradient text, orbs and (new) the blue-500/teal/neon defaults and untinted pure white with slate.
