<p align="center">
  <img src="assets/readme-cover.svg" alt="UnSlopSite — websites that look designed, not generated" width="100%">
</p>

<p align="center">
  <strong>One Agent Skill, six modes: build, research an idea, redesign, audit, polish and write websites that look carefully designed — not like generic AI output.</strong>
</p>

<p align="center">
  <a href="https://github.com/Biznift/UnSlopSite/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0d9488?style=flat-square" alt="MIT License"></a>
  <a href="https://github.com/Biznift/UnSlopSite/blob/main/VERSION"><img src="https://img.shields.io/badge/version-3.0.0-0f766e?style=flat-square" alt="Version 3.0.0"></a>
  <a href="https://agentskills.io"><img src="https://img.shields.io/badge/format-Agent%20Skills-111827?style=flat-square" alt="Agent Skills format"></a>
  <a href="#install"><img src="https://img.shields.io/badge/install-one%20command-14b8a6?style=flat-square" alt="One-command install"></a>
</p>

<p align="center">
  English or <strong>বাংলা</strong> · Cursor · Claude Code · Codex · Copilot · Gemini · Windsurf · Lovable · Bolt · more
</p>

---

## Why UnSlopSite

AI site builders often ship the same page: centred headline, purple glow, tiny UPPERCASE labels, six identical feature cards, and “Trusted by 10,000+ teams” with no source.

In a review of **68 AI-built** SaaS sites and **20 human-built** benchmarks (Nov 2026), the gap was rarely a font. It was **content and restraint**:

| Strong sites do this | Weak / generated sites do this |
|---|---|
| Show the **product** in the first screen | Abstract orbs, stock art, empty cards |
| Use **real proof** — or omit it | Invented logos, counts, 5-star stacks |
| Name a **specific job for a specific person** | Swap-test slogans (“Unlock possibilities”) |
| Ship **one signature idea** | Stack of glow, glass, pills, and motion |
| Finish basics (meta, favicon, legal, pricing) | Template leftovers |

UnSlopSite turns that into a process the agent follows every time — including the **2026 “tasteful” look** (cream + serif + terracotta, floating pill nav, “A · B · C” labels, card kits).

---

## Six modes, picked for you

You never type a mode name. Say what you want in plain words (English or Bangla) and the skill picks the mode from your
request and what you gave it (a link, files, a doc, or just an idea). If two modes fit, it asks one plain question.

| You say | Mode | What happens |
|---|---|---|
| “Build a website for my app” (+ docs) | **Build** | reads everything → one question batch → `BRIEF.md` → distinctive direction → **hero first, cold review** → full page → lint + screenshot critique + taste benchmark → launch checklist |
| “I want to build a content-writing tool” | **Idea → site** | researches buyers, 5–10 competitors, features, pricing and search intent **with sources** → `RESEARCH.md` + plan → **one approval** → builds the site |
| “Redesign my site” / a link | **Redesign** | records every link, form and tracking ID first → works on a **copy** → refresh / rebuild / reimagine → proves nothing was lost (`kept.mjs`) → before/after |
| “Review / roast my site” | **Audit** | scored report: AI-look verdict, 8 scores, **P0/P1/P2 fixes with evidence**, what works · no file changes |
| “Make the hero bolder” / “too busy” | **Polish** | one named change (bolder, quieter, cleaner, type, colour, motion, de-slop, mobile) · everything else stays |
| “Write my homepage copy” | **Copy** | positioning → buyer’s words → H1/sub/CTA options → sections → SEO titles and meta → `COPY.md` + copy lint |

Built after reading the top skills from source (Impeccable, Hallmark, Superdesign, taste-skill, Anthropic frontend-design,
Vercel guidelines, marketingskills) and keeping what works, rejecting what makes sites look alike. See *Credits* below.

---

## What you get

- **One question batch** after reading your prompt and docs. Unanswered items → sensible defaults for *this* product.
- **“You decide” on choices** — never invented facts. Missing proof becomes `[[CONFIRM: …]]`.
- **Mandatory distinctive direction** — default twin, three directions, a **mirror test** and a six-axis plan critique before any code.
- **Built from the visitor’s job** — where the main action sits and how the page ends, per site type; a screen budget of ~80 words.
- **Hero first** — the first screen is built alone and reviewed cold before the rest exists.
- **BAN/CAP slop list + linter** — ~50 tells with fixes; hard gate before hand-over; copy lint without a browser.
- **Premium craft values** — exact type, spacing, edges, floor CSS; a side-by-side benchmark against real top sites.
- **Product truth** — one source for counts/prices/status; auth-aware CTAs; nav sized to what actually works.
- **Copy + SEO copy** — buyer language, one search intent per page (no stuffing).
- **Motion with a job** · **colour from your brand (OKLCH)** · **speed budgets** · **Bangla-aware type**.
- **Optional scripts** — `audit-report`, `kept`, `copy-lint`, `lint-slop`, `critique`, `shoot`, `benchmark`, `audit-site`. Your agent’s own browser tool is enough without them.

---

## Before / after

| Before (typical AI look) | After (with UnSlopSite) |
|---|---|
| [Skreno demo — AI-look starting point](https://www.skreno.ai/r/db13f1e7-7ff1-4ab0-8099-db9a97c6fe5a) | _Demo coming soon — after look will be linked here._ |

---

## Install

### Quickest (most agents)

Needs [Node.js](https://nodejs.org). Uses the open-source [`skills`](https://github.com/vercel-labs/skills) installer:

```bash
npx skills add Biznift/UnSlopSite          # this project
npx skills add Biznift/UnSlopSite -g       # all projects
npx skills add Biznift/UnSlopSite -a cursor   # pick an agent
```

It is **one skill**: all six modes come with it, so there is nothing else to pick or install.

<details>
<summary><strong>Claude Code</strong></summary>

**Plugin (easy updates):**
```
/plugin marketplace add Biznift/UnSlopSite
/plugin install unslopsite@unslopsite
```
Or: `claude plugin marketplace add Biznift/UnSlopSite` then `claude plugin install unslopsite@unslopsite`.  
Plugin skills show as `/unslopsite:unslopsite`.

**Plain skill:**
```bash
git clone https://github.com/Biznift/UnSlopSite ~/.claude/skills/unslopsite    # all projects
git clone https://github.com/Biznift/UnSlopSite .claude/skills/unslopsite      # this project
```
</details>

<details>
<summary><strong>Cursor</strong></summary>

```bash
git clone https://github.com/Biznift/UnSlopSite .cursor/skills/unslopsite      # this project
git clone https://github.com/Biznift/UnSlopSite ~/.cursor/skills/unslopsite    # all projects
```
Also reads `.agents/skills/` and `.claude/skills/`.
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

GitHub → **Code → Download ZIP** (or **Releases**), unzip, rename folder to `unslopsite`, place it in your agent’s skills folder.

```bash
npm i -D playwright
npx playwright install chromium
npx playwright install ffmpeg   # only for shoot.mjs --video
```

Useful flags: `shoot.mjs --video` · `--reduced-motion` · `--scale 1` · `audit-site.mjs --top-level` · `lint-slop.mjs --strict` · `critique.mjs --round 1`
</details>

---

## How to use it

No special magic words — just ask:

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

**বাংলায়:**

```text
আমার দোকানের হিসাব রাখার অ্যাপের জন্য একটা ওয়েবসাইট বানাও। মাসে ৳২৯৯। ডিজাইন তুমি ঠিক করো।
```

```text
আমার সাইটটা রিডিজাইন করো: https://mysite.com। লেখা আর লিংক একই রাখো।
```

```text
আমি একটা কনটেন্ট রাইটিং টুল বানাতে চাই। রিসার্চ করে ওয়েবসাইট বানিয়ে দাও।
```

**What happens next**

1. Agent restates what it understood and asks remaining gaps **once** (with “You decide”).
2. Shows a one-screen plan → you say **go**.
3. Builds the homepage, shows screenshots, then the rest.
4. Hands you open `[[CONFIRM]]` items + a launch checklist.

Tips: say “you decide” when unsure · send 1–3 sites you like · never paste passwords or API keys in chat.

---

## What’s inside

```text
unslopsite/
├── SKILL.md              # lean router: picks the mode, shared rules, gates
├── modes/                # build · idea · redesign · audit · polish · copy (one loaded per task)
├── references/           # shared core, loaded on demand (direction, anatomy, craft, slop, copy, SEO, critique…)
├── assets/               # BRIEF/DESIGN/COPY/RESEARCH templates, tokens, motion, section starters
├── scripts/              # audit-report · kept · copy-lint · lint-slop · critique · shoot · benchmark · audit-site (optional)
├── evals/                # triggers, briefs, fixtures, rubric
└── .claude-plugin/       # Claude Code marketplace manifests
```

---

## Limits (honest)

- Optimised for **SaaS, tech, and founder** sites. Shops, local businesses and events work (page anatomy covers them), but examples are SaaS-first.
- Idea mode needs an agent with web search; without it, research is limited to links you give.
- Lint gives **flags, not verdicts** — good human sites trip some signals too. Screenshots still matter.
- Doesn’t publish, buy domains, or connect accounts. Stops at **code ready + launch checklist**.
- Legal drafts are drafts, not advice.
- Research sample is dated **Nov 2026** — see `references/slop-tells.md`.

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

## Contributing

New AI cliché, better question, or a changed install path? See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 [Al Amin](https://github.com/Biznift)
