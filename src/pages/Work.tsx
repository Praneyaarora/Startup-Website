import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { PROJECTS, WORK_FILTERS, type WorkFilter } from '../data/projects';
import { ProjectCard } from '../components/sections/ProjectCard';
import { ParticleField } from '../components/particles/ParticleField';
import { CtaBand } from '../components/sections/CtaBand';
import { useReveal } from '../motion/useReveal';
import { prefersReducedMotion } from '../motion/prefs';
import { useDocumentTitle } from './useDocumentTitle';

gsap.registerPlugin(Flip);

export default function Work() {
  useReveal('work');
  useDocumentTitle('Our Work — ORBIT STUDIO');
  const [filter, setFilter] = useState<WorkFilter>('All');
  const gridRef = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: PROJECTS.length };
    WORK_FILTERS.forEach((f) => f !== 'All' && (c[f] = PROJECTS.filter((p) => p.tags.includes(f)).length));
    return c;
  }, []);

  const matches = (tags: string[]) => filter === 'All' || tags.includes(filter);

  const choose = (f: WorkFilter) => {
    if (f === filter) return;
    if (gridRef.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll('.work__item'));
    }
    setFilter(f);
  };

  // Smooth filtering: FLIP-animate items to their new positions, fade entering/leaving ones.
  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !gridRef.current) return;
    flipState.current = null;
    Flip.from(state, {
      targets: gridRef.current.querySelectorAll('.work__item'),
      duration: 0.6,
      ease: 'power3.inOut',
      absolute: true,
      nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.25, ease: 'power1.out' }),
    });
  }, [filter]);

  // moving category indicator
  useLayoutEffect(() => {
    const bar = barRef.current;
    const btn = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!bar || !btn) return;
    const update = () => setInd({ x: btn.offsetLeft, w: btn.offsetWidth });
    update();
    window.addEventListener('resize', update);
    document.fonts?.ready.then(update);
    return () => window.removeEventListener('resize', update);
  }, [filter]);

  const visible = PROJECTS.filter((p) => matches(p.tags));

  return (
    <>
      <section className="page-hero page-hero--work" aria-labelledby="work-title">
        <ParticleField formation="network" interactive cameraZ={12} rotation={[0.1, 0, 0]} lineOpacity={0.2} opacity={0.85} densityScale={0.8} />
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="container page-hero__inner">
          <span className="eyebrow hero-in" style={{ ['--d' as string]: 0 }}>
            Our work
          </span>
          <h1 id="work-title" className="page-hero__title">
            <span className="hero-in" style={{ ['--d' as string]: 1 }}>Good ideas deserve</span>
            <span className="hero-in" style={{ ['--d' as string]: 2 }}>great execution.</span>
          </h1>
          <p className="page-hero__lead hero-in" style={{ ['--d' as string]: 3 }}>
            A selection of concept projects and demonstrations across analytics, machine learning, computer vision and
            web development — each designed around a real business problem.
          </p>
        </div>
      </section>

      <section className="section work" aria-label="Portfolio">
        <div className="container">
          <div className="work__filters" ref={barRef} role="group" aria-label="Filter projects by category">
            <span className="work__indicator" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} aria-hidden="true" />
            {WORK_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`work__filter ${filter === f ? 'is-active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => choose(f)}
              >
                {f}
                <span className="work__count">{counts[f]}</span>
              </button>
            ))}
          </div>
          <p className="work__status muted" aria-live="polite">
            Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
            {filter !== 'All' && ` in ${filter}`} · All projects are concepts or demonstrations.
          </p>
          <div className="work__grid" ref={gridRef}>
            {visible.map((p) => (
              <div className="work__item" key={p.slug} data-flip-id={p.slug}>
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
          {visible.length === 0 && (
            <div className="work__empty">
              <p>No concept projects in this category yet — but it is a service we offer.</p>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title="Your project could be next."
        text="Every concept here started as a business question. Bring us yours and we'll design the right solution."
        label="Start a conversation"
      />
    </>
  );
}
