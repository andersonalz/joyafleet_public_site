# Phase 6 — Home Server-first

## Task contract
- ID: `P6`
- Status: `DONE`
- Depends on: Phase 5 DONE

### Outcome
Convert Home to a Server-first marketing page with only workflow/product/integration selectors and other proven interactions as Client islands.

### Why
Home is the primary SEO landing page and one of the largest remaining client boundaries.

### Scope
In scope: Home view, AviationHero and Home-specific components/data required for server-rendered main content.

### Non-goals
No content rewrite, image replacement, `/products` migration, SiteShell refactor, global animation cleanup or broad content extraction.

### Constraints
Hero text/image and core marketing copy must be present in initial HTML. Preserve layout, CTA targets and visible animation behavior.

### Blocked stop condition
If a global shared component blocks Home, isolate Home-local work and defer global changes to Phase 13.

## Baseline
Fill only verified repository facts before editing.
- Current architecture: Server route entry imports a whole-page Client Home view.
- Relevant files: `src/views/Home.tsx`, `src/components/AviationHero.tsx`, and the `/` route entry.
- Current rendering/route behavior: Home is Static with route-layer metadata.
- Existing interaction/client dependencies: workflow selector, product-experience tabs with keyboard/ref behavior, integration selector, and Motion transitions.
- Risks discovered: preserve keyboard navigation/focus for product tabs and section-level animation behavior.

## Milestones
- [x] **M1 — Audit Home interaction clusters and identify fully static sections.**
- [x] **M2 — Make the main Home view Server-first.**
- [x] **M3 — Extract each real stateful selector into a small Client island.**
- [x] **M4 — Keep hero/static sections server-rendered; use small animation wrappers only when required.**
- [x] **M5 — Run SEO/HTML/runtime regression verification.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run build`
- [x] `git diff --check`
- [x] Home H1, hero copy, core product copy and final CTA are in initial HTML.
- [x] No main-content CSR bailout.
- [x] All selectors/interactions work.

## Acceptance criteria
- [x] Home main view is Server-first.
- [x] Client islands are limited to real interaction/necessary animation.
- [x] Metadata/canonical remain correct.
- [x] No intentional UI/content change.
- [x] Validation passes.

## Execution state
- Current milestone: `COMPLETE`
- Last update: `Home has been migrated to a Server-first composition and production-verified.`
- Status note: `The three genuine stateful selector sections are isolated Client islands; the hero is Server content with a minimal Motion wrapper.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| Keep full stateful sections in focused Client islands | Workflow changes paired visual/detail panels, product tabs retain keyboard focus behavior, and integrations swap category content; their original markup is preserved inside three dedicated Client components. | The Home view and Hero remain Server Components while required interactions and Motion stay hydrated only where used. |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| typecheck / lint / diff check | PASS | No TypeScript, lint, or whitespace errors after extraction. |
| production build | PASS | `/` remains statically prerendered. |
| standalone HTML/runtime | PASS | `/` returned 200 with H1, Hero copy, workflow, final CTA and metadata in initial HTML; no CSR bailout marker found. |

## Final report
- Outcome: Home is Server-first without altering its content, CTA targets, selector behavior, or visible Motion transitions.
- Changed: Moved workflow, product-experience, and integration selector sections to dedicated Client components; converted AviationHero to Server content using the shared minimal Motion wrapper.
- Architecture: `Home` and `AviationHero` are Server Components; `HomeWorkflowSelector`, `HomeProductExperienceTabs`, `HomeIntegrationSelector`, and `MotionReveal` are the local Client boundaries.
- Verification: typecheck, lint, production build, diff check, and standalone initial-HTML/runtime checks PASS.
- Deviations: None.
- Remaining risks: Browser automation is unavailable in this environment; source-level event/keyboard behavior and production prerendered markup were verified instead.
- Next: Phase 7 — Remaining public pages Server-first.
