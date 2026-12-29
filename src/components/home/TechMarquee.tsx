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
      className="border-b border-border-token bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="apvr-container mb-8 flex flex-col gap-3">
        <p className="type-label inline-flex items-center gap-2.5 self-start text-primary-hover">
          <span aria-hidden="true" className="apvr-section-bullet"></span>
          <span>Technology Expertise</span>
        </p>
        <h2 className="type-section-h2 text-heading">
          Technologies used everyday
        </h2>
      </div>

      <div className="apvr-container">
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
          intro={false}
          ariaLabel="APVR Infotech technology stack"
          className="text-navy"
        />
      </div>
    </section>
  );
}
