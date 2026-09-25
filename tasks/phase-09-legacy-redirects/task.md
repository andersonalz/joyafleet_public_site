# Phase 9 — Legacy Route Cutover & Redirects

## Task contract
- ID: `P9`
- Status: `TODO`
- Depends on: Phase 8 DONE

### Outcome
Convert `/platform/*` and `/product/*` product URLs into single-hop permanent redirects to `/products/*`.

### Why
This removes duplicate content serving before navigation and SEO surfaces switch.

### Scope
In scope: old product namespaces and fallback behavior that can shadow known redirects.

### Non-goals
No Navbar/Footer/internal-link migration yet; no sitemap/canonical cleanup beyond what is required for valid targets.

### Constraints
Use framework-supported permanent redirects (301/308), preserve query strings where standard, and avoid chains/loops.

### Blocked stop condition
If deployment/framework behavior prevents single-hop permanence, document actual behavior before selecting another mechanism.

## Baseline
Fill only verified repository facts before editing.
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Build and verify explicit legacy→canonical mapping.**
- [ ] **M2 — Implement permanent redirects for roots and known product routes.**
- [ ] **M3 — Resolve dynamic matcher/404 conflicts with known redirects.**
- [ ] **M4 — Verify every old URL redirects once to a 200 `/products/*` target.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Every known legacy URL returns a permanent redirect.
- [ ] Location is correct.
- [ ] No chain or loop.

## Acceptance criteria
- [ ] Legacy routes no longer serve duplicate content.
- [ ] Canonical `/products/*` routes remain 200.
- [ ] Redirect matrix is complete.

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
