import { motion } from 'motion/react';
import { IconMoon, IconSun } from './icons';
import type { Theme } from '../lib/useTheme';

/**
 * A two-position track rather than an icon that swaps in place — the thumb
 * sliding between the sun and moon makes the control's state readable without
 * having to interpret which icon means "current" and which means "next".
 */
export function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} appearance`}
      title={`Switch to ${isDark ? 'light' : 'dark'} appearance`}
      className="tap-safe relative flex h-8 w-[3.25rem] shrink-0 items-center rounded-full border border-line bg-surface p-1 transition-colors duration-300 hover:border-line-strong"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 520, damping: 34 }}
        className="absolute h-6 w-6 rounded-full bg-elevated shadow-soft"
        style={{ left: isDark ? 'calc(100% - 1.75rem)' : '0.25rem' }}
      />
      <span className="relative z-10 grid w-full grid-cols-2 place-items-center">
        <IconSun
          className={`h-3.5 w-3.5 transition-colors duration-300 ${
            isDark ? 'text-ink-3' : 'text-ink'
          }`}
        />
        <IconMoon
          className={`h-3.5 w-3.5 transition-colors duration-300 ${
            isDark ? 'text-ink' : 'text-ink-3'
          }`}
        />
      </span>
    </button>
  );
}
