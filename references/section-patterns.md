# Section patterns (SaaS + founder)

Every section names its **motion job** or stays still on purpose (`motion.md` §4: one signature moment, 2–4 supporting patterns, ≥ 1/3 still).

Format: **Job** · patterns · do · don't. Pick sections from `saas-pages.md`; vary their layouts.
**Modern UI:** pick a homepage composition from `ui-modern.md`, build chrome/nav/pricing from `components.md`,
start markup from `assets/sections/`. Deep **chapters** beat shallow feature-card grids.

## Nav
**Job:** orient + one main action. Logo · 5–7 links · Sign in · primary CTA. One-pagers: anchor links (Features, Pricing, FAQ).
Dev tools: GitHub link with star count and version tag (if real).
**Do:** links only to pages that exist; Pricing visible; language switch if bilingual; CTA visible on phone.
**Don't:** 8-item pill nav, CTA hidden in the hamburger, template brand names left in.

## Announcement bar
**Job:** one real, dated news item ("v7 is out →"). **Don't:** fake urgency, an eternal "NEW".

## Hero: pick ONE model (+ one `ui-modern.md` recipe)
| Model | For | Must have | Typical recipe |
|---|---|---|---|
| Product UI crop beside/under H1 | B2B SaaS, AI tools | One task, realistic data, "Example data" label if not real; product ≥55% visual area | R1 or R2 |
| The tool *is* the hero (input box, calculator, widget) | micro-SaaS, audits | Works without sign-up, has a sample default | R3 |
| Install command / code | Dev tools | Copy button, Quickstart link | R2 or R3 |
| Prompt box with a real answer | AI products | Show an answer, not an empty box | R3 |
| Live demo (call, chat, try it) | Voice/AI | A demo that actually works | R3 |
| Waitlist | Pre-launch | Email field + what happens next + stage label | R1 with concept visual |
| Number/before-after | Analytics, finance | Numbers real or labelled sample | R1 / R7 |
| Product-world metaphor | Strong brands | Real UI within one scroll | R7 then product |

**Do:** H1 ≤12 words naming the outcome or category; sub ≤25 words (who + how); CTA pair (primary action +
lower-commitment: "See how it works", "Live demo", "Talk to sales"); risk-reversal line under the CTA (only true
statements); product visible in the first screen at 1440 *and* 390; use **product window chrome** (`components.md`).
**Don't:** centred H1 + two buttons + orb; pill + gradient-text H1 + stat strip; stock people; preloaders; overlays covering the hero; a tiny screenshot in a glowing card.

## Proof strip
**Real:** logo wall (with permission), sourced count ("30,000+ customers"), GitHub stars, named quote.
**Honest early-stage alternatives, strongest first:** working demo → verifiable counter ("285 sites audited") →
open source link → stage/limits label ("Public beta · Windows only") → named founder note → risk reversal (free plan, refund).
**None of these?** Omit the strip, or a visible `[[CONFIRM: real customer logos with permission]]` slot during the build.

## Problem / why now
The user's pain in their words + one concrete detail ("Finding a time took a week of emails."). Not three red-X cards, not "Tired of X?".

## How it works
3 steps (max 4), verb-led, one UI crop per step, link to the demo. Not abstract 01/02/03 with icons only.

## Features
Group by user job, 3–5 **chapters** (preferred) or groups. Patterns: alternating text + UI rows (each a different layout) ·
sticky story (R5) · capability tabs · uneven bento only if every tile shows real content (`assets/sections/bento.html`) ·
deep-dive with diagram. Prefer `feature-chapter.html` over equal cards.
**Don't:** 6 identical icon cards ("Lightning fast / Secure / Scalable"), hover-lift on every card.

## Demo / interactive
Embedded short video (with captions + poster), sandbox, or "try it in your browser". Caption what to look at; static fallback.
**Animated product-UI card (P1)** is the default when the content warrants it (`feature-demos.md`: real flows from the codebase, 3–5 per page, one per section, labelled "Illustration with sample data"): HTML mock performing the real workflow once in view, with a Pause control and an end state under reduced motion.
**Tabs (P5)** for 2–4 use cases; **sticky story (P6)** for a 3–5 step workflow.

## Use cases / audience
Tabs or cards by role, each with one concrete scenario.

## Integrations
Real logos by category; "works with" in one line if few; link to docs. Never logos of tools you don't integrate with.

## Pricing (teaser on home, full page elsewhere)
See `saas-pages.md` → Pricing. **Don't:** "Contact us" for SMB tools; 3 identical cards differing by a number; fake discounts.

## Testimonials
3 specific, named quotes (name, role, company, outcome) beat 9 vague ones. No "Sarah, Marketing". No "Loved by thousands" without a source.

## Security / trust strip (B2B, AI)
Real badges with honest status + trust page link + plain bullets; AI products add a data-use statement. Never badges you don't hold.

## FAQ
Multi-page product → on /pricing. One-pager → 5–7 real objections (cost, privacy, cancel, accuracy, platform, data), answers ≥2 sentences,
`<details>` accordion. Don't start with "What is X?".

## Final CTA
Repeat the primary action + risk-reversal line. Short. No new claims.

## Footer
3–4 columns (Product, Company, Resources, Legal), contact route, language switch, © current year + company name, social links.
**Don't:** icon-only footer, missing legal links, stale year.

## Changelog / docs teaser
Last 3 dated releases; "Read the docs" with search. Dated, specific entries only.

## Signup / login
OAuth first, email second, one value line, small legal line.

## Cookie / consent
Small bottom-corner card. Must not cover the H1/CTA at 1440×900 or 390×844. "Reject" as easy as "Accept".

## Founder / personal sections (see `saas-pages.md` §Founder)
- **Identity hero:** the H1 is a plain sentence in the first person. Beside it sits the identity block: real portrait (with fixed aspect ratio), name, role and place, plus 2 CTAs. Motion: none on the H1; the portrait may get a slight colour-grade, nothing more.
- **"What I'm building" register:** a ledger card with one row per product (name, a 3-word category, status dot, domain). Rows are links. Motion: the rows' hover highlight, plus one real live-status `[data-pulse]` on the flagship.
- **Flagship spotlight:** a large card with the P1 product mock doing the core action, a problem → answer pair, platforms and Visit ↗.
- **Product ledger (rest):** an expandable list. Use `<details>` or a tab per row with a smooth open (height is the one allowed layout animation, or use `interpolate-size: allow-keywords`). Don't use equal cards.
- **Journey timeline:** years in tabular mono, one line per role or venture and one sentence each. Motion: P10 (the line draws) plus a group reveal.
- **Philosophy statement:** one sentence revealed by line (P7), the page's typographic moment.
- **Channels / writing:** a list with the channel name, what it's for and ↗. Use real handles only. Hover moves the arrow.
- **Now:** a dated paragraph, e.g. "Now · Nov 2026", linking to `/now`.
- **Recently shipped:** the last 3 build-log entries (date · product · what shipped).
- **Venture mini-demo cards:** 3–4 s demo per venture (`feature-demos.md`), flagship big, others play on hover/focus or in view.
- **Live blocks:** GitHub/posts/product stats rendered at build time, with source + "updated <date>".
- **Contact:** the primary channel as a big button, with secondary channels as text links. No contact form unless it is wired up.
