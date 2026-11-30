# Intake: how to ask (and when not to)

Goal: collect the **facts** only the user knows and the **taste** signals you can't guess, in **one
message**, then write BRIEF.md. Question wording lives in `question-bank.md`.

## Rules for every message

1. **Look first — whole context.** Before any question, read **everything** in the prompt and project:
   docs, files, URLs, screenshots, README, routes, existing site, prior messages. Never ask what you
   can already see or fairly infer.
2. **Echo, then ask once.** Start with 4–6 plain lines: "Here's what I understood… correct me if wrong."
3. **One intake round only.** Put **all** remaining questions in that **single** message. Do not drip
   questions across later turns. No "round 2" / "round 3" intake.
4. **Question shape:** number them. Each has a one-line *why I'm asking* · 2–3 numbered options with
   one marked *(recommended)* · **"You decide"** · free text always welcome. The user may answer some,
   all, or none.
5. **Unanswered = you decide.** If they skip a question, reply vaguely, say nothing about it, or say
   skip / idk / whatever / তুমি ঠিক করো — apply the **You decide →** rule for that item from
   `question-bank.md`, using what is **best for this product, this context, and this prompt**. Record
   it under *Decisions I made*. Do not re-ask.
6. **Structured question tool?** If the host supports many questions in one form, use it for the full
   batch. Prefer one batch over multiple tool calls. Otherwise use a numbered list in text.
7. **Opt-outs in any language** mean "You decide" for that question: skip, idk, whatever, any, up to you,
   জানি না, তুমি ঠিক করো, তোমার মতো করো, যেটা ভালো মনে হয়.
8. **Outcomes, not implementation.** Never ask for hex codes, font names, frameworks, CSS, breakpoints.
9. **Don't offer cliché looks as a menu** ("dark + neon", "glassmorphism"). Ask for sites they like and
   words they'd use first. Offer feel-words only when they have none.
10. **Same language as the user.** Bangla in → Bangla out (simple, everyday Bangla; English words for
    things people say in English anyway, like "website", "button", "login").
11. **Never ask for passwords, API keys, or card numbers in chat.** Point to the tool's own connect flow or `.env` file.

## Levels (choose defaults; ask level only if useful)

Offer the level as **one** of the questions in the single batch (or decide Guided if they said
"you decide" / gave a long prompt and want speed).

| Level | What goes in the one message | What you decide |
|---|---|---|
| **Confirm-only** | "Here's my reading. Right?" + only missing must-asks | Everything not in the docs |
| **Quick** | Up to **3** gap questions: main action · sites you like / avoid · logo and colours | Pages, look, tone, tech, SEO, language |
| **Guided** (default) | All open **MUST** + **SHOULD** gaps in **one** list (~6–10 typical; skip answered) | Whatever they leave unanswered |
| **Detailed** | MUST + SHOULD + relevant **NICE** in **one** list | Only skipped items |
| **Decide-everything** | Only blockers nobody else can answer (what the product is if no docs; where the site is for redesign) | Everything else + show "3 biggest assumptions" in the playback |

A global "decide everything" can be narrowed ("…except colours"). "Go back to asking me" is always allowed —
then one new batch is OK; still not a drip of single questions.

## Single-batch flow

1. **Look** (Step 1 in `modes/build.md`) — write *"What I found"*.
2. **Build the question list** from `question-bank.md`: include only unanswered MUST (and SHOULD /
   NICE per level). Drop anything the prompt/docs/site already answered.
3. **Send one message:** echo + full numbered list + "Answer any you want; skip the rest and I'll
   decide what fits this product."
4. **On their reply (or if they say go / build / তুমি করো):** fill gaps with You-decide defaults →
   Brief → Direction. Do not open a second intake round unless they ask to change course.

### Mode hints (what to include if still unknown)

| Build (new) | Redesign |
|---|---|
| M1 if unknown · M2 · M3 · S1 · M10 · M8 as a proposal · M9 · S7 · S8 · S9 · S4/S5/S6 if relevant | M4 · M5 · M6 · M7 · S1 · M8/S11 · M9 · S12 · S9 · S10 |

Skip freely when already known. Prefer a shorter list over asking for sport.

## "Decide for me": the contract

**Order of sources** (first that answers wins): the user's words and documents → evidence from the
existing site/code → SaaS conventions in this skill (by stage + audience) → the safest, easiest-to-undo default
that still aims for a **modern, product-forward** UI (`ui-modern.md`), not a flat template.

**Record it:** one chat line or BRIEF row ("I'll go with X because Y") + *Decisions I made*.

**Never decide:**
- **Facts:** what the product does (beyond a guess they confirm), customer names/logos, testimonials,
  numbers/metrics, prices and plan limits, awards/press, team names, legal entity, address, phone, email,
  certifications, security or compliance claims (SOC 2, GDPR, HIPAA…). Missing → `[[CONFIRM: …]]` or leave the section out.
- **Outward or hard-to-undo actions:** publishing, domain/DNS, overwriting a live site or the only copy,
  sending emails, creating accounts, payments.
- **In a redesign:** dropping content, page addresses, brand identity, forms or tracking.
- **The look by default:** "you decide" on look still goes through `direction.md` + `ui-modern.md`. It is not permission to use the common AI default.

**Existing proof (Redesign):** thin reviews or ratings (fewer than 3, no names, one-word) are left out by default and
named in the playback. See `redesign.md` → "Existing thin reviews". Never upgrade them in copy.

## Defaults by stage

Infer stage from words like "waitlist", "beta", "coming soon", "launched", a pricing page, customer names.

| Stage | Default pages | Default main action | Leave out unless real |
|---|---|---|---|
| **Pre-launch** | Home (with waitlist) · Privacy · Terms · About if there's a founder story | Join the waitlist | Pricing numbers, testimonials, logos, docs, changelog |
| **Early product** | Home · Product/Features · Pricing (only with real numbers) · About · Contact · Privacy · Terms | Free tier → "Start free"; B2B/complex → "Book a demo" | Customers, Integrations, Security page |
| **Established** | + Customers/Case studies · Integrations · Security · Changelog · Docs link · Careers if hiring | As above | Anything with no real content |

Audience defaults: **developers** → sharp, technical, code visible, dark is acceptable; **business teams** → calm,
clear, light; **consumers** → friendly and simple. These are starting points. The concept in `direction.md` decides.

## Reading the user's docs (Build and Idea)

Order: any doc they named → README/pitch/one-pager → pricing → existing copy → repo (`package.json`, routes).
Extract: name · one-liner · audience · top 3 problems solved · features · differentiators · stage · pricing
facts · tone words · links/screenshots/assets · **each claim and its evidence**.
Then say: "From your document I took A, B, C. I didn't find D and E, so I'll ask only about those."
Claims without evidence ("trusted by 10,000 teams") go into BRIEF.md as *needs your proof*, not onto the page.
Conflicting docs: ask one clarifying item **inside the same batch**, and say which doc looks newer.

## Playback (always, even in Decide-everything)

Show on one screen (after intake answers / decisions — not as a second question drip):
1. Page list (and, in Redesign, what's kept vs changed).
2. Homepage section outline, a short text sketch, one line per section.
3. Composition recipe from `ui-modern.md` (R1–R7) in one line.
4. *Decisions I made* (top 5–8).
5. *Still needed from you* (logos, screenshots, real numbers, links).
6. "Say **go**, or tell me what to change." One correction round, then build.

## Example: one-shot Guided (English)

> I read your doc and folder. Here's what I understood: *a scheduling tool for clinics; still in beta*.
> Correct me if wrong. Answer any of these — skip what you like and I'll decide what fits:
>
> 1. What's the ONE thing a visitor should do? *(sets the main button)* **1) Start free · 2) Book a demo · 3) Join the waitlist *(recommended — beta)*** · You decide
> 2. How much should I decide myself? **1) Quick · 2) Guided *(recommended)* · 3) Detailed · You decide**
> 3. Any sites whose feel you like (or hate)? Links + one line — or You decide
> 4. Pages I suggest: Home, Product, Pricing *(only if you give numbers)*, About, Privacy, Terms. **Looks good *(recommended)* · Change: … · You decide**
> 5. Logo and colours? **1) I'll send · 2) Nothing yet *(recommended if none in repo)* · You decide**
> 6. Languages? **English *(recommended)* · Bangla · Both · You decide**
>
> Then I'll write the brief and a modern layout plan.

## Example: one-shot (Bangla)

> আপনার ডকুমেন্ট পড়েছি। যা বুঝলাম: *ছোট দোকানের জন্য হিসাব রাখার অ্যাপ, এখনো লঞ্চ হয়নি।* ভুল হলে বলবেন।
> নিচের প্রশ্নগুলো **একবারে** — যেগুলোতে উত্তর দিতে চান দিন; বাকিটা আমি এই প্রোডাক্টের জন্য ভালো যেটা মনে করি সেটাই নেব:
>
> ১. ভিজিটর সাইটে এসে মূলত কোন একটা কাজ করুক? **১) ফ্রি তে শুরু · ২) ডেমো বুক · ৩) ওয়েটলিস্ট (সাজেশন)** · তুমি ঠিক করো
> ২. কোন সাইটের ফিল ভালো লাগে? লিংক + এক লাইন — অথবা তুমি ঠিক করো
> ৩. লোগো/রঙ আছে? **১) দিচ্ছি · ২) এখনো নেই (সাজেশন)** · তুমি ঠিক করো
> ৪. ভাষা? **ইংরেজি · বাংলা · দুটো** · তুমি ঠিক করো
