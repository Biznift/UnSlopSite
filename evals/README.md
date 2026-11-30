# Evals

| File | What it tests |
|---|---|
| `trigger-queries.json` | Does the skill load for the right requests (EN + Bangla) and stay out of unrelated ones? |
| `intake-scenarios.json` | Does the intake ask few, plain questions, respect "you decide", stay in the user's language, and refuse to invent facts? |
| `briefs.json` | End-to-end builds/redesigns/reviews to compare **with vs without** the skill |
| `rubric.md` | AI-look, Quality and Intake scores |
| `dry-runs.md` | Two simulated non-coder intakes (Bangla new build, English redesign) and the gaps they fixed |
| `fixtures/` | Sample pages for testing the scripts: `slop/` (many tells), `motion-slop/` (AI motion slop), `second-wave/` (the 2026 "tasteful" template: cream + serif + terracotta, pill nav, card kit, copy tells), `good/`, `good-bn/` (Bangla), `old-site/` (redesign audit), `pale-empty/` (v2.1: the "too empty" founder page: no focal object, pale-on-pale, a brief leak) |

## Script self-test
```bash
npm i -D playwright && npx playwright install chromium     # once
node scripts/lint-slop.mjs evals/fixtures/slop     # expect HIGH, ~8 flags, 1 placeholder
node scripts/lint-slop.mjs evals/fixtures/motion-slop  # expect HIGH; reveal-everything, preloader, hero-motion, no-reduced-motion
node scripts/lint-slop.mjs evals/fixtures/second-wave  # expect HIGH, 20+ distinct tells; meta-dot-chrome, card-kit, contrast-frame, default-cast
node scripts/lint-slop.mjs evals/fixtures/slop --static # expect HIGH without a browser
node scripts/lint-slop.mjs evals/fixtures/good --strict # expect LOW, 0 tells, exit 0
node scripts/critique.mjs evals/fixtures/second-wave    # writes .unslopsite/critique.md + round-1 screenshots
node scripts/lint-slop.mjs evals/fixtures/good     # expect LOW, no flags
node scripts/lint-slop.mjs evals/fixtures/good-bn  # expect LOW; Bangla checks pass
node scripts/lint-slop.mjs evals/fixtures/pale-empty # expect no-product-visual, pale-on-pale, brief-leak (BAN)
node scripts/benchmark.mjs evals/fixtures/good --refs https://linear.app,https://stripe.com  # side-by-side + worksheet
node scripts/shoot.mjs evals/fixtures/good --slices --video  # slices + ffprobe video check
node scripts/shoot.mjs evals/fixtures/good evals/fixtures/good-bn --out .unslopsite/shots
node scripts/audit-site.mjs evals/fixtures/old-site --out .unslopsite/audit-old
node scripts/audit-site.mjs evals/fixtures/good --out .unslopsite/audit-new
node scripts/audit-site.mjs --compare .unslopsite/audit-old/site-audit.json .unslopsite/audit-new/site-audit.json
```

## Comparing with and without the skill
1. Same brief, same agent and model, two fresh folders: one with the skill installed, one without.
2. Answer intake questions the same way (follow the `persona`).
3. Screenshot both at 1440 and 390, then score blind (hide which is which) with `rubric.md`.
4. Record results in a table in your PR. Aim: with-skill ≥2 points better on both scores on average.
