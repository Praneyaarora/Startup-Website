import { SERVICES } from '../../data/services';
import { ServiceCard } from './ServiceCard';

export function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div className="stack">
            <span className="eyebrow" data-reveal>
              Services
            </span>
            <h2 id="services-title" data-reveal>
              Everything your business needs. Under one orbit.
            </h2>
          </div>
          <p data-reveal>
            From understanding your data to building your entire digital platform, we bring different technology
            disciplines together to solve real business problems.
          </p>
        </header>
        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
        <p className="services__note muted" data-reveal>
          Tools listed are technologies we work with — every project uses the stack that fits its requirements.
        </p>
      </div>
    </section>
  );
}
