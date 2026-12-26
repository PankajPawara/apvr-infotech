'use client';

/**
 * Adapted from Magic UI Meteors:
 * https://magicui.design/docs/components/meteors
 */
import { useEffect, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

export interface MeteorsProps {
  number?: number;
  minDelay?: number;
  maxDelay?: number;
  minDuration?: number;
  maxDuration?: number;
  angle?: number;
  className?: string;
}

export function Meteors({
  number = 18,
  minDelay = 0.2,
  maxDelay = 2.4,
  minDuration = 3,
  maxDuration = 9,
  angle = 215,
  className,
}: MeteorsProps) {
  const [meteorStyles, setMeteorStyles] = useState<Array<CSSProperties>>([]);

  useEffect(() => {
    const styles = Array.from({ length: number }, () => ({
      '--angle': `${-angle}deg`,
      top: `${Math.floor(Math.random() * 20 - 8)}%`,
      left: `${Math.floor(Math.random() * 105)}%`,
      animationDelay: `${(Math.random() * (maxDelay - minDelay) + minDelay).toFixed(2)}s`,
      animationDuration: `${(Math.random() * (maxDuration - minDuration) + minDuration).toFixed(2)}s`,
    })) as Array<CSSProperties>;
    setMeteorStyles(styles);
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
    >
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          style={style}
          className={cn(
            'animate-meteor pointer-events-none absolute h-1 w-1 rotate-[var(--angle)] rounded-full bg-primary/70 shadow-[0_0_8px_rgba(37,99,235,0.45)]',
            className
          )}
        >
          <span className="pointer-events-none absolute top-1/2 left-0 -z-10 h-px w-[78px] -translate-y-1/2 bg-gradient-to-r from-primary/65 via-accent/35 to-transparent" />
        </span>
      ))}
    </div>
  );
}

export default Meteors;
