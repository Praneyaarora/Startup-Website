# Animation System

Motion is deliberately restrained. Every animation belongs to one of three categories:

| Category | Purpose | Examples |
|---|---|---|
| **Ambient** | Slow life in the environment | Particle drift & information flow, slow formation "breathing", marquee travel, footer data wave |
| **Interactive** | Response to the visitor | Cursor + follower ring, particle displacement field, magnetic buttons, card tilt + light, marquee slowdown, filter indicator |
| **Narrative** | Explains or transitions | Hero network → data surface on scroll, section reveals, process timeline fill, portfolio FLIP filtering, chart draw-ins, route fade |

Rules: no bounce, no scroll-jacking or pinning, no text animation that delays reading
(hero entrance completes in < 1 s), nothing hidden behind hover on touch devices.

## Reduced motion

`prefers-reduced-motion: reduce` disables: Lenis smooth scrolling, reveal transitions, hero
entrance, ambient particle motion (one still frame is rendered), marquee movement (replaced by
a static wrapped list), cursor lag (ring snaps). Global CSS shortens any remaining transitions.

## Custom cursor — `components/cursor/Cursor.tsx`

- Small 6px dot (exact position) + 34px ring interpolated with frame-rate-independent
  exponential smoothing (`k = 1 − e^(−16·dt)`).
- States, resolved from the element under the pointer:
  - `link` (a, button, tabs, labels, selects) → ring grows to 52px with faint fill
  - `view` (`data-cursor="view"`, project cards) → solid 84px disc with label ("View"/"Next")
  - `text` (inputs, textareas) → custom cursor hides, native I-beam shows
  - pressed → ring contracts
- Only mounted for `(hover: hover) and (pointer: fine)`. The native cursor is hidden
  (`html.has-custom-cursor`) only after the first real mouse move.

## Particle engine — `components/particles/`

| File | Role |
|---|---|
| `formations.ts` | Generates typed arrays for each formation (seeded, deterministic) |
| `shaders.ts` | GLSL: shared position function, points + lines shaders |
| `ParticleEngine.ts` | Three.js renderer, lifecycle, cursor ray-casting, morph, disposal |
| `ParticleField.tsx` | React wrapper: lazy-loads three.js, density by device tier, fallback |

**Formations**
- `hero` — a 5-layer neural network (3×3 → 4×4 → 5×5 → 4×4 → 3×3 node grids). Each node is a
  shaded core with a fine ring of micro-points; inter-layer synapses carry flow particles
  (information moving left → right); depth dust. Morph target: an analytics surface (heightfield).
- `network` — 7 clusters of connected nodes (capabilities) with sparse inter-cluster data flow.
  Used behind the Work and Contact heroes.
- `wave` — a data waveform grid; footer band.

**Sharpness** — sprites are analytic anti-aliased discs (`smoothstep` over ~1 device pixel),
large nodes get subtle spherical shading, sub-pixel particles are clamped to 1.6 device px and
faded instead of blurred. No bloom/post-processing; normal alpha blending (not additive) so
points never wash out. Depth is conveyed by size attenuation and distance fade.

**Cursor field** (GPU) — the pointer is ray-cast onto the z=0 plane; in the vertex shader each
particle within `uMouseRadius` is pushed radially (smoothstep² falloff), dragged slightly along
the cursor's damped velocity, lifted in z and brightened. Field strength eases in/out over ~0.3 s,
so particles glide back to rest. Lines share the same function, so connections stay attached.

**Scroll morph** — the hero passes `{ morph, shift }` on scroll; the engine eases toward them.
Each particle departs at a slightly different moment (`aRand` stagger). `shift` keeps the
formation centred in the still-visible part of the hero.

**Performance** — one draw call for points, one for lines; all animation in shaders. DPR capped
(2, or 1.5 on low-tier); density scaled by device tier (1 / 0.7 / 0.42) — counts drop, never
sharpness. Rendering pauses when off-screen (IntersectionObserver) or the tab is hidden.
`destroy()` disposes geometry, materials and the WebGL context on route change.

## Marquee — `components/ui/Marquee.tsx`

- `requestAnimationFrame` controller; position `x -= v·dt`, wrapped by the measured width of one
  content set (content is duplicated until it covers 2× the viewport, so there is never a gap).
- Velocity eases toward a target: `v += (target − v)·(1 − e^(−dt/τ))`, τ = 0.55 s.
  Hover (mouse only) sets `target = speed × 0.12` → it glides down to a crawl; leaving restores
  full speed with the same easing. No CSS animation restarts.
- Pauses off-screen / in background tabs. Reduced motion → static, wrapped, readable list.
- Placement: under the hero (xl), inside the tech section (logos), top of the footer (md).

## Other interactions

| Interaction | File | Detail |
|---|---|---|
| Magnetic buttons | `motion/useMagnetic.ts` | `gsap.quickTo` x/y, max 6px, eases back on leave |
| Card tilt + light | `motion/useTilt.ts` | ≤ 3° perspective; sets `--mx/--my` for a radial light + lit border |
| Service flashcards | `ServiceCard.tsx` | Cross-fade + 14px slide between faces (no 3D flip) |
| Reveals | `motion/useReveal.ts` | IntersectionObserver adds `.is-revealed`; 18px fade-up, 70ms stagger |
| Process timeline | `Process.tsx` | ScrollTrigger (scrubbed, not pinned) drives `--progress`; steps light up |
| Portfolio filtering | `pages/Work.tsx` | GSAP Flip: items move to new positions; entering items fade up |
| Nav active state | `Navbar.tsx` | Pill slides to hovered link, returns to the active route |
| Smooth scrolling | `motion/SmoothScroll.tsx` | Lenis, lerp 0.14, desktop wheel only; synced to ScrollTrigger |
| Route transition | `Layout.tsx` | 420ms opacity fade of `<main>` + scroll to top |
