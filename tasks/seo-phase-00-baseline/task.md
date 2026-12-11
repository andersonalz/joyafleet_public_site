# SEO phase 0 — Baseline

- Status: browser baseline captured; Lighthouse comparison pending.
- Test date: 2026-12-11 (Asia/Tehran).
- Live: https://joyafleet.com. Local: existing Next.js 16.3.3 standalone build dated 2026-12-10, served separately on port 3100. Port 3000 was in development mode.
- Method: Chrome, browser cache disabled, one navigation per combination, no CPU/network throttling. Desktop 1440×900 DPR 1; mobile 390×844 DPR 2. Buffered LCP and long tasks sampled after load with a 1.4-second observation window. These are exploratory lab values, not PageSpeed scores or field data.

## Browser baseline

| Page | Live desktop / mobile LCP (ms) | Standalone desktop / mobile LCP (ms) |
|---|---:|---:|
| Home | 380 / 264 | 196 / 484 |
| Product listing | 308 / 272 | 392 / 468 |
| Operations Dispatch | 292 / 348 | 768 / 140 |
| Reporting & Analytics | 308 / 236 | 1384 / 220 |

Live used /platform paths; standalone used /products paths. Home LCP element was an image in all four runs. One long task was recorded on live Dispatch in both profiles, live Reporting desktop, and standalone Reporting mobile.

Home Resource Timing totals in bytes, excluding HTML:

| Category | Live desktop | Live mobile | Local desktop | Local mobile |
|---|---:|---:|---:|---:|
| Images | 92,742 | 39,334 | 1,771,751 | 1,771,751 |
| Fonts | 713,084 | 713,084 | 713,084 | 713,084 |
| JavaScript | 339,361 | 276,594 | 252,545 | 212,442 |
| CSS | 20,861 | 20,861 | 23,066 | 23,066 |
| Other | 156,067 | 138,973 | 61,691 | 26,009 |

Resource Timing did not expose nonzero transfer bytes for the live cross-origin video. Its HTTP 206 response reported a 10,426,874-byte object (Content-Range total), not measured bytes consumed during the run. The standalone home does not include that video. The standalone Hero response at w=1080 accounted for 1,705,500 transfer bytes in a follow-up check.

## Open items

- PageSpeed Insights returned HTTP 403. The Lighthouse CLI package was unavailable from the permitted local npm cache. Obtain fresh Lighthouse reports for both environments before treating the LCP acceptance target, unused/legacy JS, render blocking or non-composited animation counts as verified.
- The public /fa route did not expose Persian content in the prior comparison, and local /fa returned 404. Persian URL remains pending.
- Meet Our Engineering Team points to /contact?intent=demo in both environments. Proposed destination /about#engineering-team requires the team section or a confirmed existing destination.
- Prior response checks found 15 sitemap URLs on live with zero blog posts, versus 24 on local development with four blog posts.
