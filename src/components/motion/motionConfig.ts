/**
 * Shared zero-GPU motion constants for APVR Infotech.
 * Uses calm sine-out deceleration for reveals and smooth ease for controls.
 * Avoids bounce/overshoot, 3D transforms, blur filters, and will-change hints.
 */

export const MOTION_EASE_OUT = [0.33, 1, 0.68, 1] as const;
export const MOTION_EASE_CONTROL = [0.4, 0, 0.2, 1] as const;

export const MOTION_DURATION = {
  fast: 0.28,
  control: 0.38,
  tabPanel: 0.48,
  carousel: 0.85,
  faqOpen: 0.62,
  faqClose: 0.48,
  reveal: 1.15,
  revealSlow: 1.35,
  countUp: 1.4,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.12,
} as const;

export const MOTION_STAGGER = {
  tight: 0.06,
  card: 0.12,
  maxDelay: 0.36,
} as const;

export type RevealVariant = 'up' | 'heading' | 'left' | 'right' | 'scale' | 'fade';

export function cappedStagger(index: number, stepMs = 120, maxMs = 360): number {
  return Math.min(index * stepMs, maxMs);
}
