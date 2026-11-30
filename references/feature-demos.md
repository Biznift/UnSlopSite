# Feature demos: show the logged-in product working

A feature demo is a small HTML/CSS copy of the real app that plays one real flow: where you click, what you type,
what happens. Top SaaS sites (Linear, Cal.com, Dub, Attio, Granola, Raycast, Twenty, Cursor) build these as DOM mocks,
not video or GIFs. It is the strongest proof a SaaS page can show. This file is the method; the motion pattern is
**P1** in `motion.md`, and the section placement is in `section-patterns.md` §Demo.

## 1. Gate: does this site need demos?
Use demos only when **all** are true:
- The product has a UI or a visible output (dashboard, editor, chat, links, bookings, code → result).
- The value is a **flow** (input → result) that one still image can't explain.
- You can get **real feature facts** (code, docs, screenshots, or the user's answers).

Use something else when:
- **Pre-launch / no product yet:** a static concept mock labelled "Concept".
- **Read-only dashboards:** a labelled static mock or a real screenshot.
- **Founder site first screen:** typography and identity. Demos go into the venture cards below (`saas-pages.md` §Founder).
- **Banking/health/compliance audiences:** calm static visuals; at most one demo.
- **Hardware, camera or 3D:** real video with poster, captions and `preload="none"`.
Write the decision and the reason in BRIEF.md under *Decisions I made*.

## 2. Extract real features (Step 1 Look)
Never invent a feature. Read, in this order, and note the file for every fact:
1. **Routes/pages:** `app/**/page.tsx`, `pages/`, router configs, `routes/*.php|rb`, `urls.py`. Logged-in areas such as `/dashboard`, `/app` and `/settings` are the feature map.
2. **Navigation arrays:** sidebar/menu config. These labels are the product's real nouns.
3. **Actions/APIs:** server actions, API handlers, OpenAPI, tRPC/GraphQL. Each mutation is a verb the user performs.
4. **Data models:** Prisma/Drizzle schema and migrations. Use them for realistic field names and the shape of the sample data.
5. **Docs, README, changelog, onboarding emails:** which features the team calls key, and in what words.
6. **UI strings:** toasts, success messages, empty states (`en.json`). Use them for the "result" text.
7. **Screenshots/Loom/live app** if the user shares them. Never ask for passwords.
No code access? Ask one question: "Which 3 things do people do most in your app, step by step?"

Output a **feature inventory** in BRIEF.md:
`feature · route · main action · result text · source file · confidence`. Uncertain → `[[CONFIRM: …]]`.

## 3. Pick 3–5 flows
Score each candidate 1–3 on four things:
- **Value:** it maps to a positioning value (`copy.md` §1).
- **Visible change in ≤ 6 s.**
- **Differentiation:** the alternative can't do it.
- **Fact confidence.**
Keep the top 3–5. The best one is the hero (or first feature); each of the others proves one section, and the section H2 names what the demo shows.
A typical set is **Create** (first action) · **Automate/AI** (the magic) · **See results** · **Share/collaborate** · **Integrate**.
AI tools: lead with **before → after** (rough input → finished output).

## 4. Script each flow (storyboard as data)
```yaml
flow: create-link                    # id
section: "It starts with a link"     # the H2 it proves
source: app/(app)/links/new/page.tsx  # where the fact came from
loop: 5.5s                            # ≤ 6 s, hold the end ~2 s
steps:
  - {t: 0.0, do: show,   target: links-table}
  - {t: 0.6, do: cursor, to: "New link", dur: 450}        # curved path, ease-out
  - {t: 1.1, do: click,  target: "New link"}              # press scale .97, 120ms
  - {t: 1.3, do: open,   target: modal, dur: 220}         # opacity + translateY(8px→0)
  - {t: 1.6, do: type,   target: url, text: "acme.com/launch", cps: 22}
  - {t: 2.7, do: click,  target: "Create link"}
  - {t: 2.9, do: result, text: "Link created"}            # the app's real success text
  - {t: 3.2, do: insert, row: {short: "acme.link/launch", clicks: 0}}
label: "Illustration with sample data"
```
Rules:
- ≤ 8 steps and ≤ 6 s per loop, with one focal change at a time.
- The cursor moves on a curve with `--ease-out`. It never moves linearly or teleports.
- Typing runs at 18–25 characters/s and only where typing is the product.
- Results use the product's real wording.
- Founder mini-cards: ≤ 4 steps, 3–4 s.

## 5. Build the DOM mock
- **Only what the flow touches:** the frame (window or app shell), one list or table, one panel, the cursor, the result. Use the product's real tokens (colour, radius, font) so the mock looks like the app.
- **Markup:** `<figure class="demo" aria-hidden="true" inert data-demo data-demo-loop>`. Steps are `[data-step="ms"]` (see `assets/motion.js`).
  - Put the meaning in **visible text next to it** (the H2/H3 and body describe the flow), so it is accessible and crawlable.
  - Shortcuts go in `<kbd>`.
  - Tabs that switch flows are real `<button role="tab">` elements **outside** the hidden mock.
- **The label** "Illustration with sample data" (Bangla: "উদাহরণ, নমুনা ডেটা") sits small and visible under or on the mock. `lint-slop.mjs` checks for it.
- **Sample data:**
  - Fictional, realistic and consistent across sections ("Acme", "Northwind").
  - No real brands, people or logos unless they are real customers who agreed.
  - Numbers look like samples. Never use them as proof.
- **Motion:**
  - Use the tokens: `--ease-out: cubic-bezier(.23,1,.32,1)`, press 100–160 ms, popover/modal 150–250 ms, UI changes < 300 ms, stagger 30–80 ms.
  - Animate `transform` and `opacity`; `clip-path` and `stroke-dashoffset` sparingly.
  - Never `transition: all`. Never animate width, height, top or left.
- **Lifecycle:**
  - Start at ~35% visibility (IntersectionObserver).
  - Pause off-screen, in hidden tabs and on hover.
  - Restart from step 0 on re-entry.
  - Show a visible Pause control for loops over 5 s.
  - Only one looping demo is in view at a time.
- **Phone (390 px):** a 2–3-step version or the static end state. Text in the mock must stay readable.

## 6. Reduced motion and no-JS
- `prefers-reduced-motion: reduce` → show the **end state** (or a 3-frame strip: start → action → result) with no cursor travel. Crossfades ≤ 150 ms are fine.
- Without JS, the end state renders from HTML/CSS. The page's meaning never depends on the demo playing.

## 7. Performance budget (each demo)
- ≤ **25 KB** gzipped (HTML + CSS + JS), ≤ 300 DOM nodes, 0 extra requests (inline SVG icons).
- No layout animation, and `will-change` only while a step runs.
- The demo is **not the LCP element**: the H1 or a poster paints first.
- It adds no CLS: the container has a fixed `aspect-ratio`.
- INP stays < 200 ms: no heavy scroll listeners; use CSS or IntersectionObserver.

## 8. Honesty
- Show only features that exist, or label them "Coming soon" / "Concept".
- Speeds and counts in the mock are realistic or left out.
- Third-party chrome (Slack, Gmail) only as a generic frame; use logos only per their brand rules.

## 9. Demo slop: never ship
| Slop | Instead |
|---|---|
| A fake cursor clicking things that change nothing; a teleporting cursor; a cursor in every section | The cursor appears only where a click causes a visible result |
| A typewriter H1, long typed paragraphs, typing faster than 40 chars/s, scramble/glitch text | Type only in inputs, and only when typing is the product |
| Lorem dashboards whose charts count up from zero on every scroll | One real metric shape, labelled sample |
| Tilted 3D screenshots that rotate on scroll without showing a flow | A flat mock that performs one action |
| Five loops at once; demos that never pause; a video and a DOM loop in the same view | One loop in view, paused off-screen |
| Sparkle particles round a prompt box; spinning glow borders on every card | One signature moment per page (`motion.md` §4) |
| Real big-brand logos or customer names in the sample data | Acme/Northwind-style fictional data |
| A template dashboard that isn't the user's product | Real nouns, routes and labels from the inventory |
| Unreadable at 390 px | A simplified phone version or the end state |

## 10. Checklist
1. Gate decision written in BRIEF.md.
2. Feature inventory with sources; uncertain items confirmed.
3. 3–5 flows scored and scripted; each maps to a section H2.
4. Mock: product tokens, `aria-hidden` + `inert`, visible explaining text, "Illustration with sample data" label.
5. Motion: tokens, transform/opacity, ≤ 6 s, pauses (off-screen, hidden tab, hover) plus a Pause button.
6. Reduced motion and no-JS show the end state.
7. ≤ 25 KB each, not the LCP element, CLS 0, readable at 390 px.
