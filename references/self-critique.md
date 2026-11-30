# Self-critique loop (v2.0, taste benchmark and slices added in v2.1)

v1.x scored its own Craft bar and handed over at ≥ 90. Pages still shipped that strangers recognised as generated,
because the builder grades its own homework. v2 adds a loop with **evidence, fresh eyes and a hard gate**.
Adopted from: Anthropic `frontend-design` (screenshot critique against "the generic default you would produce"),
Impeccable (critique assessment by a sub-agent), taste-skill (a gate that blocks hand-over, waivers with reasons),
superdesign (critique-and-fix over named tells), Krebs (count distinct tells). Max **3 rounds**.

## Each round
1. **Shoot and lint in one command:**
   `node scripts/critique.mjs <url-or-file> --round 1`
   → `.unslopsite/shots/round-1/*.png` (1440 and 390: first screen, full page and **one slice per screen height**) and `.unslopsite/critique.md`
   (flags table, the questions the lint can't answer, a hostile-reviewer prompt).
2. **Open every screenshot** (Read the PNG files). Fill the *evidence* column: confirm or reject each flag from what
   you see. A flag you can't see in the shot gets "not visible; check code".
3. **Fresh eyes.** If your agent can start a sub-agent, give it only the screenshots and the hostile-reviewer prompt
   from `critique.md`, not your reasoning or the brief. If it can't, wait until you have done other work, then
   answer the prompt yourself as if you had never seen the page. Write the answers in `critique.md`.
4. **Answer the 8 questions** in `critique.md` (squint test, default twin, subject, rhythm, copy, proof, type/colour,
   phone). Each answer says yes/no and *where* on the page.
5. **Fix at most 5 things, biggest first:** open BAN-tier tells → anything the fresh reviewer named first → copy tells
   in the H1/sub → rhythm → polish. Change the direction (not just the CSS) if 4+ tells remain after round 2.
6. Next round. Stop when the gate passes or after round 3.

## v2.1: look at slices, then benchmark
- **Open the slices, not only the full page.** A full-page PNG shrinks to a thumbnail when you view it; spacing, tracking,
  ring and density problems only show at real size. Open every `*-slice-NN.png` at 1440 and the first three at 390.
- **Taste benchmark** after the lint is clean: `node scripts/benchmark.mjs <target> --subtype <type> --round N --phone`
  and score yourself against two references (`taste-benchmark.md`). The lint finds what looks generated; the benchmark
  finds what looks mediocre.
- **Craft questions** (answer from the slices): Does one focal object own the first screen? Is the H1 tracked tight and
  ending in 2–4 lines? Do two text tones show in each section? Does every surface have a ring and only one a lift? Is any
  area of the page empty for more than one screen? (`premium-craft.md` §8)

## The gate (hand-over is blocked until it passes)
- `node scripts/lint-slop.mjs <target> --strict` exits 0: **no open BAN-tier tell**, no `[[CONFIRM]]` left for a launch
  build (a preview may keep them, listed), weighted level not high.
- **Distinct tells ≤ 1** (0–1 = low on Krebs' scale). 2–3 means keep fixing; 4+ means go back to `direction.md` §4a.
- The fresh reviewer's top 3 have been fixed or answered.
- **Taste benchmark** (v2.1): every axis ≥ 3, average ≥ 4.0, no axis more than 1 below the weaker reference (`taste-benchmark.md` §4).
- Craft bar scored **after** this loop, with the caps in `craft.md` §8 (open BAN → max 80; 4+ tells → max 70).

## Waivers (when the brief asked for a "tell")
Write `.unslopsite/waivers.json` in the project:
```json
{ "purple-accent": "Brand colour #6B4EFF, in the logo since 2021 (user, intake answer 3)",
  "decorative-numbering": "The page is a real 4-step setup guide" }
```
The lint shows waived flags as notes with the reason and leaves them out of the count and the gate. A waiver needs a
reason from the brief or the brand; "looks nice" is not a reason. List waivers in the hand-over.

## What to say at hand-over
"Critique: 3 rounds. Lint: 0 BAN, 1 CAP (floating nav, kept: matches the app's own toolbar). Fresh-eyes review named
the stat row first; removed it. Screenshots: .unslopsite/shots/round-3/." Never claim the site "can't be told apart
from human work"; say what was checked.

## No Node or Playwright
Ask the host tool or the user for screenshots at laptop and phone width, run `lint-slop.mjs --static` if Node exists,
and do steps 2–5 from the screenshots. Say the checks were manual.
