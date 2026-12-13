# Project State

> Durable snapshot of the current repository state. Keep this file concise; completed task history remains inside each task's `task.md`.

## Execution mode

- Mode: AUTO_CONTINUE
- Auto-advance: true
- Stop after: `phase-16-release-gate`
- Stop on blocker: true
- Stop on failed acceptance criteria: true
- Stop when user/product decision is required: true
- Backend auto-start: false

## Current

- Last completed task: bilingual-platform (DONE)
- Phase: Phase 16 — Frontend Architecture V1 Release Gate
- Status: DONE
- Bilingual release gate: standalone Next.js and NestJS builds, local PostgreSQL integration and authenticated browser workflows passed.
- Last completed phase: Phase 16 — Frontend Architecture V1 Release Gate
- Baseline commit: `a12dcac437c6deab3eb5436a68bbc5ceb679c443`
- Bilingual backend: NestJS, PostgreSQL and Prisma authorized with the bilingual site and admin implementation.
- Repository layout: Next.js and NestJS live in separate Git repositories checked out as sibling directories. The frontend owns the combined Compose configuration and production frontend deployment script.

## Frontend Architecture V1 result

- Status: PASS
- Canonical SEO host: `https://joyafleet.com` across production defaults, metadata, schema, sitemap, and robots.
- Canonical product namespace: `/products/*`; `/platform/*` and `/product/*` are permanent legacy redirects.
- AOS reveals, reduced-motion visibility, Motion interactions, GSAP video/pointer behavior, desktop/mobile navigation, and hydration were verified in the standalone production browser run without task-caused console errors.
- Gate C, final deterministic validation, standalone HTML checks, and independent review passed; the `.com` primary-host decision was revalidated against current standalone output.

## Architecture snapshot

- Next.js 16.4.5 / React 19 / App Router.
- Node.js target: 22.
- Deployment: Next.js standalone server.
- CMS runtime dependency: removed.
- Public architecture is predominantly Server-first with focused Client islands.
- Canonical product namespace is `/products/*`.
- Legacy `/platform/*` and `/product/*` behavior is implemented as permanent redirects.
- SiteShell has been reduced to a Server shell with focused browser runtime islands.
- Contact/Newsletter production submission remains intentionally deferred to Backend B1–B3.

## Locked product and SEO decisions

- Primary SEO host: `https://joyafleet.com`.
- Secondary `.ir` host must not become an indexable canonical copy and must redirect at the deployment edge.
- Canonical product namespace: `/products/*`.
- Legacy `/platform/*` and `/product/*` are not canonical namespaces.
- Navbar taxonomy: `Products`.
- Static/SSG is valid when initial HTML is complete.
- Backend B1 must not start until Phase 16 passes again.

## Remaining frontend risks

- Intentional external visual providers remain runtime dependencies where no approved local replacement exists.
- Contact and newsletter production submission remain deferred to Backend B1–B3.

## Stop condition

The configured automatic frontend execution boundary is complete. Do not start Backend B1 without an explicit user request.
