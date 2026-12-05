# What makes a site look AI-made (dated list)

**Last reviewed: 2026-11-30 (v2.0).** These defaults change as AI tools change. Re-check every few months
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

## v2 severity tiers (read this first)

- **BAN**: one occurrence reads as generated. Remove it unless the user or the real brand asked for it; then waive it
  in `.unslopsite/waivers.json` with the reason (`{"purple-accent": "brand colour is #6B4EFF since 2021"}`).
- **CAP**: fine once with intent, a tell when repeated or stacked. The cap is written next to it.
- **CONTEXT**: counts only together with others.
- **Count distinct tells, not points** (Adrian Krebs' scale for 1,590 Show HN pages): 0–1 low, 2–3 medium, 4+ high.
  `lint-slop.mjs` prints the count; the hand-over target is **0 open BAN and ≤ 1 CAP**.
- **Every ban has a positive move.** "Ban a look and you don't get originality. You get the next default."
  (Stan Vojtko, Monstric, 2026-11-10). So each row below says what to do instead, and `direction.md` makes you choose
  a direction before the bans can pull you to the next average.

Sources (read 2026-11-30, details in the KB pass 4): Anthropic `frontend-design` skill (A), Adrian Krebs, design-slop-cop (K),
Slop Patterns taxonomy v1.9.0 by Pavithra Lamahewa (SP, codes like A92), Impeccable craft-floor (I), Gesso anti-slop (G),
taste-skill copy-tells (T), marketingskills copywriting (M), and community threads (r/ClaudeAI 2026-03-29, r/web_design 2026-07-17).

## Visual and layout tells

| Tell | Tier | Lint id | Do this instead | Seen in |
|---|---|---|---|---|
| Indigo/violet accent or gradient (hue ~240–295°) on buttons, hero, text | BAN unless brand | `purple-accent` | Accent from the brand or the subject, written as a hex value. One accent. | K, SP A1, G, Reddit |
| Gradient-clipped headline text | BAN | `gradient-text` | Solid high-contrast H1; emphasis by words, size or weight | K, SP A10, G, I |
| One word or phrase in the H1 in another colour, italic or serif | BAN | `h1-accent-phrase` | Plain H1. If the serif is the brand, give it every headline | A, K, SP A9 |
| Pill badge above the H1 ("✨ AI-powered", "New") | BAN unless a real dated release | `hero-badge` | Delete. A real release goes in a slim bar with date and link | K, SP, G |
| Tiny uppercase letter-spaced label over every section | BAN at ≥ 2 per page | `eyebrow-stacking` | Headings carry themselves; at most one sentence-case label that adds information | A, I, SP A23, our corpus 34/68 vs 3/20 |
| Three/six identical icon-topped feature cards | BAN as page structure | `identical-cards` | 3–5 feature rows with different layouts, each with its own product crop; or one table | K, SP A3, G |
| The SaaS card kit: every block a white rounded card with the same soft shadow | BAN | `card-kit` | Mix surfaces: plain text on the page, rows, a table, a product frame, one tinted band | A, SP |
| Coloured stripe on a card's left/top edge | BAN | `accent-stripe` | Full 1px border, a tint, or a leading icon | K, I, G |
| Conveyor-belt order (logos → features → how it works → testimonials → pricing → FAQ → CTA) | CAP | `conveyor-belt` | Order by this buyer's questions; drop sections with no real content | SP A13 |
| Same padding and the same section template everywhere | BAN | `uniform-rhythm` | Tight groups, generous separations; vary at least 3 section shapes | SP A105 |
| Glowing orbs, aurora blobs, radial halo behind the hero | BAN | `orb`, `aurora-blobs` | A real subject: product, photo, diagram, or plain type on a flat surface | SP A6/A61 |
| Coloured glow shadows (neon dark SaaS) | BAN | `colored-glow` | Neutral shadows or a 1px lighter border on dark | K, SP A20, G |
| Glass panels on gradient grounds | CAP (nav blur OK) | `glass-panels` | Solid surfaces; blur only where content scrolls under a bar | K |
| Floating pill navbar detached from the top | CAP | `floating-pill-nav` | Full-width bar or a plain header | SP A92 |
| Dot/line grid wallpaper behind the hero | CAP | `grid-wallpaper` | Flat surface or a real diagram | SP |
| Stat banner of round numbers (10K+ · 99.9% · 4.9★) | BAN unless real and sourced | `stat-banner` | One real number inside the sentence it proves, with its source | K, SP A5, G |
| Floating "+24%" chips around the hero | BAN | `floating-chips` | Real annotations of the real product only | SP A108, G |
| Decorative 01/02/03 numbering | BAN unless a real sequence | `decorative-numbering` | Number only steps a user follows | A, K, SP A77 |
| Template chrome: "A · B · C" meta strings, "WORD — fragment", "→" after every link, fake LIVE clocks | BAN | `meta-dot-chrome` | Plain labels that carry information; arrows only on links that advance | A, SP A101, G |
| Monospace as costume (small mono labels outside code) | CAP | `mono-costume` | Mono for code, data, keyboard keys | A, I |
| Perma-dark with mid-grey body text | CAP | `perma-dark-grey` | Theme from the use scene; body ≥ 4.5:1 (aim 7:1); set `color-scheme` | K, SP A7 |
| Template fonts by default (Inter everywhere; Space Grotesk, Instrument Serif, Fraunces, Geist, Syne, Sora, Bricolage, DM Sans) | CAP | `templated-font`, `inter-everything` | Choose by criteria in `typography.md` §1 and record why; never reuse the last project's pair | K, G, SP A2 |
| Second-wave "tasteful" defaults: cream #F4F1EA + serif + terracotta; near-black + acid accent; broadsheet hairlines with zero radius | CAP | (screenshot) | Palette from the brand hue in OKLCH with tinted neutrals (`color-tokens.md`) | A, SP A21/A94 |
| Fake dashboards ("Total Revenue $12,345"), gradient-initial avatars, placeholder image services | BAN | `fake-dashboard`, `gradient-avatars`, `placeholder-images` | Real screenshot, or a labelled mock built from the product's own objects | SP A29/A69/A80, G |
| Emoji as icons or bullets | BAN | `emoji-icons` | One drawn icon set at one stroke weight, or no icons | K, SP A44, G, I |
| Fade-up on every section, preloader, typewriter H1 | BAN | `reveal-everything`, `preloader`, `hero-motion` | One orchestrated moment; motion that answers actions (`motion.md`) | A, T |
| Browser surfaces left default (selection, focus ring, `color-scheme`, `text-wrap`) | CONTEXT | `unthemed-surfaces` | Theme them (`craft.md` §3) | I |
| Builder leftovers: `.lovable.app` links, "Vite + React" title, generator meta, "Made with" badge | BAN | `builder-leftovers` | Remove before launch | checkanysite.com |
| The avoidance aesthetic: every tell removed, nothing put in their place | BAN | (screenshot) | Commit one signature move tied to the concept (`direction.md`) | SP A110 |

### v2.1 craft flags (the "careful template" look; `premium-craft.md`, `compositions.md`)
| Tell | Tier | Lint id | Fix |
|---|---|---|---|
| Biggest first-screen visual covers < 20% of the screen | BAN | `small-focal` | One focal object ≥ 35% (≥ 55% product hero), dense and labelled |
| Focal mock with < 10 readable items (4 rows and white space) | CAP | `thin-focal` | ≥ 12 items, real states, counters that agree |
| Whole page light-on-light, no dark band, imagery or strong fill | CAP | `pale-on-pale` | Focal object, one dark band, or real imagery |
| Product object 20–39% of the first screen (v4) | CAP | `modest-focal` | Bigger, bleed off an edge, or move text out of the hero; references measure 45–75% |
| 3+ sections in a row with one structure, or ≥ 60% two-column splits (v4) | CAP | `same-rhythm` | Full-bleed band, wide table, stacked editorial block; plan rhythm in `direction.md` §7 |
| 3+ sections in a row with no picture, mock or diagram (v4) | CAP | `word-stretch` | A visual anchor per major section (`hand-made.md` §4) |
| Shimmer/rainbow buttons, meteors, spotlight, border beams, globe without data (v4) | CONTEXT | (read the page) | `component-selection.md` §3 slop list |
| H1 under 2.4× the body size | CAP | `flat-hierarchy` | H1:body ≥ 3.3 |
| H1 wraps to 5+ lines at 1440 | CAP | `poster-h1` | 2–4 lines: shorter words or smaller size |
| Brief or process words on the page ("not an agency", "this page is") | BAN | `brief-leak` | Cut, or state the fact (`copy-tells.md` §5a) |
| Untracked display type, third-party font CDN | note | `loose-display`, `font-cdn` | −0.02 to −0.045em; self-host (`typography.md` §Loading) |

### v3.1 web floor and "alive" flags (`scripts/_floor.mjs`, `hand-made.md`)
| Flag | Tier | What it means |
|---|---|---|
| `zoom-disabled`, `focus-removed`, `clickable-div`, `placeholder-label` | FLOOR (blocks like BAN; not counted as AI-look) | Some visitors cannot use the page. Human sites fail these too (Linear, Stripe, Vercel did on 2026-12-05), so they never count toward "looks AI-made". |
| `sparkle-icon` | BAN | ✨ or a sparkles icon for "AI". |
| `icon-tiles` | CAP (2) | ≥ 3 same-size tinted squares holding one icon each: the 2026 tasteful default. Notion uses them; fine once with intent. |
| `status-dot` | CAP (1) | A pulsing dot outside a product mock with nothing live behind it. |
| `subtitle-reflex` | CAP (1) | ≥ 85% of section headings carry a one-line subtitle. |
| `no-hover-states` / `no-press-state` | CAP (2) / note | Controls never answer the pointer or the press: the page feels like a mock-up. |
| `word-wall` | CAP (2) | ≥ 3 screens and not one real picture, product frame or diagram ("anti-slop slop"). |
| `radius-nesting` | note | Inner boxes as round as the box around them. |
| `botsplaining`, `reassurance-stack`, `staccato` | CAP | Copy that narrates the screen; stacked "No card · Cancel anytime"; "Simple. Fast. Secure." |

## Copy tells (details and rewrites: `copy-tells.md`)

| Tell | Tier | Lint id |
|---|---|---|
| Weightless H1 ("Build faster. Ship smarter.", "Unlock your potential") | BAN | `weightless-h1` |
| Hype verbs: unlock, elevate, empower, supercharge, seamless, revolutionize, cutting-edge, game-changing, leverage | BAN at ≥ 2 | `hype-words` |
| "It's not X, it's Y" / "isn't just about X. It's about Y" | CAP 1 | `contrast-frame` |
| Negation run ("No setup. No code. No hassle.") | CAP 1 | `negation-run` |
| Self-answered question / colon reveal ("The result? 3x faster.") | BAN | `self-answered` |
| ", ensuring / enabling / allowing …" tails | CAP | `ing-tails` |
| Virtue words about ourselves: genuinely, truly, passionate about, thoughtfully | BAN | `virtue-words` |
| Stock lines: "Whether you're…", "In today's fast-paced world", "the future of", "work smarter" | BAN | `stock-phrases` |
| Default cast: Priya, Marcus Chen, Elara, Sarah J., Acme | BAN | `default-cast` |
| "Made with ❤️" footer | BAN | `love-footer` |
| Em-dash cadence in short copy | CAP | `em-dash-cadence` |
| Two-fragment headings ("Fast. Simple. Secure.") | CAP 1 | `fragment-headings` |
| Template section headings ("How It Works", "Why Choose Us") | CAP | `template-headings` |
| Title Case Every Heading | CONTEXT | `title-case` |
| "Get Started" + "Learn More" pair | CAP | `generic-cta-pair` |

### Older content tells (still the worst; fix first)
- **Generic hero visual:** orb, robot head, network art, stock photo. Any product could use it.
- **Invented proof:** "Trusted by 10,000+ teams", 5-star avatar stacks with no source, unlicensed logos. Also illegal for
  testimonials in the US: FTC rule 16 CFR Part 465, in force since 2024-10-21.
- **Name-only H1** with no claim; **template remnants** (lorem ipsum, "© 2023"); **unlabelled mock data**.
- **FAQ + full pricing on the homepage** of a multi-page product; **overlays on first load** covering the H1/CTA;
  **three equal-weight buttons**.

### Approved treatments (not tells when used once, with intent)
See `ui-modern.md` §2 and its caps: light sticky-nav blur, one soft brand wash, fine grain, product window chrome, one dark
band, hairline rules. **Stacking** several of these is the second-wave template again.

## When a "tell" is fine
- The user asked for it. Their brief wins; note it in DESIGN.md.
- It carries meaning: a highlighted phrase that is the positioning, a real dated "NEW v7" pill, dark theme for a dev tool, gradient as a brand asset used once.
- It's a real fact: a stat with a source, a mascot that *is* the brand.

## How to use this file
1. **Before building:** run the default check in `direction.md`.
2. **After building:** `scripts/lint-slop.mjs` + your own look at the screenshots.
3. **Judge combinations.** Count distinct tells (0–1 low, 2–3 medium, 4+ high). One blur or one centred H1 means nothing.
4. **Look at the screenshots.** The lint can't see the second-wave palette, the avoidance aesthetic or a generic photo;
   `self-critique.md` covers those.
5. In review mode, say "has patterns common in AI-generated sites", never "this is AI-made" (only ~2% of pages carry builder markup; The Same Page, Slop Patterns).

## Shared menus become the next default (v3.0)
Any list many people pick from (style catalogues, palette packs, font pairings, dealt themes, a stock photo library)
turns into a recognisable look once enough sites use it. Example (2026-12-01): the homepage of a 156k-star skill with a
large style/palette database shows a two-colour gradient H1, glow orbs, a pill nav and six identical stat cards, and its
own counts disagree with its manifest (57 styles on the site, 80 in `skill.json`). Popularity is not output quality.
Choose from this product's material (`direction.md` §2a) and check history; never pick a look from a shared menu.
