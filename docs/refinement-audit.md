# Refinement audit — 15 September 2026

Scope: preserve the existing Next.js 16.3.1 routes, editorial typography, warm paper palette, and computational print identity. Baseline checkout has user edits in `work_refine.md`, `skills-lock.json`, and untracked skill/editor folders; preserve them.

## Findings before implementation

| Before | Planned correction | Why |
| --- | --- | --- |
| Muted text is faded again with 40–70% opacity in navigation, footer, approach, and media | Explicit secondary/tertiary colors with measured contrast on each surface | Small labels and reading copy must remain visible |
| Ambiguous Tailwind v4 CSS-variable text utilities render headings at 16px | Use explicit `text-[length:var(--text-xl)]` hints | Restore the intended typography hierarchy |
| Moving hero field sits behind copy, with several translucent masks | Reserved graphic region with a stable paper area for copy | Contrast must hold for every shader frame and viewport |
| Mobile menu locks scrolling without modal semantics, Escape handling, or focus containment | Native modal navigation with keyboard dismissal, focus return, active-link semantics, and breakpoint cleanup | Keyboard and touch users need a complete navigation flow |
| `ContactForm` logs personal data and shows success after an artificial 800ms wait | Real validation and truthful email handoff once a public destination is provided | No message is currently delivered |
| `Approach` dims reading content, uses clickable list items, and changes during scrolling | Server-rendered ordered process with stable copy | Reading is the primary task; motion fails the function gate |
| Craft probe updates invented numbers every 120ms | Replace with real engineering principles and remove its timer | Synthetic telemetry neither explains the company nor proves capability |
| Service descriptions translate on hover; blanket heading entrance animations | Static body copy; reserve feedback for actual links, buttons, and one system diagram | Motion should clarify actions rather than move text being read |
| Current GLSL performs repeated warped-field evaluations and shares an eager client chunk through the footer | Explore lazy vgpu hero with modular WGSL; static secondary prints | Protect first render and avoid unnecessary GPU work |
| GPU loop continues scheduling when hidden/offscreen; reduced-motion handling is incomplete | Visibility suspension, user pause, reduced-motion still, adaptive quality, complete resource disposal | Rendering should stop when it has no audience |
| `company.url` is `futuresoftware.dev`; no canonicals, images, JSON-LD, or llms.txt | One canonical configuration for `https://www.futuresoftware.ai` | Establish a consistent public identity and crawl graph |
| Sitemap sets every modification date to the current time | Omit unverified dates | Build time is not content history |
| Footer says EST. 2024; About claims 10+ years without evidence; procurement implies unconfirmed registrations | Confirmed Minnesota/2026 facts; conditional fields for verified procurement information | Claims must be supportable |
| Work visuals resemble live screenshots with invented trip data | Clearly captioned schematic illustrations of real workflows | Distinguish explanatory artwork from production captures |

## Motion decisions

Retain six purposeful moments: hero material (rare visit/delight), pointer response within that material (feedback), navigation state (state indication), 160ms button press (feedback), 200ms link-arrow shift on a fine pointer (feedback), and selected system layer (explanation). Use existing easing tokens. Provide a static shader composition and remove positional effects under reduced motion.

Rejected: section/heading entrances, changing approach text while scrolling, invented numerical telemetry, and translating service paragraphs. None help a visitor read or act.

## Verification plan

- Capture all nine public pages at 1440×900, 1280×800, 1024×768, 768×1024, 430×932, 390×844, and 360×800, before and after.
- Inspect real rendered heads and server HTML; check unique titles/descriptions, one H1, canonical URLs, crawler files, assets, structured data, broken links, and 404/host redirects.
- Run automated contrast/accessibility checks plus manual keyboard, mobile navigation, form, and diagram interactions.
- Compare baseline and refined production builds with Lighthouse mobile and desktop on the seven core routes. Keep raw JSON/HTML under `.audit/refine/`.
- Observe the actual GPU shader for 60 seconds and exercise unavailable GPU, reduced motion, pause/resume, hidden tab, offscreen, and touch behavior.
- Report local production-build results separately from deployed-site evidence. Browser and search-crawler user agents can fetch the new domain. The raw default Python agent receives 403; this is not evidence that search crawlers are blocked. The old Vercel hostname serves duplicate content.

## Skills and references applied

Read local `emil-design-eng`, `animate`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `animation-vocabulary`, `pick-ui-library`, `agent-browser`, `web-design-guidelines`, `vercel-react-best-practices`, and `vgpu`. The audit-only skills inform the findings above; the explicit implementation brief authorizes applying the corrections. Simple feedback uses CSS; native dialog provides menu focus behavior without an animation library. Follow installed Next.js docs for server/client boundaries, fonts, metadata, lazy imports, and configuration, and version-matched vgpu docs for GPU APIs.

The current [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md) inform focus, semantics, motion controls, and browser checks. External search guidance and production observations are recorded in the SEO audit artifacts.
