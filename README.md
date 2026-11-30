<p align="center">
  <img src="assets/readme-cover.svg" alt="UnSlopSite — websites that look designed, not generated" width="100%">
</p>

<p align="center">
  <strong>An Agent Skill that makes coding agents build SaaS and tech sites that look carefully designed — not like generic AI output.</strong>
</p>

<p align="center">
  <a href="https://github.com/Biznift/UnSlopSite/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0d9488?style=flat-square" alt="MIT License"></a>
  <a href="https://github.com/Biznift/UnSlopSite/blob/main/VERSION"><img src="https://img.shields.io/badge/version-2.0.0-0f766e?style=flat-square" alt="Version 2.0.0"></a>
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

## Three modes

| You say | The skill |
|---|---|
| “Build a website for my app” | **New build** — reads context → one question batch → `BRIEF.md` → distinctive direction → build → screenshots + lint + critique → launch checklist |
| “Redesign my site” / a URL | **Redesign** — audits first → keep/change → works on a **copy** → keeps words, URLs, logo, forms, tracking unless you say otherwise |
| “Review / roast my site” | **Review only** — top 5 fixes in plain words + scores · **no file changes** |

---

## What you get (v2.0)

- **One question batch** after reading your prompt and docs. Unanswered items → sensible defaults for *this* product.
- **“You decide” on choices** — never invented facts. Missing proof becomes `[[CONFIRM: …]]`.
- **Mandatory distinctive direction** — default twin written down, then three directions that borrow one quality from a real site (Linear, Resend, PostHog, Clerk…).
- **BAN/CAP slop list + second-wave linter** — ~45 tells with fixes; hard gate before hand-over.
- **Self-critique loop** — desktop + phone screenshots, fresh-eyes review, max 3 rounds.
- **Modern UI recipes** — asymmetric hero, chapters, sticky story, bento · starters in `assets/sections/`.
- **Product truth** — one source for counts/prices/status; auth-aware CTAs; nav sized to what actually works.
- **Copy + SEO copy** — buyer language, punch rationed, one search intent per page (no stuffing).
- **Motion with a job** · **colour from your brand (OKLCH)** · **100-point craft bar** · **Bangla-aware type**.
- **Optional scripts** — `shoot.mjs`, `lint-slop.mjs`, `critique.mjs`, `audit-site.mjs` (Node + Playwright). Without them, the manual checklist still runs.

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

**বাংলায়:**

```text
আমার দোকানের হিসাব রাখার অ্যাপের জন্য একটা ওয়েবসাইট বানাও। মাসে ৳২৯৯। ডিজাইন তুমি ঠিক করো।
```

```text
আমার সাইটটা রিডিজাইন করো: https://mysite.com। লেখা আর লিংক একই রাখো।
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
├── SKILL.md              # router the agent reads first
├── references/           # loaded on demand (intake, slop, copy, motion, SEO, critique…)
├── assets/               # BRIEF/DESIGN templates, tokens, motion, section starters, README cover
├── scripts/              # shoot · lint-slop · critique · audit-site (optional)
├── evals/                # triggers, briefs, fixtures, rubric
└── .claude-plugin/       # Claude Code marketplace manifests
```

---

## Limits (honest)

- Optimised for **SaaS, tech, and founder** sites. Shops/restaurants work, but page plans are SaaS-first.
- Lint gives **flags, not verdicts** — good human sites trip some signals too. Screenshots still matter.
- Doesn’t publish, buy domains, or connect accounts. Stops at **code ready + launch checklist**.
- Legal drafts are drafts, not advice.
- Research sample is dated **Nov 2026** — see `references/slop-tells.md`.

---

## Contributing

New AI cliché, better question, or a changed install path? See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 [Al Amin](https://github.com/Biznift)
