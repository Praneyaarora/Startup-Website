import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useFinePointer, useReducedMotion } from '../../motion/prefs';
import './cursor.css';

type State = 'default' | 'link' | 'view' | 'text' | 'hidden';

const INTERACTIVE = 'a, button, [role="tab"], [data-cursor], summary, label[for], select';
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]), textarea';

/**
 * Interactive motion: a small precise dot plus a softly interpolated ring.
 * - Desktop / fine pointers only; touch devices keep the native cursor.
 * - The native cursor is hidden (html.has-custom-cursor) only after the first real
 *   pointer move, so there is never a moment with no cursor at all.
 * - Reduced motion: the ring snaps to the pointer (no lag), states still work.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!fine) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;
    const html = document.documentElement;
    const target = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let state: State = 'default';
    let raf = 0;
    let visible = false;
    let last = performance.now();

    const setState = (s: State, text = '') => {
      if (s === state && label.textContent === text) return;
      state = s;
      ring.dataset.state = s;
      dot.dataset.state = s;
      label.textContent = text;
    };

    const resolveState = (el: Element | null) => {
      if (!el) return setState('default');
      const custom = el.closest<HTMLElement>('[data-cursor]');
      if (custom?.dataset.cursor === 'view') return setState('view', custom.dataset.cursorLabel || 'View');
      if (custom?.dataset.cursor === 'hide') return setState('hidden');
      if (el.closest(TEXT)) return setState('text');
      if (el.closest(INTERACTIVE)) return setState('link');
      setState('default');
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        ringPos.x = target.x;
        ringPos.y = target.y;
        html.classList.add('has-custom-cursor');
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
      resolveState(e.target as Element);
    };
    const onLeaveWindow = () => {
      visible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };
    const onDown = () => ring.classList.add('is-pressed');
    const onUp = () => ring.classList.remove('is-pressed');

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      // frame-rate independent exponential smoothing
      const k = reduced ? 1 : 1 - Math.exp(-dt * 16);
      ringPos.x += (target.x - ringPos.x) * k;
      ringPos.y += (target.y - ringPos.y) * k;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('mouseleave', onLeaveWindow);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeaveWindow);
      html.classList.remove('has-custom-cursor');
    };
  }, [fine, reduced]);

  // Reset hover state after route changes (the hovered element may be gone).
  useEffect(() => {
    ringRef.current?.setAttribute('data-state', 'default');
    dotRef.current?.setAttribute('data-state', 'default');
    if (labelRef.current) labelRef.current.textContent = '';
  }, [pathname]);

  if (!fine) return null;
  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor__ring" data-state="default">
        <span ref={labelRef} className="cursor__label" />
      </div>
      <div ref={dotRef} className="cursor__dot" data-state="default" />
    </div>
  );
}
