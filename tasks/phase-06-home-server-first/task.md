# Phase 6 — Home Server-first

## Task contract
- ID: `P6`
- Status: `TODO`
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
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Audit Home interaction clusters and identify fully static sections.**
- [ ] **M2 — Make the main Home view Server-first.**
- [ ] **M3 — Extract each real stateful selector into a small Client island.**
- [ ] **M4 — Keep hero/static sections server-rendered; use small animation wrappers only when required.**
- [ ] **M5 — Run SEO/HTML/runtime regression verification.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Home H1, hero copy, core product copy and final CTA are in initial HTML.
- [ ] No main-content CSR bailout.
- [ ] All selectors/interactions work.

## Acceptance criteria
- [ ] Home main view is Server-first.
- [ ] Client islands are limited to real interaction/necessary animation.
- [ ] Metadata/canonical remain correct.
- [ ] No intentional UI/content change.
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
