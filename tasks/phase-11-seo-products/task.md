# Phase 11 — SEO Surfaces Migration to `/products`

## Task contract
- ID: `P11`
- Status: `TODO`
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
- Current architecture:
- Relevant files:
- Current rendering/route behavior:
- Existing interaction/client dependencies:
- Risks discovered:

## Milestones
- [ ] **M1 — Inventory every SEO URL generator.**
- [ ] **M2 — Switch product canonical/OG/schema URLs to `/products/*`.**
- [ ] **M3 — Update sitemap to canonical product routes only.**
- [ ] **M4 — Update structured data/breadcrumb URLs.**
- [ ] **M5 — Verify production HTML for every product route.**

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
