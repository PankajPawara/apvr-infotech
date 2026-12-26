import { useEffect, useMemo, useState } from 'react';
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
 * Un-grouped Services Carousel:
 * - Shows 3 cards on desktop (2 tablet, 1 mobile).
 * - Circular Prev/Next buttons sit half-in / half-out of the edge cards on sm+ (inside edge on 360px mobile to avoid overflow).
 * - Centered dotted pagination indicator below the cards.
 */
export default function ServicesCarousel() {
  const [visibleCount, setVisibleCount] = useState(3);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const syncViewport = () => {
      const nextVisible = getVisibleCount(window.innerWidth);
      setVisibleCount(nextVisible);
      setStartIndex((prev) => Math.min(prev, Math.max(0, ALL_SERVICES.length - nextVisible)));
    };

    syncViewport();
    window.addEventListener('resize', syncViewport, { passive: true });
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  const maxIndex = Math.max(0, ALL_SERVICES.length - visibleCount);
  const clampedIndex = Math.min(startIndex, maxIndex);
  const isAtStart = clampedIndex === 0;
  const isAtEnd = clampedIndex >= maxIndex;
  const pageCount = maxIndex + 1;

  const trackStyle = useMemo(
    () => ({
      transform: `translate3d(-${(clampedIndex * 100) / ALL_SERVICES.length}%, 0, 0)`,
      width: `${(ALL_SERVICES.length / visibleCount) * 100}%`,
    }),
    [clampedIndex, visibleCount]
  );

  const handlePrev = () => setStartIndex((prev) => Math.max(0, prev - 1));
  const handleNext = () => setStartIndex((prev) => Math.min(maxIndex, prev + 1));

  return (
    <div>
      {/* Slider container with half-in / half-out circular arrow controls */}
      <div className="relative">
        <button
          type="button"
          onClick={handlePrev}
          disabled={isAtStart}
          aria-label="Previous services"
          className="absolute top-1/2 left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-white/90 disabled:text-muted disabled:opacity-45 disabled:hover:border-border-default disabled:hover:bg-white/90 disabled:hover:text-muted sm:left-0 sm:-translate-x-1/2"
        >
          <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={isAtEnd}
          aria-label="Next services"
          className="absolute top-1/2 right-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border-default bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-white/90 disabled:text-muted disabled:opacity-45 disabled:hover:border-border-default disabled:hover:bg-white/90 disabled:hover:text-muted sm:right-0 sm:translate-x-1/2"
        >
          <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="-mx-2.5 overflow-hidden py-1">
          <div
            className="flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={trackStyle}
          >
            {ALL_SERVICES.map((card) => {
              const Icon = iconMap[card.icon];
              return (
                <div
                  key={card.title}
                  className="flex shrink-0 px-2.5"
                  style={{ width: `${100 / ALL_SERVICES.length}%` }}
                >
                  <article className="card-surface card-surface-interactive group flex w-full flex-col overflow-hidden">
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden border-b border-navy/20 ${
                        card.imageFit === 'cover' ? 'p-0' : 'p-4'
                      }`}
                      style={{
                        background:
                          'radial-gradient(circle at 50% 45%, rgba(60, 114, 252, 0.28) 0%, rgba(17, 42, 79, 0.96) 58%, #0B1E3A 100%)',
                      }}
                    >
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        width="560"
                        height="350"
                        loading="lazy"
                        decoding="async"
                        className={`relative z-10 h-full w-full transition-transform duration-300 ease-out ${
                          card.imageFit === 'cover'
                            ? 'object-cover group-hover:scale-[1.03]'
                            : 'object-contain drop-shadow-[0_10px_22px_rgba(56,189,248,0.22)] group-hover:-translate-y-0.5'
                        }`}
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                      <div className="space-y-3">
                        <p className="type-label text-primary-hover">{card.groupLabel}</p>

                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-soft text-primary-hover transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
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
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary-hover transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
                            className="inline-flex min-h-[36px] items-center text-xs font-medium text-muted underline underline-offset-2 transition-colors hover:text-primary-hover"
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

      {/* Centered dotted pagination indicator below the cards */}
      <div
        className="mt-6 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Services slide pagination"
      >
        {Array.from({ length: pageCount }).map((_, idx) => {
          const active = idx === clampedIndex;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Go to services slide ${idx + 1}`}
              onClick={() => setStartIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active ? 'w-7 bg-primary' : 'w-2.5 bg-border-strong hover:bg-primary/50'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
