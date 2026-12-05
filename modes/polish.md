# Polish mode: change one named thing, keep everything else

For: "make the hero bolder", "it's too busy", "too plain", "fix the spacing", "clean it up", "the fonts look off",
"add a nice animation", "it breaks on mobile", "remove what looks AI-made". The page and its look already exist.
Load: `references/premium-craft.md` + only the file the verb names below. Ideas adapted from Impeccable's refine
commands (github.com/pbakaus/impeccable, Apache-2.0) and Hallmark's polish depth (github.com/Nutlope/hallmark, MIT), rewritten.

## 1. Rules
- **Scope is sovereign.** Touch only the named target. Don't restyle neighbours, don't add colours, fonts, radii or shadows
  the site doesn't already use. If the system truly can't express the change, ask once and name the one addition.
- **Amplify what the site already owns.** The polished part should look *more* like the same brand, not like a new one.
- **Content stays true.** Never add claims, numbers or quotes. Never reword legal, pricing or consent text.
- **Work on a copy or branch**; screenshot the target before and after at 1440 and 390.
- If the problem is the concept (the whole page is generic), say so and recommend Redesign. Never smuggle one in.
- No verb named? Pick from what you see: run `node scripts/lint-slop.mjs <target>` (or look), then propose the 1–2 verbs
  that would help most, in plain words, and do them after a yes.

## 2. Verbs (the user never needs these words; map their sentence to one)
| User says | Verb | What you do | Read |
|---|---|---|---|
| "bolder", "more impact", "too plain", "boring" | **bolder** | One decisive move at full strength (type size and weight from the existing scale, the focal object bigger and denser, one shift in density or pace), then quiet everything around it. Skeleton test: with the words removed, does the structure still say what matters? | `premium-craft.md` §1, §6; `compositions.md` |
| "too busy", "too loud", "calmer", "overwhelming" | **quieter** | Fewer accents, less motion, more air, one element stays loud. Quiet still needs a point of view: never grey-on-white with one weight. | `premium-craft.md` §2–4 |
| "cleaner", "simpler", "too much" | **distill** | Remove sections, cards, badges and words without a job; merge repeats; keep one list. Note what was removed. | `page-anatomy.md` §3 |
| "fonts look off", "headline looks weak" | **typeset** | Scale, tracking, line length, two text tones, H1 ending in 2–4 lines, Bangla line height. | `typography.md`, `premium-craft.md` §1–2 |
| "colours are dull / wrong" | **colour** | Derive from the brand colour in OKLCH; tint neutrals; one accent with a job. | `color-tokens.md` |
| "add animation", "feels static" / "too much movement" | **motion** / **calm** | One signature motion + 2–4 small ones; transform/opacity only; reduced-motion safe. Or remove motion without a job. | `motion.md` |
| "looks AI-made", "remove the slop" | **de-slop** | Fix only the lint and visual tells (BAN first), each with its positive move. Layout stays. | `slop-tells.md`, `copy-tells.md` |
| "broken on mobile", "not finished", "edge cases" | **harden** | Web floor first (real links/buttons, focus ring, zoom on, labels), then 390/768/1440 layouts, contrast, tap targets ≥ 24px, empty/loading/error states, overflow-x clip. | `hand-made.md` §2, `qa-checklist.md`, `product-truth.md` §6 |
| "feels dead", "too flat", "looks like a mock-up", "nothing happens when I hover" | **alive** | Hover (pointer devices only), press and focus states on every control and linked card in the site's own colours; ::selection, favicon, tabular numbers. No new motion beyond 90–240ms feedback. | `hand-made.md` §3, §7 |
| "too empty", "too plain", "only text" | **picture** | Add the focal object or real pictures by the ladder (owner material → product in HTML → diagram → licensed photo); never a fake product or person. | `hand-made.md` §4, `visuals.md` |
| "make this section better" | **section** | Rebuild one section with a better shape from `compositions.md` §4 in the site's own system. | `compositions.md`, `components.md` |

## 3. Check and hand over
- Everything outside the target is unchanged (diff the files; compare the before/after screenshots).
- `node scripts/lint-slop.mjs <target>`: the tells you targeted are gone and no new BAN appeared.
- Hand over per SKILL.md §4 with before/after screenshots and a 3-line "what changed".
