# Modern UI: positive recipes (not "safe boring")

**Anti-slop is the floor. Modern composition is the ceiling.** Avoiding purple glow must not produce a
flat white page with a tiny screenshot. This file is the **Do** list. Pair with `components.md`,
`layout-spacing.md`, and the HTML starters in `assets/sections/`.

**Last reviewed: 2026-11-30 (v2.0 caps added).** Feel sources (never copy words/images/layouts): Linear, Resend, Clerk,
Attio, Vercel, Cursor, Railway, PostHog, and the product's own UI language. What to take from each: `reference-sites.md`.

## 1. The modernity contract

Before writing page CSS, pick **one composition recipe** from §3 and **one product-frame treatment**
from `components.md`. Write both in `DESIGN.md` under *Signature move* / *Layout*.

| Must | Fail if |
|---|---|
| Product (or honest mock) owns **≥ 55%** of the first-screen visual area at 1440 | H1 + two buttons dominate; UI is a small card |
| At least **3 different section layouts** on the homepage (not the same split three times) | Identical card grids or identical left-text/right-image forever |
| Depth from **hairline borders + surface steps** (± soft tinted shadow once) | Flat boxes with no border, or neon glow stacks |
| One **approved modern treatment** used with intent (nav blur, grain, brand wash, or chrome) | Zero atmosphere *and* zero structure |
| UI mock type readable at 1440 **and** 390 | Dashboard shrunk to illegible |

## 2. Approved modern treatments (use 0–2, never a stack)

These are **allowed when they serve the concept**. Write which ones you picked in DESIGN.md.
They are *not* defaults to pile on.

| Treatment | When | How | Slop version (forbidden as default) |
|---|---|---|---|
| **Light nav blur** | Sticky nav over a busy hero | `backdrop-filter: blur(12px)` + solid `color-mix` fallback; 1px bottom border | Frosted glass cards on purple-black everywhere |
| **Soft brand wash** | Behind hero product only | One radial `oklch` tint of brand hue, ≤ 8% chroma, `pointer-events: none` | Full-page aurora / mesh / orb |
| **Fine grain / noise** | Large empty bg areas | SVG noise at 3–6% opacity, or CSS, never on text | Heavy film grain, CRT scanlines |
| **Product window chrome** | Any screenshot / mock | Top bar + traffic lights *or* app title; hairline; soft two-layer shadow | 3D tilt + glow blob behind |
| **Dark band** | One mid-page chapter or final CTA | Full-bleed dark section with its own tokens; rest stays light (or reverse) | Whole site near-black + acid accent by default |
| **Hairline rules** | Between sections / in ledgers | 1px `var(--border)`, full container width | Thick decorative dividers, emoji rules |

**v2.0 caps (each treatment also has a second-wave slop version):**
- **Total 0–2 treatments per site**, chosen from the concept, never "all the tasteful ones". Nav blur + hairlines +
  grain + mono labels + dark band together *is* the 2026 template (Anthropic `frontend-design`: "broadsheet hairlines",
  "template chrome").
- **Nav blur:** full-width bar only; not a detached floating pill (`floating-pill-nav`, Slop Patterns A92).
- **Hairlines:** a ledger or table habit, not every section boundary plus every card plus zero radius everywhere.
- **Grain:** only on large empty grounds; never with a cream + serif + terracotta palette by default.
- **Window chrome:** traffic lights or app title, not both plus a fake URL plus "LIVE" dots.
- **Dark band:** one per page; text in it ≥ 4.5:1 (no mid-grey on near-black).
- **Labels on mocks:** a quiet plain label ("Illustration with sample data"), never "A · B · C" dot chrome.

**Still forbidden as defaults:** purple→blue gradient text, orb heroes, six identical icon cards,
floating fake-stat chips, glow on every card, neobrutalist offset shadows as a style shortcut.
See `slop-tells.md`.

## 3. Composition recipes (pick one for the homepage spine)

Copy the grid idea into markup; adapt content. Exact starters: `assets/sections/`.

### R1 · Asymmetric product hero
- Desktop: copy column ~38–42% · product ~58–62%, product may **bleed** past the right container edge.
- Copy: H1 + sub + CTA pair + one risk-reversal line. No pill cluster, no stat strip unless real.
- Product: large window chrome (`components.md`), crop to one task, type +20–40% vs production if needed for legibility.
- Mobile: copy first, product full-bleed below; crop, don't shrink.

### R2 · Product-dominant stacked hero
- Short centred or left copy (≤ 2 lines H1 feel), then a **wide** product stage (min-height ~50vh).
- Best when the UI *is* the argument (Linear-class products). Unknown startups: keep category in the H1.

### R3 · Tool-is-the-hero
- Interactive widget / prompt / calculator in the first screen; sample default filled; works without sign-up.
- Surrounding chrome minimal; result visible below or beside.

### R4 · Workflow chapters (not feature cards)
- After proof strip: 3–5 **chapters**, each = one user job.
- Each chapter: different layout (split left, split right, sticky media, full-bleed dark band).
- One large UI artifact per chapter proving that job. No icon-card grids for these.

### R5 · Sticky story spine
- Desktop: sticky product media + scrolling step text (`motion.md` P6).
- Mobile: unstick; each step owns its panel.
- Use for 3–5 step "how it works" when the sequence *is* the product.

### R6 · Uneven bento (content-first)
- CSS grid with **unequal** cells (e.g. `2×2` where one cell spans 2). Every tile shows real UI fragment, number, or named proof — never an icon-only tile.
- Cap at one bento group per page.

### R7 · Editorial split
- Narrow measure text (45–55ch) beside a wide crop; few boxes; typography carries hierarchy.
- Good for writing/research tools and founder pages.

## 4. Section rhythm (density)

Vary **every** adjacent pair. Never: same padding + same card grid + same heading style three times.

| Beat | Feel | Typical padding / density |
|---|---|---|
| Hero | Product-heavy | Tight copy, large visual |
| Proof | Quiet, thin | 48–64px pad; logo row or one quote |
| Statement | Airy | Large type, short line, lots of space |
| Chapter | Dense product | Split or sticky; UI dominates |
| Pricing / table | Structured | Borders, tabular nums |
| Final CTA | Focused | Short, one action, optional dark band |

Full spacing scale: `layout-spacing.md`.

## 5. Surface quality checklist (before screenshot)

- [ ] Surfaces step: `bg` → `surface` → optional `surface-2`; borders use `--border`, not grey guesses.
- [ ] Soft shadow, if any, **tints** the brand hue (`craft.md` §5); not pure black blur everywhere.
- [ ] Nested radius = outer radius − padding.
- [ ] Product mock uses site tokens (same radius/fonts as marketing) so it feels one system.
- [ ] Hover/focus/press on every control (`craft.md` §4).
- [ ] At least one approved treatment from §2 **or** a deliberate "no atmosphere" note in DESIGN.md with a reason (e.g. radical minimal for a known brand).

## 6. Modernity vs slop (quick table)

| Modern (do) | Slop (don't) |
|---|---|
| One huge readable product crop | Tiny dashboard in a glowing card |
| Uneven bento with real fragments | 6 equal "Lightning / Secure / Scalable" cards |
| Sticky chapter or alternating splits | Same feature-row template × 6 |
| Hairline + surface step | Multi-layer neon glow |
| One soft brand wash behind hero | Full-bleed mesh / orb / aurora |
| Announcement bar with a dated real fact | Eternal "✨ AI-powered" pill |
| Pricing as a comparison table when plans differ on features | Three identical cards differing by a number only |

## 7. How this file is used

1. **Direction (Step 4):** name recipe R1–R7 + treatments in DESIGN.md.
2. **Build (Step 5):** start from `assets/sections/` partials; read `components.md` for chrome/nav/pricing.
3. **Verify (Step 6):** Craft bar line **Composition & surface** (`craft.md` §8); `lint-slop.mjs` still wins on tells.
