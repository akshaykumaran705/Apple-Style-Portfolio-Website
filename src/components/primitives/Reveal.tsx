import { motion, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';
import { VIEWPORT, revealVariants, transition } from '../../lib/motion';

interface Props extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  delay?: number;
}

/**
 * The single scroll reveal used across the whole page: rise out of a soft
 * blur. Using one primitive everywhere is what makes the scroll feel composed
 * rather than like six different animation ideas.
 */
export function Reveal({ children, delay = 0, ...rest }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={revealVariants}
      transition={{ ...transition, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
