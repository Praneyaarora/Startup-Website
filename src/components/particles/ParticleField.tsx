import { useEffect, useRef, useState } from 'react';
import { deviceTier, hasWebGL, useReducedMotion } from '../../motion/prefs';
import type { EngineOptions } from './ParticleEngine';
import './particles.css';

type Props = Omit<EngineOptions, 'density' | 'reducedMotion'> & {
  className?: string;
  /** 0..1 progress supplier for formation morphing, polled on scroll. */
  morphSource?: () => number | { morph: number; shift: number };
  densityScale?: number;
};

/**
 * React wrapper: lazy-loads three.js, picks density by device tier, wires scroll morph,
 * and tears everything down on unmount (route-aware lifecycle). Falls back to a static
 * CSS dot-field when WebGL is unavailable.
 */
export function ParticleField({ className = '', morphSource, densityScale = 1, ...opts }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  const optsKey = JSON.stringify(opts);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!hasWebGL()) {
      setFallback(true);
      return;
    }
    let engine: import('./ParticleEngine').ParticleEngine | null = null;
    let cancelled = false;
    let onScroll: (() => void) | null = null;
    const tier = deviceTier();
    const density = (tier === 'high' ? 1 : tier === 'mid' ? 0.7 : 0.42) * densityScale;

    import('./ParticleEngine')
      .then(({ ParticleEngine }) => {
        if (cancelled) return;
        try {
          engine = new ParticleEngine(el, { ...JSON.parse(optsKey), density, reducedMotion: reduced });
        } catch {
          setFallback(true);
          return;
        }
        setReady(true);
        if (morphSource) {
          onScroll = () => {
            const v = morphSource();
            if (typeof v === 'number') engine?.setMorph(v);
            else engine?.setMorph(v.morph, v.shift);
          };
          onScroll();
          window.addEventListener('scroll', onScroll, { passive: true });
        }
      })
      .catch(() => setFallback(true));

    return () => {
      cancelled = true;
      if (onScroll) window.removeEventListener('scroll', onScroll);
      engine?.destroy();
      engine = null;
    };
    // morphSource is a stable callback by contract
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optsKey, reduced, densityScale]);

  return (
    <div
      ref={ref}
      className={`particle-field ${ready ? 'is-ready' : ''} ${fallback ? 'is-fallback' : ''} ${className}`}
      aria-hidden="true"
    />
  );
}
