import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

const base =
  'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full ' +
  'px-7 py-3.5 text-[0.975rem] font-medium transition-all duration-300 ' +
  'ease-[cubic-bezier(0.25,0.1,0.25,1)] active:scale-[0.97] whitespace-nowrap';

const variants: Record<Variant, string> = {
  // The filled pill inverts the page: near-black on white, near-white on
  // black. `text-canvas` (not `text-white`) is what keeps the label legible
  // in both directions.
  primary:
    'bg-accent text-canvas shadow-[0_1px_2px_rgba(0,0,0,0.08)] hover:bg-accent-hover ' +
    'hover:shadow-[0_8px_28px_color-mix(in_oklab,var(--accent)_38%,transparent)] hover:-translate-y-0.5',
  // Hairline pill that fills with ink on hover.
  secondary:
    'border border-line-strong text-ink hover:bg-ink hover:text-canvas hover:border-ink hover:-translate-y-0.5',
  ghost: 'text-ink underline-offset-4 hover:underline hover:gap-3',
};

interface Props {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
  onClick?: () => void;
  download?: boolean;
  external?: boolean;
  'aria-label'?: string;
}

export function Button({
  children,
  variant = 'primary',
  className,
  href,
  onClick,
  download,
  external,
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
