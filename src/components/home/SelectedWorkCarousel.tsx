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

function WorkCard({
  project,
  variant = 'compact',
}: {
  project: CaseStudyRecord;
  variant?: 'lead' | 'compact';
}) {
  const hasExternal = Boolean(project.externalUrl);
  const isLead = variant === 'lead';

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden border border-border-token bg-white transition-colors duration-200 hover:border-primary/60">
      <div
        className={`relative w-full overflow-hidden border-b-[3px] border-b-primary bg-[var(--surface-subtle)] ${
          isLead ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:flex-1' : 'aspect-[16/9]'
        }`}
      >
        {project.image && (
          <img
            src={project.image}
            alt={project.imageAlt}
            width="640"
            height="400"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.025]"
          />
        )}
      </div>

      <div
        className={`flex flex-col justify-between ${
          isLead ? 'shrink-0 gap-6 p-6 sm:p-8' : 'flex-1 gap-4 p-5 sm:p-6'
        }`}
      >
        <div className={isLead ? 'space-y-3' : 'space-y-2'}>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="type-label text-primary-accessible">
              {project.isConceptDemo ? 'Concept Demonstration' : project.category}
            </span>
            {project.needsConsent && (
              <span className="text-[11px] font-medium text-muted">&middot; Preview</span>
            )}
          </div>

          <h3
            className={
              isLead
                ? 'font-[var(--font-heading)] text-[1.375rem] font-semibold leading-[1.2] tracking-[-0.02em] text-navy sm:text-[1.75rem]'
                : 'type-card-h3 text-navy'
            }
          >
            {project.title}
          </h3>

          <p className={isLead ? 'max-w-[58ch] text-[0.9375rem] leading-[1.65] text-body' : 'text-sm leading-relaxed text-body'}>
            {project.challenge}
          </p>

          {isLead && (
            <p className="pt-1 text-xs leading-snug text-muted">
              <span className="font-semibold text-navy">APVR Role:</span> {project.role}
            </p>
          )}
        </div>

        <div className="border-t border-border-token pt-3.5">
          {hasExternal ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary-accessible transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
  );
}

/**
 * Selected Work — Canva v3.0 Slide 8 ("Asymmetric Editorial Showcase")
 * adapted to APVR Infotech's locked Blue/Navy palette (zero red):
 * - Desktop (lg+): 60% oversized lead card (left) + 40% vertically stacked pair (right).
 * - Tablet (md): full-width lead card + balanced 2-up pair below.
 * - Mobile (<md): swipeable card stack with auto-hiding edge arrows + pagination dots.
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

  const [lead, ...rest] = projects;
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

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft' && canPrev) {
      event.preventDefault();
      scrollToSlide(activeIndex - 1);
    } else if (event.key === 'ArrowRight' && canNext) {
      event.preventDefault();
      scrollToSlide(activeIndex + 1);
    }
  };

  return (
    <AnimatedContent distance={26} duration={0.6} delay={0.05}>
      <div>
        {/* Tablet & Desktop: Asymmetric Editorial Showcase (Slide 8: 60% lead + 40% stacked pair) */}
        <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-12">
          <div className={rest.length > 0 ? 'md:col-span-2 lg:col-span-7' : 'md:col-span-2 lg:col-span-12'}>
            <WorkCard project={lead} variant="lead" />
          </div>

          {rest.length > 0 && (
            <div className="grid gap-6 md:col-span-2 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {rest.map((project) => (
                <WorkCard key={project.slug} project={project} variant="compact" />
              ))}
            </div>
          )}
        </div>

        {/* Mobile (<768px): Swipeable card stack with auto-hiding edge arrows + dots */}
        <div className="md:hidden">
          <div className="relative">
            {canPrev && (
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                aria-label="Previous selected work"
                className="absolute top-[100px] left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            {canNext && (
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                aria-label="Next selected work"
                className="absolute top-[100px] right-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
              className="apvr-carousel-scroller -mx-2.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="apvr-carousel-track">
                {projects.map((project, idx) => (
                  <div key={project.slug} className="apvr-carousel-slide">
                    <WorkCard project={project} variant={idx === 0 ? 'lead' : 'compact'} />
                  </div>
                ))}
              </div>
            </div>
          </div>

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
      </div>
    </AnimatedContent>
  );
}
