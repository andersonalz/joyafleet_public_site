# JoyaFleet Implementation Roadmap

Status: `DONE` · `READY` · `TODO` · `IN_PROGRESS` · `BLOCKED`

## Completed
| Phase | Status | Result |
|---|---|---|
| 0 — CMS removal | DONE | Repository-driven frontend |
| 1 — Contact rendering | DONE | CSR bailout removed; server HTML restored |
| 2 — Reporting Analytics + Security | DONE | Server-first pattern proven |
| 3 — Operations Dispatch | DONE | Server + one interactive island |

## Priority 1 — Frontend Server-first & SEO
| Phase | Status | Depends on | Task | Exit condition |
|---|---|---|---|---|
| 4 — Product pages batch | DONE | P3 | `tasks/phase-04-product-pages-server-first/task.md` | Crew/Fleet/Integrations server-first |
| 5 — Flight Scheduling | DONE | P4 | `tasks/phase-05-flight-scheduling/task.md` | static content server-first |
| 6 — Home | DONE | P5 | `tasks/phase-06-home-server-first/task.md` | Home server-first |
| 7 — Remaining public pages | READY | P6 | `tasks/phase-07-remaining-public-pages/task.md` | Gate A PASS |
| 8 — `/products` foundation | TODO | Gate A | `tasks/phase-08-products-namespace/task.md` | canonical route tree exists |
| 9 — Legacy redirects | TODO | P8 | `tasks/phase-09-legacy-redirects/task.md` | old namespaces redirect |
| 10 — Navigation migration | TODO | P9 | `tasks/phase-10-navigation-products/task.md` | internal links direct to `/products` |
| 11 — SEO surfaces migration | TODO | P10 | `tasks/phase-11-seo-products/task.md` | canonical/sitemap/schema use `/products` |
| 12 — Rendering & SEO gate | TODO | P11 | `tasks/phase-12-rendering-seo-gate/task.md` | Gate C PASS |
| 13 — SiteShell | TODO | Gate C | `tasks/phase-13-siteshell/task.md` | global client boundary reduced |
| 14 — Animation | TODO | P13 | `tasks/phase-14-animation/task.md` | non-duplicative animation policy |
| 15 — Images | TODO | P14 | `tasks/phase-15-images/task.md` | page-by-page checks complete |
| 16 — Frontend V1 gate | TODO | P15 | `tasks/phase-16-release-gate/task.md` | Frontend Architecture V1 PASS |

## Priority 2 — Backend
| Phase | Status | Depends on | Task | Exit condition |
|---|---|---|---|---|
| B1 — Design | TODO | P16 PASS | `tasks/backend-b1-design/task.md` | architecture approved |
| B2 — Implementation | TODO | B1 | `tasks/backend-b2-implementation/task.md` | real submissions |
| B3 — Production gate | TODO | B2 | `tasks/backend-b3-security-gate/task.md` | readiness PASS |

## Gates
### Gate A
Main public marketing content is in initial HTML; unnecessary whole-page Client boundaries are removed; exceptions are technically justified.

### Gate C
Canonical routes return correct server/prerender HTML; metadata/canonical/sitemap/schema are coherent; no main-content CSR bailout; legacy URL behavior is correct.

### Frontend Architecture V1
Gate C stays green after SiteShell, animation and image phases; build/deployment checks pass; remaining Client boundaries are justified.
