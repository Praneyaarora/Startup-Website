/**
 * Practical example concepts showing what we build for local & growing businesses.
 */
export const WORK_FILTERS = [
  'All',
  'Websites',
  'WhatsApp & IG AI',
  'Smart Catalogs',
  'Business AI',
] as const;

export type WorkFilter = (typeof WORK_FILTERS)[number];

export type Project = {
  slug: string;
  name: string;
  category: string;
  tags: Exclude<WorkFilter, 'All'>[];
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  features: { title: string; text: string }[];
  stack: string[];
  contactService: string;
  year: string;
};

export const PROJECTS: Project[] = [
  {
    slug: 'hospitality-one',
    name: 'Local Business Website & Booking',
    category: 'Static & Dynamic Website',
    tags: ['Websites'],
    summary: 'A clean, fast website with service details, pricing, and instant customer booking.',
    overview:
      'Built so customers immediately understand what you offer, check availability, and book or enquire in under 30 seconds on their phone.',
    problem:
      'Many local businesses rely on slow or outdated links where customers cannot easily find prices, timings, or how to book.',
    solution:
      'A mobile-first static or dynamic website with clear pages, an easy-to-edit menu/service list, and a simple admin view for incoming bookings.',
    features: [
      { title: 'Clear offer & pricing', text: 'Visitors see what you do and what it costs right away.' },
      { title: 'Fast on mobile', text: 'Loads quickly even on ordinary mobile connections.' },
      { title: 'Online booking / enquiry', text: 'Customers pick a slot or send details in a few taps.' },
      { title: 'Simple admin control', text: 'Update timings, offers, or bookings without touching code.' },
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Supabase'],
    contactService: 'Static & Dynamic Websites',
    year: 'Example · 2026',
  },
  {
    slug: 'cafepulse',
    name: '24/7 WhatsApp & IG Assistant',
    category: 'AI WhatsApp & Instagram Management',
    tags: ['WhatsApp & IG AI', 'Business AI'],
    summary: 'Smart reply assistant that answers customer DMs & WhatsApp messages and books orders.',
    overview:
      'Automatically handles common customer messages on WhatsApp and Instagram DMs using your real catalog, prices, and business hours.',
    problem:
      'Owners miss enquiries while serving walk-in customers or after closing hours, losing ready-to-buy leads.',
    solution:
      'An AI assistant connected to WhatsApp and Instagram that answers politely in seconds, collects order/booking details, and hands off to you when needed.',
    features: [
      { title: 'Instant DM & WhatsApp replies', text: 'Answers price, stock, and timing questions 24/7.' },
      { title: 'Smart lead capture', text: 'Collects customer name, item interest, and preferred time.' },
      { title: 'Automated follow-ups', text: 'Sends gentle booking confirmations and reminders.' },
      { title: 'Human handoff anytime', text: 'You can step into any chat with one click.' },
    ],
    stack: ['Node.js', 'FastAPI', 'LLM APIs', 'n8n'],
    contactService: 'AI WhatsApp & Instagram Management',
    year: 'Example · 2026',
  },
  {
    slug: 'retailorbit',
    name: 'Digital Lookbook & Smart Catalog',
    category: 'Smart Catalog & Magazine Design',
    tags: ['Smart Catalogs', 'Websites'],
    summary: 'An interactive magazine-style product catalog customers can browse and order from on WhatsApp.',
    overview:
      'Replaces bulky 40MB PDFs with a clean, interactive magazine link that opens fast on WhatsApp and Instagram.',
    problem:
      'Heavy PDF catalogs are hard to zoom on phones, never stay updated when prices change, and require customers to screenshot products to order.',
    solution:
      'A sleek digital magazine catalog with categories, clear photos, prices, and a direct "Order on WhatsApp" button on every item.',
    features: [
      { title: 'Magazine-grade layout', text: 'Clean editorial spacing that makes products look premium.' },
      { title: 'One-tap WhatsApp order', text: 'Customers send the exact product name & price in one tap.' },
      { title: 'Instant price updates', text: 'Change stock or pricing once — every shared link updates.' },
      { title: 'QR code ready', text: 'Works great on tables, packaging, and showroom counters.' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    contactService: 'Smart Catalog & Magazine Designs',
    year: 'Example · 2026',
  },
  {
    slug: 'ledgerlens',
    name: 'Local Shop AI Operations System',
    category: 'AI Systems for Local Businesses',
    tags: ['Business AI'],
    summary: 'Practical AI tools for daily customer queries, invoice/bill summaries, and repeat reminders.',
    overview:
      'A simple behind-the-scenes AI system tailored for local shops, clinics, and service teams to cut repetitive manual work.',
    problem:
      'Small teams spend hours every evening replying to repeat questions, checking messy spreadsheets, and chasing pending follow-ups.',
    solution:
      'A focused AI workflow that reads incoming orders or bills, updates a clean daily summary, and sends timely customer updates automatically.',
    features: [
      { title: 'Daily summary in plain English', text: 'See today’s enquiries, orders, and pending tasks.' },
      { title: 'Document & bill reading', text: 'Pulls totals and customer info from uploaded bills.' },
      { title: 'Repeat customer reminders', text: 'Friendly check-ins for renewals, refills, or visits.' },
      { title: 'Built around your rules', text: 'Follows your exact pricing, discounts, and working hours.' },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LLM APIs'],
    contactService: 'AI Systems for Local Businesses',
    year: 'Example · 2026',
  },
];

export function getProject(slug: string | undefined) {
  return PROJECTS.find((p) => p.slug === slug);
}
