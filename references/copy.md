# Copy (words on the page)

**Write the words before the design.** Copy decides the layout. Real facts only; unknowns become `[[CONFIRM: …]]`.
Order of work: positioning → buyer's words → message hierarchy → H1/sub/CTA → sections → microcopy. Get the
user's OK on H1 + sub + CTA before designing.

## 0. Diagnose before you write (v2.0)
Pick one case first (from marketingskills `copywriting` 2.3.6, in our words):
- **A. Blank or slop:** no copy yet, or copy that fails §3 everywhere. Write from §1 positioning and §2 buyer's words.
- **B. Real voice exists:** the founder's own words, an old site, a README with personality. **Keep the voice**; fix only
  clarity, proof and order. Redesigns are often B: rewriting a real voice into "clean SaaS" is how a site starts to
  sound generated.
- **C. Point edit:** the user asked for one line or one section. Change only that; leave the rest alone.

**The formula behind every section** (Julian Shapiro, *Landing Page Copywriting*, julian.com/guide/startup/landing-pages):
"Purchase Rate = Desire - (Labor + Confusion)". Raise desire with a specific claim, cut labour (fewer steps, a working
demo, a clear price) and cut confusion (say what it is). His header litmus: "If the visitor reads only this text on
your page, will they know exactly what you sell?" The hook is a bold specific claim, or an answer to the main
objection. The subhead says how it works or which features make the claim believable. Features tie back to the hero
promise, each with a picture of the product ("For software, avoid useless abstract imagery").

**Work method for any block:**
1. **Gate** each line with the three questions in §3 (picture it? prove it false? only us?).
2. **Decompose and lock:** split the block into its claims, fix the facts (number, source, noun) first, lock them, then
   write the sentence around them. Facts never change during polishing.
3. **Ration the punch:** "A page gets one or two punchy moments." The H1 and maybe one section line. Everything else is
   plain, complete sentences. Fragment drumbeats ("Fast. Simple. Secure.") on every heading are the tell.
4. **Leave it alone** when a line already passes; polishing good lines into slogans is how voice dies.
5. **Read the copy tells** (`copy-tells.md`) and run `lint-slop.mjs`; it flags contrast frames, negation runs, virtue
   words, stock lines and the default cast.

## 1. Positioning (write first, keep in BRIEF.md)
Fill five blanks **in this order**, because each depends on the one before (April Dunford's method, in our words):
1. **Alternative:** what the buyer does today without you (a spreadsheet, WhatsApp + Excel, an agency, a competitor, nothing).
2. **Unique capabilities:** what you have that the alternative doesn't.
3. **Value:** the "so what" of each capability *for this buyer*. This is the hardest blank and the most important.
4. **Best-fit buyer:** who cares most about that value.
5. **Category:** the frame that makes the value obvious ("CRM", "email API", "AI notepad").
Then one sentence: *[Product] helps [best-fit buyer] [value] without [pain], unlike [alternative].*
The tagline, H1 and sections come **after** this.

## 2. Use the buyer's words (voice of customer)
Don't invent the message; find it (the Copyhackers approach):
- **Sources:** reviews of competitors (G2, Capterra, App Store, Reddit), support tickets, sales/onboarding notes, survey answers, the user's own WhatsApp/email replies to customers.
- **Sort phrases into:** problem · vivid pain · wanted outcome (now and later) · objections · sticky phrases.
- The best H1s are often one real buyer sentence, lightly edited. Describe the pain as the buyer does; don't inflate it.
- No sources? Use the docs/README/site and say "headline drafted from your docs, not customer words".

## 3. Three tests for every line (Harry Dry's rules, paraphrased)
1. **Can you picture it?** ("1,000 songs in your pocket", not "large storage")
2. **Could it be proven false?** ("Apply in 10 minutes", not "quality you can trust")
3. **Could only you say it?** (the swap test: if a competitor's name fits and it's still true, rewrite)
Three noes means rewrite. Run these on the H1, sub, every H2 and every testimonial you choose.

## 4. H1: pick one formula, draft 10, keep 1
| Formula | Real examples |
|---|---|
| Category + audience | "Email for developers" (Resend) · "The AI notepad for back-to-back meetings" (Granola) |
| Outcome you can picture | "Turn clicks into revenue" (Dub) · "Code breaks, fix it faster" (Sentry) |
| Idiom twist + literal sub | "Time is money. Save both." (Ramp) · "Teamwork, meet deep work" (Campsite) |
| Contrarian / names the enemy | "Maybe don't put it on the public internet." (Tailscale) · "We finally fixed your email + calendar!" (HEY) |
| Range | "Build in a weekend / Scale to millions" (Supabase) |
| One sticky metaphor | "Your shortcut to everything." (Raycast) |
| Hero is the product | "What do you want to know?" + input box (Perplexity) |
| Founder identity | "I was fired everywhere, so I built 43 startups." (Marc Lou) · "I help teams fix high CPU, memory leaks, slow APIs, and rising cloud bills, without rewriting everything." (Daniel Lockyer) |
Rules:
- 3–10 words (≤ 12 max). Use the buyer's noun (email, CRM, invoices, booking) in the H1 or sub. It doubles as the SEO keyword.
- **Clever H1 needs a literal sub.** A literal H1 can carry a sub with some voice.
- Pass the 5-second test (a stranger can say what it is) plus the three tests in §3.
- Show the user the top 3 with one-line reasons.
- "Agents" in the H1 only if the product really serves agents.
- Weak: "Unlock new possibilities", "Welcome to X", "The future of X", "X, reimagined", "AI that understands your business", a bare product name (fine on founder sites only).

## 5. Subhead (≤ 25 words)
Answer in this order: **what it is** (category) · **for whom** · **how / what it replaces** · **the "without" clause**
that removes the top objection. "Notes, actions and memory. Without a meeting bot." (Granola).
Not: "Streamline your workflow with cutting-edge AI-powered solutions."

## 6. Tagline when the user gives none
A tagline is shorter and longer-lived than the H1. It goes in the footer, OG image, social bios and `<title>`.
1. Start from the value (§1.3) plus the buyer's noun.
2. Draft in 5 patterns: *[Category] for [who]* · *[Verb] [object] [twist]* · idiom twist · enemy · metaphor.
3. Keep it ≤ 6 words and sayable aloud. Check it against the 3 nearest competitors (swap test).
4. Bangla: puns rarely translate, so write a separate native line rather than a literal translation.
5. Show 3 drafts and ship as `[[CONFIRM: tagline — pick or edit: A / B / C]]`. **Never ship an invented slogan as final.**

## 7. CTAs
- **Primary = verb + what they get:** Start free · Start your project · Open account · Download for Mac · Join the waitlist · Get my score · `npm i …` (copyable, dev tools).
- **Risk reducer** in the button or right under it, only if true: "Try free for 30 days", "No credit card required", "Free plan", "Set up in about 5 minutes".
- **OAuth for self-serve B2B:** "Sign up with Google" beats a bare "Sign up".
- **Secondary is lower commitment:** Live demo · View sandbox · Talk to sales · Read the docs · Talk to a human (if on-brand).
- One primary per viewport and the same primary label across the page. Sentence case.
- Never "Learn more" as the primary, "Submit", "Click here", or six "Get started" buttons going to different places.
- **Founder sites:** one primary chosen by visitor type (`saas-pages.md` §Founder).

## 8. Section by section: what each block must say
| Block | Job | Rule |
|---|---|---|
| Proof strip | "people like me use it" | Real logos or a sourced count only; else omit or state the honest stage |
| Problem | Mirror the buyer's day | One concrete scene in their words ("Finding a time took a week of emails. Now it's one link." Cal.com) |
| How it works | Lower the effort | 3 verb-first steps, each with UI |
| Features | 3–5 value themes, not 12 features | H3 = outcome, body = mechanism plus a real number; a demo where `feature-demos.md` says so |
| Differentiator | Why us, not the alternative | Name the alternative (§1.1) |
| Testimonial | Proof next to the claim it supports | Named person + role + a before/after or number; never anonymous |
| Security/trust | Remove the IT objection | Only real certifications; link the trust page |
| Pricing | Anchor + risk reversal | Plan names by stage, one "for whom" line each, savings in money, FAQ beside it |
| FAQ | Objections in buyer words | 5–8: price, data/privacy, switching/import, setup time, cancel/lock-in, who it's *not* for |
| Final CTA | Repeat the promise | H1 restated differently + the same primary CTA |
**Proof placement:** light proof right under the hero; heavy proof (a case study with numbers) after the section that
makes the claim; proof again beside pricing and the final CTA.

## 9. Section order by site type (homepage)
- **Dev tool / infra:** hero + install/code → logos → "send in 5 lines" code → DX features → reliability (only measured) → pricing teaser → docs CTA.
- **B2B app:** hero + app mock → logos → 3–5 workflow sections, each with its own demo → integrations → named customer stories → security → CTA.
- **AI tool:** hero = input or before→after → 3 moments (before/during/after) → privacy/data use, "no bot", limits → where it works → testimonials → try/download.
- **Consumer/prosumer:** voice-led H1 → a day-in-life sequence → speed/keyboard details → community/extensions → pricing.
- **Fintech / sales-led:** outcome H1 → product suite → scale/compliance → stories by segment → dual CTA (self-serve + sales).
- **Founder:** identity → what I'm building (ledger with status + real numbers) → proof → writing → now → one CTA.
Full page sets are in `saas-pages.md`.

## 10. Objections to answer before they're asked
Price (free tier?) · switching cost (importer, "switch in 5 minutes" only if true) · data/privacy · setup time ·
lock-in (cancel anytime, export, open source) · "is this for me?" (who it's not for) · small-team credibility
(founder note, changelog cadence, real response time). Risk reversal options: free plan, trial length in the CTA, live
demo without signup, sandbox, money-back guarantee (only if real).

## 11. Proof and honesty
- **Declines name their unlock** (marketingskills: "Claims Must Be Supportable — and Declines Must Name Their Unlock").
  When you drop or placeholder a claim, say what evidence would allow it: `[[CONFIRM: "cuts invoice chasing by half" needs
  before/after numbers from 3+ customers, or a dated case study]]`. The user gets an action list, not a vague no.
- Fake or AI-written testimonials and reviews are illegal in the US under the FTC rule 16 CFR Part 465 (in force since
  2024-10-21), as are fake follower or view counts. Real, attributed, verbatim, or none.
- Never invent customers, ratings, logos, awards, "as seen in", user counts, partnerships, certifications or quotes.
- Label anything not real: "Illustration with sample data", "Concept".
- Say limits next to claims ("Windows only for now"). Say what happens to data. Show prices.
- Claims from the user's docs without evidence → ask: "Can I show '10,000 teams'? Where does the number come from?"
- Honest states are proof too: "Beta", "Sold", "Shut down", "$0/mo" make the real numbers believable.

## 12. Placeholders
`[[CONFIRM: real customer quote: name, role, company, result]]` · `[[CONFIRM: price for Pro plan]]` ·
`[[CONFIRM: tagline — A / B / C]]`. Visible in the build, listed at handoff, **never shipped**. The lint script finds them
(it also recognises `[PLACEHOLDER: …]` and `[PRICE TBD]`).

## 13. Words
**Words that work, when they're true:**
- Concrete job verbs: send, book, deploy, ship, fix, track, invoice, sync, record, route, import.
- Time/size anchors: "in 10 minutes", "in a weekend", "to millions".
- Contrast frames: "X, not Y" ("Take shortcuts, not detours." Raycast) and "without X". **Once per page** at most; the
  "It's not just X, it's Y" version is a copy tell (`copy-tells.md`).
- "your" + a concrete noun.
- Plain category nouns.
- Honest scope: "beta", "early access", "limited availability".

**Words and phrases to question.** Treat this as a warning list, not a ban. Big sites use some of these in body copy; the trouble is when they carry the H1/sub or come in clusters. When you see one, write what it specifically means instead.
- **Verbs:** unlock, unleash, elevate, empower, supercharge, revolutionize, streamline, leverage, harness, reimagine, redefine, skyrocket, turbocharge, "take X to the next level", "transform your".
- **Adjectives:** seamless, effortless, frictionless, cutting-edge, next-gen, state-of-the-art, world-class, best-in-class, game-changing, innovative, robust, powerful (alone), intuitive, holistic, unparalleled, unprecedented.
- **Phrases:** "in today's fast-paced world", "ever-evolving landscape", "whether you're a X or a Y", "say goodbye to", "the future of X is here", "all-in-one solution", "one-stop shop", "AI-powered" as the headline, "we're on a mission to", "a new era of", "it's not just X, it's Y", "join thousands of…" (without the real number).
- **Structural tells:** a triplet of abstract nouns ("speed, simplicity, and scale"); every H2 an imperative with a period; an em dash in every sentence; emoji bullets; fake "No credit card required".

A slop-adjacent word survives only when the visual beside it proves it. Granola's "Effortless notes, enhanced instantly." sits next to a demo of notes being enhanced.

## 14. Rhythm and reading level
- Aim for a grade 6–8 reading level in the hero and sections. Technical depth goes in docs and dev sections.
- Mix short 3–6-word lines with one explanatory 15–25-word sentence. Never write three sentences of the same length in a row.
- One idea per sentence. Active voice, present tense, "you". The brand is rarely the subject.
- Numbers as digits ("4+ hours"); `tabular-nums` in UI.

## 15. Tone by subtype
- **Dev tool:** literal, technical nouns, command first.
- **B2B:** outcome + proof + control; name roles; security stated plainly.
- **AI tool:** one task end to end; state limits.
- **Consumer:** a warm, specific scenario.
- **Micro-SaaS / founder:** first person is fine.
- **Pre-launch:** honest stage; promise what the waitlist gets ("One email when it ships").

## 16. Bangla copy
- Write natively in simple, spoken-style Bangla, not translated English. Use shorter clauses and no English idioms or puns.
- Keep the English product terms people actually use (SaaS, CRM, invoice).
- Translate meta, OG, legal and error text.
- Prices in ৳ when selling in Bangladesh. Show local payment methods (bKash, Nagad) **only if supported**.
More in `typography.md`.

## 17. Microcopy checklist
- Button labels are verbs. Button state text is inline ("Copied", "Sending…"), not a toast.
- Form errors say how to fix it ("That email's already registered. Sign in?").
- Empty and success states are written.
- Alt text describes the image.
- No lorem ipsum or template text. © year current.

## 18. Self-review (before showing the user)
0. **Julian's reviewer questions** (ask a fresh reader or sub-agent, with the page only): Conversion (would you sign up,
   and what stopped you?), Interest (where did you get bored?), Clarity (what confused you?), Expansion (what did you want
   to know more about?), Brevity (what could be cut?), Disbelief ("What triggered your 'Untrue! That's scammy sales
   speak!' reflex?"). Fix the Disbelief answers first.
1. Positioning blanks filled. H1 passes the 5-second test, the 3 tests and the swap test. Sub covers what/who/how/without.
2. One primary CTA per screen; its risk reducer is true.
3. Every number, logo and quote is real or `[[CONFIRM]]`. Each section has one job. FAQ covers the objections in §10.
4. Warning words rewritten or justified by a visual. Title/meta use the buyer's noun (`a11y-perf-seo.md`).
5. Bangla reviewed as native copy.
