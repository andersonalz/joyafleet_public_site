"use client";

import type { ReactNode } from 'react';
import { motion, MotionConfig } from 'motion/react';

type RevealVariant = 'breadcrumb' | 'aboutBreadcrumb' | 'hero' | 'homeHero' | 'aboutRight' | 'badge';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  variant: RevealVariant;
  aos?: string;
  aosDuration?: string;
}

interface InViewRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const revealProps = {
  breadcrumb: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  aboutBreadcrumb: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  },
  hero: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
  homeHero: {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: 'easeOut' },
  },
  aboutRight: {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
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

export function InViewReveal({ children, className, delay = 0 }: InViewRevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.4, ease: 'easeOut', delay }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
