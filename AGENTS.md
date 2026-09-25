<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# JoyaFleet Agent Rules

## Sources of truth

- `AGENTS.md`: stable repository rules.
- `PROJECT_STATE.md`: durable current state and handoff.
- `ROADMAP.md`: phase order, status, dependencies, and gates.
- `tasks/<phase>/task.md`: execution contract, progress state, decisions, validation evidence, and final report for that phase.

Do not create `plan.md`, `report.md`, `audit.md`, `notes.md`, `evidence.md`, or `summary.md` unless the active task explicitly requires a separate product artifact.

The active `task.md` is the single task-specific source of truth.

## Context loading

At task start, read only:

1. `AGENTS.md`
2. `PROJECT_STATE.md`
3. the relevant entry in `ROADMAP.md`
4. the active task's `task.md`
5. source/configuration files required for that task

Do not load every task or documentation file by default.

When the active task depends on Next.js framework behavior, also read the relevant local Next.js documentation required by the managed rules above.

Ignore for ordinary discovery:

- `.next/`
- `node_modules/`
- `.migration-backup/`
- `.migration-backup-pages-router/`
- `*.log`
- `*.tsbuildinfo`

Exception: when a task touches Next.js APIs, routing, rendering, metadata, Server/Client Components, configuration, or other framework behavior, read the relevant guide under `node_modules/next/dist/docs/` as required by the Next.js-managed rules above. Do not scan the rest of `node_modules/`.

Read `docs/seo/*` only for work involving:

- SEO
- indexing
- canonical URLs
- sitemap
- robots
- structured data
- rendering/indexability
- SEO verification

## Project architecture constraints

- Next.js 16.3.3
- React 19
- App Router
- Node.js 22
- npm
- `output: "standalone"` is required.
- CMS must not be reintroduced unless a future product decision explicitly requires it.
- Server-first does not require per-request SSR; Static/SSG is correct when complete HTML is generated.
- Use Client Components only for real state, events, browser APIs, client-only lifecycle, portals, or necessary animation.
- Main public content should be present in server-generated or prerendered initial HTML.
- Route metadata remains server-generated.
- Do not move a route to Dynamic rendering without a real request-time requirement.
- The final product namespace is `/products/*`.
- Legacy `/platform/*` and `/product/*` will later become permanent redirects to `/products/*`.
- Navbar taxonomy target is `Products`.
- Handle images page-by-page in their dedicated later phase.
- Contact and Newsletter backends are deferred until Frontend Architecture V1 passes.

## Execution lifecycle

### Start

At task start:

1. Verify prerequisites.
2. Inspect the current implementation.
3. Fill the verified `Baseline` section in the active `task.md`.
4. Set the task to `IN_PROGRESS`.
5. Update `PROJECT_STATE.md`.
6. Set the current milestone.

Do not rely on assumptions from old reports when the repository can be inspected directly.

### During work

- Execute milestones in order.
- Keep changes inside the declared scope.
- Validate meaningful milestones.
- Repair task-caused failures before continuing.
- Record only durable implementation or architectural decisions.
- Do not perform unrelated cleanup.
- Do not create speculative abstractions for possible future use.
- Prefer the smallest change that satisfies the task outcome and acceptance criteria.

### State updates

Update the active `task.md` only when something materially changes:

- task starts
- milestone changes
- durable decision is made
- implementation direction changes because of evidence
- blocker occurs
- validation completes
- task completes

Do not turn task files into chronological activity logs.

Do not store tool narration, full terminal output, private reasoning, failed experiment history, or repetitive progress messages.

### Blocked

If the task cannot be completed safely within its current constraints:

1. Set the task to `BLOCKED`.
2. Record the blocker.
3. Record supporting evidence.
4. State exactly what is required to unblock it.
5. Update `PROJECT_STATE.md`.
6. Stop.

Do not invent a workaround or silently expand scope.

### Completion

Only after milestones, acceptance criteria, and required validation pass:

1. Set the task to `DONE`.
2. Complete the `Final report` in the same `task.md`.
3. Update the phase to `DONE` in `ROADMAP.md`.
4. Mark the next eligible phase `READY`.
5. Update `PROJECT_STATE.md`.
6. Do not automatically execute the next phase.

## Final report format

Each completed task report contains only:

- Outcome
- Changed
- Architecture
- Verification
- Deviations
- Remaining risks
- Next

Do not include tool narration, long logs, or a repetition of the task specification.

## Validation policy

For production implementation phases, final validation must include at least:

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `git diff --check`

Also run any route, runtime, browser, HTML, SEO, interaction, or deployment checks required by the active task.

Do not mark a task `DONE` until its acceptance criteria and required validation pass.

If a failure is caused by the active task, repair it before completion.

If a failure is pre-existing or outside scope, document it accurately instead of silently expanding the task.

## Git and change discipline

Preserve intentional existing user work.

Before modifying an already-changed file:

- inspect its current diff;
- understand whether it belongs to prior completed work;
- avoid overwriting unrelated changes.

Do not perform unrelated cleanup or speculative refactors during a task.

Do not commit generated artifacts such as:

- `.next/`
- `node_modules/`
- `*.log`
- `*.tsbuildinfo`

When repository workflow permits, prefer one validated commit per completed phase.

## Change separation

Do not combine unrelated categories of work.

Keep these concerns in their scheduled phases:

- Server-first page migration
- Route namespace migration
- Legacy redirects
- Navigation migration
- SEO/canonical migration
- SiteShell optimization
- Animation architecture
- Image optimization
- Backend implementation

Do not redesign UI during architecture refactors unless the active task explicitly requires it.

Do not rewrite marketing content during architecture refactors.

Do not install new dependencies unless the active task requires functionality that cannot reasonably be implemented with the existing stack.

Do not create generalized frameworks or abstractions without demonstrated current duplication.

## Definition of task success

A phase is complete only when:

- the intended outcome is achieved;
- all acceptance criteria are satisfied;
- required validation passes;
- the active `task.md` is updated;
- `ROADMAP.md` is updated;
- `PROJECT_STATE.md` is updated.

Then stop and leave the next phase as `READY`.
