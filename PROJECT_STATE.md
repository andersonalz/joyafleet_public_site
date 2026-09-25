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

- Active task: `tasks/phase-15-images/task.md`
- Phase: Phase 15 — Image optimization
- Status: READY
- Current milestone: Not started
- Last completed milestone: M5 — Verify reduced-motion, initial visibility and representative animations
- Last completed phase: Phase 14 — Animation architecture cleanup
- Baseline commit: `6a623a8`
- Next gate: Phase 15 completion

## Current task state

- Phase 14 removed the duplicate global ScrollRevealManager and its CSS; AOS now owns authored entrance reveals, with Motion and GSAP retained for stateful UI and video behavior.
- Production browser verification passed for AOS initialization, Motion tab interaction, reduced-motion visibility, and absence of task-caused runtime errors.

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
- Global runtime is isolated in focused client islands; image optimization remains the next frontend concern.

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
