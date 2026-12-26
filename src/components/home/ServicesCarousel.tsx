import { HiOutlineArrowRight } from 'react-icons/hi2';
import { servicesData, type ServiceCardItem } from '../../data/home';
import AnimatedContent from '../ui/AnimatedContent';
import GalleryCarousel from '../ui/GalleryCarousel';
import PixelCard from '../ui/PixelCard';

const serviceArtMap: Record<
  ServiceCardItem['icon'],
  { src: string; width: number; height: number; alt: string }
> = {
  database: {
    src: '/images/illustrations/service-data-eng.webp',
    width: 560,
    height: 448,
    alt: 'Data engineering pipelines and warehouse architecture visual',
  },
  'bar-chart': {
    src: '/images/illustrations/service-analytics.webp',
    width: 560,
    height: 423,
    alt: 'Data analytics and business intelligence dashboards visual',
  },
  sparkles: {
    src: '/images/illustrations/service-genai.webp',
    width: 560,
    height: 485,
    alt: 'Generative AI multimodal brain and knowledge assistants visual',
  },
  cpu: {
    src: '/images/illustrations/service-ai-ml.webp',
    width: 560,
    height: 506,
    alt: 'AI and machine learning neural compute visual',
  },
  globe: {
    src: '/images/illustrations/service-web-mobile.webp',
    width: 560,
    height: 457,
    alt: 'Responsive web and mobile application engineering visual',
  },
  layers: {
    src: '/images/illustrations/service-custom-saas.webp',
    width: 560,
    height: 538,
    alt: 'Custom software, cloud, and SaaS platform visual',
  },
};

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
        viewportClassName="px-1 pt-28 pb-5 sm:pt-32"
        arrowPositionClassName="top-[calc(50%+2.75rem)] -translate-y-1/2"
        renderItem={(card: ServiceCardItem, idx: number) => {
          const art = serviceArtMap[card.icon];
          return (
            <div className="group relative flex h-full flex-col">
              {/* Holographic 3D service visual floating cleanly above PixelCard top rim */}
              <div className="pointer-events-none absolute top-0 left-1/2 z-20 flex h-40 w-48 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-44 sm:w-52">
                <img
                  src={art.src}
                  alt={art.alt}
                  width={art.width}
                  height={art.height}
                  loading="eager"
                  decoding="async"
                  className="max-h-full max-w-full object-contain drop-shadow-[0_14px_24px_rgba(37,99,235,0.22)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
                />
              </div>

              <PixelCard
                colors={['#2563EB', '#3B82F6', '#93C5FD']}
                glowColor="#38BDF8"
                shape="square"
                origin="center"
                gap={6}
                pixelSize={2}
                speed={32}
                revealDuration={600}
                spotlight={0.45}
                glow={0.35}
                opacity={0.22}
                fade={0.72}
                trigger="hover"
                radius={24}
                clickPulse={true}
                intro={true}
                introDelay={idx * 90}
                theme="light"
                noFocus={true}
                className="flex-1 min-h-[385px] sm:min-h-[405px]"
              >
                <a
                  href={card.href}
                  className="flex h-full w-full flex-col justify-between px-6 pt-24 pb-6 text-center focus-visible:rounded-[24px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-accessible sm:px-7 sm:pt-28 sm:pb-7"
                >
                  <div>
                    <span className="tabular-figures inline-flex rounded-full bg-surface-soft px-3 py-0.5 text-[11px] font-semibold text-primary-hover">
                      {card.badge}
                    </span>

                    <h3 className="mt-3 font-[var(--font-heading)] text-xl font-bold leading-snug tracking-[-0.015em] text-navy transition-colors duration-200 group-hover:text-primary-accessible">
                      {card.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-body">
                      {card.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap justify-center gap-1.5 border-t border-border-token pt-4">
                      {card.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="rounded-md bg-surface-subtle px-2.5 py-1 text-[11px] font-medium text-navy"
                        >
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex justify-center">
                    <span className="specular-btn inline-flex items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-xs font-semibold sm:text-[13px]">
                      <span>{card.ctaLabel}</span>
                      <HiOutlineArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </PixelCard>
            </div>
          );
        }}
      />
    </AnimatedContent>
  );
}
