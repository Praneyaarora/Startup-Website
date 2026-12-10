import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, hasFinePointer } from './prefs';

gsap.registerPlugin(ScrollTrigger);

type Ctx = { scrollTo: (target: number | string | HTMLElement, opts?: { immediate?: boolean; offset?: number }) => void };
const ScrollCtx = createContext<Ctx>({
  scrollTo: (t) => {
    if (typeof t === 'number') window.scrollTo({ top: t });
  },
});

export const useSmoothScroll = () => useContext(ScrollCtx);

/**
 * Lenis gives wheel scrolling a gentle inertia on desktop. It never pins or redirects
 * scroll: touch devices and reduced-motion users get 100% native scrolling.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return;
    const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1, smoothWheel: true, syncTouch: false });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const api: Ctx = {
    scrollTo: (target, opts = {}) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target as never, { immediate: opts.immediate, offset: opts.offset ?? 0, duration: 1.1 });
        return;
      }
      let top = 0;
      if (typeof target === 'number') top = target;
      else {
        const el = typeof target === 'string' ? document.querySelector(target) : target;
        if (el) top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY + (opts.offset ?? 0);
      }
      window.scrollTo({ top, behavior: opts.immediate || prefersReducedMotion() ? 'auto' : 'smooth' });
    },
  };

  return <ScrollCtx.Provider value={api}>{children}</ScrollCtx.Provider>;
}
