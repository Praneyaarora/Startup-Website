import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Cursor } from '../cursor/Cursor';
import { FlyingBeeField } from '../particles/FlyingBeeField';
import { useSmoothScroll } from '../../motion/SmoothScroll';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** App shell: navbar, cursor, route transitions, scroll restoration and hash scrolling. */
export function Layout() {
  const location = useLocation();
  const { scrollTo } = useSmoothScroll();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      // wait a frame so the new route's DOM exists
      const id = window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) scrollTo(el as HTMLElement, { offset: -90 });
      }, 60);
      return () => window.clearTimeout(id);
    }
    scrollTo(0, { immediate: true });
    // narrative transition between routes: a short fade, never blocking content
    const main = mainRef.current;
    main?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'cubic-bezier(0.22,1,0.36,1)' });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash, location.search]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Cursor />
      <FlyingBeeField />
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
