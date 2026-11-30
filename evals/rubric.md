# Scoring rubric

Use for review mode (Mode C), for before/after comparisons, and for evals. Score from the 1440 and 390 screenshots
plus the page outline. Differences under 1 point are noise.

## AI-look (0–10, lower is better)
How much the page looks like **default AI output**. This is not a judgement of whether AI built it.
| Score | Meaning |
|---|---|
| 0–2 | Authored and specific: product visible, a clear point of view, nothing generic |
| 3–4 | Some defaults, but a clear point of view wins |
| 5–6 | Several default tells (eyebrows, orb/stock hero, identical cards, unsourced proof) |
| 7–8 | Template-like: could be any product |
| 9–10 | Parody-level generic |
Reference: human-built SaaS benchmarks averaged ~2 in our Nov 2026 review; AI-built SaaS sites averaged ~5.

## Quality (0–10, higher is better)
Average of seven 0–10 sub-scores, rounded to 0.5:
1. **Clarity:** 5-second test. What, for whom, what next.
2. **Product proof:** real product/output visible early; proof honest.
3. **Typography:** hierarchy, pairing, readable sizes, Bangla rules if relevant.
4. **Colour:** restrained, intentional, contrast passes.
5. **Layout and rhythm:** grid, spacing scale, varied sections, nothing cramped.
6. **Copy:** specific, passes the swap test, consistent CTA, no invented facts.
7. **Phone and finish:** 390px layout, CTA visible, no overlays on hero, meta/favicon/OG/legal present.
Reference: benchmarks ~8.8, AI-built SaaS average ~7.0 in the same review.

**v1.1 add-on, Motion and craft (0–10):**
- +3 one signature motion that shows the product or person doing real work
- +2 supporting motion has named jobs, and ≥ 1/3 of sections are still
- +2 every control has hover, focus and press states
- +1 tokens are used (UI ≤ 300ms, ease-out, transform/opacity)
- +2 reduced-motion version works, and nothing is invisible after scrolling
- −3 for each motion-slop item from `references/motion.md` §7 that the brief didn't ask for

Also record the Craft bar (`references/craft.md` §8, /100) for each build.

## Taste (v2.1, 1–5 per axis, against 2 reference sites; `references/taste-benchmark.md`)
Hierarchy · Spacing and rhythm · Type · Imagery / focal object · Detail. Score the reference first, then the page.
Pass: every axis ≥ 3, average ≥ 4.0, no axis more than 1 below the weaker reference. Record the side-by-side PNG.

## Hard fails (score Quality ≤ 4 regardless)
- Invented customers, testimonials, numbers, logos, or certifications presented as real.
- Main button goes nowhere / form sends nowhere without a visible placeholder note.
- Layout broken at 390px (sideways scroll, overlapping text, CTA unreachable).
- Template text shipped (lorem ipsum, "Update this description", wrong product name).
- Content that stays invisible for some visitors (scroll-reveal never fires, no-JS shows a blank section).

## Intake score (for intake evals, 0–10)
+2 one intake batch only (all gaps in a single message after Look; no drip rounds) · +2 never asked what the
docs/site/prompt already answered · +2 every question had a why-line, options, a recommendation and "You decide" ·
+1 replied in the user's language · +1 showed a playback with decisions before building · +2 invented no facts
(placeholders used instead); unanswered → You-decide for this context without re-asking.
−3 asked for a password/API key in chat.
