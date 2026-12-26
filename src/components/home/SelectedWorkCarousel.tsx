import { useCallback, useEffect, useRef, useState } from 'react';
import {
  HiOutlineArrowUpRight,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from 'react-icons/hi2';
import type { CaseStudyRecord } from '../../data/work';
import AnimatedContent from '../ui/AnimatedContent';

interface SelectedWorkCarouselProps {
  projects: CaseStudyRecord[];
}

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
}

/**
 * Selected Work Carousel:
 * - Native smooth horizontal side-scrolling with scroll-snap (touch swipe, trackpad, keyboard, arrows, dots).
 * - Pure CSS responsive slide widths (`1` mobile, `2` tablet, `3` desktop) — zero SSR squeeze!
 * - Circular edge-straddling Prev/Next buttons hide automatically when nothing remains on that side.
 * - Centered dotted pagination indicator below the cards (hidden when all fit on screen).
 */
export default function SelectedWorkCarousel({ projects }: SelectedWorkCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const syncScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const nextVisible = Math.min(projects.length || 1, getVisibleCount(window.innerWidth));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const maxIdx = Math.max(0, projects.length - nextVisible);
    const stepWidth = nextVisible > 0 ? el.clientWidth / nextVisible : el.clientWidth;
    const computedIdx = stepWidth > 0 ? Math.round(el.scrollLeft / stepWidth) : 0;

    setVisibleCount(nextVisible);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setActiveIndex(Math.min(Math.max(0, computedIdx), maxIdx));
  }, [projects.length]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    syncScrollState();

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        syncScrollState();
      });
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', syncScrollState, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncScrollState);
      ro.observe(el);
    }

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', syncScrollState);
      ro?.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [syncScrollState]);

  if (projects.length === 0) return null;

  const effectiveVisible = Math.min(visibleCount, projects.length);
  const maxIndex = Math.max(0, projects.length - effectiveVisible);
  const pageCount = maxIndex + 1;

  const scrollToSlide = (targetIndex: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(0, targetIndex), maxIndex);
    const stepWidth = effectiveVisible > 0 ? el.clientWidth / effectiveVisible : el.clientWidth;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    setActiveIndex(clamped);
    el.scrollTo({
      left: clamped * stepWidth,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  const handlePrev = () => scrollToSlide(activeIndex - 1);
  const handleNext = () => scrollToSlide(activeIndex + 1);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft' && canPrev) {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight' && canNext) {
      event.preventDefault();
      handleNext();
    }
  };

  return (
    <AnimatedContent distance={26} duration={0.6} delay={0.05}>
      <div>
        <div className="relative">
          {canPrev && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous selected work"
              className="absolute top-[100px] left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:top-1/2 md:left-0 md:-translate-x-1/2"
            >
              <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {canNext && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next selected work"
              className="absolute top-[100px] right-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:top-1/2 md:right-0 md:translate-x-1/2"
            >
              <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <div
            ref={scrollerRef}
            onKeyDown={handleKeyDown}
            role="region"
            aria-roledescription="carousel"
            aria-label="Selected work carousel"
            tabIndex={0}
            className="apvr-carousel-scroller -mx-2.5 py-1 focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <div className="apvr-carousel-track">
              {projects.map((project) => {
                const hasExternal = Boolean(project.externalUrl);
                return (
                  <div key={project.slug} className="apvr-carousel-slide">
                    <article className="card-surface card-surface-interactive group flex w-full flex-col overflow-hidden">
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-token bg-[var(--surface-subtle)]">
                        {project.image && (
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width="640"
                            height="400"
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                        )}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          {project.isConceptDemo && (
                            <span className="rounded-full bg-navy/92 px-2.5 py-1 text-[11px] font-semibold text-white">
                              Concept Demonstration
                            </span>
                          )}
                          {project.needsConsent && (
                            <span className="rounded-full border border-border-token bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-muted">
                              Preview
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                        <div className="space-y-2.5">
                          <p className="type-label text-primary-hover">{project.category}</p>
                          <h3 className="type-card-h3 text-navy">{project.title}</h3>
                          <p className="text-sm leading-relaxed text-body">
                            {project.challenge}
                          </p>
                          <p className="pt-1 text-xs leading-snug text-muted">
                            <span className="font-semibold text-navy">APVR Role:</span> {project.role}
                          </p>
                        </div>

                        <div className="border-t border-border-token pt-4">
                          {hasExternal ? (
                            <a
                              href={project.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary-hover transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                              <span>Visit Live Preview</span>
                              <HiOutlineArrowUpRight
                                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : (
                            <span className="inline-flex min-h-[36px] items-center text-xs font-medium text-muted">
                              Full case study coming in Phase 2
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Centered dotted pagination indicator below the cards (hidden when all fit on screen) */}
        {pageCount > 1 && (
          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Selected work slide pagination"
          >
            {Array.from({ length: pageCount }).map((_, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to selected work slide ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active ? 'w-7 bg-primary' : 'w-2.5 bg-border-strong hover:bg-primary/50'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </AnimatedContent>
  );
}
