import { Link } from 'react-router-dom';
import { LogoMark } from '../ui/Logo';
import { Marquee } from '../ui/Marquee';
import { ParticleField } from '../particles/ParticleField';
import { SERVICES } from '../../data/services';

export function Footer() {
  return (
    <footer className="footer">
      <Marquee
        label="Built around your business"
        size="md"
        speed={38}
        items={['Built around your business', 'Machine learning', 'Business automation', 'Website development', 'Data intelligence', 'Software engineering']}
      />
      <div className="footer__wave">
        <ParticleField formation="wave" interactive cameraZ={9} rotation={[0.42, 0, 0]} wave={1} drift={0.01} mouseRadius={1.3} lineOpacity={0} opacity={0.9} />
      </div>
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="logo logo--lg" aria-label="ORBIT STUDIO — home">
            <LogoMark size={34} />
            <span className="logo__word">ORBIT<span> STUDIO</span></span>
          </Link>
          <p className="footer__tagline">Your Ideas. Our Technology. Limitless Possibilities.</p>
          <p className="muted footer__position">One Technology Partner. Every Digital Possibility.</p>
        </div>
        <nav aria-label="Footer — pages" className="footer__col">
          <h3 className="footer__title">Studio</h3>
          <ul>
            <li><Link className="ulink" to="/">Home</Link></li>
            <li><Link className="ulink" to="/work">Our Work</Link></li>
            <li><Link className="ulink" to="/contact">Contact</Link></li>
            <li><Link className="ulink" to="/contact#enquiry">Start a project</Link></li>
          </ul>
        </nav>
        <nav aria-label="Footer — services" className="footer__col footer__col--wide">
          <h3 className="footer__title">Services</h3>
          <ul className="footer__services">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link className="ulink" to={`/contact?service=${s.id}#enquiry`}>
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer__base">
        <span>© {new Date().getFullYear()} ORBIT STUDIO</span>
        <span className="muted">Software · Data Science · AI · Digital Solutions</span>
      </div>
    </footer>
  );
}
