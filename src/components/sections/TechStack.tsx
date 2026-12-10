import { useRef, useState, type KeyboardEvent } from 'react';
import { TECH_CATEGORIES, ALL_TECH } from '../../data/tech';
import { TechIcon } from '../ui/TechIcon';
import { Marquee } from '../ui/Marquee';

/**
 * Technology showcase: a logo marquee (ambient), category tabs with an accessible
 * roving tabindex, and tool cards whose short descriptions are always visible
 * (no hover-only information).
 */
export function TechStack() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cat = TECH_CATEGORIES[active];

  const onKey = (e: KeyboardEvent) => {
    const n = TECH_CATEGORIES.length;
    let next = active;
    if (e.key === 'ArrowRight') next = (active + 1) % n;
    else if (e.key === 'ArrowLeft') next = (active - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="technology" className="section tech" aria-labelledby="tech-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div className="stack">
            <span className="eyebrow" data-reveal>
              Engineering stack
            </span>
            <h2 id="tech-title" data-reveal>
              The technology behind the solutions.
            </h2>
          </div>
          <p data-reveal>
            We combine the right tools, frameworks and platforms to build solutions around your requirements.
          </p>
        </header>
      </div>

      <Marquee
        label="Technologies we work with"
        size="sm"
        speed={32}
        hoverSpeed={0.1}
        className="tech__marquee"
        items={ALL_TECH.map((t) => (
          <span className="tech-pill" key={t.name}>
            <TechIcon icon={t.icon} name={t.name} size={18} />
            {t.name}
          </span>
        ))}
      />

      <div className="container">
        <div className="tech__panel" data-reveal>
          <div className="tech__tabs" role="tablist" aria-label="Technology categories" onKeyDown={onKey}>
            {TECH_CATEGORIES.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => (tabs.current[i] = el)}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${c.id}`}
                tabIndex={i === active ? 0 : -1}
                className={`tech__tab ${i === active ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="tech__tab-index">0{i + 1}</span>
                <span className="tech__tab-label">{c.label}</span>
                <span className="tech__tab-count">{c.tools.length}</span>
              </button>
            ))}
          </div>
          <div
            className="tech__content"
            role="tabpanel"
            id={`panel-${cat.id}`}
            aria-labelledby={`tab-${cat.id}`}
            key={cat.id}
          >
            <p className="tech__summary">{cat.summary}</p>
            <ul className="tech__grid">
              {cat.tools.map((t, i) => (
                <li key={t.name} className="tool" style={{ ['--i' as string]: i }}>
                  <span className="tool__icon">
                    <TechIcon icon={t.icon} name={t.name} size={24} />
                  </span>
                  <span className="tool__name">{t.name}</span>
                  <span className="tool__note">{t.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
