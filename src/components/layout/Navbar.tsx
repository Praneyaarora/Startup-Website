import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Examples' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ x: 0, w: 0, visible: false });

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  // Animated active state: a pill that slides to the current route's link.
  const moveTo = (el: HTMLElement | null) => {
    const list = listRef.current;
    if (!el || !list) return setIndicator((s) => ({ ...s, visible: false }));
    const lr = list.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setIndicator({ x: r.left - lr.left, w: r.width, visible: true });
  };
  const activeEl = () => listRef.current?.querySelector<HTMLElement>('a.active') ?? null;
  useLayoutEffect(() => {
    moveTo(activeEl());
    const r = () => moveTo(activeEl());
    window.addEventListener('resize', r);
    document.fonts?.ready.then(r);
    return () => window.removeEventListener('resize', r);
  }, [pathname]);

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner container">
        <Logo />
        <nav aria-label="Primary" className="nav__desktop">
          <ul ref={listRef} className="nav__links" onMouseLeave={() => moveTo(activeEl())}>
            <span
              className="nav__indicator"
              style={{ transform: `translateX(${indicator.x}px)`, width: indicator.w, opacity: indicator.visible ? 1 : 0 }}
              aria-hidden="true"
            />
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={() => `nav__link ${isActive(l.to) ? 'active' : ''}`}
                  aria-current={isActive(l.to) ? 'page' : undefined}
                  onMouseEnter={(e) => moveTo(e.currentTarget)}
                  onFocus={(e) => moveTo(e.currentTarget)}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button to="/contact#enquiry" variant="primary" className="btn--sm">
            Get Started
          </Button>
        </nav>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <span className="nav__progress" style={{ transform: `scaleX(${progress.toFixed(3)})` }} aria-hidden="true" />
      <div id="mobile-menu" className="nav__mobile" hidden={!open}>
        <ul>
          {LINKS.map((l, i) => (
            <li key={l.to} style={{ ['--i' as string]: i }}>
              <NavLink to={l.to} end={l.to === '/'} className={() => (isActive(l.to) ? 'active' : '')}>
                <span className="nav__mobile-index">0{i + 1}</span>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Button to="/contact#enquiry">Let&apos;s Talk</Button>
      </div>
    </header>
  );
}
