# Contributing

Thanks for helping make AI-built websites better. Issues and pull requests are welcome.

## Good contributions
- **New or outdated "AI tells".** AI defaults change every few months. Update `references/slop-tells.md`, change its
  *Last reviewed* date, and say where you saw the pattern (links or screenshots). Real examples beat opinions.
- **Lint improvements** in `scripts/lint-slop.mjs`. Add a fixture under `evals/fixtures/` that shows the signal, and
  make sure `evals/fixtures/good*` still score LOW. Lint must stay a *flag*, never a verdict.
- **Intake wording** that non-coders understand better, and translations of the example messages (Bangla, Hindi, Urdu, Arabic, Spanish…).
- **Agent install paths** that changed. Please link the official docs page.
- **Eval results:** with-skill vs without-skill scores using `evals/rubric.md`.

## Rules
- Keep `SKILL.md` short (under ~200 lines). Put details in `references/` (one level deep, linked from SKILL.md).
- Plain language. If a non-coder wouldn't understand a sentence, rewrite it.
- Never add advice that invents facts (fake proof, fake numbers) or asks users for passwords/API keys in chat.
- Don't name-and-shame small creators' websites as bad examples; describe the pattern instead.
- Scripts: Node 18+, no dependencies besides Playwright; must fail gracefully with an install hint.

## Before opening a PR
```bash
node scripts/lint-slop.mjs evals/fixtures/slop     # still HIGH
node scripts/lint-slop.mjs evals/fixtures/good     # still LOW
node scripts/shoot.mjs evals/fixtures/good --out .unslopsite/shots
```
Add a line under `[Unreleased]` in `CHANGELOG.md`.

## Versioning (maintainer)
Semantic versioning: **patch** (1.0.1) = wording fixes, small lint tweaks · **minor** (1.1.0) = new references, checks, or
modes that don't change how people use it · **major** (2.0.0) = renamed files/commands or changed behaviour users rely on.
On release, bump the version in **three places**: `SKILL.md` (`metadata.version`), `.claude-plugin/plugin.json`, and `VERSION`.
Then move `[Unreleased]` notes to the new version in `CHANGELOG.md`, tag `vX.Y.Z`, and publish a GitHub release.

## Modes (v3.0)
UnSlopSite is one skill. A new mode is a file in `modes/` plus one row in `SKILL.md` §1 (situation → mode) and cases in
`evals/routing.json`. Keep `SKILL.md` lean: shared rules only; a mode lists the references it loads. Don't split the repo
into several skills: the `skills` CLI installs only the root `SKILL.md`, and overlapping skills make agents pick the wrong one.
