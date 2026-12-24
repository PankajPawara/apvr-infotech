import { useRef, type ReactNode } from 'react';
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ParallaxLayerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Lightweight 2D scroll-linked parallax wrapper (strictly vertical y translate, zero 3D/GPU hints).
 */
export default function ParallaxLayer({
  children,
  offset = 18,
  className = '',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className={className}>
        <motion.div style={prefersReduced ? undefined : { y }}>
          {children}
        </motion.div>
      </div>
    </MotionConfig>
  );
}
