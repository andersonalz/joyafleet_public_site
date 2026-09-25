# Phase 7 — Remaining Public Pages Server-first

## Task contract
- ID: `P7`
- Status: `TODO`
- Depends on: Phase 6 DONE

### Outcome
Audit remaining public views and remove unnecessary whole-page Client boundaries while keeping interaction-dominant views Client when justified.

### Why
This closes Gate A before route namespace migration.

### Scope
In scope: Platform root, Solutions, About, Blog, Updates, Our Apps, and any other real public route not covered earlier.

### Non-goals
Do not force zero Client Components. No route namespace, SEO canonical, SiteShell/global animation, image or backend work.

### Constraints
Use evidence per page. Static marketing/editorial content should be server-capable where practical; filters/search/share/FAQ/tabs stay islands.

### Blocked stop condition
If a page is interaction-dominant, do not split it merely to improve a metric; document the justification.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Inventory remaining public routes and classify: convert, hybrid, justified Client, already server-first.**
- [ ] **M2 — Refactor Platform root, Solutions and About where static content dominates.**
- [ ] **M3 — Refactor Blog/Updates so static heading/list content is server-rendered where practical.**
- [ ] **M4 — Audit Our Apps; change only if separation materially helps without fragmenting the simulated UI.**
- [ ] **M5 — Produce Gate A route matrix and repair task-caused regressions.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Route matrix records Main View Server?, Client islands, initial HTML, CSR bailout and rendering type.
- [ ] Main public marketing content is in initial HTML or explicitly justified.

## Acceptance criteria
- [ ] Gate A passes.
- [ ] No unnecessary whole-page Client boundary remains in marketing/content pages.
- [ ] Exceptions have explicit technical reasons.
- [ ] No route/content/visual redesign mixed in.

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
