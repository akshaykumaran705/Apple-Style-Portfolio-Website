import { useRef, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { useReducedMotion } from '../../lib/useReducedMotion';
import { useFinePointer } from '../../lib/useFinePointer';

interface Props {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees. Apple stays well under 10 — more reads as a gimmick. */
  max?: number;
}

/**
 * Pointer-tracked parallax tilt with a light source that tracks the cursor.
 *
 * Written against CSS custom properties and mutated imperatively inside a
 * rAF, so moving the pointer never triggers a React render — a grid of these
 * would otherwise re-render the whole section on every mousemove.
 */
export function TiltCard({ children, className, max = 6 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const reduced = useReducedMotion();
  // Touch fires pointer events too, but `pointerleave` often never arrives,
  // which would strand a card mid-tilt after a tap.
  const interactive = useFinePointer() && !reduced;

  const apply = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (clientX - r.left) / r.width;
    const py = (clientY - r.top) / r.height;

    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
      el.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
    });
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={ref}
      onPointerMove={interactive ? (e) => apply(e.clientX, e.clientY) : undefined}
      onPointerLeave={interactive ? reset : undefined}
      className={cn('group/tilt [perspective:1400px]', className)}
      style={
        {
          '--rx': '0deg',
          '--ry': '0deg',
          '--mx': '50%',
          '--my': '50%',
        } as React.CSSProperties
      }
    >
      <div
        className={cn(
          'relative h-full transition-transform duration-500 [transform-style:preserve-3d]',
          'ease-[cubic-bezier(0.25,0.1,0.25,1)]',
          interactive &&
            'group-hover/tilt:[transform:rotateX(var(--rx))_rotateY(var(--ry))]'
        )}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * The cursor-tracked specular sheen that sits on top of a TiltCard's surface.
 * Reads `--mx` / `--my` from the TiltCard above it.
 */
export function TiltSheen({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500',
        'group-hover/tilt:opacity-100',
        className
      )}
      style={{
        background:
          'radial-gradient(42rem circle at var(--mx) var(--my), color-mix(in oklab, var(--accent) 7%, transparent), transparent 42%)',
      }}
    />
  );
}
