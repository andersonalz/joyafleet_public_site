# SEO phase 4 — Homepage JavaScript, CSS, and motion

## Outcome

- Removed Motion from the homepage Hero and workflow switcher. The Hero heading is visible without client animation. Workflow entry uses CSS.
- Replaced the shared AOS dependency and stylesheet with a small IntersectionObserver and CSS covering the reveal variants used by the site. Above-the-fold content stays visible on hydration and reduced-motion users skip the reveal.
- Kept the Hero network drawing but removed its continuous SVG animations, including 37 stroke-dashoffset animations. New reveal keyframes animate only opacity and transform.
- Disabled automatic Navbar route prefetching on the homepage. Navigation still works on demand.
- Kept the shared CSS stylesheet cacheable and made it smaller. Chrome identified one blocking stylesheet and zero blocking scripts in both builds. Next.js emits a framework-owned nomodule fallback and Chrome downloaded it zero times in both builds.

## Verification

Chrome DevTools protocol, localhost standalone production, cache disabled. Three loads per device and build, sampled 1.5 seconds after load. Desktop 1440×900; mobile 390×844, DPR 2, 4× CPU slowdown. No network throttling. Coverage only counts runs in this window; its source offsets are uncompressed and differ from network transfer bytes.

| Metric | Desktop before | Desktop after | Mobile before | Mobile after |
|---|---:|---:|---:|---:|
| JS transfer bytes | 258,981 | 211,707 | 218,929 | 211,707 |
| CSS transfer bytes | 23,085 | 20,617 | 23,085 | 20,617 |
| Median unused JS source units | 422,179 | 354,040 | 298,852 | 354,672 |
| Long Tasks per run | 1 / 0 / 0 | 0 / 0 / 0 | 2 / 4 / 2 | 1 / 1 / 2 |
| Maximum Long Task over three runs (ms) | 59 | none | 132 | 106 |
| Continuous Hero SVG animations | 43 | 0 | 43 | 0 |

Mobile transferred less JS but had higher uncovered source in the initial window, so the results do not establish removal of the report's 77 KiB of unused JavaScript. First Contentful Paint entries were missing in multiple after runs; no timing claim is made for render-blocking CSS. Long Task counts improved but mobile still has long tasks and the historical task was not attributed to a specific script.

## Review gate

- Production build including TypeScript, lint and whitespace check passed.
- Chrome verified desktop and mobile menus, workflow selection using the keyboard, reveal on scroll, and no workflow animation under reduced motion.
- Live deployment and Lighthouse/PageSpeed verification remain pending.
