import { useCallback, useEffect, useRef, useState } from 'react';
import {
  HiOutlineArrowRight,
  HiOutlineChartBarSquare,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineCircleStack,
  HiOutlineCpuChip,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineSquares2X2,
} from 'react-icons/hi2';
import { homepageServiceGroups } from '../../data/services';
import AnimatedContent from '../ui/AnimatedContent';

const iconMap = {
  database: HiOutlineCircleStack,
  'bar-chart': HiOutlineChartBarSquare,
  sparkles: HiOutlineSparkles,
  cpu: HiOutlineCpuChip,
  globe: HiOutlineGlobeAlt,
  layers: HiOutlineSquares2X2,
} as const;

type FlatServiceCard = (typeof homepageServiceGroups)[number]['cards'][number] & {
  groupLabel: string;
};

const ALL_SERVICES: FlatServiceCard[] = homepageServiceGroups.flatMap((group) =>
  group.cards.map((card) => ({
    ...card,
    groupLabel: group.groupLabel,
  }))
);

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
}

const SHORT_LABELS: Record<string, string> = {
  'Data Engineering': 'Data Engineering',
  'Data Analytics & BI': 'Analytics & BI',
  'Generative AI': 'Generative AI',
  'AI & Machine Learning': 'AI & ML',
  'Website & Mobile Development': 'Web & Mobile',
  'Custom Software & SaaS': 'Custom Software & SaaS',
};

/**
 * Core Capabilities — Canva Slide 5 Visual Showcase & Smooth Side Scroll (APVR Blue palette):
 * - Top numbered index bar (`01`–`06`) with crisp active 2px blue underline that jumps straight to any card.
 * - Sharp flat architectural cards (`border-border-token`) with full-bleed `aspect-[16/10]` photos and left active blue edge.
 * - Native smooth horizontal side-scrolling with scroll-snap + auto-hiding edge arrows + bottom pagination dots.
 */
export default function ServicesCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const syncScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const nextVisible = getVisibleCount(window.innerWidth);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const maxIdx = Math.max(0, ALL_SERVICES.length - nextVisible);
    const stepWidth = nextVisible > 0 ? el.clientWidth / nextVisible : el.clientWidth;
    const computedIdx = stepWidth > 0 ? Math.round(el.scrollLeft / stepWidth) : 0;

    setVisibleCount(nextVisible);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setActiveIndex(Math.min(Math.max(0, computedIdx), maxIdx));
  }, []);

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

  const maxIndex = Math.max(0, ALL_SERVICES.length - visibleCount);
  const pageCount = maxIndex + 1;

  const scrollToSlide = (targetIndex: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(0, targetIndex), maxIndex);
    const stepWidth = visibleCount > 0 ? el.clientWidth / visibleCount : el.clientWidth;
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
      <div className="flex flex-col gap-6">
        {/* Top numbered capability index bar (Canva Slide 5 architecture, APVR Blue accent) */}
        <nav
          aria-label="Core capabilities index"
          className="flex items-stretch overflow-x-auto border-b border-border-token [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ALL_SERVICES.map((card, idx) => {
            const isActive = idx === activeIndex;
            const shortLabel = SHORT_LABELS[card.title] ?? card.title;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-current={isActive ? 'true' : undefined}
                className={`group flex min-w-max flex-1 flex-col items-start gap-0.5 border-b-2 px-3 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-4 ${
                  isActive
                    ? 'border-b-primary text-navy'
                    : 'border-b-transparent text-muted hover:border-b-border-strong hover:text-navy'
                }`}
              >
                <span
                  className={`tabular-figures text-[11px] font-semibold tracking-[0.06em] ${
                    isActive ? 'text-primary-accessible' : 'text-muted group-hover:text-primary-accessible'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="whitespace-nowrap font-[var(--font-heading)] text-[13px] font-semibold leading-snug">
                  {shortLabel}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="relative">
          {canPrev && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous services"
              className="absolute top-[100px] left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:top-[116px] md:left-0 md:-translate-x-1/2"
            >
              <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {canNext && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next services"
              className="absolute top-[100px] right-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:top-[116px] md:right-0 md:translate-x-1/2"
            >
              <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <div
            ref={scrollerRef}
            onKeyDown={handleKeyDown}
            role="region"
            aria-roledescription="carousel"
            aria-label="APVR Infotech services carousel"
            tabIndex={0}
            className="apvr-carousel-scroller -mx-2.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <div className="apvr-carousel-track">
              {ALL_SERVICES.map((card, idx) => {
                const Icon = iconMap[card.icon];
                const isActive = idx === activeIndex;
                return (
                  <div key={card.title} className="apvr-carousel-slide">
                    <article
                      className={`group flex w-full flex-col overflow-hidden border bg-white transition-colors duration-200 hover:border-primary ${
                        isActive
                          ? 'border-border-token border-l-2 border-l-primary'
                          : 'border-border-token'
                      }`}
                    >
                      <div
                        className={`relative aspect-[16/10] w-full overflow-hidden border-b border-border-token bg-navy ${
                          card.imageFit === 'cover' ? 'p-0' : 'p-4'
                        }`}
                      >
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          width="560"
                          height="350"
                          loading="eager"
                          decoding="async"
                          className={`relative z-10 h-full w-full transition-transform duration-300 ease-out ${
                            card.imageFit === 'cover'
                              ? 'object-cover group-hover:scale-[1.03]'
                              : 'object-contain group-hover:-translate-y-0.5'
                          }`}
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <p className="type-label text-primary-accessible">{card.groupLabel}</p>
                            <span className="tabular-figures text-xs font-semibold text-muted">
                              0{idx + 1}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-border-token bg-surface-soft text-primary-accessible transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                            </span>
                            <h3 className="type-card-h3 text-navy">{card.title}</h3>
                          </div>

                          <p className="text-sm leading-relaxed text-body">
                            {card.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border-token pt-4">
                          <a
                            href={card.href}
                            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary-accessible transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                          >
                            <span>{card.ctaLabel}</span>
                            <HiOutlineArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </a>

                          {card.secondaryHref && (
                            <a
                              href={card.secondaryHref}
                              className="inline-flex min-h-[36px] items-center text-xs font-medium text-muted underline underline-offset-2 transition-colors hover:text-primary-accessible"
                            >
                              Mobile Apps
                            </a>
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
            className="flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Services slide pagination"
          >
            {Array.from({ length: pageCount }).map((_, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to services slide ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active ? 'w-7 bg-primary' : 'w-2 bg-border-strong hover:bg-primary/50'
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
