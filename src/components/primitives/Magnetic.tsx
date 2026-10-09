import { useRef, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { useReducedMotion } from '../../lib/useReducedMotion';
import { useFinePointer } from '../../lib/useFinePointer';

/**
 * Nudges its child a few pixels toward the cursor while hovered. Apple uses
 * this on CTAs; the key is keeping the travel small enough that it registers
 * as responsiveness rather than as the button running away.
 */
export function Magnetic({
  children,
  className,
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  // Same reasoning as TiltCard: a tap must not leave the button displaced.
  const interactive = useFinePointer() && !reduced;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <span
      ref={ref}
      onPointerMove={interactive ? onMove : undefined}
      onPointerLeave={interactive ? onLeave : undefined}
      className={cn(
        'inline-block transition-transform duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] will-change-transform',
        className
      )}
    >
      {children}
    </span>
  );
}
