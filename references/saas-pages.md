# SaaS page sets and homepage order

Pick the subtype first (`direction.md` §1): B2B SaaS, AI tool, Dev tool/API, Consumer app, Pre-launch, Micro-SaaS or **Founder/personal brand**. The subtype decides hero model, CTA, nav, pricing and proof.
Only build pages that have real content. Leave others out and list them under "later" in BRIEF.md.

## Every SaaS site
- **Nav:** logo · 5–7 links max · Sign in (if an app exists) · one primary CTA. Pricing in the nav if pricing exists.
  Benchmarks: Linear (Product, Resources, Customers, Pricing, Now, Contact, Docs), Clerk (Products, Docs, Changelog, Company, Pricing), Plausible (Why Plausible, Resources, Pricing).
- **Footer:** Product · Resources/Docs · Company · Legal (Privacy, Terms, Cookies; DPA/Security for B2B) · contact · social · language switch.
- **Always:** title + meta description, OG image, favicon, `lang`, sitemap.xml, robots.txt, 404, Privacy, Terms, a contact route,
  consent banner (if tracking) that never covers the H1/CTA. Details: `a11y-perf-seo.md`.
- **API/MCP products:** an agent-friendly path: "copy prompt" / install-MCP strip, docs with copy-as-markdown, optional `llms.txt`.
  Don't add this if the product has no API. "Agents" in the H1 only if the product is really agentic.

## B2B SaaS (home 8–13 sections)
**Pages:** Home · Product/Features (overview + 3–6 feature or use-case pages) · Pricing · Customers · Integrations ·
Security/Trust · Docs/Help · Blog · Changelog · About · Contact/Demo · Compare pages ("X vs Y") · Legal · Login/Signup.
**Home:** 1 Hero (outcome/category H1 + who/how sub + Start free / Book a demo + risk-reversal line + product UI) →
2 Proof strip (real logos / sourced count / or none) → 3 Problem or "why this exists" → 4 3–5 capability sections,
each a different layout with UI → 5 Integrations → 6 Security/enterprise → 7 Customer stories (named) →
8 Pricing teaser/link → 9 Final CTA → 10 Footer. FAQ lives on /pricing.

## AI tool (home 7–11)
**Pages:** Home · How it works · Use cases · Pricing (credits/usage explained) · Live demo/playground · Docs/API (if dev-facing) ·
**Safety & privacy** (what data is used, stored, whether it trains models) · Changelog · About · Legal.
**Home:** Hero with a *live example* (real input → real output, or "try it, no sign-up") → how it works (3–4 steps) →
**what's real vs simulated, and the limits** → use cases by role → pricing → privacy → FAQ → CTA.
Avoid: orb/robot as the only visual, vague "AI-powered", unlabelled demo data.

## Dev tool / API (home 6–10 + docs)
**Pages:** Home · Docs (quickstart by framework) · API reference · SDKs/CLI · Pricing · Changelog · Status · Examples ·
Security · Community/GitHub · Legal.
**Home:** Hero (H1 + one-liner + **install command with Copy** + Quickstart + GitHub/Docs) → product cards or code
panels with framework tabs → architecture diagram (4–7 labelled nodes) → developer experience (real code, test mode,
webhooks) → integrations/frameworks → community stats with source (GitHub stars) → pricing summary → CTA.
**Docs landing:** search (⌘K) · quickstarts by framework · left nav + "On this page" · copy-as-markdown · changelog link.

## Consumer / prosumer app (home 6–11)
**Pages:** Home · How it works · Pricing (one line or plans) · FAQ · Privacy · Terms · Support · optional Guides/Changelog.
**Home:** Hero (H1 + store badges or "Download for [OS]" + real app UI in a device frame) → problem in the user's words →
3 steps → feature moments with UI → privacy → pricing → founder story (if real) → FAQ → CTA with badges.
Show store badges only for stores where the app is live. Say "Coming soon to Android" if not.

## Pre-launch / waitlist (1 page + legal)
**Order:** Hero (promise + concept visual labelled "Concept" + **email field in the hero** + what happens after you sign up) →
what it does (2–3 sections) → founder note / why us → what's coming (roadmap) → FAQ → repeat the form.
Honest labels: "closed alpha", "public beta", "Coming soon to Mac". No pricing numbers, no testimonials, no logos.

## Solo-founder micro-SaaS (home 3–8)
**Pages:** Home (hero = the tool) · Pricing (or "Free") · FAQ · Privacy/Terms · optional Guides · About/founder.
**Home:** working tool or sample output → how it works (3 steps) → what it handles → simple pricing (1–3 plans) →
founder note → FAQ → CTA. If the hero already does the job, 3–4 sections is enough.

## Founder / personal brand: the one-person website (home 6–9 sections)
For a person who **is** the brand: a founder, indie maker or creator with one or more products. It's not a SaaS
landing page. Visitors come to learn **who this is, what they're building, and whether to get in touch**.
References for feel (study, don't copy): rauno.me (identity sentence), paco.me and emilkowal.ski (plain project
ledgers), leerob.com and brianlovin.com (bio + writing list), levels.io (photo + plain words + project list),
maximeheckel.com (one signature visual tied to the subject).

**Pages:** Home · Story/About (long form) · Projects (or each product links out) · Writing/Blog · Now (optional,
dated) · Contact (or a contact section) · Shop/Services only if real · Legal if anything is sold or tracked.

**Home order and hierarchy:**
1. **Hero = identity.** An H1 sentence in the person's voice that says what they do. A real portrait in an
   identity block (name, role, place), placed beside the H1 and never as a pill above it. The primary CTA leads to the work
   ("Explore my products"); the secondary leads to the person ("Read my story" / "Message me"). The signature visual is
   the **"What I'm building" register**: a live-looking ledger of products with status, *not* an abstract shape.
   **No real portrait (v2.1):** don't fall back to a text-only hero (too empty) or a decorative shape beside a poster H1.
   Use `compositions.md` H1 *Split workbench*: the flagship product as a dense, labelled window (≥ 35% of the first
   screen) with the other ventures in its sidebar, so identity and work share one focal object.
2. **Products / portfolio ledger.** Apply the multi-product rule below.
3. **Journey / timeline** with real years. Draw it with P10.
4. **About + philosophy.** A short paragraph, one statement (a P7 line reveal is allowed here), interests.
5. **Writing / content.** Dated posts or channels (YouTube, newsletter) with what each is for.
6. **Now** (optional). One dated paragraph: what I'm focused on this month.
7. **Contact.** One clear primary channel, the real one the person answers (e.g. WhatsApp, email), plus 2–3 secondary.
8. **Footer** with the company, location and the site's real pages.

**Multi-product rule (2+ products):**
- **Rank by truth.** Mark one product as Flagship only if the owner says so, then sort the rest by stage: live → beta → planned.
- **Feature the flagship.** It gets a large card with the **animated product-UI mock** (P1) showing its real core action. The others are compact ledger rows: name, one line (problem → answer), platform tags, status, domain ↗.
- **Explore the rest in place.** A row expands (accordion or tab) to show problem, answer, "Includes", "For", and the link. No separate page is needed for each product unless one exists.
- **Keep the person in front.** Each product links to its own site, and the personal site never pretends to be the product's site (no pricing tables here).
- **Status labels are honest:** "Live", "Beta", "In progress (macOS)", "Planned (Android)". No invented user counts.
- **One CTA per row** ("Visit ↗"). A count in the heading such as "7 ventures" is fine because it is countable on the page.

**Proof for a person:** real press mentions, real marketplace listings or real numbers the person publishes. Thin
reviews (e.g. 2 reviews, a 5.0 rating from 2) are left out; see the intake rule in `intake.md`.
**Avoid:** a "Hi, I'm X 👋" pill above the H1, a skills progress bar ("React 90%"), a grid of 9 equal cards for
everything, a fake testimonials carousel, a stock-photo laptop, a "Hire me" CTA if they aren't for hire, and an ORB.


### Founder site: proof, live data and upkeep (v1.2)
**Proof-first identity (no fabrication).**
- The first line names what the person builds, by product name, for whom. "Passionate about technology" fails the swap test.
- Pick a shape:
  - story hook + count (marclou.com "I was fired everywhere, so I built 43 startups.")
  - "I build X by myself: [named products]" (levels.io)
  - "I help [who] fix [pains], without [cost]" (daniellockyer.com)
  - role + place + current work (brianlovin.com)
  - exits stated as facts (arvidkahl.com)
- The second line is proof: one real number per product (users, MRR, downloads, years running, launches, exits). Numbers come from the user or from a public source the user owns. Otherwise use `[[CONFIRM]]` or leave it out.
- Honest status pills: Live · Beta · Building · Sold · Sunset.
- Real photo or none. Never an AI portrait.

**Live data, rendered at build time.**
- Use it to keep the site from looking stale: GitHub (contributions, latest release), the latest 3 posts (from RSS or a curated JSON; no X widget script), product stats (a public endpoint or a revenue-verification embed), and the latest videos or posts (RSS).
- Fetch at build or edge time and rebuild daily (cron/ISR). Never fetch on the client before first paint.
- Each block shows its source and "updated <date>" and falls back to the last good value.
- API keys stay in CI secrets, never in the page.
- Personal data (location, health) only if the user asks.

**/now page and build log.**
- `/now` follows Derek Sivers' convention (sive.rs/now, nownownow.com): "What I'm doing now · Updated <date>, from <city>", then 3–6 short paragraphs and a link to `/uses`. The monthly check flags it after 90 days.
- The build log is a dated stream (`YYYY-MM-DD · product · what shipped · link`), grouped by month, with RSS. The home page shows the last 3 entries under the ventures ledger ("Recently shipped").

**Mini-demo cards per venture.**
- Each card: name · one-line value in buyer words · status · one real metric · a 3–4 s mini demo of its key flow (`feature-demos.md`: ≤ 4 steps, ≤ 15 KB, labelled sample data) · link.
- The flagship gets the big card. The others are ledger rows whose demo plays on hover/focus (pointer:fine) or when scrolled into view on touch, one at a time.
- Reduced motion shows the end frame.

**One primary CTA by main visitor.**
| Main visitor | Primary CTA |
|---|---|
| Users of the flagship | "Try <Product> free" |
| Audience | "Subscribe" (inline email; a subscriber count only if real) |
| Clients | "Book a call" / "Contact me", with a price or "from ৳/$" if they sell services |
| Investors/press | "Email me" + an about page with real milestones |
| Peers/hiring | "Read my writing" |
Everything else is a quiet text link. Never 5 equal buttons.

**Bilingual (English + বাংলা).**
- Separate URLs (`/` and `/bn/`), each with the right `<html lang>` and a translated title, meta and OG image.
- Reciprocal `hreflang` (`en`, `bn`, `x-default`).
- A header toggle "EN / বাংলা" that keeps the same page and remembers the choice. Never redirect by IP.
- Bangla copy is written natively (`copy.md` §16), with the typography rules in `typography.md`.

**⌘K menu (optional, tech audiences).**
- Seen on swyx.io and jakub.kr; paco.me's author made the `cmdk` component.
- Contents: products, writing, pages (/now, /uses, /about), actions (copy email, book a call, switch language, theme).
- Build it as a native `<dialog>` + combobox + listbox over a build-time JSON index.
- Opens with ⌘K/Ctrl+K **and** a visible "Search ⌘K" button (touch users need it). Esc closes; focus is trapped.
- 150–200 ms opacity + scale(.98→1). ≤ 8 KB JS, loaded on first interaction.
- Never the only way to navigate.

**Post-launch monthly check (offer it as a routine at hand-over).**
1. Real-user Core Web Vitals (PageSpeed Insights/CrUX, mobile p75) and Lighthouse on key pages.
2. Search Console coverage and queries; sitemap valid; no stray `noindex`.
3. Broken links.
4. Freshness: /now < 90 days; a build-log entry this month; live blocks updating; product statuses right; © year.
5. One content suggestion.
6. An axe/keyboard spot check.
Deliver it as a dated report with the top fixes.

**Before/after (redesigns).** Audit both versions (`node scripts/audit-site.mjs <old> --out old`, then the same for new), run `node scripts/audit-site.mjs --compare old/site-audit.json new/site-audit.json`, and present side-by-side 1440/390 screenshots; the H1/sub/CTA diff; Lighthouse/CWV and page weight; lint score; schema present; broken links; and URLs kept or 301'd.

**Founder slop (never ship).**
- An "Entrepreneur | Visionary | Tech Enthusiast" title string; "passionate about technology".
- Typewriter rotating job titles; particle or starfield backgrounds; cursor-follow blobs; giant gradient name text.
- Skill bars ("React 90%"); tech-logo walls; experience counters animating from 0.
- Fake testimonials; stock team photos on a one-person site.
- 6 equal CTAs; a contact form as the only route.
- Dead social links; a /now page a year old; a "Coming soon" blog.

## Page checklists

**Pricing:** H1 states the policy ("Free to start, pay as you grow"), not just "Pricing" · 2–4 plans, free first if one exists ·
plan names by stage or customer type · one "Most popular" badge · price + billing basis right under the name (per month,
billed yearly, per user) · one-line "for whom" · CTA per plan · monthly/yearly toggle (with the real saving, e.g. "Save 20%") only if both exist · usage-based → a small calculator ·
comparison table below · FAQ (billing, cancel, limits, data) · "No credit card required" only if true.
**Unknown prices → `[[CONFIRM: prices]]` + waitlist. Never invent tiers.**

**Feature page:** outcome H1 + product UI + 3 proof points + related features + CTA.

**Compare page ("X vs Y"):** honest table with wins *and* losses; date it; link sources.

**Customers:** card = logo + measurable result headline + "Read story". Early stage: "Early users" with real quotes, or omit.

**About:** point of view, origin story with a real fact, team (real photos or none), contact.

**Changelog:** dated entries, newest first, tags (New/Improved/Fixed), 1–3 sentences + image, RSS/subscribe.

**Security/Trust:** certifications with **honest status** ("SOC 2 Type II: in progress"), plain practices (encryption, access,
data location, subprocessors), security contact. Only claim what's true.

**Integrations:** logo grid by category, search, request-an-integration link. Only real integrations.

**Login/Signup (if in scope):** OAuth first, email second, one value line, small legal line, clear error states.

**Contact/Demo:** short form (name, work email, company size, message) + response-time promise (if real) + email alternative.

**404:** plain message, search or main links, home button, same nav/footer.

**Legal (Privacy, Terms, Cookies):** drafts marked "Draft, have a lawyer review". Use `[[CONFIRM: company legal name]]`,
`[[CONFIRM: contact email]]`. Never claim compliance (GDPR, HIPAA) the user hasn't confirmed.
In a redesign, legal and pricing text is copied exactly.
