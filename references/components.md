# UI components: anatomy and recipes

Build from tokens in `assets/tokens.css` / `DESIGN.md`. Prefer **borders and surface steps** over heavy
shadows. Starter markup: `assets/sections/`. Interactive states: `craft.md` §4.

## 1. Nav

**Job:** orient + one primary action. Max 5–7 links.

### Solid (default)
- Height 56–64px; container-aligned; logo left; links centre or next to logo; Sign in text + primary CTA right.
- 1px bottom border `--border`. Background = `--bg` or `--surface`.
- Phone: logo + CTA stay visible; links in a disclosure menu. Sticky bar ≤ 72px.

### Light blur (approved treatment)
- Sticky over hero only. `background: color-mix(in oklch, var(--bg) 78%, transparent)` +
  `backdrop-filter: blur(12px)` + solid fallback without blur for unsupported / reduced-transparency.
- Never stack blur on cards, footers, and modals at the same time.

### Don't
8-item pill nav · CTA only inside hamburger · template brand names · glass-on-purple.

## 2. Announcement bar
One real, dated item ("v2.4 — CSV export →"). Height ~36px. Dismissible if persistent. Not fake urgency.

## 3. Buttons
| Kind | Look |
|---|---|
| Primary | Filled `--accent`, text `--accent-ink`, radius from policy |
| Secondary | Border or quiet fill `--surface`; never equal weight to primary |
| Ghost / text | For Sign in, Docs |

Min height 40px desktop, 44px primary on phone. No layout shift on hover (no weight change). Press: scale ~0.97.

## 4. Product frame (window chrome)

The default treatment for screenshots and HTML mocks.

```
┌─ ● ● ●  App name / breadcrumb ─────────╮
│                                        │
│   [ cropped product UI — one task ]    │
│                                        │
└────────────────────────────────────────┘
```

- Outer: `border: 1px solid var(--border)`, `border-radius` ~12–16px, soft two-layer tinted shadow (`craft.md` §5).
- Title bar: 36–40px; optional traffic lights (decorative, `aria-hidden`); app label in `--muted`.
- Inner: `--surface` or product bg; overflow hidden; fixed aspect-ratio to stop CLS.
- Label below or on-frame: "Example data" / "Illustration with sample data" when not a live authenticated view.
- **Don't:** heavy 3D perspective, blur behind the whole frame, fake OS wallpaper, unreadable full dashboards.

## 5. Hero (wire to `ui-modern.md` recipes)

| Recipe | Structure |
|---|---|
| R1 Asymmetric | `.hero { display:grid; grid-template-columns: minmax(0,0.4fr) minmax(0,0.6fr); gap: … }` + product bleed |
| R2 Stacked | Copy block → full-width `.product-stage` |
| R3 Tool | Widget first; short H1 above or beside |

Always: one H1, one sub ≤25 words, primary + lower-commitment CTA, risk-reversal only if true.
Above the fold at 1440×900 and 390×844: H1, CTA, part of product.

## 6. Proof strip
Logo row (monochrome, equal optical height) **or** one sourced count **or** one named quote.
Padding tight (48–64px). Omit if nothing real — use honest early-stage alternatives from `section-patterns.md`.

## 7. Feature chapter (deep, not cards)
```
[ eyebrow optional, max one ] 
Heading
One short paragraph
[ Primary visual: product frame or sticky panel ]
Optional: "Learn more →" to docs
```
Alternate media side per chapter. Tabs (P5) only for 2–4 parallel use cases.

## 8. Bento
Unequal grid. Example desktop:
`grid-template-columns: 1.4fr 1fr 1fr; grid-template-rows: auto auto;` with one cell `grid-column: span 2`.
Every cell: real fragment (mini UI, metric with source, quote). No icon-only cells.

## 9. Pricing
- **Differ on features:** comparison table (rows = features, columns = plans), sticky first column on scroll if long.
- **Simple 2–3 plans with clear differences:** cards OK if heights vary by content, not forced equal; highlight one recommended plan with border/accent, not glow.
- Tabular nums on prices. No fake discounts. "Contact us" only for true enterprise tier.

## 10. FAQ
`<details>`/`<summary>` accordion. On multi-page products prefer `/pricing`. Answers ≥2 sentences.

## 11. Final CTA band
Short headline + primary action + risk reversal. Optional **dark band** (approved treatment). No new claims.

## 12. Footer
3–4 columns: Product · Company · Resources · Legal. © current year. Language switch if bilingual.
Hairline top border. Dense, calm — not icon-only.

## 13. Forms / inputs
Label that focuses the control; ≥16px font on mobile; border ≥ 3:1; focus-visible ring on-brand.
Errors inline next to the field. Copy-to-clipboard confirms inline ("Copied ✓"), not toast.

## 14. Founder-specific
Identity block beside H1; product **ledger** rows (not equal cards); timeline with tabular years.
See `saas-pages.md` §Founder and `section-patterns.md`.
