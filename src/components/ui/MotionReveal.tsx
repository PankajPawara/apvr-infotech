import type { ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export default function MotionReveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: MotionRevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
