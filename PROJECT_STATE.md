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

- Active task: `tasks/phase-14-animation/task.md`
- Phase: Phase 14 — Animation architecture
- Status: READY
- Current milestone: Not started
- Last completed milestone: M4 — Verify representative Gate C routes remain HTML-complete and hydration-safe
- Last completed phase: Phase 13 — SiteShell runtime optimization
- Baseline commit: `6a623a8`
- Next gate: Phase 14 completion

## Current task state

- M1 audit is complete and recorded.
- Crew is Server-first: static marketing content is rendered by `CrewManagementFtl`, the hero selector is a Client island, and one shared Client Motion wrapper preserves six in-view card entrances.
- Crew production validation: typecheck, lint, build, diff check, and standalone HTML checks PASS; route remains Static with metadata and main content in initial HTML.
- Browser automation was unavailable in this environment; selector source/event behavior and production initial markup were verified instead.
- Fleet is Server-first: its static content is rendered by `FleetMaintenance` and its animated hero selector is the only Client island; production checks PASS and the route remains Static.
- Platform, Solutions and About are Server-first; their workflow/tab, FAQ, image-modal and entrance-animation runtime is isolated in focused Client components.
- Blog and Updates roots and details are Server-first; filtering/search and browser-only sharing/bookmark actions are isolated in Client components.
- Our Apps remains a justified Client view because its simulated mobile UI uses shared feature, screen, calendar, filter and drag state.

## M1 findings

### Crew Management FTL
- One hero selector requires client state/events.
- Six in-view Motion card animations require client runtime or a small reusable Motion wrapper.
- Large static marketing sections are candidates for Server Components.

### Fleet Maintenance
- One stateful hero selector with Motion transition.
- Static marketing sections are candidates for Server Components.

### Integrations
- One stateful hero-node selector.
- No actual `motion.*` usage was found in the M1 audit.
- Large static sections are candidates for Server Components.

## Architecture snapshot

- Next.js 16.3.3 / React 19 / App Router.
- Node.js target: 22.
- Deployment: Next.js standalone server.
- CMS runtime dependency: removed.
- Contact: Server page + ContactForm/Newsletter client islands; no full-page CSR bailout.
- Reporting Analytics: Server-first.
- Security: Server + small Motion islands.
- Operations Dispatch: Server + DispatchExecutionSelector client island.
- Remaining large client-heavy areas include:
- Global runtime debt remains in SiteShell / AOS / ScrollRevealManager / Motion / GSAP / video background.

## Locked product and SEO decisions

- Canonical product namespace will be `/products/*`.
- Navbar label will become `Products`.
- Legacy `/platform/*` and `/product/*` will permanently redirect to `/products/*` in their scheduled phases.
- Images are optimized page-by-page after architecture and global runtime work.
- Contact/Newsletter backend starts only after Frontend Architecture V1 passes.
- Static/SSG remains valid for static pages when initial HTML is complete; per-request SSR is not required for SEO.

## Known deferred functional gap

- ContactForm and NewsletterSignup currently do not have real production backend submission.
- This is intentionally deferred to Backend phases B1–B3.

## Automatic continuation rule

While `Mode: AUTO_CONTINUE`:

1. Resume the active task from its persisted milestone.
2. Complete and validate that task.
3. Update its `task.md`, `ROADMAP.md`, and this file.
4. Start the next eligible task automatically when dependencies/gates pass.
5. Do not pause merely to report a successful milestone or phase.
6. Stop only on a mandatory stop condition from `AGENTS.md`.
7. Stop after Phase 16 completes.
8. Do not automatically start Backend B1.

## Handoff rule

This file is a snapshot, not a history log.

When a phase completes:
- replace `Active task`, `Phase`, `Status`, and milestone fields with the next task;
- update `Last completed phase`;
- update the next gate if it changes;
- retain only architecture/risk bullets that remain materially relevant;
- remove stale milestone-specific details from prior phases.

Do not append chronological progress entries.
