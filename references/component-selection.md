# Component selection: picking patterns and libraries without the slop (v4.0)

`components.md` says how a nav, a button or a pricing table should look. This file says **where a component should come
from**, how to check its licence, and which popular "wow" components are now read as AI-made. Used in Discovery §6
(the component plan) and in Build/Site when a section needs more than plain HTML.

## 1. Decide in this order

1. **The pattern first, the library last.** Name the job (compare 3 plans, show opening hours, pick a date, show a
   before/after, explain 4 steps). Pick the pattern that does the job for this niche (`section-patterns.md`,
   `compositions.md`). Only then look for an implementation.
2. **Plain HTML and CSS** when they do the job: `<details>` for FAQ, `<dialog>` for a modal, `<table>` for prices,
   CSS scroll-snap for a gallery, `:has()` and container queries for layout, View Transitions for page changes, CSS
   scroll-driven animations for one signature moment (with a `prefers-reduced-motion` fallback). Zero JS, zero licence risk.
3. **A headless primitive** when behaviour and accessibility are hard (combobox, date picker, tabs with arrow keys,
   menus, toasts, drawers): Radix Primitives, Base UI, React Aria, Ark UI, Headless UI, Melt UI (Svelte), Bits UI.
   Style it with the project's tokens.
4. **shadcn/ui or a shadcn-style registry** for app-like UI in a React + Tailwind project: you copy the source into the
   project and own it. Search before building: `npx shadcn@latest search <query>` or the shadcn MCP server, across the
   official registry and community registries (registry.directory, shadcn.io/awesome/registries; mattbx/shadcn-skills
   describes the flow, MIT). Restyle to the project's tokens; never ship the default zinc look unchanged.
5. **An animated component library** (Magic UI, Aceternity, React Bits, Motion Primitives, Cult UI, Kokonut UI, Animata,
   Inspira UI, 21st.dev community components) **only for the one signature moment** in `DESIGN.md`, and only after it
   passes §3. One animated component per page is the norm; two needs a reason.
6. **Static HTML builds** (the default for new sites here): read the component for the idea, then write your own small
   CSS/JS version. Do not paste React components into a static page, and do not copy code you can't license (§2).

## 2. Libraries and licences (checked 5 Dec 2026; re-check at use)

| Library | GitHub stars | Licence | What to take | Watch out |
|---|---|---|---|---|
| shadcn/ui (shadcn-ui/ui) | 130,005 | MIT | App UI, forms, tables, dialogs; registry system | Default zinc look is itself a tell when unchanged |
| Radix Primitives | 19,805 | MIT | Accessible behaviour (dialog, tabs, menu, popover) | Unstyled by design |
| Base UI (mui/base-ui) | 11,577 | MIT | Headless primitives, Radix alternative | Newer API |
| Headless UI | 28,849 | MIT | Tailwind-friendly primitives (React/Vue) | Smaller set |
| Ark UI (chakra-ui/ark) | 5,496 | MIT | Headless primitives for React, Vue, Solid, Svelte | — |
| HeroUI | 31,360 | Apache-2.0 | Full styled kit | Recognisable default style |
| Origin UI → coss ui (cosscom/ui) | 11,295 | MIT (LICENSE file) | Many small, well-made inputs and controls | The repo moved; check each folder's licence at use |
| Magic UI | 23,985 | MIT | A few calm pieces (marquee for real logos, file tree, terminal) | Many pieces are on the slop list (§3) |
| Aceternity UI (free) | — | Aceternity licence: free use in end products, no redistribution or resale as a kit/template | Ideas for one signature moment | Not open source; Pro is paid; most effects are slop tells |
| React Bits (DavidHDev/react-bits) | 53,507 | MIT + Commons Clause | Text and background effects | Commons Clause: fine inside a client site, never resell or repackage the components; not OSI open source |
| Motion Primitives | 7,118 | MIT | Small motion building blocks (text effect, in-view, transition panel) | Easy to overuse |
| Motion (motion.dev, ex Framer Motion) | 36,103 | MIT | The animation engine under most of these | Adds JS; CSS first |
| Cult UI | 7,867 | MIT | Odd, crafted pieces | Check fit |
| Kokonut UI | 2,458 | MIT | Components and blocks | Gradient-heavy defaults |
| Animata | 3,035 | MIT | Animation snippets | Slop-heavy |
| Inspira UI (Vue) | 5,134 | MIT | Vue ports of Aceternity/Magic style pieces | Same slop risk |
| 21st.dev | 5,614 | MIT (site code) | Community component marketplace | Each component has its own author and licence: check it |
| Vaul | 8,837 | MIT | Mobile drawer | — |
| Sonner | 13,442 | MIT | Toasts | — |
| Tremor | 3,761 | Apache-2.0 | Charts and dashboard pieces | Real data only |
| Tailwind Plus (ex Tailwind UI) | — | Commercial licence, per seat; no redistribution | High-quality blocks if the client owns a licence | Never copy without the client's licence |

Rules: MIT/Apache/ISC → keep the copyright notice in the source you copied. Commons Clause → fine to use, never sell the
components themselves. Custom licences (Aceternity, Tailwind Plus) → read them and record the decision in `DESIGN.md`.
**AGPL or no licence → do not copy code**; take the idea only and write your own. Record every copied component in
`DESIGN.md` §Components with source URL, licence and commit/date.

## 3. Component slop list (popular effects that now read as AI-made)

These are the components agent-built pages reach for first. Each is a tell **by default**; it may be used only when
the "allowed when" condition is true and written in `DESIGN.md`.

| Effect | Where you see it | Allowed when |
|---|---|---|
| Shimmer / shiny / rainbow / glowing border button | Magic UI, Aceternity | Never as the main CTA. A brand whose identity is light or holographic, once |
| Sparkles text, sparkle icons around words | Magic UI, React Bits | Never (BAN `sparkle-icon`) |
| Meteors, shooting stars, particles, starfield | Magic UI, Aceternity, React Bits | Astronomy, space, night-sky brands; still ≤ 1 section |
| Aurora / gradient mesh / blurred blobs background | Aceternity, React Bits | The brand palette is literally that; never behind body text (BAN `aurora-blobs`, `orb`) |
| Spotlight / lamp / beam that follows the cursor | Aceternity | Never on a scan-and-convert site |
| Border beam, animated gradient borders on cards | Magic UI | Never on more than one element |
| Globe with arcs | Magic UI (cobe), Aceternity | Real data about real places (shipping lanes you operate) |
| Number ticker counting up | Magic UI | Only for a real, sourced number, and never in a stat strip (BAN `stat-banner`) |
| Word rotate / flip words / typewriter in the H1 | Magic UI, Aceternity | Never in the H1 (BAN `hero-motion`); fine inside a product demo that really types |
| Infinite marquee of testimonials or logos | Magic UI, Aceternity | Real logos with permission, slow, pausable; never fake quotes |
| Bento grid with glow-on-hover cards | Magic UI, Aceternity | A bento whose cells hold real product UI of different sizes and kinds; no icon tiles |
| 3D tilt / card hover tilt everywhere | Aceternity, React Bits | One object that is really physical (a card product, a book) |
| Dock / macOS-style magnifying nav | Magic UI | A desktop-app brand, and never as the only nav |
| Retro grid / dot pattern / grid pattern as filler | Magic UI | A drawing surface that means something (a canvas tool, a floor plan) |
| Text reveal by scroll on every heading | Motion Primitives, React Bits | One statement, once |
| Animated beam between logos ("integrations") | Magic UI | Real integrations, labelled, static fallback |
| Hero video/parallax for a clinic, law firm or fintech | many | The footage is real and of this place, muted, with a poster frame |

Magic UI's own agent skill recommends shimmer buttons, sparkles text, particles, globe, word rotate and rainbow buttons as
"high-impact" picks. That is exactly why they now mark a page as generated. Pick from the calm end instead: file tree,
terminal, marquee of real logos, safari/iphone frames for real screenshots, animated list for real events.

## 4. Fit to niche (quick guide)

| Niche register | Motion and component budget | Good picks |
|---|---|---|
| Clinic, law, finance, nonprofit (Quiet/Confident, trust first) | Calm: fades ≤ 200 ms, no cursor effects, no loops | Accessible accordion FAQ, tabs for treatments, price table, booking form with date chips, map, before/after slider with consent |
| Local service, education | Calm to lively | Service picker, quote form with photo upload, review cards linked to Google |
| SaaS, dev tool, AI (Confident) | One live product moment | Real product UI, command palette demo, code block with copy, changelog list, comparison table |
| Restaurant, hotel, fashion, studio (come to feel) | Expressive: one immersive scroll scene allowed | Full-bleed photography, menu with filters, reservation widget, gallery with keyboard support |
| Events, launches, creators (Loud) | Kinetic allowed, still one signature | Big type, schedule tabs, speaker grid with real photos |

## 5. Write it down

`DESIGN.md` §Components: section · pattern · source (HTML / primitive / registry item URL / own code) · licence · why it
fits this niche · slop risk checked. The critique round checks the page against this list.
