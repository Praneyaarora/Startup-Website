import { MessageSquare, Sparkles, Rocket } from 'lucide-react';

const STEPS = [
  {
    n: '01',
    icon: MessageSquare,
    t: 'Tell us what you need',
    d: 'Share your business, products, or daily bottleneck in plain words — no technical background needed.',
  },
  {
    n: '02',
    icon: Sparkles,
    t: 'We build & connect it',
    d: 'We design your website, smart catalog, or AI system and connect it cleanly to your WhatsApp & Instagram.',
  },
  {
    n: '03',
    icon: Rocket,
    t: 'Launch & stay supported',
    d: 'You get a working system you can actually use every day, with simple guidance and ongoing help.',
  },
];

export function Process() {
  return (
    <section className="section rs-process" aria-labelledby="process-title">
      <div className="container">
        <header className="section-head section-head--center">
          <span className="eyebrow" data-reveal>
            How it works
          </span>
          <h2 id="process-title" data-reveal>
            Simple from day one.
          </h2>
          <p data-reveal>Three straightforward steps to get your website, catalog, or AI system live.</p>
        </header>
        <div className="rs-steps-wrap">
          <div className="rs-steps-track" aria-hidden="true">
            <span className="rs-steps-track__dot" />
          </div>
          <ol className="rs-steps" data-reveal-group>
            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <li className="rs-step" key={s.n} data-reveal>
                  <div className="rs-step__head">
                    <span className="rs-step__num">{s.n}</span>
                    <span className="rs-step__icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
