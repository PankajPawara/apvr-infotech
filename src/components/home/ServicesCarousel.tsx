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

/**
 * Core Capabilities — Canva v3.0 Slide 6 ("Architectural Index & Side-Scroll Showcase")
 * adapted to APVR Infotech's locked Blue/Navy palette (zero red):
 * - Desktop (lg+): sharp 01–06 vertical Architectural Index (left) synced with a Deep Navy spotlight preview panel (right).
 * - All viewports: sharp flat 3-up horizontal snap preview carousel below with edge-hiding Prev/Next arrows & pagination dots.
 */
export default function ServicesCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedService, setSelectedService] = useState(0);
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

  const handleSelectIndex = (idx: number) => {
    setSelectedService(idx);
    scrollToSlide(idx);
  };

  const handlePrev = () => {
    const next = Math.max(0, activeIndex - 1);
    setSelectedService(next);
    scrollToSlide(next);
  };

  const handleNext = () => {
    const next = Math.min(maxIndex, activeIndex + 1);
    setSelectedService(next);
    scrollToSlide(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft' && canPrev) {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight' && canNext) {
      event.preventDefault();
      handleNext();
    }
  };

  const spotlight = ALL_SERVICES[selectedService] ?? ALL_SERVICES[0];
  const SpotlightIcon = iconMap[spotlight.icon];

  return (
    <AnimatedContent distance={26} duration={0.6} delay={0.05}>
      <div className="flex flex-col gap-10">
        {/* Desktop Architectural Index + Deep Navy Spotlight Preview (Slide 6 layout, APVR Blue) */}
        <div className="hidden items-stretch gap-8 lg:grid lg:grid-cols-12">
          <div
            className="flex flex-col gap-2 lg:col-span-5"
            role="tablist"
            aria-label="Core capabilities index"
          >
            {ALL_SERVICES.map((service, idx) => {
              const isSelected = idx === selectedService;
              return (
                <button
                  key={service.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectIndex(idx)}
                  onMouseEnter={() => setSelectedService(idx)}
                  className={`group flex min-h-[58px] w-full items-center justify-between gap-4 border border-border-token bg-white px-5 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                    isSelected
                      ? 'border-l-[3px] border-l-primary bg-white shadow-[0_6px_18px_-14px_rgba(11,30,58,0.28)]'
                      : 'border-l-[3px] border-l-transparent hover:border-l-primary/45 hover:bg-surface-subtle/60'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span
                      className={`tabular-figures shrink-0 text-xs font-semibold tracking-[0.08em] ${
                        isSelected ? 'text-primary-accessible' : 'text-muted'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`truncate font-[var(--font-heading)] text-[1rem] font-semibold tracking-[-0.015em] ${
                        isSelected ? 'text-navy' : 'text-body group-hover:text-navy'
                      }`}
                    >
                      {service.title}
                    </span>
                  </span>
                  <HiOutlineArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'translate-x-0.5 text-primary-accessible'
                        : 'text-muted/60 group-hover:translate-x-0.5 group-hover:text-primary-accessible'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Deep Navy Capability Spotlight */}
          <div
            className="flex flex-col justify-between overflow-hidden border border-navy/15 border-t-[3px] border-t-primary bg-navy text-white lg:col-span-7"
            role="tabpanel"
            aria-label={`${spotlight.title} preview`}
          >
            <div className="grid h-full grid-cols-12">
              <div className="col-span-6 flex flex-col justify-between gap-6 p-8">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="tabular-figures text-xs font-semibold tracking-[0.1em] text-[#93B4FE]">
                      0{selectedService + 1}
                    </span>
                    <span className="h-px w-5 bg-[#93B4FE]/45" aria-hidden="true" />
                    <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#C7D9FF]">
                      {spotlight.groupLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#93B4FE]">
                      <SpotlightIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="font-[var(--font-heading)] text-[1.4375rem] font-semibold leading-[1.2] tracking-[-0.02em] text-white">
                      {spotlight.title}
                    </p>
                  </div>

                  <p className="text-sm leading-[1.65] text-[#D8E2F0]">
                    {spotlight.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={spotlight.href}
                    className="btn-primary group whitespace-nowrap"
                  >
                    <span>{spotlight.ctaLabel}</span>
                    <HiOutlineArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  {spotlight.secondaryHref && (
                    <a
                      href={spotlight.secondaryHref}
                      className="text-xs font-semibold text-[#C7D9FF] underline underline-offset-4 transition-colors hover:text-white"
                    >
                      Mobile Apps
                    </a>
                  )}
                </div>
              </div>

              <div className="relative col-span-6 overflow-hidden border-l border-white/10 bg-[#07152B]">
                <img
                  key={spotlight.image}
                  src={spotlight.image}
                  alt={spotlight.imageAlt}
                  width="640"
                  height="400"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3-Up Horizontal Snap Preview Strip */}
        <div>
          <p className="mb-3 text-[11px] font-semibold tracking-[0.1em] uppercase text-muted">
            3-Up Horizontal Snap Preview
          </p>

          <div className="relative">
            {canPrev && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous services"
                className="absolute top-[100px] left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:top-1/2 md:left-0 md:-translate-x-1/2"
              >
                <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            {canNext && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next services"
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
              aria-label="APVR Infotech services carousel"
              tabIndex={0}
              className="apvr-carousel-scroller -mx-2.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="apvr-carousel-track">
                {ALL_SERVICES.map((card, idx) => {
                  const Icon = iconMap[card.icon];
                  const isHighlighted = idx === selectedService;
                  return (
                    <div key={card.title} className="apvr-carousel-slide">
                      <article
                        onMouseEnter={() => setSelectedService(idx)}
                        className={`group flex w-full flex-col overflow-hidden border border-border-token bg-white transition-colors duration-200 ${
                          isHighlighted
                            ? 'border-t-[3px] border-t-primary'
                            : 'border-t-[3px] border-t-border-strong hover:border-t-primary'
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-token bg-navy">
                          <img
                            src={card.image}
                            alt={card.imageAlt}
                            width="600"
                            height="375"
                            loading="eager"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`tabular-figures text-xs font-semibold tracking-[0.06em] ${
                                  isHighlighted ? 'text-primary-accessible' : 'text-muted'
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-primary-accessible">
                                {card.groupLabel}
                              </span>
                            </div>

                            <div className="flex items-center gap-2.5">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-soft text-primary-accessible transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                                <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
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
              className="mt-6 flex items-center justify-center gap-2"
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
