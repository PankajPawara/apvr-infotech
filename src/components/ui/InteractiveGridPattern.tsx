'use client';

/**
 * Adapted from Magic UI InteractiveGridPattern:
 * https://magicui.design/docs/components/interactive-grid-pattern
 */
import { useState, type SVGProps } from 'react';
import { cn } from '@/lib/utils';

export interface InteractiveGridPatternProps extends SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
  squares?: [number, number];
  className?: string;
  squaresClassName?: string;
}

export function InteractiveGridPattern({
  width = 56,
  height = 56,
  squares = [28, 16],
  className,
  squaresClassName,
  ...props
}: InteractiveGridPatternProps) {
  const [horizontal, vertical] = squares;
  const [hoveredSquare, setHoveredSquare] = useState<number | null>(null);

  return (
    <svg
      width={width * horizontal}
      height={height * vertical}
      viewBox={`0 0 ${width * horizontal} ${height * vertical}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn(
        'absolute inset-0 h-full w-full',
        className
      )}
      {...props}
    >
      {Array.from({ length: horizontal * vertical }).map((_, index) => {
        const x = (index % horizontal) * width;
        const y = Math.floor(index / horizontal) * height;
        return (
          <rect
            key={index}
            x={x}
            y={y}
            width={width}
            height={height}
            className={cn(
              'stroke-primary/12 transition-[fill] duration-150 ease-out not-[&:hover]:duration-1000',
              hoveredSquare === index ? 'fill-blue-soft/40' : 'fill-transparent',
              squaresClassName
            )}
            onMouseEnter={() => setHoveredSquare(index)}
            onMouseLeave={() => setHoveredSquare(null)}
          />
        );
      })}
    </svg>
  );
}

export default InteractiveGridPattern;
