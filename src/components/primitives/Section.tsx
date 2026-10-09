import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface Props {
  id?: string;
  children: ReactNode;
  className?: string;
  /** `surface` is Apple's #f5f5f7 band used to separate adjacent sections. */
  tone?: 'canvas' | 'surface';
}

export function Section({ id, children, className, tone = 'canvas' }: Props) {
  return (
    <section
      id={id}
      className={cn(
        'relative scroll-mt-24',
        tone === 'surface' ? 'bg-surface' : 'bg-canvas',
        'py-24 sm:py-32 lg:py-40',
        className
      )}
    >
      {children}
    </section>
  );
}

/** Apple's content measure: a 980px-ish column inside a wider gutter. */
export function Container({
  children,
  className,
  size = 'default',
}: {
  children: ReactNode;
  className?: string;
  size?: 'narrow' | 'default' | 'wide';
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6 sm:px-8',
        size === 'narrow' && 'max-w-3xl',
        size === 'default' && 'max-w-5xl',
        size === 'wide' && 'max-w-7xl',
        className
      )}
    >
      {children}
    </div>
  );
}
