import { useMemo } from 'react';
import { HiOutlineServerStack } from 'react-icons/hi2';
import LogoLoop, { type LogoItem } from '../ui/LogoLoop';
import { marqueeTechnologies, techBrandColorMap, techIconMap } from './techIcons';

/**
 * SEC-10 Technology Expertise — Moving LogoLoop marquee retained per CR-05.
 * All 6 capability groups confirmed by APVR on 26 Dec 2026.
 */
export default function TechMarquee() {
  const logoItems = useMemo<LogoItem[]>(
    () =>
      marqueeTechnologies.map((tech) => {
        const Icon = techIconMap[tech] ?? HiOutlineServerStack;
        const brandColor = techBrandColorMap[tech] ?? '#3C72FC';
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
      id="technologies"
      aria-label="Technology expertise across APVR capabilities"
      class="border-b border-border-token bg-white py-14 sm:py-16 lg:py-20"
    >
      <div class="apvr-container mb-8 flex flex-col gap-3">
        <p class="type-label inline-flex self-start rounded-full border border-border-token bg-surface-soft px-3.5 py-1 text-primary-hover">
          Technology Expertise
        </p>
        <h2 class="type-section-h2 text-heading">
          Technologies across data, AI, cloud, and application engineering
        </h2>
        <p class="type-lead max-w-[62ch] text-body">
          Data Engineering, Analytics &amp; BI, AI &amp; ML, Cloud &amp; DevOps, Application Engineering, and Integration &amp; APIs.
        </p>
      </div>

      <div class="apvr-container">
        <LogoLoop
          logos={logoItems}
          speed={85}
          direction="left"
          logoHeight={44}
          gap={52}
          hoverSpeed={0}
          scaleOnHover={true}
          layout="line"
          bend={0}
          focus={0}
          magnify={0}
          tiltX={0}
          tiltY={0}
          fadeOut={true}
          fadeOutWidth={0.1}
          scrollBoost={0}
          step={false}
          muted={0}
          labels="below"
          draggable={true}
          intro={true}
          ariaLabel="APVR Infotech technology stack"
          className="text-navy"
        />
      </div>
    </section>
  );
}
