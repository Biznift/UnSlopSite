# Motion system

Motion is part of the design, not decoration added at the end. A great site has **a few motions with a job each, one
signature moment, and calm everywhere else**. AI-built sites fail in two ways: nothing moves (menus snap, nothing
answers a click) or everything moves the same way (every section fades up). Avoid both.

Ready code: `assets/motion.css` and `assets/motion.js` (vanilla, no build step, work in a single HTML file,
reduced-motion safe). Copy only the patterns you use.

## 1. Gate: should this move at all?

Answer these four questions in order. If you can't answer one, don't animate.

1. **How often is it seen?** Something seen 100+ times a day, or triggered by the keyboard, gets no animation. Something seen tens of times a day (hovers, list moves) gets near-invisible motion (≤160ms, colour or opacity). Occasional things (menus, dialogs, tabs) get standard motion. Rare things (first visit, a success state, the hero demo) are where delight belongs.
2. **What is its job?** Name one:
   - **Feedback:** the interface heard you, e.g. a press, a hover or "Copied".
   - **Orientation:** where something came from or went, e.g. a menu opening from its button, or a tab indicator sliding.
   - **Explanation / storytelling:** showing how the product works, e.g. a mock UI performing the real workflow.
   - **Progress:** loading, steps, reading position.
   - **Delight, once:** the signature moment. Only one per page, and only at the rare tier.
3. **Does it block anyone?** Nobody should have to wait for an animation. It must be interruptible, the content must be readable without it, and the LCP must not be hidden.
4. **What does it become under `prefers-reduced-motion`?** Usually: opacity only, no movement, loops stopped.

## 2. Motion tokens

Define these once in `:root`. They are already in `motion.css`, and their names match `tokens.css`.

| Token | Value | Use |
|---|---|---|
| `--dur-press` | 120ms | Button press, toggle |
| `--dur-fast` | 160ms | Hover, colour, focus |
| `--dur` | 240ms | Menus, tabs, cards, dropdowns (UI stays under 300ms) |
| `--dur-enter` | 560ms | A group entering the viewport (≤ 700ms) |
| `--stagger` | 60ms | Between members of one group (30–80ms) |
| `--reveal-distance` | 14px | Entrance travel (8–24px; never 50–100px) |
| `--ease-out` | `cubic-bezier(.23,1,.32,1)` | Anything entering or responding (default) |
| `--ease-in-out` | `cubic-bezier(.77,0,.175,1)` | Something moving or morphing on screen |
| `--ease-drawer` | `cubic-bezier(.32,.72,0,1)` | Sheets, drawers, mobile menu |
| `--ease-standard` | `cubic-bezier(.2,0,0,1)` | Material 3 standard. Calm, corporate brands |
| `--ease-spring` | `linear(…)` spring, ~0.2 bounce | Playful or tactile brands only. Never forms or money UI |

- **Durations.** A press takes 100–160ms. A tooltip takes 125–200ms. A dropdown takes 150–250ms. A modal or drawer takes 200–500ms. A scripted product demo is the only thing that may run longer, because it is a story and the viewer can pause it.
- **Easing.** Never use `ease-in` on UI: it delays the moment the user is watching. Built-in `ease` is fine for colour changes. Use `linear` only for constant motion such as progress bars and marquees.
- **Springs.** Use them for gestures and anything interruptible. With Motion, use `{ type: "spring", duration: 0.5, bounce: 0.2 }` and keep bounce between 0.1 and 0.3. Overshoot reads as "game", so keep it away from invoices, forms and data.
- **Properties.** Animate only `transform`, `opacity`, `clip-path` and `filter` (keep blur small). Never animate `width`, `height`, `top`, `left`, `margin` or `padding`; an accordion's height is the one tolerated exception. Never use `transition: all`.
- **Scale.** Never start from `scale(0)`; start from 0.95–0.97 with opacity. A button pressed down should go to about 0.97, never below 0.9.
- **Interruptions.** Use transitions, not keyframes, for things a user can trigger twice in a second, because transitions retarget from where they are. An element leaves the same way it entered.

These values are drawn from Emil Kowalski's MIT `animate` skill (github.com/emilkowalski/skills), Rauno Freiberg's Web Interface Guidelines (interfaces.rauno.me), Material 3 motion tokens and Apple HIG Motion. If those skills are installed, they agree with this file. For component-level motion, defer to them.

## 3. Match motion to the product and brand

Pick a **motion personality** in Step 4 (Direction) and write it in DESIGN.md. Each direction in `assets/directions.json` has one.

| Motion personality | Feels like | Use for | Tokens | Signature moment ideas |
|---|---|---|---|---|
| **Precise** | Instant, exact, no bounce | Dev tools, infra, security, fintech | `--ease-out`, durations at the low end, no spring | Product UI runs a real command or workflow; terminal output streams |
| **Calm** | Soft fades, longer entrances, little travel | Health, legal, B2B services, writing, editorial | `--ease-standard`, 8–12px travel, no tilt or spotlight | Sticky story that changes one panel per step |
| **Tactile** | Physical, springy, objects you can push | Consumer apps, productivity, creative tools | `--ease-spring` on small objects, press scale 0.96 | Draggable or flippable demo card; toggle that does the real thing |
| **Kinetic-editorial** | Typography leads; line reveals and scroll-linked | Founders, studios, launch pages, events | Line reveal on section statements, scroll-linked progress | One large statement revealed by line; timeline that draws |
| **Data-live** | Numbers and charts update the way the product would | Analytics, monitoring, finance | Count-up only on real numbers, chart lines draw once | A live-looking dashboard mock with clearly sample data |
| **Playful-brand** | Characters, illustration, sound | Kids, consumer, community, games | Lottie or Rive where the brand owns the characters | A mascot that reacts to a click. Needs real brand art |

Choose by:
- **Product:** keyboard-heavy tools get Precise.
- **Audience:** older, non-technical or regulated audiences get Calm.
- **Brand words:** "warm, friendly" leads to Tactile; "bold, opinionated" leads to Kinetic-editorial.
- **Content:** a lot of reading leads to Calm.

A Bangla or bilingual site is usually Calm or Precise, because long line-height text and motion compete.

## 4. Motion budget per page (the "one signature" rule)

- **1 signature moment.** Usually the hero product demo, sometimes a sticky story or one statement reveal.
- **2–4 supporting patterns.** For example a group reveal on one or two groups, a card hover, a tab indicator, a timeline line.
- **Feedback everywhere.** Every button, link, card, tab, input and copy button responds to hover, focus and press.
- **Stillness on purpose.** At least a third of the sections do not animate in at all. Still sections give the moving ones meaning.
- **One loop at most** in view at a time. It pauses off-screen and gets a visible Pause control if it runs over 5 seconds (WCAG 2.2.2).

## 5. Pattern library

Each pattern lists when to use it, when not to, and how it is built. The code is in `motion.css` and `motion.js`.

### P1. Animated product-UI card: the strongest anti-slop motion
- **What it is:** a mock of the real product, in HTML/CSS rather than a screenshot, that **performs the actual workflow** once it is visible. Examples: a snippet expanding, a message routed to an agent, an email list being verified row by row, a stock count dropping after a sale.
- **When to use it:** as the hero or first feature when the content warrants it (gate, extraction, scripting and budget: `feature-demos.md`). It replaces "an icon in a tinted square".
- **How it is built:** `[data-demo][data-demo-loop]` with children `[data-step="ms"]` in order. `[data-type-text]` types text only when typing *is* the product (a text expander, a chat, a CLI). Add a visible `[data-demo-toggle]` Pause button. The demo pauses off-screen. Under reduced motion it shows the end state.
- **Rules:**
  - Use real product nouns, real feature names and real UI labels.
  - Sample data must look like sample data, e.g. "Sample list · 1,000 emails". Never fake customer names or brand logos.
  - The loop is 6–12 seconds long and holds the final state for about 2 seconds.

### P2. Bento cards with hover micro-interactions
- **When to use them:** feature or product overviews with 3–7 items of **different importance**, where the size of a card follows its importance.
- **How they are built:** `[data-card]` lifts 2px with a shadow change and nudges an arrow (`[data-card-arrow]`) 3px. Inside each card, put one small mock or visual that moves on hover: a toggle flips, a row highlights, a chart line extends. Add `[data-spotlight]` only on dark or deep-surface cards.
- **When not to:** six equal boxes each with an icon and three lines. That is the "identical cards" tell; use a list or table.

### P3. Scroll reveals done right
- **Reveal groups, not sections.** Put `[data-reveal]` on a row or list and `[data-reveal-item]` on its members.
- Each group reveals **once**, travels 8–24px and staggers 40–80ms.
- The heading above a group is already visible.
- Leave at least a third of the sections still.
- Content stays visible without JS: hidden states only apply under `html.motion-ok`, which JS adds.
- **CSS-only option:** `[data-scroll-reveal]` (scroll-driven `animation-timeline: view()`) has been Baseline since Oct 2026 (Chrome 115, Safari 26, Firefox 159). Keep it in `@supports`; older browsers simply show the content.
- **Never** reveal the H1, the hero lede or the hero CTA, because they are the LCP and the first read.

### P4. Numbers and tickers
- Count up **only real, sourced numbers**, such as your own published metric or a public figure with its source.
- The final number is in the HTML, so screen readers and no-JS visitors get it. `motion.js` animates over 900ms, once.
- **Never** count up invented stats. With no real number, show no number.
- Use `font-variant-numeric: tabular-nums` so digits don't jitter.

### P5. Interactive demos (tabs, toggles, try-it)
- `[data-tabs]` uses the `tablist`/`tab`/`tabpanel` roles, arrow-key navigation and a sliding `[data-tab-indicator]` (240ms, `--ease-out`).
- Each tab shows a different real use case or audience.
- A toggle such as "Monthly / Yearly" or "Before / After" changes real content instantly. Only the indicator moves.
- A "try it" input should really work client-side when that is possible, e.g. a text expander that expands what you type, or a validator that checks syntax.

### P6. Sticky storytelling
- **When to use it:** a 3–5 step workflow or a "how it works" section where one visual changes per step.
- **How it is built:** `[data-sticky-story]`, with `[data-story-media]` sticky on desktop and `[data-story-step]` text blocks. `motion.js` marks the step nearest the middle of the screen, and the matching `[data-story-panel]` fades in.
- **Mobile:** the media is not sticky and each step shows its own panel.
- **Never** hijack the scroll or pin for more than about 3 viewport heights.

### P7. Text reveal by line
- **When to use it:** one section statement per page, such as a philosophy line or a manifesto. It suits the Kinetic-editorial personality.
- **How it is built:** wrap each line in `<span data-line><span>…</span></span>` inside a `[data-reveal]`. Lines rise from a mask, 80ms apart.
- **Never** use it on the H1, on body text or on every heading. Never use a character-by-character typewriter on a hero headline.

### P8. Cursor-aware spotlight
- **What it is:** a soft brand-tinted radial (8–14% alpha) following the pointer inside a card. It works on pointer devices only, with `pointer-events: none`.
- **When to use it:** deep or dark surfaces in technical brands, on 1–3 cards.
- **When not to:** on light paper-like palettes, where it looks like dirt. Never use a glow cursor on the whole page.

### P9. Magnetic and tilt
- **Tilt:** `[data-tilt="3"]`, 4deg at most. Use it only for a physical object such as a card, a device or a ticket.
- **Magnetic buttons:** usually skip them. They move the target while the user is aiming at it (Fitts's law). If the brand is playful, limit the travel to 4px.

### P10. Timeline
- The `[data-timeline]` line draws with scroll (CSS only), and the dots and items reveal as a group.
- Use it for real dated history: a founder's journey or a changelog.
- No invented dates. Ranges such as "2017–2024" are fine.

### P11. Marquee
- **Allowed only** for real items you are allowed to show, e.g. your own integrations that really exist or your own products, at 40s or slower.
- It pauses on hover and focus, has a Pause button and is static under reduced motion.
- **Never** use a marquee of customer logos you can't prove, or a marquee as the only way to see the content.

### P12. Live status and progress
- A single `[data-pulse]` dot for a status that is really live, e.g. "Building now" or "Beta open". It pauses off-screen.
- A reading progress bar via `[data-progress]` (CSS scroll timeline) is for long articles only.

### P13. Page and state transitions
- **Multi-page sites:** `@view-transition { navigation: auto; }` is a progressive enhancement, and it is off under reduced motion.
- **Same-page state changes:** a tab or filter uses a View Transition or a 160–240ms crossfade.
- **Theme switch:** switching theme must **not** trigger hover transitions. Disable transitions for one frame.

### Optional libraries (only when vanilla can't)
- **Motion (motion.dev)** with no build step:
  ```html
  <script type="module">
    import { animate, inView, scroll, stagger } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm"
    inView("[data-reveal]", (el) => { animate(el.querySelectorAll("[data-reveal-item]"), { opacity: [0, 1], y: [14, 0] }, { delay: stagger(0.06), duration: 0.5, ease: [0.23, 1, 0.32, 1] }) }, { amount: 0.2 })
  </script>
  ```
  Use it for springs, gesture-driven values, layout and exit animations. Pin a version for production (`motion@12`).
- **GSAP + ScrollTrigger** (free since 2025): use it for a long scripted scroll story only. Use `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)` and never `scrub` on text people need to read.
- **Lottie or Rive:** only when the brand owns real character or illustration animation. Lazy-load the player and show a static poster first.
- **WebGL / three.js:** only when 3D *is* the subject (graphics, hardware, shaders). One canvas, paused off-screen, with a static fallback.

## 6. Reduced motion, accessibility and performance
- **Reduced motion:** ship a `prefers-reduced-motion: reduce` answer with every pattern. That means opacity instead of movement, loops stopped and demos showing their end state. Reduced means *gentler*, not broken.
- **Readable without JS:** the page must be readable without JS, and full-page screenshots must show every section. `window.SiteMotion.finish()` jumps to end states, and `scripts/shoot.mjs` calls it.
- **Pointer-only effects:** gate hover motion with `@media (hover: hover) and (pointer: fine)`, otherwise touch devices flash hover states on tap.
- **Off-screen work:** pause loops, videos and canvases off-screen (IntersectionObserver). Don't autoplay more than one video.
- **LCP and CLS:** the H1, hero image and CTA are visible at first paint. Reserve space for demos (fixed aspect ratio) so nothing shifts.
- **INP:** keep pointermove handlers light (rAF, CSS variables). No scroll listeners doing layout reads, and no scroll-jacking libraries.
- **`will-change`:** use it as a last resort and remove it afterwards. Large `backdrop-filter` blurs are slow on phones, so keep them small and few.
- **Decorative layers:** glows and gradients get `pointer-events: none`.

## 7. Motion slop: never ship

| Slop | Why it reads as AI or template | Instead |
|---|---|---|
| The same fade-up on every section | No motion has a job, and it gets in the way after the third time | Reveal 1–3 groups, leave the rest still |
| Hero H1 or lede starting invisible, or a typewriter H1 | Hides the first read and delays LCP | Visible at first paint; the signature moment lives in the product demo |
| Preloader or splash screen | Makes people wait for nothing | None |
| Generic blob, aurora, orb or animated gradient behind the hero | The most common filler visual | The product, or one brand-owned object |
| Parallax for no reason, scroll-jacking, smooth-scroll libraries | Fights the user's scroll | Native scroll; sticky story if needed |
| Marquee of fake or unprovable logos | Invented proof | Real items only, or nothing |
| Bouncing or floating icons, pulsing glows, spinning gradients, endless loops | Motion with no end pulls the eye | One loop at most, paused off-screen |
| Glow cursor or custom cursor followers | Breaks the native pointer | Native cursor; a spotlight inside one card at most |
| `hover:scale-105` on cards, `transition: all` | Text blurs, neighbours get covered, the transition is slow | Lift 2px plus shadow; name the properties |
| Durations of 700–1200ms on UI, `ease-in` | Feels sluggish | 120–240ms with `--ease-out` |
| Everything staggered (each word, each icon) | Busy, slow | Stagger one group of 3–6 items |
| Overshooting springs on forms or pricing | Looks like a toy in a serious place | No bounce in serious UI |
| Count-up on invented numbers | Fake proof | Real numbers with a source, or none |
| No `prefers-reduced-motion` | Excludes people | Ship the reduced variant |
| Nothing responds: menus snap, buttons dead | Feels unfinished ("the other AI look") | Feedback on every control |

Demo-specific slop (fake cursors, typewriter text, count-ups from zero, real brand names in sample data): `feature-demos.md` §9.

`scripts/lint-slop.mjs` flags several of these automatically: reveal on most sections, UI durations over 800ms, no reduced-motion rule, transitions on layout properties, a preloader, a typewriter or hidden H1, and infinite animations without a pause control.

## 8. How to check motion (Verify step)
1. Record or step through the page at 0.25× speed (DevTools → Animations), or run `node scripts/shoot.mjs --video` to save a short `.webm`.
2. Scroll fast from top to bottom. Nothing should jump, lag or stay invisible.
3. Turn on reduced motion (DevTools → Rendering → `prefers-reduced-motion: reduce`). Everything should be readable and nothing should move across the screen.
4. Tab through the page. Every control should show focus, and demos should have a reachable Pause control.
5. Count the motions: one signature moment, 2–4 supporting patterns, and at least a third of the sections still.
