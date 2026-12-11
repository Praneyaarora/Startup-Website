import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Globe, MessageCircle, BookOpen, Cpu } from 'lucide-react';
import type { Service } from '../../data/services';
import { useTilt } from '../../motion/useTilt';
import { ServiceMiniGraphic } from './ServiceMiniGraphic';

const ICONS: Record<string, typeof Globe> = {
  websites: Globe,
  'ai-messaging': MessageCircle,
  'smart-catalogs': BookOpen,
  'local-ai-systems': Cpu,
};

export function ServiceCard({ service }: { service: Service; index?: number }) {
  const cardRef = useRef<HTMLElement>(null);
  useTilt(cardRef, 3);
  const Icon = ICONS[service.id] ?? Globe;

  return (
    <article ref={cardRef} className="rs-svc" data-reveal>
      <div className="rs-svc__light" aria-hidden="true" />
      <div className="rs-svc__top">
        <span className="rs-svc__icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.75} />
        </span>
        <span className="rs-svc__index">{service.index}</span>
      </div>

      <ServiceMiniGraphic id={service.id} />

      <h3 className="rs-svc__title">{service.title}</h3>
      <p className="rs-svc__summary">{service.summary}</p>
      <ul className="rs-checklist rs-svc__list">
        {service.highlights.map((item) => (
          <li key={item}>
            <span className="rs-check" aria-hidden="true">
              <Check size={13} strokeWidth={2.5} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="rs-svc__foot">
        <span className="rs-svc__best">Best for: {service.bestFor}</span>
        <Link to={`/contact?service=${service.id}#enquiry`} className="rs-svc__cta">
          Ask about this <ArrowUpRight size={15} strokeWidth={1.75} />
        </Link>
      </div>
    </article>
  );
}
