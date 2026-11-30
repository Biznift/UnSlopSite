# UnSlopSite

**An Agent Skill that makes AI coding agents build SaaS and tech websites that look professionally designed, not like generic "AI slop".**

Made for non-coders and vibe coders. You describe your product in plain words (English or বাংলা). The agent asks a few
simple questions (or decides for you), writes a short brief, builds the site, takes screenshots on laptop and phone
sizes, checks its own work, and hands you a launch checklist.

> Works with Claude Code, Cursor, OpenAI Codex, Gemini CLI, Windsurf, GitHub Copilot, OpenCode, Cline, Roo Code,
> and any tool that supports the open [Agent Skills](https://agentskills.io) format, including Lovable and Bolt.

---

## Why

AI site builders tend to produce the same page: centred headline, purple glow, a row of tiny UPPERCASE labels,
six identical feature cards, and "Trusted by 10,000+ teams" that nobody can check. In a review of 68 AI-built SaaS
sites and 20 well-known human-built ones (Nov 2026), the difference was rarely a font or a colour. It was **content**:

- the best sites **show the product** in the first screen;
- their **proof is real** (or they don't fake it);
- their headline names **a specific thing for a specific person**;
- they have **one signature idea**, not a stack of effects;
- they **finish the basics** (page descriptions, icons, legal pages, pricing in the menu).

This skill turns those findings into a process the agent follows every time.

## What it does

| You say… | The skill… |
|---|---|
| "Build a website for my app" | **New build:** reads your full context → asks all remaining questions in **one** batch (skips decide for you) → writes `BRIEF.md` → modern UI recipe + direction for *your* product → builds → screenshots + checks → launch checklist |
| "Redesign my site" / a link | **Redesign:** reads your current site first (nothing changes) → asks what to keep → works on a copy → keeps your words, addresses, logo, forms and tracking unless you say otherwise → shows what changed and what stayed |
| "Review my site" | **Review only:** screenshots + checks → top 5 fixes in plain words, scores → no changes |

Highlights:
- **One question batch.** After reading your prompt and docs, it asks everything still needed once. Answer what you want; the rest it decides for this product.
- **"You decide" on every question.** It decides design choices for you, but **never invents facts** (customers, numbers, prices, reviews). Missing facts become visible `[[CONFIRM: …]]` notes.
- **Doesn't look AI-made, including the 2026 look (v2.0):** before any code it writes down the page an AI tool would make for your prompt (the "default twin", including the newer cream-serif-terracotta version), then three directions that differ from it, each borrowing one quality from a real site (Linear, Resend, PostHog, Clerk…). A BAN/CAP list of ~45 tells with a fix for each, a linter that catches the second-wave ones (floating pill nav, "A · B · C" labels, card kit, stat banners, "it isn't just X, it's Y", default names like Priya and Marcus Chen), and a screenshot self-critique loop with a fresh-eyes reviewer and a hard gate before hand-over.
- **Copy and SEO copy (v2.0):** diagnose the copy first (keep your real voice), Julian Shapiro's structure and reviewer questions, declined claims say what proof would unlock them, and one search intent per page with the keyword placed once in the right places, never stuffed.
- **Speed budgets measured (v2.0):** the linter reports lab LCP, CLS, page weight, JavaScript, CSS, font files and third-party hosts against the budgets.
- **Modern UI recipes (v1.3):** composition patterns (asymmetric hero, workflow chapters, sticky story, uneven bento), product window chrome, approved treatments (light nav blur, one brand wash, grain) — without AI-slop stacks. Starters in `assets/sections/`.
- **Speaks your language.** Bangla in, Bangla out, with proper Bangla fonts and spacing on the site.
- **Checks its own work:** screenshots at 1440px and 390px, a deterministic "AI-look" lint, accessibility, speed and SEO basics.
- **SaaS-aware:** different page plans for B2B SaaS, AI tools, developer tools, consumer apps, pre-launch waitlists, solo micro-SaaS and **founder / personal-brand sites** (the one-person website with several products).
- **Motion with a job (v1.1):**
  - Every page gets one signature motion that shows the product doing its real work, plus 2–4 supporting patterns.
  - The rest of the page stays calm, and reduced-motion is always handled.
  - Copy-paste `motion.css` + `motion.js` cover product-UI demos, tabs, sticky stories, timelines, line reveals, spotlight cards and more, with no build step.
  - Motion slop such as fade-up on every section, preloaders, typewriter headlines and glow cursors gets flagged.
- **Colour from your brand (v1.1):**
  - A full palette is derived from your brand colour in OKLCH, with tinted neutrals and a dark theme.
  - It avoids the AI colour defaults beyond purple: Tailwind blue, teal on dark, neon on black, cream + terracotta.
- **A 100-point craft bar:** hierarchy, **composition & surface**, interactive states, invisible details and imagery are scored honestly before hand-over.
- **Your real features, in motion (v1.2):** reads your app's routes, menus, APIs and docs, picks 3–5 real flows, and shows each one as a small animated copy of your app (click → type → result), labelled "Illustration with sample data". Only when your content calls for it.
- **Copy that sells (v1.2):** positioning first, your buyers' own words, proven hero formulas, tagline drafts you approve, one clear button, objections answered, a list of AI-sounding words to rewrite.
- **One-person sites that stay alive (v1.2):** proof-first intro, live GitHub/post/product data, /now and build log, one main button per visitor type, English + বাংলা on separate pages, an optional ⌘K menu and a monthly check-up.
- **SEO and speed built in (v1.2):** titles, descriptions, honest structured data (no fake ratings), social images, sitemap, comparison pages, an optional `llms.txt`, and Core Web Vitals budgets.

## Before / after

| Before (typical AI output) | After (with UnSlopSite) |
|---|---|
| [Skreno demo — AI-look starting point](https://www.skreno.ai/r/db13f1e7-7ff1-4ab0-8099-db9a97c6fe5a) | _Demo coming soon — after look will be linked here._ |

---

## Install

The skill is one folder named `unslopsite` with a `SKILL.md` inside. Installing = putting that folder where your
agent looks for skills.

### Easiest: one command (works for most agents)
Needs [Node.js](https://nodejs.org). Uses the open-source [`skills`](https://github.com/vercel-labs/skills) installer.
```bash
npx skills add Biznift/UnSlopSite          # this project
npx skills add Biznift/UnSlopSite -g       # all your projects
npx skills add Biznift/UnSlopSite -a claude-code   # pick an agent (cursor, codex, gemini-cli, …)
```

### Claude Code
**As a plugin** (easy updates):
```
/plugin marketplace add Biznift/UnSlopSite
/plugin install unslopsite@unslopsite
```
or in a terminal: `claude plugin marketplace add Biznift/UnSlopSite` then `claude plugin install unslopsite@unslopsite`.
Plugin skills show up as `/unslopsite:unslopsite`.

**As a plain skill:**
```bash
git clone https://github.com/Biznift/UnSlopSite ~/.claude/skills/unslopsite    # all projects
git clone https://github.com/Biznift/UnSlopSite .claude/skills/unslopsite      # this project only
```

### Cursor
```bash
git clone https://github.com/Biznift/UnSlopSite .cursor/skills/unslopsite      # this project
git clone https://github.com/Biznift/UnSlopSite ~/.cursor/skills/unslopsite    # all projects
```
Cursor also reads `.agents/skills/` and `.claude/skills/`.

### OpenAI Codex
```bash
git clone https://github.com/Biznift/UnSlopSite .agents/skills/unslopsite       # this repo
git clone https://github.com/Biznift/UnSlopSite ~/.agents/skills/unslopsite     # all repos
```
Or ask Codex: `$skill-installer install the skill from https://github.com/Biznift/UnSlopSite`. Use it with `$unslopsite` or let Codex pick it automatically.

### Gemini CLI
```bash
gemini skills install https://github.com/Biznift/UnSlopSite.git --consent
```
or clone into `.gemini/skills/` (project) / `~/.gemini/skills/` (all projects). `.agents/skills/` works too.

### Windsurf
```bash
git clone https://github.com/Biznift/UnSlopSite .agents/skills/unslopsite      # this project
git clone https://github.com/Biznift/UnSlopSite ~/.agents/skills/unslopsite    # all projects
```
Current Windsurf docs list `.devin/skills/` (project) and `~/.config/devin/skills/` (global) as the main folders and also read
`.agents/skills/` and the older `.windsurf/skills/`. Use it with `/unslopsite`.

### GitHub Copilot (VS Code agent mode, Copilot CLI, coding agent)
```bash
git clone https://github.com/Biznift/UnSlopSite .github/skills/unslopsite       # this repo
git clone https://github.com/Biznift/UnSlopSite ~/.copilot/skills/unslopsite    # personal
```
`.agents/skills/` and `.claude/skills/` also work. (The `gh skill` command in GitHub CLI is in preview; cloning is the reliable way.)

### OpenCode
```bash
git clone https://github.com/Biznift/UnSlopSite .opencode/skills/unslopsite          # project
git clone https://github.com/Biznift/UnSlopSite ~/.config/opencode/skills/unslopsite # global
```
OpenCode also reads `.claude/skills/` and `.agents/skills/`.

### Cline
```bash
git clone https://github.com/Biznift/UnSlopSite .cline/skills/unslopsite     # project
git clone https://github.com/Biznift/UnSlopSite ~/.cline/skills/unslopsite   # global
```

### Roo Code
```bash
git clone https://github.com/Biznift/UnSlopSite .roo/skills/unslopsite       # project
git clone https://github.com/Biznift/UnSlopSite ~/.roo/skills/unslopsite     # global
```

### Lovable
**Workspace settings → Skills → Add → Import from GitHub**, paste `https://github.com/Biznift/UnSlopSite`.
Or **Upload ZIP** with the release zip. (Personal skills: **Account settings → Skills**.) Type `/` in chat to use it.

### Bolt
**Skills library → Add skill → From GitHub** and enter the repository URL. If the repo isn't offered, create a skill
manually and paste the contents of `SKILL.md` (Bolt's file import accepts `.md` files and zips of Markdown files only).

### Any other chat builder (v0, Replit, Base44, …)
Paste the contents of `SKILL.md` into the tool's project instructions / knowledge / custom instructions, then attach or
paste the reference files you need (for example `references/intake.md` and `references/slop-tells.md`). The scripts won't
run there; the skill falls back to its manual checklist.

### Download without git
On GitHub click **Code → Download ZIP** (or download the zip from **Releases**), unzip, rename the folder to
`unslopsite` if needed, and move it into one of the folders above.

### Optional: enable the checking scripts
The screenshot and lint scripts need [Node.js](https://nodejs.org) 18+ and Playwright, installed once in your website project:
```bash
npm i -D playwright
npx playwright install chromium
npx playwright install ffmpeg      # only if you want motion recordings (shoot.mjs --video)
```
Without them, everything still works. The agent uses a manual checklist instead.

Useful flags:
- `shoot.mjs --video`: a short scroll recording of the motion.
- `shoot.mjs --reduced-motion`: the calm version.
- `shoot.mjs --scale 1`: phone shots at 390px wide instead of 780px (2×).
- `audit-site.mjs --top-level`: skip deep blog or shop pages.

---

## How to use it (examples)

You don't need special words. Just ask:

```
Build a website for my app. It sends automatic payment reminders for freelancers' invoices.
Free for 5 clients, $9/month after that.
```
```
Here's my product doc (PRD.md). Make the landing page. You decide the design.
```
```
Redesign https://mysite.com. Keep my text and links, make it look modern and trustworthy.
```
```
Review my landing page and tell me the top 5 things to fix. Don't change anything.
```
**বাংলায়:**
```
আমার দোকানের হিসাব রাখার অ্যাপের জন্য একটা ওয়েবসাইট বানাও। মাসে ৳২৯৯। ডিজাইন তুমি ঠিক করো।
```
```
আমার সাইটটা রিডিজাইন করো: https://mysite.com। লেখা আর লিংক একই রাখো।
```

What happens next:
1. The agent says what it understood and asks up to 3 short questions, each with a recommended option and **"You decide"**.
2. It shows you a one-screen plan (pages, homepage outline, decisions it made). Say **go**.
3. It builds the homepage first and shows you screenshots, then the rest.
4. You get a list of anything it needs from you (real logos, prices, quotes) and a launch checklist.

Tips: answer "you decide" whenever you're unsure · send 1–3 websites you like · never paste passwords or API keys in chat.

## What's inside

```
unslopsite/
├── SKILL.md                 # the router the agent reads first (short)
├── references/              # loaded only when needed
│   ├── intake.md  question-bank.md  redesign.md  direction.md
│   ├── slop-tells.md (dated)  typography.md (incl. Bangla)  color-tokens.md  layout-spacing.md
│   ├── saas-pages.md (incl. founder subtype)  section-patterns.md  copy.md  visuals.md
│   ├── motion.md (motion system)  craft.md (craft bar /100)
│   └── a11y-perf-seo.md (+ launch checklist)  qa-checklist.md  glossary.md (EN + বাংলা)
├── assets/                  # BRIEF + DESIGN templates, tokens.css, motion.css + motion.js, directions.json (11, with motion personalities)
├── scripts/                 # shoot.mjs, lint-slop.mjs, audit-site.mjs (optional, Node + Playwright)
├── evals/                   # trigger queries, intake scenarios, briefs, rubric, test pages
└── .claude-plugin/          # Claude Code plugin + marketplace manifests
```

## Limits (honest)
- SaaS, tech and founder/personal-brand sites first. E-commerce or restaurants will work, but the page plans are SaaS-focused.
- Motion and craft are judged from screenshots, a recording and lint checks. "Feel" (a spring's bounce, a loop's pacing) still needs a human look.
- The "AI-look" lint gives **flags, not verdicts**. Good human-made sites trip some flags too. The agent also looks at the screenshots.
- It doesn't publish your site, buy domains, or connect accounts. It stops at "code ready + launch checklist".
- Legal pages it drafts are drafts, not legal advice.
- The design research behind it is a curated sample from Nov 2026. AI defaults change; see the date in `references/slop-tells.md`.

## Contributing
Found a new AI cliché, a better question, or a changed install path? See [CONTRIBUTING.md](CONTRIBUTING.md).

## License
[MIT](LICENSE) © 2026 Al Amin
