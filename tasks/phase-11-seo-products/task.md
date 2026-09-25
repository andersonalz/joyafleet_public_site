# Phase 11 — SEO Surfaces Migration to `/products`

## Task contract
- ID: `P11`
- Status: `DONE`
- Depends on: Phase 10 DONE

### Outcome
Align canonical URLs, sitemap, OpenGraph/structured-data URLs and related SEO surfaces with `/products/*` as the single product namespace.

### Why
Redirects and navigation are already stable, so SEO signals can switch without a moving target.

### Scope
In scope: route metadata, canonical generation, sitemap, OG URL fields, JSON-LD/BreadcrumbList/schema URLs and robots references if relevant.

### Non-goals
No content/keyword rewrite, redesign, image work, or removal of `NEXT_PUBLIC_SITE_URL`.

### Constraints
Each canonical product page self-canonicalizes to `/products/*`; legacy namespaces are not independent sitemap entries.

### Blocked stop condition
If metadata helpers cannot express consistent canonicals, fix the helper within this scope rather than adding page-level exceptions.

## Baseline
Fill only verified repository facts before editing.
- Current architecture: Canonical `/products` routes use the server metadata helper; legacy `/platform` and `/product` routes redirect before their page metadata is served.
- Relevant files: `src/app/{metadata,sitemap,robots}.ts`, `src/app/products/{page,[slug]/page}.tsx`, and `src/components/StructuredData.tsx`.
- Current rendering/route behavior: Product routes self-canonicalize to `/products/*`, but the sitemap still enumerates `/platform/*`; metadata, sitemap and robots default to the old `.com` host despite the SEO host policy naming `.ir` as primary.
- Existing interaction/client dependencies: None; all affected metadata routes and product metadata are server-generated.
- Risks discovered: Preserve `NEXT_PUBLIC_SITE_URL` as the deployment override and do not add product schemas where none currently exist.

## Milestones
- [x] **M1 — Inventory every SEO URL generator.**
- [x] **M2 — Switch product canonical/OG/schema URLs to `/products/*`.**
- [x] **M3 — Update sitemap to canonical product routes only.**
- [x] **M4 — Update structured data/breadcrumb URLs.**
- [x] **M5 — Verify production HTML for every product route.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `git diff --check`
- [ ] Each `/products/*` page has expected self-canonical.
- [ ] Sitemap contains canonical product URLs only.
- [ ] Legacy namespaces are absent from sitemap.
- [ ] Production metadata emits no localhost URLs.

## Acceptance criteria
- [ ] One coherent product namespace across metadata/sitemap/schema.
- [ ] Legacy redirects remain intact.
- [ ] No content/visual change.

## Execution state
- Current milestone: `Complete`
- Last update: `All product responses, sitemap, robots and legacy redirects passed standalone production verification.`
- Status note: `The sole Organization schema receives the shared metadata base; no product-specific JSON-LD or BreadcrumbList exists to migrate.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| Use `https://joyafleet.ir` as the fallback SEO host | The repository indexability policy names `.ir` as the primary host; `NEXT_PUBLIC_SITE_URL` remains the deployment override. | Canonical, OpenGraph, organization URL, sitemap and robots agree without emitting localhost fallback URLs. |
| Do not add schemas solely for this migration | The only current structured data is the global Organization schema, which inherits the metadata base; no product BreadcrumbList or JSON-LD existed. | Schema scope stays unchanged while its URL follows the primary host. |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| typecheck, lint and diff check | PASS | The shared metadata-base resolver and sitemap migration pass deterministic validation. |
| production build | PASS | All canonical product routes remain Static/SSG in the optimized build. |
| product metadata HTML | PASS | `/products` plus all six details return 200 with self-canonical and matching `og:url` values on `https://joyafleet.ir`; no response emits localhost. |
| sitemap and robots | PASS | Sitemap contains canonical `/products/*` paths only, no legacy product namespaces or localhost URLs; robots points to the primary sitemap URL. |
| legacy redirects | PASS | Sample `/platform/*` and `/product/*` requests remain permanent 308 redirects to canonical product routes, with query preserved. |

## Review gate

- Review status: `PASS`
- Review baseline: `P11 implementation diff from the Phase 10 completion state.`
- Reviewer: `Fresh post-validation review context.`
- Blocking findings: `0`
- Non-blocking findings: `No product-specific JSON-LD or BreadcrumbList exists; adding new schema is intentionally outside this migration.`
- Remediation: `Corrected the local-environment host override so SEO surfaces reject localhost and use the documented primary-host fallback while retaining the deployment override.`
- Re-review result: `PASS — metadata, OpenGraph URLs, organization schema base, sitemap, robots and legacy redirects are coherent with /products/*.`

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome: Product SEO surfaces use `/products/*` as the sole canonical namespace.
- Changed: Migrated sitemap product entries, centralized the metadata-base resolver, and routed robots through that resolver.
- Architecture: Server metadata and metadata routes share one validated primary-host URL; product metadata remains route-level and static/SSG.
- Verification: typecheck, lint, build, diff check, all seven product HTML responses, sitemap, robots and legacy redirect checks PASS.
- Deviations: Localhost environment overrides are rejected for SEO output so production artifacts cannot advertise a local host; real non-local `NEXT_PUBLIC_SITE_URL` overrides remain supported.
- Remaining risks: The deployment edge must still enforce the documented `.com` to `.ir` host redirect; no product-specific schema exists yet.
- Next: Phase 12 — Rendering & SEO gate.
