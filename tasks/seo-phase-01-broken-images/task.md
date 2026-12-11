# SEO phase 1 — Broken images

## Outcome

Remove the failing image requests reported for products and the blog. Preserve page structure and use the existing in-page workflow visual where a matching product image is unavailable.

## Baseline and implementation

- The previous two-environment audit reproduced failures on the product listing, Integrations, Reporting & Analytics, Fleet Maintenance, Crew Management & FTL, Operations Dispatch, and Blog. The failed requests were to Unsplash.
- Removed 26 Unsplash references from product and blog source. Reused the local crew planning and dispatch workspace screenshots. Other product sections use their built-in illustrated views. Blog author initials are decorative alongside the existing author name.
- Scope excludes image compression, About, sitemap changes, and deployment.

## Verification

- Typecheck, lint, production build with standalone asset copy, and diff whitespace check passed.
- HTML crawl on local development and standalone production: 24 sitemap URLs, 13 unique image source references in each environment, all local and backed by image responses.
- Local Chrome: no completed broken images or external image elements on the reported product and blog pages. Dispatch Journey Completion selection activated its panel. Blog author initials rendered.
- Persian verification requires a working Persian URL. The public deployment requires the updated build.

## Review gate

- Review baseline: existing working tree and the phase 0 comparison.
- This phase preserves existing local images and enables already implemented fallback visuals for missing product screenshots.
- Runtime coverage: checked affected routes and a Dispatch selector. Full viewport and lazy loading regression checks remain separate from the HTML crawl.
