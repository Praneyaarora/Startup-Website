import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import { getProject, PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { findTech } from '../data/tech';
import { ProjectPreview } from '../components/mockups/ProjectPreview';
import { TechIcon } from '../components/ui/TechIcon';
import { Button } from '../components/ui/Button';
import { useReveal } from '../motion/useReveal';
import { useDocumentTitle } from './useDocumentTitle';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  useReveal(slug);
  useDocumentTitle(project ? `${project.name} — Concept project — ORBIT STUDIO` : 'Project — ORBIT STUDIO');
  if (!project) return <Navigate to="/work" replace />;

  const idx = PROJECTS.indexOf(project);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const serviceId = SERVICES.find((s) => s.contactValue === project.contactService)?.id ?? '';

  return (
    <article className="pd">
      <header className="pd__hero container">
        <Link to="/work" className="ulink pd__back">
          <ArrowLeft size={16} /> All work
        </Link>
        <div className="pd__meta hero-in" style={{ ['--d' as string]: 0 }}>
          <span className="pd__badge">Concept project</span>
          <span>{project.category}</span>
          <span>{project.year.split('·').pop()?.trim()}</span>
        </div>
        <h1 className="pd__title hero-in" style={{ ['--d' as string]: 1 }}>
          {project.name}
        </h1>
        <p className="pd__lead hero-in" style={{ ['--d' as string]: 2 }}>
          {project.summary}
        </p>
      </header>

      <div className="container">
        <div className="pd__visual hero-in" style={{ ['--d' as string]: 3 }}>
          <ProjectPreview slug={project.slug} view={0} />
        </div>
        <p className="pd__disclaimer">
          <Info size={15} aria-hidden="true" /> This is a demonstration concept, not a client engagement. All figures
          shown are illustrative sample data.
        </p>

        <div className="pd__grid">
          <section className="pd__block" data-reveal>
            <h2 className="pd__h">Overview</h2>
            <p>{project.overview}</p>
          </section>
          <section className="pd__block" data-reveal>
            <h2 className="pd__h">Business problem</h2>
            <p>{project.problem}</p>
          </section>
          <section className="pd__block" data-reveal>
            <h2 className="pd__h">Proposed solution</h2>
            <p>{project.solution}</p>
          </section>
        </div>

        <section className="pd__features" aria-labelledby="pd-features">
          <h2 id="pd-features" className="pd__h" data-reveal>
            Features
          </h2>
          <ol className="pd__flist" data-reveal-group>
            {project.features.map((f, i) => (
              <li key={f.title} data-reveal>
                <span className="pd__fnum">{String(i + 1).padStart(2, '0')}</span>
                <h3>{f.title}</h3>
                <p className="muted">{f.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pd__split" aria-labelledby="pd-stack">
          <div data-reveal>
            <h2 id="pd-stack" className="pd__h">
              Technology stack
            </h2>
            <p className="muted pd__stacknote">Proposed stack for this concept — adapted per client requirements.</p>
            <ul className="pd__stack">
              {project.stack.map((t) => {
                const tech = findTech(t);
                return (
                  <li key={t}>
                    <TechIcon icon={tech?.icon ?? null} name={t} size={20} />
                    {t}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="pd__visual pd__visual--secondary" data-reveal>
            <ProjectPreview slug={project.slug} view={1} />
          </div>
        </section>

        <section className="pd__cta" data-reveal>
          <div>
            <h2 className="pd__ctatitle">Need something like {project.name}?</h2>
            <p className="muted">We can adapt this concept to your data, workflows and brand.</p>
          </div>
          <Button to={`/contact?service=${serviceId}#enquiry`}>Discuss a similar project</Button>
        </section>

        <Link to={`/work/${next.slug}`} className="pd__next" data-cursor="view" data-cursor-label="Next">
          <span className="eyebrow">Next concept</span>
          <span className="pd__nexttitle">
            {next.name} <ArrowUpRight size={28} strokeWidth={1.25} />
          </span>
          <span className="muted">{next.category}</span>
        </Link>
      </div>
    </article>
  );
}
