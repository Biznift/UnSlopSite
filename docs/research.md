# Skills research: 59 skill repos + 7 lists (v3.1), plus discovery and component research (v4.0), 2026-12-05

The v4.0 additions are in [§ v4.0](#v40-discovery-niches-components-and-the-okay-diagnosis) at the end. This is the research behind UnSlopSite v3.1.0. It answers one question: **what do the most-starred website, UI/UX,
copy, SEO and anti-slop skills do that we don't, and what do they get wrong?** It is written for anyone deciding which
skill to use, and for contributors.

## How it was done
- **Finding candidates:** GitHub repository search sorted by stars (12 queries: frontend design skill, UI/UX skill,
  anti-slop, landing page, SEO skill, design skill, awesome lists, cursor rules…), the skills.sh search API (28 queries:
  landing page, web design, redesign, design system, seo, copywriting, anti slop, accessibility, performance, typography,
  animation, brand, conversion, audit, taste…), and the awesome lists in the table.
- **Stars:** read from the GitHub REST API on 2026-12-05 (Asia/Dhaka), not estimated. Installs: the skills.sh search API
  the same day, highest-installed skill in each repo. Install counts can be inflated by forks and mirrors (dozens of
  "superpowers" mirrors appear) and say nothing about output quality; stars are partly bookmarks.
- **Reading:** every repo was shallow-cloned. "D" = rules, references and scripts read; "S" = SKILL.md and structure read;
  "L" = a list used only to find candidates.
- **Testing:** our own `lint-slop.mjs` was run on real sites (linear.app, stripe.com, vercel.com, notion.com, posthog.com,
  usehallmark.com, impeccable.style) to check the new detectors for false positives.
- **Licences:** ideas only, rewritten in our words. No code or text copied. AGPL code (the Superdesign extension) was not
  opened for reuse. `scripts/_floor.mjs` and `scripts/compare.mjs` are our own code.

## Top 10 by stars (directly relevant skills)
| Skill | Stars | What it is best at | Our verdict |
|---|---|---|---|
| [anthropics/skills · frontend-design](https://github.com/anthropics/skills) | 204.5k | grounding the look in the subject | already in since v2 |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 159.0k | breadth of style menus | anti-example: menus become the next default |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 133.9k | brand DESIGN.md files | rejected: invites look-alikes |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | 125.7k | picture-first pages, hover layer, render checks | took the alive layer and empty-area thinking |
| [Impeccable](https://github.com/pbakaus/impeccable) | 122.2k | design verbs, critique | already in since v3 |
| [Hallmark](https://github.com/Nutlope/hallmark) | 67.0k | floor tiers, kept wiring, compare page | took compare page (own code) |
| [marketingskills](https://github.com/coreyhaines31/marketingskills) | 64.4k | copy, CRO, AI SEO | took answer-first and agent-readable notes |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 62.9k | motion and interaction feel | already covered in motion.md |
| [vercel-labs · web-design-guidelines](https://github.com/vercel-labs/agent-skills) | 35.5k | pinned interface rules, file:line findings | already in |
| [claude-seo](https://github.com/AgriciDaniel/claude-seo) | 34.7k | SEO checks run in code | principle already in the lint |

The most useful **new** sources were smaller: [unslop-anything](https://github.com/erkamyaman/unslop-anything) (2.9k),
[unslop-ui](https://github.com/felipebasurto/unslop-ui) (1.1k), [jakubkrehel/skills](https://github.com/jakubkrehel/skills)
(13.6k), [interface-design](https://github.com/Dammyjay93/interface-design) (6.1k),
[cinematic-ui](https://github.com/akseolabs-seo/cinematic-ui) (144), [Illyism/seo-skills](https://github.com/Illyism/seo-skills) (2.3k),
[oil-ui](https://github.com/oil-oil/oil-ui) (4.3k) and [huashu-design](https://github.com/alchaincyf/huashu-design) (31.7k).

## What we found (the gaps in v3.0)
1. **No web floor.** Our lint never checked clickable `div`s, removed focus outlines, disabled zoom or label-less
   fields. unslop-anything, taste-skill and the accessibility skills all gate on these. A beautiful page that a keyboard or
   zoom user cannot operate is not top 1%. Linear, Stripe and Vercel each failed at least one of these on 2026-12-05.
2. **The "anti-slop slop" failure.** Removing every tell can leave a sterile page: grey on off-white, no pictures, nothing
   answering the mouse. cinematic-ui names it; taste-skill fights it with photographs and a hover layer; our own starter
   CSS shipped buttons with **no hover or press state at all**.
3. **The 2026 "tasteful default" was only partly caught.** Icon-in-a-tinted-square rows, pulsing "live" dots with nothing
   live, ✨ for anything AI, a subtitle under every heading, stacked "No card · Cancel anytime" lines, "Simple. Fast. Secure."
   and text that narrates the screen were not detected.
4. **Conflicting advice in popular skills.** design-taste and web-designer still recommend mono letter-spaced overlines and
   01/02/03 numbering, which unslop-ui, Hallmark and our 68-site study treat as tells. Popularity of advice is why it became a tell.
5. **Choosing a look by reading.** huashu-design and oil-ui show 2–3 directions as pictures before building; our variants
   were optional and had no tool. Non-coders choose better by looking.
6. **No memory between audits.** unslop-anything keeps a visit log and compares; our audits could not say "better since last time".
7. **SEO copy:** answer in the first ~40 words, mechanism over feeling, competitor-swap test, honest `llms.txt` stance
   (optional, never proof of ranking) were missing or implicit.

## What we rejected, and why
Shared style menus and brand clones (ui-ux-pro-max, awesome-design-md, ihlamury, bergside, nothing-design): every user
picks from the same list, so sites converge. Dealt asset libraries (Hallmark themes and photos, taste-skill moments):
same reason, slower. Paid or cloud dependencies (UX Pilot, Superdesign CLI, image APIs, SEO CLIs). Random seeds for
"creativity" (antialgorithm): random is not specific. Invented weights and uplift numbers (geo-seo-claude). Invented
copy (web-designer's "invent product names"): our facts rule wins.

## Full table (sorted by stars)
| # | Skill | Repo | Stars | Licence | skills.sh installs (top skill) | Read | Strong | Weak | Our call |
|---|---|---|---|---|---|---|---|---|---|
| 1 | frontend-design (Anthropic) | [anthropics/skills](https://github.com/anthropics/skills) | 204.5k | see repo | 1.21M | D | Grounds the look in the subject; plan vs 'the generic default'; 'spend boldness in one place'; screenshot critique. | Short; no checks, no facts rule, no intake for non-coders. | Already in (v2). Keep the 'compare with the default twin' step. |
| 2 | ui-ux-pro-max | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 159.0k | MIT | 491.6k | D | Breadth: styles, palettes, font pairs, 22 stacks, many agents in one install. | A shared menu becomes the next default; its own site trips 6 BANs; counts on site and manifest disagree. | Reject the menu model (anti-example). |
| 3 | awesome-design-md | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 133.9k | MIT | – | S | DESIGN.md files describing famous brands' systems; easy to drop in. | Invites look-alikes of Linear/Stripe/etc.; style borrowing, not product facts. | Reject 'style of <brand>'. Keep DESIGN.md as the project's own record (already). |
| 4 | taste-skill 2.5 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 125.7k | MIT | 865.7k | D | One skill; copy first; page planned as screens; real photographs; hover micro-animations required; gate.mjs + consistency.mjs render checks (empty-area, visual-empty, focus-ring, skip-link, heading-order). | Heavy kit (photo library, dealt 'moments', WebGL scenes); dealt assets converge across users; prescriptive house rules (no captions ever). | Take: alive layer, picture-first, render checks for empty areas and focus. Reject dealt libraries. |
| 5 | agent-skills (frontend-ui-engineering) | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 122.8k | MIT | 98.6k | S | Engineering discipline for UI: a11y, performance, states, 'design-aware engineer' bar. | Generic on look; no anti-slop specifics. | Take nothing new (covered by a11y-perf-seo). |
| 6 | Impeccable 4.12 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 122.2k | Apache-2.0 | 460.3k | D | Command per file; bolder/quieter/distill; critique with heuristics and P0–P3; specificity verdict. | 23 commands to learn; launcher binary; its own site trips 8 BANs. | Already in (v3 modes). Nothing new this pass. |
| 7 | awesome-claude-skills (Composio) | [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | 81.0k | see repo | 5.2k | L | Discovery list. | Lists, no quality signal. | Used to find candidates only. |
| 8 | Hallmark 2.0 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 67.0k | MIT | 140.9k | D | Floor/Reflex/Finish tiers; anatomy by visitor job; mirror test; hero-first; kept wiring + compare page; now image generation (Together API) and a lint hook. | Dealt themes and a shared photo library; verbs gated on naming the skill; image gen needs a paid key. | Already in (v3). Take compare page as our own compare.mjs. Reject shared library and paid image dependency. |
| 9 | marketingskills (53) | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 64.4k | MIT | 278.4k | D | Shared product context file; sourced competitor profiles; ai-seo routing (answer accuracy, agent readiness, citations vs recommendations). | 53 separate skills; AEO advice changes fast. | Take: answer-first + agent-readable notes in seo-copy. Keep one skill. |
| 10 | emil-design-eng / apple-design | [emilkowalski/skills](https://github.com/emilkowalski/skills) | 62.9k | MIT | 509.6k | S | Motion and interaction feel from a respected design engineer; review-animations. | Asks to wait for a question first; no page building. | Motion rules already in motion.md; nothing new. |
| 11 | awesome-claude-code | [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | 59.4k | see repo | – | L | Discovery list. | No quality signal. | Discovery only. |
| 12 | agentic-awesome-skills | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 50.8k | MIT | 3.6k | L | 3,000+ skills catalogue. | Volume over curation. | Discovery only. |
| 13 | awesome-cursorrules | [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | 41.2k | CC0-1.0 | – | L | Large rules collection (framework rules). | Mostly code-style rules, little design. | Discovery only; no design rule worth taking. |
| 14 | awesome-agent-skills | [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | 37.8k | MIT | – | L | 1000+ skills incl. official team skills. | List only. | Discovery only. |
| 15 | web-design-guidelines (Vercel) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 35.5k | see repo | 962.3k | D | Pinned upstream rules with SHA; terse file:line findings. | Review only; no build. | Already in (pinned rules, file:line evidence). |
| 16 | claude-seo | [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | 34.7k | MIT | 11.8k | S | 29 sub-skills; code-run page checks (page_checks.py) so counts are repeatable; schema, E-E-A-T, GEO. | Very large; many extensions need paid APIs. | Take the principle (mechanical checks in code; already in lint finish list). Reject the size. |
| 17 | huashu-design | [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | 31.7k | MIT | 56.1k | S | Three first-draft directions for every new design before building; expert review scoring; 'output must not be recognisable as AI'. | Chinese-only; broad (slides, video, app store art). | Take 'show directions first' as default (compare.mjs).  |
| 18 | gsap-skills (official) | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 19.6k | MIT | 106.7k | S | Correct GSAP usage, performance, ScrollTrigger. | Library-specific; motion for its own sake if misused. | Reference only for projects already on GSAP. |
| 19 | stop-slop | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | 19.4k | MIT | 21.7k | S | Prose: filler phrases, binary contrasts, negative listings, dramatic fragmentation. | Prose-only; 'remove all adverbs' too absolute. | Mostly covered by copy-tells; staccato check added. |
| 20 | stitch-skills (design-md) | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | 16.6k | Apache-2.0 | 70.3k | S | Extract DESIGN.md from source code; prompt enhancement for Stitch. | Tied to Stitch MCP. | Idea already in redesign (read tokens first). |
| 21 | garden-skills web-design-engineer | [ConardLi/garden-skills](https://github.com/ConardLi/garden-skills) | 16.3k | MIT | 10.9k | S | 'Stunning, not functional' bar; respects design systems; broad artifact types. | Generic aesthetic guidance; Chinese-first. | Nothing new. |
| 22 | no-ai-slop | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | 14.0k | MIT | 34.0k | S | Edit vs Detect modes; keeps the writer's voice; 'what changed' section. | Prose only. | Covered by copy mode. |
| 23 | better-ui / better-typography | [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | 13.6k | MIT | 50.9k | D | Exact values: outer radius = inner + padding; hover only under (hover:hover); icon stroke matches text weight; currentColor; overscroll-behavior: contain; detection→fix table. | Product-UI focused; split into many small skills. | Take the exact details (hand-made.md §7, radius-nesting note, hover gating in tokens.css). |
| 24 | geo-seo-claude | [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) | 12.1k | MIT | – | S | GEO audit with citability scoring, AI crawler access, brand mentions, schema; weighted score. | Uplift numbers quoted as fact (30–115%); scoring weights are invented. | Reject the invented weights. Keep our 'normal SEO first' stance. |
| 25 | ui-skills | [ibelick/ui-skills](https://github.com/ibelick/ui-skills) | 11.7k | MIT | 30.4k | S | Small focused fixes (motion performance, baseline UI). | Thin; repo is mostly the site. | Nothing new. |
| 26 | scroll-world | [oso95/scroll-world](https://github.com/oso95/scroll-world) | 11.6k | MIT | – | S | Immersive scroll-scrubbed 3D world from video generation. | Heavy video pipeline and paid models; a gimmick for most SaaS. | Reject for default; not our users' need. |
| 27 | transitions.dev | [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 6.7k | see repo | – | S | 43+ crafted transitions; deterministic scan then fix with consent. | Needs its CLI; motion library menu. | Take nothing; motion.md covers timing. |
| 28 | apple-design (HIG) | [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | 6.3k | MIT | 19.9k | S | Reviewer + studio lead dual role; HIG honesty. | Native-app focus. | Nothing for websites. |
| 29 | interface-design | [Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design) | 6.1k | MIT | 36.5k | D | 'If another AI given a similar prompt would produce the same output, you failed'; domain → colour world → signature → named defaults; token names that evoke the product world. | Explicitly not for landing pages. | Take token naming + 'name the defaults' (hand-made.md §7; direction already has default twin). |
| 30 | oil-ui | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | 4.3k | MIT | 7.2k | S | Explore distinct directions; 3-direction side-by-side HTML on request; DESIGN.md conflict checks; browser screenshots. | Chinese-first; on request only. | Take side-by-side directions as default (compare.mjs). |
| 31 | awesome-design-skills | [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) | 3.9k | MIT | 3.3k | S | 67 DESIGN.md/SKILL.md style files. | Style presets = shared menu. | Reject. |
| 32 | designer-skills | [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills) | 3.6k | MIT | 2.9k | S | 111 skills from research to systems (a11y audit, token audit). | Thin per skill (26-line a11y audit). | Nothing new. |
| 33 | ux-ui-agent-skills | [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills) | 3.3k | MIT | 720 | S | DTCG tokens, WCAG 2.2 gates, redesign and ux-writing skills. | Needs its npm kit installed; many skills. | Nothing new beyond the floor we added. |
| 34 | web-quality-skills | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | 3.2k | MIT | 77.7k | D | Lighthouse-led audit; 'agentic browsing' category; llms.txt optional and never proof of ranking. | Developer tone; Lighthouse dependence. | Take the llms.txt honesty + agent-readable = accessible (seo-copy §7). |
| 35 | wondelai skills (refactoring-ui, ux-heuristics, improve-website) | [wondelai/skills](https://github.com/wondelai/skills) | 3.0k | MIT | 12.1k | S | Book frameworks (Refactoring UI, StoryBrand); 'design in grayscale first'. | Generic summaries of books. | Nothing new (grayscale-first already implied by hierarchy rules). |
| 36 | unslop-anything | [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) | 2.9k | MIT | – | D | Web floor with detector ids (clickable-div, focus-removed, zoom-disabled, placeholder-label, invented-stat); 'the tasteful default' named; visit log + follow-up comparison; users leave over slow pages and moved buttons, not gradients. | Big (mobile + web); persona voice. | Take: web floor detectors (our own code in _floor.mjs), tasteful-default tells, audit visits + 'since last audit'. |
| 37 | nothing-design | [dominikmartn/nothing-design-skill](https://github.com/dominikmartn/nothing-design-skill) | 2.9k | MIT | – | S | Committed single design language (monochrome, typographic). | One brand look for everyone. | Reject as default (shared look). |
| 38 | MotionSites web builder | [Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill) | 2.9k | see repo | – | S | Starts from a real finished design + real media, then screenshot and fix. | Depends on its paid design library; reference-cloning risk. | Take 'look once, fix what matters'. Reject cloning a reference. |
| 39 | seo-skills (unslop-seo, blitz-copy) | [Illyism/seo-skills](https://github.com/Illyism/seo-skills) | 2.3k | MIT | 1.1k | D | Answer in the first 40 words; mechanism over feeling; competitor-swap test; [NEEDS FACT] instead of invented numbers. | Blog-focused. | Take: answer-first, mechanism over feeling, competitor swap (copy + seo-copy). |
| 40 | product-engineer-skills | [Trystan-SA/product-engineer-skills](https://github.com/Trystan-SA/product-engineer-skills) | 2.1k | MIT | – | S | Design-system extract from what is actually in use; 'invented tokens defeat the purpose'. | Product-app focus. | Already in redesign (keep the brand's real tokens). |
| 41 | design-motion-principles | [kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles) | 1.7k | MIT | 16.1k | S | Create + audit modes for purposeful motion. | Motion only. | Nothing new. |
| 42 | geo-optimizer | [Auriti-Labs/geo-optimizer-skill](https://github.com/Auriti-Labs/geo-optimizer-skill) | 1.4k | MIT | – | S | Technical signals for AI search (robots, llms.txt, schema) via a PyPI CLI. | Needs its CLI; overlaps SEO basics. | Nothing new. |
| 43 | Claude-Code-Frontend-Design-Toolkit | [wilwaldon/Claude-Code-Frontend-Design-Toolkit](https://github.com/wilwaldon/Claude-Code-Frontend-Design-Toolkit) | 1.4k | see repo | – | L | Curated list of what improves Claude frontends. | List. | Discovery. |
| 44 | awesome-claude-design | [rohitg00/awesome-claude-design](https://github.com/rohitg00/awesome-claude-design) | 1.3k | MIT | – | L | DESIGN.md prompts by aesthetic family. | Style families = menu. | Reject. |
| 45 | antialgorithm | [mankidev/antialgorithm](https://github.com/mankidev/antialgorithm) | 1.2k | MIT | – | D | Name the default first, then move away using this project's specifics; 'don't swap a cliché for its opposite'; text without bold labels and closing CTAs. | Rolls random seeds when context is thin (random ≠ specific). | Take 'don't swap for the opposite' (already in over-correction trap). Reject random seeds. |
| 46 | marketing-skills (160+) | [kostja94/marketing-skills](https://github.com/kostja94/marketing-skills) | 1.2k | MIT | 4.1k | S | Wide marketing coverage; page skills moved to a separate repo. | Many skills are stubs pointing elsewhere. | Nothing new. |
| 47 | rampstack claude-skills | [rampstackco/claude-skills](https://github.com/rampstackco/claude-skills) | 1.2k | MIT | – | S | Full website lifecycle incl. landing-page-copy (single conversion goal). | 330 SKILL.md files, generic. | Nothing new. |
| 48 | superdesign-skill | [superdesigndev/superdesign-skill](https://github.com/superdesigndev/superdesign-skill) | 1.1k | MIT | 12.8k | D | Init project UI context; replace vs branch iteration; extract a site's design DNA. | Cloud CLI + account; extension prompt prescribes the card kit. | Already in (v3). Nothing new. |
| 49 | unslop-ui | [felipebasurto/unslop-ui](https://github.com/felipebasurto/unslop-ui) | 1.1k | MIT | 3.4k | D | U1–U25 rules: eyebrows, decorative numbering, subtitle reflex, botsplaining, leaked design notes, status strings, badges/dots without real state, icon tiles, edge stripes; the 'real state' test. | UI copy/decoration only; no build. | Take: subtitle-reflex, botsplaining, status-dot, icon-tiles, real-state test (own code + copy-tells §4a). |
| 50 | styleseed | [bitjaru/styleseed](https://github.com/bitjaru/styleseed) | 1.1k | MIT | – | S | One skill, 22 internal workflows, one entry point; preserves project choices. | Registry-first engine, heavy. | Confirms our one-router design. |
| 51 | seo-audit (SEOmator) | [seo-skills/seo-audit-skill](https://github.com/seo-skills/seo-audit-skill) | 1.0k | MIT | – | S | 398 rules, crawl, diff two audits after a deploy. | Needs its CLI. | Take the before/after diff idea (we already have audit-site --compare; added visits). |
| 52 | hue | [dominikmartn/hue](https://github.com/dominikmartn/hue) | 975 | MIT | – | S | Generates a brand's design-language skill from URL/screenshots; mandatory hero-stage analysis. | 869-line meta-skill; output is another style skill. | Nothing new. |
| 53 | refactoring-ui-skill | [edisonmbli/refactoring-ui-skill](https://github.com/edisonmbli/refactoring-ui-skill) | 603 | see repo | – | S | Constraint and diagnosis layer, not an aesthetic generator. | Book-derived; Tailwind defaults as scales. | Nothing new. |
| 54 | bencium marketplace | [bencium/bencium-marketplace](https://github.com/bencium/bencium-marketplace) | 509 | MIT | 8.8k | S | Design-audit persona: 'if an element can be removed without losing meaning, remove it'. | Persona prose; little enforcement. | Nothing new. |
| 55 | ui-craft | [educlopez/ui-craft](https://github.com/educlopez/ui-craft) | 501 | MIT | 1.9k | S | Design engineering system; shape/critique/unhappy-path skills; dense dashboards. | 246 SKILL.md copies across plugin targets. | Nothing new. |
| 56 | extract-design-system | [arvindrk/extract-design-system](https://github.com/arvindrk/extract-design-system) | 368 | MIT | 132.6k | S | Reverse-engineers a public site's tokens into starter files. | Copying another site's tokens invites look-alikes. | Use only on the user's OWN old site (redesign); never on a competitor. |
| 57 | dembrandt-skills | [dembrandt/dembrandt-skills](https://github.com/dembrandt/dembrandt-skills) | 253 | MIT | 1.3k | S | 90 senior UX/design-system notes (colour mode, web vitals). | Knowledge cards, no checks. | Nothing new. |
| 58 | design-taste | [madebymustafa/design-taste](https://github.com/madebymustafa/design-taste) | 245 | MIT | – | D | Declare a one-line 'design read' before generating; never-list of LLM defaults. | Recommends mono letter-spaced labels and 01/02 numbers, which are now tells. | Reject that advice (documented in hand-made §6). |
| 59 | frontend-design (8 anchors) | [Ilm-Alan/frontend-design](https://github.com/Ilm-Alan/frontend-design) | 213 | MIT | – | D | 'Content is not design': no fabricated telemetry, no filler labels, no themed standard copy, no unicode-glyph icons. | Locks 8 aesthetic anchors: a menu. | Take the content rules (copy-tells §4a themed copy). Reject anchors. |
| 60 | UX Pilot ui-design | [uxpilot-ai/frontend-design-skill](https://github.com/uxpilot-ai/frontend-design-skill) | 210 | Apache-2.0 | 249.7k | S | Design on a visible canvas first, then build. | Needs UX Pilot account/MCP. | Reject dependency. |
| 61 | cinematic-ui | [akseolabs-seo/cinematic-ui](https://github.com/akseolabs-seo/cinematic-ui) | 144 | MIT | – | D | Competitor swap; reference collision (change two axes); 'anti-slop slop' (sterile wireframes, muddy olive); four-question critique. | Award-site motion mandatory; heavy. | Take: anti-slop slop, competitor swap, reference collision (hand-made §1, §5). |
| 62 | web-designer | [MickeyAlton33/web-designer-plugin](https://github.com/MickeyAlton33/web-designer-plugin) | 122 | MIT | – | D | Craft floor: designed hover/focus/active, ::selection, favicon, semantic HTML, reduced motion; anti-pattern table. | Suggests 'editorial overline' and numbered markers (tells); invents copy ('invent product names'). | Take the craft floor. Reject invented copy and overlines. |
| 63 | ux-skill | [Laith0003/ux-skill](https://github.com/Laith0003/ux-skill) | 116 | MIT | – | S | 171-rule anti-slop linter; contrast measured in light/dark/high-contrast; Figma variables. | Python package + Figma dependency. | Nothing new beyond our checks. |
| 64 | frontend-design-audit | [mistyhx/frontend-design-audit](https://github.com/mistyhx/frontend-design-audit) | 110 | MIT | – | S | 15 usability principles; explains the 'why' for non-experts. | Long checklist, no measurements. | Plain-language explanations already in audit mode. |
| 65 | squirrelscan audit-website | [squirrelscan/skills](https://github.com/squirrelscan/skills) | 110 | MIT | 80.0k | S | 350+ rules, fix loop mapped to source, score targets. | Needs sign-in/CLI and may cost. | Nothing new. |
| 66 | design-skills (brand constraints) | [ihlamury/design-skills](https://github.com/ihlamury/design-skills) | 108 | see repo | – | S | Opinionated constraints per famous product (Notion, Arc, Linear…). | Each one clones a brand look. | Reject. |

## Limits of this research
- Star and install counts are a snapshot (2026-12-05) and are reach, not quality.
- 19 repos were read in depth; the rest from SKILL.md and structure. Large collections were sampled, not read in full.
- Our lint results on other sites are heuristics: one signal on a human site means nothing alone.
- Skills that ship only on skills.sh without public source (e.g. uizze `ui-taste`, 1.17M installs) could not be read.

## v4.0: discovery, niches, components, and the "okay" diagnosis

Read 2026-12-05 (Asia/Dhaka). Question: **from one client prompt in any niche, how does a professional studio get to a
site that is specific to that business, and what stops an agent's output from being merely "okay"?**

### Why the v3.1 sample was "okay" (measured with the new checks)
The BulkListCleaner sample had 7 sections: split, split, split, stack, split, split, split. The last three had no picture.
The register was Quiet with no X-factor, and the self-score (4.0) had no hostile reading and no niche reference. v4 makes
each of these measurable (`same-rhythm`, `word-stretch`, `modest-focal`) or a gate (register, X-factor, hostile verdict).

### Discovery methods we built on
| Source | What we took |
|---|---|
| [NN/g: discovery phase](https://www.nngroup.com/articles/discovery-phase/), [competitive evaluations](https://www.nngroup.com/articles/competitive-usability-evaluations/), [stakeholder interviews](https://www.nngroup.com/articles/stakeholder-interviews/) | Discovery before design; compare competitors on the same tasks; ask about the business, not the look |
| [GOV.UK service manual: discovery](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works), [18F comparative analysis](https://methods.18f.gov/discover/comparative-analysis/) | Find the real problem and constraints first; a time-boxed comparison grid |
| [GV design sprint](https://www.gv.com/sprint/), [thoughtbot product design sprint](https://thoughtbot.com/playbook/our-company/product-design-sprint) | One checkpoint with the client, then build |
| [NN/g homepage principles](https://www.nngroup.com/articles/homepage-design-principles/), [trustworthy design](https://www.nngroup.com/articles/trustworthy-design/), [pricing pages](https://www.nngroup.com/articles/pricing-pages/), [photos as content](https://www.nngroup.com/articles/photos-as-web-content/) | What a homepage must answer; trust from real facts, prices, real photos |
| [Baymard homepage research](https://baymard.com/research/homepage-and-category-usability), [checkout UX](https://baymard.com/blog/current-state-of-checkout-ux) | Commerce archetype requirements |
| [Google: helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [LocalBusiness data](https://developers.google.com/search/docs/appearance/structured-data/local-business), [schema.org/Dentist](https://schema.org/Dentist), [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Inferred SEO and accessibility requirements per archetype |

### Skills read for v4.0 (stars from the GitHub API, 2026-12-05)
| Repo | Stars | Licence | Taken / rejected |
|---|---|---|---|
| [affaan-m/ecc](https://github.com/affaan-m/ecc) | 316,816 | MIT | Research-first agent flow (idea); too general for sites |
| [bmad-code-org/bmad-method](https://github.com/bmad-code-org/bmad-method) | 56,213 | NOASSERTION | Analyst → PM → architect hand-offs (idea for discover → site); not copied |
| [every-app/open-seo](https://github.com/every-app/open-seo) | 29,688 | MIT | Per-page SEO checklist ideas for Site mode |
| [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | 28,539 | MIT | Positioning and competitor framing |
| [wondelai/skills](https://github.com/wondelai/skills) | 2,960 | MIT | Marketing frameworks; heavy on frameworks, light on evidence |
| [freshtechbro/claudedesignskills](https://github.com/freshtechbro/claudedesignskills) | 1,499 | MIT | Component and motion catalogues; pushes effects (rejected as default) |
| [kostja94/marketing-skills](https://github.com/kostja94/marketing-skills) | 1,167 | MIT | Page-type lists for multi-page sites |
| [jezweb/claude-skills](https://github.com/jezweb/claude-skills) | 1,135 | MIT | Local-business site checklists |
| [inference-sh/skills](https://github.com/inference-sh/skills) | 832 | none | Ideas only (no licence, nothing copied) |
| [minhnv0807/ai-business-skills](https://github.com/minhnv0807/ai-business-skills) | 732 | MIT | Market-research prompts |
| [julianoczkowski/designer-skills](https://github.com/julianoczkowski/designer-skills) | 620 | Apache-2.0 | Brief and critique structure |
| [firecrawl/firecrawl-workflows](https://github.com/firecrawl/firecrawl-workflows) | 246 | ISC | Competitor-scrape workflow (idea for teardown.mjs; our own code) |
| [squirrelscan/skills](https://github.com/squirrelscan/skills) | 110 | MIT | Rule-based site audit (already in v3.1) |
| [mattbx/shadcn-skills](https://github.com/mattbx/shadcn-skills) | 26 | MIT | shadcn usage rules |
| [lotfb86/web-design-skills](https://github.com/lotfb86/web-design-skills) | 26 | none | Ideas only |
| [arjunkshah12345-hash/studio-grade](https://github.com/arjunkshah12345-hash/studio-grade) | 4 | MIT | Register / range / X-factor vocabulary (adapted, credited) |

Gap they share: none runs a measured competitor teardown and turns the gaps into positioning; none checks section rhythm;
component skills add effects without a slop list or a licence check.

### Component libraries (licences checked 2026-12-05)
Full table in `references/component-selection.md`. Notable: shadcn/ui 130,005 stars, MIT; React Bits 53,507, **MIT + Commons
Clause** (fine inside a client site, never resell or repackage); Magic UI 23,985, MIT; coss ui (ex Origin UI) 11,295, MIT;
Motion Primitives 7,118, MIT; Aceternity: [own licence](https://ui.aceternity.com/licence) (free in end products, no
redistribution); Tailwind Plus: [commercial, per seat](https://tailwindcss.com/plus/license); 21st.dev: each component has its
own author and licence.

### Niche evidence used in the dental sample
- MyAdvice, *2024 Dental Patient Survey Report* (450 US patients; vendor survey): easy contact/booking 51%, staff photos and
  bios 49%, clean design 43%, testimonials 41%.
- [Press Ganey, Mar 2025](https://www.pressganey.com/resources/blog/online-appointment-scheduling-last-mile/): 80% say online
  scheduling influences their choice of provider; 89% say up-to-date online information does.
- [Bangladesh Personal Data Protection Act 2026](https://bdlaws.minlaw.gov.bd/act-details-1692.html) (Act No. 63).
- `teardown.mjs` on 7 dental sites (6 in Dhaka + dentologie.com; hellotend.com blocked): prices 0/7, booking form 1/7,
  WhatsApp 2/7, JSON-LD 2/7, Bangla content 1/7. See `examples/dental-dhaka/TEARDOWN.md`.

### Limits
US survey data is used as direction, not as a Bangladesh fact. The teardown reads one load of each home page. Benchmark
scores are self-scored from screenshots. The sample has no real photographs; its imagery is working UI.
