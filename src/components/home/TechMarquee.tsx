import { useMemo } from 'react';
import { HiOutlineServerStack } from 'react-icons/hi2';
import LogoLoop, { type LogoItem } from '../ui/LogoLoop';
import { marqueeTechnologies, techBrandColorMap, techIconMap } from './techIcons';

/**
 * Core engineering stack section powered by React Bits LogoLoop (CSS variant).
 * Uses the user-supplied LogoLoop configuration with APVR's authentic technology stack.
 */
export default function TechMarquee() {
  const logoItems = useMemo<LogoItem[]>(
    () =>
      marqueeTechnologies.map((tech) => {
        const Icon = techIconMap[tech] ?? HiOutlineServerStack;
        const brandColor = techBrandColorMap[tech] ?? '#2563EB';
        return {
          node: (
            <span style={{ color: brandColor }} className="inline-flex items-center justify-center">
              <Icon aria-hidden="true" />
            </span>
          ),
          title: tech,
          ariaLabel: tech,
        };
      }),
    []
  );

  return (
    <section
      aria-label="Core engineering technology ecosystem"
      className="border-b border-border-token bg-surface-subtle py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8">
        <p className="mb-5 text-xs font-medium text-muted">
          Core engineering stack across data, AI, and web platforms
        </p>
      </div>

      <div className="mx-auto max-w-[var(--container-max)] md:pl-14 md:pr-5 lg:pl-16 xl:px-8">
        <LogoLoop
          logos={logoItems}
          speed={100}
          direction="left"
          logoHeight={48}
          gap={56}
          hoverSpeed={0}
          scaleOnHover={true}
          layout="line"
          bend={0.5}
          focus={0}
          magnify={0}
          tiltX={0}
          tiltY={0}
          fadeOut={true}
          fadeOutWidth={0.12}
          scrollBoost={0}
          step={false}
          muted={0}
          labels="below"
          draggable={true}
          intro={true}
          ariaLabel="Core engineering technologies"
          className="text-navy"
        />
      </div>
    </section>
  );
}
