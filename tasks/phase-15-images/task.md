# Phase 15 — Page-by-page Image Optimization

## Task contract
- ID: `P15`
- Status: `DONE`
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
- Current architecture: Home uses `next/image` for the local hero bitmap, while its stateful workflow selector still renders five local product screenshots with raw `<img>` elements.
- Relevant files: `src/components/AviationHero.tsx`, `src/components/HomeWorkflowSelector.tsx`, `public/images/{hero-aviation-operations-ultrawide,flight-scheduling-interface,operations-interface,crew-planning-interface,flight-watch-interface,reports-interface}.png`, and `next.config.ts`.
- Current rendering/route behavior: The hero is intentionally preloaded at `100vw`; the workflow screenshots are below the fold, selected interactively, and each has a known 1920-pixel intrinsic width with semantic alternative text.
- Existing interaction/client dependencies: `HomeWorkflowSelector` is a Client Component for its stage state and Motion transitions; using `next/image` there does not expand the client boundary.
- Risks discovered: Preserve screenshot dimensions, responsive object-fit appearance, selector animation, and default `report` selection while avoiding eager/preloaded images below the fold.

## Milestones
- [x] **M1 — Baseline inventory for the current page only.**
- [x] **M2 — Apply image-delivery/asset changes for that page.**
- [x] **M3 — Verify responsive visual output and broken references.**
- [x] **M4 — Record result in this task and advance to next page.**
- [x] **M5 — After all pages, run full asset-reference and production-build verification.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run build`
- [x] `git diff --check`
- [x] No referenced local image is missing.
- [x] Hero/LCP priority is intentional.
- [x] Responsive sizing and alt/decorative semantics are appropriate.
- [x] No architecture/SEO regression.

## Acceptance criteria
- [x] Every public page is checked exactly once.
- [x] Changes are page-scoped and traceable.
- [x] External-image dependencies are intentionally retained or migrated with evidence.
- [x] No broken assets remain.

## Execution state
- Current milestone: `M5 — complete`
- Last update: `Phase-wide production build, route checks, representative browser interactions, and review passed.`
- Status note: `Phase 15 is complete; Phase 16 is eligible.`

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
| Home production browser | PASS | All five workflow selections rendered optimized local images with `srcset`; desktop and 390px mobile had correct dimensions and no horizontal overflow. |
| Home source validation | PASS | Typecheck, lint, and diff check passed after converting the five below-fold workflow screenshots. |
| Products root production browser | PASS | Five local module previews and the enlarged local modal used optimized `srcset` delivery; no task-caused runtime errors. |
| Products root source and production build | PASS | Typecheck, lint, diff check, and standalone build passed. |
| Flight Scheduling production browser | PASS | Hero, recurring capability, and lazy workspace modal loaded optimized local images; modal interaction worked with no console errors. |
| Flight Scheduling production build | PASS | Standalone build remained static and completed after image conversion. |
| Operations Dispatch inventory | PASS | Seven route visuals are external Unsplash URLs; retained unchanged because no approved local replacements exist. |
| Crew Management FTL inventory | PASS | Seven route visuals are external Unsplash URLs; retained unchanged because no approved local replacements exist. |
| Fleet Maintenance source validation | PASS | Local workspace image conversion passed typecheck and diff check; external supporting visuals remain unchanged. |
| Fleet Maintenance production browser | PASS | Workspace HTML used the local optimizer URL; hero selector changed to Availability Context with no task-caused console errors. |
| Reporting Analytics source validation | PASS | Local reporting workspace uses `next/image` with 1920×910 intrinsic dimensions and responsive `sizes`; external supporting visuals remain unchanged. |
| Reporting Analytics production browser | PASS | Both workspace instances resolved to the local optimizer URL, preserved dimensions, and loaded without task-caused console errors. |
| Integrations inventory and production browser | PASS | The only rendered image is an external Unsplash URL and was retained because no matching local asset exists; selecting Weather set the hero node active with no task-caused console errors. |
| Solutions inventory and production browser | PASS | No page-local image source required migration; selecting Cargo changed the active tab and rendered its panel with no task-caused console errors. |
| About inventory and production browser | PASS | No page-local image source required migration; opening an FAQ exposed its answer with no task-caused console errors. |
| Blog inventory and production browser | PASS | Blog author avatars remain external because no approved local portrait assets exist; filtering for AOG reduced the list to the expected article without task-caused console errors. |
| Updates inventory and production browser | PASS | Updates has no page-local release media; filtering for JOYA-222 reduced the list to the expected release without task-caused console errors. |
| Remaining public-route inventory | PASS | Contact, Security, Our Apps, Not Found, and legacy route shells have no page-local image source to migrate; shared navigation logo remains optimized by `next/image`. |
| Mobile App production browser | PASS | Selecting 20 August updated the interactive schedule; the route has no page-local image source and no task-caused console errors. |
| Final production build and Flight Scheduling browser | PASS | Standalone output built successfully; the recurring-schedule image used the optimizer with its exact 1920×909 intrinsic dimensions and no console errors. |

## Review gate

- Review status: `PASS`
- Review baseline: `6a623a8` plus previously completed, uncommitted Phase 7–14 worktree changes
- Reviewer: Fresh contract-and-diff review
- Blocking findings: 0
- Non-blocking findings: External visual URLs remain on pages without approved matching local assets.
- Remediation: Local product visuals were migrated where matching repository assets exist; intentional external dependencies are recorded above.
- Re-review result: PASS

## Final report

- Outcome: Optimized locally available public-page visuals route by route without redesigning pages or inventing substitute media.
- Changed: Added responsive `next/image` delivery with intrinsic dimensions for local workflow, scheduling, fleet, and reporting visuals; passed image dimensions through the scheduling modal.
- Architecture: Static page content remains server-first; existing client interaction islands retain only their required state and animation runtime.
- Verification: Typecheck, lint, production build, diff check, production DOM/image checks, responsive Home check, and representative page interactions passed.
- Deviations: External Unsplash images and blog portraits remain where no approved local equivalent exists.
- Remaining risks: Those external providers remain runtime dependencies until approved local media is supplied.
- Next: Phase 16 — Frontend Architecture V1 release gate.
