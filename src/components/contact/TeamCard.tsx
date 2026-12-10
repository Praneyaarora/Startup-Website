import { useRef } from 'react';
import type { TeamMember } from '../../data/team';
import { useTilt } from '../../motion/useTilt';

export function TeamCard({ member }: { member: TeamMember }) {
  const ref = useRef<HTMLElement>(null);
  useTilt(ref, 2.5);
  const initials = member.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);
  return (
    <article ref={ref} className="team-card">
      <div className="team-card__light" aria-hidden="true" />
      <div className="team-card__photo">
        {member.photo ? (
          <img src={member.photo} alt={`Portrait of ${member.name}`} loading="lazy" />
        ) : (
          <div className="team-card__placeholder" role="img" aria-label={`Photo placeholder for ${member.name}`}>
            <span>{initials}</span>
            <small>Photo coming soon</small>
          </div>
        )}
      </div>
      <div className="team-card__body">
        <h3 className="team-card__name">{member.name}</h3>
        <p className={`team-card__role ${member.role ? '' : 'is-placeholder'}`}>{member.role || 'Role to be added'}</p>
        <p className={`team-card__bio ${member.bio ? '' : 'is-placeholder'}`}>
          {member.bio || 'Professional profile coming soon.'}
        </p>
        {member.links && member.links.length > 0 && (
          <ul className="team-card__links">
            {member.links.map((l) => (
              <li key={l.href}>
                <a className="ulink" href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
