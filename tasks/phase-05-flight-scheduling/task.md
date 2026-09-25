# Phase 5 — Flight Scheduling Server-first

## Task contract
- ID: `P5`
- Status: `TODO`
- Depends on: Phase 4 DONE

### Outcome
Make Flight Scheduling Server-first while preserving modal, tabs, portal, keyboard behavior and Motion transitions as isolated Client islands.

### Why
This page is more interactive than Phase 4 and needs a focused migration.

### Scope
In scope: Flight Scheduling route/view and components needed to isolate tabs, workflow selector, modal/portal and browser-only behavior.

### Non-goals
No route migration, redesign, content extraction, global animation refactor, image replacement, or new generic modal framework.

### Constraints
Static H1/copy/sections/CTA must not depend on hydration. Preserve focus/Escape behavior, active states, responsive layout and metadata.

### Blocked stop condition
If interaction cannot be isolated without behavior regression, document the exact coupling and stop before broadening scope.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Audit all state/effects/refs/portals/browser APIs and partition static vs interactive regions.**
- [ ] **M2 — Move static hero/content/feature/process/CTA tree to Server Components.**
- [ ] **M3 — Isolate tabs/workflow selector into meaningful Client islands.**
- [ ] **M4 — Isolate modal/portal/keyboard lifecycle into a Client island.**
- [ ] **M5 — Verify initial HTML, interaction, rendering strategy and regressions.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] H1/main copy/major headings/CTA are in initial HTML.
- [ ] Tabs and modal work in production.
- [ ] No full-page CSR bailout.

## Acceptance criteria
- [ ] Whole-page Client boundary removed.
- [ ] Interactive behavior preserved.
- [ ] Metadata remains server-generated.
- [ ] Route stays Static/SSG if no request-time dependency is needed.
- [ ] Validation passes.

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
