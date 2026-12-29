import { useCallback, useEffect, useRef, useState } from 'react';
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineStar,
} from 'react-icons/hi2';
import type { TestimonialItem } from '../../data/home';
import AnimatedContent from '../ui/AnimatedContent';

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
}

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
}

function getInitials(name: string): string {
  const clean = name.replace(/\(.*?\)/g, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Testimonials Carousel:
 * - Native smooth horizontal side-scrolling with scroll-snap (touch swipe, trackpad, keyboard, arrows, dots).
 * - Pure CSS responsive slide widths (`1` mobile, `2` tablet, `3` desktop) — zero SSR squeeze!
 * - Circular edge-straddling Prev/Next buttons hide automatically when nothing remains on that side.
 * - Centered dotted pagination indicator below the cards (hidden when all fit on screen).
 */
export default function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const syncScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const nextVisible = Math.min(items.length || 1, getVisibleCount(window.innerWidth));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const maxIdx = Math.max(0, items.length - nextVisible);
    const stepWidth = nextVisible > 0 ? el.clientWidth / nextVisible : el.clientWidth;
    const computedIdx = stepWidth > 0 ? Math.round(el.scrollLeft / stepWidth) : 0;

    setVisibleCount(nextVisible);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setActiveIndex(Math.min(Math.max(0, computedIdx), maxIdx));
  }, [items.length]);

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

  if (items.length === 0) return null;

  const effectiveVisible = Math.min(visibleCount, items.length);
  const maxIndex = Math.max(0, items.length - effectiveVisible);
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
    <AnimatedContent distance={24} duration={0.55}>
      <div className="flex flex-col gap-6">
        <div className="relative">
          {canPrev && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="absolute top-[134px] left-0 z-20 inline-flex h-11 w-11 -translate-x-1/3 -translate-y-1/2 items-center justify-center rounded-full border border-border-token bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary-hover hover:bg-primary-hover hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:top-1/2 md:-translate-x-1/2"
            >
              <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {canNext && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="absolute top-[134px] right-0 z-20 inline-flex h-11 w-11 translate-x-1/3 -translate-y-1/2 items-center justify-center rounded-full border border-border-token bg-white text-navy shadow-[0_8px_22px_-6px_rgba(11,30,58,0.28)] transition-colors duration-200 hover:border-primary-hover hover:bg-primary-hover hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:top-1/2 md:translate-x-1/2"
            >
              <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <div
            ref={scrollerRef}
            onKeyDown={handleKeyDown}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials carousel"
            tabIndex={0}
            className="apvr-carousel-scroller -mx-2.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <div className="apvr-carousel-track">
              {items.map((item) => (
                <div key={item.name} className="apvr-carousel-slide">
                  <figure className="card-surface flex h-full w-full flex-col justify-between gap-6 p-6 sm:p-7">
                    <figcaption className="flex items-center gap-4 border-b border-border-token pb-5">
                      {item.avatar ? (
                        <img
                          src={item.avatar}
                          alt={`${item.name}, ${item.role}`}
                          width="56"
                          height="56"
                          loading="lazy"
                          decoding="async"
                          className="h-14 w-14 shrink-0 rounded-xl border border-border-token object-cover object-top"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border-token bg-surface-soft font-[var(--font-heading)] text-sm font-semibold text-primary-accessible"
                        >
                          {getInitials(item.name)}
                        </span>
                      )}

                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="font-[var(--font-heading)] text-base font-semibold leading-snug text-navy">
                          {item.name}
                        </p>
                        <p className="text-xs leading-snug text-muted">
                          {item.role}, {item.company}
                        </p>
                        {typeof item.rating === 'number' ? (
                          <div
                            className="flex items-center gap-0.5 pt-0.5"
                            role="img"
                            aria-label={`${item.rating} out of 5 rating`}
                          >
                            {Array.from({ length: item.rating }).map((_, starIdx) => (
                              <HiOutlineStar
                                key={starIdx}
                                className="h-4 w-4 fill-star text-star"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                        ) : (
                          <span className="inline-block border border-border-token bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted">
                            Placeholder Slot
                          </span>
                        )}
                      </div>
                    </figcaption>

                    <blockquote className="text-[0.9375rem] leading-[1.6] text-body">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Centered dotted pagination indicator below the cards */}
        {pageCount > 1 && (
          <div
            className="flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Testimonials slide pagination"
          >
            {Array.from({ length: pageCount }).map((_, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to testimonials slide ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active ? 'w-7 bg-primary-hover' : 'w-2 bg-border-strong hover:bg-primary-hover/50'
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
