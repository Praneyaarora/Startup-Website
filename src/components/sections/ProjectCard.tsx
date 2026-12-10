import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/projects';
import { ProjectPreview } from '../mockups/ProjectPreview';

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <article className={`pcard ${large ? 'pcard--large' : ''}`}>
      <Link
        to={`/work/${project.slug}`}
        className="pcard__link"
        data-cursor="view"
        data-cursor-label="View"
        aria-label={`View project: ${project.name}`}
      >
        <div className="pcard__visual">
          <div className="pcard__preview">
            <ProjectPreview slug={project.slug} />
          </div>
          <span className="pcard__badge">Concept project</span>
        </div>
        <div className="pcard__body">
          <div className="pcard__meta">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="pcard__title">{project.name}</h3>
          <p className="pcard__summary">{project.summary}</p>
          <span className="pcard__cta">
            View project <ArrowUpRight size={16} strokeWidth={1.75} />
          </span>
        </div>
      </Link>
    </article>
  );
}
