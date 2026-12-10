import { useEffect, useState } from 'react';

const RM_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_QUERY = '(hover: hover) and (pointer: fine)';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(RM_QUERY).matches;

export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia(FINE_QUERY).matches;

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

export const useReducedMotion = () => useMedia(RM_QUERY);
export const useFinePointer = () => useMedia(FINE_QUERY);

/** Rough device capability tier used to scale particle density (never visual sharpness). */
export function deviceTier(): 'low' | 'mid' | 'high' {
  if (typeof window === 'undefined') return 'mid';
  const w = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  if (w < 700 || cores <= 4 || mem <= 4) return 'low';
  if (w < 1100 || cores <= 8) return 'mid';
  return 'high';
}

export function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}
