# Future Software refinement results

**Complete: implementation, production build, shader, 63 responsive cases, 24 behavior checks, 42 Lighthouse runs, and final raw HTTP/SEO validation.**

The existing multi-page site has been refined in place. The main changes restore the intended typography, establish readable paper/ink colors, put a restrained vgpu material beside the hero copy, replace invented visual telemetry with useful content, and correct the site's canonical identity and discovery files.

Work is local and uncommitted. Nothing has been deployed, pushed, submitted to Search Console, or changed in a hosting/DNS account. The deployed site was audited as a baseline; the new implementation has been exercised through a local production build. These are distinct environments.

## 1. Files changed

| Area | Files and purpose |
| --- | --- |
| Visual system and shared layout | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/layout/site-header.tsx`, `site-footer.tsx`, `src/components/ui/button.tsx`, `section-heading.tsx` |
| Home and page content | `src/components/home/*`, the nine public `src/app/**/page.tsx` files, `src/components/ui/media-placeholder.tsx`, and `src/components/visuals/system-flow-diagram.client.tsx` |
| Shader | New `src/components/visuals/hero-field/` renderer, lifecycle component, pointer/quality helpers, four WGSL modules, styles, and types; existing `dither-field.client.tsx` becomes a server adapter; `public/visuals/printed-signal.webp`; `scripts/render-field.mjs` |
| Removed synthetic telemetry | `src/components/visuals/craft-probe.client.tsx` removed |
| Company and SEO | `src/content/company.ts`, new `src/content/site-pages.ts`, `src/lib/metadata.ts`, `src/components/seo/page-structured-data.tsx`, `src/app/robots.ts`, `sitemap.ts`, `llms.txt/route.ts`, and `not-found.tsx` |
| Brand and dates | `src/app/favicon.ico`, `icon.png`, `apple-icon.png`, `public/brand/*`, `scripts/generate-brand-assets.mjs`, and `src/components/ui/current-year.client.tsx` |
| Contact | `src/components/contact/contact-form.client.tsx`, contact page configuration, and truthful privacy/accessibility copy |
| Configuration and tooling | `next.config.ts`, `package.json`, `package-lock.json`, `.gitignore`, audit scripts, `docs/`, and `README.md` with project setup, configuration, assets, and reproducible audit instructions |

Pre-existing changes to `work_refine.md`, `skills-lock.json`, and local skill/editor folders were preserved. They are not presented as implementation deliverables.

## 2. Design and contrast improvements

The largest visual defect was a Tailwind v4 ambiguity: `text-[var(--text-xl)]` was interpreted as color rather than font size, leaving intended headings at 16px. Explicit `text-[length:var(--text-xl)]` utilities restore the hierarchy.

The hero now has a reserved graphic region and a stable reading surface. Header and controls use opaque surfaces; small text uses explicit colors. Work media is captioned as workflow illustration, with no invented live trips or metrics. The approach and About sections are calm, server-rendered reading content. The case study retains the confirmed sister-company relationship and production use; unsupported offline-survival promises were removed.

| Local visual evidence | Before | Latest capture |
| --- | --- | --- |
| Home, desktop 1440×900 | [Baseline](../.audit/refine/baseline-local/home/1440x900.png) | [Refined](../.audit/refine/final-local/home/1440x900.png) |
| Home, mobile 390×844 | [Baseline](../.audit/refine/baseline-local/home/390x844.png) | [Refined](../.audit/refine/final-local/home/390x844.png) |

These screenshots are ignored local audit artifacts, not deployed assets. The final capture set includes the completed targeted checks.

The [local before/after gallery](../.audit/refine/index.html) compares all nine routes at seven viewport sizes, including full-page captures at 1440px and 390px. This ignored audit artifact is available in the current workspace.

## 3. Color system

CSS defines the palette in OKLCH, with the following sRGB equivalents. Rust and ultramarine are limited to selected states, small details, and material seams.

| Role | Color |
| --- | --- |
| Paper / ink | `#f5f2eb` / `#211f1c` |
| Secondary / muted text | `#514b43` / `#625c52` |
| Surface / subtle surface | `#eae5da` / `#efebe2` |
| Essential boundary | `#8c8273` |
| Text rust / deep rust / soft rust | `#a13b26` / `#713328` / `#f0d4c8` |
| Graphic vermilion / ultramarine focus | `#b64b30` / `#394da8` |
| Secondary text on ink | `#d2cabe` |

The exact recorded ratios below come from `.audit/refine/contrast-tokens.json`.

| Foreground / background | Ratio | Minimum | Result |
| --- | ---: | ---: | --- |
| Ink / paper | 14.70:1 | 4.5:1 | Pass |
| Secondary / paper | 7.71:1 | 4.5:1 | Pass |
| Muted / paper | 5.92:1 | 4.5:1 | Pass |
| Muted / surface | 5.27:1 | 4.5:1 | Pass |
| Muted / subtle surface | 5.56:1 | 4.5:1 | Pass |
| Rust / paper | 5.93:1 | 4.5:1 | Pass |
| Deep rust / soft rust | 6.78:1 | 4.5:1 | Pass |
| Ultramarine focus / paper | 6.71:1 | 3:1 | Pass |
| Essential boundary / paper | 3.38:1 | 3:1 | Pass |
| Secondary light text / ink | 10.12:1 | 4.5:1 | Pass |

Dark panels use a paper focus outline. The footer's static print is limited to 8% opacity; even its darkest composited area retains approximately 5.07:1 for muted text. Text itself is not faded with opacity.

## 4. Shader and vgpu architecture

The hero uses vgpu 0.5.0 as progressive enhancement. Four WGSL modules separate continuous field/domain warp, derivative-based relief, ordered dithering, and final palette/edge composition. Bayer 4×4 and 8×8 were explored; the selected lattice is 8×8, anchored to CSS pixel coordinates. Six base tones carry rare rust and ultramarine seams. The threshold does not animate and there is no per-frame random noise.

Pointer target, current position, and velocity live outside React. A spring with mass 1, stiffness 100, and damping 10 produces field compression and a directional wake. Fine-pointer hover is gated; touch movement does not drive the field or prevent scrolling. The hero has a visible pause/play control.

All four WGSL modules passed validation: `.audit/refine/shader/wgsl-validation.json`.

The final local production-server shader review passed. Over 67.832 seconds it submitted 2,024 frames at 29.84 fps, with no runtime errors; captures at 0, 24, and 68 seconds showed continuous deformation and stable print marks. Pause, keyboard resume, pointer continuity, hidden/offscreen suspension, emulated-touch scrolling, DPR caps, and navigation disposal passed. A hidden interval of 18.696 seconds produced zero new GPU submissions. Full methods and limits are in [refinement-shader.md](refinement-shader.md), with raw evidence in `.audit/refine/shader/browser-results.json`.

## 5. Shader fallback behavior

Server HTML reserves the graphic dimensions and presents a static print before hydration. If WebGPU is missing, initialization fails, or the device is lost, the static composition remains available. Reduced motion avoids animated initialization and preserves the print. Footer and proof graphics are static server-rendered decoration and create no GPU render loop.

The fallback uses a fixed pixel scale and cropping to avoid resampling the Bayer lattice. It is decorative; important information remains HTML. Missing WebGPU, an unavailable adapter, and initial reduced motion all produced the static material with zero GPU devices, submissions, or runtime errors. Reduced motion also avoided fetching the renderer chunk.

## 6. Performance and adaptive quality

The renderer and vgpu/WGSL code load through a dynamic import after the visible hero can initialize during browser idle time. Content does not wait for GPU setup. Frame and pointer updates do not set React state. The homepage explicitly preloads the static material poster as a high-priority image, addressing the discovery delay identified in the first Lighthouse trial; secondary pages do not add this preload.

| Tier | DPR ceiling | Detail | Selection |
| --- | ---: | ---: | --- |
| High | 1.5 | 1.00 | Larger fine-pointer targets |
| Medium | 1.0 | 0.75 | Coarse pointers, small graphics, or a measured downgrade |
| Low | 0.75 | 0.35 | A further sustained performance downgrade |
| Static | None | Still print | Reduced motion or unavailable/failed GPU |

The material targets 30 rendered frames per second. Three seconds below 24 fps justifies one downgrade; interruption gaps reset the sample. Rendering is stopped when paused, hidden, or offscreen. Observers, listeners, frame requests, error subscriptions, and GPU resources have cleanup paths.

The final observed frame interval had a 33.3 ms median, 34.3 ms p95, and 48.9 ms p99. Policy checks confirmed that capped 30 fps rendering does not trigger a downgrade, sustained 20 fps does, and the spring settles. The current production renderer chunk, `0sjv0xe2_flci.js`, measures 148,230 bytes before compression / 48,570 bytes with Node zlib's default gzip settings; the poster is 21,166 bytes. These are local artifact sizes, not a measured production CDN transfer.

The baseline browser frame sample is retained in `.audit/refine/baseline-shader-timing.json`. It measured browser animation-frame cadence, not isolated GPU cost. No speedup factor is asserted from incomparable samples; no physical-device battery or thermal result is claimed.

## 7. SEO work

All nine public routes remain real Next.js routes. A central page inventory supplies unique titles, descriptions, canonical URLs, and discovery entries. Contextual links connect services, production proof, the case study, capabilities, About, and Contact. Important content is server-rendered, with one H1 per page.

No meta-keyword stuffing, thin landing pages, fake credentials, ratings, clients, metrics, or crawler-only copy were added. The intent map and supporting evidence are in [seo-refinement.md](seo-refinement.md).

## 8. Metadata and canonical identity

`src/content/company.ts` owns `https://www.futuresoftware.ai`. The Metadata API supplies the base URL, title template, route metadata, self-referencing canonicals, Open Graph/Twitter data, and optional Google verification. Viewport metadata declares the paper theme color and light color scheme.

The completed raw audit found correct metadata on all nine routes. Next's root URL normalization may omit the final slash; this is equivalent to the sitemap's slash-terminated homepage URL.

## 9. Structured data

The homepage includes Organization and WebSite JSON-LD. Deeper pages include BreadcrumbList; the transportation case study also includes CreativeWork. Data is server-rendered and safely serializes `<` characters. The fixed founding year is 2026.

Unknown email, address, phone, NAICS, UEI, CAGE, certifications, and social accounts are omitted. Publication dates and ratings are not invented. Raw JSON parsing and expected schema types passed; Google's public Rich Results Test remains a deployment follow-up.

## 10. Robots policy

`robots.ts` retains `User-agent: *` with `Allow: /` and points to the canonical sitemap. Googlebot, Googlebot-Image, Bingbot, OAI-SearchBot, and PerplexityBot are not blocked by this policy. The existing training-crawler policy was not changed.

## 11. llms.txt and sitemap

`/llms.txt` is a static text response generated from the same public page registry, with concise company facts, capabilities, and page explanations. It supplements semantic HTML; it is not treated as an official indexing mechanism.

The generated sitemap contains exactly the nine indexable canonical pages. It excludes utility routes and aliases and does not fabricate `lastModified` values. Both endpoints passed the raw response checks.

## 12. Favicon design

Three internal pixel marks were rendered and visually reviewed at 16, 32, 48, 128, and 512px. The selected forward aperture retains its enclosure and diagonal opening at 16px. The alternative register looked too much like a letter; the signal became a generic slash.

The ICO contains individually rasterized 16, 32, 48, 128, and 256px frames. `icon.png` and the public organization logo are 512px; the Apple icon is 180px. Review files: `.audit/refine/brand/`. Generator: `node scripts/generate-brand-assets.mjs`.

## 13. Open Graph and Twitter cards

Two static 1200×630 cards cover the company and Future Transportation case study. They use readable type, paper/ink contrast, deterministic dither, limited accent color, and meaningful metadata alt text. Both were visually inspected and passed availability/dimension checks. There is no runtime image-generation dependency for social previews.

## 14. Copyright and historical dates

The isolated CurrentYear component preserves the server-rendered initial year during hydration, then reads the visitor's current year. It handles a page remaining open across the year boundary. Marketing pages remain statically generated.

EST. 2024, unsupported coordinate/probe text, and the unverified privacy update date were removed. Founding year 2026 remains fixed. A browser clock set to 2027 before hydration displayed © 2027 from the static 2026 build with zero runtime/hydration errors; EST. 2026 remained fixed. Evidence: `.audit/refine/final-enhancement/summary.json`.

## 15. Accessibility, contact, and interaction

Changes include a skip link, focusable main target, readable focus states on light and dark surfaces, native modal mobile navigation, Escape dismissal, focus wrapping/return, active links, descriptive labels, autocomplete, inline validation, and live status messages. The system diagram uses real buttons with selected state and an announced detail region. Decorative canvas is hidden from assistive technology.

The contact form no longer logs details or fabricates success. It prepares an email draft only when a destination is configured. Without JavaScript, its disabled fieldset prevents native GET submission from placing inquiry data in a URL. The unverified one-business-day response promise was removed. Privacy and accessibility pages now reflect whether contact is configured; privacy copy distinguishes handing a draft to an email application from sending it. Unsupported offline durability claims found during review were replaced with confirmed connected-workflow language.

The first Lighthouse trial also exposed accessible-name mismatches despite an overall accessibility score of 100. The menu's visible label is available to assistive technology, and the shader control now uses its visible “Pause motion” / “Play motion” text as its accessible name.

The recorded screenshot/axe matrix at `.audit/refine/final-local/summary.json` covers nine pages × seven viewports, with zero recorded axe violations and no recorded horizontal overflow. After the initial matrix, 21 affected-page recaptures and a later 28-case pass verified the subsequent shader, contact, label, and preload refinements. The final aggregate remains 63 unique route/viewport cases; repeat captures are not counted as new coverage. Viewports: 1440×900, 1280×800, 1024×768, 768×1024, 430×932, 390×844, and 360×800. Separate no-JavaScript checks passed for server-rendered home content/navigation and the disabled contact controls.

| Recorded browser checks | Result | Evidence |
| --- | --- | --- |
| 10 navigation/contact checks: containment and wrapping in both Tab directions; Escape/focus/scroll restoration; route and breakpoint closure; empty/malformed/valid inquiry states; input sizing; high-DPR overflow | All passed | `.audit/refine/final-interactions/summary.json` |
| 3 progressive-enhancement checks: no-JavaScript home/navigation, disabled contact submission, and error-free 2027 copyright hydration | All passed | `.audit/refine/final-enhancement/summary.json` |
| 2 focus checks: skip link targets main and dark-panel CTA has a contrasting visible outline | Both passed | `.audit/refine/final-interactions/focus-checks.json` |
| 9 control checks: eight system-layer selections across mobile/desktop and an open-menu audit including experimental label matching | All passed | `.audit/refine/final-interactions/controls-checks.json` |

The completed audit contains 24 passing behavior checks, summarized in `.audit/refine/qa-summary.json`. The latest 28-case recapture covers home, contact, privacy, and accessibility at all seven viewports. Both menu symbols use decorative SVGs, with zero label-matching violations in the open menu after the final fix. The earlier failed focus and label checks were corrected and repeated successfully.

## 16. Redirect and deployed-domain behavior

The local production-build audit passed ten host/path/query cases. Explicit apex and old Vercel aliases return permanent 308 redirects to www while preserving deep paths and queries. Canonical, preview, localhost, and non-matching hosts are not indiscriminately redirected.

The live baseline has HTTPS apex → HTTPS www, but HTTP apex still takes two hops through HTTPS apex. The old Vercel hostname still serves the old duplicate deployment until the new configuration is deployed. Redirects performed at Cloudflare/Vercel before Next.js must be changed at that provider to consolidate HTTP apex directly onto HTTPS www.

Browser and tested search-crawler user-agent requests received 200 from the live canonical site. A default Python user agent received 403. These observations do not establish verified crawler-IP access or justify globally weakening bot protection.

## 17. Lighthouse results

Completed **42 production-server runs**: seven routes × mobile/desktop × three runs, with no failed runs. Each cell is the median for that category. Accessibility, Best Practices, and SEO scored 100 in every run; every desktop performance run also scored 100.

Environment: Node 22.20.0, Next 16.3.5, React 19.2.8, Lighthouse 13.4.1, Chrome 152.0.7977.84. These are the final build after the poster-preload and control-label fixes. Baseline results have one run per route/profile and are retained separately.

| Route | Mobile P / A / BP / SEO | Desktop P / A / BP / SEO | Runs per profile |
| --- | --- | --- | ---: |
| `/` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3 |
| `/services` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3 |
| `/work` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3 |
| `/work/future-transportation` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3 |
| `/capabilities` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3 |
| `/about` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3 |
| `/contact` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 3 |

Homepage mobile performance improved from baseline 63 to a median of 98. Other baseline mobile routes scored 98. The case-study final mobile runs were 97, 100, and 99; Contact ran 100, 98, and 100. The table reports medians, without substituting the highest sample.

The earlier diagnostic home trial (94, 98, 98) identified delayed poster discovery and accessible-name mismatches. Those were corrected before the final matrix. The poster now passes HTML discovery, high-priority, and eager-loading checks; the label findings are gone.

The remaining mobile performance deductions concern simulated LCP and CSS/framework JavaScript loading. Lighthouse still estimates unused React/Next/vgpu runtime code for an individual page load. The main-thread results below are healthy, but the measured performance scores are not uniformly 100. Cacheable shared stylesheets were retained: the installed Next.js `inlineCss` option is experimental, applies globally, and duplicates styles in SSR and the RSC payload. No user-agent detection or scoring-specific shader suppression was introduced.

Raw JSON/HTML and medians: `.audit/refine/lighthouse/final/`. Earlier evidence: `lighthouse/baseline/` and `lighthouse/final-first-pass/`. Reproduce with `node scripts/audit-lighthouse.mjs final http://127.0.0.1:3000 3`, then `node scripts/summarize-audits.mjs final`.

## 18. Core Web Vitals and lab proxies

Median lab measurements from the same three runs per route/profile:

| Route | Mobile LCP | Mobile TBT | Desktop LCP | Desktop TBT | CLS, both profiles |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 2.48s | 12ms | 0.53s | 0ms | 0 / 0 |
| `/services` | 2.41s | 11.5ms | 0.53s | 0ms | 0 / 0 |
| `/work` | 2.42s | 14ms | 0.54s | 0ms | 0 / 0 |
| `/work/future-transportation` | 1.99s | 19ms | 0.54s | 0ms | 0 / 0 |
| `/capabilities` | 2.42s | 17.5ms | 0.53s | 0ms | 0 / 0 |
| `/about` | 2.42s | 18.5ms | 0.45s | 0ms | 0 / 0 |
| `/contact` | 1.90s | 26.5ms | 0.54s | 0ms | 0 / 0 |

Home mobile LCP changed from 3.45s to 2.48s, and total blocking time from 2,090ms to 12ms. All 42 runs recorded zero CLS. Baseline and final layouts differ because the refinement restored the intended typography and separated the graphic from the reading surface; these are page-level comparisons.

No production field INP or 75th-percentile Core Web Vitals result is claimed. Those require traffic measurement after deployment. Browser lab tests also do not establish physical-device battery or thermal behavior.

## 19. Build, typecheck, dependencies, and security

| Check | Recorded result |
| --- | --- |
| Production build | Final Next 16.3.5 production build passed and serves the frozen implementation on port 3000 |
| TypeScript | `npm run typecheck` passed against the final source; the production build also completed its TypeScript check |
| Lint | No lint script/configuration exists; no lint pass is claimed |
| WGSL | Four modules passed required validation with no diagnostics |
| Brand generation | Passed using the patched Sharp binary |
| Raw SEO/HTTP audit | Refreshed against the final build: nine routes, six assets, ten host cases, robots/sitemap/llms/404/security all passed; reproduce with `python3 scripts/audit-seo.py http://127.0.0.1:3000` |
| Image optimizer | Valid public PNG optimized successfully; unconfigured external AVIF URL rejected with 400 |
| Dependency audit | Zero reported vulnerabilities; Next 16.3.5, Sharp 0.35.4, libheif 1.23.2 |

Next was updated within the existing 16.3 patch line to remove the audited affected dependency versions. The original findings concerned Windows-hosted Next servers and AVIF/libheif processing; this report does not claim that the existing deployment was exploitable.

Headers now include `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a limited CSP for plugin objects, base URLs, and framing. The CSP does not add an untested script restriction that could break Next.js or GPU initialization. No secrets were added to client bundles.

## 20. Remaining work and owner configuration

Local implementation and verification are complete. Mobile performance medians range from 98 to 100; the report does not claim a perfect score on every route. Field Core Web Vitals and physical-device thermal/battery behavior have not been measured.

**Explicitly user-deferred contact setup:** the owner said they will handle contact delivery later. To enable the implemented email-draft handoff, set `CONTACT_EMAIL` to the confirmed public inbox in `.env.local` or the deployment environment, then rebuild; this page is static. That adds a direct email link and prepares a `mailto:` draft for the visitor to send in their own email application. It does not create a server-side email service. Provider-backed automatic delivery and its spam/error handling remain separate deferred work.

**After owner-controlled deployment:**

1. Confirm www canonicals, sitemap/robots, social images, icons, 404, and old-host path-preserving redirects on the live deployment.
2. Make the provider's HTTP apex rule redirect directly to HTTPS www to remove the existing extra hop.
3. Verify a Search Console Domain property through DNS. For URL-prefix verification instead, set `GOOGLE_SITE_VERIFICATION` before building.
4. Submit `https://www.futuresoftware.ai/sitemap.xml`, inspect the important URLs, request indexing where appropriate, and run Rich Results Test.
5. Review verified search-crawler access and production Core Web Vitals when data is available.

No publication, commit, push, DNS change, provider configuration change, or indexing submission is part of the completed local edits. Source details, before/after reasoning, and audit context are in [refinement-audit.md](refinement-audit.md), [seo-refinement.md](seo-refinement.md), [refinement-shader.md](refinement-shader.md), and [refinement-environment.json](refinement-environment.json).
