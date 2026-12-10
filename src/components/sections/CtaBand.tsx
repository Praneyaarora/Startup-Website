import { Button } from '../ui/Button';

export function CtaBand({ title, text, label = "Let's Build Something", to = '/contact#enquiry' }: { title: string; text: string; label?: string; to?: string }) {
  return (
    <section className="cta-band" aria-label="Start a project">
      <div className="container cta-band__inner" data-reveal>
        <h2 className="cta-band__title">{title}</h2>
        <div className="cta-band__side">
          <p className="muted">{text}</p>
          <Button to={to}>{label}</Button>
        </div>
      </div>
    </section>
  );
}
