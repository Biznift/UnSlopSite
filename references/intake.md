# Intake: how to ask (and when not to)

Goal: collect the **facts** only the user knows and the **taste** signals you can't guess, in as few
short messages as possible, then write BRIEF.md. Question wording lives in `question-bank.md`.

## Rules for every message

1. **Look first.** Read docs, files, URLs and screenshots before asking. Never ask what you can see.
2. **Echo, then ask.** Start with 4–6 plain lines: "Here's what I understood… correct me if wrong."
3. **Max 3 questions per message.** Guided mode: at most 3 rounds.
4. **Question shape:** one-line *why I'm asking* · 2–3 numbered options, one marked *(recommended)* ·
   **You decide** · free text always welcome. The user can reply "2", "you decide", or in their own words.
5. **Structured question tool?** If the host has one (e.g. Claude Code's `AskUserQuestion`: 1–4 questions,
   2–4 options each), use it with 2–3 real options + "You decide". Otherwise use a numbered list in text.
6. **Opt-outs in any language** mean "You decide" for that question: skip, idk, whatever, any, up to you,
   জানি না, তুমি ঠিক করো, তোমার মতো করো, যেটা ভালো মনে হয়.
7. **Outcomes, not implementation.** Never ask for hex codes, font names, frameworks, CSS, breakpoints.
8. **Don't offer cliché looks as a menu** ("dark + neon", "glassmorphism"). Ask for sites they like and
   words they'd use first. Offer feel-words only when they have none.
9. **Same language as the user.** Bangla in → Bangla out (simple, everyday Bangla; English words for
   things people say in English anyway, like "website", "button", "login").
10. **Never ask for passwords, API keys, or card numbers in chat.** Point to the tool's own connect flow or `.env` file.

## Levels (offer in round 1, recommended = Guided)

| Level | What you ask | What you decide |
|---|---|---|
| **Confirm-only** (docs already cover the must-asks) | "Here's my reading. Right?" plus any missing must-ask | Everything not in the docs |
| **Quick** | 3 questions, one message: main action · sites you like / things to avoid · logo and colours | Pages, look, tone, tech, SEO, language |
| **Guided** (default) | ~8–10 questions in ≤3 rounds | Whatever they answer "You decide" to |
| **Detailed** | ~15–18 in ≤4 rounds (adds the NICE list) | Only skipped items |
| **Decide-everything** | Only blockers: what the product is (if no docs), where the site is (redesign) | Everything else + "3 biggest assumptions" veto list |

A global "decide everything" can be narrowed ("…except colours"). "Go back to asking me" is always allowed.

## Rounds

| Round | Mode A (new) | Mode B (redesign) |
|---|---|---|
| 1 Essentials | M1 name + what + who + stage (if unknown) · M2 main action · M3 level | M4 where is it · M5 why redesign · M6 what to keep (+ M7 how bold) |
| 2 Look + content | S1 sites you like · M10 logo/colours · M8 pages (as a proposal) | S1 likes/dislikes · M8/S11 pages to add/remove · M9 words |
| 3 Practical | S7 what the button does · S8 languages · S9 who edits later | S12 Google traffic + keep live? · S9 who edits · S10 deadline |

Skip anything already answered. Merge rounds when few gaps remain. Detailed mode adds S2–S6, N-list.

## "Decide for me": the contract

**Order of sources** (first that answers wins): the user's words and documents → evidence from the
existing site/code → SaaS conventions in this skill (by stage + audience) → the safest, easiest-to-undo default.

**Record it:** one chat line ("I'll go with X because Y. Say 'change' if you disagree") + a row in BRIEF.md
*Decisions I made*.

**Never decide:**
- **Facts:** what the product does (beyond a guess they confirm), customer names/logos, testimonials,
  numbers/metrics, prices and plan limits, awards/press, team names, legal entity, address, phone, email,
  certifications, security or compliance claims (SOC 2, GDPR, HIPAA…). Missing → `[[CONFIRM: …]]` or leave the section out.
- **Outward or hard-to-undo actions:** publishing, domain/DNS, overwriting a live site or the only copy,
  sending emails, creating accounts, payments.
- **In a redesign:** dropping content, page addresses, brand identity, forms or tracking.
- **The look by default:** "you decide" on look still goes through `direction.md`. It is not permission to use the common AI default.

**Existing proof (Mode B):** thin reviews or ratings (fewer than 3, no names, one-word) are left out by default and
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

## Reading the user's docs (Mode A)

Order: any doc they named → README/pitch/one-pager → pricing → existing copy → repo (`package.json`, routes).
Extract: name · one-liner · audience · top 3 problems solved · features · differentiators · stage · pricing
facts · tone words · links/screenshots/assets · **each claim and its evidence**.
Then say: "From your document I took A, B, C. I didn't find D and E, so I'll ask only about those."
Claims without evidence ("trusted by 10,000 teams") go into BRIEF.md as *needs your proof*, not onto the page.
Conflicting docs: ask one question and say which one looks newer.

## Playback (always, even in Decide-everything)

Show on one screen:
1. Page list (and, in Mode B, what's kept vs changed).
2. Homepage section outline, a short text sketch, one line per section.
3. *Decisions I made* (top 5–8).
4. *Still needed from you* (logos, screenshots, real numbers, links).
5. "Say **go**, or tell me what to change." One correction round, then build.

## Example: Quick mode (English)

> I read your doc. Here's what I understood: *a scheduling tool for clinics; still in beta*. I'll decide the
> look, pages and tech, and show you the plan before building. Three quick things (answer "you decide" to any):
> 1. What's the ONE thing a visitor should do? **1) Start free · 2) Book a demo · 3) Join the waitlist (recommended: you said "beta")**
> 2. Any website whose feel you like, or anything I must avoid? *(links, words, or "you decide")*
> 3. Do you have a logo and colours? **1) Yes, I'll send them · 2) Not yet (I'll make a simple temporary text logo)**

## Example: Guided round 1 (Bangla)

> আপনার ডকুমেন্ট পড়েছি। যা বুঝলাম: *ছোট দোকানের জন্য হিসাব রাখার অ্যাপ, এখনো লঞ্চ হয়নি।* ভুল হলে বলবেন।
> তিনটা ছোট প্রশ্ন (যেকোনোটায় "তুমি ঠিক করো" লিখলেই হবে):
> 1. ভিজিটর সাইটে এসে মূলত কোন একটা কাজ করুক? *(এটা দিয়েই মূল বাটন আর পেজের ক্রম ঠিক হবে)*
>    **১) ফ্রি তে শুরু করুক · ২) ডেমো বুক করুক · ৩) ওয়েটলিস্টে নাম দিক (আমার সাজেশন, কারণ এখনো লঞ্চ হয়নি)**
> 2. কোনো ওয়েবসাইট আছে যেটার দেখতে ভালো লাগে? লিংক দিন, আর কী ভালো লাগে এক লাইনে বলুন। *(আমি শুধু "ফিল"টা নেব, কপি করব না)*
> 3. কতগুলো প্রশ্ন করব? **১) অল্প, বাকিটা তুমি ঠিক করো · ২) দরকারি প্রশ্নগুলো, ২–৩ ধাপে (সাজেশন) · ৩) বিস্তারিত**
