'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import {
  LANDING_SECTIONS,
  navigateToLandingSection,
  useSectionNavigation,
} from '../../lib/sectionNavigation';

interface SectionProgressProps {
  initialPath?: string;
}

/**
 * Fixed left-side vertical section progress rail for the landing page.
 * Shares a single IntersectionObserver store with HeaderNav so checkpoints
 * and navbar active states never drift out of sync.
 */
export default function SectionProgress({ initialPath = '/' }: SectionProgressProps) {
  const { isHome, activeIndex } = useSectionNavigation(initialPath);
  const [hydrated, setHydrated] = useState(false);
  const [tone, setTone] = useState<'light' | 'dark'>(initialPath === '/' ? 'dark' : 'light');

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHome || typeof window === 'undefined') return;
    let rafId = 0;

    const checkTone = () => {
      rafId = 0;
      const midY = window.innerHeight / 2;
      const darkBands = document.querySelectorAll<HTMLElement>('#home, section.bg-gradient-dark-tech');
      let overDark = false;
      for (const band of darkBands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY) {
          overDark = true;
          break;
        }
      }
      setTone((prev) => (prev === (overDark ? 'dark' : 'light') ? prev : overDark ? 'dark' : 'light'));
    };

    const scheduleCheck = () => {
      if (!rafId) rafId = window.requestAnimationFrame(checkTone);
    };

    checkTone();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    document.addEventListener('astro:page-load', scheduleCheck);
    document.addEventListener('astro:after-swap', scheduleCheck);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      document.removeEventListener('astro:page-load', scheduleCheck);
      document.removeEventListener('astro:after-swap', scheduleCheck);
    };
  }, [isHome]);

  if (!isHome) return null;

  const totalSteps = Math.max(1, LANDING_SECTIONS.length - 1);
  const clampedActive = Math.max(0, activeIndex);
  const progressPercent = (clampedActive / totalSteps) * 100;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    navigateToLandingSection(sectionId);
  };

  return (
    <nav
      aria-label="Page section progress"
      data-hydrated={hydrated ? 'true' : 'false'}
      data-tone={tone}
      className="section-progress-rail hidden xl:flex fixed xl:left-1.5 min-[1360px]:left-4 2xl:left-8 top-1/2 z-30 -translate-y-1/2 flex-col items-center rounded-full px-0.5 py-2.5 min-[1360px]:px-1.5 min-[1360px]:py-3"
    >
      <div className="relative flex flex-col items-center">
        {/* Background vertical track & section-driven fill line */}
        <span
          aria-hidden="true"
          className="section-progress-track pointer-events-none absolute left-1/2 top-[11px] bottom-[11px] w-[2px] -translate-x-1/2 rounded-full bg-navy/15"
        >
          <span
            className="section-progress-fill block w-full rounded-full"
            style={{ height: `${progressPercent}%` }}
          />
        </span>

        <ol className="relative m-0 flex list-none flex-col items-center gap-1.5 xl:gap-2 p-0">
          {LANDING_SECTIONS.map((section, idx) => {
            const state =
              idx < clampedActive ? 'completed' : idx === clampedActive ? 'active' : 'upcoming';
            const isActive = state === 'active';

            return (
              <li key={section.id} className="group relative flex items-center justify-center">
                <a
                  href={section.href}
                  aria-label={`Jump to ${section.label}`}
                  aria-current={isActive ? 'location' : undefined}
                  data-state={state}
                  onClick={(event) => handleClick(event, section.id)}
                  className="section-progress-link relative flex h-[20px] w-[20px] min-[1360px]:h-[22px] min-[1360px]:w-[22px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="section-progress-dot block rounded-full" aria-hidden="true" />
                </a>

                <span
                  aria-hidden="true"
                  className="section-progress-tooltip pointer-events-none hidden xl:inline-flex items-center whitespace-nowrap rounded-md bg-navy px-2.5 py-1 text-[11px] font-medium text-white shadow-md"
                >
                  {section.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
