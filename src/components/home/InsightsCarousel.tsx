import {
  HiOutlineArrowRight,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
  HiOutlineCircleStack,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineSquare3Stack3D,
} from 'react-icons/hi2';
import { insightsData, type InsightItem } from '../../data/home';
import AnimatedContent from '../ui/AnimatedContent';
import GalleryCarousel from '../ui/GalleryCarousel';

const categoryVisualMap: Record<
  string,
  {
    icon: typeof HiOutlineCircleStack;
    gradient: string;
    label: string;
  }
> = {
  'Data Engineering': {
    icon: HiOutlineCircleStack,
    gradient: 'from-navy via-[#0B2545] to-[#1D4ED8]',
    label: 'Pipelines & Warehouses',
  },
  'Generative AI': {
    icon: HiOutlineSparkles,
    gradient: 'from-[#0B1F3A] via-[#1E40AF] to-[#2563EB]',
    label: 'RAG & Copilots',
  },
  'Digital Products': {
    icon: HiOutlineGlobeAlt,
    gradient: 'from-[#0F2A54] via-[#2563EB] to-[#38BDF8]',
    label: 'Web & Mobile UX',
  },
  'Data Analytics & BI': {
    icon: HiOutlineChartBar,
    gradient: 'from-navy via-[#1D4ED8] to-[#3B82F6]',
    label: 'KPI & Decision Systems',
  },
  'Custom Software': {
    icon: HiOutlineSquare3Stack3D,
    gradient: 'from-[#0F172A] via-[#0B2545] to-[#2563EB]',
    label: 'Modern Architecture',
  },
};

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
        renderItem={(article: InsightItem) => {
          const visual = categoryVisualMap[article.category] ?? categoryVisualMap['Data Engineering'];
          const Icon = visual.icon;

          return (
            <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border-token bg-white shadow-[0_12px_30px_-20px_rgba(11,31,58,0.16)] transition-colors duration-300 hover:border-blue-soft">
              <div>
                {/* Crisp Visual Category Banner */}
                <div
                  className={`relative flex h-28 items-end justify-between overflow-hidden bg-gradient-to-br ${visual.gradient} p-5 text-white`}
                >
                  <div
                    className="engineering-grid-dark pointer-events-none absolute inset-0 opacity-45"
                    aria-hidden="true"
                  ></div>
                  <div className="relative z-10 space-y-1">
                    <span className="inline-flex rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {article.category}
                    </span>
                    <p className="text-xs font-medium text-blue-soft">{visual.label}</p>
                  </div>
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/10 text-accent">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>

                <div className="space-y-3 p-6 pb-4">
                  <div className="flex items-center gap-3 text-xs text-muted">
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
              </div>

              <div className="mx-6 mb-5 flex items-center justify-between border-t border-border-token pt-4">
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
          );
        }}
      />
    </AnimatedContent>
  );
}
