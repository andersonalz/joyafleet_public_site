# Phase 16 — Frontend Architecture V1 Release Gate Remediation

## Task contract
- ID: `P16`
- Status: `DONE`
- Depends on: Phase 15 DONE

### Outcome
Repair the release blockers discovered by the final repository audit and issue a new evidence-based PASS/FAIL gate for Frontend Architecture V1 before any Contact/Newsletter backend implementation.

### Why
The previous Phase 16 PASS conflicts with current repository evidence in canonical-host configuration, animation runtime wiring, and workflow state. The frontend boundary must not remain PASS until these issues are repaired and revalidated.

### Scope
Only minimal release-blocker corrections are in scope:

- canonical host/configuration coherence;
- SEO/indexability policy coherence with the implemented `/products/*` namespace;
- AOS runtime stylesheet/visual behavior required by the chosen Phase 14 animation policy;
- workflow/task-state reconciliation based on actual evidence;
- Gate C and final release-gate revalidation.

### Non-goals
- No redesign.
- No marketing-content rewrite.
- No new backend work.
- No new animation system.
- No route namespace redesign.
- No broad dependency cleanup.
- No Playwright/Cypress installation without explicit user approval.
- No speculative refactor unrelated to a verified release blocker.

### Constraints
- Primary SEO host is `https://joyafleet.com`.
- `/products/*` is the canonical product namespace.
- `/platform/*` and `/product/*` remain legacy permanent redirects.
- Preserve `NEXT_PUBLIC_SITE_URL` only in a way that does not make the repository's production defaults contradict the primary-host policy.
- Keep AOS as the selected authored global reveal system unless fresh evidence proves the Phase 14 policy itself must be reopened.
- Use built-in browser verification first.
- Use Node 22 and production standalone behavior for final verification.

### Blocked stop condition
Set Phase 16 to `BLOCKED` and stop if any required release verification cannot be performed honestly, especially required production browser interaction/animation verification, and no already-approved executable fallback exists.

Do not convert an unverified interaction into PASS using source inspection alone.

## Baseline

Verified audit findings before remediation:

- `src/app/metadata.ts` falls back to `https://joyafleet.com`.
- `.env.example` defaults `NEXT_PUBLIC_SITE_URL` to `https://joyafleet.com`.
- `Dockerfile` build/runtime defaults use `https://joyafleet.com`.
- `compose.yaml` build/runtime fallbacks use `https://joyafleet.com`.
- `docs/seo/indexability-policy.md` still describes `/platform/*` as canonical.
- `AOSManager.tsx` imports `aos` but the active source does not load `aos/dist/aos.css`.
- `src/index.css` contains local AOS overflow/transform constraints but not the standard AOS reveal stylesheet.
- Phase task-state inconsistencies exist, including stale status/milestone/verification/review fields.
- Backend B1 is still intentionally deferred.

Record the remediation-start Git HEAD in Validation evidence before source edits.

## Milestones

- [x] **M1 — Repair canonical host/config and SEO policy coherence.**
  - Align repository production defaults with `https://joyafleet.com`.
  - Inspect `.env.example`, `Dockerfile`, `compose.yaml`, README deployment examples, metadata helpers, sitemap, robots, and structured-data base.
  - Update `docs/seo/indexability-policy.md` to reflect `/products/*` as canonical and `/platform/*` + `/product/*` as legacy redirect namespaces.
  - Preserve legitimate deployment override behavior without leaving a contradictory default.
  - Do not change marketing copy or URL taxonomy beyond already-approved canonical behavior.

- [x] **M2 — Repair and verify the selected AOS global reveal runtime.**
  - Load the standard AOS stylesheet in the correct global layer/order.
  - Preserve the existing local overflow safeguards only where still required.
  - Verify the safeguards do not eliminate the intended reveal behavior.
  - Verify representative `data-aos` elements visibly transition in production.
  - Verify `prefers-reduced-motion` leaves content visible and does not create hidden content.
  - Preserve Motion for stateful UI transitions and GSAP for its proven video/pointer role.

- [x] **M3 — Reconcile workflow/task state from evidence.**
  - Audit Phase 4–15 `task.md` files for contradictions between Task contract status, milestones, Verification, Review gate, Execution state, Final report, ROADMAP, and actual validated evidence.
  - Fix only state that is supported by evidence.
  - At minimum resolve:
    - Phase 4 stale `IN_PROGRESS`;
    - Phase 5 stale `IN_PROGRESS`;
    - Phase 9 duplicate/conflicting Review gate;
    - stale completed-task milestones such as Phase 15;
    - unchecked verification/acceptance items only when the task's recorded evidence actually proves them.
  - Do not fabricate missing evidence.
  - If evidence is missing for a required historical claim that affects the current release gate, re-run the relevant check now instead of blindly changing the checkbox.

- [x] **M4 — Re-run Gate C after remediation.**
  - Verify canonical `/products/*` pages and legacy redirects.
  - Verify metadata, canonical, OpenGraph URL, Organization schema base, sitemap, and robots are coherent.
  - Verify default production artifacts do not emit localhost or the secondary `.ir` host as canonical SEO output.
  - Verify sitemap contains canonical product URLs only and excludes legacy product namespaces.
  - Verify representative initial HTML still contains H1/main content and no main-content CSR bailout.

- [x] **M5 — Run the complete Frontend Architecture V1 release gate.**
  - Run deterministic validation.
  - Build and run production standalone output.
  - Run representative production browser checks.
  - Run the Independent Review Gate.
  - Repair all BLOCKING findings, then revalidate/re-review.
  - Issue final PASS only after every release blocker is closed.

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification

### Deterministic
- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run build`
- [x] `git diff --check`

### SEO / routing
- [x] Default production canonical host is `https://joyafleet.com`.
- [x] `/products` and all product detail routes self-canonicalize under `/products/*`.
- [x] Representative `/platform/*` and `/product/*` requests permanently redirect to `/products/*`.
- [x] Sitemap contains canonical `/products/*` entries and no legacy product namespace entries.
- [x] Robots references the primary-host sitemap.
- [x] Representative metadata/OG/schema output contains no localhost URL.
- [x] Repository production defaults do not emit `.ir` as the canonical SEO host.
- [x] `docs/seo/indexability-policy.md` matches implemented route behavior.

### Animation / browser
- [x] Standard AOS CSS is actually loaded by the production application.
- [x] Representative authored `data-aos` elements visibly animate in a real production browser run.
- [x] AOS content remains visible under `prefers-reduced-motion`.
- [x] Motion stateful interactions remain functional.
- [x] GSAP video/pointer behavior required by current product code remains functional.
- [x] No task-caused browser console/runtime error is observed.

### Rendering / release
- [x] Representative Home, Product, Blog, Contact, Security/About routes return expected production HTML.
- [x] Main H1/content remains in initial HTML.
- [x] No main-content CSR bailout is introduced.
- [x] No broken local asset is introduced.
- [x] Standalone output starts successfully with expected static/public assets.
- [x] Remaining Client boundaries are technically justified.

### Workflow integrity
- [x] Phase task statuses/milestones/review fields are internally consistent with evidence.
- [x] ROADMAP and PROJECT_STATE match the actual release state.
- [x] No task is marked PASS/DONE using evidence that was not actually verified.

## Acceptance criteria

- [x] Canonical-host configuration is coherent with the documented `.com` primary host.
- [x] SEO policy documentation matches the implemented `/products/*` architecture.
- [x] Phase 14 animation policy is executable in production, not only documented.
- [x] Required production browser checks pass.
- [x] Workflow state is internally coherent and evidence-based.
- [x] Gate C passes after remediation.
- [x] Frontend Architecture V1 = PASS.
- [x] Backend B1 remains unstarted until that PASS.

## Execution state

- Current milestone: `M5 — complete`
- Last update: `Deterministic validation, fresh standalone checks, production browser checks, Gate C, and independent review all passed.`
- Status note: `Frontend Architecture V1 is PASS; stop at the frontend boundary and do not start Backend B1 automatically.`

Update this section in place; do not append routine activity logs.

## Decision log

| Decision | Evidence / reason | Impact |
|---|---|---|
| Reopen Phase 16 instead of creating a new architecture phase | Phase 16 explicitly allows minimal corrections for verified release blockers. | Keeps the roadmap stable while making the final gate evidence-based. |
| Keep `.com` as the primary SEO host | Explicit product decision supersedes the previous `.ir` decision. | Production defaults, canonical, sitemap, robots and schema must agree; `.ir` redirects at the deployment edge. |
| Keep AOS as the intended authored global reveal system pending remediation | Phase 14 chose AOS and retained widespread `data-aos` markup; the defect is missing runtime CSS wiring, not proven need for a new animation system. | Repair the existing policy before considering architectural change. |
| Do not add a browser-test dependency without explicit approval | Built-in browser is the approved first verification path; prior browser-host limitations were environmental. | Phase 16 blocks rather than silently installing Playwright/Cypress. |

## Validation evidence

| Check | Result | Evidence / note |
|---|---|---|
| Remediation-start Git HEAD | PASS | `a12dcac437c6deab3eb5436a68bbc5ceb679c443` (recorded before release-gate state advancement). |
| Canonical host/config repair | PASS | Superseded by the explicit `.com` primary-host decision; final current-host validation is recorded below. |
| SEO/indexability policy repair | PASS | Policy now names `/products/*` canonical and both historical namespaces as permanent redirect sources. |
| AOS runtime/browser verification | PASS | Production browser observed 72 authored AOS elements with off-screen opacity/transform states, then revealed `aos-animate` state after scrolling; reduced-motion run left page content visible without AOS attributes; no console errors. |
| Workflow-state reconciliation | PASS | Phase 4/5 statuses changed only where complete milestones/final reports and PASS evidence existed; duplicate Phase 9 NOT_RUN review removed; Phase 15 completed execution state aligned with its recorded validation/review. |
| Gate C recheck | PASS | Superseded by the explicit `.com` primary-host decision; final current-host validation is recorded below. |
| Full deterministic validation | PASS | `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` passed again after the `.com` primary-host decision. |
| Production standalone verification | PASS | Fresh standalone output returned `.com` canonical/OpenGraph/Organization schema URLs for `/`, `/products`, a product detail, and `/blog`; sitemap and robots used `.com` with no `.ir` or localhost URL. |
| `.com` primary-host update | PASS | `.env.example`, Docker, Compose, README, metadata fallback, SEO policy, sitemap/robots/schema inheritance, PROJECT_STATE and release evidence all align; `.ir` deployment-edge redirect requirement is documented. |

## Review gate

- Review status: `PASS`
- Review baseline: remediation-start Git HEAD
- Reviewer: `Fresh contract-and-diff review after the `.com` primary-host validation.`
- Blocking findings: `0`
- Non-blocking findings: `Existing external visual dependencies remain intentionally documented where no approved local replacement exists.`
- Remediation: `No release-blocker remediation required after review.`
- Re-review result: `PASS — `.com` primary-host policy, canonical products, AOS runtime, workflow state, rendering, and focused Client boundaries are coherent with the Phase 16 contract.`

## Final report

Fill only after the remediation release gate reaches `DONE` or `BLOCKED`.

- Outcome: Reopened Frontend Architecture V1 gate passed after correcting canonical-host defaults, SEO policy, executable AOS reveal behavior, and evidence-backed workflow state.
- Changed: Default production SEO configuration now uses `.com`; canonical policy documents `/products/*` plus both legacy redirect namespaces; the AOS stylesheet and reduced-motion visibility fallback are global; stale phase state was reconciled only where recorded evidence supported it.
- Architecture: Server-first public pages retain focused Client islands for stateful selectors, forms/modals, navigation, authored Motion transitions, AOS initialization, and GSAP video/pointer behavior.
- Verification: Final typecheck, lint, production build, diff check, standalone routing/HTML matrix, Gate C, production browser AOS/reduced-motion/Motion/GSAP/nav checks, and independent review passed.
- Deviations: No new browser-test dependency was installed; the built-in browser supplied production interaction evidence.
- Remaining risks: Intentional external visual providers remain runtime dependencies until approved local assets are supplied.
- Next: Stop at the frontend boundary. Backend B1 remains TODO and requires an explicit user start.

## Primary-host decision update

- Decision: The explicit product decision makes `https://joyafleet.com` the canonical SEO host and `https://joyafleet.ir` the secondary, deployment-edge redirect host.
- Scope: Metadata fallback, production defaults, documentation, canonical/OpenGraph/schema/sitemap/robots output, and release evidence were updated without changing `/products/*` or legacy route architecture.
- Validation: Current-host deterministic and standalone production verification is recorded in this task's Validation evidence after completion of the update.
