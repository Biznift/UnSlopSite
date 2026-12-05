# Redesign mode: same business, a site that looks made for it

For: a URL or existing site files + "redesign / rebuild / refresh / modernise / make it professional / less AI-made".
Load: `references/redesign.md` (levels, keep/change matrix, builder sites, redirects) · `references/hand-made.md` · then Build mode's Steps 4–6
(`modes/build.md`) with the old site as the material.

## 1. Read the old site (change nothing)
1. `node scripts/audit-report.mjs <url-or-folder>` → `.unslopsite/audit/AUDIT.md` + screenshots (or Audit mode by hand).
   `node scripts/audit-site.mjs <url-or-folder>` → every page, title, description, H1, form and destination, tracking ID.
2. **Record the wiring:** `node scripts/kept.mjs --before <folder-or-url>` → `.unslopsite/kept-before.json`
   (links, forms, field names, handlers, test hooks, scripts, tracking IDs; titles, headings, ids, images).
3. Look at the screenshots **before** reading the lint, then write the read in four lines: what the site is for (audience,
   one action) · what works and stays (at least one thing) · what reads as generated (worst tells) · what is broken.

## 2. Choose the level (default Rebuild)
| Level | Keeps | Changes | When |
|---|---|---|---|
| **Polish** | look and layout | only the tells, contrast, states | "keep our look", "just fix what looks AI" → `modes/polish.md` |
| **Refresh** | layout, words | colour, type, spacing, surfaces, motion | "keep the layout", "reskin" |
| **Rebuild** (default) | words, pages, URLs, wiring, brand | layout, composition, visuals | "redesign", "make it professional" |
| **Reimagine** | facts, wiring, brand | structure and copy from product facts | "start fresh", positioning is wrong |
Levels never blend: a Refresh that finds the concept wrong says so and recommends Rebuild.
A brand is kept (logo, a named colour or face). A framework default (stock indigo, Inter as the display face) is not a brand.

## 3. Ask once (skip what the request already answers)
*"Before I redesign, three things: 1. What must stay (brand, a section, a page)? 2. What feels wrong, in your words, and
the feeling you want instead? 3. Anything new to show: screenshots, photos, numbers, a quote? Or say 'go ahead'."*

## 4. Rebuild on a copy
- New folder or git branch; the live site is untouched. In a git project start from a clean tree (ask the user to commit;
  never do it for them). Name the files you will edit/create/delete first; delete nothing without approval.
- Rebuild/Reimagine with no fixed brand look: 2–3 hero directions shown with `compare.mjs` first (`hand-made.md` §8).
- Direction (`direction.md`): the old look is evidence and an anti-reference. The default twin includes *"the old page with
  newer fonts"*. Then Build mode Steps 4–6: hero first, cold hero review, critique loop.
- **Keep the wiring:** edit markup inside the component that owns it; never rename a `name`, `id`, `href`, `data-testid`
  or handler a script reads. Copy that fails a copy check is tightened from facts already on the page; list every changed
  line (before → after). Legal, pricing and consent text are never reworded.

## 5. Prove nothing was lost
- `node scripts/kept.mjs --after <new-folder>` must pass. Anything dropped on purpose goes in `.unslopsite/dropped.json`
  with the owner's reason and in the hand-over.
- `audit-site.mjs --compare old.json new.json` → *What changed / what stayed* (`references/redesign.md`).
- Before/after side by side at 1440 and 390: `node scripts/compare.mjs <old> <new> --labels "Before,After"` → `.unslopsite/compare/compare.html`.
- The web floor must be clean on the new site even if the old one failed it (`lint-slop` WEB FLOOR line): a redesign that keeps a
  clickable `div` or a label-less form has not finished. Fix inside the owning component without renaming what scripts read.
- The fresh reviewer also answers: **what did the old page do better?** Anything a visitor could do or find before that is
  harder now gets fixed or listed.
- The project's own build, type check and tests still pass. Redirect map if any address changed.

## 6. Hand over
SKILL.md §4 + *What changed / what stayed*, the changed-lines list, the kept check result, the before/after images and the
redirect map. Builder sites (Wix, Webflow, WordPress, Framer, Lovable): click-by-click steps or code to paste.
