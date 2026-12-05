# Discover mode: research and plan before anything is built (v4.0)

For: "plan my website", "what pages does my clinic site need", "research my competitors", "website strategy",
"ki ki page lagbe", "আমার ব্যবসার জন্য ওয়েবসাইট প্ল্যান করো". Also the **first step of Build, Site and Idea** whenever no
`RESEARCH.md` exists: those modes run this file, then continue from their own direction step.
Load: `references/discovery.md` (the method) · `niche-playbooks.md` · `inferred-requirements.md` ·
`component-selection.md` (§6 below) · `assets/RESEARCH.template.md`. Others only when a step names them.

## Depth: pick by what is at stake (say which in one line)
- **Light** (≈ 15 min, 8–12 reads): a one-page site, an event, a waitlist, the client is in a hurry. Prompt analysis,
  3 competitors through `teardown.mjs`, the universal requirements, a page outline.
- **Standard** (default, ≈ 30–45 min, 20–40 reads): every step of `discovery.md` with 4–6 competitors.
- **Deep** (Idea mode, regulated niches, multi-location businesses): standard + buyer-voice mining, pricing and
  review analysis per competitor, positioning map, and a written risk list.
No web access → say so, ask for 3–5 competitor links, and mark market statements *from the client* or *not researched*.

## Steps
1. **Prompt analysis** (`discovery.md` §1): the eight lines, each tagged said / implied / unknown. Restate the problem
   in one line in the client's language.
2. **Playbook** (`niche-playbooks.md`): pick the archetype; write the 10 playbook lines as hypotheses.
3. **Niche research** (`discovery.md` §2): buyer voice, decision factors with sources, search phrases, rules, local habits.
4. **Teardown** (`discovery.md` §3): choose the set, run
   `node scripts/teardown.mjs <url> <url> … --niche "<niche, city>"`, open every screenshot, then write the four lines per
   competitor and the positioning map. Update the playbook lines the teardown confirmed or broke.
5. **Inferred requirements** (`inferred-requirements.md`): the table with evidence, priority and status, plus the client
   checklist of what they must supply.
6. **Site plan** (`discovery.md` §5): page list, sitemap, conversion path per primary action, homepage outline where each
   section names its job, structure and how it differs from the one above. More than one page → the build runs
   `modes/site.md`.
7. **Component plan** (`component-selection.md`): section · pattern · source · licence · why it fits · slop risk avoided.
8. **Copy platform** (`discovery.md` §7): positioning options with one recommended, message hierarchy, objections →
   answers → where on the page, buyer words to use and category clichés to avoid.
9. **Direction brief** (`direction.md` §6–8): register, five range axes, X-factor idea, motif, and the niche's default twin
   from the teardown.
10. **Write `RESEARCH.md`** from `assets/RESEARCH.template.md`. Every fact has a source URL and date; inference is labelled.

## The one checkpoint
Send one screen in the client's language: the problem in one line · positioning pick · page list · homepage outline (one
line per section) · top 5 requirements and who supplies them · direction in two lines · the 3 decisions most worth a
second look. Ask: *"Shall I build it like this? Change anything you like."* Standalone Discover stops here and hands
over `RESEARCH.md` + teardown screenshots. Inside Build/Site/Idea: silence or "go" → continue.

## Gate (before hand-over or before building)
- ≥ 3 competitors torn down with screenshots saved (or the reason fewer were possible), each with its four lines.
- Every requirement row has evidence and a status; every *client to supply* item is in the checklist.
- The homepage outline passes `direction.md` §7 on paper (no repeated structure, a visual anchor per section).
- No invented facts: market numbers, prices, reviews and claims carry a source or a `[[CONFIRM]]`.
