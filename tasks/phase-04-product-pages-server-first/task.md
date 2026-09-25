# Phase 4 — Product Pages Server-first Batch

## Task contract
- ID: `P4`
- Status: `IN_PROGRESS`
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
- Current architecture: all three App Router pages are server route entries that import whole-page Client views.
- Relevant files: `src/views/CrewManagementFtl.tsx`, `src/views/FleetMaintenance.tsx`, `src/views/Integrations.tsx`, and their `/platform/*/page.tsx` entries.
- Current rendering/route behavior: all three routes are Static in the production build and metadata is route-generated.
- Existing interaction/client dependencies: Crew and Fleet have one stateful hero selector plus Motion transitions; Integrations has one stateful hero-node selector and no `motion.*` element.
- Risks discovered: Crew also has six in-view Motion card entrances that must be preserved without retaining a whole-page Client boundary.

## Milestones
- [x] **M1 — Audit exact client dependencies and server-capable regions for all three views.**
- [x] **M2 — Migrate Crew Management FTL and isolate its interactive selector/tabs.**
- [x] **M3 — Migrate Fleet Maintenance and isolate its interactive selector/tabs.**
- [x] **M4 — Migrate Integrations and isolate its interactive node/hero selector.**
- [x] **M5 — Run production HTML/runtime regression checks for targets and previously completed server-first routes.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run build`
- [x] `git diff --check`
- [x] Each target route returns 200 in production.
- [x] H1 and main marketing content are present in initial HTML.
- [x] No full-page CSR bailout exists.
- [x] Contact/Security/Reporting/Operations remain healthy.

## Acceptance criteria
- [x] Each main view is Server-first or has a documented technical exception.
- [x] Only real interaction/necessary animation remains Client.
- [x] Rendering does not become dynamic without a documented reason.
- [x] No intentional UI/content change.
- [x] All validation passes.

## Execution state
- Current milestone: `M5 — complete`
- Last update: `All three product-page migrations and production checks passed.`
- Status note: `Phase 4 is complete; Phase 5 is eligible.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| Keep each page Static and route metadata unchanged | All three routes are already static and metadata is emitted by the route layer | Refactor only component boundaries |
| Keep Crew card entrances in one reusable Client wrapper | Six card groups share the same in-view Motion values, while their card content can remain server-rendered | Preserves animation without a whole-page Client boundary |
| Keep Fleet hero transition inside its selector island | Fleet has no other Motion usage or client state | Keeps static sections server-rendered and preserves selector animation |
| Keep Integrations graph in one Client island | The four node controls share selected state and SVG/summary updates | Static page sections remain server-rendered |
| Crew targeted typecheck and diff check | PASS | Server view has no client-only API; `npm run typecheck` and `git diff --check` pass |
| Crew lint and production build | PASS | `npm run lint` passes; production build keeps `/platform/crew-management-ftl` static |
| Crew production HTML | PASS | Standalone route returns 200 with metadata, H1, main content, selector, and default selection in initial HTML; no CSR-only shell |
| Fleet validation | PASS | Typecheck, lint, build and diff check pass; standalone static route returns 200 with metadata, H1, main content, selector and default selection in initial HTML |
| Phase 4 final validation | PASS | Typecheck, lint, build and diff check pass; all target and prior server-first standalone routes return 200 with non-empty HTML |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| — | — | — |

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome: Crew, Fleet and Integrations are Server-first while preserving their interactive hero selectors and Crew card entrances.
- Changed: Added focused selector islands and a shared in-view Motion wrapper; removed whole-view client boundaries and obsolete compatibility SEO hooks.
- Architecture: Static marketing trees are Server Components; Client runtime is limited to CrewHeroSelector, FleetHeroSelector, IntegrationHeroSelector and InViewReveal.
- Verification: typecheck, lint, build and diff check pass; all three target routes plus Contact, Security, Reporting and Operations return 200 from standalone production output.
- Deviations: Browser automation is unavailable in this environment; selector code and production initial HTML were verified instead.
- Remaining risks: Visual interaction confirmation should be repeated in a browser-enabled environment.
- Next: Phase 5 — Flight Scheduling Server-first.
