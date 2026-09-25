# Phase 4 — Product Pages Server-first Batch

## Task contract
- ID: `P4`
- Status: `TODO`
- Depends on: Phase 3 DONE

### Outcome
Convert Crew Management FTL, Fleet Maintenance, and Integrations from large whole-page Client views to Server-first views with only real interactive selectors/tabs left as Client islands.

### Why
The Operations Dispatch pattern is proven; these pages have large static marketing trees and limited interaction.

### Scope
In scope: `/platform/crew-management-ftl`, `/platform/fleet-maintenance`, `/platform/integrations` and only components required for this refactor.

### Non-goals
No route rename, `/products` work, content/CMS framework, redesign, image replacement, SiteShell refactor, or generic page-builder.

### Constraints
Preserve text, section order, links, classes, responsive behavior and visible animations. State/events/browser APIs stay inside the smallest meaningful islands.

### Blocked stop condition
If one page requires materially different architecture or behavior would regress, stop that page, document the blocker, and do not broaden scope.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Audit exact client dependencies and server-capable regions for all three views.**
- [ ] **M2 — Migrate Crew Management FTL and isolate its interactive selector/tabs.**
- [ ] **M3 — Migrate Fleet Maintenance and isolate its interactive selector/tabs.**
- [ ] **M4 — Migrate Integrations and isolate its interactive node/hero selector.**
- [ ] **M5 — Run production HTML/runtime regression checks for targets and previously completed server-first routes.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Each target route returns 200 in production.
- [ ] H1 and main marketing content are present in initial HTML.
- [ ] No full-page CSR bailout exists.
- [ ] Contact/Security/Reporting/Operations remain healthy.

## Acceptance criteria
- [ ] Each main view is Server-first or has a documented technical exception.
- [ ] Only real interaction/necessary animation remains Client.
- [ ] Rendering does not become dynamic without a documented reason.
- [ ] No intentional UI/content change.
- [ ] All validation passes.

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
