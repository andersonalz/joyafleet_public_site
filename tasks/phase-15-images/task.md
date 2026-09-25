# Phase 15 — Page-by-page Image Optimization

## Task contract
- ID: `P15`
- Status: `TODO`
- Depends on: Phase 14 DONE

### Outcome
Optimize image delivery route-by-route without mixing media changes across many pages at once.

### Why
Architecture/global runtime are stable, making visual/network regressions easier to isolate.

### Scope
Process sequentially: Home, Products root, Flight Scheduling, Operations Dispatch, Crew, Fleet, Reporting, Integrations, Solutions, About, Blog/Updates, then remaining pages.

### Non-goals
Do not redesign a page or replace an image without an approved/available asset. Do not modify unrelated architecture.

### Constraints
For each page evaluate source, dimensions, aspect ratio, `next/image`, sizes, LCP priority, lazy loading, alt semantics, compression/format, CLS risk and external dependencies.

### Blocked stop condition
If the correct replacement asset is unavailable, keep the current asset and record the issue instead of inventing a substitute.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Baseline inventory for the current page only.**
- [ ] **M2 — Apply image-delivery/asset changes for that page.**
- [ ] **M3 — Verify responsive visual output and broken references.**
- [ ] **M4 — Record result in this task and advance to next page.**
- [ ] **M5 — After all pages, run full asset-reference and production-build verification.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] No referenced local image is missing.
- [ ] Hero/LCP priority is intentional.
- [ ] Responsive sizing and alt/decorative semantics are appropriate.
- [ ] No architecture/SEO regression.

## Acceptance criteria
- [ ] Every public page is checked exactly once.
- [ ] Changes are page-scoped and traceable.
- [ ] External-image dependencies are intentionally retained or migrated with evidence.
- [ ] No broken assets remain.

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
