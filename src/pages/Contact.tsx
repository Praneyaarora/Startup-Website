import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageSquareText, Compass, FileCheck2 } from 'lucide-react';
import { ParticleField } from '../components/particles/ParticleField';
import { ContactForm, INDUSTRY_OPTIONS } from '../components/contact/ContactForm';
import { BookingDialog } from '../components/contact/BookingDialog';
import { TeamCard } from '../components/contact/TeamCard';
import { Button } from '../components/ui/Button';
import { TEAM } from '../data/team';
import { INDUSTRIES } from '../data/industries';
import { serviceFromParam } from '../data/services';
import { useReveal } from '../motion/useReveal';
import { useDocumentTitle } from './useDocumentTitle';

export default function Contact() {
  useReveal('contact');
  useDocumentTitle('Contact — ORBIT STUDIO');
  const [params] = useSearchParams();
  const service = serviceFromParam(params.get('service'));
  const indParam = params.get('industry');
  const indName = INDUSTRIES.find((i) => i.id === indParam)?.name ?? '';
  const industry = INDUSTRY_OPTIONS.includes(indName) ? indName : indParam === 'other' ? 'Other' : '';
  const [booking, setBooking] = useState(false);

  return (
    <>
      <section className="page-hero page-hero--contact" aria-labelledby="contact-title">
        <ParticleField formation="network" interactive cameraZ={11} rotation={[0.15, 0.3, 0]} lineOpacity={0.24} opacity={0.9} densityScale={0.7} mouseRadius={1.9} />
        <div className="page-hero__shade" aria-hidden="true" />
        <div className="container page-hero__inner">
          <span className="eyebrow hero-in" style={{ ['--d' as string]: 0 }}>
            Contact
          </span>
          <h1 id="contact-title" className="page-hero__title">
            <span className="hero-in" style={{ ['--d' as string]: 1 }}>Let&apos;s talk about</span>
            <span className="hero-in" style={{ ['--d' as string]: 2 }}>what you want to build.</span>
          </h1>
          <p className="page-hero__lead hero-in" style={{ ['--d' as string]: 3 }}>
            Tell us a little about your business and what you&apos;re trying to achieve. We&apos;ll explore how
            technology can help.
          </p>
        </div>
      </section>

      <section id="enquiry" className="section contact" aria-labelledby="enquiry-title">
        <div className="container contact__grid">
          <aside className="contact__aside" data-reveal>
            <h2 id="enquiry-title" className="contact__h">
              Start with a conversation
            </h2>
            <p className="muted">
              No technical knowledge needed. Describe the problem in your own words — we&apos;ll translate it into a
              practical solution.
            </p>
            <ol className="next-steps">
              <li>
                <MessageSquareText size={20} strokeWidth={1.5} />
                <div>
                  <strong>We review your enquiry</strong>
                  <span className="muted">and note any questions about your goals.</span>
                </div>
              </li>
              <li>
                <Compass size={20} strokeWidth={1.5} />
                <div>
                  <strong>We schedule a discovery conversation</strong>
                  <span className="muted">to understand your process and data.</span>
                </div>
              </li>
              <li>
                <FileCheck2 size={20} strokeWidth={1.5} />
                <div>
                  <strong>We propose an approach</strong>
                  <span className="muted">with scope, stack and next steps.</span>
                </div>
              </li>
            </ol>
          </aside>
          <div className="contact__form" data-reveal>
            <ContactForm initialService={service} initialIndustry={industry} />
          </div>
        </div>
      </section>

      <section className="section team" aria-labelledby="team-title">
        <div className="container">
          <header className="section-head">
            <span className="eyebrow" data-reveal>
              Team
            </span>
            <h2 id="team-title" data-reveal>
              The people behind the ideas.
            </h2>
          </header>
          <div className="team__grid" data-reveal-group>
            {TEAM.map((m) => (
              <div key={m.name} data-reveal>
                <TeamCard member={m} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta" aria-labelledby="final-cta-title">
        <div className="container final-cta__inner" data-reveal>
          <h2 id="final-cta-title" className="final-cta__title">
            Let&apos;s discuss your next big idea.
          </h2>
          <Button onClick={() => setBooking(true)}>Book a discussion</Button>
        </div>
      </section>
      <BookingDialog open={booking} onClose={() => setBooking(false)} />
    </>
  );
}
