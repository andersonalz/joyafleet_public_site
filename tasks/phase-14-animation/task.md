# Phase 14 — Animation Architecture Cleanup

## Task contract
- ID: `P14`
- Status: `DONE`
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
- Current architecture: AOS and `ScrollRevealManager` both attach global entrance/reveal behavior; Motion drives stateful component transitions and GSAP exclusively drives video parallax/mouse motion.
- Relevant files: `src/components/{SiteShellRuntime,AOSManager,ScrollRevealManager,ScrollReveal,VideoBackground,MotionReveal}.tsx`, `src/index.css`, and existing `data-aos` page markup.
- Current rendering/route behavior: AOS attributes remain widespread; `ScrollRevealManager` also adds reveal classes to every `main section`, creating duplicate observers and reveal transforms.
- Existing interaction/client dependencies: AOS, Motion and GSAP are Client-only; static page content remains in production initial HTML.
- Risks discovered: Preserve AOS attribute timing and Motion/GSAP stateful behavior; reveal CSS must not leave content hidden if JavaScript fails.

## Milestones
- [x] **M1 — Map library usage and exact overlap/unique capabilities.**
- [x] **M2 — Record the chosen animation policy in Decision log before code edits.**
- [x] **M3 — Migrate duplicate global reveal behavior in controlled batches.**
- [x] **M4 — Remove unused manager/dependency only after repository-wide verification.**
- [x] **M5 — Verify reduced-motion, initial visibility and representative animations.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run build`
- [x] `git diff --check`
- [x] No content remains permanently hidden if animation init fails.
- [x] Representative animations and reduced-motion work.
- [x] No SEO/HTML regression.

## Acceptance criteria
- [x] One clear animation policy remains.
- [x] Obvious duplicate global reveal system is removed.
- [x] Unused dependencies are removed only when proven unused.
- [x] Visual intent is preserved.

## Execution state
- Current milestone: `Complete`
- Last update: `M5 production verification passed: AOS initializes 38 authored elements; Motion tabs remain interactive; reduced-motion leaves all content visible.`
- Status note: `Complete — AOS is the sole global reveal system; Motion and GSAP remain for their distinct stateful/video roles.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| Keep AOS as the primary global reveal system | Existing marketing markup has extensive `data-aos` timing; ScrollRevealManager independently targets every section and duplicates reveal work. | Remove the generic global observer while retaining authored AOS entrance intent. |
| Retain Motion and GSAP | Motion powers selector/modal/tab transitions; GSAP alone powers video parallax and pointer movement. | No stateful transition or video behavior is removed merely to reduce dependency count. |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| Typecheck, lint and diff check | PASS | Clean after removal of the duplicate manager and CSS. |
| Production build | PASS | Standalone output generated with static assets. |
| Production browser | PASS | 38 AOS elements initialized, no legacy reveal classes, Motion dispatch tab switched correctly, and reduced-motion had no hidden AOS content. |
| HTML / SEO surface | PASS | Production route retained an initial `main h1`; no task-caused console/runtime errors were observed. |

## Review gate

- Review status: `PASS`
- Review baseline: `e1a274d` plus the complete P14 working diff
- Reviewer: Fresh contract-and-diff review after validation
- Blocking findings: 0
- Non-blocking findings: Remote media availability remains external to this animation change.
- Remediation: Removed only the duplicate generic reveal manager and its unused CSS; retained AOS, Motion, and GSAP where runtime evidence showed distinct use.
- Re-review result: PASS — scope, client boundaries, production interaction, initial visibility, and static HTML remain compliant.

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome: A single, documented global reveal policy now avoids duplicate section observers and transforms.
- Changed: Removed `ScrollRevealManager`, the unused `ScrollReveal` wrapper, its SiteShell runtime mount, and obsolete reveal CSS.
- Architecture: AOS owns authored global entrances; Motion remains for stateful UI transitions; GSAP remains for video parallax and pointer motion.
- Verification: Typecheck, lint, production standalone build, diff check, and production browser interaction/reduced-motion checks PASS.
- Deviations: None.
- Remaining risks: Remote media availability is outside the animation architecture scope.
- Next: Phase 15 — image optimization and page-by-page image checks.
