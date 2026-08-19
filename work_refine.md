Yes. I would **not redesign what you have**. From the agent’s screenshots/report, the foundation sounds right: editorial typography, sparse grid, restrained palette, asymmetric hero, real routes. The weakness is that the current dither sounds like a **single topographic shader treatment sitting inside an otherwise static site**.

Maxime’s portfolio works because the graphics are not merely decoration: he mixes post-processing, dithering/color quantization, raymarching, and unusual interaction patterns so the site periodically feels _alive_, while the editorial content remains calm. ([Maxime Heckel][1])

I’d make this a **second-pass craft prompt** rather than asking the agent to start over.

You are performing a **second design-engineering pass** on the existing Future Software website.

The website is already implemented and deployed.

Current deployment:

`https://futuresoftware.vercel.app/`

DO NOT rebuild the website from scratch.

DO NOT replace the existing visual language.

DO NOT rewrite all of the copy.

DO NOT restructure the routes.

The current foundation is good:

- restrained editorial layout
- near-black / off-white palette
- strong typography
- asymmetric compositions
- real multi-page routing
- Future Transportation case study
- custom WebGL dither hero
- subtle technical annotations
- clean service presentation

Your job now is to add the missing **life, depth, interaction, and graphical authorship**.

The result should feel like the same website after another month of obsessive design-engineering refinement.

---

# FIRST: INSPECT EVERYTHING

Before modifying anything:

1. Inspect the existing implementation.
2. Run the site locally.
3. Browse every route with `agent-browser`.
4. Take screenshots at:
   - desktop
   - tablet
   - mobile

5. Inspect the existing dither shader source carefully.
6. Inspect all installed Emil Kowalski skills.

Use the relevant installed skills, especially:

- `emil-design-eng`
- `animate`
- `find-animation-opportunities`
- `review-animations`
- `improve-animations`
- `animation-vocabulary`

The final implementation must pass a motion/design review using those principles.

Do not merely state that you used the skills.

Actually use them.

---

# THE CENTRAL PROBLEM

The current site feels polished but slightly too static.

The existing dither visual is a good start, but it currently reads too much like:

> topographic contour lines rendered with dithering

I want it to feel more like a **living computational material**.

The website needs a visual system that feels:

- alive
- ambient
- mathematical
- tactile
- subtle
- reactive
- sophisticated

Not:

- loud
- gamified
- cyberpunk
- neon
- “AI”
- screensaver-like
- overanimated

The user should occasionally notice something beautiful happening and think:

> “Wait, how did they do that?”

---

# PRIMARY REFERENCE

Study:

`https://maximeheckel.com/`

Do not copy it.

Study the _principles_ behind it:

- graphics with actual depth
- post-processing as design language
- shader experimentation
- restrained composition around experimental visuals
- small playful interactions
- technically interesting moments
- motion that feels exploratory rather than decorative
- visual systems that evolve instead of looping obviously

Future Software needs its **own** language.

Our signature should become:

# DITHERED COMPUTATIONAL FIELDS

---

# PART 1 — REBUILD THE DITHER FIELD

Keep the existing WebGL infrastructure if it is sound.

Do not throw it away merely to use Three.js.

A fullscreen WebGL2 fragment shader is perfectly appropriate.

The new shader should have significantly more visual depth.

---

# VISUAL CONCEPT

The field should feel like several invisible systems interacting.

Think:

- fluid pressure maps
- magnetic fields
- topographic surfaces
- interference
- wave propagation
- signal processing
- computational matter

NOT literal representations of those things.

The image should sit somewhere between:

**fluid simulation × topography × print dithering × generative art**

---

# UNDERLYING FIELD

The current pattern should evolve from simple contours into a layered scalar field.

Build the source luminance from several interacting functions.

For example:

- low-frequency domain-warped noise
- two directional wave systems
- radial deformation
- slow rotational distortion
- local pointer deformation
- very low-frequency breathing

Conceptually:

```text
base field
    ↓
domain warp
    ↓
interference
    ↓
pointer distortion
    ↓
contrast shaping
    ↓
palette quantization
    ↓
ordered dithering
```

The final shader should not visually expose those stages.

It should feel cohesive.

---

# DOMAIN WARPING

Introduce restrained domain warping.

For example:

```glsl
vec2 p = uv;

vec2 warp = vec2(
  fieldA(p + time * 0.03),
  fieldB(p - time * 0.025)
);

p += warp * 0.08;
```

Use whatever mathematical field implementation is appropriate.

Do not blindly copy this pseudocode.

The important point:

The pattern should no longer look like one function being animated.

Different regions should move at subtly different rates.

---

# MULTI-SCALE STRUCTURE

Use at least three spatial scales:

### Macro

Large forms that take several seconds to noticeably shift.

These provide composition.

### Meso

Mid-sized ridges/interference bands that make the visual feel alive.

### Micro

The actual dither matrix and quantized surface detail.

Movement should happen primarily in the underlying field.

The dithering pattern itself should remain spatially stable enough that it does not shimmer.

---

# IMPORTANT — NO DITHER FLICKER

Do NOT animate the Bayer threshold every frame.

Do NOT add random temporal noise directly to individual pixels.

That creates:

- shimmering
- crawling
- eye fatigue
- video compression artifacts

Anchor ordered dithering to screen/pixel coordinates.

Animate the **continuous field underneath the quantization**, not the dither matrix.

---

# BAYER DITHERING

Use actual ordered dithering.

Prefer:

- Bayer 8×8

or compare:

- Bayer 4×4
- Bayer 8×8

and keep whichever produces the most refined result at actual page size.

The pattern should be visible enough to create character but not so coarse that the effect resembles a retro video game.

---

# COLOR QUANTIZATION

Use a limited palette.

Approximately:

**4–6 tonal levels.**

Do not use a smooth RGB gradient after dithering.

Quantize first and deliberately map tones into the site palette.

Create configurable uniforms or constants such as:

```ts
DITHER_PALETTE = [
  ...,
]
```

The palette must derive from the website tokens.

When branding changes later, the shader should be easy to recolor.

---

# THE DITHER SHOULD HAVE DEPTH

Right now it must stop feeling flat.

Introduce extremely restrained lighting-like shaping without turning it into 3D chrome.

Possible approaches:

- gradient magnitude
- approximate surface normals from neighboring field samples
- directional shading
- ridge enhancement
- fwidth-based edge treatment

For example, derive a pseudo-normal from the scalar field.

Do NOT add:

- metallic specular highlights
- bloom
- glass
- chrome
- glossy spheres

Think more:

**embossed print / relief map**

than:

**3D object**

---

# CONTOURS

Keep hints of the current topographic language, but make them one layer of the composition rather than the entire shader.

Some regions can form contours.

Others should dissolve into broader fields.

The pattern should occasionally appear almost geographical and then become abstract again.

---

# POINTER INTERACTION

This is where the field should come alive.

The current pointer interaction, if any, should become more physical.

Do NOT simply set:

```text
shaderPointer = mousePosition
```

Smooth it.

Use spring-like interpolation or exponential damping.

The pointer should feel like a **mass moving through a field**.

Conceptually maintain:

```ts
pointerTarget;
pointerCurrent;
pointerVelocity;
```

The field follows `pointerCurrent`, not the raw event.

---

# POINTER EFFECT

When the pointer approaches the visual:

The field should gently:

- bend
- compress
- part
- produce a subtle wake
- change local phase

Imagine dragging a finger near iron filings under paper.

Do not create a glowing cursor halo.

Do not place a circle around the cursor.

Do not create obvious ripple rings.

The influence should emerge from the field itself.

---

# POINTER VELOCITY

Use pointer velocity lightly.

Slow movement:

> gentle attraction / bending

Fast movement:

> slightly stronger directional wake

Then it dissipates.

This will make the graphic feel physical rather than merely cursor-tracked.

Cap all values.

No violent deformation.

---

# IDLE BEHAVIOR

The visual must remain beautiful without interaction.

Implement slow autonomous evolution.

Use multiple frequencies so there is no obvious loop.

For example:

- one field evolving over ~11 seconds
- another ~17 seconds
- another ~29 seconds

Do not literally reset or loop them at those times.

Use irrational/incommensurate speeds.

The eye should never detect:

> “Oh, the animation restarted.”

---

# BREATHING

Add extremely subtle macro breathing.

Perhaps approximately:

```text
±1–2% field deformation
```

over many seconds.

NOT element scaling.

The graphic itself should breathe internally.

---

# HERO COMPOSITION

Do not trap the dither inside a generic rectangular picture.

Explore improving the existing hero composition while keeping its basic layout.

Possible techniques:

- shader gently bleeds beyond its visual frame
- irregular crop controlled by CSS mask
- dither continues into neighboring grid area at extremely low opacity
- edge of canvas dissolves into ordered pixels
- coordinate annotations align with the field

Do not make it messy.

The typography still owns the hierarchy.

---

# DITHER EDGE DISSOLVE

I want to explore one distinctive effect:

Instead of the shader ending at a perfectly rectangular boundary, allow some edges to dissolve into sparse dithered pixels.

Very subtle.

Think:

```text
solid field
████████████
██████████▓▒
████████▓▒░
██████▓▒░
```

Not literally this pattern.

The visual should appear to transition between:

**continuous image → halftone → page**

This could become part of the brand identity.

Implement with shader alpha/mask or CSS masking if performant.

---

# PART 2 — MAKE THE WEBSITE FEEL ALIVE

Do NOT respond by adding scroll-fade animations everywhere.

Find **specific opportunities**.

I want approximately **5–8 crafted interaction moments across the entire site**, not 40.

---

# 1. HEADER

Keep navigation restrained.

Improve it with:

- precise active state
- tiny text/indicator transition
- tactile CTA press
- very subtle header state shift after leaving the hero

Potential behavior:

At top:

> almost transparent / integrated with page

After scrolling:

> slightly more defined surface or border

Do not make a floating glass pill.

Do not use backdrop blur aggressively.

---

# 2. HERO COPY

Keep initial entrance restrained.

No word explosion.

No letter-by-letter animation.

Possible sequence:

- eyebrow
- headline
- body
- CTA

Use a small stagger.

The dither visual should already be running while text enters.

Nothing should delay usability.

---

# 3. BUTTONS

Polish all primary actions.

On hover:

- arrow shifts approximately 3–5px
- text remains stable
- border/surface response is subtle

On press:

- `scale(0.97)` or equivalent

Do not make the entire button slide around.

Use the animation skill's recommended duration/easing.

---

# 4. WORK / CASE STUDY CARDS

This is a good place for one strong interaction.

When hovering a case study:

Instead of simply scaling the card,

have the media treatment briefly transition:

```text
dithered / quantized
        →
slightly more resolved
```

or the inverse.

A shader-based transition is welcome if inexpensive.

Otherwise use a CSS mask/post-processing overlay.

The card itself should move almost not at all.

Possible:

- media translates 4–8px
- metadata adjusts
- arrow responds

No `scale(1.05)` cards.

---

# 5. SERVICES

The current numbered editorial service grid should remain.

Add subtle relational behavior.

Example:

When hovering/focusing a service row:

- its number becomes more prominent
- divider subtly changes
- associated descriptor shifts by a few pixels
- optional tiny dither fragment evolves nearby

Do not turn each row into a card.

---

# 6. APPROACH SECTION

This section can have one of the most elegant effects.

If the steps currently read something like:

1. Understand
2. Design
3. Build
4. Stay

allow the visual system to progressively evolve as the user reaches each step.

Not an obvious timeline animation.

For example, a thin generative field or line:

```text
understand → sparse
design → structure emerges
build → dense
stay → stable
```

The transitions should be driven via IntersectionObserver.

Do not bind expensive shader updates directly to every scroll event.

---

# 7. PRODUCTION PROOF

This section should have its own environmental shift.

It already uses a darker treatment.

Make the transition into it feel intentional.

Possibilities:

- dither palette inverses
- underlying shader changes phase
- small edge field propagates into the dark surface
- typography enters with a masked reveal

No giant wipe transition.

No full-screen animation.

---

# 8. FOOTER

The footer is an excellent place for delight because the user sees it rarely.

Bring the dither language back.

Create a quieter secondary field.

Not a duplicate of the hero.

Possible state:

- low contrast
- slower
- almost static
- reacts only when pointer enters footer

This creates closure:

> the visual language returns at the end.

---

# ROUTE-SPECIFIC LIFE

Do not make every route visually identical.

Keep the same design system but allow small differences.

## `/services`

Introduce tiny procedural diagrams / abstract system fragments.

No illustrations.

No icons in circles.

---

## `/work`

Make work previews visually richer.

Use the dither language to frame media.

---

## `/work/future-transportation`

This is where more narrative motion is justified.

Create one restrained system-flow diagram showing relationships between:

- operations
- dispatch
- driver mobile
- backend

Keep it high-level.

No confidential infrastructure.

Lines can softly resolve as the section enters.

---

## `/capabilities`

Keep this route more restrained because procurement users may visit it.

Motion should be extremely subtle.

Professional first.

---

## `/about`

Allow one playful graphical detail reflecting experimentation/craft.

---

## `/contact`

Do not place a giant shader behind the form.

Keep the form calm.

A tiny reactive dither element near the heading or success state is enough.

---

# MICRO-TEXTURE

The page currently appears clean.

Add a very small amount of material texture.

Not generic film grain.

Explore:

- sparse ordered pixel texture
- 1px print-like artifacts
- dithered hairlines
- tiny registration marks
- subtle technical coordinates

Use them very sparingly.

The page should still feel luxurious and clean.

---

# SCROLL

Native scrolling only.

NO Lenis.

NO locomotive scroll.

NO scroll hijacking.

NO fake momentum.

NO pinning every section.

Use:

- IntersectionObserver
- CSS
- animation timelines where appropriate

Native scrolling should remain untouched.

---

# DO NOT TURN THIS INTO AN ANIMATION SHOWCASE

Keep large blocks of the site completely still.

Stillness creates contrast.

A beautiful animated field feels more special when surrounded by calm typography.

The site should alternate between:

```text
quiet
↓
small surprise
↓
quiet
↓
visual moment
↓
quiet
```

Not:

```text
animate
animate
animate
animate
animate
```

---

# MOTION SPECIFICATION

Follow the installed Emil Kowalski animation principles.

UI interactions:

approximately **120–220ms**

Marketing/explanatory motion:

can be longer when justified.

Use:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
```

if those tokens or equivalent already exist.

Do not create competing tokens if they already exist.

Never use `transition: all`.

Never use `ease-in` for UI entrance behavior.

---

# SHADER PERFORMANCE

The improved visual must remain extremely performant.

Requirements:

- cap DPR
- adjust canvas resolution for small/mobile devices
- suspend animation when tab hidden
- suspend or throttle when canvas is offscreen
- no React render per frame
- no React render per pointer movement
- cache uniform locations
- avoid allocations inside `requestAnimationFrame`
- clean up RAF
- clean up observers
- clean up listeners
- handle context loss where reasonable

Profile it.

Do not assume performance.

---

# MOBILE

Do not simply run the desktop shader at lower resolution.

Adapt the interaction.

On touch:

- no pointer-following simulation while normal scrolling
- optionally respond briefly to deliberate tap
- stronger idle composition
- simpler field
- lower frequency detail where appropriate

Canvas must use:

```css
pointer-events: none;
```

unless intentional interaction requires otherwise.

Never interfere with scrolling.

---

# REDUCED MOTION

Create a truly designed reduced-motion experience.

For `prefers-reduced-motion`:

- freeze macro movement
- remove pointer physics
- retain a static high-quality dither field
- allow tiny opacity/color transitions
- remove parallax
- preserve visual identity

Do not simply hide all graphical elements.

---

# OPTIONAL — SHADER PRESETS

Architect the shader so it can support several restrained states.

Example:

```ts
type DitherMode = "hero" | "work" | "proof" | "footer";
```

Do not create four separate shaders if one well-designed system can accept different parameters.

Possible configurable inputs:

- warpStrength
- scale
- contourStrength
- quantizationLevels
- fieldSpeed
- pointerStrength
- palette
- contrast
- edgeDissolve
- density

This allows the visual identity to recur without looking copy-pasted.

---

# DEBUG PANEL

During development only, create a lightweight shader tuning panel or debug object if useful.

Tune:

- warp
- speed
- contrast
- quantization
- dither strength
- pointer force
- contour amount

Do not ship the panel to production.

The purpose is to **art-direct**, not merely code.

Spend time tuning.

The first numbers that compile are not necessarily the final design.

---

# IMPORTANT VISUAL TEST

Observe the hero for at least **30 seconds without moving the cursor**.

Ask:

Does it remain interesting?

Then interact with it.

Ask:

Does movement reveal another layer rather than completely changing the artwork?

That is the target.

---

# DITHER QUALITY TEST

Take screenshots at:

- 1× DPR
- 2× DPR
- mobile

Inspect whether:

- pattern is crisp
- pattern does not alias badly
- quantization remains visible
- gradients do not collapse
- field is not muddy
- contour lines are not overpowering
- page compression does not destroy it

Tune accordingly.

---

# IMPORTANT BRAND RULE

Do not add the word “AI” anywhere as part of this visual upgrade.

The shader is generative graphics.

It does not imply that Future Software products are AI-powered.

Our existing transportation dispatch platform is not an AI product.

---

# KEEP THESE ANTI-PATTERNS OUT

Do not introduce:

- neon
- bloom
- glow
- glowing mouse halo
- rainbow shader
- blob gradients
- aurora background
- liquid chrome
- glass bubbles
- fake 3D devices
- particle swarm
- stars
- matrix code
- cursor replacement
- scroll hijacking
- giant text following pointer
- magnetic every-button interactions
- card tilt everywhere
- random bouncing
- excessive parallax
- constant section fade-ups
- framer-motion wrappers around every DOM element

---

# FINAL REVIEW PROCESS

Once implemented:

1. Browse the entire site with `agent-browser`.
2. Capture before/after screenshots.
3. Run `review-animations`.
4. Run `improve-animations`.
5. Apply the findings.
6. Test desktop.
7. Test mobile.
8. Test reduced motion.
9. Test keyboard navigation.
10. Test no-WebGL fallback.
11. Run production build.

Do not stop at an audit.

Fix what you find.

---

# SUCCESS CRITERIA

When finished, the site should still immediately communicate:

> Future Software builds serious software.

But after spending 20–30 seconds with it, the visitor should also understand:

> These people have unusually high craft.

The dither should feel like a **material**, not an effect.

Motion should feel like the website has an internal physics system.

The user should not be able to point to dozens of animations.

They should simply feel that the site is alive.

---

# FINAL RESPONSE

When complete, tell me:

1. Exactly how the shader was changed.
2. Which fields/math were introduced.
3. How dithering and quantization work.
4. What pointer physics were introduced.
5. Which new interaction moments were added.
6. What was intentionally left static.
7. Performance changes.
8. Reduced-motion behavior.
9. Mobile behavior.
10. Results of animation review.
11. Build/typecheck/lint status.

Do not return an implementation proposal.

Make the changes.

The biggest improvement I want is **not “more animation.”** It is giving the site an internal visual system. The hero field should feel like the underlying continuous mathematics is flowing _beneath_ a stable printed dither surface. That difference alone will move it away from “nice WebGL background” toward the kind of crafted post-processing work that makes Maxime’s experiments memorable; his own portfolio explicitly calls out dithering, color quantization, raymarching, and physics-coupled interaction as central explorations. ([Maxime Heckel][1])

One specific effect I'd push the agent hardest on is the **dither edge dissolve**. If executed subtly, that can become uniquely Future Software rather than simply “we also have a shader.”

[1]: https://maximeheckel.com/ "The online home of Maxime's work"
