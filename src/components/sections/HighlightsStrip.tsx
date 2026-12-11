import { Clock, Smartphone, Sparkles, Store } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: 'Easy to Understand',
    text: 'Clear pages and simple systems — no confusing technical jargon.',
  },
  {
    icon: Smartphone,
    title: 'Made for Mobile',
    text: 'Every site and catalog opens fast and looks sharp on phones.',
  },
  {
    icon: Clock,
    title: '24/7 AI Replies',
    text: 'Never miss a WhatsApp or Instagram customer enquiry after hours.',
  },
  {
    icon: Store,
    title: 'Built for Local Business',
    text: 'Practical tools tailored for shops, clinics, cafes, salons & offices.',
  },
];

export function HighlightsStrip() {
  return (
    <section className="rs-highlights" aria-label="Why businesses choose us">
      <div className="container">
        <div className="rs-highlights__grid" data-reveal-group>
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div className="rs-highlight" key={item.title} data-reveal>
                <span className="rs-highlight__icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
