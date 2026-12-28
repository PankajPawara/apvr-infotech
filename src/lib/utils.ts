import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges conditional class names and resolves conflicting Tailwind CSS utilities.
 * Shared helper for Magic UI and local React components.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
