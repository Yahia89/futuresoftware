# SEO, discovery, and brand refinement

The canonical origin is `https://www.futuresoftware.ai`. Company facts and alternate hosts are owned by `src/content/company.ts`; page intent and descriptions live in `src/content/site-pages.ts`. All nine public pages share that registry for canonical metadata, sitemap, and `/llms.txt`.

## Audit and changes

| Before | After | Why |
| --- | --- | --- |
| Metadata base, robots, and sitemap pointed to `futuresoftware.dev` | One canonical origin, route-specific canonical and social URLs | Give crawlers consistent page identity |
| Route descriptions existed but social previews inherited generic data and no image | Unique titles/descriptions and complete OG/Twitter metadata on all public pages | Preview the page a visitor is actually sharing |
| No structured data in source or baseline rendered head | Server-rendered Organization and WebSite on home; breadcrumbs on deeper routes; CreativeWork on the case study | Make real company facts and site hierarchy explicit |
| Sitemap assigned the build date to every page | Canonical URL inventory without an invented modification date | Do not misrepresent editorial freshness |
| `/llms.txt` returned 404 | A static text route generated from the public content registry | Supplement semantic HTML with concise discovery guidance |
| Default favicon | A 7 by 7 forward aperture, individually rasterized at small sizes | Keep an authored, readable mark at 16px |
| Footer said EST. 2024 and included unsupported coordinates/probe version text | Minnesota, EST. 2026; isolated hydration-safe current copyright year | Preserve truthful history and keep presentation dates current |
| Small footer links used opacity | Explicit muted/ink states | Predictable contrast and clearer interaction |
| Unknown procurement identifiers advertised in config | Empty typed optional fields | Publish credentials only when verified |
| Duplicate content on the old Vercel hostname | Explicit 308 host redirects preserving path and query | Consolidate public aliases after deployment |

The footer print is limited to 8% opacity: with the selected paper/ink palette, the worst-case composited background retains approximately 5.07:1 contrast for muted text. This is graphic opacity, not text opacity.

## Page intent map

| Page | Primary intent | Supporting visible topics |
| --- | --- | --- |
| Home | Custom software development in Minnesota | Web, mobile, operational systems, production proof |
| Services | Software development services | Product development, iOS/Android, web apps, APIs, modernization |
| Work | Software projects and case studies | Shipped systems and operational experience |
| Future Transportation | NEMT transportation software case study | Dispatch, scheduling, trip management, driver mobile workflows |
| Capabilities | Software engineering capabilities | Delivery models, integration, support for prime contractors |
| About | Minnesota software studio | Formation in 2026, sister-company origins, engineering approach |
| Contact | Start a software project | Requirements, current systems, delivery conversations |

No meta keywords, thin landing pages, ratings, invented metrics, or crawler-only copy were added. Unknown email, street address, telephone, NAICS, UEI, CAGE, social profiles, and certifications are omitted from JSON-LD. The case study uses CreativeWork without invented publication/modified dates.

## Brand files

Run `node scripts/generate-brand-assets.mjs` to regenerate the committed static assets. The script uses Sharp, which is installed with Next.js.

Three variants were rendered and reviewed at 16, 32, 48, 128, and 512px. The selected forward aperture preserves its enclosure and diagonal opening at 16px; the register variant read too much like a letter, and the signal variant became a generic slash. The review sheet and each size are under `.audit/refine/brand/`.

The ICO contains 16, 32, 48, 128, and 256px frames. `app/icon.png` is 512px, `app/apple-icon.png` is 180px, and the public organization logo is 512px. Separate 1200 by 630 static social cards serve the company and case study. Their ordered dither is deterministic and the image URLs have meaningful alt text in metadata.

## Robots and edge behavior

The existing `User-agent: * / Allow: /` policy is preserved, with the canonical sitemap URL. It permits Googlebot, Googlebot-Image, Bingbot, OAI-SearchBot, and PerplexityBot. The site's training-crawler policy was not changed.

Live requests before implementation confirmed:

- HTTPS apex redirects 308 to HTTPS www, preserving `/work` and query parameters.
- HTTP apex takes two hops: HTTP apex → HTTPS apex → HTTPS www.
- HTTPS www serves 200.
- The old Vercel hostname serves duplicate 200 pages; its HTTP variant redirects only to its own HTTPS host.
- Requests using Googlebot, Bingbot, OAI-SearchBot, and PerplexityBot user-agent strings received 200. This does not establish access from the crawlers' verified IP ranges. Python's default user agent received a Cloudflare 403, while normal browser and the tested search-crawler user agents succeeded.

Repository redirects cover only the explicit apex and old Vercel hostnames. Preview hosts and localhost remain available for testing. The edge provider controls redirects that happen before Next.js; change the HTTP apex rule there to point directly to HTTPS www to eliminate that existing extra hop. Do not globally weaken bot/firewall protection.

## Security and deployment handoff

The dependency audit identified affected packages in the original lockfile: Next 16.3.1 and Sharp 0.35.3. Next is now pinned to the compatible 16.3.5 patch, which requires Sharp 0.35.4. The installed Sharp binary reports libheif 1.23.2. `npm audit --json` now reports zero vulnerabilities; package versions and the audit response are saved under `.audit/refine/`. TypeScript and brand generation pass with these versions.

The upstream findings are [Windows-hosted Next.js remote code execution](https://github.com/vercel/next.js/security/advisories/GHSA-p293-qw3h-jr36), [Next.js AVIF image optimization](https://github.com/vercel/next.js/security/advisories/GHSA-2xp9-vwfh-vxw4), and [Sharp's libheif dependency](https://github.com/lovell/sharp/security/advisories/GHSA-rgj7-g3m4-5g8c). This fixes the affected dependency versions; it does not assert that the existing site was exploitable. This checkout has no untrusted image upload path, and its current local host is macOS, so a Windows exploit was not reproduced. The strongest applicable checks are the installed patched binaries, clean advisory audit, normal image generation, and full production runtime checks.

Next configuration adds `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a Permissions-Policy disabling unused camera, microphone, and geolocation APIs. A limited CSP disables plugin objects and restricts base URLs and framing. It deliberately does not add an untested script policy that could block Next.js inline scripts or the shader.

Set `GOOGLE_SITE_VERIFICATION` if using a URL-prefix Search Console property. For a Domain property, complete DNS verification in Search Console. After deploying, submit the canonical sitemap, inspect the core URLs, and run Rich Results Test against the public deployment. No provider configuration, DNS, deployment, or indexing submission is performed by this source change.

The owner explicitly deferred contact delivery and the public email address. The form therefore makes its current preparation-only behavior clear; no email address was invented for structured data. Configuring contact delivery is a deferred owner task.

## Final production-build verification

The final Next 16.3.5 production build was served locally at port 3000. `python3 .audit/refine/check-seo.py http://localhost:3000` passed with zero failures. Full data is in `.audit/refine/seo-final.json`, and the nine unexecuted HTML responses are saved in `.audit/refine/raw-html/`.

| Check | Result |
| --- | --- |
| Nine public routes | All 200; one H1 each; all titles and descriptions unique |
| Raw HTML | Company text, headings, links, metadata, and JSON-LD already present before JavaScript |
| Canonical and Open Graph URLs | Correct www host and route on all nine pages |
| Open Graph and Twitter | Correct public image URLs, meaningful alt text, and large image card metadata |
| Structured data | Valid JSON; home Organization/WebSite, deeper breadcrumbs, case-study CreativeWork |
| Robots | Allow all, correct canonical sitemap declaration, no accidental disallow |
| Sitemap | Exactly the nine canonical public pages, without fabricated dates |
| llms.txt | 200 text/plain, includes every public page |
| Six brand asset requests | All 200; dimensions and ICO frames match the intended files |
| Ten host/path/query checks | Apex and old Vercel return 308 to canonical with path/query preserved; canonical, preview, and non-matching hosts remain accessible |
| Unknown route | Real 404, noindex, one H1, useful return link |
| Security headers | All four configured headers present on every public page |
| Image optimizer legitimate control | Public PNG successfully optimized; nonempty output |
| Image optimizer untrusted remote control | Unconfigured external AVIF URL rejected with 400 |
| Dependency audit | Zero reported vulnerabilities; Next 16.3.5, Sharp 0.35.4, libheif 1.23.2 |

Next normalizes the homepage metadata and root redirect target without a trailing slash; these denote the same root URL as the sitemap's slash-terminated form. The checks compare their equivalent normalized URLs. Rich Results Test and verified crawler-IP access remain public-deployment checks, not claims made from a local server. Final rendered screenshots, axe checks, keyboard checks, and Lighthouse measurements are owned by the main refinement QA report.

## Guidance checked

- [Next.js metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images), alongside the installed Next 16.3.1 metadata, robots, sitemap, app-icons, JSON-LD, and redirect guides.
- [Google Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization).
- [Google favicon requirements](https://developers.google.com/search/docs/appearance/favicon-in-search).
- [OpenAI crawler purposes](https://developers.openai.com/api/docs/bots).
- [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers).
- [llms.txt proposal](https://llmstxt.org/).

Implementation uses the local Emil design engineering and Vercel React skills: small server-first components, specific short feedback transitions, static reading surfaces, and no extra animation dependency. Repository-wide runtime and Lighthouse results are recorded separately in the refinement audit.
