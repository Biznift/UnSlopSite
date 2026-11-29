# Question bank

Use the wording as a starting point and translate it naturally. Each entry: **Ask** · *why (show it)* ·
options (R = recommended) · **You decide →** what you do · *Look first in*. Tags: **A** new build, **B** redesign.
Priority: **MUST** (ask unless already answered) · **SHOULD** (Guided/Detailed) · **NICE** (Detailed only) · **INFER** (never ask).

## MUST

**M1 · Name, what it is, who it's for, and how far along** (A+B)
Ask: "What's the product called, what does it do, and who is it for? (one or two sentences)" *Why: everything on the page depends on this.*
If the stage isn't clear, add: "Is it already live, in beta, or not launched yet?" Stage is a **fact**: it decides
the main button, pricing and proof, so never guess it silently. If they say "you decide", assume *not launched yet*
(the safest: no pricing, no proof claims) and say so.
Open text, no menu. **You decide → not decidable.** Draft a one-line guess from docs/site and ask "Is this right?"
*Look first in:* PRD, README, pitch, site title and hero, `package.json` description.

**M2 · The one main action** (A+B)
Ask: "What is the ONE thing you want a visitor to do?" *Why: the main button and page order are built around it.*
1) Sign up / start free · 2) Book a demo / talk to us · 3) Join the waitlist · You decide (R by stage).
**You decide →** stage rules in `intake.md`; say which stage you assumed.

**M3 · How much should I ask?** (A+B, include in the **single** intake batch if useful)
1) Quick: you decide most things, ≤3 questions · 2) Guided: all important gaps in one list (R) · 3) Detailed. "Decide everything" accepted.
**You decide →** Guided. Never drip questions across multiple intake rounds — one batch only (`intake.md`).

**M4 · Where is the current site?** (B, blocker)
Ask: "Send the link to your current website, or tell me which folder it's in." *Why: I'll read it first so I don't ask what I can see.*
Say: "I'll only read it and work on a separate copy."
If they give **only a link** (no code here), also ask: "Do you have the site's files/project, or was it made in a builder
like Wix, Webflow, WordPress, Framer or Lovable?" (see `redesign.md` → *Only a link*).

**M5 · Why redesign?** (B, pick up to 2)
Looks old or generic · Doesn't explain the product / people don't sign up · Broken on phones, slow, or hard to edit · Rebrand / product changed.
**You decide →** state the top 2 problems from your own audit and proceed.

**M6 · What to keep** (B, pre-ticked = R)
☑ My words · ☑ My page addresses (links) · ☑ My logo and brand colours · ☐ Page order · ☐ Page layouts · ☐ Tech setup.
Always add: "I'll also keep your forms, visitor tracking and page titles working. Say 'change' if not."
**You decide / skipped →** the pre-ticked set, and say so.

**M7 · How big a change?** (B)
1) Refresh: same site, better look · 2) Rebuild: same content, new layout (R) · 3) Reimagine: start fresh from what the product is · You decide.
**You decide →** Rebuild if content is fine but the layout is weak; Refresh if it already works and they fear breaking it; Reimagine only when asked or on a rebrand.

**M8 · Pages** (A+B, a proposal to correct)
Ask: "Here are the pages I suggest: [list]. Add or remove any?" *Why: fewer, better pages beat many thin ones.*
Looks good (R) · Add/remove · You decide. **You decide →** stage list; leave out pages without real content and say which.

**M9 · Who writes the words** (A+B)
1) I draft from your documents, you review (R for A) · 2) I have my own text · 3) Mix: keep mine, fill gaps (R for B) · You decide.
*Why: I won't invent facts. Anything I can't know is marked [[CONFIRM]].*

**M10 · Logo and colours** (A+B)
1) Yes, both (send files or links) · 2) Logo only · 3) Nothing yet · You decide.
**You decide →** B: take them from the site. A: a simple text logo marked *temporary* + a palette made for this product.

## SHOULD

**S1 · Sites you like (and don't)**: "Send 1–3 websites you like (any business) and what you like about them. Any you dislike?"
*Why: the fastest way to learn your taste. I take the feel, never the words, images or exact layout.*
**You decide →** pick a feel from audience + product, state it in one sentence.

**S2 · Tone** (only if no references): "If your company were a person, how would they talk?"
Calm and trustworthy · Sharp and technical · Friendly and simple · You decide. *Mood, not a visual style. Don't map "calm" to cream + serif.*

**S3 · Light or dark**: Light (R for most business tools) · Dark · Both (visitor can switch) · You decide.
**You decide →** B: keep current. A: light, unless developer audience or dark references. "Both" only if asked.

**S4 · Product pictures**: "Do you have screenshots or a short demo video?"
1) Yes · 2) Not yet: I'll build a clean mock-up labelled "illustration" (R) · 3) Later. *Never fake dashboards that look like real customer data.*

**S5 · Proof you really have** (multi): Customer logos (with permission) · Testimonials · Real numbers · Press · None yet (R pre-launch).
*Why: invented proof is the fastest way to make a site feel fake.* **You decide →** none; use honest alternatives (`section-patterns.md`).

**S6 · Pricing**: 1) Yes, I'll give plans and prices · 2) Free for now · 3) Contact us / not decided. **You decide →** no pricing page without real numbers.

**S7 · What the main button does**: 1) Goes to my app's sign-up (send the link) · 2) Email form (waitlist) · 3) Contact/booking form or link · You decide.
**You decide →** pre-launch: email form with a placeholder destination + "connect later" note; launched: ask for the app link (blocker).

**S8 · Languages**: English · Bangla (বাংলা) · Both, with a switch · You decide.
*Why: Bangla needs different fonts and spacing; two languages means two sets of page addresses.* See `typography.md`.

**S9 · Who edits later**: 1) Me, without code · 2) A developer · 3) Rarely (R if unsure). Decides plain HTML vs a CMS/builder. State the trade-off in one line.

**S10 · Deadline and size**: This week: lean first version (R) · This month · No rush.

**S11 · Add/remove vs current site** (B): free text · Nothing: keep the page list (R).

**S12 · Google traffic / keep live** (B): "Do people find your site through Google, and must the current site stay live while I work?"
Yes to both (R if live) · Not live yet · Not sure. **You decide →** assume yes: keep addresses, work on a copy, redirect map for any change.

## NICE (Detailed mode, or when raised)

| ID | Ask | You decide → |
|---|---|---|
| N1 | 2–3 competitors, and why you're different? | Draft differentiators from docs, mark [[CONFIRM]] |
| N2 | Do you track visits today? | B keep tags; A leave a clear spot, never invent IDs |
| N3 | Blog, docs, or "what's new" page? | Only create what has real content |
| N4 | Footer links (social, email, address)? | Only what's provided |
| N5 | Company name + contact email for legal pages? | `[[CONFIRM: company name]]`; legal text is a draft, not legal advice |
| N6 | Where are your visitors mostly? | Drives cookie/privacy wording; don't assert local law |
| N7 | Any accessibility or compliance rules? | Build to the floor in `a11y-perf-seo.md` anyway |
| N8 | Anything the site must NOT say or look like? | Also ask in Quick mode (Q2) |
| N9 | Real team/office photos? | No stock photos passed off as real people |
| N10 | Want a "how it works" section? | Include if the product needs explaining |
| N11 | (B) Keep current hosting/builder? | Keep. Don't change host, domain and design at the same time |
| N12 | (B) Can I connect to hosting/repo? | Work locally; only via the tool's connect flow, never passwords in chat |

## INFER only (never ask a non-coder)
Framework · CSS approach · font loading · breakpoints · image formats · favicon sizes · social preview image ·
page titles and descriptions (written from the copy) · alt text · sitemap/robots · heading order · 404 page ·
focus styles · contrast · motion rules · folders · git branch · components.
If a choice has a visible trade-off ("text changes will need a developer"), state it in one line. Don't ask.
