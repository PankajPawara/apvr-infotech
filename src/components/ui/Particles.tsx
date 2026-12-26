'use client';

/**
 * Adapted from Magic UI Particles:
 * https://magicui.design/docs/components/particles
 *
 * Performance refinements for APVR-INFOTECH:
 * - Tracks mouse position in a ref (zero React re-renders per mousemove)
 * - Pauses requestAnimationFrame when offscreen via IntersectionObserver
 * - Respects prefers-reduced-motion with a calm static particle field
 */
import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

export interface ParticlesProps extends ComponentPropsWithoutRef<'div'> {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
  size?: number;
  refresh?: boolean;
  color?: string;
  vx?: number;
  vy?: number;
}

function hexToRgb(hex: string): [number, number, number] {
  let clean = hex.replace('#', '');
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((char) => char + char)
      .join('');
  }
  const value = parseInt(clean, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

type Circle = {
  x: number;
  y: number;
  translateX: number;
  translateY: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  dx: number;
  dy: number;
  magnetism: number;
};

export function Particles({
  className = '',
  quantity = 60,
  staticity = 48,
  ease = 60,
  size = 0.7,
  refresh = false,
  color = '#2563EB',
  vx = 0,
  vy = 0,
  ...props
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const rgb = hexToRgb(color);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: 0, y: 0 };
    const dims = { w: 0, h: 0 };
    let circles: Circle[] = [];
    let rafId: number | null = null;
    let resizeTimer: number | null = null;
    let visible = true;

    const createCircle = (seedAlpha = false): Circle => {
      const targetAlpha = parseFloat((Math.random() * 0.45 + 0.14).toFixed(2));
      return {
        x: Math.random() * Math.max(1, dims.w),
        y: Math.random() * Math.max(1, dims.h),
        translateX: 0,
        translateY: 0,
        size: Math.random() * 1.8 + size,
        alpha: seedAlpha ? targetAlpha : 0,
        targetAlpha,
        dx: (Math.random() - 0.5) * 0.16,
        dy: (Math.random() - 0.5) * 0.16,
        magnetism: 0.25 + Math.random() * 3.2,
      };
    };

    const drawCircle = (circle: Circle) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(circle.translateX, circle.translateY);
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${circle.alpha.toFixed(3)})`;
      ctx.fill();
    };

    const init = () => {
      dims.w = container.offsetWidth;
      dims.h = container.offsetHeight;
      if (dims.w < 1 || dims.h < 1) return;
      canvas.width = Math.round(dims.w * dpr);
      canvas.height = Math.round(dims.h * dpr);
      canvas.style.width = `${dims.w}px`;
      canvas.style.height = `${dims.h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, dims.w, dims.h);
      circles = Array.from({ length: quantity }, () => createCircle(reduce));
      for (const c of circles) drawCircle(c);
    };

    const step = () => {
      rafId = null;
      if (!visible) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, dims.w, dims.h);

      for (let i = 0; i < circles.length; i++) {
        const c = circles[i];
        const closestEdge = Math.min(
          c.x + c.translateX - c.size,
          dims.w - c.x - c.translateX - c.size,
          c.y + c.translateY - c.size,
          dims.h - c.y - c.translateY - c.size
        );
        const edgeFade = Math.max(0, Math.min(1, closestEdge / 24));
        if (edgeFade >= 1) {
          c.alpha = Math.min(c.targetAlpha, c.alpha + 0.018);
        } else {
          c.alpha = c.targetAlpha * edgeFade;
        }
        c.x += c.dx + vx;
        c.y += c.dy + vy;
        c.translateX += (mouse.x / (staticity / c.magnetism) - c.translateX) / ease;
        c.translateY += (mouse.y / (staticity / c.magnetism) - c.translateY) / ease;

        if (
          c.x < -c.size ||
          c.x > dims.w + c.size ||
          c.y < -c.size ||
          c.y > dims.h + c.size
        ) {
          circles[i] = createCircle(false);
        }
        drawCircle(circles[i]);
      }

      rafId = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (!reduce && visible && rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      if (reduce) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left - dims.w / 2;
      const y = event.clientY - rect.top - dims.h / 2;
      if (x < dims.w / 2 && x > -dims.w / 2 && y < dims.h / 2 && y > -dims.h / 2) {
        mouse.x = x;
        mouse.y = y;
      }
    };

    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(init, 180);
    };

    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) start();
      else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
    observer.observe(container);

    init();
    start();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
    };
  }, [color, ease, quantity, refresh, size, staticity, vx, vy]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn('pointer-events-none', className)}
      {...props}
    >
      <canvas ref={canvasRef} className="size-full block" />
    </div>
  );
}

export default Particles;
