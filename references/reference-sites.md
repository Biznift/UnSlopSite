# Reference sites: what to take, what not to copy

Real, human-built sites to steer by, grouped by subtype. **Observed 2026-11 at 1440 px** in this skill's benchmark pass
(20 sites scored for AI-look and quality; notes in the maintainer's knowledge base, `site-scores.md`). Sites change;
re-open them before quoting anything. **Take a quality, never the words, images or exact layout.**

Use in `direction.md` §4a: every direction names the reference it borrows from and the one quality it takes. If the
user gave references, those come first.

## B2B SaaS
| Site | Take | Don't take |
|---|---|---|
| linear.app | Plain left-aligned H1, a huge real product screenshot right under it, restraint; sections follow the product's workflow | The near-black look itself (justified by their product, imitated everywhere) |
| attio.com | Product UI starts in the first screen; confident plain H1; dual CTA (start free + talk to sales) | Centred H1 + small pill above it |
| posthog.com | A brand metaphor (an OS desktop) instead of a template; the strongest voice in the set; honest risk reversal in numbers | The joke density, unless the brand really talks like that |
| cal.com | H1 that mixes words with tiny product chips; sign up with Google/Microsoft | The floating pill nav and "NEW" pill (fine for them, tells for you) |
| plausible.io | The real dashboard (their own stats) as the hero; the USP in the H1 | Accent-coloured H1 phrase: works because the phrase *is* the positioning |
| loops.so | Sub that names the buyer and the range; a product window right under the hero | The serif H1 as a default |

## Dev tool / API
| Site | Take | Don't take |
|---|---|---|
| resend.com | Personality from type (a serif display next to a plain body), deep product sections with code | Gradient text and the black theme as defaults |
| clerk.com | A working-looking component as the hero, with tabs for each use | Rounded white card kit everywhere |
| supabase.com | Left-aligned H1, product cards with live-feeling visuals directly under the CTAs, a real GitHub count | Two-tone H1 |
| tailscale.com | A witty, specific H1 with a literal sub that names what it replaces | — |
| vercel.com | Extreme restraint: one brand shape as the hero | Copying the triangle-on-black idea for a brand without that shape |

## AI tool
| Site | Take | Don't take |
|---|---|---|
| cursor.com | Almost text-free hero, an OS-specific download button, a large real product window | The painting background as a default |
| figma.com | The hero is the product interaction | Rotating carousels |
| retool.com | A functional prompt box with starter prompts | The near-black + "NEW" pill + glass chips stack (it scored the most tells among benchmarks) |

## Consumer / prosumer and fintech
| Site | Take | Don't take |
|---|---|---|
| raycast.com | Tight copy ("Your shortcut to everything."), one distinct artwork the brand owns | Centred dark hero |
| superhuman.com | A real person combined with real product UI | Blue→purple sky gradient and glass cards (the first-wave look) |
| mercury.com | Inline email field + one CTA; legal disclaimer visible where it matters | Generated-looking landscape photography |
| stripe.com | A bespoke animated brand asset; precise type; live metrics | Any gradient that isn't yours |

## Founder / personal brand
| Site | Take |
|---|---|
| paco.me | A ledger of projects with tiny descriptions, no images, a /now paragraph |
| emilkowal.ski | A present-tense "Today" status line; one course banner as the only CTA |
| rauno.me | A sentence as identity; one playful signature object |

## Pattern classes (when no named site fits)
Steal the **decision**, not a look. Pair with a real row above when you can.

| Pattern | Take | Leave |
|---|---|---|
| Product-first hero (Linear-class) | One promise + one CTA + large real UI; proof after attention | Dark theme by default; scroll theatre when the UI is ugly |
| Dev clarity (Resend-class) | Category + buyer in a few words; code or docs beside signup | Serif-on-black as costume for non-dev products |
| Objection-first (Clerk-class) | Headline corrects the buyer's assumption; show a real flow | Looping diagrams that don't match a real route |
| Editorial / ledger (founder & small tools) | Type + space hierarchy; featured item + quiet list; omit empty nav | Nine equal tiles; "coming soon" sidebars |
| Comparison-table pricing | Feature diffs people care about; one recommended plan; FAQ beside billing | Three identical cards that only change the price |
| Calm trust (fintech / health / B2B) | Tinted neutrals, one accent, written empty/error states | Neon accents; stock handshake photos as "trust" |

## Measured values and side-by-side (v2.1)
Type sizes, tracking, radii, shadow styles and section padding measured from these sites on 2026-12-01 are in
`premium-craft.md` §9. Put your first screen next to two of them with `scripts/benchmark.mjs` (`taste-benchmark.md`).

## How to use a reference without copying it
1. Write the quality in one line: "Linear: one huge real product window directly under a plain H1."
2. Apply it with this product's own subject (`direction.md` §2a): its screen, its scene, its words.
3. Check the result against the default twin: if it now looks like the reference's template, change two axes.
4. Never reuse their copy, illustrations, logos or screenshots. Only use logos of companies that really use the product.
