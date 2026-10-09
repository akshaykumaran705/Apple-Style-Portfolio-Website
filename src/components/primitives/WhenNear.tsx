import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Renders `children` only once the wrapper comes within `rootMargin` of the
 * viewport, then leaves them mounted.
 *
 * Paired with a lazily-imported scene this is what keeps three.js out of the
 * initial payload: the globe's chunk is not requested until you are most of a
 * viewport away from it.
 */
export function WhenNear({
  children,
  placeholder,
  rootMargin = '400px',
  className,
}: {
  children: ReactNode;
  placeholder?: ReactNode;
  rootMargin?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;

    // No IntersectionObserver (or an immediate hit) means just render it.
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [near, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {near ? children : placeholder}
    </div>
  );
}
