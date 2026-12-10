import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../motion/prefs';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { n: '01', t: 'Understand', d: 'We understand your business, requirements and operational challenges.', o: ['Discovery call', 'Process & data review', 'Success criteria'] },
  { n: '02', t: 'Strategize', d: 'We define the right technical approach and solution architecture.', o: ['Solution architecture', 'Scope & milestones', 'Stack selection'] },
  { n: '03', t: 'Build', d: 'We design, develop, test and refine your solution.', o: ['Iterative sprints', 'Reviews & demos', 'Testing & QA'] },
  { n: '04', t: 'Launch & Support', d: 'We deliver your solution and help you move forward.', o: ['Deployment', 'Handover & training', 'Ongoing improvement'] },
];

/**
 * Narrative motion: a connected timeline whose progress line fills with scroll position
 * (scrubbed, not pinned) and lights each stage as it is reached.
 */
export function Process() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const steps = el.querySelectorAll<HTMLElement>('.step');
    if (prefersReducedMotion()) {
      steps.forEach((s) => s.classList.add('is-on'));
      el.style.setProperty('--progress', '1');
      return;
    }
    const st = ScrollTrigger.create({
      trigger: el.querySelector('.timeline'),
      start: 'top 75%',
      end: 'bottom 55%',
      onUpdate: (self) => {
        el.style.setProperty('--progress', self.progress.toFixed(3));
        steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= i / steps.length + 0.02 || self.progress > 0.98));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={ref} className="section process" aria-labelledby="process-title">
      <div className="container">
        <header className="section-head">
          <span className="eyebrow" data-reveal>
            How we work
          </span>
          <h2 id="process-title" data-reveal>
            From your first idea to a working solution.
          </h2>
        </header>
        <ol className="timeline">
          <span className="timeline__rail" aria-hidden="true">
            <span className="timeline__fill" />
          </span>
          {STEPS.map((s) => (
            <li className="step" key={s.n}>
              <span className="step__node" aria-hidden="true" />
              <span className="step__n">{s.n}</span>
              <h3 className="step__t">{s.t}</h3>
              <p className="step__d">{s.d}</p>
              <ul className="step__o">
                {s.o.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
