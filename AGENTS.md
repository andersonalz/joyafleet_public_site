<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

JoyaFleet Agent Rules
Sources of truth
- AGENTS.md: stable repository-wide rules.
- PROJECT_STATE.md: durable current state, execution mode, and handoff.
- ROADMAP.md: phase order, dependencies, status, and gates.
- tasks/<phase>/task.md: execution contract, progress state, decisions, validation evidence, and final report for that phase.
Do not create plan.md, report.md, audit.md, notes.md, evidence.md, or summary.md unless the active task explicitly requires a separate product artifact.
The active task.md is the single task-specific source of truth.
Context loading
At task start, read only:
1. AGENTS.md
2. PROJECT_STATE.md
3. the relevant entry in ROADMAP.md
4. the active task's task.md
5. source/configuration files required for that task
Do not load every task or documentation file by default.
When the active task depends on Next.js framework behavior, also read the relevant local Next.js documentation required by the managed rules above.
Ignore for ordinary discovery:
- .next/
- node_modules/
- .migration-backup/
- .migration-backup-pages-router/
- *.log
- *.tsbuildinfo
Exception: when a task touches Next.js APIs, routing, rendering, metadata, Server/Client Components, configuration, or other framework behavior, read the relevant guide under node_modules/next/dist/docs/ as required by the Next.js-managed rules above. Do not scan the rest of node_modules/.
Read docs/seo/* only for work involving:
- SEO
- indexing
- canonical URLs
- sitemap
- robots
- structured data
- rendering/indexability
- SEO verification
Project architecture constraints
- Next.js 16.4.5
- React 19
- App Router
- Node.js 22
- npm
- output: "standalone" is required.
- CMS must not be reintroduced unless a future product decision explicitly requires it.
- Server-first does not require per-request SSR; Static/SSG is correct when complete HTML is generated.
- Use Client Components only for real state, events, browser APIs, client-only lifecycle, portals, or necessary animation.
- Main public content should be present in server-generated or prerendered initial HTML.
- Route metadata remains server-generated.
- Do not move a route to Dynamic rendering without a real request-time requirement.
- The final product namespace is /products/*.
- Legacy /platform/* and /product/* will later become permanent redirects to /products/*.
- Navbar taxonomy target is Products.
- Handle images page-by-page in their dedicated later phase.
- Contact and Newsletter backends are deferred until Frontend Architecture V1 passes.
Execution lifecycle
Start
At task start:
1. Verify prerequisites.
2. Inspect the current implementation.
3. Fill the verified Baseline section in the active task.md.
4. Set the task to IN_PROGRESS.
5. Update PROJECT_STATE.md.
6. Set the current milestone.
Do not rely on assumptions from old reports when the repository can be inspected directly.
During work
- Execute milestones in order.
- Keep changes inside the declared scope.
- Validate meaningful milestones.
- Repair task-caused failures before continuing.
- Record only durable implementation or architectural decisions.
- Do not perform unrelated cleanup.
- Do not create speculative abstractions for possible future use.
- Prefer the smallest change that satisfies the task outcome and acceptance criteria.
State updates
Update the active task.md only when something materially changes:
- task starts
- milestone changes
- durable decision is made
- implementation direction changes because of evidence
- blocker occurs
- validation completes
- task completes
Do not turn task files into chronological activity logs.
Do not store tool narration, full terminal output, private reasoning, failed experiment history, or repetitive progress messages.
Blocked
If the task cannot be completed safely within its current constraints:
1. Set the task to BLOCKED.
2. Record the blocker.
3. Record supporting evidence.
4. State exactly what is required to unblock it.
5. Update PROJECT_STATE.md.
6. Stop.
Do not invent a workaround or silently expand scope.
Completion
A task is not complete immediately after implementation validation.
Only after milestones, acceptance criteria, required validation, and the Independent Review Gate pass:
1. Finish all implementation milestones.
2. Run all validation required by the active task.
3. Run the Independent Review Gate against the complete phase diff.
4. Fix all BLOCKING findings within the current task scope.
5. Re-run relevant validation after fixes.
6. Re-run the Independent Review Gate until BLOCKING findings are zero.
7. Set the task to DONE.
8. Complete the Final report in the same task.md.
9. Update the phase to DONE in ROADMAP.md.
10. Update PROJECT_STATE.md.
11. Mark the next eligible phase READY.
If PROJECT_STATE.md has Mode: AUTO_CONTINUE and no mandatory stop condition applies, immediately start the next eligible task.
Otherwise stop.
Autonomous roadmap execution
The repository may operate in automatic phase-continuation mode.
Read the execution mode from PROJECT_STATE.md.
If:
Mode: AUTO_CONTINUE
Auto-advance: true
then after successfully completing a task:
1. Mark the current task DONE.
2. Complete its Final report.
3. Update ROADMAP.md.
4. Update PROJECT_STATE.md.
5. Determine the next task whose dependencies are satisfied.
6. Mark that task READY.
7. Immediately begin that task.
8. Change it to IN_PROGRESS.
9. Fill its verified baseline.
10. Continue executing its milestones.
Do not require another user prompt between successful phases.
Continue this loop:
read state
→ execute active task
→ validate
→ independent review
→ repair blocking findings
→ revalidate / re-review
→ mark DONE
→ update task / roadmap / project state
→ start next eligible task
Mandatory stop conditions
Automatic execution MUST stop when any of the following occurs:
- the active task becomes BLOCKED;
- required validation fails and cannot be safely repaired within the task scope;
- an acceptance criterion cannot be verified;
- continuing requires a user/product decision;
- continuing requires unavailable credentials, secrets, external access, or approved assets;
- the next task would require expanding scope beyond the roadmap;
- the configured Stop after task in PROJECT_STATE.md has completed.
When stopping:
1. Do not start another task.
2. Update the current task.md.
3. Update PROJECT_STATE.md.
4. Update ROADMAP.md if appropriate.
5. Report the exact blocker or stop reason and what is required next.
Gate behavior
A roadmap gate must pass before dependent tasks start.
Do not bypass:
- Gate A
- Gate C
- Frontend Architecture V1 release gate
If a gate fails, stop automatic progression until it passes.
Task isolation
Even in automatic mode, finish and validate one task before starting the next.
Never mix two phase implementations in one unvalidated change set.
Prefer one validated commit per completed phase when Git operations are permitted.
State persistence
At the completion of every task, persist enough state so a new Codex session can resume without conversation history.
Update:
- PROJECT_STATE.md
- ROADMAP.md
- the completed task's task.md
Do not create additional progress or report files.
Automatic execution boundary
If PROJECT_STATE.md contains:
Stop after: phase-16-release-gate
then completing Phase 16 ends automatic frontend execution.
Do not automatically begin Backend B1.
Backend execution requires a new explicit start condition.
Failed-attempt recovery
A failed edit, rejected patch, reverted extraction, or rolled-back experiment is not a blocker by itself.
If an implementation attempt fails but the repository has been restored to a safe state and a defensible next action still exists:
1. Keep the task and milestone IN_PROGRESS.
2. Do not end the turn with only a progress summary.
3. Inspect why the attempt failed.
4. Reduce the change size or choose a safer implementation path.
5. Execute the next concrete repository action in the same continuation when possible.
6. Validate that smaller step.
7. Continue the milestone.
Preferred recovery pattern:
failed large edit
→ restore safe tree
→ inspect failure
→ split into smaller change
→ apply first small change
→ validate
→ continue
Do not classify ordinary unfinished implementation as BLOCKED.
Do not request the user to send "continue", "keep going", or another continuation message merely because:
- a patch was too large;
- an extraction attempt was reverted;
- a milestone still has implementation work;
- the next code change is known;
- a validation step still needs to run;
- the task remains safely resumable.
Progress-only turn prohibition
While AUTO_CONTINUE is active, a continuation turn must not intentionally end with only narration when executable task work remains.
If the current milestone is incomplete and at least one safe, in-scope action is available, perform a concrete action using the repository tools before ending the turn.
Examples of concrete actions:
- inspect the exact component boundary required for the next edit;
- apply a smaller source change;
- create or update the required component;
- run targeted typecheck/lint/build/tests;
- inspect the resulting diff;
- run required runtime or HTML verification;
- repair a task-caused failure.
A progress summary may accompany concrete work, but must not replace it.
Real blocker definition
A task may be marked BLOCKED only when continued progress genuinely depends on something unavailable or undecidable within the repository/task contract, such as:
- a required product or architectural decision that cannot be derived from existing sources of truth;
- unavailable credentials or secrets;
- required external access that is not available;
- a required approved asset that is missing;
- an acceptance criterion that cannot be satisfied or verified in the available environment;
- a repository or roadmap contradiction that cannot be resolved from source-of-truth files;
- no defensible implementation path remaining within the declared scope.
When none of these conditions apply, keep working.
Continuation recovery after rollback
After restoring the tree from an incomplete attempt:
- verify the tree is safe;
- record only durable state if needed;
- immediately choose the next smaller implementation action;
- do not repeatedly emit unchanged milestone status.
Repeated status-only messages are not progress and must not be used as a substitute for execution.
Independent Review Gate
Every implementation phase from the currently active phase onward must pass an independent review before it may become DONE.
Tasks already completed before this rule was introduced remain completed unless a later roadmap gate discovers a regression that requires reopening them.
Review objective
Review the implementation as a verifier, not as the implementer.
The review must compare the complete phase diff against:
- AGENTS.md
- the active task's Outcome
- Scope
- Non-goals
- Constraints
- Verification requirements
- Acceptance criteria
- the verified phase baseline
When possible, use a dedicated review mechanism, separate reviewer/subagent, or fresh review context.
If no separate reviewer is available, perform a distinct review pass after implementation validation: re-read the task contract and inspect the full diff from the phase baseline without relying on the implementation narrative.
Required review coverage
Check for:
- incomplete implementation;
- unmet acceptance criteria;
- regressions;
- accidental scope expansion;
- overwritten intentional user work;
- incorrect Server/Client boundaries;
- rendering or SEO regressions;
- broken or unverified interaction;
- unintended Dynamic rendering;
- unnecessary abstractions;
- dead or duplicate code introduced by the task;
- incorrect route, metadata, canonical, sitemap, or structured-data behavior when applicable;
- inaccurate task, roadmap, or project-state claims;
- validation that was claimed but not actually demonstrated.
Finding severity
Classify review findings as:
- BLOCKING
- NON_BLOCKING
- NONE
A BLOCKING finding is any issue that violates the task outcome, constraints, acceptance criteria, required validation, repository rules, or creates a task-caused regression.
A NON_BLOCKING finding is a real residual risk or improvement that does not violate completion criteria and does not need to expand the current task.
Repair loop
If any BLOCKING finding exists:
1. Do not mark the task DONE.
2. Repair the finding within the current task scope.
3. Run the relevant deterministic validation again.
4. Re-run the independent review.
5. Repeat until BLOCKING findings are zero or the task reaches a mandatory stop condition.
Interaction verification
Source inspection and generated HTML do not prove interactive behavior.
When an acceptance criterion requires interactive behavior:
- prefer real production browser interaction;
- an existing executable component/integration/E2E test may be accepted when it exercises the required behavior;
- source inspection may support the review but is not sufficient by itself to claim the interaction passed.
If required interaction cannot be executed or otherwise verified with an accepted executable test, do not claim PASS. Record the limitation and follow the task's blocked/stop rules.
Task file review state
The active task.md must contain a concise Review gate section before its Final report.
If the section does not exist, add it in place using this structure:
## Review gate

- Review status: `NOT_RUN`
- Review baseline:
- Reviewer:
- Blocking findings:
- Non-blocking findings:
- Remediation:
- Re-review result:
Do not create a separate review report file.
At completion, the minimum acceptable state is:
Review status: PASS
Blocking findings: 0
Record only concise evidence. Do not paste full review transcripts or tool narration.
Automatic continuation requirement
Automatic progression to the next task is allowed only after:
Implementation: COMPLETE
Required validation: PASS
Independent review: PASS
Blocking findings: 0
A successful implementation report alone is not sufficient to advance the roadmap.
Final report format
Each completed task report contains only:
- Outcome
- Changed
- Architecture
- Verification
- Deviations
- Remaining risks
- Next
Do not include tool narration, long logs, or a repetition of the task specification.
Validation policy
For production implementation phases, final validation must include at least:
- npm run typecheck
- npm run lint
- npm run build
- git diff --check
Also run any route, runtime, browser, HTML, SEO, interaction, or deployment checks required by the active task.
Do not mark a task DONE until its acceptance criteria and required validation pass.
If a failure is caused by the active task, repair it before completion.
If a failure is pre-existing or outside scope, document it accurately instead of silently expanding the task.
Git and change discipline
Preserve intentional existing user work.
Before modifying an already-changed file:
- inspect its current diff;
- understand whether it belongs to prior completed work;
- avoid overwriting unrelated changes.
Do not perform unrelated cleanup or speculative refactors during a task.
Do not commit generated artifacts such as:
- .next/
- node_modules/
- *.log
- *.tsbuildinfo
When repository workflow permits, prefer one validated commit per completed phase.
Change separation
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
Definition of task success
A phase is complete only when:
- the intended outcome is achieved;
- all acceptance criteria are satisfied;
- required validation passes;
- the Independent Review Gate passes;
- BLOCKING review findings are zero;
- the active task.md is updated;
- ROADMAP.md is updated;
- PROJECT_STATE.md is updated.
Then either continue automatically according to PROJECT_STATE.md or stop on the configured boundary/condition.
Deployment maintenance
- Keep deploy.md current whenever deployment configuration, prerequisites, verification, or rollback changes. Update deploy.sh in the same change when the workflow changes.
