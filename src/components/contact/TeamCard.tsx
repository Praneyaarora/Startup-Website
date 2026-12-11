import { useRef } from 'react';
import { Phone } from 'lucide-react';
import { siWhatsapp } from 'simple-icons';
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
  const phoneDigits = member.phone?.replace(/\D/g, '') ?? '';
  return (
    <article ref={ref} className="team-card">
      <div className="team-card__light" aria-hidden="true" />
      <div className="team-card__photo">
        {member.photo ? (
          <img
            src={member.photo}
            alt={`Portrait of ${member.name}`}
            loading="lazy"
            style={member.photoPosition ? { objectPosition: member.photoPosition } : undefined}
          />
        ) : (
          <div className="team-card__placeholder" role="img" aria-label={`Photo placeholder for ${member.name}`}>
            <span>{initials}</span>
            <small>Photo coming soon</small>
          </div>
        )}
      </div>
      <div className="team-card__body">
        <h3 className="team-card__name">{member.name}</h3>
        {member.phone && phoneDigits && (
          <div className="team-card__contact">
            <span className="team-card__phone">{member.phone}</span>
            <div className="team-card__actions">
              <a
                className="team-card__action team-card__action--call"
                href={`tel:+${phoneDigits}`}
                aria-label={`Call ${member.name}`}
                title={`Call ${member.name}`}
              >
                <Phone size={15} strokeWidth={1.9} aria-hidden="true" />
              </a>
              <a
                className="team-card__action team-card__action--wa"
                href={`https://wa.me/${phoneDigits}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Message ${member.name} on WhatsApp`}
                title={`Message ${member.name} on WhatsApp`}
              >
                <svg width={15} height={15} viewBox="0 0 24 24" aria-hidden="true">
                  <path d={siWhatsapp.path} fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
        )}
        {member.role && <p className="team-card__role">{member.role}</p>}
        {member.bio && <p className="team-card__bio">{member.bio}</p>}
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
