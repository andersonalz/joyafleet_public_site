# SEO phase 2 — About, sitemap, and legacy redirects

- Status: implemented and verified on a local standalone production build. Deployment remains pending.
- Baseline: Meet linked to Contact. Local sitemap already included blog and release content but duplicated product slugs. Wildcard legacy redirects sent unknown slugs to a second URL before it returned 404.

## Outcome

- Meet links to the existing engineering team section at `/about#engineering-team`.
- Sitemap product entries and permanent redirects share the canonical product slug list. Published blog and release URLs continue to derive from their content lists. New canonical static pages are included through the explicit public route list.
- The legacy product index and known modules redirect in one hop, preserving query parameters. Unknown legacy paths return 404 directly.

## Verification

- Production build, typecheck, lint and whitespace check passed.
- All 24 unique sitemap entries returned 200 with matching canonical URLs. All four blog posts and five releases were present. Legacy URLs were absent.
- All 14 legacy routes returned the expected 308 with the query preserved. Unknown routes in each product namespace returned 404.
- Browser test confirmed the Meet link updates the fragment and scrolls the engineering team heading into view by mouse and keyboard.

## Review gate

- Reviewed the scoped diff against the prior local behavior and the repository indexability policy. No blocking findings in the local build.
- Recheck the public sitemap and legacy routes after deployment.
