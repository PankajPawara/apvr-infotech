import React, { type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { cn } from '../../lib/utils';

export interface RippleProps extends ComponentPropsWithoutRef<'div'> {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
  circleColor?: string;
}

/**
 * Adapted from Magic UI Ripple (https://magicui.design/docs/components/ripple)
 * Tuned for dark navy APVR surfaces with GPU-only animation and reduced-motion support.
 */
export const Ripple = React.memo(function Ripple({
  mainCircleSize = 210,
  mainCircleOpacity = 0.24,
  numCircles = 8,
  circleColor = '56, 189, 248',
  className,
  ...props
}: RippleProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 select-none [mask-image:radial-gradient(circle_at_center,white_25%,transparent_80%)]',
        className
      )}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 68;
        const opacity = Math.max(0.03, mainCircleOpacity - i * 0.026);
        const isDashed = i === numCircles - 1;

        return (
          <div
            key={i}
            className="animate-ripple absolute top-1/2 left-1/2 rounded-full border"
            style={
              {
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animationDelay: `${i * 0.09}s`,
                borderStyle: isDashed ? 'dashed' : 'solid',
                borderWidth: '1px',
                borderColor: `rgba(${circleColor}, ${Math.min(1, opacity * 1.9)})`,
                backgroundColor: `rgba(${circleColor}, ${Math.max(0.015, opacity * 0.24)})`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
});

Ripple.displayName = 'Ripple';
