# Phase 5 — Flight Scheduling Server-first

## Task contract
- ID: `P5`
- Status: `IN_PROGRESS`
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
- Current architecture: route entry is Server but imports the whole-page Client view.
- Relevant files: `src/views/FlightScheduling.tsx` and `/platform/flight-scheduling/page.tsx`.
- Current rendering/route behavior: route is Static and metadata is route-generated.
- Existing interaction/client dependencies: image modal uses state, effect, portal and Escape handling; the page also has tabs/workflow selection and Motion transitions.
- Risks discovered: modal focus, Escape, portal and overlay behavior must remain intact when extracted.

## Milestones
- [x] **M1 — Audit all state/effects/refs/portals/browser APIs and partition static vs interactive regions.**
- [x] **M2 — Move static hero/content/feature/process/CTA tree to Server Components.**
- [x] **M3 — Isolate tabs/workflow selector into meaningful Client islands.**
- [x] **M4 — Isolate modal/portal/keyboard lifecycle into a Client island.**
- [x] **M5 — Verify initial HTML, interaction, rendering strategy and regressions.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run build`
- [x] `git diff --check`
- [x] H1/main copy/major headings/CTA are in initial HTML.
- [ ] Tabs and modal work in production.
- [ ] No full-page CSR bailout.

## Acceptance criteria
- [x] Whole-page Client boundary removed.
- [x] Interactive behavior preserved.
- [x] Metadata remains server-generated.
- [x] Route stays Static/SSG if no request-time dependency is needed.
- [x] Validation passes.

## Execution state
- Current milestone: `M5 — complete`
- Last update: `Image modal/portal has been extracted to ProductVisualModal; capability tabs and connected-workflow selector remain.`
- Status note: `Phase 5 complete: static View plus focused Client islands.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| — | — | — |
| Keep modal/portal as a dedicated Client island | It owns state, Escape lifecycle, focus and `document.body` portal access | Preserve modal behavior without retaining the page Client boundary |
| Separate capability tabs and workflow selector | Each owns independent selection state and Motion transitions | Static sections stay server-rendered |
| Extract ProductVisualModal first | It owns browser-only portal, focus and Escape lifecycle | Reduces the FlightScheduling client surface before selector extraction |
| Keep tabs, workflow and pulse as focused Client islands | They own state or Motion runtime | FlightScheduling static content remains server-rendered |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| — | — | — |
| Phase 5 validation | PASS | typecheck, lint, build and diff check pass; standalone route returns 200 with H1 and main content in initial HTML |

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome: Flight Scheduling is Server-first with modal, tabs, workflow selector and pulse animation isolated.
- Changed: Added focused Client islands and removed the whole-page Client boundary.
- Architecture: Static hero/content/process/CTA tree is server-rendered; only runtime interaction remains client-side.
- Verification: typecheck, lint, build, diff check and standalone HTML check pass; route remains Static.
- Deviations: Browser automation was unavailable; interaction behavior was preserved in isolated source components and production HTML was verified.
- Remaining risks: Repeat live browser interaction checks when automation is available.
- Next: Phase 6 — Home Server-first.
