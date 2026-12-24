import {
  HiOutlineArrowRight,
  HiOutlineChartBar,
  HiOutlineCircleStack,
  HiOutlineCpuChip,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineSquare3Stack3D,
} from 'react-icons/hi2';
import { servicesData, type ServiceCardItem } from '../../data/home';
import AnimatedContent from '../ui/AnimatedContent';
import GalleryCarousel from '../ui/GalleryCarousel';
import PixelCard from '../ui/PixelCard';

const iconMap = {
  database: HiOutlineCircleStack,
  'bar-chart': HiOutlineChartBar,
  sparkles: HiOutlineSparkles,
  cpu: HiOutlineCpuChip,
  globe: HiOutlineGlobeAlt,
  layers: HiOutlineSquare3Stack3D,
} as const;

export default function ServicesCarousel() {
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
      items={servicesData.cards}
      label="Core Capabilities"
      renderItem={(card: ServiceCardItem, idx: number) => {
        const Icon = iconMap[card.icon];
        return (
          <PixelCard
            colors={['#f8fafc', '#f1f5f9', '#cbd5e1']}
            glowColor="#cbd5e1"
            shape="square"
            origin="center"
            gap={5}
            pixelSize={2}
            speed={35}
            revealDuration={600}
            spotlight={0.5}
            glow={0.5}
            opacity={0.35}
            fade={0.7}
            trigger="hover"
            radius={24}
            clickPulse={true}
            intro={true}
            introDelay={idx * 90}
            theme="dark"
            noFocus={true}
            className="min-h-[370px] sm:min-h-[390px]"
          >
            <a
              href={card.href}
              className="group flex h-full w-full flex-col justify-between p-6 text-left focus-visible:rounded-[24px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:p-7"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="tabular-figures text-xs font-semibold text-accent">
                    {card.badge}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-soft/30 bg-white/10 text-accent transition-colors duration-200 group-hover:border-accent/60 group-hover:bg-primary/25">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="font-[var(--font-heading)] text-xl font-bold tracking-[-0.015em] text-white transition-colors duration-200 group-hover:text-blue-soft">
                  {card.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-footer-text">
                  {card.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/15 pt-4">
                  {card.capabilities.map((cap) => (
                    <li key={cap} className="text-xs font-medium text-footer-text/90">
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors duration-200 group-hover:text-white">
                <span>{card.ctaLabel}</span>
                <HiOutlineArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </a>
          </PixelCard>
        );
      }}
    />
    </AnimatedContent>
  );
}
