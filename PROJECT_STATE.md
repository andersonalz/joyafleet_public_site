# Project State

> Snapshot کوتاه وضعیت جاری؛ history کامل در taskهای DONE باقی می‌ماند.

## Current
- Active task: `tasks/phase-04-product-pages-server-first/task.md`
- Status: READY
- Current milestone: not started
- Last completed phase: Phase 3 — Operations Dispatch Server-first
- Next gate: Gate A — Public page server-first migration

## Architecture snapshot
- Next.js 16.3.3 / React 19 / App Router.
- Node.js target: 22.
- Deployment: Next.js standalone server.
- CMS runtime dependency: removed.
- Contact: Server page + ContactForm/Newsletter client islands; no full-page CSR bailout.
- Reporting Analytics: Server-first.
- Security: Server + small Motion islands.
- Operations Dispatch: Server + one dispatch selector island.
- Remaining large client-heavy areas: Home, Platform root, Flight Scheduling, Crew Management FTL, Fleet Maintenance, Integrations, Solutions, About, Blog, Updates; Our Apps needs evidence-based treatment.
- Global debt: SiteShell, AOS, ScrollRevealManager, Motion, GSAP/video background.

## Locked decisions
- Canonical product namespace: `/products/*`.
- Navbar label: `Products`.
- Legacy `/platform/*` and `/product/*`: permanent redirects after cutover.
- Images: page-by-page after architecture/global runtime work.
- Contact/Newsletter backend: only after Frontend Architecture V1 PASS.

## Known functional gap
- ContactForm and NewsletterSignup currently have no real backend submission; intentionally deferred to B1–B3.

## Handoff rule
At phase completion replace the Current block with next active task/status/last completed/next gate.
Only add architecture/risk bullets when they materially change. Do not turn this into a chronological log.
