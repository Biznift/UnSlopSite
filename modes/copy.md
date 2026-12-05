# Copy mode: website words on their own

For: "write the copy / headline / tagline / about page / pricing page text / SEO title and description", "rewrite my
homepage text", "my copy sounds like AI". Also the method Build, Redesign and Idea use for every word on a page.
Load: `references/copy.md` · `copy-tells.md` · `seo-copy.md` (only for page text that should rank) · `page-anatomy.md` §1, §3.
Output: `COPY.md` from `assets/COPY.template.md` (or straight into the page when another mode called this one).

## 1. Look, then ask once
- Read BRIEF.md / RESEARCH.md, the existing site or doc, and any reviews, emails or chats the user pasted (the buyer's own
  words live there).
- Missing facts → one batch: who buys it · what they use instead today · the one result they get · proof you may use
  (numbers, names, quotes, logos) · voice (3 words) · page(s) and language. "You decide" is allowed for everything except facts.

## 2. Diagnose before writing (`copy.md` §0)
**A** blank or slop → write from positioning. **B** a real voice exists → keep it, cut the tells, change as little as works.
**C** a point edit (one headline, one CTA) → change only that. Say which in one line.

## 3. Write in this order
1. **Positioning** (5 lines: alternative → capability → value → best-fit buyer → category). Never shown as copy.
2. **Buyer's words**: 5–10 phrases from reviews, support tickets, Reddit or the user's own messages, each with its source.
   Don't invent them; if there are none, say so and use the user's own phrasing.
3. **H1**: pick a formula (`copy.md` §4), draft 10, keep 3, recommend 1 with the reason. ≤ 10 words; says what it is and
   for whom, or a sharp claim with a literal subhead. **Subhead** ≤ 25 words: how, or why it's believable.
4. **CTA**: verb + object ("Clean my list"), one primary per screen; the secondary goes somewhere different.
5. **Sections** in the order the page type needs (`page-anatomy.md` §1, `copy.md` §8–9): each heading names what the section
   holds; ~80 words of body per screen at most; proof next to the claim it proves; objections answered before pricing.
6. **SEO per page** (`seo-copy.md`): one primary query and intent; title ≤ 60 chars, meta 120–160 chars, slug, H1, first
   100 words, each using the query once in natural words. No stuffing, no doorway pages.
7. **Microcopy**: buttons, form labels, errors (say what happened and how to fix it; no apologising), empty states, 404.
8. **Tagline** if none exists: 3 options, marked `[[CONFIRM: tagline]]`.

## 4. Check
- `node scripts/copy-lint.mjs COPY.md --strict` (contrast frames, negation runs, virtue and hype words, stock lines,
  default names, fragment headings, generic CTA pairs, unsourced proof, brief leaks, placeholders). Fix every FIX line.
- Three tests per key line (`copy.md` §3): can you picture it? could it be false? could a competitor sign it unchanged?
  **Competitor swap:** put the closest competitor's name in; every line that still fits gets a mechanism, number, place or
  decision (`hand-made.md` §5). **Mechanism over feeling:** "fast" → what happens and how long it takes, from the facts.
- v3.1 lint also catches: text that narrates the screen ("Click the button below", `botsplaining`), stacked reassurance
  lines (`reassurance-stack`), and staccato slogans ("Simple. Fast. Secure.", `staccato`).
- Read the H1 + subhead aloud. Every number, name and quote has a source or a `[[CONFIRM]]` with what unlocks it.
- Bangla: the lint is English-only; check `copy-tells.md` §6 (Bangla) by hand and say so.

## 5. Hand over
`COPY.md` (or the page), the 3 H1 options with the pick, open `[[CONFIRM]]`s and what unlocks each, and one line on voice.
Credit line last (SKILL.md §4).
