import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/cn';
import { VIEWPORT, revealVariants, staggerVariants, transition } from '../../lib/motion';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'left',
  className,
}: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={staggerVariants(0.08)}
      className={cn(
        'mb-14 sm:mb-20',
        align === 'center' && 'mx-auto max-w-3xl text-center',
        className
      )}
    >
      {eyebrow && (
        <motion.p
          variants={revealVariants}
          transition={transition}
          className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-ink-3"
        >
          {eyebrow}
        </motion.p>
      )}

      <motion.h2
        variants={revealVariants}
        transition={transition}
        className="tracking-display text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.05] text-ink"
      >
        {title}
      </motion.h2>

      {lede && (
        <motion.p
          variants={revealVariants}
          transition={transition}
          className={cn(
            'mt-6 text-lg leading-relaxed text-ink-2 sm:text-xl',
            align === 'left' && 'max-w-2xl'
          )}
        >
          {lede}
        </motion.p>
      )}
    </motion.div>
  );
}
