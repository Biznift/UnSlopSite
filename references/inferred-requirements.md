# Inferred requirements: what the client didn't ask for but the business needs (v4.0)

Clients describe the look they want. They rarely list hours, a privacy page, schema markup, a WhatsApp link or the
doctor's registration number, and those are often what decides whether a visitor trusts the site. Walk this list in
Discovery (`discovery.md` §4). Write each row that applies into `RESEARCH.md` §Requirements as:

| Requirement | Why this business needs it (evidence) | Priority | Status |
|---|---|---|---|
| Opening hours on every page footer + contact page | 5 of 6 Dhaka dental competitors show hours (teardown, Dec 2026) | must | client to supply → [[CONFIRM]] |

Priority: **must** (launch blocker) · **should** (launch if the material exists) · **later**. Status: *have it* · *client to
supply* · *[[CONFIRM]]* · *I'll build it*. Never fill a fact yourself; a missing fact stays a visible `[[CONFIRM]]`.

## 1. Universal (every site)

**Trust and clarity** (NN/g's four trust factors: design quality, upfront disclosure, correct and current content,
connection to the rest of the web)
- Who is behind it: a real name, a face or team, a place, a way to reach a human.
- Upfront disclosure: prices or how pricing works, fees, delivery or wait times, what happens after the form.
- Current content: dates on news and posts, the year in the footer from the code, no dead "coming soon" pages.
- Connection to the web: links to the Google Business Profile, review sites, social profiles, press. NN/g: external
  reviews are trusted more than testimonials hosted on the site.
- Contact: phone as a `tel:` link, email as a link, address as text (not only in an image), a map link.

**Legal and policy** (verify with a local professional; this is not legal advice)
- Privacy policy (always, and required once there is a form, analytics or cookies). Bangladesh: the Personal Data
  Protection Act, 2026 (Act No. 63 of 2026, which replaced the 2025 Ordinance; bdlaws.minlaw.gov.bd/act-details-1692.html)
  applies; ask a lawyer which duties apply to this business and from when. EU/UK visitors bring GDPR; California brings
  CCPA. [[CONFIRM]] the target markets.
- Terms of use; refund/return/cancellation policy for anything sold or booked.
- Cookie consent when non-essential cookies or trackers load for visitors from regions that require it.
- Business identity: legal name, trade licence or company number where expected, VAT/BIN for invoices.
- Accessibility: WCAG 2.2 AA as the target (target size 24×24 px minimum, focus visible, labels, contrast, zoom on).

**Conversion basics**
- One primary action per page, visible without scrolling and repeated after proof.
- The local contact channel: WhatsApp (Bangladesh, India, Brazil, much of Africa), LINE (Thailand, Japan), Messenger,
  phone. Use `https://wa.me/<number>?text=<prefilled>` with a short prefilled message.
- Forms: as few fields as the business can work with; mark both required and optional fields (Baymard: 32% skipped
  required fields when only optional ones were marked); say what happens next and how fast; an error message per field.
- A thank-you state that tells the visitor the next step and the response time.

**SEO and sharing** (`seo-copy.md`, `a11y-perf-seo.md`)
- Unique title and meta description per page, one H1, real headings, descriptive URLs, `lang` per page and per block.
- JSON-LD that matches the visible page (Organization or LocalBusiness subtype, WebSite; Person for a founder; Product,
  Service, FAQPage only when the content is on the page). Google: structured data must reflect visible content.
- Open Graph image and text, favicon, `sitemap.xml`, `robots.txt`, canonical URLs, `hreflang` for bilingual sites.
- Google Business Profile and NAP (name, address, phone) identical on site and profile (local businesses).
- Helpful, people-first content (Google's helpful content guidance): written for the visitor, with first-hand detail.

**Operations**
- Who updates hours, prices and team? Choose the stack for that person (plain HTML, a CMS, a sheet-driven list).
- Analytics with consent (GA4, Plausible, Umami), conversion events on the primary actions, Search Console.
- Speed budget: ≤ 500 KB first load, LCP image optimised, fonts subset; works on a mid phone on 4G.
- Backups, uptime check, form spam protection (honeypot or Turnstile, not a puzzle captcha first).
- Language(s) and who translates; never machine-translate legal or medical text without review.

## 2. By archetype (add to the universal list)

**Clinic / healthcare**
- Clinician pages: name, photo, degrees, registration number (BMDC in Bangladesh, GDC in the UK, state board in the US),
  languages spoken, days at the clinic.
- Treatment pages with what it is, who it suits, steps, time, recovery, risks, price range, FAQ.
- Prices or price ranges with what is included; payment methods (cash, card, bKash/Nagad); instalments if offered.
- Booking: online request with date/time preference, WhatsApp, call; same-day emergency route; confirmation message.
- First-visit guide (what to bring, how long, parking), accessibility of the building, female clinician availability
  where patients ask for it.
- Sterilisation and safety process; equipment you really have (no brand names you can't prove).
- Consent for before/after photos and reviews; medical disclaimer; no outcome guarantees.
- Schema: `Dentist` / `MedicalClinic` / `Physician`, `openingHoursSpecification`, `address`, `geo`, `priceRange`,
  `medicalSpecialty`; `MedicalProcedure` only for procedures described on the page.

**Local service**
- Service area (real), response time, licence/insurance numbers, guarantees as written terms, quote form with photo
  upload, before/after of real jobs, reviews link. Schema: the right `LocalBusiness` subtype, `areaServed`.

**Restaurant / hospitality**
- Menu as HTML with prices and dietary/allergen marks, hours incl. holidays, reservation (tool or WhatsApp), delivery
  partners, location and parking, private dining/events enquiry. Schema: `Restaurant`, `Menu`, `acceptsReservations`.

**E-commerce**
- Shipping zones, costs and times; returns and refunds; payment methods actually supported (COD, bKash, Nagad, cards via
  SSLCommerz/aamarPay in Bangladesh; Stripe elsewhere); size guide; stock state; order tracking; customer service hours;
  invoice/VAT. Guest checkout. Schema: `Product`, `Offer`, `MerchantReturnPolicy`, `shippingDetails`.

**SaaS / B2B**
- Pricing page with limits; security page (hosting region, encryption, SSO, compliance only if certified); status page;
  docs; changelog; DPA and sub-processors (B2B in the EU); demo booking; trial terms; cancellation. Schema:
  `SoftwareApplication` with `offers` only if prices are public.

**Fintech / finance / insurance**
- Licence and regulator with number; fees and limits table; risk warnings; complaints process; security; app store
  links; KYC steps explained; support hours. Everything checked by the client's compliance owner before launch.

**Education**
- Syllabus, schedule, format, prerequisites, instructor credentials, price and instalments, refund terms, certificate
  details (accredited or not, say which), sample lesson.

**Nonprofit**
- Registration number, annual reports, where money goes, safeguarding policy, donor privacy, donation receipts, consent
  for every photo of a person, especially children.

**Founder / creator / agency**
- Work with dates and roles, permission to name clients, contact route with expected reply time, press kit, speaking.

## 3. Bangladesh specifics (common enough to check every time)

- Bangla + English. Bangla body at line-height ~1.8, a Bangla font (Hind Siliguri, Noto Sans Bengali, Anek Bangla, Tiro
  Bangla), `lang="bn"` on Bangla blocks; Bangla numerals only where the audience expects them; ৳ for prices.
- WhatsApp and phone are the main contact routes; Facebook page is often the main social proof; Google Maps reviews are
  checked before visiting.
- Payments: bKash, Nagad, Rocket, cards, cash on delivery. Name only what the business really accepts.
- Addresses: house, road, area, city, plus a landmark ("opposite …") because street numbering is uneven.
- Friday hours often differ; Ramadan and Eid hours need a visible notice.
- Phone numbers in international form for links: `tel:+8801…`, `https://wa.me/8801…`.

## 4. Output

The requirements table, sorted by priority, plus a short **client checklist**: everything marked *client to supply*, in
plain words, grouped (photos, people, prices, legal, accounts), each with why it matters in one line. This list goes to
the client with the approval message in Discovery §8.
