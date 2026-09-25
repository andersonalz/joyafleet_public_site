# Phase 8 — `/products` Namespace Foundation

## Task contract
- ID: `P8`
- Status: `TODO`
- Depends on: Gate A PASS

### Outcome
Create the final `/products` route tree and a minimal source of truth for product paths while reusing existing Server-first views.

### Why
Creating canonical targets before redirects/navigation/SEO cutover makes migration reversible and avoids mass edits.

### Scope
In scope: `/products` plus detail routes for flight-scheduling, operations-dispatch, crew-management-ftl, fleet-maintenance, reporting-analytics, integrations; minimal route constants if useful.

### Non-goals
Do not cut over legacy routes, mass-edit Navbar/Footer/canonical/sitemap, duplicate views, redesign pages, or change images.

### Constraints
Every `/products/*` target must return the intended existing content. Keep route mapping simple.

### Blocked stop condition
If a current route mapping is ambiguous, do not guess; document and block only that mapping.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Inventory current `/platform/*` and `/product/*` mappings/slugs.**
- [ ] **M2 — Define minimal canonical product path mapping if it reduces duplication.**
- [ ] **M3 — Create `/products` root and detail route tree reusing existing views.**
- [ ] **M4 — Verify new canonical targets while legacy routes still work.**
- [ ] **M5 — Record any temporary SEO inconsistency for Phase 11.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Every expected `/products/*` route returns 200 with correct content.
- [ ] Initial HTML remains complete.
- [ ] No duplicate product view implementation.

## Acceptance criteria
- [ ] Full `/products` route tree exists and is healthy.
- [ ] Legacy namespaces still work for controlled cutover.
- [ ] A single clear route mapping is available for later phases.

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
