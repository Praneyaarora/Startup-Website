import { PROJECTS } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { Button } from '../ui/Button';

export function FeaturedProjects() {
  return (
    <section className="section featured" aria-labelledby="featured-title">
      <div className="container">
        <header className="section-head section-head--split">
          <div className="stack">
            <span className="eyebrow" data-reveal>
              Concept projects
            </span>
            <h2 id="featured-title" data-reveal>
              Ideas we&apos;re bringing to life.
            </h2>
          </div>
          <p data-reveal>
            Demonstration concepts that show how we approach real business problems. They are not client engagements,
            and all figures shown are sample data.
          </p>
        </header>
        <div className="featured__grid" data-reveal-group>
          {PROJECTS.map((p, i) => (
            <div key={p.slug} data-reveal className={`featured__cell featured__cell--${i}`}>
              <ProjectCard project={p} large={i === 0} />
            </div>
          ))}
        </div>
        <div className="featured__more" data-reveal>
          <Button to="/work" variant="ghost">
            See all work
          </Button>
        </div>
      </div>
    </section>
  );
}
