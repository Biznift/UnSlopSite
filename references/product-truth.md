# Product truth (one source, every state)

Mismatched numbers, wrong CTAs, and empty navigation make a site feel generated even when the CSS is fine.
Reason: visitors notice contradictions faster than they notice typography.

## 1. One source of truth

Put counts, names, prices, plan limits, feature lists, and status labels in **one** data file or module
(e.g. `content/site.ts`, `data/product.json`, or a single `const SITE = {…}`). Every page, meta tag,
sidebar, and card **imports** from it. Typing the same number in two places by hand is how "17 tools"
and "11 work today" disagree.

Before ship: search the repo for hard-coded copies of those values. If a second copy exists, delete it
or derive it from the source.

## 2. Meta matches the page

`<title>`, meta description, OG text, and visible copy must agree on what exists today.
If audio tools are still planned, the meta must not say they ship, and the UI must not show them as live.
Ship status comes from the same source field (`status: "live" | "beta" | "planned"`).

## 3. Auth-aware chrome

Logged-out and logged-in users get different primary actions.

| State | Primary | Secondary |
|---|---|---|
| Logged out | Sign up / Start free (or the real main action) | Sign in |
| Logged in | Open app / Dashboard / Continue | Account menu — **never** "Sign Up Free" |

If the stack cannot detect auth yet, hide signup CTAs behind a clear guest-only block, or use one
honest "Continue" that routes correctly. Do not leave guest CTAs on authenticated shells.

## 4. Names: full or safe fallback

Greet with the **full display name** the product stores (`Al Amin`), or a safe fallback (`there`,
`friend`, email local-part only if that is the product rule). Never take the first token and truncate
it into a nickname (`Hi, Al`) unless the user explicitly set that nickname.

## 5. Navigation matches product size

Nav, sidebar, and dashboard sections list **only** routes that work today with real content.
No "Coming soon" pages in the main nav. For a young product, prefer 3–6 items over a 14-item shell.
If a surface is empty, omit it until it has a job.

Do not list the same items in three places ("Quick access", "Popular", "Categories") unless each list
has a **different** job and a different subset. Prefer one clear list.

## 6. States to build (not only the happy path)

For every interactive screen you ship: empty, loading, error, success, logged-in, logged-out,
and a usable layout at ~390, ~768, and ~1440. Dark mode only if the product uses it — then both
modes must pass contrast. Missing empty/error states are a common "demo only" tell.

## 7. Content does not depend on motion

With `prefers-reduced-motion: reduce` and with JavaScript off, every word and every button stays
visible and usable. Scroll-triggered reveals must not leave a section at `opacity: 0`. Motion stays
small and purposeful (`motion.md`).
