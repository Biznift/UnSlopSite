# Floor: accessibility, speed, search & sharing + launch checklist

These are not optional extras. Build them in; don't ask the user about them (they're in the INFER list).

## Accessibility (aim: WCAG 2.2 AA basics)
- One `<h1>` per page; headings in order (h2 → h3), no skipping for looks.
- Landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`; a "Skip to content" link.
- Text contrast ≥ 4.5:1 (large text ≥ 3:1); meaningful icons/borders ≥ 3:1.
- **Visible keyboard focus** on every link/button/input (`:focus-visible` outline, never `outline: none` alone).
- Everything works with the keyboard (menu, accordion, tabs, modal: Esc closes, focus returns).
- Real `<button>` for actions, `<a href>` for navigation. No clickable `<div>`s.
- Every input has a `<label>`; errors say what's wrong and how to fix it, next to the field.
- Images: useful alt text, or `alt=""` if decorative. Icon-only buttons get `aria-label`.
- Tap targets ≥ 44×44px on phones (WCAG minimum is 24×24; 44 is the comfortable target).
- `prefers-reduced-motion` respected; looping motion has a pause control (`motion.md`).
- `lang` on `<html>` (and on blocks in another language).
- Don't rely on colour alone (status needs text or an icon too).
- Video: captions; audio: transcript.

## Speed: Core Web Vitals budgets
Google's "good" bar is **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**, measured at the 75th percentile of real visits, mobile
and desktop separately (web.dev/articles/vitals). Build to these tighter lab budgets on a phone profile:
| Metric | Target | Fail |
|---|---|---|
| LCP | ≤ 2.0 s | > 2.5 s |
| INP / interaction | ≤ 150 ms | > 200 ms |
| CLS | ≤ 0.05 | > 0.1 |
| Home transfer (first load, excluding lazy video) | ≤ 500 KB | > 1 MB |
| JS gzipped (first load) | ≤ 100 KB | > 200 KB |
| JS on a static marketing page (no app shell) | ≤ 30 KB | > 100 KB |
| CSS (first load) | ≤ 60 KB | > 120 KB |
| Third-party hosts on first load | ≤ 3 | > 6 |
| Decorative WebGL / video contexts | ≤ 1, after LCP | > 1 |
| Fonts | ≤ 2 families, ≤ 4 files, ≤ 100 KB | — |
| Hero image | ≤ 150 KB AVIF/WebP | — |
| Each feature demo | ≤ 25 KB, ≤ 300 nodes (`feature-demos.md`) | — |
Even top SaaS homepages miss these sometimes, so treat the budget as a gate, not a given.
The page-weight rows are this skill's house rules, not Google numbers; only LCP/INP/CLS come from web.dev.
**v2.0:** `lint-slop.mjs` measures lab LCP, CLS, transfer size, JS, CSS, font files and third-party hosts on the desktop
run and flags `lcp-slow`, `cls-high`, `page-weight`, `js-weight`, `font-files`, `third-party`. Sizes need http(s); a
`file://` page reports no weights. Lab numbers on your machine are a smoke test: confirm with PageSpeed Insights
(field p75) before you claim a page is fast. Lab tools can't measure INP; use Total Blocking Time as the proxy.
- **LCP:** the LCP element is the H1 text or one hero image that's in the HTML. The hero image gets `fetchpriority="high"` and is never lazy; `preload` it if it's a CSS background. Use AVIF/WebP with `srcset`/`sizes`, inline the critical CSS, and keep render-blocking third-party scripts out of `<head>`. Don't fade the H1 in from opacity 0. No preloader.
- **INP:** keep main-thread tasks < 50 ms. `defer`/`type=module` all JS. Idle-import heavy extras (⌘K, carousels, chat widgets). No scroll listeners; use IntersectionObserver or CSS scroll-driven animations. Minimise third-party tags (chat, heatmaps, social embeds). Keep landing-page DOM under ~1,500 nodes. Press states are instant CSS `:active`.
- **CLS:** `width`/`height` or `aspect-ratio` on every image, video, iframe and demo container. Reserve space for cookie and announcement bars. Use font fallback metrics (`size-adjust`) or `font-display: optional` for display fonts. Never insert content above content after load.
- **Fonts:** self-host WOFF2 and subset (Latin + Bengali as needed; Bengali fonts are large). Preload only the 1–2 above-the-fold files. `font-display: swap` for body text. Variable fonts cut the file count.
- **Media:** `loading="lazy"` + `decoding="async"` below the fold only. Video gets `preload="none"`, a poster, `muted playsinline`, starts when visible and has captions. Prefer DOM demos to video. Compress SVGs; no 4K background videos on phones.
- **Caching:** long-cache hashed assets. Keep the page bfcache-friendly (no `unload` handlers).

### Motion that doesn't cost speed
- Animate `transform`/`opacity` only. Use big `blur()`/`backdrop-filter` rarely and on small areas.
- CSS transitions/animations and `animation-timeline: view()` (inside `@supports` + `prefers-reduced-motion: no-preference`) beat JS scroll handlers.
- Pause loops off-screen and in hidden tabs; at most one looping demo in view.
- WebGL/canvas/Lottie/Rive: code-split, load after LCP, skip on reduced motion, `saveData` or low-power devices.
- `will-change` only while the animation runs. No entry motion on the H1, or ≤ 400 ms total.

## Search and sharing (every page)
```html
<html lang="en">
<title>Brand – what it is for whom (≤ ~60 chars)</title>
<meta name="description" content="What + for whom + one differentiator, 120–160 chars, unique per page.">
<link rel="canonical" href="https://example.com/page">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:title" content="…"><meta property="og:description" content="…">
<meta property="og:image" content="https://example.com/og/page.png"><meta property="og:image:alt" content="…">
<meta property="og:url" content="https://example.com/page"><meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
```
**SEO copy** (search intent per page type, keyword placement without stuffing, page templates, scaled-content and
doorway warnings): `seo-copy.md`. This section is the markup.

**Titles and descriptions**
- **Home:** `Brand – category/value` ("Linear – The system for product development") or `Search phrase | Brand` when the category query is the goal ("Free screen recorder for Mac and PC | Loom").
- **Inner pages:** `Topic – Brand` ("Pricing – Linear").
- **Founder:** `Name — what they build` (name the products, not "Technology Enthusiast").
- Title and H1 agree in intent; Google may rewrite titles that don't match the page.
- Descriptions are unique per page and written from that page's copy. Never "Welcome to…" and no template text. The lint flags titles over 65 chars and descriptions outside 50–170.

**Structured data (JSON-LD, one `@graph` per page, only what's visible and true)**
| Type | Where | Rule |
|---|---|---|
| `Organization` | home | name, url, logo (≥ 112 px, crawlable), `sameAs` (real profiles) |
| `WebSite` | home | name (+ alternateName) for the site name in results; no SearchAction (the sitelinks search box is retired) |
| `SoftwareApplication` / `WebApplication` / `MobileApplication` | product or pricing page | `name`, `offers.price` (0 if free), `applicationCategory`, `operatingSystem`. Google's rich result also needs a **real** `aggregateRating` or `review`. **Never invent a rating.** Without one, the markup is still fine, just no stars |
| `ProfilePage` + `Person` | founder home/about | name, jobTitle, image, url, `sameAs`, `founder`/`worksFor` → the products' Organizations |
| `BreadcrumbList` | docs, blog, nested pages | mirrors the visible breadcrumbs |
| `BlogPosting` | posts | headline, dates, author → Person |
| `FAQPage` | visible FAQ only | **FAQ rich results stopped appearing in Google on 2026-05-07** (HowTo went in 2023). Harmless valid schema; never pitch it as an SEO win |
Validate with Google's Rich Results Test and validator.schema.org. The lint flags pages with no JSON-LD, and any rating to double-check.

**OG images:** 1200×630, < ~300 KB, text ≥ 60 px, one per page. Generate at build time (template + title + brand + small product visual). Bangla pages need a Bangla font in the generator. No logo yet? Make a text wordmark, an SVG favicon (first letter on the brand colour) and the OG image from wordmark + one-liner, and mark all three *temporary* in BRIEF.md.

**Crawling**
- `sitemap.xml` lists the canonical URLs with `lastmod` and is referenced in `robots.txt`.
- `robots.txt` allows public pages and disallows app/admin/account. Never block CSS/JS.
- One canonical URL per page (https, one host, one trailing-slash style). 404 page.
- Internal links are real `<a href>` with descriptive anchor text. Footer links go to pricing, compare, use cases, docs and changelog. Important pages are ≤ 3 clicks from home.
- Marketing pages are SSR/SSG with the key text in HTML. Demo mocks are `aria-hidden`, so the surrounding headings and body carry the meaning and keywords.

**Pages that earn search traffic (SaaS)**
- **Comparison / alternatives:** e.g. plausible.io/vs-google-analytics, linear.app/compare/jira, dub.co/compare/bitly. Use an honest dated table, say where the competitor is better, and give the migration path, the pricing difference and an FAQ.
- **Use-case or audience pages:** unique examples per audience, not find-and-replace.
- **Integration pages:** what it does, setup steps, screenshots.
- **Free mini-tools and templates.** The docs, dated changelog (RSS) and expert blog count too.
- **Programmatic-SEO caution:** Google treats mass pages made mainly to rank, with little unique value, as scaled-content abuse. Publish a templated page only if it has unique data and a useful first paragraph. Start with ≤ 20 hand-checked pages.

**AI search (AI Overviews, ChatGPT, Perplexity)**
- Google says normal SEO is enough: no special schema, files or "chunking" (developers.google.com/search/docs/appearance/ai-features).
- What helps answers cite you:
  - a plain one-sentence definition of the product on home and about ("X is a … for …")
  - comparison and FAQ text in HTML
  - the same name and description across the site, GitHub, X, LinkedIn and directories (`sameAs`)
  - real third-party reviews and author pages
- **`/llms.txt` is optional and cheap.** Google ignores it, but most top SaaS sites serve one for AI tools and coding agents. Format (llmstxt.org): `# Name`, a `> one-line summary`, then markdown links to key pages/docs. Present it as "for AI tools and agents, not a Google ranking factor".
- Never: hidden text for bots, fake reviews or mentions, keyword lists.

**Two languages:** separate URLs (`/bn/…`), reciprocal `hreflang` (`bn`, `en`, `x-default`) on each, translated title, meta and OG.
**Redesign:** keep URLs, titles and descriptions unless changes were approved; redirect map (301) for any moved page.

## Legal and trust basics
Privacy + Terms (drafts, "have a lawyer review"), Cookies page + consent banner if using tracking cookies, contact route,
company name in the footer. No compliance claims (GDPR, SOC 2, HIPAA) unless the user confirmed them.

---

## Launch checklist (hand this to the user, in their language)

**Content**
- [ ] No `[[CONFIRM: …]]` placeholders left (lint shows them). No lorem ipsum, no template text.
- [ ] Every number, logo, quote and claim is real and approved.
- [ ] Prices, legal name, contact email correct. Legal pages reviewed.

**Works everywhere**
- [ ] Checked on a real phone and a laptop. Every button and link goes somewhere real.
- [ ] Forms send to the right place (send yourself a test).
- [ ] Main button goes to the real sign-up / waitlist / booking.

**Search and sharing**
- [ ] Each page has its own title + description. Favicon shows in the tab.
- [ ] Paste the link into WhatsApp/LinkedIn (or a social preview checker) and the preview image looks right.
- [ ] `sitemap.xml`, `robots.txt` present; any "noindex" used during building is removed.
- [ ] Structured data validates (Rich Results Test); no invented ratings; `/llms.txt` added if wanted.
- [ ] Speed: PageSpeed Insights on mobile shows LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (or a fix list).
- [ ] Redesign: old addresses still work or redirect to the right new page.

**Tracking and privacy**
- [ ] Analytics installed (or deliberately none); redesign: same tracking IDs still firing.
- [ ] Cookie banner (if tracking) doesn't cover the headline or button; "Reject" works.

**After it's live** (you do these)
- [ ] Domain + HTTPS (padlock) working.
- [ ] Submit the sitemap in Google Search Console (optional but useful).
- [ ] Watch for errors and broken links for the first two weeks.
- [ ] Monthly: speed, Search Console, broken links, freshness (/now, build log, product status). Ask the agent for the monthly check.
