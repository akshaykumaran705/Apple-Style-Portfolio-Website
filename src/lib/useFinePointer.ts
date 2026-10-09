import { useEffect, useState } from 'react';

/**
 * True only for devices with a precise pointer (mouse, trackpad).
 *
 * Hover-driven affordances — the card tilt, the magnetic buttons — are
 * written against pointer events, which fire for touch too. On a phone that
 * means a tap applies a transform and `pointerleave` may never arrive to
 * undo it, leaving a card stuck mid-tilt. Gating on this hook keeps those
 * effects on the devices they were designed for.
 */
export function useFinePointer() {
  const [fine, setFine] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: fine)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const onChange = () => setFine(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return fine;
}
