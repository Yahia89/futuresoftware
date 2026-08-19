I checked both references before shaping this. Maxime Heckel’s portfolio leans heavily into **WebGL/shaders, post-processing, dithering/color quantization, and whimsical interaction**, while still keeping the actual content editorial and readable. His dithering work specifically explores ordered Bayer-matrix dithering and constrained color palettes rather than treating “grain” as a generic overlay. ([Maxime Heckel][1])

The Emil Kowalski skills you installed are also a very good fit: the repo includes `emil-design-eng`, `animate`, `find-animation-opportunities`, `review-animations`, `improve-animations`, `pick-ui-library`, and related design skills; the animation guidance explicitly favors the **cheapest tool that works**, deliberate motion, reduced-motion support, and GPU-friendly properties rather than animating everything.

And for Next.js, I’ve structured this around the **App Router with real route segments and route-level metadata**, not a one-page `#section` site. ([Next.js][2])

Here is the prompt I’d give your coding LLM:

You are acting as a **senior design engineer, creative frontend engineer, product designer, and Next.js architect**.

Your task is to design and implement the complete public-facing website for:

# Future Software LLC

This is not a throwaway startup template and not a generic SaaS landing page.

I want a **high-craft, extremely polished software studio/product company website** that feels authored by people who care deeply about software, interaction, performance, typography, motion, and engineering.

The project already exists and runs on:

- Next.js **16.3.1**
- App Router
- TypeScript
- Turbopack

Do not downgrade or restructure the project unnecessarily.

---

# CRITICAL FIRST STEP — USE THE INSTALLED SKILLS

The following Emil Kowalski design/animation skills have already been installed in this project from:

`emilkowalski/skills`

Before making design or animation decisions, **inspect and actively use the installed skills**.

At minimum, use the principles from:

- `emil-design-eng`
- `animate`
- `find-animation-opportunities`
- `pick-ui-library`

After implementation, also use:

- `review-animations`
- `improve-animations`

to audit the result and correct weak animation/design decisions before considering the task complete.

Do not merely mention the skills in your response. **Use their guidance while implementing the website.**

Important principles to preserve:

- Animation must have a reason.
- Do not animate everything merely because this is a marketing site.
- Use the cheapest tool that accomplishes the intended motion.
- Prefer CSS transitions/animations where sufficient.
- Use transform/opacity where possible.
- Do not use `transition: all`.
- Avoid sluggish entrance animations.
- Entrances should generally feel immediate and use strong ease-out behavior.
- Moving/morphing elements can use deliberate ease-in-out behavior.
- Interactive buttons should have tactile press feedback.
- Hover motion must be gated for devices that actually hover.
- `prefers-reduced-motion` must be designed from the beginning.
- Do not add Motion/Framer Motion merely for simple fades.
- If Motion is already installed, use it only where springs, layout transitions, gesture interaction, or interruptibility genuinely benefit from it.
- Do not invent an entirely separate motion token system if one already exists.

---

# BEFORE YOU WRITE CODE

Inspect the current repository first.

Read:

- `package.json`
- existing `app/` structure
- existing styles
- font setup
- UI/component directories
- installed animation libraries
- installed WebGL/Three.js libraries
- current lint/format config
- `next.config.*`
- Tailwind config if present
- design tokens/CSS variables if present

Preserve existing good infrastructure.

Do not install dependencies until you know they are necessary.

Do not replace working dependencies merely because you prefer another stack.

Do not perform a giant architecture rewrite unless the current architecture is genuinely broken.

---

# BUSINESS — UNDERSTAND WHAT FUTURE SOFTWARE ACTUALLY IS

Future Software LLC is a Minnesota software company/studio.

We build **real software products and custom software solutions**.

The company should be positioned as capable of serving:

- startups
- growing businesses
- established companies
- transportation organizations
- healthcare-adjacent/service organizations
- public-sector/government organizations
- organizations modernizing legacy workflows

Core capabilities include:

- Product engineering
- Web applications
- Mobile applications
- iOS and Android development
- SaaS platforms
- Internal business software
- Operational platforms
- Backend systems
- APIs and integrations
- Cloud architecture
- Business workflow modernization
- Product design / UX engineering
- Technical consulting
- Software architecture
- Long-term product development

Future Software is **not primarily an AI company**.

Do NOT market the company as an AI startup.

Do NOT claim that our existing transportation software uses artificial intelligence.

AI has been used as part of our internal software-development process to accelerate engineering, but that is not the product proposition.

If AI-related consulting or implementation is ever mentioned at all, keep it secondary and truthful. Never make it the centerpiece.

---

# IMPORTANT EXISTING PROOF OF WORK

We already have something meaningful that many new studios do not:

A complete transportation/NEMT software ecosystem has been built and is being used in real operations by **Future Transportation LLC**.

The system includes real software for transportation operations, including areas such as:

- dispatch
- trip management
- operational administration
- scheduling workflows
- driver mobile experience
- iOS and Android applications
- real-time driver/location functionality
- communications/notifications
- backend infrastructure
- business operations tooling

Do not invent functionality I have not confirmed.

Do not invent statistics such as:

- “40% reduction in scheduling time”
- “10,000 rides”
- “99.99% uptime”
- number of drivers
- number of customers
- revenue
- cost savings

If a metric is not present in the repository/content I provided, do not fabricate it.

Instead use credible phrasing such as:

> Built for real operations, not a concept demo.

or:

> Designed, deployed, and used in production by an operating transportation provider.

Future Transportation can become our first public case study.

---

# BRAND POSITIONING

The feeling should be:

**Quietly ambitious. Technically exceptional. Human. Experimental. Dependable.**

The site should communicate:

> We make complex software feel simple.

But do not necessarily use that exact line if you can write something better.

Future Software should feel like a combination of:

- product company
- engineering studio
- creative technology company
- technical consultancy

It should **not** feel like:

- an offshore development agency
- a Fiverr studio
- an AI wrapper startup
- a generic corporate IT consultancy
- a Webflow startup template
- a crypto company
- a loud “growth agency”

---

# PRIMARY VISUAL INSPIRATION

The greatest visual/design inspiration is:

`https://maximeheckel.com/`

Study it.

DO NOT clone it.

DO NOT copy its layout, shaders, wording, composition, artwork, scenes, or source code.

Instead understand **why it feels special**:

- editorial typography
- generous pacing
- deep technical personality
- moments of experimental graphics
- WebGL/shader craft
- beautiful transitions
- work displayed as authored craft
- restraint between visual moments
- custom interaction instead of generic component-library aesthetics
- technically ambitious graphics living alongside very readable content
- strong rhythm between dense and sparse sections
- playful details that do not compromise usability

I want that level of **craft**, not a replica.

Future Software must develop its own visual identity.

---

# SIGNATURE VISUAL — DITHERING

The website needs an **exceptional dithering treatment**.

This should become one of Future Software's visual signatures.

Do not implement dithering as a cheap noise PNG or opacity texture.

Create a real procedural effect.

## Desired approach

Build a custom responsive WebGL/WebGL2 fragment-shader experience for the main visual.

Explore:

- ordered dithering
- Bayer matrix dithering, such as 4×4 or 8×8
- color quantization
- limited color palettes
- smooth underlying gradient/field before quantization
- subtle time evolution
- pointer influence
- abstract flow
- topology
- interference patterns
- signal fields
- layered waves
- mathematical contour forms

The conceptual visual could feel like:

> an evolving computational field being translated into discrete pixels.

It should communicate software/systems/engineering without using:

- binary numbers
- Matrix rain
- fake terminals
- floating code
- generic network nodes
- glowing circuit boards
- AI brains

The underlying movement can be beautifully smooth while the final rendered output is dithered/quantized.

That tension is important:

**fluid system → discrete graphical output.**

---

# DITHER VISUAL DIRECTION

Imagine:

- a near-monochrome field
- 3–5 quantized tones
- waves softly moving through each other
- forms occasionally resolving into topographic contours
- ordered dithering revealing the boundaries
- pointer movement gently disturbing or attracting the field
- very slight depth/parallax
- nothing aggressively spinning
- nothing that looks like a 3D screensaver

It should feel sophisticated at rest.

The user should be able to leave the cursor still and the scene remains beautiful.

Pointer movement adds another dimension but is not required to understand the visual.

Do not use rainbow gradients.

Do not use neon cyberpunk aesthetics.

Do not use giant glowing blobs.

Do not use bloom/glow as the primary visual trick.

---

# WEBGL IMPLEMENTATION RULES

Inspect dependencies first.

If the project already contains:

- Three.js
- React Three Fiber
- OGL
- another appropriate GPU abstraction

reuse the existing appropriate stack.

If no rendering stack exists and this is only a fullscreen procedural fragment shader, **do not add the full Three.js + React Three Fiber ecosystem solely for one fullscreen shader unless there is a strong technical reason**.

A minimal WebGL2 canvas implementation is acceptable and may be preferable.

Encapsulate the graphic into something like:

`components/visuals/dither-field/`

with:

- canvas/render component
- shader source
- configuration
- graceful fallback
- types
- optional debug controls disabled in production

Keep shader implementation isolated from normal application UI.

---

# DITHER PERFORMANCE REQUIREMENTS

This visual must not destroy the quality of the rest of the website.

Implement:

- capped device pixel ratio
- responsive shader resolution
- reduced complexity on smaller/mobile devices
- resize handling without excessive allocations
- requestAnimationFrame cleanup
- pause when document is hidden
- pause or substantially reduce work when offscreen
- no unnecessary React state updates every frame
- no React rerender per pointer movement
- pointer uniforms updated imperatively
- shader compilation only when necessary
- static or simplified fallback when WebGL is unavailable

Do not render the shader at an unnecessarily high resolution merely because the screen is Retina.

The effect should remain crisp because the dithering itself creates visual structure.

---

# REDUCED MOTION

`prefers-reduced-motion` is mandatory.

For reduced motion:

- do not remove the visual entirely
- render a beautiful static or nearly-static dithered state
- remove pointer-chasing movement
- remove large translations/parallax
- retain color/opacity changes only where useful

The site should remain premium even when motion is reduced.

---

# CLIENT/SERVER BOUNDARIES

Use **React Server Components by default**.

Do not place `"use client"` at the top of massive page trees.

Client components should be isolated to areas that actually require:

- pointer input
- browser APIs
- shader rendering
- animation state
- interactive forms
- special navigation behavior

Examples:

`DitherField.client.tsx`

`MagneticLink.client.tsx`

`ContactForm.client.tsx`

etc.

The rest of the content should remain server-rendered.

---

# SITE ARCHITECTURE — REAL ROUTES

THIS IS VERY IMPORTANT.

Do NOT build one giant homepage where the navbar links to:

`/#services`
`/#work`
`/#about`
`/#contact`

That is specifically not what I want.

Sections can still exist on the homepage for storytelling, but primary navigation must use actual routes.

Create a real multi-page site.

At minimum:

```text
/
├── services
├── work
│   └── future-transportation
├── capabilities
├── about
└── contact
```

Implement these as proper Next.js App Router pages.

Suggested file structure:

```text
app/
  layout.tsx
  page.tsx

  services/
    page.tsx

  work/
    page.tsx

    future-transportation/
      page.tsx

  capabilities/
    page.tsx

  about/
    page.tsx

  contact/
    page.tsx
```

You may use route groups if useful:

```text
app/
  (marketing)/
```

but URL paths must remain clean.

Do not create empty routes just to make the navigation look larger.

Do not create a blog/journal until there is actual content.

---

# GLOBAL NAVIGATION

Desktop:

Left:

- Future Software wordmark placeholder

Center/right:

- Work
- Services
- Capabilities
- About

Primary CTA:

- Start a project

or:

- Talk to us

Contact should route to:

`/contact`

Mobile navigation must be elegant and accessible.

Do not create a giant animated menu purely for spectacle.

The navigation should feel fast and quiet.

Sticky/fixed navigation is acceptable if it improves the experience.

Consider subtle state changes as the user moves from the hero into content, but do not create an attention-seeking glass navbar.

---

# ROUTE 1 — HOME `/`

The homepage should establish the company quickly.

Do not make users scroll through 2,000px of abstract art before understanding what we do.

## Hero

Possible content direction:

Eyebrow:

> Independent software studio / Minnesota

Large statement, along the spirit of:

> Software for the systems people actually depend on.

or:

> We design and build software that moves businesses forward.

or something stronger that you write.

Supporting copy:

Future Software designs and engineers web, mobile, and operational software for organizations solving real-world problems.

CTA pair:

Primary:

> Start a project

Secondary:

> See our work

The dithered shader should own a meaningful part of the hero composition but must coexist with the message.

Possible layouts:

- editorial asymmetric 55/45
- typography layered alongside shader
- shader occupying a cropped architectural viewport
- full-width visual behind only part of the hero, not a generic full-screen background

Do not place centered text on top of a generic animated gradient.

---

# HOME — SELECTED WORK

Lead with real proof.

Featured project:

## Future Transportation

Subtitle:

> Transportation operations software built for production.

Describe it succinctly.

Show abstract UI/device placeholders until real media is supplied.

CTA:

> View case study →

links to:

`/work/future-transportation`

Use placeholders that are intentionally designed, not gray boxes saying “image here.”

Examples:

- abstract device frame silhouette
- dithered UI window
- architectural screenshot frame
- grid scaffold

I will supply screenshots/media later.

Make replacing placeholders straightforward.

---

# HOME — WHAT WE BUILD

Do not use six identical SaaS feature cards.

Create a more editorial system.

Possible groupings:

### Product Engineering

From concept and architecture through production deployment.

### Web Platforms

Fast, durable web applications and internal systems.

### Mobile

Native-quality iOS and Android experiences.

### Systems & Integrations

Backends, APIs, cloud infrastructure, and workflows.

### Modernization

Replacing fragile/manual business processes with thoughtfully designed software.

### Technical Consulting

Architecture, strategy, implementation planning, and product engineering support.

Use typography, dividers, interaction, subtle reveals, or changing visual context instead of generic icon cards.

---

# HOME — OUR APPROACH

Something like:

> Understand the operation.
> Design the system.
> Build the product.
> Stay for the hard parts.

Explain that we care about the entire lifecycle.

Avoid “Discover / Design / Develop / Deliver” agency clichés unless rewritten into something meaningful.

---

# HOME — PRODUCTION PROOF

Create a visually distinctive section around this idea:

> Built in production, not in theory.

Explain that Future Software’s transportation platform is already used by an operating NEMT/transportation company.

No fake metrics.

This section can visually shift the page.

Potential treatment:

- dark/light inversion
- larger typography
- system diagram
- dither transition
- restrained animated topology

---

# HOME — FINAL CTA

Strong, simple.

Possible:

> Have something complicated to build?

Supporting:

> Tell us what is difficult. We’ll help turn it into software.

Button:

> Start a conversation

Route:

`/contact`

No fake calendar integration unless one exists.

---

# ROUTE 2 — SERVICES `/services`

This route should explain our services with enough detail that a serious prospective customer can understand what we can actually do.

Suggested structure:

## Hero

> From idea to production software.

Explain that Future Software combines product thinking, design engineering, and software engineering.

## Service areas

### Product Development

- product architecture
- prototypes
- MVPs
- production systems
- ongoing iteration

### Mobile Development

- React Native
- iOS
- Android
- native integrations
- notifications
- location
- deployment/store workflows

### Web Applications

- operational dashboards
- SaaS platforms
- admin systems
- customer-facing applications
- modern frontend systems

### Backend & Infrastructure

- APIs
- databases
- authentication
- integrations
- cloud infrastructure
- event-driven systems

### Software Modernization

- manual workflow replacement
- legacy interface modernization
- mobile enablement
- system integration

### Consulting

- architecture reviews
- technical strategy
- product engineering guidance
- feasibility studies
- modernization planning

Do not list technologies simply to keyword-stuff.

Technology may have its own restrained section lower on the page.

---

# ROUTE 3 — WORK `/work`

This should feel like an authored portfolio, not a Dribbble gallery.

Hero:

> Work built for the real world.

Feature:

## Future Transportation

NEMT / Transportation Operations Platform

Describe:

- real operational problem
- custom software system
- web + mobile ecosystem
- production use

Future case studies should be easy to add through a typed data structure.

For example:

```ts
type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  services: string[];
  year?: string;
  featured?: boolean;
};
```

Do not hardcode the entire portfolio into one giant JSX file if a simple data model will make expansion easier.

---

# ROUTE 4 — CASE STUDY `/work/future-transportation`

This is important.

Make this a polished case study.

Possible structure:

## Intro

Future Transportation

> Building the operating system behind a transportation business.

or another appropriate original line.

Metadata row:

- Industry: Transportation / NEMT
- Engagement: Product engineering
- Platforms: Web, iOS, Android
- Status: Production

Do not invent dates or metrics.

## The challenge

Explain the complexity of transportation operations:

- coordinating trips
- drivers
- schedules
- locations
- status
- communications
- operational visibility

Keep copy factual.

## The system

Explain how software ties operations together.

Use system diagrams or stylized placeholder compositions.

## Mobile

Explain driver-facing application work.

## Operations

Explain dispatcher/admin experience.

## Infrastructure

Explain backend and production reliability at a high level without leaking sensitive implementation information.

## Outcome

Do not invent percentages.

Say things such as:

- now used in live operations
- provides a unified operational system
- connects mobile and administrative workflows
- continues to evolve alongside the business

## CTA

> Building something operationally complex?

→ `/contact`

---

# ROUTE 5 — CAPABILITIES `/capabilities`

This page exists because Future Software plans to work with:

- enterprises
- government agencies
- public organizations
- prime contractors
- regulated/operational businesses

It should feel professional enough to send directly to a procurement officer.

Do not pretend we already have federal contracts.

Do not fabricate:

- UEI
- CAGE
- certifications
- contract vehicles
- security certifications
- NAICS codes
- government past performance

If those are not currently in the repository/content, create clean typed placeholders in one configuration file rather than displaying fake values.

Example:

```ts
export const procurement = {
  uei: null,
  cage: null,
  naics: [],
};
```

Hide null items from the rendered UI.

Content:

## Core capabilities

- custom software engineering
- web application development
- mobile application development
- systems integration
- APIs/backend platforms
- cloud-enabled systems
- operational software
- software modernization
- technical consulting

## Relevant experience

Reference Future Transportation as commercial production experience.

## Engagement models

- project delivery
- product development
- consulting
- subcontracting / technical delivery support

## Capability Statement

Prepare the design so later we can offer:

> Download Capability Statement

But do not create fake procurement credentials.

If no PDF exists, either hide the button or label it appropriately for future wiring.

---

# ROUTE 6 — ABOUT `/about`

Avoid the generic:

> We are passionate innovators...

Tell a real story.

Suggested framing:

Future Software was created after software built for a real operating business proved that the best products often begin with firsthand understanding of the problem.

Explain the philosophy:

- practical software
- thoughtful design
- production quality
- long-term thinking
- technical curiosity
- clear communication

Include a founders/team area designed to accept real portraits later.

Do not generate fake portraits.

Do not create avatar illustrations.

Use elegant typographic placeholders until assets are supplied.

---

# ROUTE 7 — CONTACT `/contact`

This should be minimal and extremely polished.

Headline idea:

> Tell us what you’re trying to build.

Fields:

- Name
- Work email
- Company
- What are you building?
- Optional budget/timeline only if it genuinely improves lead quality

Do not make the form intimidating.

Form should:

- use real `<label>` elements
- support keyboard navigation
- have proper focus states
- have accessible error states
- show a thoughtful success state

If no email/form backend currently exists:

DO NOT secretly add a paid external service.

Build the interface cleanly and isolate the submission logic so I can wire a provider later.

Clearly document where the integration belongs.

---

# FOOTER

Keep it editorial.

Include:

- Future Software LLC
- Minnesota
- Work
- Services
- Capabilities
- About
- Contact
- LinkedIn placeholder only if not provided
- GitHub only if provided
- copyright year

A subtle dither/detail can live here.

No massive sitemap.

No fake social links.

---

# TYPOGRAPHY

Typography is one of the most important parts of this project.

I want editorial sophistication.

Use:

- a strong grotesk/sans for primary interface and headings
- optional mono for metadata/system annotations
- strong type scale
- careful max-widths
- excellent line height
- intentional letter spacing
- responsive `clamp()`

Do not use five font families.

Do not make every heading 80px.

Create meaningful hierarchy.

If the project already has fonts, inspect them before introducing new ones.

Prefer `next/font` where appropriate.

---

# COLOR SYSTEM

The final logo/assets will come later, so make color theming extremely easy to change.

Use CSS custom properties/tokens.

Start from a restrained system:

- near-black / ink
- warm or neutral off-white
- subtle secondary surfaces
- one configurable brand accent
- 3–5 dither palette values

Example conceptual tokens:

```css
--background
--foreground
--muted
--surface
--border
--accent
--accent-contrast

--dither-0
--dither-1
--dither-2
--dither-3
```

Do not hardcode colors in dozens of components.

Avoid:

- purple/blue SaaS gradient cliché
- glassmorphism everywhere
- glowing borders
- neon
- excessive gradients

---

# LAYOUT

Use a coherent grid.

Desktop should feel designed, not merely centered.

Consider:

- 12-column grid
- asymmetric compositions
- editorial offsets
- occasional full-bleed visual moments
- highly controlled max-width

Mobile must be intentionally redesigned, not simply stacked desktop content.

No horizontal overflow.

---

# MOTION LANGUAGE

I want the site to feel **alive**, but not like an animation demo.

Think:

- immediate
- soft
- physical
- interruptible
- confident
- occasional surprise

Do not make every section fade upward when scrolling.

That becomes generic very quickly.

Instead, find specific animation opportunities.

Examples:

### Navigation

Subtle active/hover feedback.

### Buttons

Tactile press scale.

### Shader

Slow ambient field + pointer response.

### Work card

Small spatial response on hover, perhaps image/frame shift.

### Case-study media

Subtle reveal/crop changes.

### Typography

One or two carefully chosen hero/text sequences.

### Section transitions

Occasional masked/clip-path reveal when it supports storytelling.

### Dither transitions

The pattern itself can sometimes resolve/requantize when entering a new visual state.

Do NOT animate paragraphs line-by-line throughout the entire website.

---

# INITIAL HERO ENTRANCE

The initial page load can have a refined sequence:

1. navigation becomes present quickly
2. hero eyebrow appears
3. headline resolves
4. body/CTAs follow
5. dither visual is already alive rather than waiting for a giant loading reveal

Use a restrained stagger, approximately within the animation skill's recommended range.

Do not make users wait for the site.

No intro splash screen.

No “loading Future Software…”

---

# PAGE NAVIGATION

Primary navigation uses actual Next.js routes.

Do not fake SPA section switching.

Do not intercept links unnecessarily.

Route changes should feel immediate.

If adding page-transition treatment:

- keep it extremely short
- do not delay navigation
- do not obscure new content with a 1-second wipe
- respect reduced motion
- progressive enhancement only

Native browser behavior and responsiveness are more important than spectacle.

---

# INTERACTIONS

Use custom interactions only where they improve the experience.

Potential:

- pointer gently influences dither field
- case study visual has very slight depth
- buttons have tactile press
- service rows reveal secondary content elegantly
- work cards may subtly respond to pointer

Avoid:

- custom cursor
- cursor blobs
- magnetic everything
- scroll hijacking
- mandatory horizontal scroll
- heavy locomotive-scroll style behavior
- inertia that fights native scrolling
- content rotating around the screen
- hover effects that move links away from the pointer

The website must remain extremely easy to use.

---

# NO SCROLL HIJACKING

Native browser scrolling only.

Do not use:

- Lenis
- locomotive-scroll
- custom wheel handling

unless the project already uses one and removing it would be destructive.

Smooth visual motion should come from good rendering and animation, not intercepting scrolling.

---

# RESPONSIVENESS

Target at least:

- large desktop
- standard desktop/laptop
- tablet
- large phone
- small phone

The shader must adapt intentionally.

On mobile:

- reduce shader resolution if necessary
- reduce pointer-dependent behavior
- prioritize text
- never let canvas steal touch scrolling
- ensure touch interactions remain native

---

# ACCESSIBILITY

Mandatory.

Implement:

- semantic landmarks
- real headings in logical hierarchy
- keyboard navigation
- visible focus styles
- proper labels
- color contrast
- appropriate `aria-*` only where necessary
- no semantic abuse
- no clickable `<div>` when a button/link is correct
- shader/canvas decorative elements should not pollute screen-reader output
- meaningful text content must never depend on WebGL

The entire site should still make sense if the shader does not render.

---

# PERFORMANCE

Treat performance as part of the design.

Avoid:

- giant initial JS bundle
- client-rendering the entire website
- unnecessary motion libraries
- importing a 3D framework for a trivial interaction
- huge videos
- expensive blur everywhere
- excessive `backdrop-filter`
- constantly rerendering React from mouse movement
- layout-thrashing animation
- unoptimized font loading

Use:

- Server Components
- code splitting
- dynamic import for expensive visual experiences where appropriate
- efficient shader rendering
- `next/image` once real images are supplied
- responsive assets
- sensible preload strategy
- static generation where appropriate

The hero copy must not wait on WebGL.

---

# SEO / NEXT.JS METADATA

Implement proper App Router metadata.

Root:

- metadata base
- default title
- title template
- description
- Open Graph
- Twitter metadata
- robots policy

Each major route should have its own meaningful:

- title
- description

Add appropriate:

- `sitemap.ts`
- `robots.ts`
- manifest only if useful

Do not keyword-spam.

Do not fill metadata with “AI software company” because that is not our positioning.

---

# STRUCTURED DATA

Use appropriate organization/business structured data if implementation is straightforward and truthful.

Do not fabricate:

- ratings
- reviews
- founders' credentials
- customer counts
- social profiles

Keep structured data factual.

---

# COMPONENT ARCHITECTURE

Keep components intentional.

Potential structure:

```text
components/
  layout/
    site-header.tsx
    site-footer.tsx
    page-shell.tsx

  ui/
    button.tsx
    link-arrow.tsx
    section-heading.tsx
    container.tsx

  visuals/
    dither-field/
      dither-field.client.tsx
      shaders.ts
      config.ts

  home/
    hero.tsx
    selected-work.tsx
    services-preview.tsx
    approach.tsx
    production-proof.tsx
    final-cta.tsx

  work/
    work-card.tsx
    case-study-hero.tsx
    case-study-section.tsx

  contact/
    contact-form.client.tsx
```

Do not blindly create abstraction for every 8 lines of JSX.

Reuse where reuse is real.

---

# CONTENT ARCHITECTURE

Put reusable business information in one place where sensible.

Example:

```text
content/
  company.ts
  services.ts
  work.ts
```

or another architecture appropriate to the existing repository.

This will make future grant/government/company updates easier.

Do not introduce a CMS unless one is already present or truly necessary.

---

# ASSET HANDLING

I will provide:

- real logo
- screenshots
- photography/images
- possibly device media

later.

DO NOT generate fake images.

DO NOT use stock photography.

DO NOT create fake customer logos.

For now create beautiful layout-aware placeholders.

Placeholders should look intentional and support easy replacement.

For example:

```tsx
<MediaPlaceholder
  label="Future Transportation — Dispatch"
  aspectRatio="16/10"
/>
```

These should disappear cleanly once real media is inserted.

---

# DESIGN ANTI-PATTERNS — DO NOT SHIP

Absolutely avoid:

- generic Bento-grid homepage
- dozens of rounded cards
- giant radius on every container
- gradient text
- glowing buttons
- glowing borders
- excessive blur
- purple-to-blue backgrounds
- spinning gradient borders
- random floating balls
- fake 3D metallic objects
- “AI sparkles”
- fake terminal windows
- marquee overload
- endless logo ticker
- every section animating upward on scroll
- overuse of `position: sticky`
- giant empty space for the sake of “premium”
- one-page navigation disguised as a real site
- fake testimonials
- fabricated metrics
- “Trusted by 100+ companies”
- “10x faster”
- “revolutionary”
- “cutting-edge”
- “next-generation”
- “AI-powered” unless factually applicable

---

# COPYWRITING STYLE

Write actual polished copy.

Do not use lorem ipsum.

Tone:

- intelligent
- understated
- confident
- technical without sounding robotic
- short where possible
- precise
- calm
- human

Good:

> We build software around the way your operation actually works.

Bad:

> Harnessing cutting-edge digital innovation to empower businesses through transformative solutions.

Avoid agency jargon.

Avoid startup clichés.

Do not write copy that sounds generated.

---

# POSSIBLE HOMEPAGE COPY DIRECTION

You may improve this substantially.

### Hero

**Software built around the real world.**

Future Software designs and engineers web, mobile, and operational software for organizations with complex problems worth solving.

Buttons:

`View our work`
`Start a project`

---

### Production proof

**Our first product started with a real operation.**

We built a connected software platform for Future Transportation LLC to bring dispatch, driver workflows, trip operations, and mobile tools into one production system.

That experience shapes how we work today: understand the operation first, then design the software around it.

---

### Services statement

**From system architecture to the final interaction.**

We work across product strategy, design engineering, application development, infrastructure, and deployment so the pieces behave like one product instead of a collection of deliverables.

---

### CTA

**Something complicated to build?**

Good.

Tell us where it hurts.

`Start a conversation →`

Again: improve this copy if you can.

---

# SUBTLE TECHNICAL PERSONALITY

I want small moments that make engineers notice the craft.

Examples:

- mono labels
- coordinate values around shader composition
- tiny system-state annotation
- dither matrix detail in a decorative corner
- visual numbering
- semantic project metadata

But keep them subtle.

Do not turn the entire website into a developer terminal.

---

# DELIGHT

Create 2–4 delightful moments across the entire site.

Not 25.

Possible moments:

1. Dither field gently reorganizes around the pointer.
2. Work-card media quantizes slightly as the pointer enters, then resolves.
3. A CTA arrow has a tiny physically believable overshoot.
4. Footer dither pattern softly changes state as it comes into view.

Choose deliberately using the installed animation/design skills.

---

# PROTOTYPING

If the installed `prototype` skill is appropriate, use it for the hero/dither composition before committing.

You may internally build 2–3 hero layout variants, compare them, then keep only the strongest implementation.

Do not leave experimental switchers in production.

The chosen design should have a clear point of view.

---

# FINAL ANIMATION AUDIT

Before calling the work complete:

Use the installed animation review skills.

Look specifically for:

- animations without purpose
- `transition: all`
- weak easing
- `ease-in` entrances
- slow UI animations
- layout property animation
- hover behavior on touch devices
- lack of reduced-motion support
- gratuitous scroll reveals
- repeated animation fatigue
- shader movement that distracts from reading
- overly strong pointer effects

Fix issues found.

Do not simply produce an audit and stop.

**Apply the fixes.**

---

# TESTING / COMPLETION REQUIREMENTS

The implementation is not complete until:

- `npm run build` succeeds
- TypeScript succeeds
- lint succeeds if configured
- all routes render
- navigation uses real route URLs
- no navbar item relies on `#section`
- mobile menu works
- keyboard navigation works
- reduced motion works
- WebGL failure has a fallback
- shader cleans up correctly
- no obvious hydration errors
- no console errors
- no fake metrics/content
- no missing placeholder images causing layout shifts
- no horizontal mobile overflow

Test at multiple viewport widths.

---

# EXPECTED FINAL ROUTES

At the end I expect to be able to navigate directly to:

```text
/
 /services
 /work
 /work/future-transportation
 /capabilities
 /about
 /contact
```

All should be polished, substantive pages.

---

# FINAL DELIVERABLE

Do not return only:

- design recommendations
- wireframes
- pseudo-code
- an implementation plan

**Implement the website in the repository.**

When finished, give me a concise report containing:

1. What you changed.
2. Routes created.
3. Major components created.
4. How the dither shader works at a high level.
5. Which installed Emil Kowalski skills were used.
6. Performance/accessibility safeguards.
7. Any dependencies added and why.
8. Anything intentionally left as a placeholder for my future logo/screenshots/assets.
9. Build/lint/typecheck status.

Do not ask me for images or a logo before starting.

Use intentional placeholders and build the entire design system/layout around easy asset replacement later.

Most importantly:

**I want Future Software to feel like a company that builds excellent software—not a company that bought an excellent website template.**

Make it original.
Make it technically interesting.
Make it fast.
Make the typography excellent.
Make the motion disciplined.
Make the dithering unforgettable.

One design decision in that prompt is especially intentional: the dither effect is a **real ordered/quantized render**, rather than just film grain. That pulls from the actual graphical principle Maxime explores while leaving plenty of room for Future Software to develop a completely different visual identity. ([Maxime Heckel's Blog][3])

[1]: https://maximeheckel.com/ "The online home of Maxime's work"
[2]: https://nextjs.org/docs/app/glossary?utm_source=chatgpt.com "App Router: Glossary | Next.js"
[3]: https://blog.maximeheckel.com/posts/the-art-of-dithering-and-retro-shading-web/ "The Art of Dithering and Retro Shading for the Web - The Blog of Maxime Heckel"
