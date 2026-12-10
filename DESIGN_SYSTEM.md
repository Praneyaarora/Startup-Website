# Design System

All tokens live in `src/styles/tokens.css`. Never hard-code a colour elsewhere — use the
variables (or the `--rgb-*` channels for alpha).

## Colour — the six-colour palette

| Token | Hex | Role |
|---|---|---|
| `--c-abyss` | `#06141B` | Main background (Deep Abyss) |
| `--c-navy` | `#11212D` | Navbar, footer, secondary backgrounds (Midnight Navy) |
| `--c-slate` | `#253745` | Cards, surfaces, panels (Slate Blue) |
| `--c-steel` | `#4A5C6A` | Borders, dividers, subtle accents (Steel Grey) |
| `--c-mist` | `#9BA8AB` | Secondary text, muted UI (Mist Grey) |
| `--c-platinum` | `#CCD0CF` | Primary text, headings, highlights, primary buttons (Soft Platinum) |

Semantic aliases: `--bg`, `--bg-elev`, `--surface`, `--border`, `--border-strong`, `--text`,
`--text-muted`, `--text-faint`, `--focus`. The only off-palette colour is `--danger`
(`#D9A5A0`, a desaturated tone used solely for form errors so they're distinguishable).

Gradients are always built from these colours (e.g. slate → navy surfaces, steel radial light).
No purple, pink or electric blue.

Contrast: platinum on abyss ≈ 12:1, mist on abyss ≈ 7.6:1 (both WCAG AAA), mist on slate cards ≈ 5:1 (AA).

## Typography

| Use | Font | Notes |
|---|---|---|
| Headings, buttons, labels | **Sora** 400–700 | Uppercase for section titles, tight tracking (−0.02 to −0.05em) |
| Body | **Inter** 400–600 | 16px base, 1.6 line-height |
| Eyebrows, metadata, indices | system monospace | 12px, 0.12–0.16em tracking, uppercase |

Fonts are self-hosted via `@fontsource` (no external font requests).

Fluid scale: `--fs-xs` … `--fs-2xl`, `--fs-hero` use `clamp()` so type scales smoothly
between mobile and desktop.

## Spacing & layout

- 8-point scale: `--s-1` (4px) → `--s-10` (128px).
- Section rhythm: `--section-y` (clamp 80–144px).
- Container: 1240px max + fluid gutter `--gutter`.
- Radii: 6 / 12 / 18px; pills use 999px.

## Components

| Component | Where | Notes |
|---|---|---|
| Button (`primary`, `ghost`) | `components/ui/Button.tsx` | Fill rises on hover, arrow swaps diagonally, magnetic wrapper |
| Underline link `.ulink` | `components.css` | Underline draws left→right on hover, retracts right |
| Chip `.chip` | `components.css` | Tool/tech tags |
| Service flashcard `.svc` | `ServiceCard.tsx` | Front/back faces, tilt, cursor light, Discuss CTA |
| Project card `.pcard` | `ProjectCard.tsx` | Mockup preview, "Concept project" badge, "View" cursor |
| Mockup window `.mk-window` | `MockupKit.tsx` | Window chrome + "Sample data" tag; KPIs, bars, line, rows, heatmap |
| Form field `.field` | `components.css` | Focus ring + animated bottom bar, inline error, prefill highlight |
| Marquee | `Marquee.tsx` | `xl` (hero strip), `md` (footer), `sm` (tech logos) |

## Content rules

- Concept projects are always labelled "Concept project" / "Demo"; mockup numbers are
  labelled sample data. No client logos, testimonials or performance claims.
- Team: names only until real details are provided.
- Technologies are "tools we work with", not promises for every project.
