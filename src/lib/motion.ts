import type { Transition, Variants } from 'motion/react';

/**
 * Apple's motion language: long durations, heavy deceleration, no bounce on
 * content (bounce is reserved for direct-manipulation affordances).
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const transition: Transition = {
  duration: 0.9,
  ease: EASE_OUT_EXPO,
};

/** The single reveal used for every section: rise 24px out of a soft blur. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

/** Parent that walks its children in with a small stagger. */
export function staggerVariants(stagger = 0.07, delay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
}

export const VIEWPORT = { once: true, margin: '-12% 0px -12% 0px' } as const;
