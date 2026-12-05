# Design: Nirbhoy Dental (sample)

## Register and range (direction.md §6)
- Register: **Confident** (not Quiet like BLC v3.1). Ranges: density high in the hero, calm elsewhere; colour one
  strong accent (saffron) on a green-black base; type large grotesk; motion none beyond hover; imagery = working UI.
- **X-factor:** the hero is a real, working booking board (3 chairs × 8 evening slots, radio inputs, live "Your visit"
  panel with price, WhatsApp submit). It is the product, not a picture of one.
- Motif: the 40-minute slot. Slots return in the dentists' week tables, the steriliser log and the hours.

## Section rhythm (direction.md §7; lint `same-rhythm` / `word-stretch`)
Home: split hero+board → dark price band (grid3 tables) → first-visit artefacts (grid4) → dentists list (stack)
→ steriliser log (split) → saffron emergency band (stack) → map + hours (split) → FAQ (stack). No two splits touch;
every stretch of text has a picture or table within one section.

## Tokens
bg #F5F5F0 · ink #0F1613 · enamel #0C5A47 · saffron #F2BC38 · night #0D1512. Display Schibsted Grotesk, body
Figtree, Anek Bangla (weight 500 subset, 41 KB), a 1.2 KB "Taka" face that carries only ৳. Tabular numbers only in
number contexts (tnum widened commas in running text).

## Components (component-selection.md)
All hand-written HTML/CSS (no library needed: a clinic site gains nothing from animated shadcn/Magic UI pieces).
Considered and rejected: marquee logos, bento grid, number tickers, spotlight cards (slop list). Fonts OFL.

## Pages (modes/site.md)
index, treatments (hub table + steps), dentists (who-is-in table), visit (map + hours), book (form + live WhatsApp
preview), privacy, 404, bn/index; sitemap.xml, robots.txt, hreflang en/bn, JSON-LD Dentist.

## Photo brief ([[CONFIRM]], not generated)
1. Each dentist at their chair, natural light, 4:5, no crossed arms. 2. Reception at 7 pm with the board screen.
3. Steriliser and pouch labels close-up. 4. Building entrance with the road sign (helps "find us").

## Accepted lint notes
privacy and 404: no-product-visual (legal/utility pages). Inner pages treatments/dentists/visit/book carry
modest-focal (22–41%); their focal is a table/map/form, not a product hero.
