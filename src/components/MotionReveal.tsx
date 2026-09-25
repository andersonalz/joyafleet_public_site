"use client";

import type { ReactNode } from 'react';
import { motion, MotionConfig } from 'motion/react';

type RevealVariant = 'breadcrumb' | 'hero' | 'badge';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  variant: RevealVariant;
  aos?: string;
  aosDuration?: string;
}

const revealProps = {
  breadcrumb: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  hero: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
  badge: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.4, delay: 0.15 },
  },
} as const;

export function MotionReveal({ children, className, variant, aos, aosDuration }: MotionRevealProps) {
  const props = revealProps[variant];

  if (variant === 'badge') {
    return (
      <MotionConfig reducedMotion="user">
        <motion.span {...props} className={className}>
          {children}
        </motion.span>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div {...props} data-aos={aos} data-aos-duration={aosDuration} className={className}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
