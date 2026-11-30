# Typography (Latin + Bangla)

## Rules
- **Two families max** (display + body), plus a mono **only** for code, commands, versions.
- **Pick with intent**, from the concept. A plain, well-set sans is fine. "Inter everywhere at one weight" is the lazy version.
  Inter by itself is *not* a tell (benchmarks use it). Using it with no hierarchy is.
- **Scale:** one modular scale. Good default: 1.25 (major third) for marketing pages. Body 16–18px (17–19px for long reads).
- **H1:** ≤12 words, size via `clamp()`, e.g. `clamp(2.25rem, 5vw + 1rem, 4.5rem)`. Line-height 1.05–1.15 for big Latin headings.
- **Body:** line-height 1.5–1.65; 60–75 characters per line (`max-width: 65ch`).
- **Weights:** 2–3 per family. Use weight and size for hierarchy, not colour alone.
- **Case:** sentence case for headings and buttons. Tiny uppercase letter-spaced labels: 0–2 per page.
- **Numbers:** `font-variant-numeric: tabular-nums` in tables, pricing, stats.
- **No faux styles:** `font-synthesis: none;` to avoid fake bold/italic.
- **Loading:** self-host or use the provider's `display=swap`; preload only the 1–2 files used above the fold; subset when possible.

## Choosing a face (v2.0: criteria, not a menu)

v1.x listed "observed working pairings". Several of them (Instrument Serif, Fraunces, Bricolage Grotesque, Geist,
DM Sans, Sora, Space Grotesk) are now the fonts reviewers name when they call a site generated (Krebs, Gesso
`overused-font-stack`, Slop Patterns A2; The Same Page found Inter as the body face on 23% of 2026 Show HN pages).
A shared menu becomes the next default, so v2 picks by criteria and records the reason:

1. **Brand first.** If the brand has a typeface, use it. Ask for the file or the name in intake.
2. **Vernacular of the subject.** What type does this world already use? Shipping labels, lab reports, transit
   signage, newspapers, receipts, code editors, school books, shop signs in Dhaka. Pick a face with that voice.
3. **Job of each role.** Display: character at large sizes. Body: x-height, open counters, 2–3 weights, good at 16–18px.
   Mono: only for code and data.
4. **Script coverage.** Every language on the site (Bangla, accents, ₹/৳/€), and the digits you will show.
5. **Licence and weight.** Free for web use, variable or ≤ 4 files total, subsettable.
6. **History check.** Not the display face of the previous project (`.unslopsite/history.json`, `direction.md` §4a).
7. **Write it down** in DESIGN.md: "Display: X because [vernacular/brand reason]. Body: Y because [job]."

A face from the flagged list is fine when a written reason exists (brand font, real fit); the lint reports it as a
CAP-tier `templated-font` note so you look twice. Inter or the system stack is a good body face; "Inter for
everything at one weight" is the lazy version (`inter-everything`). Don't let a serif or italic accent word in
the H1 become automatic: that is the second-wave default.

## Bangla (বাংলা)

**Fonts on Google Fonts with Bengali support** (checked 2026-11): Hind Siliguri · Noto Sans Bengali ·
Noto Serif Bengali · Anek Bangla · Tiro Bangla · Baloo Da 2 · Atma · Galada · Alkatra · Mina (+ Google Sans).
- **Body/UI:** Hind Siliguri, Noto Sans Bengali, Anek Bangla (has widths/weights, good for headings too).
- **Editorial/serif:** Tiro Bangla, Noto Serif Bengali.
- **Display/playful only:** Baloo Da 2, Galada, Atma, Alkatra, Mina. Never for body text.
- Local foundry fonts (e.g. SolaimanLipi, Kalpurush) are common in Bangladesh, but check the licence before web use.

**Rules**
1. `<html lang="bn">` (or `lang="bn"` on Bangla blocks in an English page). It helps fonts, screen readers and search.
2. **Line-height 1.7–1.9 for body**, ~1.3–1.4 for headings. Bangla has tall marks above and below (মাত্রা, কার, ফলা). Tight leading clips them.
3. **Size up** Bangla ~1–2px vs Latin at the same role (Bangla looks smaller), or use `size-adjust` in `@font-face`.
4. **No letter-spacing and no uppercase-label styling on Bangla.** Letter-spacing can break joined letters (যুক্তাক্ষর), and Bangla has no capitals, so tracked "eyebrow" labels look broken.
5. **No italics.** Bangla fonts have none; the browser fakes a slant. Use weight or colour for emphasis.
6. **Check conjuncts render** in the screenshot: ক্ষ, ত্র, ন্দ্র, স্ত্র, র্য. If they appear as separate pieces, the Bangla font isn't loading. Fix the font stack.
7. **Font stack by language**, so Latin words inside Bangla text still look good:
   ```css
   :root { --font-body: "Inter", system-ui, sans-serif; }
   :lang(bn) { --font-body: "Hind Siliguri", "Noto Sans Bengali", "Inter", system-ui, sans-serif; }
   body { font-family: var(--font-body); }
   :lang(bn) body, body:lang(bn) { line-height: 1.8; letter-spacing: 0; }
   ```
8. **Pair** the Bangla face with a Latin face of similar weight and x-height (Hind Siliguri ↔ Hind/Inter; Anek Bangla ↔ Anek Latin; Tiro Bangla ↔ a serif).
9. **Numbers:** pick Bangla digits (০১২৩) or Latin digits (0123) per site and stay consistent. Prices: `৳` before the amount (৳৯৯৯ or ৳999).
10. **Line length:** Bangla words are often longer; allow buttons to wrap and test at 390px.
11. **Write natively.** Simple, spoken-style Bangla; keep English product words people actually use (লগইন, ড্যাশবোর্ড, API). No word-for-word machine translation.
12. Translate the `<title>`, meta description, OG text, form errors, and legal pages too, not just the hero.

## Two-language sites
- Language switch in the nav (text label "বাংলা / English", not flags).
- Separate addresses per language (`/` and `/bn/`) and `hreflang` links (see `a11y-perf-seo.md`).
- Check both languages in screenshots. Bangla is usually the one that breaks.
