# ORBIT STUDIO — Website

> Your Ideas. Our Technology. Limitless Possibilities.

Marketing website for ORBIT STUDIO, a software, data science, AI and digital-solutions studio.
Three routes (Home, Our Work, Contact) plus project detail pages, a GLSL particle engine,
a custom cursor system, an eased hover-slowdown marquee and a validated enquiry form.

## Quick start

Requires **Node.js 18+** (tested on Node 22).

```bash
npm install
npm run dev -- --host 127.0.0.1
```

Open **http://127.0.0.1:5173/**. If 5173 is taken, Vite prints the next free port.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload (127.0.0.1:5173) |
| `npm run typecheck` | TypeScript check, no output |
| `npm run lint` | ESLint (TypeScript + React hooks rules) |
| `npm run build` | Type-check + production build into `dist/` |
| `npm run preview` | Serve the production build (127.0.0.1:4173) |

## Routes

| Path | Page |
|---|---|
| `/` | Home — hero, marquee, 8 services, tech stack, industries, process, concept projects |
| `/work` | Our Work — filterable portfolio |
| `/work/:slug` | Project detail (`cafepulse`, `ledgerlens`, `retailorbit`, `visioncheck`, `hospitality-one`) |
| `/contact` | Contact — enquiry form, team, booking request |

Deep links: `/contact?service=machine-learning#enquiry` pre-selects a service;
`&industry=retail` pre-selects an industry. Service ids live in `src/data/services.ts`.

## Project structure

```
src/
  App.tsx                     routes (React Router), lazy-loaded pages
  main.tsx                    fonts + global styles
  data/                       ALL editable content
    services.ts               8 services: offerings, deliverables, tools
    tech.ts                   technology stack categories + icons
    industries.ts             industries, solutions, mockup sample data
    projects.ts               concept projects + portfolio filters
    team.ts                   team profiles (names only — fill in the rest)
  motion/                     motion system (see ANIMATION_SYSTEM.md)
    SmoothScroll.tsx          Lenis (desktop only) + ScrollTrigger sync
    useReveal.ts              on-scroll fade-up reveals
    useMagnetic.ts            magnetic buttons
    useTilt.ts                card perspective + cursor-aware light
    prefs.ts                  reduced-motion, pointer type, device tier, WebGL check
  components/
    particles/                WebGL particle engine (Three.js + GLSL)
    cursor/                   custom cursor
    ui/                       Button, Marquee, Logo, TechIcon
    sections/                 homepage sections + project card
    mockups/                  UI mockups / charts used as project & industry visuals
    contact/                  ContactForm, BookingDialog, TeamCard
    layout/                   Navbar, Footer, Layout (route transitions)
  pages/                      Home, Work, ProjectDetail, Contact, NotFound
  services/submitEnquiry.ts   form submission (Supabase / endpoint / local preview)
  styles/                     tokens.css, base.css, components.css, sections.css, pages.css
docs/supabase.sql             table + RLS policy for enquiries
```

## Editing content

Everything visible on the site comes from `src/data/*`. Examples:

- **Team** — `src/data/team.ts`. Add `photo` (put the image in `public/team/`), `role`, `bio`,
  `links`. Empty fields show a neutral placeholder; nothing is invented.
- **Projects** — `src/data/projects.ts`. Each project's `tags` drive the `/work` filters.
  Visual previews are in `src/components/mockups/ProjectPreview.tsx` (keyed by `slug`).
- **Services** — `src/data/services.ts`. `contactValue` must match an option in `CONTACT_SERVICES`.

## Backend (enquiry form)

The form never pretends to send email. Without configuration it runs in **local preview
mode**: enquiries are stored in the visitor's browser (`localStorage['orbit-enquiries']`) and
the success message says clearly that nothing was sent.

To receive enquiries, copy `.env.example` to `.env.local` and set **one** option:

**Supabase (recommended)**
1. Create a project at supabase.com, open the SQL editor and run `docs/supabase.sql`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Project Settings → API).
3. Restart `npm run dev`. Enquiries and booking requests are inserted into `public.enquiries`
   (insert-only for anonymous users; reading requires your dashboard/service key).
4. For email notifications, add a Supabase Database Webhook or Edge Function on insert.

**Any JSON endpoint** — set `VITE_FORM_ENDPOINT` (Formspree, a serverless function, your API).
The payload is POSTed as JSON.

## Browser support & fallbacks

- No WebGL → a static dot-lattice fallback; every page still works.
- `prefers-reduced-motion` → no smooth scroll, no ambient motion, static marquees, particles
  render one still frame, all content visible immediately.
- Touch devices → native cursor, native scrolling, tap-to-reveal service details.

## Not included / next steps

- Real team photos, roles and bios (placeholders by design).
- Calendar integration — "Book a discussion" sends a booking *request*; no availability is shown.
- Brand marks for Microsoft (Power BI, Excel, Azure), AWS, Tableau and XGBoost are not
  distributed via simple-icons, so these show a neutral text monogram. Swap in official
  SVGs from each vendor's brand kit if you have permission to use them.

See also: `DESIGN_SYSTEM.md`, `ANIMATION_SYSTEM.md`, `TECH_STACK.md`.
