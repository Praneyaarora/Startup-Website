# Tech Stack

## Website implementation

| Concern | Choice | Why |
|---|---|---|
| Build | Vite 5 | Fast dev server, simple config |
| UI | React 18 + TypeScript (strict) | Component model, type safety |
| Routing | React Router 6 | Real routes, lazy-loaded pages |
| 3D / particles | three.js (raw, no R3F) + custom GLSL | One focused engine; avoids an extra abstraction layer |
| Motion | GSAP 3 (ScrollTrigger, Flip, quickTo) | Scrubbed timelines, FLIP filtering, smooth interactive tweens |
| Smooth scroll | Lenis | Light wheel inertia on desktop only |
| Interface icons | lucide-react | Consistent stroke icons |
| Brand marks | simple-icons (CC0) | Official brand SVG paths; tree-shaken named imports |
| Fonts | @fontsource Sora + Inter | Self-hosted |
| Lint | ESLint 9 + typescript-eslint + react-hooks | |

React Three Fiber / Drei were considered but not added: the site has a single custom shader
engine, so plain three.js keeps the bundle and lifecycle simpler. three.js and the engine are
lazy-loaded only when a particle scene mounts.

Licences: three.js (MIT), GSAP (free standard licence, includes ScrollTrigger & Flip),
Lenis (MIT), lucide (ISC), simple-icons (CC0 — brand marks remain trademarks of their owners).

## Services' technology catalogue

Shown on the site as tools the studio works with (`src/data/tech.ts`):

- **Data & Analytics** — Python, SQL, Pandas, NumPy, Power BI, Tableau, Excel, Plotly
- **Machine Learning & AI** — Scikit-learn, XGBoost, TensorFlow, PyTorch, Keras, OpenCV, Hugging Face
- **Web Development** — React, Next.js, JavaScript, TypeScript, Node.js, Tailwind CSS, HTML, CSS
- **Backend & Databases** — FastAPI, Express, PostgreSQL, MongoDB, Supabase, Redis
- **Automation & Cloud** — Docker, Git, GitHub, AWS, Google Cloud, Azure, n8n, REST APIs

Per-service tool lists (incl. Jupyter, Matplotlib, Seaborn, Looker Studio, LightGBM, MLflow,
Ultralytics YOLO, LangChain, LangGraph, LLM APIs, GCP) are in `src/data/services.ts`.

## Data structures

```ts
// src/data/projects.ts
type Project = {
  slug: string; name: string; category: string;
  tags: ('Data Analytics'|'Dashboards'|'Machine Learning'|'Computer Vision'|'Websites'|'Web Applications'|'Automation')[];
  summary: string; overview: string; problem: string; solution: string;
  features: { title: string; text: string }[];
  stack: string[]; contactService: string; year: string;
};

// src/data/team.ts
type TeamMember = { name: string; photo?: string; role?: string; bio?: string; links?: { label: string; href: string }[] };

// src/services/submitEnquiry.ts
type Enquiry = { kind: 'enquiry'|'booking'; fullName: string; email: string; phone?: string;
  organization?: string; industry?: string; service?: string; description?: string;
  budget?: string; contactMethod?: string; preferredTimes?: string; timezone?: string };
```

## Future backend integration

1. Supabase table + RLS: `docs/supabase.sql` (insert-only for anonymous visitors).
2. Notifications: Supabase Database Webhook / Edge Function → email (Resend, SES) or Slack.
3. Booking: replace the request dialog with a real scheduler (Cal.com embed or Google Calendar API)
   once availability is managed somewhere authoritative.
4. Spam protection: add Cloudflare Turnstile or hCaptcha to `ContactForm` before going live.
