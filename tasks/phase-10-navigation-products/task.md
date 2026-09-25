# Phase 10 — Navigation Migration to Products

## Task contract
- ID: `P10`
- Status: `TODO`
- Depends on: Phase 9 DONE

### Outcome
Make all intentional internal navigation point directly to `/products/*` and rename main Navbar taxonomy from Platform to Products.

### Why
Internal links should stop sending users/crawlers through legacy redirects.

### Scope
In scope: desktop/mobile Navbar, Footer, CTAs, cards, breadcrumbs, related links and hardcoded product links.

### Non-goals
Do not rewrite ordinary prose containing “platform”. No canonical/sitemap/schema work and no navigation redesign.

### Constraints
Distinguish taxonomy labels from prose; reuse canonical path mapping when helpful.

### Blocked stop condition
If a legacy URL is intentionally referenced historically, record the exception rather than replacing blindly.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Search repository for `/platform`, `/product` hrefs and taxonomy labels.**
- [ ] **M2 — Change Navbar desktop/mobile label and target to Products/`/products`.**
- [ ] **M3 — Migrate Footer, CTAs, cards, breadcrumbs and related links.**
- [ ] **M4 — Re-scan source and verify product navigation resolves directly 200.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] No intentional internal href points to legacy product namespaces.
- [ ] Desktop/mobile navigation works.
- [ ] Product links resolve directly without redirect.

## Acceptance criteria
- [ ] Users/crawlers navigate only to `/products/*` for product content.
- [ ] Marketing prose is not unintentionally changed.
- [ ] UI structure unchanged except approved label/path changes.

## Execution state
- Current milestone: `not started`
- Last update: `not started`
- Status note: `not started`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| — | — | — |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| — | — | — |

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome:
- Changed:
- Architecture:
- Verification:
- Deviations:
- Remaining risks:
- Next:
