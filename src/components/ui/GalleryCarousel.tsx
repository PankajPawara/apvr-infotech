import { useEffect, useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi2';
import { MOTION_DURATION, MOTION_EASE_OUT } from '../motion/motionConfig';

interface GalleryCarouselProps<T> {
  items: T[];
  label: string;
  renderItem: (item: T, index: number) => ReactNode;
  viewportClassName?: string;
  arrowPositionClassName?: string;
}

export default function GalleryCarousel<T>({
  items,
  label,
  renderItem,
  viewportClassName = 'px-1 py-2',
  arrowPositionClassName = '',
}: GalleryCarouselProps<T>) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w >= 1024) setVisibleCount(3);
      else if (w >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, items.length - visibleCount);
  const safeIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const prev = () => {
    setCurrentIndex((i) => (i <= 0 ? maxIndex : i - 1));
  };

  const next = () => {
    setCurrentIndex((i) => (i >= maxIndex ? 0 : i + 1));
  };

  const totalPages = maxIndex + 1;

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') prev();
          if (e.key === 'ArrowRight') next();
        }}
        className="relative"
      >
        <div className="relative flex items-center">
          {/* Left Previous Button */}
          {maxIndex > 0 && (
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous ${label} slide`}
              className={`absolute -left-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border-token bg-white text-navy shadow-sm transition-colors duration-200 hover:border-primary-accessible hover:bg-primary-accessible hover:text-white active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-primary-accessible sm:-left-5 ${arrowPositionClassName}`}
            >
              <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {/* Sliding Viewport */}
          <div className={`w-full overflow-hidden ${viewportClassName}`}>
            <motion.div
              className="flex items-stretch"
              animate={{ x: `-${(safeIndex * 100) / visibleCount}%` }}
              transition={{ duration: MOTION_DURATION.carousel, ease: MOTION_EASE_OUT }}
            >
              {items.map((item, idx) => (
                <div
                  key={idx}
                  style={{ flex: `0 0 ${100 / visibleCount}%` }}
                  className="min-w-0 px-2.5 sm:px-3"
                >
                  {renderItem(item, idx)}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Next Button */}
          {maxIndex > 0 && (
            <button
              type="button"
              onClick={next}
              aria-label={`Next ${label} slide`}
              className={`absolute -right-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border-token bg-white text-navy shadow-sm transition-colors duration-200 hover:border-primary-accessible hover:bg-primary-accessible hover:text-white active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-primary-accessible sm:-right-5 ${arrowPositionClassName}`}
            >
              <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Pagination Dots */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to ${label} slide ${idx + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-colors duration-300 ${
                    active ? 'w-7 bg-primary-accessible' : 'w-2.5 bg-border-strong hover:bg-primary'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
