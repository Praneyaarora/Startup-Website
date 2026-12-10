import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../../motion/prefs';
import './marquee.css';

type Props = {
  /** Items rendered in sequence; separators are inserted automatically. */
  items: ReactNode[];
  /** Base speed in px/second (right → left). */
  speed?: number;
  /** Fraction of base speed while hovered (0.12 = slows to 12%). */
  hoverSpeed?: number;
  /** Seconds-ish time constant for easing between speeds. Higher = gentler. */
  ease?: number;
  size?: 'xl' | 'md' | 'sm';
  separator?: ReactNode;
  label: string;
  className?: string;
};

/**
 * Interactive + ambient motion. A requestAnimationFrame controller moves the track with a
 * velocity that is eased (critically-damped style) toward a target speed — so hovering
 * glides it down to a crawl and leaving glides it back. No CSS animation restarts.
 * Pauses entirely when off-screen or the tab is hidden.
 */
export function Marquee({
  items,
  speed = 60,
  hoverSpeed = 0.12,
  ease = 0.55,
  size = 'xl',
  separator = <span className="marquee__sep">✳</span>,
  label,
  className = '',
}: Props) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);

  // Ensure the duplicated content always covers at least 2× the viewport width.
  useLayoutEffect(() => {
    if (reduced) return;
    const measure = () => {
      const setW = setRef.current?.offsetWidth || 1;
      const need = Math.ceil((window.innerWidth * 2) / setW) + 1;
      setCopies(Math.max(2, Math.min(need, 12)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (setRef.current) ro.observe(setRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [reduced, items.length]);

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current!;
    const track = trackRef.current!;
    let x = 0;
    let v = speed;
    let target = speed;
    let raf = 0;
    let last = 0;
    let running = false;

    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      // exponential approach → smooth, frame-rate independent deceleration/acceleration
      v += (target - v) * (1 - Math.exp(-dt / ease));
      const setW = setRef.current?.offsetWidth || 0;
      x -= v * dt;
      if (setW > 0 && -x >= setW) x += setW;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const enter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') target = speed * hoverSpeed;
    };
    const leave = () => {
      target = speed;
    };
    root.addEventListener('pointerenter', enter);
    root.addEventListener('pointerleave', leave);

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(root);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', vis);

    // expose live speed for QA / debugging
    root.dataset.ready = 'true';
    const debug = setInterval(() => (root.dataset.speed = v.toFixed(1)), 100);

    return () => {
      stop();
      clearInterval(debug);
      io.disconnect();
      document.removeEventListener('visibilitychange', vis);
      root.removeEventListener('pointerenter', enter);
      root.removeEventListener('pointerleave', leave);
    };
  }, [reduced, speed, hoverSpeed, ease]);

  const renderSet = (key: number, hidden: boolean) => (
    <div className="marquee__set" key={key} ref={key === 0 ? setRef : undefined} aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span className="marquee__item" key={i}>
          {item}
          {separator}
        </span>
      ))}
    </div>
  );

  if (reduced) {
    return (
      <div className={`marquee marquee--${size} marquee--static ${className}`} role="region" aria-label={label}>
        <div className="marquee__static">
          {items.map((item, i) => (
            <span className="marquee__item" key={i}>
              {item}
              {i < items.length - 1 && separator}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} className={`marquee marquee--${size} ${className}`} role="region" aria-label={label} data-cursor-zone="marquee">
      <div ref={trackRef} className="marquee__track">
        {Array.from({ length: copies }, (_, i) => renderSet(i, i > 0))}
      </div>
    </div>
  );
}
