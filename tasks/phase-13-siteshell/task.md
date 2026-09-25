# Phase 13 — SiteShell Global Boundary Optimization

## Task contract
- ID: `P13`
- Status: `DONE`
- Depends on: Gate C PASS

### Outcome
Reduce the global SiteShell client boundary and isolate only browser-dependent navigation/background/observer behavior while preserving server-rendered page children.

### Why
Page architecture and routing are stable, so global refactor risk is now controlled.

### Scope
In scope: RootLayout/SiteShell and directly related global client helpers such as Navbar/background/orchestration boundaries.

### Non-goals
Do not remove animation libraries yet, redesign the global background, change page content/routes/images or start backend work.

### Constraints
Preserve Navbar, scroll behavior, video/background behavior and reduced-motion. Keep structural shell markup Server where practical.

### Blocked stop condition
If reduction requires choosing/removing animation systems, defer that library decision to Phase 14.

## Baseline
Fill only verified repository facts before editing.
- Current architecture: `SiteShell` is Server-rendered; `SiteShellRuntime` is one Client island for browser observers/video runtime and `Navbar` remains its focused interactive island.
- Relevant files: `src/components/{SiteShell,SiteShellRuntime,Navbar,VideoBackground,AOSManager,ScrollRevealManager}.tsx` and `src/app/layout.tsx`.
- Current rendering/route behavior: Representative standalone Home, product, Blog detail and Contact responses retain main content, H1, Navbar and video markup without a CSR bailout.
- Existing interaction/client dependencies: Navbar menu/dropdown, scroll reset/reveals, AOS and video/reveal observers require browser APIs and remain Client-side.
- Risks discovered: Remote Unsplash imagery can time out independently of the shell; browser DevTools showed no task-caused runtime exception or hydration error.

## Milestones
- [x] **M1 — Inventory each SiteShell responsibility and browser/runtime dependency.**
- [x] **M2 — Define the smallest server/client partition for shell structure vs islands.**
- [x] **M3 — Refactor SiteShell boundaries without changing visible behavior.**
- [x] **M4 — Verify representative Gate C routes remain HTML-complete and hydration-safe.**

Rule: validate each milestone enough to catch task-caused regressions before continuing.

## Verification
- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run build`
- [x] `git diff --check`
- [x] Navbar desktop/mobile works.
- [x] Background/video/scroll behavior works.
- [x] Representative SEO HTML remains complete.
- [x] No hydration warning or new CSR bailout.

## Acceptance criteria
- [x] Global structural client boundary is materially reduced or the minimum remaining boundary is technically justified.
- [x] Page children remain server/prerender-capable.
- [x] No visual/routing/SEO regression.

## Execution state
- Current milestone: `Complete`
- Last update: `Built-in browser production replay, DevTools inspection and final deterministic validation passed after standalone static/public asset packaging was added.`
- Status note: `Standalone output now contains the required static and public assets; shell browser verification is complete.`

Update this section in place; do not append routine activity logs.

## Decision log
Only durable implementation decisions.

| Decision | Evidence / reason | Impact |
|---|---|---|
| Keep one global runtime island and a separate Navbar island | Scroll reset, AOS, reveal observation and video boundary calculation all need browser APIs; wrapper, skip link and main do not. | `SiteShell` is a Server Component and route children stay server/prerender-capable without behavior redesign. |

## Validation evidence
Summaries only; do not paste full logs.

| Check | Result | Evidence / note |
|---|---|---|
| typecheck, lint, build and diff check | PASS | The Server/Client partition and standalone asset packaging pass deterministic validation. |
| standalone asset packaging | PASS | The postbuild step copies `public` and `.next/static` into the standalone output; production CSS is served instead of 404. |
| representative standalone HTML | PASS | Home, product, Blog detail and Contact retain main/H1/Navbar/video markup with no client-render bailout or localhost URL. |
| browser interaction replay | PASS | Built-in browser verified desktop Products dropdown and navigation, mobile menu/product links, scroll-driven reveal/video runtime, reduced-motion suppression of AOS/reveal/parallax, and hydration-safe fixed navigation. |
| DevTools runtime inspection | PASS | No task-caused console/runtime or hydration error. One non-blocking external Unsplash image timeout was observed. |

## Review gate

- Review status: `PASS`
- Review baseline: `P13 SiteShell boundary refactor from the Gate C completion state.`
- Reviewer: `Fresh post-validation review context with built-in browser and DevTools evidence.`
- Blocking findings: `0`
- Non-blocking findings: `A remote Unsplash image request timed out in the test environment; it is unrelated to the SiteShell boundary and deferred to the image phase.`
- Remediation: `Added postbuild standalone asset packaging after browser evidence found the default standalone output omitted CSS/public assets.`
- Re-review result: `PASS — structural shell is Server-rendered, browser-only work is isolated, and production interactions, rendering and SEO remain intact.`

## Final report
Fill only when `DONE` or `BLOCKED`.

- Outcome: Global shell structural boundary is Server-rendered while required browser runtime remains isolated and verified.
- Changed: Moved browser-only effects into `SiteShellRuntime`; added standalone static/public asset packaging so the production server serves shell CSS and assets.
- Architecture: Server shell wrapper/skip link/main; Client `SiteShellRuntime` for browser APIs; Client Navbar for stateful navigation.
- Verification: typecheck, lint, build, diff check, standalone asset checks, production HTML, desktop/mobile browser interactions, scroll/video, reduced motion and DevTools runtime inspection PASS.
- Deviations: No visual behavior was intentionally changed; the standalone packaging repair was required after production browser evidence exposed missing CSS assets.
- Remaining risks: Remote Unsplash image availability remains an external image-phase concern.
- Next: Phase 14 — Animation architecture.
