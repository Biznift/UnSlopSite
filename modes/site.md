# Site mode: a multi-page website (v4.0)

For: a business that needs more than one page: clinics, restaurants, shops, law and accounting firms, schools,
nonprofits, agencies, SaaS with pricing/docs/security pages. Build routes here by itself when Discovery's page list has
more than one page, or when the client says "full website", "with pages", "সম্পূর্ণ ওয়েবসাইট".
Run `modes/discover.md` first if there is no `RESEARCH.md`. Then follow `modes/build.md` Steps 4–7 for the look, the
hero-first build and the critique loop, with the additions below.
Load: `references/discovery.md` §5 · `inferred-requirements.md` · `seo-copy.md` · `a11y-perf-seo.md` · `page-anatomy.md`.

## 1. Information architecture (from RESEARCH.md)
- Sitemap ≤ 3 levels; nav ≤ 7 items in the visitor's words; the primary action in the nav on every page.
- One **job per page** (a treatment page explains and books that treatment; the doctors page builds trust in people).
- URLs in plain words; one H1 per page that matches the page's search phrase; breadcrumbs from level 2 down.
- Footer as a working index: hours, address, phone, WhatsApp, key pages, legal links, registration numbers.
- Internal links hub-and-spoke: home → hubs (treatments, doctors) → spokes (each treatment) → back to booking.

## 2. Page types: shared shell, different bodies
- Build a **shell** once: tokens, nav, footer, buttons, form fields, the motif, page header pattern. Every page uses it.
- Give each page type its own composition: home (story + proof + action), hub (scan and choose: a list or table, not
  cards of icons), detail (explain → steps → price → FAQ → book), people (faces, credentials, schedules), contact
  (map, hours, routes, form), legal (readable long-form, a contents list, last-updated date), 404 (a way back + contact).
- `direction.md` §7 applies per page and across pages: a visitor clicking through should feel one brand, not one template.

## 3. Content model
Facts that repeat (hours, prices, doctors, addresses, phone) live in one place: a data block in the page script, a JSON
file, or the CMS. Every page reads from it, so a change happens once (`product-truth.md`). Mark unknown facts with
`[[CONFIRM]]` in that one place.

## 4. SEO and structured data per page
Title, meta description, canonical, OG per page · JSON-LD per page type (LocalBusiness subtype on home and contact;
Service/MedicalProcedure on detail pages only when the content is on the page; FAQPage only for visible FAQs;
BreadcrumbList on level 2+) · `sitemap.xml` and `robots.txt` · `hreflang` pairs for bilingual pages.

## 5. Build order and checks
1. Shell + home hero → hero review (`self-critique.md`). 2. Home → critique loop. 3. One page of each other type →
   screenshot and critique each type once. 4. The remaining pages from those patterns. 5. Link check: every nav and
   footer link resolves; no orphan page.
Run `lint-slop.mjs` on one page of every type (pass the file, e.g. `treatments/root-canal.html`; a folder means its
`index.html`) and `shoot.mjs` with all page paths at once (it takes several targets). The gate in
SKILL.md §3 applies to the home page and to every page type.

## 6. Hand-over additions
The sitemap, the page list with each page's job and search phrase, where the shared facts live and how to change them,
and the client checklist from `RESEARCH.md` §Requirements with what is still `[[CONFIRM]]`.
