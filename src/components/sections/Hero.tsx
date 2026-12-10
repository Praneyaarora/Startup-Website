import { useCallback, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { ParticleField } from '../particles/ParticleField';
import { Button } from '../ui/Button';
import { ALL_TECH } from '../../data/tech';
import { SERVICES } from '../../data/services';

/**
 * Hero: the layered neural-network emblem sits right of the headline on desktop.
 * As the visitor scrolls through the hero, the network resolves into a data surface
 * (narrative motion tied to scroll position — native scrolling is never hijacked).
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const morph = useCallback(() => {
    const el = ref.current;
    if (!el) return { morph: 0, shift: 0 };
    const r = el.getBoundingClientRect();
    const scrolled = Math.min(Math.max(-r.top, 0), r.height);
    // keep the formation centred in the visible part of the hero while it resolves
    return { morph: Math.min(scrolled / (r.height * 0.6), 1), shift: scrolled * 0.5 };
  }, []);

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <ParticleField
        className="hero__particles"
        formation="hero"
        interactive
        offsetX={2.75}
        cameraZ={13.5}
        rotation={[0.18, -0.5, 0.04]}
        morphSource={morph}
        mouseRadius={1.5}
        lineOpacity={0.14}
        narrowLift={0.3}
      />
      <div className="hero__shade" aria-hidden="true" />
      <div className="container hero__inner">
        <p className="eyebrow hero__eyebrow hero-in" style={{ ['--d' as string]: 0 }}>
          Software · Data Science · AI · Digital Solutions
        </p>
        <h1 id="hero-title" className="hero__title">
          <span className="hero-in" style={{ ['--d' as string]: 1 }}>We build</span>
          <span className="hero-in" style={{ ['--d' as string]: 2 }}>what&apos;s next.</span>
        </h1>
        <p className="hero__lead hero-in" style={{ ['--d' as string]: 3 }}>
          From intelligent data solutions to powerful digital experiences, we turn ambitious ideas into technology that
          moves businesses forward.
        </p>
        <div className="hero__ctas hero-in" style={{ ['--d' as string]: 4 }}>
          <Button to="/contact#enquiry">Let&apos;s Build Something</Button>
          <Button to="/work" variant="ghost" arrow={false}>
            Explore Our Work
          </Button>
        </div>
        <ul className="hero__facts hero-in" style={{ ['--d' as string]: 5 }} aria-label="What we do">
          <li>
            <strong>{SERVICES.length}</strong> service disciplines
          </li>
          <li>
            <strong>{ALL_TECH.length}</strong> core tools &amp; platforms
          </li>
          <li>
            <strong>1</strong> technology partner
          </li>
        </ul>
      </div>
      <a href="#services" className="hero__scroll" aria-label="Scroll to services">
        <ArrowDown size={16} strokeWidth={1.5} />
        <span>Scroll</span>
      </a>
    </section>
  );
}
