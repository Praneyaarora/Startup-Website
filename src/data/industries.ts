import type { MockupSpec } from '../components/mockups/types';

export type Industry = {
  id: string;
  name: string;
  intro: string;
  solutions: string[];
  services: string[]; // contact service values this industry usually needs
  mockup: MockupSpec;
};

/** Mockup numbers below are illustrative sample data for UI previews — not client results. */
export const INDUSTRIES: Industry[] = [
  {
    id: 'cafes',
    name: 'Cafes & Restaurants',
    intro: 'Know which items sell, when you are busiest and what to restock — and let customers book online.',
    solutions: [
      'Sales analytics',
      'Menu performance dashboards',
      'Inventory management',
      'Website development',
      'Online reservation systems',
      'Customer insights',
    ],
    services: ['Static & Dynamic Websites', 'Smart Catalog & Magazine Designs'],
    mockup: {
      title: 'Menu performance · sample data',
      kpis: [
        { label: 'Orders', value: '1,284' },
        { label: 'Avg. ticket', value: '₹412' },
        { label: 'Top item', value: 'Cold brew' },
      ],
      bars: {
        label: 'Units sold by item',
        items: [
          ['Cold brew', 92],
          ['Cappuccino', 81],
          ['Croissant', 64],
          ['Avocado toast', 48],
          ['Matcha', 37],
        ],
      },
    },
  },
  {
    id: 'hospitality',
    name: 'Bars & Hospitality',
    intro: 'Bring bookings, revenue and guest information into one place so the team can plan the night.',
    solutions: ['Business reporting', 'Reservation platforms', 'Revenue dashboards', 'Digital presence', 'Customer management'],
    services: ['Static & Dynamic Websites', 'AI WhatsApp & Instagram Management'],
    mockup: {
      title: 'Tonight · reservations',
      kpis: [
        { label: 'Covers', value: '146' },
        { label: 'Tables', value: '38 / 44' },
        { label: 'Walk-ins', value: '12' },
      ],
      rows: [
        ['19:00', 'Table 4 · 6 guests', 'Confirmed'],
        ['19:30', 'Bar seating · 2', 'Seated'],
        ['20:15', 'Private room · 12', 'Deposit paid'],
        ['21:00', 'Table 11 · 4', 'Pending'],
      ],
    },
  },
  {
    id: 'ca-firms',
    name: 'CA Firms & Accountants',
    intro: 'Automate document handling and give clients clear, always-current financial reports.',
    solutions: [
      'Financial reporting dashboards',
      'Document automation',
      'Client management systems',
      'Data extraction',
      'Workflow automation',
    ],
    services: ['AI Systems for Local Businesses', 'Static & Dynamic Websites'],
    mockup: {
      title: 'Document intake · auto-extracted',
      kpis: [
        { label: 'Docs today', value: '214' },
        { label: 'Auto-filled', value: '186' },
        { label: 'For review', value: '28' },
      ],
      rows: [
        ['Invoice_0921.pdf', 'GSTIN · amount · date', 'Extracted'],
        ['Bank_Stmt_Aug.pdf', '142 transactions', 'Reconciling'],
        ['Form16_Client.pdf', 'Salary · TDS', 'Extracted'],
        ['Receipt_scan.jpg', 'Low image quality', 'Review'],
      ],
    },
  },
  {
    id: 'retail',
    name: 'Retail Stores',
    intro: 'See what sells, forecast demand and keep the right stock on the shelf — online and offline.',
    solutions: ['Sales analytics', 'Inventory tracking', 'Product performance dashboards', 'Demand forecasting', 'E-commerce websites'],
    services: ['Smart Catalog & Magazine Designs', 'AI WhatsApp & Instagram Management'],
    mockup: {
      title: 'Weekly sales vs forecast',
      kpis: [
        { label: 'Revenue', value: '₹8.4L' },
        { label: 'Sell-through', value: '71%' },
        { label: 'Low stock', value: '9 SKUs' },
      ],
      line: { label: 'Actual vs forecast', a: [32, 38, 35, 44, 49, 46, 58, 61], b: [30, 36, 39, 42, 47, 51, 55, 60] },
    },
  },
  {
    id: 'malls',
    name: 'Shopping Malls',
    intro: 'Centralise footfall, tenant and operations data into dashboards management actually uses.',
    solutions: ['Visitor analytics', 'Tenant reporting', 'Centralized dashboards', 'Operations management', 'Digital information platforms'],
    services: ['Smart Catalog & Magazine Designs', 'Static & Dynamic Websites'],
    mockup: {
      title: 'Footfall by hour · sample week',
      kpis: [
        { label: 'Visitors', value: '42.6k' },
        { label: 'Peak', value: 'Sat 6 PM' },
        { label: 'Tenants', value: '118' },
      ],
      heat: {
        rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        cols: 10,
        seed: 7,
      },
    },
  },
  {
    id: 'startups',
    name: 'Startups & Small Businesses',
    intro: 'Go from idea to a working product quickly — website, MVP, analytics and automation included.',
    solutions: ['Business websites', 'Custom software', 'Analytics', 'Automation', 'MVP development', 'AI integrations'],
    services: ['AI Systems for Local Businesses', 'Static & Dynamic Websites'],
    mockup: {
      title: 'MVP roadmap',
      kpis: [
        { label: 'Sprint', value: '3 of 6' },
        { label: 'Features', value: '14' },
        { label: 'Shipped', value: '9' },
      ],
      rows: [
        ['Auth & onboarding', 'Week 1–2', 'Done'],
        ['Core workflow', 'Week 2–4', 'Done'],
        ['Payments', 'Week 4–5', 'In progress'],
        ['Analytics & launch', 'Week 5–6', 'Planned'],
      ],
    },
  },
  {
    id: 'other',
    name: 'Other Businesses',
    intro:
      "Your industry doesn't have to fit into a predefined category. Tell us what you need and we'll explore the right technology solution.",
    solutions: ['Discovery session', 'Process mapping', 'Solution architecture', 'Prototype', 'Build & support'],
    services: ['Other'],
    mockup: {
      title: 'Your requirement → solution',
      kpis: [
        { label: 'Problem', value: 'Yours' },
        { label: 'Approach', value: 'Tailored' },
        { label: 'Stack', value: 'Best fit' },
      ],
      rows: [
        ['Understand', 'Your process & data', 'Step 1'],
        ['Strategize', 'Architecture & scope', 'Step 2'],
        ['Build', 'Iterative delivery', 'Step 3'],
        ['Launch', 'Support & improve', 'Step 4'],
      ],
    },
  },
];
