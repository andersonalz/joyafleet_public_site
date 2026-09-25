# Phase 13 — SiteShell Global Boundary Optimization

## Task contract
- ID: `P13`
- Status: `TODO`
- Depends on: Gate C PASS

### Outcome
Reduce the global SiteShell client boundary and isolate only browser-dependent navigation/background/observer behavior while preserving server-rendered page children.

### Why
Page architecture and routing are stable, so global refactor risk is now controlled.

### Scope
In scope: RootLayout/SiteShell and directly related global client helpers such as Navbar/background/orchestration boundaries.

### Non-goals
Do not remove animation libraries yet, redesign the global background, change page content/routes/images or start backend work.

### Constraints
Preserve Navbar, scroll behavior, video/background behavior and reduced-motion. Keep structural shell markup Server where practical.

### Blocked stop condition
If reduction requires choosing/removing animation systems, defer that library decision to Phase 14.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Inventory each SiteShell responsibility and browser/runtime dependency.**
- [ ] **M2 — Define the smallest server/client partition for shell structure vs islands.**
- [ ] **M3 — Refactor SiteShell boundaries without changing visible behavior.**
- [ ] **M4 — Verify representative Gate C routes remain HTML-complete and hydration-safe.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Navbar desktop/mobile works.
- [ ] Background/video/scroll behavior works.
- [ ] Representative SEO HTML remains complete.
- [ ] No hydration warning or new CSR bailout.

## Acceptance criteria
- [ ] Global structural client boundary is materially reduced or the minimum remaining boundary is technically justified.
- [ ] Page children remain server/prerender-capable.
- [ ] No visual/routing/SEO regression.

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
