<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# JoyaFleet Agent Rules

## Sources of truth

- `AGENTS.md`: stable repository rules.
- `PROJECT_STATE.md`: durable current state and handoff.
- `ROADMAP.md`: phase order, status, and gates.
- `tasks/<phase>/task.md`: execution contract and final report for that phase.

Do not create `plan.md`, `report.md`, `audit.md`, `notes.md`, `evidence.md`, or `summary.md` unless a task explicitly requires a product artifact.

## Context loading

At task start, read only `AGENTS.md`, `PROJECT_STATE.md`, the relevant `ROADMAP.md` entry, the active task's `task.md`, and source/config required for that task. Do not load every task or documentation file.

Ignore for ordinary discovery: `.next/`, `node_modules/`, `.migration-backup/`, `.migration-backup-pages-router/`, `*.log`, and `*.tsbuildinfo`.

Read `docs/seo/*` only for SEO, indexing, canonical URL, sitemap, robots, structured-data, rendering, or indexability work.

## Project architecture constraints

- Next.js 16.3.3, React 19, App Router, Node.js 22, and npm.
- `output: "standalone"` is required.
- CMS must not be reintroduced.
- Server-first does not require per-request SSR; Static/SSG is correct when complete HTML is generated.
- Use Client Components only for real state, events, browser APIs, or necessary animation.
- Route metadata remains server-generated.
- The final product namespace is `/products/*`; legacy `/platform/*` and `/product/*` will later become redirects.
- Navbar taxonomy target is `Products`.
- Handle images page-by-page in their later phase.
- Contact and Newsletter backends are deferred until Frontend Architecture V1 passes.

## Execution lifecycle

At task start: verify prerequisites, set the task to `IN_PROGRESS`, update `PROJECT_STATE.md`, and fill the verified task baseline.

During work: execute milestones in order, validate meaningful milestones, repair task-caused failures before continuing, and record only durable decisions.

If blocked: set the task to `BLOCKED`, record blocker, evidence, and unlock condition in its `task.md`, update `PROJECT_STATE.md`, and stop.

At completion: set the task to `DONE`, fill its final report, update `ROADMAP.md` and `PROJECT_STATE.md`, mark the next task `READY`, and do not automatically execute the next phase.

## Final report format

Each completed task report contains only Outcome, Changed, Architecture, Verification, Deviations, Remaining risks, and Next. Do not include tool narration or long logs.
