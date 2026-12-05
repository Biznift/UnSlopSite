# SEO copy (v2.0): intent, keyword placement without stuffing, page templates

Pair with `a11y-perf-seo.md` (markup, schema, crawling) and `copy.md` (voice, proof). **Last reviewed: 2026-11-30**
against Google's own docs: title links (updated 2025-12-10), creating helpful content, using gen-AI content (updated
2026-10-01) and spam policies (updated 2026-11-23), all on developers.google.com/search/docs.

## 1. One page, one intent, one primary query
- Before writing a page, write its **primary query** (the words a buyer types) and its **intent**: know (learn),
  compare (choose), do (sign up, buy, download), go (find the brand).
- **No two pages target the same query.** If two pages compete, merge them or split the intent.
- Get the query from the buyer's words (`copy.md` §2), Search Console, competitor titles, autocomplete and "People also
  ask". Never invent search volumes; say "no data, chosen from the buyer's words" if there is none.

## 2. Where the query goes (once each, in natural words)
| Place | Rule |
|---|---|
| `<title>` | Query or category near the front, brand concise with a delimiter ("Pricing – Brand"). ≤ ~60 chars. Google: avoid vague titles like "Home", "Avoid keyword stuffing", avoid repeated or boilerplate titles |
| H1 | Same intent as the title, in the buyer's words; Google may use the H1 as the title link if they disagree |
| First 100 words | The query or its plain synonym, inside a real sentence about what the page offers |
| URL | Short, lower-case, the noun (`/pricing`, `/invoice-templates`, `/vs/quickbooks`) |
| Meta description | What + for whom + one differentiator, from this page's copy, 120–160 chars. Not a keyword list |
| One or two H2s | A variant or a question the buyer asks |
| Image alt | Describes the image; contains the noun only if the image shows it |
| Internal links | Descriptive anchors ("compare plans", not "click here") from related pages |

**Stuffing test:** read the paragraph aloud. If the query appears more than about once per 100 words, or a sentence
exists only to hold it, cut it. Write for the person; Google's helpful-content questions include "Is the content produced
well, or does it appear sloppy or hastily produced?" There is no keyword density target.

## 3. Intent by page type (practice, not a Google rule)
| Page | Typical query shape | The page must answer |
|---|---|---|
| Home | brand; "[category] for [audience]" | What it is, for whom, proof, next step |
| Feature | "[job] software / tool" | How the job gets done, with the product shown |
| Use case / audience | "[tool] for [audience]" | This audience's specific situation and examples (not find-and-replace) |
| Comparison | "X vs Y", "X alternative" | Honest dated table, where the other is better, migration path, price difference |
| Pricing | "[brand] pricing", "[category] cost" | Prices, what's included, limits, FAQ on billing |
| Integration | "[brand] [tool] integration" | What syncs, setup steps, screenshots |
| Blog / guide | questions ("how to…") | The answer first, then depth from real experience |
| Founder / about | person's name, "[name] [product]" | Who, what they build, proof, contact |

## 4. Page templates (fill with facts; skip a block that has none)
**Feature page:** H1 = outcome + noun → sub (how) → product visual doing the job → 3 steps → 1 proof next to the claim →
limits ("not yet on Android") → FAQ (3–5 objections) → CTA.

**Comparison page (`/vs/x`):** H1 "Brand vs X: [the real difference]" → 2-sentence verdict, including who should pick X →
dated table (price, key features, limits; source links) → migration steps → FAQ → CTA. Update the date when facts change.

**Use-case page:** H1 "[Job] for [audience]" → their day in one scene → 3 workflows with their own examples → audience-
specific proof or `[[CONFIRM]]` → CTA. Each use-case page needs examples no other page has.

**Blog post:** answer-first paragraph (the direct answer in 2–3 sentences) → steps or analysis from real experience →
original data or screenshots → author box (real person, real credentials) → date and update date.

## 5. Scaled content and doorway pages (hard rule)
Google's spam policies list **scaled content abuse** (many pages made mainly to rank, with little added value,
however they're produced) and **doorway abuse** (for example city or region pages that funnel to one page, and
"substantially similar pages"). The gen-AI guidance says generating many pages without added value may violate
the scaled-content policy, and to fact-check AI output, including titles, meta descriptions, structured data and alt text.
So:
- Never generate city × service or tool × audience grids unless each page has unique, useful facts.
- Start with ≤ 20 hand-checked pages; each passes the "only this page says this" test.
- Fact-check every generated title, meta description, alt text and JSON-LD value before launch.

## 6. Trust signals (E-E-A-T in plain terms)
Google's helpful-content doc asks Who made it (a visible author or company), How (say how you tested or what data you
used, and whether automation helped), and Why (to help people, not to rank). On a SaaS site that means: a real about
page, named authors on posts, dated changelog, real contact route, and claims with sources.

## 7. AI answer engines (extractability)
- A plain one-sentence definition on home and about: "Brand is a [category] for [audience] that [does X]."
- Question-shaped H2s where the buyer asks questions, with the answer in the first sentence after them. A 40–60-word
  answer passage is a **heuristic only**; marketingskills notes "no study has measured an optimum".
- Comparisons as HTML tables; stats with a date and a source.
- Google says normal SEO is enough for its AI features; GEO benchmark uplifts (Princeton, KDD 2024) are not targets.
- **Answer first (v3.1):** on any page that answers a question (pricing, comparison, how-to, about), the first ~40 words
  hold the direct answer; preamble goes. Every product claim names a mechanism or a number from the owner's facts, or it
  becomes `[[CONFIRM: …]]` (idea from unslop-seo, MIT, rewritten).
- **Comparison blocks** have the same shape each (verdict · best for · trade-off · price as shown, dated).
- **`llms.txt` is optional.** It may help some tools find curated pages; it is not evidence of ranking or citation, and
  we never promise AI visibility from it (addyosmani/web-quality-skills makes the same point).
- **Agent-readable page:** real links and buttons with names, labelled forms, headings in order. Assistants that browse
  read the same accessibility tree screen readers do, so the web floor (`hand-made.md` §2) is also AI readability.

## 8. Bangla and two-language pages
Title, H1 and description in the page's language and script (Google's title-link doc); write the query the way
Bangladeshi buyers type it, which is often mixed (e.g. "ইনভয়েস software"). Check both versions in Search Console.
