# JoyaFleet route and indexability policy

Date: 2026-09-05

## Canonical-host decision

`https://joyafleet.com` is the primary SEO host, based on the explicit product decision. `https://joyafleet.ir` remains an operating secondary domain but must issue a single-hop permanent redirect to the equivalent `.com` URL at the deployment edge. It must not serve competing indexable copies.

Domain-level host redirects are controlled outside this repository. Deployment configuration must preserve the path and query string while redirecting `.ir` requests to `.com`; the application deliberately does not implement a host-based redirect workaround.

The primary host is the only host emitted by canonical tags, Open Graph URLs, robots sitemap declarations, and sitemap entries.

## Route policy

| Route class | Public | Index / follow | Canonical | Sitemap | Crawl policy |
| --- | --- | --- | --- | --- | --- |
| `/` | yes | index, follow | self on `.com` | include | allow |
| `/about`, `/contact`, `/solutions`, `/security`, `/our-apps` | yes | index, follow | self on `.com` | include | allow |
| `/products` and known `/products/*` modules | yes | index, follow | self on `.com` | include | allow |
| `/platform` and known `/platform/*` modules | transitional public endpoint | redirect permanently to matching `/products` URL | destination only | exclude | allow until redirect is observed |
| `/product` and known `/product/*` modules | transitional public endpoint | redirect permanently to matching `/products` URL | destination only | exclude | allow until redirect is observed |
| Unknown `/platform/*` and `/product/*` values | no | noindex through a real 404 | none | exclude | allow so the 404 can be crawled |
| `/blog` while no published CMS post exists | yes | noindex, follow | self on `.com` | exclude | allow |
| `/blog/[slug]` until CMS is connected | no | noindex through a real 404 | none | exclude | allow |
| Published CMS blog routes (future) | yes | index, follow when published | self on `.com` | include | allow |
| `/updates` and published `/updates/[slug]` | yes | index, follow | self on `.com` | include published URLs only | allow |
| Unknown `/updates/[slug]` | no | noindex through a real 404 | none | exclude | allow |
| Admin, CMS, Visual Editor, preview, drafts, revisions (future) | implementation-specific | noindex, nofollow | none or internal self | exclude | do not use `robots.txt` as the sole noindex control |
| API/auth endpoints (future) | not landing pages | not indexed | n/a | exclude | endpoint-specific |
| Unmatched routes | no | noindex through a real 404 | none | exclude | allow |

## Implementation rules

* Tracking query parameters never create canonicals; the route's primary path is canonical.
* A `noindex` page must remain crawlable unless access itself must be restricted. Google cannot see a robots directive on a URL blocked by `robots.txt`.
* Sitemap entries must be absolute primary-host URLs, return 200, be canonical and indexable, and use meaningful `lastModified` values only.
* A permanent redirect is the chosen method for the deprecated `/platform/*` and `/product/*` families and the secondary `.ir` host. Do not make duplicate routes indexable.
* No hreflang will be emitted until genuinely equivalent localized pages exist.
