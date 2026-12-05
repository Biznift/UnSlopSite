# Taste benchmark (v2.1, gate raised in v4.0): your page next to the best, scored honestly

v2.0's loop asked one question: "does this look AI-made?". A page can answer "no" and still be mediocre. The v2.0
showcase passed the lint with 1 tell and its owner still said "the UI isn't that good". The benchmark adds the
second question: **"would this hold up next to a site a senior designer made?"** It runs after the lint gate, in the
same critique round.

## 1. Run it
```bash
node scripts/benchmark.mjs index.html --subtype founder --round 1 --phone
node scripts/benchmark.mjs https://localhost:8000 --refs https://linear.app,https://stripe.com
```
It screenshots your first screen and 2 references at 1440 (and 390 with `--phone`), builds
`.unslopsite/benchmark/round-N/side-by-side-1440.png`, measures the same craft values on every page (H1 size, tracking,
H1:body ratio, focal share, items in the focal object, small detail text, 1px rings) and writes `.unslopsite/benchmark.md`.
A reference that won't load (offline, bot wall) is skipped; score against the measured table in `premium-craft.md` §9.
No Node? Put your screenshot and two reference screenshots side by side by hand and use the same worksheet.

## 2. Pick references by subtype (or the user's own)

| Subtype | Default pair | Why |
|---|---|---|
| B2B SaaS | linear.app, stripe.com | Product as the hero; restraint; layered depth |
| AI tool | raycast.com, linear.app | Product UI density; dark done well |
| Dev tool | vercel.com, resend.com | Type-led, rings not borders, code as proof |
| Founder / personal | brittanychiang.com, rauno.me (+ linear.app for a founder with products) | Identity hierarchy; one bold idea |
| Consumer | raycast.com, framer.com | Polish, motion, product shots |
| Clinic / healthcare | parsleyhealth.com, dentologie.com | Calm trust, real people and rooms, booking up front |
| Fintech | mercury.com, wise.com | Fees and product shown plainly; confident restraint |
| Commerce | allbirds.com, glossier.com | Product photography, price and delivery clarity |
| Hospitality | sweetgreen.com, acehotel.com | Atmosphere from own photography |
| Education / nonprofit | khanacademy.org, charitywater.org | Mission clarity, real people, sourced impact |

**v4 rule for any niche site:** one reference is the strongest *local competitor* from `TEARDOWN.md` (the page your
visitor would really compare), the other is best-in-class from anywhere. Beating the median competitor is not the bar;
beating the best one is. `--refs https://best-local.example,https://best-in-class.example`.

Use the user's references when they gave any. Never pick a reference because it shares your palette.

## 3. Score (1–5, five axes, evidence required)

| Score | Meaning |
|---|---|
| 5 | Could sit on the reference's site; nothing to fix |
| 4 | Clearly designed; one or two details a senior designer would fix |
| 3 | A good template. Fine, forgettable |
| 2 | Visible gaps: empty areas, weak focal, flat type, inconsistent edges |
| 1 | Broken or generic |

Axes: **Hierarchy** (one thing first) · **Spacing and rhythm** · **Type** (size, tracking, tones, measure) ·
**Imagery / focal object** (specific, dense, honest) · **Detail** (rings, shadows, states, small text).
Write what you see in the shot for each score: "Their mock fills 45% with 50+ readable items; mine fills 17% with 4 rows."

**Be harsh on yourself.** Score the reference first, then yours. If you gave yourself the same score as Linear on any
axis, say what is equal, concretely, or lower it. If you can, give the side-by-side image to a fresh sub-agent with:
> You are a design director. Score each screenshot 1–5 on hierarchy, spacing, type, imagery and detail. The first one
> is the candidate. Name the single biggest gap between it and the best reference. No praise.

## 4. Gate (part of the hand-over gate in `self-critique.md`; raised in v4.0)
v3.1's gate (avg ≥ 4.0, every axis ≥ 3) let the BulkListCleaner sample pass with straight 4s while its owner called it
"okay". Self-scores drift up; the gate now asks for more and for an outside verdict:
- Every axis ≥ 3.5, **Imagery ≥ 4**, average **≥ 4.3**, and no axis below the weaker reference.
- **Hostile verdict:** a fresh reviewer answers *okay / good / best in its niche* and names the one thing that makes it
  look like a template. "Okay" fails, whatever the numbers say. Paste the verdict into `benchmark.md`.
- The critique flags `modest-focal`, `same-rhythm` and `word-stretch` are closed or explained in `DESIGN.md`.
- Otherwise fix the **single biggest gap** first (usually the focal object: size, density, or honesty), then re-run.
- Max 3 rounds. Report the final scores and the remaining gap at hand-over, e.g. "Benchmark 4.2 vs Linear 4.8; gap: no
  real product screenshots yet, the mock carries the page."

## 5. Borrow quality, never the page
Take *measurable qualities* (density, tracking, restraint, depth recipe) from the references. Never their layout,
words, illustrations or shapes. A borrowed signature (a yellow disc like rauno.me, Linear's exact hero) is a
copy, and people notice it.
