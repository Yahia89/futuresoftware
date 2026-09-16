Yes. I did the web research first, including the new domain, Google’s current guidance, agent-crawler guidance, Next.js metadata behavior, and `vgpu`.

One important finding: **my exact-domain search did not surface `futuresoftware.ai` yet**, which is consistent with a brand-new domain, and my external crawler could not reliably fetch the live DOM. So I’m not going to pretend I performed a pixel-perfect live audit from here. I would make Astra do that directly with the real browser against both localhost and production. This also means getting Search Console, canonicalization, sitemap, redirects, and crawler accessibility correct is a priority.

A few choices in the prompt below are based on current official guidance. Google explicitly ignores `meta keywords`, so we should build a strong **keyword/content map** rather than keyword-stuffing a hidden tag. ([Google for Developers][1]) Next.js supports file-based favicon, Open Graph/Twitter images, robots, sitemap, and route-level Metadata APIs. ([Next.js][2]) Google recommends Organization structured data with truthful name, legal name, logo, URL, address/contact details when applicable, and even NAICS when applicable. ([Google for Developers][3])

For agent discovery, OpenAI specifically says **OAI-SearchBot must not be blocked** for content to be discoverable and cited in ChatGPT search; Perplexity likewise documents that `PerplexityBot` follows `robots.txt`. ([OpenAI Help Center][4]) I’d also add `/llms.txt`, but treat it correctly: it is a useful, increasingly adopted **proposal**, not a replacement for semantic HTML, sitemap, robots, or normal SEO. ([llms-txt][5])

And `vgpu` is a good choice here: it’s a small, composable WebGPU library maintained by Vercel, designed for browsers and coding agents, with examples covering fullscreen shaders, fluid simulation, radiance cascades, WebGPU/Three interop, and adaptive-quality rendering. ([Vgpu][6])

One adjustment to your “100% Lighthouse” goal: **tell Astra to target and iterate toward 100/100/100/100, but never fake or game the measurement**. Lighthouse lab scores can vary with environment. More important is also passing real Core Web Vitals: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile. ([web.dev][7])

Here is the prompt I would give Codex Astra.

```text
You are acting as the principal design engineer, frontend architect, WebGPU/shader engineer, accessibility engineer, performance engineer, and technical SEO lead for Future Software LLC.

This is NOT a greenfield project.

The existing production site is:

futuresoftware.ai

The project already exists in Next.js 16.3.1 with Turbopack and already contains a strong editorial design system, real multi-page routing, custom shader/dither work, case-study content, and installed design/animation/shader skills.

Your task is to perform an obsessive production-quality refinement pass.

DO NOT blindly rebuild the website.

DO NOT replace good existing architecture.

DO NOT turn this into a generic SaaS template.

DO NOT remove the experimental visual identity merely to obtain an artificial Lighthouse score.

Instead:

1. inspect the current codebase and deployed site,
2. find every real visual, accessibility, SEO, crawler, metadata, performance, and brand-quality weakness,
3. implement the fixes,
4. improve the site's visual quality substantially,
5. create an exceptional signature shader system using the installed vgpu skills where it materially improves the site,
6. make Future Software look like the kind of company capable of building world-class software,
7. make the site exceptionally understandable to humans, Google, search engines, and modern web agents,
8. test everything before considering the work complete.

==================================================
0. FIRST — READ THE PROJECT AND INSTALLED SKILLS
==================================================

Before modifying ANY code:

Read:

- AGENTS.md and any repository instructions
- package.json
- next.config.*
- tsconfig.json
- app/ and/or src/app/
- global CSS
- existing design tokens
- existing shader/WebGL code
- existing content/config files
- metadata implementation
- robots implementation
- sitemap implementation
- current favicon/icons
- current OG/Twitter assets
- current route architecture
- current responsive behavior
- all installed skills relevant to:
  - design engineering
  - animation
  - accessibility
  - browser testing
  - SEO
  - Next.js
  - performance
  - WebGPU
  - vgpu
  - shaders

The vgpu skills have already been installed.

ACTUALLY READ AND USE THEM.

Also use the installed Emil Kowalski design/animation skills where applicable:

- emil-design-eng
- animate
- review-animations
- improve-animations
- find-animation-opportunities
- animation-vocabulary
- pick-ui-library

Do not simply say you consulted them.

Use their principles in the implementation.

==================================================
1. AUDIT BEFORE IMPLEMENTATION
==================================================

Before changing anything, audit BOTH:

A. localhost
B. production at futuresoftware.ai

Use the available browser/agent-browser tooling.

Capture screenshots for:

- 1440×900
- 1280×800
- 1024×768
- 768×1024
- 430×932
- 390×844
- 360×800

Audit every current public route, including at minimum:

/
 /services
 /work
 /work/future-transportation
 /capabilities
 /about
 /contact

Also inspect:

/robots.txt
/sitemap.xml
/favicon.ico
/llms.txt if one already exists

Inspect the rendered HTML <head>, not just source files.

Check:

- title
- description
- canonical
- robots
- Open Graph
- Twitter metadata
- favicon
- theme-color
- structured data
- server-rendered content
- heading hierarchy

Run a site-wide search for stale years:

2024
2025
2026

Do NOT automatically replace every 2026.

Future Software was actually founded in 2026, so factual historical/founding dates should remain 2026.

The issue is stale CURRENT-year UI such as copyright text.

Search for:

- hardcoded copyright years
- fake "last updated" dates
- old OG image text
- old metadata dates
- stale footer strings
- stale JSON-LD dates

Create a short internal audit before implementation.

Then fix the issues instead of only reporting them.

==================================================
2. DESIGN GOAL
==================================================

Future Software should communicate:

"We build software at an unusually high level of craft."

The website itself should be evidence of that statement.

The design should feel:

- technically exceptional
- highly authored
- editorial
- experimental
- extremely polished
- calm
- intelligent
- tactile
- modern
- trustworthy
- distinctive

It should NOT feel like:

- generic Vercel clone
- AI SaaS template
- Webflow agency
- startup landing-page template
- crypto site
- neon cyberpunk
- "glassmorphism everywhere"
- bento-grid collection
- component library demo
- animation showcase

The site should remain highly usable.

Experimental graphics are accents and environments.

Content remains primary.

==================================================
3. FIX CONTRAST AND VISIBILITY FIRST
==================================================

There are currently elements whose contrast/visibility is too weak.

Perform a complete contrast audit.

Do NOT solve this by making everything pure black and white.

Instead create a deliberate, accessible tonal system.

Use CSS custom properties.

Potential semantic token model:

--bg
--bg-elevated
--surface
--surface-strong

--text
--text-secondary
--text-tertiary

--border
--border-strong

--accent
--accent-soft
--accent-deep

--focus

--dither-0
--dither-1
--dither-2
--dither-3
--dither-4
--dither-accent-a
--dither-accent-b

Audit EVERY use of:

opacity
text-white/*
text-black/*
gray
muted
border opacity

Do not use opacity as a substitute for designing an actual accessible color.

Primary paragraph copy should be effortless to read.

Small metadata must remain visible.

Buttons must have clear states.

Links must be distinguishable.

Focus states must be obvious.

Ensure WCAG contrast requirements at minimum:

- normal text ≥ 4.5:1
- large text ≥ 3:1
- essential UI boundaries/states ≥ 3:1

Aim substantially higher for main body content.

Do not place critical text directly over moving shaders.

If text overlays graphics, create a stable backing surface or sufficient local contrast.

==================================================
4. ADD COLOR — BUT MAKE IT A SCARCE MATERIAL
==================================================

Do NOT "make the website colorful."

Introduce color as a scarce design material.

The existing monochrome/print/dither aesthetic should remain foundational.

Explore a palette approximately in this family:

- warm paper/off-white
- deep near-black ink
- vermilion/rust
- restrained ultramarine

Conceptually:

paper
ink
deep rust
vermilion
soft vermilion

with a small amount of ultramarine used as a counter-color.

Do not blindly use these exact values.

Build the palette in OKLCH or another perceptually sensible color system and test actual contrast.

Color should appear primarily in:

- shader quantization
- selected micro-details
- active navigation
- small project metadata
- intentional divider/registration marks
- occasional interactive states

Do NOT turn every primary button orange.

Do NOT use rainbow gradients.

Do NOT use gradient text.

Do NOT use generic blue-purple SaaS backgrounds.

At a glance, the site may still appear largely monochromatic.

Color should reveal itself through use and interaction.

==================================================
5. SHADER / VGPU SIGNATURE SYSTEM
==================================================

This is one of the highest-priority visual upgrades.

vgpu is installed and its skills are available.

Read the vgpu skill and inspect current vgpu documentation/examples before implementation.

Do not migrate existing working shader code merely because vgpu exists.

FIRST benchmark and understand the current implementation.

Then decide whether:

A. migrate the signature shader to vgpu,
B. build a new vgpu shader while preserving the current implementation as fallback,
or
C. retain current shader architecture if it is measurably superior.

However, I WANT a serious vgpu-based exploration.

The desired visual identity is:

DITHERED COMPUTATIONAL MATERIAL

not:

"cool WebGL background."

Think:

- computational fields
- topographic deformation
- signal propagation
- ordered dithering
- constrained palette
- interference
- mathematical structures
- fluid pressure
- signed-distance geometry
- evolving systems

Do NOT make literal scientific diagrams.

Do NOT make a 3D object for the sake of 3D.

==================================================
6. HERO SHADER DIRECTION
==================================================

Build an extraordinary but restrained hero shader.

Potential rendering pipeline:

continuous scalar/vector field
    ↓
domain warp
    ↓
multi-frequency interaction
    ↓
pointer influence
    ↓
surface derivative / relief shaping
    ↓
palette mapping
    ↓
quantization
    ↓
ordered Bayer dithering
    ↓
edge dissolve / final composite

Use WGSL modules.

Keep shader architecture clean and modular.

Potential files:

components/visuals/hero-field/
  index.tsx
  renderer.ts
  pipeline.ts
  quality.ts
  pointer.ts
  field.wgsl
  relief.wgsl
  dither.wgsl
  composite.wgsl

Exact architecture should follow the installed vgpu skill.

==================================================
7. DITHERING
==================================================

Use actual ordered dithering.

Prefer testing Bayer 4×4 vs 8×8.

Choose whichever looks best at actual display size.

Do not animate the Bayer threshold.

Do not introduce per-frame random pixel noise.

Do not produce shimmering.

Anchor the dither pattern in stable pixel/screen coordinates.

Animate the continuous signal UNDER the quantizer.

The final effect should feel like:

fluid mathematics printed through a digital halftone process.

Use approximately 4–6 quantized tonal/color levels.

Do not output a smooth rainbow shader.

==================================================
8. DEPTH WITHOUT GLOW
==================================================

Give the shader depth through:

- gradient magnitude
- pseudo normals
- ridge weighting
- fwidth/derivative-based shaping
- local contrast
- subtle directional response

Do NOT rely on:

- bloom
- neon
- giant blur
- glowing cursor circles
- glossy chrome
- fake glass spheres
- metallic blobs

The material should feel closer to:

print relief
topographic ink
computational paper
embossed signal

than to:

sci-fi interface.

==================================================
9. POINTER / INTERACTION PHYSICS
==================================================

Pointer response should feel physical.

Never map raw cursor coordinates directly to shader uniforms.

Maintain:

pointerTarget
pointerCurrent
pointerVelocity

Smooth through an appropriate spring/damping model.

Slow pointer motion:

- lightly bends the field

Fast pointer motion:

- introduces a small directional wake

Then it dissipates.

Do not draw an explicit cursor ring.

Do not draw obvious ripple circles.

The field itself should respond.

On touch devices:

- do not interfere with scrolling
- do not track touch continuously during scroll
- use idle composition as the primary experience
- optional tap reaction is acceptable

==================================================
10. IDLE SHADER BEHAVIOR
==================================================

The shader must remain beautiful if the visitor never moves the pointer.

Use several incommensurate low-frequency time functions so no obvious loop is visible.

Avoid repetitive:

left → right → reset

behavior.

The field should evolve slowly and continuously.

Observe it for at least 30–60 seconds during development.

If the loop becomes obvious, fix it.

==================================================
11. VGPU PERFORMANCE / ADAPTIVE QUALITY
==================================================

Study the installed vgpu adaptive-quality guidance/examples.

Build adaptive rendering.

Possible quality tiers:

HIGH
- full field
- higher sample count
- full relief
- DPR capped around 1.5

MEDIUM
- reduced field complexity
- DPR around 1.0
- lower secondary detail

LOW
- simplified field
- reduced effects
- DPR around 0.75 or lower

STATIC
- non-animated fallback

Signals may include:

- navigator.gpu availability
- device characteristics
- measured FPS
- battery status when available
- prefers-reduced-motion
- viewport size

Do not obsessively toggle quality every frame.

Select a sensible tier and only downgrade when justified.

==================================================
12. SHADER MUST NOT HURT LCP
==================================================

The hero shader is progressive enhancement.

The page must render its important content WITHOUT waiting for WebGPU.

Server render:

- hero heading
- hero description
- CTA
- navigation
- layout
- initial background/fallback

Reserve the shader's dimensions before it loads.

No layout shift.

Dynamically split the shader code.

Do not include vgpu/WGSL code in every route's initial client bundle.

Initialize it after critical content is available.

Where sensible:

- lazy dynamic import
- initialize when canvas becomes visible
- defer heavy setup until after critical rendering / browser idle time

Do NOT artificially delay it for several seconds.

The visual should appear quickly, but it must not compete with LCP.

==================================================
13. WEBGPU FALLBACK
==================================================

Feature detect WebGPU.

If navigator.gpu is unavailable or adapter/device creation fails:

- gracefully use the existing WebGL implementation if viable,
or
- render an elegant static/CSS fallback.

Never show:

- blank rectangle
- broken canvas
- loading spinner
- console exception

The fallback must still look deliberately designed.

==================================================
14. STOP GPU WORK WHEN IT IS NOT NEEDED
==================================================

Suspend or throttle rendering when:

- document.visibilityState !== "visible"
- canvas is offscreen
- user prefers reduced motion

Use IntersectionObserver.

Clean up:

- animation frame loops
- device resources
- observers
- resize observers
- event listeners
- render resources

No memory leaks.

==================================================
15. REDUCED MOTION
==================================================

prefers-reduced-motion is mandatory.

Reduced motion should NOT mean:

"remove all design."

Instead:

- freeze macro shader motion
- remove pointer physics
- display a high-quality static dither state
- keep useful opacity/color state transitions
- remove parallax/large positional movement

The site must remain extraordinary with reduced motion enabled.

==================================================
16. DO NOT ANIMATE EVERYTHING
==================================================

Use the Emil Kowalski motion guidance.

Keep long-form content static.

Keep reading calm.

Use approximately 5–8 meaningful interaction moments across the whole website.

Examples:

- hero shader
- navigation state
- button micro-feedback
- work media treatment
- service-row relationship
- one case-study diagram
- final footer visual

Do not make every section fade upward.

Do not animate every heading.

Do not split every sentence into words.

Do not animate body copy while it is being read.

==================================================
17. ROUTE ARCHITECTURE
==================================================

Keep actual Next.js routes.

Do NOT collapse the website into anchor navigation.

Current core routes should remain:

/
 /services
 /work
 /work/future-transportation
 /capabilities
 /about
 /contact

If additional routes are created for SEO, they must contain genuinely useful, unique content.

DO NOT generate thin keyword landing pages.

Potential future service routes may only be created if enough real content exists, such as:

/services/custom-software-development
/services/mobile-app-development
/services/web-application-development
/services/software-modernization

Do not create these solely to repeat keywords.

==================================================
18. TECHNICAL SEO FOUNDATION
==================================================

Create a single authoritative site configuration.

Example concept:

siteConfig = {
  name: "Future Software",
  legalName: "Future Software LLC",
  canonicalOrigin: "https://www.futuresoftware.ai",
  description: "...",
  founded: 2026,
  ...
}

Do NOT duplicate domain strings throughout the application.

Canonical production host is:

www.futuresoftware.ai

Use this consistently in:

- metadataBase
- canonical URLs
- Open Graph URLs
- JSON-LD
- sitemap
- robots sitemap declaration
- social card URLs

==================================================
19. DOMAIN CANONICALIZATION
==================================================

Audit all accessible host variants:

futuresoftware.ai
www.futuresoftware.ai
futuresoftware.vercel.app
http variants

Choose:

https://www.futuresoftware.ai

as canonical unless existing production configuration has a strong reason otherwise.

Ensure alternate hosts permanently redirect to canonical where under our control.

Preserve the path:

/work -> canonical /work

Do not redirect everything to the homepage.

Avoid redirect chains.

Every indexable page should have a self-referencing canonical URL.

Test all redirects.

==================================================
20. OLD VERCEL DOMAIN
==================================================

Check whether futuresoftware.vercel.app remains publicly accessible.

If it serves duplicate content:

prefer a permanent host-level redirect through Vercel configuration.

If that cannot be done safely, ensure every page on that host points canonically to futuresoftware.ai and evaluate middleware/host redirect only if necessary.

Do not leave identical crawlable content across two domains without clear canonical signals.

==================================================
21. NEXT.JS METADATA API
==================================================

Use the Next.js App Router Metadata API correctly.

Do not manually scatter <head> tags throughout components.

Implement:

- metadataBase
- title template
- default description
- Open Graph
- Twitter card
- icons
- alternates.canonical
- robots
- verification where appropriate

Use route-specific metadata for every major route.

==================================================
22. PAGE TITLES
==================================================

Write human, useful, query-relevant page titles.

Suggested intent — improve wording if appropriate:

HOME
Future Software | Custom Software, Web & Mobile Development

SERVICES
Software Development Services | Future Software

WORK
Software Projects & Case Studies | Future Software

FUTURE TRANSPORTATION CASE STUDY
NEMT Transportation Software Case Study | Future Software

CAPABILITIES
Software Engineering Capabilities | Future Software

ABOUT
About Future Software | Minnesota Software Studio

CONTACT
Start a Software Project | Future Software

Do not stuff titles.

Keep them natural.

==================================================
23. META DESCRIPTIONS
==================================================

Every major route needs a unique description.

Descriptions should read like good copy, not keyword lists.

Example homepage direction:

"Future Software is a Minnesota software studio designing and building custom web, mobile, SaaS, and operational software for organizations solving real-world problems."

Improve if needed.

Keep each page unique.

==================================================
24. KEYWORD STRATEGY — IMPORTANT
==================================================

Google does NOT use meta keywords for ranking.

Do not spend effort trying to manipulate <meta name="keywords">.

If the existing site has one, it may remain harmless, but DO NOT treat it as SEO work.

Instead create an internal keyword/intent map and naturally use these concepts in:

- title
- H1
- H2
- visible body copy
- link text
- image alt text where relevant
- case studies
- metadata descriptions

Potential legitimate topics:

Company:
- custom software development
- software development company
- software engineering studio
- Minnesota software development
- software consulting Minnesota
- product engineering

Web:
- web application development
- custom web applications
- Next.js development
- operational dashboards
- internal business software

Mobile:
- mobile app development
- iOS app development
- Android app development
- React Native development
- cross-platform mobile development

Systems:
- API development
- systems integration
- backend development
- cloud architecture
- software modernization
- workflow automation

Transportation case study:
- NEMT software
- transportation operations software
- dispatch software
- trip management software
- driver mobile app
- transportation scheduling software

Use only terms that accurately describe the work.

DO NOT pretend Future Software is an AI company.

DO NOT claim the dispatch product contains AI.

==================================================
25. CONTENT SEO
==================================================

Google and agents need enough actual text to understand what we do.

Do not hide critical business meaning in artwork.

Ensure each page has:

- one clear H1
- meaningful H2 hierarchy
- substantive visible copy
- descriptive internal links

Do not make pages unnecessarily long.

Quality > word count.

Homepage should answer quickly:

- who Future Software is
- what we build
- who we serve
- what makes us different
- proof that we have shipped production software
- how to contact us

==================================================
26. INTERNAL LINKING
==================================================

Create intentional contextual internal links.

Examples:

Homepage Product Engineering → /services

Production proof → /work/future-transportation

Transportation capability reference → case study

Capabilities → relevant Services section

Case study → Contact

About → Work / Contact

Avoid generic:

"click here"

Use meaningful anchor text.

==================================================
27. ORGANIZATION STRUCTURED DATA
==================================================

Add truthful JSON-LD for Future Software LLC.

Use Organization unless a public physical client-facing office has been confirmed and a more appropriate LocalBusiness subtype is truly appropriate.

Potential properties ONLY IF TRUE:

@context
@type
@id
name
legalName
alternateName
url
logo
description
foundingDate: "2026"
email
telephone
address
areaServed
sameAs
naics

DO NOT fabricate:

- address
- phone number
- NAICS
- employee count
- reviews
- ratings
- awards
- founders' credentials
- UEI
- CAGE
- government certifications
- social profiles

If information is unknown, omit it.

Do not create fake AggregateRating structured data.

==================================================
28. WEBSITE + BREADCRUMB STRUCTURED DATA
==================================================

Add appropriate WebSite structured data to the homepage.

Use the preferred site name consistently:

Future Software

Legal name:

Future Software LLC

Add BreadcrumbList structured data where appropriate on deeper pages, especially:

Services
Work
Future Transportation case study
Capabilities
About

Breadcrumbs should represent user hierarchy, not merely echo URL text.

==================================================
29. CASE STUDY STRUCTURED DATA
==================================================

Do NOT force Article schema unless the case study genuinely satisfies it and truthful publication/modified dates are available.

Do not invent publication dates.

If Article/CreativeWork schema is used, ensure every property is truthful.

The case study should visibly make clear:

Future Transportation is a real operating transportation business and the software is being used in production.

Do not fabricate performance statistics.

==================================================
30. SEMANTIC HTML
==================================================

Google and agents must understand the content without running WebGPU.

Use:

<header>
<nav>
<main>
<section>
<article>
<aside> only when semantically correct
<footer>
<address> only for actual contact information

Use proper:

h1
h2
h3
p
ul/ol
dl/dt/dd

The capabilities page in particular should use semantic description structures for machine-readable facts.

Do not use clickable divs.

==================================================
31. AGENT / AI WEB DISCOVERY
==================================================

Treat agent discoverability as a first-class concern.

Important content must:

- exist in server-rendered HTML
- be accessible without canvas
- not require hover
- not require JavaScript to understand
- use semantic headings
- use descriptive links
- use meaningful ARIA labels where applicable

Do not put company facts exclusively in shaders or decorative graphics.

==================================================
32. ROBOTS.TXT
==================================================

Generate robots using Next.js metadata routes unless there is a good reason not to.

Public site should be crawlable.

At minimum:

User-agent: *
Allow: /

Sitemap: https://www.futuresoftware.ai/sitemap.xml

Do not accidentally block:

- Googlebot
- Googlebot-Image
- Bingbot
- OAI-SearchBot
- PerplexityBot

If explicit agent rules are useful, allow:

OAI-SearchBot
PerplexityBot

Do NOT confuse search crawling with model-training policy.

GPTBot controls a different purpose from OAI-SearchBot.

Do not alter the site's training-crawler policy without owner instruction.

==================================================
33. CDN / BOT ACCESS
==================================================

Check whether Vercel firewall/bot protection is blocking legitimate search crawlers.

The page must be fetchable by:

- Googlebot
- common search crawlers
- OAI-SearchBot
- PerplexityBot

Do not weaken security globally.

Only remove accidental bot blocking.

==================================================
34. LLMS.TXT
==================================================

Create:

/llms.txt

Treat this as a useful agent-discovery supplement, not as an official substitute for standard SEO.

Keep it concise.

Suggested structure:

# Future Software

> Future Software LLC is a Minnesota software studio building custom web, mobile, SaaS, operational, and integration software.

Brief truthful context.

## Core pages

- Home
- Services
- Work
- Future Transportation case study
- Capabilities
- About
- Contact

Each entry should include a concise explanation.

## Core capabilities

Explain the business in clear machine-friendly language.

## Important facts

Include only public, truthful business facts.

Do not expose:

- private ownership information
- EIN
- banking information
- personal addresses
- non-public grant details
- private client information

==================================================
35. OPTIONAL AGENT-FRIENDLY CONTENT
==================================================

Do NOT create dozens of duplicate Markdown pages solely for agents.

The semantic HTML should already be excellent.

If the installed agent/SEO skills strongly recommend alternate Markdown representations, evaluate them carefully for:

- duplicate indexing
- maintenance burden
- canonicalization
- usefulness

Implement only if there is a clear benefit.

==================================================
36. OPENAI / AGENT ACCESSIBILITY
==================================================

Interactive elements should have excellent accessibility because agents increasingly use accessibility semantics to interpret interfaces.

Ensure:

- real buttons
- real links
- aria-expanded on expandable nav
- aria-current on active links
- descriptive form labels
- visible input labels
- proper error states
- status role for form success/failure when appropriate
- accessible mobile menu

Do not use ARIA to replace correct HTML.

==================================================
37. SITEMAP
==================================================

Implement dynamic Next.js sitemap generation.

Include every indexable canonical public route.

Use absolute canonical URLs.

Do not include:

- redirects
- old Vercel URLs
- API routes
- non-indexable utility routes
- duplicate versions
- llms.txt

Use lastModified only when it reflects a truthful content modification date.

Do NOT set every page's lastModified to "now" on every request merely to appear fresh.

==================================================
38. SEARCH CONSOLE PREPARATION
==================================================

Prepare the site for Google Search Console.

Support:

metadata.verification.google

through an environment variable such as:

GOOGLE_SITE_VERIFICATION

Do not commit a private verification token into source unnecessarily.

Domain-property DNS verification remains an owner/deployment task.

After deployment, site should be ready for:

- sitemap submission
- URL Inspection
- request indexing
- Rich Results Test

Do NOT implement Google's general Indexing API for ordinary site pages. It is not the normal mechanism for these pages.

==================================================
39. FAVICON — CREATE A REAL BRAND ASSET
==================================================

Audit the current favicon.

If it is weak, generic, invisible, or simply the letter F:

replace it.

Create a favicon that can become a recognizable Future Software micro-mark.

It should derive from the visual language of:

- ordered pixels
- forward movement
- computation
- dither
- precision

Possible conceptual direction:

"dithered forward aperture"

A compact 5×5 or 7×7 geometric pixel mark with a forward/diagonal negative-space gesture.

One small vermilion accent is acceptable.

Do NOT create:

- generic </> icon
- curly braces
- laptop
- gear
- binary digits
- AI sparkle
- gradient circle
- generic FS monogram unless truly exceptional

Design at least 3 internal variants.

Render/test them at:

16×16
32×32
48×48
128×128
512×512

Choose the one that is still recognizable at 16px.

Ship:

favicon.ico
icon.png or app/icon.*
apple-icon.png

Google-facing favicon should be a stable, crawlable square asset at least 48×48.

==================================================
40. OPEN GRAPH + TWITTER / X CARD
==================================================

Create an exceptional social card.

Size:

1200×630

Do not use a generic gradient.

Use:

- Future Software name
- one concise statement
- large readable typography
- restrained dither/computational field
- strong contrast
- limited color
- plenty of breathing room

Possible copy:

Future Software
Software built around the real world.

or a stronger current brand statement.

Do not put:

- tiny paragraph text
- fake metrics
- full nav
- contact info
- excessive decoration

Configure:

openGraph:
- title
- description
- siteName
- url
- type: website
- images

twitter:
- card: summary_large_image
- title
- description
- images

If using Next.js ImageResponse, keep generation reliable and cacheable.

Otherwise use high-quality static assets.

Also create appropriate OG metadata for the Future Transportation case study if practical.

==================================================
41. SOCIAL IMAGE ALT TEXT
==================================================

Provide meaningful alt text for social preview images.

Example:

"Future Software — custom software engineering studio"

Do not stuff keywords.

==================================================
42. SITE NAME / BRAND CONSISTENCY
==================================================

Use exactly:

Future Software

for public brand name.

Use:

Future Software LLC

where legal identity is relevant.

Do not inconsistently alternate between:

FutureSoftware
Future Software Technologies
Future Software AI

unless those are intentionally separate names.

The .ai domain does NOT mean we should call the company an AI company.

==================================================
43. DYNAMIC COPYRIGHT YEAR
==================================================

Remove hard-coded current copyright years.

Use a hydration-safe current-year implementation.

The footer should always produce:

© CURRENT_YEAR Future Software LLC

Do not cause hydration mismatch.

If needed, create a tiny isolated client CurrentYear component using a hydration-safe strategy.

Do NOT change actual historical dates.

For example:

Founding date: 2026

should remain fixed.

Do not dynamically change:

datePublished
foundingDate
case study year

unless the actual data changes.

==================================================
44. SEARCH FOR 2024
==================================================

Run:

rg -n "2024|© 2024|Copyright 2024" .

Review every match.

There should be no stale 2024 copyright or presentation data unless 2024 genuinely refers to an external historical fact.

Repeat for 2025.

==================================================
45. IMAGES
==================================================

Use next/image where appropriate.

Every non-decorative image needs accurate alt text.

Decorative images should use empty alt.

Reserve dimensions.

No layout shift.

Do not preload every image.

Only prioritize actual above-the-fold LCP imagery.

Do not make the shader a giant raster screenshot solely to improve Lighthouse.

==================================================
46. FONTS
==================================================

Audit font loading.

Use next/font where appropriate.

Avoid render-blocking remote font CSS.

Subset fonts.

Use only required weights.

Preload only essential font files.

Avoid four different font families.

Ensure fallback metrics minimize layout shift.

==================================================
47. PERFORMANCE TARGETS
==================================================

Target repeated production Lighthouse:

Performance: 100
Accessibility: 100
Best Practices: 100
SEO: 100

Test mobile AND desktop.

Do not "cheat" Lighthouse by:

- disabling core design for the audit user agent
- serving different content to Lighthouse
- removing meaningful content
- hiding the shader only during audit
- using crawler-specific rendering tricks

If an exact 100 fluctuates because of lab noise, run multiple tests and report the median and the concrete remaining cause.

Continue fixing all actionable findings.

Also target real Core Web Vitals:

LCP ≤ 2.5s
INP ≤ 200ms
CLS ≤ 0.1

Prefer significantly better lab values.

==================================================
48. PERFORMANCE BUDGET
==================================================

Audit initial client JS carefully.

The marketing content should mostly remain React Server Components.

Do not put "use client" at route/layout roots.

Client components should be islands for:

- shader
- mobile menu
- contact form
- genuinely interactive UI

Split the vgpu shader into its own lazy chunk.

No React state per animation frame.

No React state per pointer move.

Use imperative uniforms.

Avoid long initial main-thread tasks.

==================================================
49. CONTACT FORM
==================================================

Audit:

- labels
- autocomplete
- validation
- keyboard interaction
- success/error status
- spam handling
- field contrast

If form submission is not wired, do not fake success.

If it is wired, ensure errors are real.

The contact page should remain calm.

Do not put a large interactive shader behind form fields.

==================================================
50. HEADER / NAVIGATION
==================================================

Improve visibility.

The header must always be readable against every background.

Do not rely on low opacity.

Desktop and mobile active states should be obvious but refined.

Use:

aria-current="page"

for active navigation.

Mobile navigation must:

- trap/focus correctly if modal
- close on Escape
- return focus
- remain keyboard accessible

Do not create an over-engineered animated menu.

==================================================
51. BUTTONS
==================================================

Fix any contrast issues.

Use tactile feedback.

Fine pointer hover only where appropriate.

Typical active response:

scale ~0.97

with a fast ease-out.

Avoid:

transition: all

Arrow movement can be approximately 3–5px.

Text itself should remain stable.

==================================================
52. WORK / CASE STUDY VISUALS
==================================================

Make the Future Transportation case study feel like proof of engineering capability.

Do not use fake metrics.

Do not imply an unrelated external customer relationship if that is not accurate.

Clearly communicate that this is production software used by an operating transportation business.

Improve its visual narrative through:

- real system architecture
- mobile/web relationship
- restrained diagrams
- real screenshots when available
- tasteful shader framing

SEO copy may naturally include:

NEMT
transportation operations
dispatch
driver mobile experience
trip management
scheduling
administrative software

only where accurate.

==================================================
53. CAPABILITIES PAGE
==================================================

This route should work for:

- enterprise buyers
- government procurement
- prime contractors
- business owners
- agents

Make core information explicit in text.

Use semantic <dl> or structured layouts where useful.

Do not invent government credentials.

If these do not yet exist:

UEI
CAGE
certifications
contract vehicles

hide them.

Design the data structure so they can be added later.

==================================================
54. ABOUT PAGE
==================================================

Tell the real company story.

Future Software LLC was formed in Minnesota in 2026.

The company builds software products and custom software systems.

Do not call it an AI company merely because the domain ends in .ai or AI is used internally during development.

Do not create fake founder biographies.

==================================================
55. ACCESSIBILITY
==================================================

Target Lighthouse Accessibility 100 AND manually test.

Implement:

- skip-to-content link
- logical tab order
- visible focus
- heading hierarchy
- form labels
- touch target size
- sufficient contrast
- semantic landmarks
- reduced motion
- canvas accessibility handling

Decorative shader canvas:

aria-hidden="true"

unless it communicates content.

Important information must never exist only inside canvas.

==================================================
56. BEST PRACTICES / SECURITY
==================================================

Audit production console.

Zero:

- runtime errors
- hydration errors
- unhandled promises
- WebGPU errors
- invalid HTML
- mixed content

Use sensible security headers where compatible:

X-Content-Type-Options
Referrer-Policy
Permissions-Policy

Evaluate CSP carefully.

Do not deploy a broken overly restrictive CSP.

No secrets in the client bundle.

==================================================
57. STATIC GENERATION
==================================================

Keep marketing pages static/server-rendered where possible.

Do not make the entire site dynamic merely to show a current copyright year.

A tiny isolated current-year client component is preferable to making every route dynamic.

==================================================
58. SEARCH ENGINE / AGENT TESTING
==================================================

After implementation:

Fetch production pages as raw HTML.

Verify that the response already contains:

- H1
- company description
- service content
- internal links
- metadata
- structured data

before client-side execution.

Test robots.txt manually.

Test sitemap.xml manually.

Test llms.txt manually.

Test canonical tags manually.

==================================================
59. LIGHTHOUSE PROCESS
==================================================

Do not run Lighthouse against the development server.

Run:

npm run build

Then use the actual production server.

Run Lighthouse repeatedly on at least:

/
 /services
 /work
 /work/future-transportation
 /capabilities
 /about
 /contact

Run mobile and desktop profiles.

Save JSON/HTML reports under a non-production audit directory.

Compare before/after.

Fix actionable failures.

==================================================
60. VISUAL QA
==================================================

After implementation, capture final screenshots at all target sizes.

Specifically inspect:

- hero readability
- shader edge behavior
- header contrast
- CTA contrast
- tiny metadata
- footer text
- case-study text
- mobile menu
- form labels
- focus states
- disabled states

Test on both high-DPR and normal-DPR screens if possible.

==================================================
61. SHADER QA
==================================================

Observe shader for at least 60 seconds.

Check:

- no obvious loop
- no flicker
- no color banding that looks broken
- no pointer jump
- no dither crawling
- no GPU fan/thermal abuse
- no scroll interference
- no layout shift
- no text contrast conflict

Test:

WebGPU enabled
WebGPU unavailable
reduced motion
hidden tab
offscreen
mobile/touch
slow device if available

==================================================
62. SEO VALIDATION
==================================================

Validate:

- exactly one sensible H1 per page
- unique titles
- unique descriptions
- canonical correctness
- no noindex accidents
- robots crawlability
- sitemap correctness
- structured-data syntax
- favicon availability
- OG image availability
- Twitter card metadata
- internal link crawlability
- server-rendered text
- 404 behavior
- redirect behavior

Use Google's Rich Results Test where tooling allows.

==================================================
63. DO NOT DO THESE THINGS
==================================================

Never ship:

- meta keyword stuffing
- doorway pages
- fake city landing pages
- fake testimonials
- fake reviews
- fake metrics
- fake clients
- fake government certifications
- fake ratings
- duplicate keyword pages
- invisible SEO text
- hidden text
- crawler-only content
- user-agent cloaking
- giant animation framework for simple transitions
- scroll hijacking
- Lenis unless already essential
- random WebGPU effects just to show WebGPU
- glow everywhere
- neon
- gradient text
- generic bento layout
- giant blurry blobs
- excessive backdrop-filter
- every-section fade-up

==================================================
64. DESIGN BAR
==================================================

The benchmark is not:

"good startup website."

The benchmark is:

"this company's website itself demonstrates elite frontend engineering and design judgment."

A designer should notice:

- typography
- rhythm
- restraint
- transitions
- micro-details

An engineer should notice:

- architecture
- performance
- shader quality
- accessibility
- progressive enhancement

A buyer should notice:

- clarity
- credibility
- capability
- professionalism

A search crawler should notice:

- semantic structure
- useful content
- canonical relationships
- machine-readable company data

An agent should be able to answer:

"What is Future Software?"
"What services does Future Software provide?"
"Where is it based?"
"What has it built?"
"Does it build mobile apps?"
"Does it build operational software?"
"How do I contact Future Software?"

using public site content alone.

==================================================
65. FINAL DELIVERABLE
==================================================

Do not return a plan only.

IMPLEMENT THE WORK.

When finished, provide a concise final report containing:

1. Files changed.
2. Design/contrast improvements.
3. New color system.
4. Shader/vgpu architecture.
5. Shader fallback behavior.
6. Performance/adaptive-quality behavior.
7. SEO work.
8. Metadata/canonical work.
9. Structured data added.
10. robots.txt policy.
11. llms.txt implementation.
12. favicon design.
13. Open Graph/Twitter card implementation.
14. dynamic date/copyright fixes.
15. accessibility fixes.
16. redirect/canonical domain behavior.
17. Lighthouse results per route:
    - Performance
    - Accessibility
    - Best Practices
    - SEO
18. Core Web Vitals or available lab proxies.
19. Build/typecheck/lint results.
20. Any remaining issue that cannot honestly be resolved.

Do not claim 100 if the actual measured score is not 100.

Do not leave a report of problems without fixing problems that are within the repository.

The work is complete only when the production-quality implementation is finished and verified.
```

### After Astra finishes

There are a few things I would do manually in Google Search Console after deployment. First, add **`futuresoftware.ai` as a Domain property via DNS verification** rather than only a URL-prefix property. Then submit `https://www.futuresoftware.ai/sitemap.xml`, inspect the homepage and your highest-value pages, and request indexing. Google explicitly recommends sitemap submission and URL Inspection after structured-data/website changes. ([Google for Developers][8])

Because you moved from the Vercel hostname to the real domain, I would also make sure the old Vercel URL does not remain a competing duplicate. Permanent redirects and consistent canonical/sitemap signals are the right strategy; Google recommends keeping permanent migration redirects for at least a year. ([Google for Developers][9])

For the favicon specifically, have Astra take that section seriously: Google recommends a stable square favicon and recommends **larger than 48×48** even though the technical minimum is smaller. ([Google for Developers][10])

And I especially like the `vgpu` direction here. I would not ask Astra to make a shader that screams “look, WebGPU!” The strongest implementation would be something visitors experience as an unusual **material**—with adaptive quality, server-rendered content, and the GPU effect arriving as progressive enhancement. That gives you both the extraordinary design you want and a realistic path toward a near-perfect or perfect Lighthouse result.

[1]: https://developers.google.com/search/docs/crawling-indexing/special-tags "https://developers.google.com/search/docs/crawling-indexing/special-tags"
[2]: https://nextjs.org/learn/dashboard-app/adding-metadata "https://nextjs.org/learn/dashboard-app/adding-metadata"
[3]: https://developers.google.com/search/docs/appearance/structured-data/organization "https://developers.google.com/search/docs/appearance/structured-data/organization"
[4]: https://help.openai.com/en/articles/12627856 "https://help.openai.com/en/articles/12627856"
[5]: https://llmstxt.org/ "https://llmstxt.org/"
[6]: https://vgpu.sh/examples "https://vgpu.sh/examples"
[7]: https://web.dev/articles/vitals "https://web.dev/articles/vitals"
[8]: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb "https://developers.google.com/search/docs/appearance/structured-data/breadcrumb"
[9]: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?authuser=50 "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?authuser=50"
[10]: https://developers.google.com/search/docs/appearance/favicon-in-search "https://developers.google.com/search/docs/appearance/favicon-in-search"
