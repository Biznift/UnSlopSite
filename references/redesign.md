# Redesign (Mode B) and Review (Mode C)

## Three levels

| Level | Plain meaning | Words | Layout/visuals | Page list | Page addresses |
|---|---|---|---|---|---|
| **Refresh** | Same site, better look | Keep exactly | New styling, same section order | Keep | Keep |
| **Rebuild** (default) | Same content, new layout | Keep facts, light edits listed | New layout and order | Keep; add/merge only with approval | Keep; any change → redirect map |
| **Reimagine** | Start fresh from what the product is | Rewritten from product facts; claims stay true | All new | Proposed to the user | Redirect map for every old address |

## Keep/change matrix

K = keep exactly · I = improve, keep meaning · C = change freely · A = ask first

| Thing | Refresh | Rebuild | Reimagine | Find it in |
|---|---|---|---|---|
| Words / copy | K | I (list edits) | C (facts stay true) | pages, repo |
| Page list | K | K (+ additions) | C (proposal) | sitemap.xml, menu, routes |
| Page addresses (URLs) | K | K | A + redirect map | sitemap, links |
| Menu names/order | K | I | C | header HTML |
| Layout / sections | C | C | C | screenshots |
| Brand colours | K | K main colour, extend | A | computed styles, logo |
| Logo | K | K | K (never redraw) | header img/svg |
| Fonts | I | C | C | CSS (keep if a brand guide names them) |
| Real images/screenshots | K | K, replace weak ones | C | assets |
| Page titles + descriptions | K | I (flag changes) | I | `<title>`, meta |
| Forms + where they send | K | K | K (keep destination) | form action, scripts |
| Visitor tracking (analytics, pixels) | K | K | K | script tags |
| Tech setup / builder | K | K (ask before migrating) | A | repo, generator tag |
| Domain + hosting | K | K | K | (only if deploying) |
| Pricing + legal text | K exactly | K exactly | K exactly | pages. Never rewrite legal text |
| Logins, checkout, embeds | K | K | K | page |
| Languages | K | K | A | `lang`, menu |
| Blog / docs / changelog | K (restyle) | K (restyle) | K (restyle) | sitemap |
| Accessibility, speed, mobile | I | I | I | always improve |

**K items are never changed silently.** Propose ("I suggest renaming 'Solutions' to 'Product' because…") and wait for yes/no.

## Procedure

1. **Audit (read-only).** Run `node scripts/audit-site.mjs <url-or-folder> --out .unslopsite/audit`.
   It writes `site-audit.json` + `site-audit.md`: per page URL · title · description · H1 · canonical ·
   lang · forms and where they send · tracking scripts · images missing alt · OG image · favicon, plus
   site-wide colours, fonts, logo guess and social links. It also notes pages built by JavaScript.
   **No script?** Fetch the homepage and `sitemap.xml`, read the menu, and fill the same columns by hand.
   Treat extraction as a draft the user confirms. It usually gets most things, not all.
2. **Screenshots of the current site** at 1440 and 390 (`scripts/shoot.mjs`). Keep them for the before/after.
3. **Per page decide:** keep / update / merge / remove. Default **keep**. Duplicates are flagged, not deleted.
4. **Search traffic** (S12 yes or unknown): keep addresses. If any must change, write
   `REDIRECTS.csv` (old,new,status=301). Map each old page to its closest new page, never all to the homepage.
   Keep redirects for at least a year, and update internal links and the sitemap.
5. **Work on a copy** (new folder or git branch). The old site stays as it is until the user approves.
6. **Homepage first**, show it, then the rest.
7. **Compare before handing over** (`audit-site.mjs` on old and new, then diff the two JSON files): same pages and
   addresses (or redirects), same forms and destinations, same tracking IDs, titles/descriptions kept or
   changes listed, favicon + OG image + 404 present. Output **What changed / what stayed**.
8. **Never in the same step:** change domain, change host/builder, and change design. One at a time.

## Only a link, no code here
Common for non-coders. Ask where the site was made (M4 follow-up), then offer, in plain words:
1. **Builder site (Wix, Webflow, WordPress, Framer, Squarespace, Lovable, Bolt):** *recommended:* I design it here as a
   working preview, then give you click-by-click steps (or code to paste) to apply it in your builder. Your address, hosting,
   forms and tracking stay where they are.
2. **Move to a new coded site:** I rebuild it here with the same page addresses, text, forms and tracking. Moving hosts is a
   second change: do it after the design is approved, with the redirect map, and only you publish it.
3. **You have the files:** ask them to put the project in this folder (or connect the repo through the tool's own connect
   flow). Never ask for the builder or hosting password.
Read the live site with `audit-site.mjs` either way, so the rebuild keeps every page, form destination and tracking ID.

## "Ask only if" triggers
- Forms whose destination you can't see → "Where should messages from this form go?"
- A login/app area → redesign only the public marketing pages unless told otherwise.
- A site builder (Webflow, WordPress, Wix, Framer) → stay there unless they want to move. Changes may need to be made in the builder, so give click-by-click steps or code they can paste.
- Several languages → which one is primary.
- A brand guide → read it. Colours, fonts and logo become K.

## Existing thin reviews, ratings and testimonials (intake rule)
Old sites often have proof that is real but thin, e.g. "2 reviews, 5.0", "good", "very nice", or an unnamed quote.
- **Default: leave it out of the new home page**, and say so in the playback: "Your site shows 2 short reviews (5.0 from 2). They're real, but on a home page they look thin. I'll leave them out for now. Keep them?" Options: **Leave out (recommended) · Keep on a separate page · Keep as is**.
- **Keep it** if there are ≥ 3 reviews with a name or source, or a review is specific (it says what changed). Show the source and date, and never round "5.0 from 2" up to "5-star rated".
- **Never** rewrite, extend, translate into stronger claims or combine reviews. Historical numbers ("700+ orders") only with a date or "as of", and only if the owner confirms they are current.
- Record the decision in BRIEF.md → "Content decisions".

## What changed / what stayed (template)

```
Kept the same: 7 pages and their addresses · your text (3 small edits listed below) · logo and blue ·
contact form (still sends to you@…) · Google Analytics G-XXXX
Changed: layout of every page · fonts · new product screenshot on the homepage · mobile menu
Edited text: "Solutions" → "Product" in the menu (you approved)
Still needed: [[CONFIRM]] items: 2 (see list)
```

---

## Review mode (Mode C): audit only, change nothing

1. Audit + screenshots (1440, 390) + `node scripts/lint-slop.mjs <url>`.
2. Look at the screenshots yourself. Score with `evals/rubric.md` (*AI-look* 0–10, lower is better; *Quality* 0–10).
3. Report in plain language, in the user's language:

```
## Quick verdict (2 lines)
## What already works (3 bullets, be specific)
## Top 5 fixes, biggest impact first
   1. Problem (what a visitor feels) → Fix (plain words) → Effort: small/medium/large
## AI-look signals found (from lint + your eyes; explain each in plain words)
## Basics check: phone layout · speed hints · Google basics · accessibility basics (pass/fix)
## My suggestion: Refresh / Rebuild / Reimagine, and why
```
4. Offer: "Want me to do this as a redesign? I'll work on a copy." Don't change any files in this mode.
Lint flags are signals, not proof. Well-designed sites trip some of them too. Never call a site
"AI-made" as a fact; say "has patterns common in AI-generated sites".
