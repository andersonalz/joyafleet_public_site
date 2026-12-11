# SEO phase 5 — Live validation

## Result

Validated the public site with Chrome and Lighthouse 13.8.0. PageSpeed Insights returned HTTP 403. The Lighthouse mobile median home LCP meets the 2.5 s target. Performance, blocking time and some demo interactions remain open.

## Browser checks

- Loaded visible images by scrolling and decoding on all 24 sitemap URLs at 1440×900/DPR 1 and 390×844/DPR 2. Each viewport passed 66 image instances, of which 13 were lazy. One Fleet image initially exceeded the exploratory deadline; both final viewport sweeps passed.
- Tested 55 selector/tab/FAQ states, all seven product image dialogs, flight scheduling next/previous, Blog categories and search, all four article copy/bookmark controls and all five release copy controls. Retested the 11 homepage states in mobile and opened, toggled and closed the navigation UI.
- Tested the Contact inquiry choices and required fields without submitting Contact or Newsletter. Tested the Our Apps screen switch, aircraft filter controls and an example flight details sheet. The month arrows did not change the month, aircraft filters did not change the visible three-card list in the test, and the Flight Scheduling New Schedule button produced no visible action. These findings are in public demos.
- No authenticated operational workflows or backend submissions were exercised. Site code and deployment were not changed during validation.

## Lighthouse

Three runs per Home device, reported as medians for each metric. One run per device for other pages. These are local-machine lab runs against the public URLs using Lighthouse defaults for each preset. Raw JSON is attached to the chat.

| Page | Device | Performance | LCP (s) | TBT (ms) | CLS | Transfer (bytes) |
|---|---|---:|---:|---:|---:|---:|
| Home | Mobile | 67 | 1.684 | 5130 | 0 | 1,027,049 |
| Home | Desktop | 68 | 0.929 | 1098 | 0 | 1,059,572 |
| Products | Mobile | 69 | 1.421 | 3037 | 0 | 1,014,721 |
| Products | Desktop | 68 | 0.365 | 1251 | 0 | 1,154,057 |
| Operations Dispatch | Mobile | 67 | 1.661 | 3727 | 0 | 1,369,489 |
| Operations Dispatch | Desktop | 66 | 0.997 | 1141 | 0.008 | 1,478,577 |
| Reporting & Analytics | Mobile | 70 | 1.324 | 2446 | 0 | 1,055,968 |
| Reporting & Analytics | Desktop | 72 | 0.845 | 749 | 0 | 1,166,778 |

The original PageSpeed report lists home scores of 96/96 and LCP 2.7 s mobile and 1.2 s desktop. There are no matching historical Lighthouse runs for the four pages. Historical PageSpeed and current Lighthouse results are displayed as separately sourced comparisons, not a controlled regression test.

One mobile Home Lighthouse run estimated 72 KiB unused JS, 13,919 bytes legacy JS in a downloaded framework bundle, and 175 ms render-blocking CSS. The legacy finding is distinct from the undownloaded nomodule script noted in phase 4. In that run the longest task was 4,935 ms and unattributed. Reported main-thread results need confirmation on an independent runner before assigning that task to the site.

## Follow-up — Homepage TBT attribution

Lighthouse 13.8.0 with fresh Microsoft Edge profiles and extensions disabled, on the same Windows host. Raw traces distinguish elapsed task duration from CPU time on the renderer thread. The three online mobile simulated runs gave a median TBT of 4,340 ms. Their longest renderer tasks took 992–1,143 ms wall time and only 0.281–0.472 ms of thread CPU. The compositor stalled concurrently and GPU-process tasks occupied much of the same interval. The longest interval was not attributed to a page script. About and example.com were controls. The online homepage also measured 211 ms TBT in a single run using applied DevTools throttling.

Local variants used a separate clean checkout snapshot of `2a270cc` and the same Next.js 16.4.5 dependency lock. The trials were not deployed.

| Variant | Median simulated TBT (3 runs) | Applied DevTools TBT (1 run) |
|---|---:|---:|
| Before | 4,003 ms | 102 ms |
| Deferred lower layout | 4,151 ms | 95 ms |
| Hero without glow filters | 3,646 ms | 200 ms |

Deferred layout reduced the largest layout pass from 666 to 414 dirty objects but renderer CPU for that pass changed only from 103 to 102 ms in the simulated traces. Removing Hero glow had inconsistent effects across throttling methods. Both experimental changes were reverted. No application or deployment change was retained. Production build and lint succeeded for the experimental builds.

On the identical online URL, three more simulated runs with Edge launched with `--disable-gpu` gave 98, 188, and 338 ms TBT (median 188 ms), against 4,266–4,812 ms with the default graphics configuration. This controlled the browser rendering path without a site change. It strongly implicates GPU/compositor wait in the anomalous lab result, while the exact GPU/driver mechanism and behavior on separate hardware remain unverified.
