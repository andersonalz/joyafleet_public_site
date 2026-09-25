# Phase 8 — `/products` Namespace Foundation

## Task contract
- ID: `P8`
- Status: `DONE`
- Depends on: Gate A PASS

### Outcome
Create the final `/products` route tree and a minimal source of truth for product paths while reusing existing Server-first views.

### Why
Creating canonical targets before redirects/navigation/SEO cutover makes migration reversible and avoids mass edits.

### Scope
In scope: `/products` plus detail routes for flight-scheduling, operations-dispatch, crew-management-ftl, fleet-maintenance, reporting-analytics, integrations; minimal route constants if useful.

### Non-goals
Do not cut over legacy routes, mass-edit Navbar/Footer/canonical/sitemap, duplicate views, redesign pages, or change images.

### Constraints
Every `/products/*` target must return the intended existing content. Keep route mapping simple.

### Blocked stop condition
If a current route mapping is ambiguous, do not guess; document and block only that mapping.

## Baseline
Fill only verified repository facts before editing.
- Current architecture: Existing `/platform/*` and `/product/*` targets have fixed route entries for the six product slugs, plus a catch-all that returns not found.
- Relevant files: `src/app/{platform,product}/`, Server-first product Views, and the new `src/lib/products.ts` mapping.
- Current rendering/route behavior: Existing fixed product pages are statically generated and reuse product Views; legacy metadata still names `/platform/*` pending Phase 11.
- Existing interaction/client dependencies: Product Views retain only their previously isolated interactive islands.
- Risks discovered: Legacy links, redirects, navigation and SEO surfaces must not change before their scheduled phases.

## Milestones
- [x] **M1 — Inventory current `/platform/*` and `/product/*` mappings/slugs.**
- [x] **M2 — Define minimal canonical product path mapping if it reduces duplication.**
- [x] **M3 — Create `/products` root and detail route tree reusing existing views.**
- [x] **M4 — Verify new canonical targets while legacy routes still work.**
- [x] **M5 — Record any temporary SEO inconsistency for Phase 11.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Every expected `/products/*` route returns 200 with correct content.
- [ ] Initial HTML remains complete.
- [ ] No duplicate product view implementation.

## Acceptance criteria
- [ ] Full `/products` route tree exists and is healthy.
- [ ] Legacy namespaces still work for controlled cutover.
- [ ] A single clear route mapping is available for later phases.

## Execution state
- Current milestone: `Complete — review`
- Last update: `All canonical targets and sampled legacy routes pass standalone production verification.`
- Status note: `Canonical/sitemap/nav cutover remains deliberately deferred to Phases 9–11.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| Centralize canonical product slugs and metadata | The six product targets map unambiguously to existing Server-first Views. | `/products/[slug]` generates all canonical detail routes without duplicating Views or route-specific mapping logic. |
| Defer legacy and SEO cutover | Phase 8 creates targets only; redirect, navigation and SEO surface changes have dedicated later phases. | New product-route metadata is self-referential while legacy routes retain their existing paths temporarily. |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| typecheck, lint and diff check | PASS | No diagnostics or whitespace errors after route-tree creation. |
| production build | PASS | `/products` is Static and all six `/products/[slug]` targets are SSG. |
| standalone canonical route matrix | PASS | `/products` and all six expected product detail paths returned HTTP 200 with H1 and no bailout marker. |
| standalone legacy sample | PASS | `/platform/flight-scheduling` and `/product/flight-scheduling` remain HTTP 200 with H1 and no bailout marker. |

## Review gate

- Review status: `PASS`
- Review baseline: `P8 implementation diff from the Phase 7 commit.`
- Reviewer: `Fresh post-validation review context.`
- Blocking findings: `0`
- Non-blocking findings: `Legacy canonical paths and internal links remain intentionally inconsistent until Phases 9–11.`
- Remediation: `Deferred by roadmap; no Phase 8 scope expansion.`
- Re-review result: `PASS — mapping is minimal, targets reuse existing Views, and legacy behavior was preserved.`

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome: Canonical `/products` targets exist for the product root and all six product views.
- Changed: Added the `/products` App Router subtree and one centralized product slug/metadata mapping.
- Architecture: One SSG dynamic detail route selects existing Server-first Views; no product View implementation was duplicated.
- Verification: typecheck, lint, build, diff check and standalone canonical/legacy route checks PASS.
- Deviations: None.
- Remaining risks: Legacy URL, navigation and site-wide SEO surfaces still point to older namespaces until their scheduled phases.
- Next: Phase 9 — Legacy redirects.
