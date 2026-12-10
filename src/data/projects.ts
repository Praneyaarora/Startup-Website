/**
 * Concept / demonstration projects. These are NOT client engagements — the UI labels them
 * clearly as concepts and every number shown in their previews is sample data.
 */
export const WORK_FILTERS = [
  'All',
  'Data Analytics',
  'Dashboards',
  'Machine Learning',
  'Computer Vision',
  'Websites',
  'Web Applications',
  'Automation',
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
    slug: 'cafepulse',
    name: 'CafePulse',
    category: 'Data Analytics / Dashboard',
    tags: ['Data Analytics', 'Dashboards'],
    summary: 'A cafe analytics dashboard concept for revenue, menu performance and stock.',
    overview:
      'CafePulse brings point-of-sale exports, inventory sheets and daily notes into one dashboard so a cafe owner can see how the business is doing in under a minute.',
    problem:
      'Small cafes usually keep sales in the POS, stock in a spreadsheet and supplier orders in a notebook. Owners end up guessing which items earn the most, when to add staff and what to reorder.',
    solution:
      'A cleaned, automated data pipeline feeding a single dashboard: revenue by hour and day, item-level margins, slow movers, and stock levels with reorder alerts — designed to be read on a phone between shifts.',
    features: [
      { title: 'Revenue monitoring', text: 'Daily, weekly and monthly revenue with comparisons to the previous period.' },
      { title: 'Sales trends', text: 'Hour-of-day and day-of-week patterns to plan staffing and promotions.' },
      { title: 'Menu performance', text: 'Units, revenue and margin per item to spot stars and slow movers.' },
      { title: 'Inventory tracking', text: 'Stock levels with simple reorder thresholds per ingredient.' },
      { title: 'Business reporting', text: 'A one-page weekly summary generated automatically.' },
    ],
    stack: ['Python', 'Pandas', 'PostgreSQL', 'Power BI', 'Plotly'],
    contactService: 'Business Intelligence',
    year: 'Concept · 2026',
  },
  {
    slug: 'ledgerlens',
    name: 'LedgerLens',
    category: 'Financial Analytics',
    tags: ['Dashboards', 'Data Analytics', 'Automation'],
    summary: 'A financial reporting and analytics dashboard concept for firms and their clients.',
    overview:
      'LedgerLens turns ledgers, bank statements and invoices into clear financial summaries — built with CA firms and finance teams in mind.',
    problem:
      'Month-end reporting often means copying figures between spreadsheets, reconciling by hand and rebuilding the same charts for every client.',
    solution:
      'Automated extraction and categorisation of financial documents feeding a reporting layer with period comparisons, expense breakdowns and exportable client-ready summaries.',
    features: [
      { title: 'Financial summaries', text: 'Revenue, expenses, profit and cash position at a glance.' },
      { title: 'Revenue & expense reporting', text: 'Breakdowns by category, client, vendor or cost centre.' },
      { title: 'Period comparisons', text: 'Month-on-month, quarter-on-quarter and year-on-year views.' },
      { title: 'Interactive visualizations', text: 'Drill from a total down to the transactions behind it.' },
      { title: 'Performance monitoring', text: 'Configurable thresholds that flag unusual movements.' },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Plotly'],
    contactService: 'Business Intelligence',
    year: 'Concept · 2026',
  },
  {
    slug: 'retailorbit',
    name: 'RetailOrbit',
    category: 'Retail Intelligence',
    tags: ['Data Analytics', 'Dashboards', 'Machine Learning', 'Web Applications'],
    summary: 'A retail analytics platform concept with store-level reporting and demand forecasting.',
    overview:
      'RetailOrbit is a web platform that combines sales, inventory and product data across stores, with a forecasting model to help plan stock.',
    problem:
      'Multi-store retailers struggle to compare branches, often overstock slow items and run out of best sellers because demand is estimated by instinct.',
    solution:
      'A central web application with store-level dashboards, product trend analysis and an ML demand forecast per SKU that feeds suggested reorder quantities.',
    features: [
      { title: 'Sales performance', text: 'Revenue and units by store, category and product.' },
      { title: 'Inventory analytics', text: 'Days of cover, sell-through and low-stock alerts.' },
      { title: 'Product trends', text: 'Rising and falling products with seasonality context.' },
      { title: 'Store-level reporting', text: 'Branch comparisons on the same, fair metrics.' },
      { title: 'Demand forecasting', text: 'Gradient-boosted forecasts with confidence ranges.' },
    ],
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'FastAPI', 'PostgreSQL', 'React', 'Next.js'],
    contactService: 'Machine Learning',
    year: 'Concept · 2026',
  },
  {
    slug: 'visioncheck',
    name: 'VisionCheck',
    category: 'AI / Computer Vision',
    tags: ['Computer Vision', 'Machine Learning'],
    summary: 'A demonstration of image classification and visual recognition with confidence output.',
    overview:
      'VisionCheck demonstrates how a convolutional neural network can inspect product images, classify them and explain how confident it is.',
    problem:
      'Manual visual inspection is slow and inconsistent, and small defects are easy to miss when people review hundreds of items a day.',
    solution:
      'A CNN classifier with an upload interface: images are pre-processed, classified, and returned with class probabilities and highlighted regions of interest for a human reviewer.',
    features: [
      { title: 'Image input', text: 'Upload or capture an image directly in the browser.' },
      { title: 'Model prediction', text: 'A fine-tuned CNN returns the most likely class.' },
      { title: 'Classification output', text: 'Clear pass / review / reject outcomes.' },
      { title: 'Confidence visualization', text: 'Per-class probability bars so results are never a black box.' },
      { title: 'Image analysis', text: 'Bounding boxes around the regions that influenced the prediction.' },
    ],
    stack: ['PyTorch', 'OpenCV', 'Ultralytics YOLO', 'FastAPI', 'React'],
    contactService: 'Computer Vision',
    year: 'Demo · 2026',
  },
  {
    slug: 'hospitality-one',
    name: 'Hospitality One',
    category: 'Web Development',
    tags: ['Websites', 'Web Applications'],
    summary: 'A modern restaurant website and reservation platform concept with an admin view.',
    overview:
      'Hospitality One pairs a fast, elegant restaurant website with a booking system and a simple admin panel for the floor team.',
    problem:
      'Many restaurants rely on phone bookings and outdated websites that are hard to update, so menus go stale and tables go unfilled.',
    solution:
      'A responsive website with an editable menu, a reservation flow with availability rules set by the restaurant, and an admin view to manage bookings and covers.',
    features: [
      { title: 'Restaurant information', text: 'Story, location, hours and contact details that are easy to edit.' },
      { title: 'Menu', text: 'Structured, searchable menu with dietary tags.' },
      { title: 'Booking interface', text: 'Guests choose party size, date and time in a few taps.' },
      { title: 'Responsive design', text: 'Designed for phones first, polished on every screen.' },
      { title: 'Admin management', text: 'A simple dashboard to confirm, move or cancel bookings.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    contactService: 'Website Development',
    year: 'Concept · 2026',
  },
];

export function getProject(slug: string | undefined) {
  return PROJECTS.find((p) => p.slug === slug);
}
