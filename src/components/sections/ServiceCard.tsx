import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import type { Service } from '../../data/services';
import { useTilt } from '../../motion/useTilt';

/**
 * Service flashcard. Front: what it is + tools. Back: offerings + example deliverables.
 * Flipping is a soft cross-fade with a small lift — no dramatic 3D rotation — and works
 * by click/tap/keyboard so nothing depends on hover.
 */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const [flipped, setFlipped] = useState(false);
  const id = useId();
  useTilt(ref, 3);

  return (
    <div className="svc-cell" data-reveal style={{ ['--reveal-i' as string]: index % 4 }}>
    <article ref={ref} className={`svc ${flipped ? 'is-flipped' : ''}`} aria-labelledby={`${id}-t`}>
      <div className="svc__light" aria-hidden="true" />
      <div className="svc__faces">
        <div className="svc__face svc__front" aria-hidden={flipped}>
          <div className="svc__top">
            <span className="svc__index">{service.index}</span>
            <span className="svc__cat">{service.short}</span>
          </div>
          <h3 id={`${id}-t`} className="svc__title">
            {service.title}
          </h3>
          <p className="svc__desc">{service.description}</p>
          <div className="svc__tools" aria-label="Technologies we work with">
            {service.tools.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="svc__face svc__back" id={`${id}-d`} aria-hidden={!flipped}>
          <div className="svc__cols">
            <div>
              <h4 className="svc__h">What we offer</h4>
              <ul className="svc__list">
                {service.offerings.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="svc__h">Example deliverables</h4>
              <ul className="svc__list svc__list--muted">
                {service.deliverables.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="svc__actions">
        <button
          type="button"
          className="svc__toggle"
          aria-expanded={flipped}
          aria-controls={`${id}-d`}
          onClick={() => setFlipped((f) => !f)}
        >
          {flipped ? <Minus size={15} /> : <Plus size={15} />}
          {flipped ? 'Overview' : 'View service'}
        </button>
        <Link to={`/contact?service=${service.id}#enquiry`} className="svc__cta">
          Discuss project <ArrowUpRight size={16} strokeWidth={1.75} />
        </Link>
      </div>
    </article>
    </div>
  );
}
