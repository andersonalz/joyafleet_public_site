# SEO phase 3 — Responsive homepage images

## Outcome

- Pre-encoded responsive WebP candidates for the decorative Hero, Reports screenshot and transparent brand logo. Hero uses eager loading and high fetch priority. Reports stays lazy. The other homepage workflow image sizes now follow the same column dimensions.
- The product listing and Reporting page also use the WebP Reports source through their existing responsive image components.
- The supplied logo is a raster PNG. Transparent WebP preserves the existing artwork without fabricating a vector master.

## Verification

Chrome Resource Timing transfer bytes, including HTML, on local production standalone before and after the edit. Cache disabled, mobile 390×844/DPR 2 and desktop 1440×900/DPR 1, same procedure through the Reports section. Each column represents one run.

| Metric (bytes) | Desktop before | Desktop after | Mobile before | Mobile after |
|---|---:|---:|---:|---:|
| Total transfer | 2,974,557 | 1,153,596 | 2,879,767 | 1,020,879 |
| Image transfer | 1,901,686 | 73,804 | 1,901,686 | 41,252 |
| Hero | 1,705,500 | 51,770 | 1,705,500 | 18,546 |
| Reports | 129,935 | 17,642 | 129,935 | 12,628 |
| Logo | 66,251 | 4,392 | 66,251 | 10,078 |

Desktop selected 1536px Hero and 768px Reports. Mobile selected 828px Hero and 640px Reports. Browser verified image dimensions, loaded sources, high priority and lazy attributes, no horizontal overflow in the inspected viewport, and interaction with the Scheduling tab. Production build and lint passed.

## Review gate

Reviewed the image markup, candidate selection and byte counts in the production build. These results cover the default homepage through Reports, with no tab changes during measurement. Public deployment and PageSpeed verification remain pending.
