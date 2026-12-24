import { HiOutlineArrowRight, HiOutlineCalendarDays, HiOutlineClock } from 'react-icons/hi2';
import { insightsData, type InsightItem } from '../../data/home';
import AnimatedContent from '../ui/AnimatedContent';
import GalleryCarousel from '../ui/GalleryCarousel';

export default function InsightsCarousel() {
  return (
    <AnimatedContent
      distance={72}
      direction="vertical"
      duration={0.85}
      delay={0.08}
      ease="power3.out"
      initialOpacity={0}
      animateOpacity={true}
      scale={0.985}
      threshold={0.1}
      once={true}
    >
      <GalleryCarousel
      items={insightsData.articles}
      label="Insights"
      renderItem={(article: InsightItem) => (
        <article className="group flex h-full flex-col justify-between border-t-2 border-border-strong bg-white pt-6 pb-5 pr-4 transition-colors duration-300 hover:border-blue-soft">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs text-muted">
              <span className="font-semibold text-primary-accessible">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <HiOutlineClock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>

            <h3 className="font-[var(--font-heading)] text-lg font-bold leading-snug tracking-[-0.015em] text-heading transition-colors duration-200 group-hover:text-primary">
              {article.title}
            </h3>

            <p className="text-sm leading-relaxed text-body">
              {article.summary}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border-token pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <HiOutlineCalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {article.publishDate}
            </span>

            <a
              href={article.href}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary-accessible transition-colors hover:text-primary-hover"
            >
              <span>Discuss Topic</span>
              <HiOutlineArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </article>
      )}
    />
    </AnimatedContent>
  );
}
