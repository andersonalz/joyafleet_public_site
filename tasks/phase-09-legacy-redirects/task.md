# Phase 9 — Legacy Route Cutover & Redirects

## Task contract
- ID: `P9`
- Status: `DONE`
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
- Current architecture: `/products` has a static root and six SSG detail targets; `/platform` and `/product` still serve duplicate roots and product-detail routes.
- Relevant files: `next.config.ts`, `src/app/{platform,product,products}/`, and `src/lib/products.ts`.
- Current rendering/route behavior: Existing legacy routes return 200; no redirect configuration exists before this milestone.
- Existing interaction/client dependencies: Redirects operate before route rendering and do not add client runtime.
- Risks discovered: Redirect rules must run before legacy filesystem routes, preserve query strings and send roots/details directly to canonical paths.

## Milestones
- [x] **M1 — Build and verify explicit legacy→canonical mapping.**
- [x] **M2 — Implement permanent redirects for roots and known product routes.**
- [x] **M3 — Resolve dynamic matcher/404 conflicts with known redirects.**
- [x] **M4 — Verify every old URL redirects once to a 200 `/products/*` target.**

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
- Current milestone: `Complete — review`
- Last update: `Roots, known product details and unknown one-segment legacy paths redirect once with 308.`
- Status note: `No redirect chains or loops were observed.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| Use framework redirect rules before filesystem routes | Next.js config redirects execute before the legacy route tree and issue 308 for permanent rules. | Legacy roots/details do not render duplicate content; query strings are forwarded by the framework. |
| Redirect unknown one-segment legacy paths consistently | The legacy namespaces contain only product root/detail routes; config redirects precede their dynamic 404 handlers. | `/platform/unknown` redirects once to `/products/unknown`, where canonical route handling determines the final 404. |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| typecheck, lint, build and diff check | PASS | Redirect config compiles and the production build completes. |
| standalone redirect matrix | PASS | Roots/details return 308 with direct `/products` locations; query parameters are preserved. |
| standalone canonical targets | PASS | `/products`, flight scheduling and crew targets return 200. |

## Review gate

- Review status: `PASS`
- Review baseline: `P9 implementation diff from the Phase 8 completion state.`
- Reviewer: `Fresh post-validation review context.`
- Blocking findings: `0`
- Non-blocking findings: `Legacy internal links remain intentionally unchanged until Phase 10.`
- Remediation: `Deferred by roadmap; no Phase 9 scope expansion.`
- Re-review result: `PASS — redirects are framework-native, permanent, single-hop and query-preserving.`

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome: Legacy product namespaces no longer serve duplicate product content.
- Changed: Added permanent Next.js redirect rules for legacy roots and one-segment product paths.
- Architecture: Config redirects execute before the legacy filesystem route tree and send direct 308 responses to canonical targets.
- Verification: typecheck, lint, build, diff check and standalone redirect/target matrix PASS.
- Deviations: None.
- Remaining risks: Legacy internal navigation and SEO references are intentionally pending Phases 10–11.
- Next: Phase 10 — Navigation migration.
