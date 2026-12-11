import { useState } from 'react';
import { Check, MessageCircle, BookOpen } from 'lucide-react';
import { Button } from '../ui/Button';

const CATALOG_ITEMS = [
  { cat: 'Edition 01', name: 'Signature Gift Box', desc: 'Curated festive box · Custom branding included', price: '₹1,450', action: 'Order on WA' },
  { cat: 'Edition 02', name: 'Starter Business Pack', desc: 'Ready-to-ship bundle · Same-day local dispatch', price: '₹2,200', action: 'Order on WA' },
  { cat: 'Edition 03', name: 'Custom Bulk Order', desc: 'Special pricing for events, offices & stores', price: 'Quote', action: 'Ask AI' },
];

export function FeatureSplits() {
  const [tappedIdx, setTappedIdx] = useState<number | null>(null);

  const handleTap = (idx: number) => {
    setTappedIdx(idx);
    window.setTimeout(() => setTappedIdx((cur) => (cur === idx ? null : cur)), 1800);
  };

  return (
    <section className="section rs-splits" aria-label="How our systems help daily">
      <div className="container rs-splits__stack">
        {/* Split 1: WhatsApp & Instagram AI */}
        <div className="rs-split" data-reveal>
          <div className="rs-split__copy">
            <span className="eyebrow">WhatsApp &amp; Instagram AI</span>
            <h2>Reply to every customer in seconds, even when you are busy.</h2>
            <p className="muted">
              Instead of missing messages while helping walk-in customers, your AI assistant answers prices, shares
              your catalog, and books appointments automatically.
            </p>
            <ul className="rs-checklist">
              <li>
                <span className="rs-check" aria-hidden="true">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span>Works inside your existing WhatsApp &amp; Instagram</span>
              </li>
              <li>
                <span className="rs-check" aria-hidden="true">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span>Trained only on your real prices, hours &amp; offers</span>
              </li>
              <li>
                <span className="rs-check" aria-hidden="true">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span>Step into any conversation yourself anytime</span>
              </li>
            </ul>
            <div>
              <Button to="/contact?service=ai-messaging#enquiry" variant="ghost">
                Set Up WhatsApp &amp; IG AI
              </Button>
            </div>
          </div>

          <div className="rs-split__card">
            <div className="rs-mock-head">
              <MessageCircle size={16} strokeWidth={1.75} />
              <span>AI Customer Chat · Sample</span>
              <span className="rs-mock-tag">
                <i className="rs-live-dot" aria-hidden="true" /> Auto-replied
              </span>
            </div>
            <div className="rs-chat">
              <div className="rs-chat__msg rs-chat__msg--in">
                <small>Customer · Instagram DM</small>
                <p>Hi! Are you open tomorrow? Also can you share your menu &amp; prices?</p>
              </div>
              <div className="rs-chat__msg rs-chat__msg--out">
                <small>AI Assistant · Replied in 3s</small>
                <p>
                  Yes! We are open 10 AM – 9 PM tomorrow. Here is our smart catalog link. Would you like me to reserve
                  a slot for you?
                </p>
              </div>
              <div className="rs-chat__msg rs-chat__msg--in">
                <small>Customer</small>
                <p>Yes please, 5:30 PM for 2 people.</p>
              </div>
              <div className="rs-chat__summary">
                <strong>Lead saved &amp; confirmed</strong>
                <span>Sent directly to owner WhatsApp</span>
              </div>
            </div>
          </div>
        </div>

        {/* Split 2: Smart Catalog & Magazine Designs */}
        <div className="rs-split rs-split--reverse" data-reveal>
          <div className="rs-split__copy">
            <span className="eyebrow">Smart Catalogs &amp; Websites</span>
            <h2>Turn messy PDFs into a clean digital magazine customers love browsing.</h2>
            <p className="muted">
              A clear website and smart catalog make your business look trustworthy in 5 seconds. Customers tap an item
              and send the exact order straight to your WhatsApp.
            </p>
            <ul className="rs-checklist">
              <li>
                <span className="rs-check" aria-hidden="true">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span>Opens instantly on any phone — no heavy downloads</span>
              </li>
              <li>
                <span className="rs-check" aria-hidden="true">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span>Magazine-style cards with clear pricing &amp; categories</span>
              </li>
              <li>
                <span className="rs-check" aria-hidden="true">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span>Update prices once — every shared link updates live</span>
              </li>
            </ul>
            <div>
              <Button to="/contact?service=smart-catalogs#enquiry" variant="ghost">
                Design Your Smart Catalog
              </Button>
            </div>
          </div>

          <div className="rs-split__card">
            <div className="rs-mock-head">
              <BookOpen size={16} strokeWidth={1.75} />
              <span>Smart Catalog · Tap any item to preview</span>
              <span className="rs-mock-tag">Interactive</span>
            </div>
            <div className="rs-catalog">
              {CATALOG_ITEMS.map((item, idx) => {
                const tapped = tappedIdx === idx;
                return (
                  <div className={`rs-catalog__item ${tapped ? 'is-tapped' : ''}`} key={item.name}>
                    <div className="rs-catalog__meta">
                      <span className="rs-catalog__cat">{item.cat}</span>
                      <strong>{item.name}</strong>
                      <p>{item.desc}</p>
                    </div>
                    <div className="rs-catalog__right">
                      <span className="rs-catalog__price">{item.price}</span>
                      <button
                        type="button"
                        className="rs-catalog__btn"
                        onClick={() => handleTap(idx)}
                      >
                        {tapped ? 'Sent to WA ✓' : item.action}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
