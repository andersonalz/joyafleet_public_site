"use client";

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export function PulseMarker({ children, className }: { children: ReactNode; className: string }) {
  return <motion.div animate={{ scale: [1, 1.06, 1], opacity: [.84, 1, .84] }} transition={{ duration: 2.2, repeat: Infinity }} className={className}>{children}</motion.div>;
}
