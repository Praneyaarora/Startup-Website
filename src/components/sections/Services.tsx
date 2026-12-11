import { SERVICES } from '../../data/services';
import { ServiceCard } from './ServiceCard';

export function Services() {
  return (
    <section id="services" className="section rs-services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head section-head--center">
          <span className="eyebrow" data-reveal>
            What we offer
          </span>
          <h2 id="services-title" data-reveal>
            Four practical services. Everything clearly explained.
          </h2>
          <p data-reveal>
            Whether you need a simple website, automated WhatsApp &amp; Instagram replies, a digital catalog, or an AI
            system for your business, you can pick just what you need.
          </p>
        </header>
        <div className="rs-svc-grid" data-reveal-group>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
