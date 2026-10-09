import { motion } from 'motion/react';
import { cn } from '../../lib/cn';
import { EASE_OUT_EXPO } from '../../lib/motion';

/**
 * Apple's headline reveal: each word rises out of its own clipping mask, so
 * the line assembles itself instead of fading in as one block.
 *
 * Words are wrapped in `overflow-hidden` spans and the whole string is kept
 * in an `aria-label` on the parent, so a screen reader still reads one
 * sentence rather than a list of fragments.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.075,
  as: Tag = 'span',
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'span' | 'h1' | 'h2' | 'p';
}) {
  const words = text.split(' ');

  return (
    <Tag className={cn('block', className)} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          // The padding stops descenders (g, y, p) being clipped by the mask.
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: 1.1,
              delay: delay + i * stagger,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
