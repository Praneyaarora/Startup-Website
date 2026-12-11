import { Link } from 'react-router-dom';
import { LogoMark } from '../ui/Logo';
import { SERVICES } from '../../data/services';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" className="logo logo--lg" aria-label="ORBIT STUDIO — home">
            <LogoMark size={32} />
            <span className="logo__word">ORBIT<span> STUDIO</span></span>
          </Link>
          <p className="footer__tagline">Simple, useful software &amp; AI for local businesses.</p>
          <p className="muted footer__position">Websites · WhatsApp &amp; IG AI · Smart Catalogs · Business AI</p>
        </div>
        <nav aria-label="Footer — pages" className="footer__col">
          <h3 className="footer__title">Pages</h3>
          <ul>
            <li><Link className="ulink" to="/">Home</Link></li>
            <li><Link className="ulink" to="/work">Examples</Link></li>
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
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer__base">
        <span>© {new Date().getFullYear()} ORBIT STUDIO</span>
        <span className="muted">Static &amp; Dynamic Sites · AI Messaging · Smart Catalogs · Local AI</span>
      </div>
    </footer>
  );
}
