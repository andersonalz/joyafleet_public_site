# Phase 7 — Remaining Public Pages Server-first

## Task contract
- ID: `P7`
- Status: `DONE`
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
- Current architecture: Platform, Solutions, About, Blog, Updates and Our Apps are whole-page Client views behind Server route entries with route-layer metadata.
- Relevant files: `src/views/{Platform,Solutions,AboutUs,Blog,Updates,OurApps}.tsx` and their App Router entries.
- Current rendering/route behavior: Route entries are statically configured; current view boundaries bring their full public content into client graphs.
- Existing interaction/client dependencies: Platform has workflow state and a visual modal; Solutions has a tab selector; About has FAQ disclosure; Blog and Updates have search/share controls; Our Apps is an interaction-dominant simulated mobile UI.
- Risks discovered: Preserve Blog/Updates browser-only clipboard/window behavior, keyboard tabs in Solutions, and the full Our Apps simulation; avoid moving shared SiteShell work ahead of Phase 13.

## Milestones
- [x] **M1 — Inventory remaining public routes and classify: convert, hybrid, justified Client, already server-first.**
- [x] **M2 — Refactor Platform root, Solutions and About where static content dominates.**
- [x] **M3 — Refactor Blog/Updates so static heading/list content is server-rendered where practical.**
- [x] **M4 — Audit Our Apps; change only if separation materially helps without fragmenting the simulated UI.**
- [x] **M5 — Produce Gate A route matrix and repair task-caused regressions.**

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
- Current milestone: `Complete — Gate A review`
- Last update: `Gate A matrix, final validation and independent review are complete.`
- Status note: `Phase 7 is ready to close; browser automation was unavailable for live interaction replay.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| Preserve Our Apps as a justified Client view unless evidence supports a clean split | Its simulated mobile UI uses interdependent feature, screen, flight, filter and drag state throughout the rendered view. | Avoids fragmenting a genuinely interaction-dominant experience merely for a boundary metric. |
| Keep About FAQ state isolated | FAQ disclosure is the only About state/event dependency; the remaining three Motion entrances fit the shared wrapper. | `AboutUs` is a Server Component without changing copy, section order, or animation values. |
| Isolate Platform and Solutions interaction boundaries | Platform uses a workflow selector and image modal; Solutions uses keyboard-accessible tabs with a Motion transition. | The parent Views and their static data/content remain Server Components; those controls are Client islands. |
| Keep Blog and Updates content pages server-first | Article/release content and route metadata are static content; filtering, search, clipboard sharing and bookmark state require browser runtime. | Roots render server-owned headers; detail Views are Server Components; only the interactive controls are Client islands. |
| Keep Our Apps as a Client view | The simulated mobile app ties feature selection, screen state, calendar/day/flight filters, drag-and-snap bottom-sheet interaction and Motion transitions into one interactive surface. | Splitting it would fragment the experience without reducing a meaningful static-content boundary; its route metadata remains server-generated. |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| M2 typecheck, lint and diff check | PASS | Platform, Solutions and About server conversions compile cleanly. |
| M2 production build | PASS | Next production build completed with the migrated routes statically checked. |
| M2 standalone HTML | PASS | `/platform`, `/solutions` and `/about` each returned HTTP 200 with an H1 and metadata; no CSR bailout marker was found. |
| M3 typecheck, lint and diff check | PASS | Blog and Updates root/detail boundaries compile cleanly. |
| M3 production build | PASS | Root routes are Static and detail routes are SSG through existing static params. |
| M3 standalone HTML | PASS | `/blog`, a blog detail, `/updates` and an update detail each returned HTTP 200 with H1 and metadata; no CSR bailout marker was found. |
| M4 interaction audit | PASS | Our Apps has multiple interdependent state and pointer-driven controls; retaining a whole Client view is the technically justified exception in this phase. |
| M5 final typecheck, lint, build and diff check | PASS | Production build completed; no task-caused diagnostics or whitespace errors. |
| M5 standalone route matrix | PASS | All listed routes returned HTTP 200 with H1 and metadata and without a CSR bailout marker. |

## Gate A route matrix

| Route | Main View Server? | Client islands / exception | Initial HTML | Rendering |
|---|---|---|---|---|
| `/platform` | Yes | Workflow selector; image modal | H1/content present; no bailout | Static |
| `/solutions` | Yes | Keyboard tab selector with Motion transition | H1/content present; no bailout | Static |
| `/about` | Yes | FAQ disclosure; entrance-motion wrapper | H1/content present; no bailout | Static |
| `/blog` and `/blog/[slug]` | Yes | Explorer filters; share/bookmark actions | H1/content present; no bailout | Static / SSG |
| `/updates` and `/updates/[slug]` | Yes | Explorer search; share action | H1/content present; no bailout | Static / SSG |
| `/our-apps` | No — justified | Interdependent simulated mobile UI, filters, selection, drag sheet and Motion | H1/content present; no bailout | Static |

## Review gate

- Review status: `PASS`
- Review baseline: `P7 implementation diff from the Phase 6 commit.`
- Reviewer: `Fresh post-validation review context.`
- Blocking findings: `0`
- Non-blocking findings: `Live browser replay was unavailable because the Computer Use runtime failed before browser connection; source and production HTML checks do not substitute for interaction replay.`
- Remediation: `No code remediation required; retain this verification limitation for subsequent browser-capable validation.`
- Re-review result: `PASS — task scope, Server/Client boundaries, static rendering, metadata, route behavior and validation claims match the phase diff.`

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome: Gate A passes: remaining content-led public views are Server-first, with one justified interactive exception.
- Changed: Platform, Solutions, About, Blog and Updates now use Server parent Views; Blog/Updates detail routes render dedicated Server Views.
- Architecture: FAQ, selectors, filters, browser clipboard/bookmark controls, image modal and required Motion runtime are focused Client islands. Our Apps remains Client because its simulated mobile UI is interaction-dominant.
- Verification: typecheck, lint, production build and diff check PASS; standalone HTML matrix PASS for all scoped roots and sampled detail routes.
- Deviations: None.
- Remaining risks: Live browser interaction replay was unavailable because the Computer Use runtime failed before browser connection; it is not claimed as verified.
- Next: Phase 8 — `/products` foundation.
