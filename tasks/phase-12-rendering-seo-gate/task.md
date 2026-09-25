# Phase 12 — Full Rendering & SEO Gate

## Task contract
- ID: `P12`
- Status: `TODO`
- Depends on: Phase 11 DONE

### Outcome
Run a production evidence-based audit of the entire public site and issue PASS/FAIL for server/prerender HTML, SEO surfaces and legacy URL behavior.

### Why
This is the formal technical SEO/rendering gate before global runtime optimization.

### Scope
Audit the complete public route set, generated Blog/Updates slugs, product routes and legacy redirects. Small repairs only for clear regressions from Phases 8–11.

### Non-goals
Do not require per-request SSR for static pages. Do not add features, redesign or optimize unrelated code.

### Constraints
PASS means main content exists in server/prerender initial HTML, not CSR-only. Use Node 22 and production standalone behavior where available.

### Blocked stop condition
If any blocking rendering/SEO defect remains, mark BLOCKED and do not begin Phase 13.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Run clean production validation and start standalone server.**
- [ ] **M2 — Build complete canonical route matrix.**
- [ ] **M3 — Verify H1/main content/title/description/canonical/OG/schema and CSR bailout behavior.**
- [ ] **M4 — Verify every known legacy URL is a one-hop permanent redirect.**
- [ ] **M5 — Issue Gate C PASS/FAIL with blocking defects separated from non-blocking optimization.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Canonical route matrix is complete.
- [ ] Main public content is present in initial HTML.
- [ ] No main-content `BAILOUT_TO_CLIENT_SIDE_RENDERING`.
- [ ] Legacy redirect matrix is correct.
- [ ] Sitemap/canonical namespace is coherent.

## Acceptance criteria
- [ ] Gate C = PASS with no blocking rendering/SEO defect.
- [ ] Non-blocking optimization notes are clearly separated.
- [ ] No ranking guarantees are claimed; this gate covers technical rendering/indexability signals.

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
