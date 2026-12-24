import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { MOTION_EASE_CONTROL } from './motionConfig';

interface AnimatedButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline-light';
}

const variantStyles = {
  primary:
    'bg-primary text-white shadow-sm hover:bg-primary-hover hover:shadow-[0_10px_24px_-8px_rgba(37,99,235,0.42)]',
  secondary:
    'border border-blue-soft bg-white text-primary hover:bg-surface-soft',
  'outline-light':
    'border border-blue-soft/45 bg-white/10 text-white hover:bg-white/20',
};

/**
 * Reusable accessible CTA link with calm color/fill transition and subtle press feedback.
 * Zero continuous shimmer/GPU repaints.
 */
export default function AnimatedButton({
  children,
  variant = 'primary',
  className = '',
  style,
  ...rest
}: AnimatedButtonProps) {
  return (
    <a
      {...rest}
      style={{
        transitionTimingFunction: `cubic-bezier(${MOTION_EASE_CONTROL.join(', ')})`,
        ...style,
      }}
      className={`animated-btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold ${variantStyles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
