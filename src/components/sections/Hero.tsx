import { Link } from 'react-router-dom';
import { Globe2, MessageCircle, BookOpen } from 'lucide-react';
import { ParticleField } from '../particles/ParticleField';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="poster-hero" aria-labelledby="hero-title">
      {/* Upper crimson stage matching the reference poster */}
      <div className="poster-hero__stage">
        <div className="poster-hero__art" aria-hidden="true">
          <img src="/hero-lady.jpg" alt="" className="poster-hero__img" />
          <div className="poster-hero__vignette" />
        </div>

        {/* Floating minimal animated graphic badges near portrait */}
        <div className="poster-float poster-float--one" aria-hidden="true">
          <span className="poster-float__dot" />
          <MessageCircle size={15} strokeWidth={2} />
          <div>
            <strong>WhatsApp &amp; IG AI</strong>
            <small>Replies in 3 sec · 24/7</small>
          </div>
        </div>
        <div className="poster-float poster-float--two" aria-hidden="true">
          <BookOpen size={15} strokeWidth={2} />
          <div>
            <strong>Smart Catalogs</strong>
            <small>1-tap WhatsApp order</small>
          </div>
        </div>

        <ParticleField
          className="poster-hero__particles"
          formation="ambient"
          interactive
          cameraZ={11}
          drift={0.014}
          mouseRadius={1.4}
          opacity={0.4}
          lineOpacity={0.04}
          densityScale={0.65}
        />

        <div className="container poster-hero__top hero-in" style={{ ['--d' as string]: 0 }}>
          <div className="poster-hero__producer">
            <span className="poster-hero__script">Built by</span>
            <strong className="poster-hero__brand">Orbit Studio</strong>
          </div>
          <div className="poster-hero__award">
            <span>WEBSITES · WHATSAPP AI · SMART CATALOGS · LOCAL AI</span>
          </div>
        </div>

        <div className="container poster-hero__main">
          <div className="poster-hero__copy">
            <h1 id="hero-title" className="poster-hero__title hero-in" style={{ ['--d' as string]: 1 }}>
              <span>Websites</span>
              <span>&amp; Smart AI.</span>
            </h1>
            <p className="poster-hero__sub hero-in" style={{ ['--d' as string]: 2 }}>
              simple, useful software for local shops &amp; growing businesses
            </p>
            <p className="poster-hero__lead hero-in" style={{ ['--d' as string]: 3 }}>
              Static &amp; dynamic websites, 24/7 AI WhatsApp &amp; Instagram replies, smart magazine catalogs, and
              practical AI systems — easy to understand and built to bring real customers.
            </p>
            <div className="poster-hero__ctas hero-in" style={{ ['--d' as string]: 4 }}>
              <Button to="/contact#enquiry" variant="primary">
                Start a Project
              </Button>
              <Button to="/#services" variant="ghost" arrow={false}>
                See Services
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Lower ink-black credits band matching the poster layout */}
      <div className="poster-hero__band">
        <div className="container poster-hero__credits">
          <div className="poster-hero__col">
            <Link to="/#services" className="poster-credit">
              Static &amp; Dynamic Sites
            </Link>
            <Link to="/#services" className="poster-credit">
              AI WhatsApp &amp; Instagram
            </Link>
            <span className="poster-credit poster-credit--sub">Fast Launch · Mobile Ready</span>
          </div>

          <div className="poster-hero__stamps" aria-hidden="true">
            <div className="poster-stamp-globe">
              <Globe2 size={24} strokeWidth={1.5} className="poster-stamp-globe__icon" />
              <span>
                <strong>ORBIT</strong>
                <small>DIGITAL SOLUTIONS</small>
              </span>
            </div>
            <div className="poster-stamp-rated">
              <span className="poster-stamp-rated__box">S</span>
              <span className="poster-stamp-rated__text">
                <strong>SIMPLE TECH</strong>
                <small>ZERO JARGON · BUILT FOR REAL USE</small>
              </span>
            </div>
          </div>

          <div className="poster-hero__col poster-hero__col--right">
            <Link to="/#services" className="poster-credit">
              Smart Catalog Magazines
            </Link>
            <Link to="/#services" className="poster-credit">
              Local Business AI Systems
            </Link>
            <span className="poster-credit poster-credit--sub">24/7 Replies · Easy Daily Tools</span>
          </div>
        </div>
      </div>
    </section>
  );
}
