import type {ReactNode} from 'react';
import {motion} from 'motion/react';
import {EASE} from './shared';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the reveal starts (use for gentle staggering). */
  delay?: number;
  /** Vertical travel in px. Kept small so it reads as "settling", not "flying in". */
  y?: number;
}

/** Fades content in once, the first time it scrolls into view. */
export function Reveal({children, className, delay = 0, y = 14}: RevealProps) {
  return (
    <motion.div
      initial={{opacity: 0, y}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-60px'}}
      transition={{duration: 0.55, delay, ease: EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}
