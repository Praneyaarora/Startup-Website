import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { INDUSTRIES } from '../../data/industries';
import { MiniDashboard } from '../mockups/MockupKit';
import { SERVICES } from '../../data/services';

const serviceId = (contactValue: string) => SERVICES.find((s) => s.contactValue === contactValue)?.id ?? 'other';

/** Industry selector: pick a business type, see a relevant UI mockup and practical solutions. */
export function Industries() {
  const [active, setActive] = useState(0);
  const ind = INDUSTRIES[active];
  const primary = ind.services[0];

  return (
    <section id="industries" className="section industries" aria-labelledby="ind-title">
      <div className="container">
        <header className="section-head">
          <span className="eyebrow" data-reveal>
            Industries
          </span>
          <h2 id="ind-title" data-reveal>
            Technology that fits your business.
          </h2>
          <p data-reveal>
            We are not limited to one industry. These are a few places where our services translate directly into
            practical business value.
          </p>
        </header>

        <div className="ind" data-reveal>
          <ul className="ind__list" role="tablist" aria-label="Industries" aria-orientation="vertical">
            {INDUSTRIES.map((x, i) => (
              <li key={x.id} role="presentation">
                <button
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="ind-panel"
                  className={`ind__item ${i === active ? 'is-active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <span className="ind__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ind__name">{x.name}</span>
                  <ArrowUpRight className="ind__arrow" size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <div id="ind-panel" role="tabpanel" className="ind__panel" key={ind.id} aria-live="polite">
            <div className="ind__copy">
              <h3 className="ind__title">{ind.name}</h3>
              <p className="muted">{ind.intro}</p>
              <ul className="ind__solutions">
                {ind.solutions.map((s) => (
                  <li key={s}>
                    <Check size={15} strokeWidth={2} aria-hidden="true" /> {s}
                  </li>
                ))}
              </ul>
              <Link
                className="ulink ulink--arrow"
                to={`/contact?service=${serviceId(primary)}&industry=${ind.id}#enquiry`}
              >
                {ind.id === 'other' ? 'Tell us what you need' : 'Discuss a project like this'}
                <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="ind__mock">
              <MiniDashboard spec={ind.mockup} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
