import { useEffect } from 'react';
import { prefersReducedMotion } from './prefs';

/**
 * Narrative motion: elements marked [data-reveal] fade up once as they enter the viewport.
 * Children of [data-reveal-group] receive a stagger index automatically.
 * Call once per page with a dependency key (e.g. the route) to re-scan.
 */
export function useReveal(key: unknown) {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      root.classList.remove('reveal-ready');
      return;
    }
    document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
      group.querySelectorAll<HTMLElement>(':scope > [data-reveal]').forEach((el, i) => {
        el.style.setProperty('--reveal-i', String(Math.min(i, 8)));
      });
    });
    root.classList.add('reveal-ready');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-revealed');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)');
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
