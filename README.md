<p align="center">
  <img src="assets/readme-cover.svg" alt="UnSlopSite — websites that look designed, not generated" width="100%">
</p>

<p align="center">
  <strong>One agent skill that builds, redesigns, audits, polishes and writes websites so they look designed by a person — not generated.</strong>
</p>

<p align="center">
  <a href="https://github.com/Biznift/UnSlopSite/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0d9488?style=flat-square" alt="MIT License"></a>
  <a href="https://github.com/Biznift/UnSlopSite/blob/main/VERSION"><img src="https://img.shields.io/badge/version-4.0.0-0f766e?style=flat-square" alt="Version 4.0.0"></a>
  <a href="https://agentskills.io"><img src="https://img.shields.io/badge/format-Agent%20Skills-111827?style=flat-square" alt="Agent Skills format"></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/install-one%20command-14b8a6?style=flat-square" alt="One-command install"></a>
</p>

<p align="center">
  English or <strong>বাংলা</strong> · Cursor · Claude Code · Codex · Copilot · Gemini · Windsurf · Lovable · Bolt · more
</p>

---

## Contents

- [Why it exists](#why-it-exists)
- [Quick start](#quick-start)
- [The eight modes](#the-eight-modes)
- [Features](#features)
- [What you get](#what-you-get)
- [Demo](#demo)
- [Compared with other skills](#compared-with-other-skills)
- [What's inside](#whats-inside)
- [FAQ](#faq)
- [Limits](#limits-honest)
- [Contributing](#contributing)
- [License](#license)
- [Credits and inspiration](#credits-and-inspiration)

---

## Why it exists

AI site builders often ship the same page: a centred headline, a purple glow, tiny UPPERCASE labels, six identical feature cards, and “Trusted by 10,000+ teams” with no source.

In a review of **68 AI-built** SaaS sites and **20 human-built** benchmarks (November 2026), the gap was rarely a font. It was content and restraint:

| Strong sites do this | Weak / generated sites do this |
|---|---|
| Show the **product** in the first screen | Abstract orbs, stock art, empty cards |
| Use **real proof** — or omit it | Invented logos, counts, 5-star stacks |
| Name a **specific job for a specific person** | Swap-test slogans (“Unlock possibilities”) |
| Ship **one signature idea** | A stack of glow, glass, pills, and motion |
| Finish basics (meta, favicon, legal, pricing) | Template leftovers |

A second, newer failure showed up in 2026: the **“tasteful default”** — cream background, serif headline, terracotta accent, floating pill nav, “A · B · C” labels, icons in rounded squares, a ✨ for anything AI, a subtitle under every heading. And the opposite failure too: a page so stripped of tells that it feels empty and dead — no pictures, nothing that answers the mouse.

UnSlopSite turns that research into a process the agent follows every time. One skill, eight modes, picked from plain words. Before it builds, it researches the niche and the real competitors and works out what the client did not say. It never invents a customer, a number, or a photo.

---

## Quick start

Needs [Node.js](https://nodejs.org). Uses the open-source [`skills`](https://github.com/vercel-labs/skills) installer:

```bash
npx skills add Biznift/UnSlopSite          # this project
npx skills add Biznift/UnSlopSite -g       # all your projects
npx skills add Biznift/UnSlopSite -a cursor   # pick an agent (cursor, claude-code, codex, …)
```

It is **one skill**. All eight modes come with it, so there is nothing else to pick or install. Then just ask, in English or Bangla — you never type a mode name:

```text
Build a website for my app. It sends automatic payment reminders for freelancers' invoices.
Free for 5 clients, $9/month after that.
```

```text
আমার দোকানের হিসাব রাখার অ্যাপের জন্য একটা ওয়েবসাইট বানাও। মাসে ৳২৯৯। ডিজাইন তুমি ঠিক করো।
```

<details>
<summary><strong>Cursor — manual install</strong></summary>

```bash
git clone https://github.com/Biznift/UnSlopSite .cursor/skills/unslopsite      # this project
git clone https://github.com/Biznift/UnSlopSite ~/.cursor/skills/unslopsite    # all projects
```

Cursor also reads `.agents/skills/` and `.claude/skills/`.
</details>

<details>
<summary><strong>Claude Code — plugin or manual</strong></summary>

**Plugin (easy updates):**

```
/plugin marketplace add Biznift/UnSlopSite
/plugin install unslopsite@unslopsite
```

Or from a terminal: `claude plugin marketplace add Biznift/UnSlopSite` then `claude plugin install unslopsite@unslopsite`.
Plugin skills show as `/unslopsite:unslopsite`.

**Plain skill:**

```bash
git clone https://github.com/Biznift/UnSlopSite ~/.claude/skills/unslopsite    # all projects
git clone https://github.com/Biznift/UnSlopSite .claude/skills/unslopsite      # this project
```
</details>

<details>
<summary><strong>OpenAI Codex</strong></summary>

```bash
git clone https://github.com/Biznift/UnSlopSite .agents/skills/unslopsite
git clone https://github.com/Biznift/UnSlopSite ~/.agents/skills/unslopsite
```

Or ask Codex: `$skill-installer install the skill from https://github.com/Biznift/UnSlopSite`. Use `$unslopsite` or let Codex pick it.
</details>

<details>
<summary><strong>Gemini CLI · Windsurf · Copilot · OpenCode · Cline · Roo</strong></summary>

```bash
# Gemini CLI
gemini skills install https://github.com/Biznift/UnSlopSite.git --consent

# Windsurf
git clone https://github.com/Biznift/UnSlopSite .agents/skills/unslopsite

# GitHub Copilot
git clone https://github.com/Biznift/UnSlopSite .github/skills/unslopsite
git clone https://github.com/Biznift/UnSlopSite ~/.copilot/skills/unslopsite

# OpenCode
git clone https://github.com/Biznift/UnSlopSite .opencode/skills/unslopsite
git clone https://github.com/Biznift/UnSlopSite ~/.config/opencode/skills/unslopsite

# Cline / Roo
git clone https://github.com/Biznift/UnSlopSite .cline/skills/unslopsite
git clone https://github.com/Biznift/UnSlopSite .roo/skills/unslopsite
```

Many of these also accept `.agents/skills/` or `.claude/skills/`.
</details>

<details>
<summary><strong>Lovable · Bolt · other chat builders</strong></summary>

**Lovable:** Workspace settings → Skills → Add → Import from GitHub → `https://github.com/Biznift/UnSlopSite`
**Bolt:** Skills library → Add skill → From GitHub (or paste `SKILL.md` if import is limited)
**v0 / Replit / Base44:** paste `SKILL.md` into project instructions; attach key files from `references/` as needed. Scripts won’t run — the manual checklist still applies.
</details>

<details>
<summary><strong>ZIP download · optional Playwright scripts</strong></summary>

GitHub → **Code → Download ZIP** (or **Releases**), unzip, rename the folder to `unslopsite`, and place it in your agent’s skills folder.

To run the optional screenshot and lint scripts:

```bash
npm i -D playwright
npx playwright install chromium
npx playwright install ffmpeg   # only for shoot.mjs --video
```

Useful flags: `shoot.mjs --video` · `--reduced-motion` · `--scale 1` · `audit-site.mjs --top-level` · `lint-slop.mjs --strict` · `critique.mjs --round 1`

Your agent’s own browser or screenshot tool is enough without these scripts.
</details>

---

## The eight modes

You never type a mode name. Say what you want in plain words (English or Bangla). The skill picks the mode from your request and what you gave it — a link, files, a doc, or just an idea. If two modes fit, it asks one plain question.

| Mode | When it kicks in | What it does |
|---|---|---|
| **Discover** | “Research my niche and competitors before we build” (runs first inside Build and Idea anyway) | Reads the prompt like a strategist → niche research → `teardown.mjs` on 3–6 real competitor sites (screenshots + a 23-signal matrix of table stakes and gaps) → inferred requirements → page plan → component plan → copy platform → direction brief. One checkpoint, then it builds |
| **Build** | “Build a website for my app” + docs | Runs Discover first, then reads everything → one question batch → `BRIEF.md` → a distinctive direction → **hero first, cold review** → full page → lint, screenshots and a taste benchmark → launch checklist |
| **Site (multi-page)** | “Build the whole site: home, services, about, contact” | Information architecture, one shell (nav, footer, head) plus page types, a content model, SEO per page, build order, sitemap/robots/hreflang, and a hand-over per page |
| **Idea → site** | “I want to build a content-writing tool” | Researches buyers, 5–10 competitors, features, pricing and search intent **with sources** → `RESEARCH.md` + a plan → **one approval** → builds the site |
| **Redesign** | “Redesign my site” / a link | Records every link, form and tracking ID first → works on a **copy** → refresh, rebuild or reimagine → proves nothing was lost (`kept.mjs`) → before/after |
| **Audit** | “Review / roast my site” | A scored report: AI-look verdict, 8 scores, **P0 / P1 / P2 fixes with evidence**, what already works. No files are changed |
| **Polish** | “Make the hero bolder” / “too busy” | One named change (bolder, quieter, cleaner, type, colour, motion, de-slop, mobile). Everything else stays |
| **Copy** | “Write my homepage copy” | Positioning → the buyer’s words → H1 / sub / CTA options → sections → SEO titles and meta → `COPY.md` + copy lint |

**Example prompts — English**

```text
Build a website for my app. It sends automatic payment reminders for freelancers' invoices.
Free for 5 clients, $9/month after that.
```

```text
Here's my product doc (PRD.md). Make the landing page. You decide the design.
```

```text
Redesign https://mysite.com. Keep my text and links, make it look modern and trustworthy.
```

```text
Review my landing page and tell me the top 5 things to fix. Don't change anything.
```

```text
I want to build a content-writing tool for small agencies. Research it and make the website.
```

```text
The hero on my site looks weak. Make it bolder, keep the rest.
```

```text
Write the homepage copy for my invoicing app. Audience is freelancers who forget to chase invoices.
```

**Example prompts — বাংলা**

```text
আমার দোকানের হিসাব রাখার অ্যাপের জন্য একটা ওয়েবসাইট বানাও। মাসে ৳২৯৯। ডিজাইন তুমি ঠিক করো।
```

```text
আমার সাইটটা রিডিজাইন করো: https://mysite.com। লেখা আর লিংক একই রাখো।
```

```text
আমি একটা কনটেন্ট রাইটিং টুল বানাতে চাই। রিসার্চ করে ওয়েবসাইট বানিয়ে দাও।
```

```text
আমার ল্যান্ডিং পেজটা দেখে বলো, সবচেয়ে জরুরি পাঁচটা সমস্যা কী। কিছু চেঞ্জ কোরো না।
```

```text
হিরোটা দুর্বল লাগছে। শুধু ওই অংশটা আরও সাহসী করো, বাকিটা যেমন আছে তেমন থাকুক।
```

```text
আমার অ্যাপের হোমপেজের কপি লিখে দাও।
```

**What happens next**

1. The agent restates what it understood and asks the remaining gaps **once** (with a “You decide” option on each).
2. It shows a one-screen plan. You say **go**.
3. It builds the homepage, shows screenshots, then the rest.
4. It hands you every open `[[CONFIRM]]` item and a launch checklist.

Tips: say “you decide” when you are unsure · send 1–3 sites you like · never paste passwords or API keys in chat.

---

## Features

**Anti-slop checker.** `lint-slop.mjs` looks for the visual and copy patterns people now read as generated — purple glow, gradient headlines, stacked uppercase labels, identical feature cards, invented social proof, the 2026 “tasteful default”, and more. About 50 tells, each with a positive move (what to do instead). Tiers:

| Tier | Meaning |
|---|---|
| **BAN** | One occurrence already reads as generated. It must go, unless you or the real brand asked for it (waived in `.unslopsite/waivers.json` with a reason). |
| **CAP** | Fine once with intent; a tell when repeated or stacked. |
| **CONTEXT / notes** | Counts only together with others. |
| **Finish** | Craft leftovers (ungated hover, skipped heading levels). |
| **FLOOR** | Usability problems. These **block the hand-over** but are reported separately from the AI-look score, because real human sites trip them too. |

The hand-over target is **0 open BAN tells, a clean web-floor line, and at most one remaining CAP**. Distinct tells are counted, not weighted points: 0–1 low, 2–3 medium, 4+ high (the scale Adrian Krebs used on 1,590 Show HN pages). Lint gives flags, not a final verdict — a person still looks at screenshots.

**Usability floor.** The page must stay operable: zoom is on, keyboard focus is visible, buttons and links are real controls (not clickable `div`s), and fields have labels, not only placeholders. A beautiful page that a keyboard or zoom user cannot use does not ship.

**Alive controls and craft checks.** Every control answers hover, press and focus (hover is gated to fine pointers, so touch screens are not sticky). Type, spacing, edges and motion follow measured craft values. Before hand-over the page is scored against a taste benchmark of real top sites (average ≥ 4.0, every axis ≥ 3) and a craft score ≥ 90.

**Copy lint.** `copy-lint.mjs` runs without a browser. It flags contrast-frame lines, stacked reassurances, choppy fragments, virtue words, stock phrases, and text that narrates the screen. Claims need a source or a `[[CONFIRM]]`.

**Hand-made guide.** `references/hand-made.md` covers both failures (obvious slop and the stripped “tasteful default”), a picture ladder (your material first; never a fake product, person or place), a competitor-swap test for copy, three owner-only details per page, and a done checklist.

**Compositions.** `references/compositions.md` and the section starters in `assets/sections/` are layouts to mix — not a card kit to repeat. The page is planned as screens, with a budget of about 80 words on the first one, and the main action placed for that visitor’s job.

**Compare and screenshots.** `compare.mjs` puts 2–3 directions, or before and after, side by side at 1440px and 390px. `shoot.mjs` and `critique.mjs` capture and review screens. You choose a look by looking, not by reading a palette name.

**Audit with history.** Audit mode writes `.unslopsite/audit/AUDIT.md` with an AI-look verdict, 8 scores, and P0 / P1 / P2 fixes with evidence. Each visit is saved. The next audit opens with what got better or worse. Floor issues are P0. Audit does not change your files.

**Discovery and teardown (v4).** `teardown.mjs` loads 3–6 competitor sites, saves desktop, phone and full-page screenshots, and writes `TEARDOWN.md`: a 23-signal matrix (call and WhatsApp links, booking, prices, hours, map, reviews, named team, JSON-LD, Bangla content, AI-look tells…), the table stakes most of them have, and the gaps almost nobody fills. Gaps become the positioning. `references/niche-playbooks.md` gives 12 starting archetypes (clinic, restaurant, SaaS, shop, school, nonprofit…); `references/inferred-requirements.md` lists what clients forget (legal pages, data-protection notices including Bangladesh's 2026 Act, local payment and contact habits).

**Components without the slop.** `references/component-selection.md` compares shadcn/ui, Radix, Base UI, coss ui (ex Origin UI), Magic UI, Aceternity, React Bits, Motion Primitives, 21st.dev and others: stars, licence (React Bits has a Commons Clause; Aceternity and Tailwind Plus have their own terms) and a 14-row list of effects that now read as AI-made, with when each is still allowed.

**Register and rhythm (v4).** Every direction names a register (Quiet, Confident or Loud), five range settings and one X-factor a visitor would describe later. New checks catch the "okay" page: `same-rhythm` (the same side-by-side layout three times in a row), `word-stretch` (three sections in a row with no picture) and `modest-focal` (the product hero under 40% of the first screen). The taste benchmark now uses niche references (clinic, fintech, commerce, hospitality, education, nonprofit, local) and needs a hostile verdict that is not "okay".

**Idea research.** Idea mode looks up buyers, 5–10 competitors, features, pricing and search intent, and writes `RESEARCH.md` **with sources**. You approve one plan. Then it builds. Anything not built yet is labelled as planned or sits behind a waitlist — never shown as live.

**No invented facts.** Missing proof, quotes, counts, logos or photos become a visible `[[CONFIRM: what is needed]]`, or the section is left out. The agent will not invent a testimonial, a user count, or a picture of a person who does not exist.

Also included: a mandatory distinctive direction (a “default twin”, three directions, a mirror test) before any code; colour from your brand in OKLCH; motion that has a job; speed budgets; Bangla-aware typography; and a redesign check that no link, form or tracking ID was dropped (`kept.mjs`).

---

## What you get

The skill writes ordinary files in your project. Nothing is hidden in a cloud account.

| File | From |
|---|---|
| The site itself (HTML / CSS / JS, or your stack) | Build, Redesign, Idea (after approval) |
| `BRIEF.md` | Build — what you said, what came from your docs, and what the agent decided, with reasons |
| `DESIGN.md` | Build / Redesign — tokens, type, the chosen direction |
| `COPY.md` | Copy mode, and any mode that writes page text |
| `RESEARCH.md` | Idea mode — findings with sources, plus the plan you approved |
| `.unslopsite/audit/AUDIT.md` and screenshots | Audit and Redesign |
| `.unslopsite/compare/compare.html` | Side-by-side directions or before/after, at 1440 and 390 |
| `.unslopsite/kept-before.json` (and `dropped.json` if you drop something on purpose) | Redesign |
| Open `[[CONFIRM]]` items and a launch checklist | Every hand-over |

The agent stops at **code ready + a launch checklist**. It does not publish, buy a domain, or connect accounts.

---

## Demo

A full multi-page sample built from a one-line prompt ("a dental clinic in Dhaka"; the clinic is fictional, the competitor research is real) lives at [`examples/dental-dhaka/`](examples/dental-dhaka/): eight pages including a Bangla home, a working booking board as the hero, every price on the page, plus its `BRIEF.md`, `TEARDOWN.md`, `RESEARCH.md`, `DESIGN.md` and benchmark score.

![Dental sample, first screen](examples/dental-dhaka/shots/home-1440.png)

A sample landing page for this skill — built from the same facts as this README, with no invented metrics or testimonials — lives at [`examples/unslopsite/index.html`](examples/unslopsite/index.html). Clone the repo and open that file in a browser.

The fixtures under `evals/fixtures/` are smaller test pages the checker is run against (a typical slop page, a cleaner page, a “tasteful default” page, and a Bangla page). They are for tests, not a public showcase.

| Typical AI look | What this skill aims for |
|---|---|
| Centred slogan, glow, stacked uppercase labels, six identical cards, unsourced “Trusted by…” | The product in the first screen, real proof or none, one signature idea, controls that answer the hand, facts marked `[[CONFIRM]]` until you confirm them |

There are no before/after screenshots in this repository yet. If you have a public before and after you are willing to share, a pull request is welcome.

---

## Compared with other skills

Figures below are GitHub stars, read from the GitHub API on 2026-12-05 (Asia/Dhaka), and the highest skills.sh install count in that repo the same day. Stars and installs measure reach, not output quality; install counts can be inflated by forks and mirrors. The full 66-row table, method, and take/reject notes are in [`docs/research.md`](docs/research.md). Ideas were taken in our own words; no code or text was copied.

| Skill | Stars | What it is best at | How UnSlopSite relates |
|---|---|---|---|
| [anthropics/skills · frontend-design](https://github.com/anthropics/skills) | 204.5k | Grounding the look in the subject | Already in since v2. It has no facts rule and no intake for non-coders. |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 159.0k | Breadth of style menus | We reject the menu model: a shared list becomes the next default. |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | 125.7k | Picture-first pages, hover layer, render checks | We took the alive layer and empty-area thinking. We reject shared photo libraries. |
| [Impeccable](https://github.com/pbakaus/impeccable) | 122.2k | Design verbs, critique | Already in since v3 (modes, P-severity audits). It has 23 commands to learn. |
| [Hallmark](https://github.com/Nutlope/hallmark) | 67.0k | Floor tiers, kept wiring, compare page | Already in since v3. The compare page is our own `compare.mjs`. We reject shared asset libraries and paid image APIs. |
| [marketingskills](https://github.com/coreyhaines31/marketingskills) | 64.4k | Copy, CRO, AI SEO | We took answer-first copy and agent-readable notes, as one skill, not 53. |

Useful ideas also came from smaller repos, including [unslop-anything](https://github.com/erkamyaman/unslop-anything) (2.9k), [unslop-ui](https://github.com/felipebasurto/unslop-ui) (1.1k), [jakubkrehel/skills](https://github.com/jakubkrehel/skills) (13.6k) and [interface-design](https://github.com/Dammyjay93/interface-design) (6.1k).

What we consistently rejected: shared style menus and “make it look like Linear” brand clones; dealt photo libraries; paid or cloud dependencies; random seeds as a stand-in for specificity; invented weights, uplift numbers, or product names.

UnSlopSite is the skill that keeps a **facts rule**, a **usability floor** separate from the AI-look score, **one install** with modes picked from plain words (including Bangla), and **scripts that run on your machine**.

---

## What's inside

```text
unslopsite/
├── SKILL.md              # lean router: picks the mode, shared rules, gates
├── modes/                # discover · build · site · idea · redesign · audit · polish · copy (one loaded per task)
├── references/           # shared core, loaded on demand (direction, anatomy, craft, slop, copy, SEO, critique…)
├── assets/               # BRIEF/DESIGN/COPY/RESEARCH templates, tokens, motion, section starters
├── scripts/              # teardown · audit-report · kept · copy-lint · lint-slop · compare · critique · shoot · benchmark · audit-site
├── evals/                # triggers, routing, briefs, fixtures, rubric, selftest.mjs
├── examples/dental-dhaka/ # v4 multi-page sample from a one-line prompt (fictional clinic, real research)
├── examples/unslopsite/  # sample landing page you can open in a browser
├── docs/research.md      # the research behind v3.1 and v4.0 (skills, discovery methods, components, niche evidence)
└── .claude-plugin/       # Claude Code marketplace manifests
```

Optional scripts: `teardown`, `audit-report`, `kept`, `copy-lint`, `lint-slop`, `compare`, `critique`, `shoot`, `benchmark`, `audit-site`. `node evals/selftest.mjs` proves they work.

---

## FAQ

**Do I have to name a mode?**
No. Describe what you want. If two modes fit, the agent asks one plain question.

**Does it work in Bangla?**
Yes. Prompts, copy and typography can be in বাংলা. You can mix languages.

**Will it invent testimonials, user counts or photos?**
No. Missing facts become `[[CONFIRM: …]]`, or that section is left out.

**Do I need Node.js or Playwright?**
Node.js is needed for the one-line installer. Playwright is optional, and only for the screenshot and lint scripts. The agent’s own browser tool is enough to work.

**Is it only for SaaS?**
No longer. Since v4.0 it researches any niche first (12 archetype playbooks to start from, a competitor teardown, inferred requirements). SaaS, tech and founder sites still have the deepest references; the dental clinic sample shows a local business.

**Can it publish my site or buy a domain?**
No. It stops at code ready plus a launch checklist.

**How is this different from frontend-design, taste-skill or Impeccable?**
Those are strong at look, verbs and critique. UnSlopSite adds a facts rule, a usability floor, automatic mode picking for non-coders (including Bangla), idea research with sources, redesign wiring checks, and audit history. See [Compared with other skills](#compared-with-other-skills) and [`docs/research.md`](docs/research.md).

**I already have a site that looks “AI-made”. Where do I start?**
Paste the URL and say “review this, don’t change anything” (Audit), or “redesign this, keep my text and links” (Redesign).

---

## Limits (honest)

- Any niche works since v4.0, but SaaS, tech and founder sites still have the deepest measured references; niche playbooks are starting points, and the teardown is what makes them specific.
- `teardown.mjs` reads one load of each home page; some sites block automated browsers (Cloudflare), and those are listed as failed, not guessed.
- Benchmark scores are self-scored by the agent from screenshots; the measured numbers (lint, focal share, rhythm) are the objective part.
- Idea mode needs an agent with web search; without it, research is limited to links you give.
- Lint gives **flags, not verdicts** — good human sites trip some signals too. Screenshots still matter.
- The lint cannot feel hover or press states, or judge a photograph; the agent must try the page itself. Floor checks were tested on fixtures and 8 real sites.
- Doesn’t publish, buy domains, or connect accounts.
- Legal drafts are drafts, not advice.
- The site study is dated **November 2026**; the skills study is dated **December 2026**. See `references/slop-tells.md` and `docs/research.md`.

---

## Contributing

New AI cliché, better question, or a changed install path? See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## License

[MIT](LICENSE) © 2026 [Al Amin](https://github.com/Biznift)

---

## Credits and inspiration

v3.0 adapts ideas (rewritten, no code or text copied) from: [Hallmark](https://github.com/Nutlope/hallmark) (MIT) for
page anatomy by visitor job, the mirror test, hero-first cold review, the screen budget and the redesign "kept" check;
[Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0) for command-per-file routing, surface modes, scope-sovereign
polish verbs and P-severity audits; [Superdesign](https://github.com/superdesigndev/superdesign-skill) (MIT) for side-by-side
variants; [marketingskills](https://github.com/coreyhaines31/marketingskills) (MIT) for sourced competitor research;
[taste-skill](https://github.com/Leonxlnx/taste-skill), Anthropic's
[frontend-design](https://github.com/anthropics/skills) and Vercel's
[Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) as in v2.
v3.1 adds ideas (rewritten; `_floor.mjs` and `compare.mjs` are our own code) from
[unslop-anything](https://github.com/erkamyaman/unslop-anything) (MIT: web floor, the "tasteful default", audit visits),
[unslop-ui](https://github.com/felipebasurto/unslop-ui) (MIT: subtitle reflex, botsplaining, real-state test),
[jakubkrehel/skills](https://github.com/jakubkrehel/skills) (MIT: exact detail values),
[interface-design](https://github.com/Dammyjay93/interface-design) (MIT: token names that evoke the product),
[cinematic-ui](https://github.com/akseolabs-seo/cinematic-ui) (MIT: "anti-slop slop", competitor swap, reference collision),
[Illyism/seo-skills](https://github.com/Illyism/seo-skills) (MIT: answer first, mechanism over feeling),
[oil-ui](https://github.com/oil-oil/oil-ui) and [huashu-design](https://github.com/alchaincyf/huashu-design) (MIT: directions shown side by side),
[addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) (MIT: honest `llms.txt` stance).
