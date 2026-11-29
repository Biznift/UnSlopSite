# What makes a site look AI-made (dated list)

**Last reviewed: 2026-11.** These defaults change as AI tools change. Re-check every few months
and update the date (see CONTRIBUTING.md).

Basis: a review in Nov 2026 of 68 AI-built SaaS/tech sites and 20 human-built SaaS benchmarks (Linear,
Resend, Clerk, Supabase, PostHog, Cal.com, Attio, Plausible, Tailscale, Loops, Cursor and others).
Scores were subjective and the samples were curated, so treat the numbers as signals, not laws.

## The big finding: single signals don't work, combinations do

Many "AI tells" appear on top human-built sites too:

| Signal | AI-built (68) | Benchmarks (20) | Verdict |
|---|---|---|---|
| **≥5 tiny UPPERCASE letter-spaced labels** | 34 | 3 | **Strongest single signal.** Use 0–2. |
| **FAQ section on the homepage** (multi-page product) | 28 | 2 | Signal. Benchmarks put FAQ on /pricing. |
| Missing meta description / favicon | 4 / 4 | 0 / 0 | Finish gap. Always fix. |
| Gradient-clipped text | 17 | 8 | Not by itself |
| Emoji/symbol glyphs in text | 20 | 7 | Not by itself (✓ counts) |
| Centred H1 | 23 | 9 | Not by itself |
| Backdrop blur | 45 | 15 | No |
| Inter font | 27 | 7 | No |
| Near-black background | 18 | 5 | No. Dark is a style. |
| Filler words ≥3 ("seamless", "powerful"…) | 5 | 7 | No, benchmarks use them too |

What separated good from bad was **content**, not CSS:
1. **The product is visible in the first screen** (real UI, output, code, or a working widget). This was the strongest anti-slop signal.
2. **Proof is real or absent.** No invented logos, ratings, user counts.
3. **The headline names a specific thing for a specific person.** It passes the swap test.
4. **One signature move, not a stack** of effects.
5. **Finished basics:** meta description, favicon, OG image, legal pages, pricing in the nav.

## Tells to avoid (or justify)

### Content tells (worst, fix first)
- **Generic hero visual:** glowing orb, robot head, abstract network art, purple twilight scenery, silk/fluid 3D, a stock photo, a mascot used as a placeholder. Any product could use it.
- **Invented proof:** "Trusted by 10,000+ teams", avatar stack with 5 stars and no source, logos without permission, "as seen in", fake case studies, made-up percentages.
- **Swap-test headlines:** "Unlock new possibilities", "The platform to ship faster", "AI that understands your business". If a competitor's name fits, rewrite.
- **Name-only H1** ("ACME") with no claim.
- **Template remnants:** "Built on Replit. Update this description…", "Made in Framer" badge, "SaaS Service Project" in the nav, lorem ipsum, "© 2023".
- **Unlabelled mock data** presented as real customers or metrics.
- **Hero stat strip with unsourced numbers** ("2.4M saved · 14,999+ users · 86 tons").

### Layout tells
- **Eyebrow stacking:** a tiny uppercase label above every heading ("FEATURES", "HOW IT WORKS", "01 — ABOUT").
- **Pill badge above the H1** that isn't a real, dated fact ("✨ AI-powered", "#1 platform").
- **The default stack:** centred H1 + two buttons + gradient orb + pill + 3-stat strip.
- **Six identical cards** (icon + title + one line) for features, often "Lightning fast / Secure / Scalable".
- **Floating UI chips** around the hero ("+30% growth", "7-day streak") that are decoration, not facts.
- **FAQ + full pricing on the homepage** of a multi-page product.
- **Overlays on first load** covering the H1/CTA (cookie wall + popup + install bar).
- **Three equal-weight buttons** with no clear primary.

### Visual tells (second wave: common since 2025–26)
- **Accent-word H1:** the last word(s) in a colour, italic serif or highlight (22/68). OK only if that phrase *is* the positioning the buyer must remember.
- **Near-black + one acid accent** (lime, orange, electric blue) on everything. OK if it's the brand, not a default.
- **Cream background + serif display + terracotta.** The "tasteful" default that replaced purple.
- **Blue→purple gradient text + purple glow** (the first-wave tell, still the clearest).
- **Neon glow on every card; glass cards on purple-black.**
- **Flat "safe boring" as the only defence against slop:** tiny product shot, no composition recipe, no surface depth,
  identical section padding forever. Fix with `ui-modern.md` (modern ≠ slop).
- **Neobrutalist offset shadows** used as a style shortcut.

### Approved treatments (not tells when used once with intent)
See `ui-modern.md` §2: light sticky-nav blur, one soft brand wash, fine grain, product window chrome, one dark band,
hairline rules. **Stacking** several of these plus glow = tell again.
- **Preloaders** and fade-up-on-scroll on every block. Full motion slop list: `motion.md` §7. The opposite failure
  (nothing responds, menus snap) also reads as generated.
- **Colour defaults beyond purple:** Tailwind blue-500 on white with slate greys, teal/cyan on dark, acid green on
  black, untinted pure white + pure black. Full list: `color-tokens.md` §8.
- **Mono font everywhere as decoration;** fake terminals with only macOS dots.
- **Emoji as icons** in feature cards and buttons.

### Copy tells
See `copy.md`. Hype superlatives with no proof, "Why choose us?", "Everything you need. Nothing you don't.",
"Learn more" as the main CTA, four different CTA labels on one page.

## When a "tell" is fine
- The user asked for it. Their brief wins; note it in DESIGN.md.
- It carries meaning: a highlighted phrase that is the positioning, a real dated "NEW v7" pill, dark theme for a dev tool, gradient as a brand asset used once.
- It's a real fact: a stat with a source, a mascot that *is* the brand.

## How to use this file
1. **Before building:** run the default check in `direction.md`.
2. **After building:** `scripts/lint-slop.mjs` + your own look at the screenshots.
3. **Judge combinations.** High concern = generic visual + invented/unsourced proof + identical cards + eyebrow stacking.
   One blur or one centred H1 means nothing.
4. In review mode, say "has patterns common in AI-generated sites", never "this is AI-made".
