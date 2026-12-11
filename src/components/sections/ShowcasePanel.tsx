import { useState } from 'react';
import { Globe, MessageCircle, BookOpen, Cpu, Check } from 'lucide-react';

const TABS = [
  {
    id: 'websites',
    label: 'Websites',
    icon: Globe,
    heading: 'Static & Dynamic Websites',
    summary: 'Clean business sites, landing pages, and booking or order portals that look sharp on every phone.',
    points: ['Loads fast on any phone', 'Clear pricing, services & contact', 'Optional admin panel to update anytime'],
    previewTitle: 'yourbusiness.com',
    previewBadge: 'Live Site',
    rows: [
      ['Home & Services', 'Clear layout customers understand fast', 'Ready'],
      ['Booking / Enquiry Form', 'Sends leads straight to your WhatsApp or email', 'Active'],
      ['Easy Updates', 'Edit offers, timings & photos without code', 'Included'],
    ],
  },
  {
    id: 'ai-messaging',
    label: 'WhatsApp & IG AI',
    icon: MessageCircle,
    heading: 'AI WhatsApp & Instagram Manager',
    summary: 'Automatic, polite replies to customer DMs & WhatsApp messages — 24 hours a day.',
    points: ['Answers price, timing & location queries', 'Captures customer leads & bookings', 'Hands over to you whenever needed'],
    previewTitle: 'AI Inbox · WhatsApp + Instagram',
    previewBadge: '24/7 Active',
    rows: [
      ['Customer (WhatsApp)', '“Hi, what is the price for the package?”', '4s reply'],
      ['AI Assistant', 'Shared catalog + prices & asked preferred time', 'Auto'],
      ['Lead Saved', 'Priya · Saturday 4:00 PM · Confirmed', 'Notified'],
    ],
  },
  {
    id: 'smart-catalogs',
    label: 'Smart Catalogs',
    icon: BookOpen,
    heading: 'Smart Catalog & Magazine Designs',
    summary: 'Digital product catalogs and magazine-style menus customers can browse and order from in one tap.',
    points: ['No heavy 40MB PDFs to download', 'Bold magazine layout for photos & prices', 'Tap any item to order on WhatsApp'],
    previewTitle: 'catalog.yourbusiness.com',
    previewBadge: 'Digital Magazine',
    rows: [
      ['01 · Signature Collection', 'Clean cards with prices & sizes', 'Tap to order'],
      ['02 · Festive Combos', 'Magazine-style spreads ready to share', 'Live link'],
      ['03 · QR Menu / Showroom', 'Scan at counter — opens in 1 second', 'QR Ready'],
    ],
  },
  {
    id: 'local-ai-systems',
    label: 'Local AI Systems',
    icon: Cpu,
    heading: 'Proper AI Systems for Local Businesses',
    summary: 'Practical AI tools built around your shop, clinic, salon, or office to cut daily manual work.',
    points: ['Trained on your real prices & rules', 'Automated customer reminders & follow-ups', 'Simple daily summary of leads & orders'],
    previewTitle: 'Daily Business AI Assistant',
    previewBadge: 'Practical AI',
    rows: [
      ['Morning Reminders', '14 appointment alerts sent on WhatsApp', 'Done'],
      ['Bill & Order Helper', 'Summarizes daily totals & pending quotes', 'Updated'],
      ['Repeat Follow-ups', 'Checks in with past customers automatically', 'Running'],
    ],
  },
] as const;

export function ShowcasePanel() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]['id']>('websites');
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section className="section rs-showcase-sec" aria-labelledby="showcase-title">
      <div className="container">
        <header className="section-head section-head--center">
          <span className="eyebrow" data-reveal>
            Interactive preview
          </span>
          <h2 id="showcase-title" data-reveal>
            See what you actually get.
          </h2>
          <p data-reveal>Click a tab below to preview how each service works for your business.</p>
        </header>

        <div className="rs-frame" data-reveal>
          <div className="rs-tabs" role="tablist" aria-label="What we build">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const selected = tab.id === active.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`rs-tab ${selected ? 'is-active' : ''}`}
                  onClick={() => setActiveId(tab.id)}
                >
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div key={active.id} className="rs-panel rs-panel--animate" role="tabpanel">
            <div className="rs-panel__copy">
              <span className="rs-panel__kicker">Included in this service</span>
              <h3 className="rs-panel__title">{active.heading}</h3>
              <p className="rs-panel__summary">{active.summary}</p>
              <ul className="rs-checklist">
                {active.points.map((pt) => (
                  <li key={pt}>
                    <span className="rs-check" aria-hidden="true">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rs-panel__window">
              <div className="rs-win__bar">
                <div className="rs-win__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span className="rs-win__title">{active.previewTitle}</span>
                <span className="rs-win__pill">{active.previewBadge}</span>
              </div>
              <div className="rs-win__rows">
                {active.rows.map(([a, b, c], idx) => (
                  <div className="rs-win__row" key={a} style={{ ['--row-i' as string]: idx }}>
                    <div className="rs-win__text">
                      <strong>{a}</strong>
                      <span>{b}</span>
                    </div>
                    <span className="rs-win__status">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
