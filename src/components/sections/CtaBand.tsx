import { Button } from '../ui/Button';

export function CtaBand({
  title,
  text,
  label = 'Start a Project',
  to = '/contact#enquiry',
}: {
  title: string;
  text: string;
  label?: string;
  to?: string;
}) {
  return (
    <section className="rs-cta" aria-label="Start a project">
      <div className="container">
        <div className="rs-cta__box" data-reveal>
          {/* Decorative pixel/halftone geometric corner graphics */}
          <svg className="rs-cta__deco rs-cta__deco--tl" width="110" height="110" viewBox="0 0 110 110" aria-hidden="true">
            <rect x="6" y="6" width="10" height="10" fill="#F2DD92" opacity="0.5" />
            <rect x="24" y="6" width="10" height="10" fill="#E4B53C" opacity="0.35" />
            <rect x="6" y="24" width="10" height="10" fill="#E4B53C" opacity="0.35" />
            <rect x="42" y="24" width="10" height="10" fill="none" stroke="#F2DD92" strokeWidth="1.5" opacity="0.45" />
            <rect x="24" y="42" width="10" height="10" fill="#F2DD92" opacity="0.25" />
          </svg>
          <svg className="rs-cta__deco rs-cta__deco--br" width="110" height="110" viewBox="0 0 110 110" aria-hidden="true">
            <rect x="94" y="94" width="10" height="10" fill="#F2DD92" opacity="0.5" />
            <rect x="76" y="94" width="10" height="10" fill="#E4B53C" opacity="0.35" />
            <rect x="94" y="76" width="10" height="10" fill="#E4B53C" opacity="0.35" />
            <rect x="58" y="76" width="10" height="10" fill="none" stroke="#F2DD92" strokeWidth="1.5" opacity="0.45" />
            <rect x="76" y="58" width="10" height="10" fill="#F2DD92" opacity="0.25" />
          </svg>
          <div className="rs-cta__content">
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="rs-cta__actions">
              <Button to={to} variant="primary">
                {label}
              </Button>
              <Button to="/work" variant="ghost" arrow={false}>
                View Examples
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
