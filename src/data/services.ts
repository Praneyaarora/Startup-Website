/**
 * Service catalogue — written in plain, customer-friendly language.
 * `contactValue` matches an option in CONTACT_SERVICES so clicking any service card
 * pre-selects the right option on /contact.
 */
export type Service = {
  id: string;
  index: string;
  title: string;
  short: string;
  summary: string;
  highlights: string[];
  bestFor: string;
  contactValue: string;
};

export const SERVICES: Service[] = [
  {
    id: 'websites',
    index: '01',
    title: 'Static & Dynamic Websites',
    short: 'Websites',
    summary:
      'Clean, fast websites built to represent your business, show your services clearly, and bring in enquiries.',
    highlights: [
      'Static business sites & landing pages',
      'Dynamic booking, order & admin portals',
      'Mobile-friendly, fast & easy to update',
    ],
    bestFor: 'Shops, clinics, salons, restaurants & service businesses',
    contactValue: 'Static & Dynamic Websites',
  },
  {
    id: 'ai-messaging',
    index: '02',
    title: 'AI WhatsApp & Instagram Management',
    short: 'WhatsApp & IG AI',
    summary:
      'Never lose a lead because you were busy. AI replies to customer messages, answers questions, and books orders 24/7.',
    highlights: [
      'Instant replies on WhatsApp & Instagram DMs',
      'Shares prices, menus, locations & timings',
      'Collects customer leads & sends reminders',
    ],
    bestFor: 'Businesses getting daily enquiries on WhatsApp & Instagram',
    contactValue: 'AI WhatsApp & Instagram Management',
  },
  {
    id: 'smart-catalogs',
    index: '03',
    title: 'Smart Catalog & Magazine Designs',
    short: 'Smart Catalogs',
    summary:
      'Modern digital catalogs, interactive lookbooks, and magazine-style menus that customers can browse easily on any phone.',
    highlights: [
      'Clean magazine-style product & service layouts',
      'Tap-to-order on WhatsApp from any item',
      'QR-ready digital menus & shareable links',
    ],
    bestFor: 'Boutiques, cafes, showrooms, real estate & wholesalers',
    contactValue: 'Smart Catalog & Magazine Designs',
  },
  {
    id: 'local-ai-systems',
    index: '04',
    title: 'AI Systems for Local Businesses',
    short: 'Business AI Systems',
    summary:
      'Practical AI tools built around your daily work — not hype. Automate follow-ups, billing summaries, and customer support.',
    highlights: [
      'Custom AI assistants trained on your prices & rules',
      'Automated appointment & payment follow-ups',
      'Simple daily reports & order tracking',
    ],
    bestFor: 'Local shops, offices & multi-branch teams saving manual hours',
    contactValue: 'AI Systems for Local Businesses',
  },
];

/** Options for the contact form's "Service Required" select. */
export const CONTACT_SERVICES = [
  'Static & Dynamic Websites',
  'AI WhatsApp & Instagram Management',
  'Smart Catalog & Magazine Designs',
  'AI Systems for Local Businesses',
  'Complete Business Package',
  'Other',
] as const;

/** Map a URL-friendly id (?service=websites) to a contact option. */
export function serviceFromParam(param: string | null): string {
  if (!param) return '';
  const byId = SERVICES.find((s) => s.id === param);
  if (byId) return byId.contactValue;
  const direct = CONTACT_SERVICES.find((c) => c.toLowerCase() === param.toLowerCase());
  return direct ?? '';
}
