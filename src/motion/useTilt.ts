import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { hasFinePointer, prefersReducedMotion } from './prefs';

/**
 * Interactive motion for cards: a slight perspective response (≤ maxDeg), and
 * cursor-aware lighting exposed as --mx / --my CSS variables (percent).
 */
export function useTilt<T extends HTMLElement>(ref: RefObject<T>, maxDeg = 3.5) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer()) return;
    const reduced = prefersReducedMotion();
    const rx = reduced ? null : gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = reduced ? null : gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    if (!reduced) gsap.set(el, { transformPerspective: 1100 });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      ry?.((px - 0.5) * 2 * maxDeg);
      rx?.(-(py - 0.5) * 2 * maxDeg);
    };
    const leave = () => {
      rx?.(0);
      ry?.(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.killTweensOf(el);
    };
  }, [ref, maxDeg]);
}
