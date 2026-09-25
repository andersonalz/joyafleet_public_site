# Phase 14 — Animation Architecture Cleanup

## Task contract
- ID: `P14`
- Status: `TODO`
- Depends on: Phase 13 DONE

### Outcome
Remove proven overlap between Motion, AOS, GSAP and ScrollRevealManager and leave one documented, maintainable animation policy without changing intended visual behavior.

### Why
Multiple global reveal mechanisms can increase JS/observers and maintenance cost.

### Scope
In scope: animation managers, library usage and dependencies only where duplication is demonstrated by source/runtime evidence.

### Non-goals
Do not redesign animation, change page content/routes/images, or remove a library only to reduce dependency count.

### Constraints
Keep Motion for stateful transitions where useful; keep GSAP where its unique capabilities are actually used; choose one primary global reveal mechanism if AOS and ScrollReveal overlap.

### Blocked stop condition
If two systems serve distinct proven purposes, keep both and document the boundary instead of forcing consolidation.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Map library usage and exact overlap/unique capabilities.**
- [ ] **M2 — Record the chosen animation policy in Decision log before code edits.**
- [ ] **M3 — Migrate duplicate global reveal behavior in controlled batches.**
- [ ] **M4 — Remove unused manager/dependency only after repository-wide verification.**
- [ ] **M5 — Verify reduced-motion, initial visibility and representative animations.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] No content remains permanently hidden if animation init fails.
- [ ] Representative animations and reduced-motion work.
- [ ] No SEO/HTML regression.

## Acceptance criteria
- [ ] One clear animation policy remains.
- [ ] Obvious duplicate global reveal system is removed.
- [ ] Unused dependencies are removed only when proven unused.
- [ ] Visual intent is preserved.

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
