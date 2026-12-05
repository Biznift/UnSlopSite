# Copy tells (v2.0): sentences that read as generated, and the rewrite

**Last reviewed: 2026-11-30.** Sources: taste-skill `references/copy-tells.md` (the best catalogue we found),
marketingskills `copywriting` 2.3.6 ("No AI tells"), Slop Patterns taxonomy v1.9.0 (codes A40–A46, A135–A145, B164–B167),
Gesso `benefit-speak` / `not-x-but-y`, and the live capture of a founder site on 2026-11-30 that used three of these in
one pull quote. Lint ids are in brackets; `scripts/lint-slop.mjs` checks them in browser and static mode.

People mock these because they appear on thousands of generated pages at once. Each one alone is a weak signal;
three in one screen reads as "a model wrote this". Fix the cluster first.

## 1. Words that stand in for facts
| Tell | Example | Rewrite move |
|---|---|---|
| Hype verbs and adjectives [hype-words] | "Unlock seamless, cutting-edge workflows" | Name the action and the measurable result: "Send the invoice from the job sheet in one tap" |
| Virtue words about ourselves [virtue-words] | "We genuinely care", "passionate about", "thoughtfully crafted" | Show it: a policy, a number, an admission ("We answer support ourselves, usually within 4 hours" if true) |
| Stock lines [stock-phrases] | "Whether you're a freelancer or an enterprise", "In today's fast-paced world", "Say goodbye to", "the future of", "work smarter", "at your fingertips" | Delete the line. Name the one buyer instead |
| Weightless H1 [weightless-h1] | "Build faster. Ship smarter.", "Unlock your team's full potential" | What you sell + for whom: "Bookkeeping for design studios with 2–20 people" |

## 2. Shapes that read as generated
| Tell | Example | Rewrite move |
|---|---|---|
| Contrast frame [contrast-frame] | "It's not just a tool, it's a partner." / "isn't just about writing code. It's about…" | State the Y with its reason: "I build tools for shop owners because I grew up behind one" |
| Negation run [negation-run] | "No setup. No code. No hassle." | Say what happens: "Paste your link; the report is ready in about a minute." Keep one true absence near the CTA ("No card needed") |
| Self-answered question / colon reveal [self-answered] | "The result? 3x faster." / "Here's the thing:" | Just say it: "Reports that took a day now take an hour" plus the real customer and date (shape only; use your own case) |
| ", ensuring / enabling / allowing…" tails [ing-tails] | "We sync your data, ensuring nothing is lost." | End at the claim, or make it a second sentence with a fact |
| Fragment headings [fragment-headings] | "Fast. Simple. Secure." / "Build. Ship. Repeat." | Plain sentence headings that name what the section holds. One fragment line per page at most |
| Three-beat slogans [three-beat] | "Ship faster. Sleep better." / "Three steps. The same for every tool." | One concrete sentence, or short line + one longer explanatory sentence — not three equal punches |
| Template headings [template-headings] | "How It Works", "Why Choose Us", "Everything you need. Nothing you don't." | Name the content: "From photo to filed receipt in three steps" |
| Title Case Every Heading [title-case] | "Powerful Features For Modern Teams" | Sentence case, unless it's the house style |
| Em-dash cadence [em-dash-cadence] | an em dash in every second sentence | Commas, colons, full stops |
| Metronome rhythm and mic-drop closers | three sentences of the same length; "And that changes everything." | Vary length; end on information |
| Heading + sub repeat | H2 "Save time" / sub "Our tool saves you time" | The sub adds how, or why to believe it |

## 3. Fake people, fake proof
| Tell | Example | Rewrite move |
|---|---|---|
| Default cast [default-cast] | Priya, Marcus Chen, Elara, Sarah J., Acme Corp, Nimbus, Lumen | Names from the brief. Mock data uses names that fit the market (Bangladeshi names for a Dhaka shop app), labelled sample data |
| Polished placeholder testimonials | "Changed everything! – Sarah J." | Real, attributed, verbatim, or `[[CONFIRM: quote + name + role + permission]]`. Fake reviews break FTC 16 CFR 465 |
| Stat banner [stat-banner] | "10K+ users · 99.9% uptime · 4.9★" | One real number in the sentence it proves, with its source; else none |
| "Join 10,000+ teams who…" [unsourced-proof] | invented counts | Honest stage: "Used by 40 shops in Mirpur during the beta" (if true) |
| "Made with ❤️" [love-footer] | footer filler | Legal row only, current year |

## 4. CTAs
| Tell | Rewrite |
|---|---|
| "Get Started" + "Learn More" pair [generic-cta-pair] | Verb + what they get: "Scan my site", "Start a free invoice"; secondary is lower commitment: "See a sample report" |
| Four different CTA labels on one page | One primary label, repeated |

## 4a. v3.1 additions (pass 7: unslop-ui, stop-slop, no-ai-slop, unslop-seo; rewritten)
- **Botsplaining** (`botsplaining`): "Click the button below to get started", "This chart shows revenue". The visitor can
  see it. Cut it, or say what they get ("Your first report arrives Monday").
- **Reassurance stack** (`reassurance-stack`): "No credit card · Cancel anytime · Setup in minutes". Keep the one true
  line the buyer actually worries about, beside the button.
- **Staccato** (`staccato`): "Simple. Fast. Secure." One sentence that names the thing and what it does.
- **Leaked design notes**: "(updates in real time)", "(powered by AI)". If a visitor needs it, it goes beside the control.
- **Themed standard copy**: "Authenticate session" for "Log in". Standard actions get standard words.
- **Competitor swap**: replace the brand with the closest competitor. Any line that still fits gets rewritten around a
  mechanism, a number, a place or a decision (`hand-made.md` §5).

## 5. The over-correction trap
Removing tells can produce a new tell: flat, list-like copy with no voice, or "honest" copy that apologises in every
line ("We're just a small team, honestly"). The test is the same as for the original: can you picture it, could it
be proven false, could only this product say it (`copy.md` §3)? Keep one or two punchy moments (marketingskills:
"A page gets one or two punchy moments") and real voice where the founder has one (`copy.md` §0, case B).

## 5a. Brief leaks (v2.1, BAN tier `brief-leak`)
Instructions from the prompt, the brief or the design notes must never become page copy. The v2.0 test page shipped
"This page is about my own work, not an agency": the brief said "personal site, not an agency", and the model wrote
the instruction down as a sentence. Visitors never need to be told what the page is not.
- **Rule:** every sentence is about the subject (the person, the product, the buyer), never about the page, the brief,
  the build, the design ("this page is…", "not an agency", "as requested", "designed to look…", "not AI-generated").
- **Before writing copy,** list the brief's *instructions* (tone, what to avoid, audience notes) separately from its
  *facts*. Only facts become words on the page; instructions shape choices.
- **Rewrite:** "This page is about my own work, not an agency." → cut it, or state the fact it implies: "I run Biznift
  and build its products myself." The lint catches the common forms; read the page once only for this.

## 6. Bangla
The same shapes appear in Bangla generated copy: "শুধু একটি টুল নয়, এটি আপনার সঙ্গী", "ঝামেলা নেই। কোড নেই।",
"আর দেরি কেন?". Rewrite in plain spoken Bangla with a concrete noun and a fact. The lint's copy checks are
English-only; read Bangla copy aloud against this list.
