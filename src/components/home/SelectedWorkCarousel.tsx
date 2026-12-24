import {
  HiOutlineArrowRight,
  HiOutlineArrowUpRight,
  HiOutlineDevicePhoneMobile,
  HiOutlineSparkles,
} from 'react-icons/hi2';
import { selectedWorkData, type ProjectItem } from '../../data/home';
import AnimatedContent from '../ui/AnimatedContent';
import GalleryCarousel from '../ui/GalleryCarousel';

export default function SelectedWorkCarousel() {
  return (
    <AnimatedContent
      distance={84}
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
      items={selectedWorkData.projects}
      label="Selected Work"
      renderItem={(project: ProjectItem) => (
        <article className="group flex h-full flex-col justify-between border border-border-token bg-white transition-colors duration-300 hover:border-blue-soft">
          <div>
            {/* Imagery sits still on hover (no zoom/scale noise) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-token bg-surface-subtle">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  width="640"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surface-soft/55 p-6 text-center">
                  {project.isConceptDemo ? (
                    <HiOutlineSparkles className="h-7 w-7 text-primary-accessible" aria-hidden="true" />
                  ) : (
                    <HiOutlineDevicePhoneMobile className="h-7 w-7 text-primary-accessible" aria-hidden="true" />
                  )}
                  <p className="font-[var(--font-heading)] text-sm font-semibold text-navy">
                    {project.title}
                  </p>
                  <p className="text-xs text-body">{project.category}</p>
                </div>
              )}

              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="bg-navy px-2.5 py-1 text-[11px] font-medium text-white">
                  {project.category}
                </span>
                {project.isConceptDemo && (
                  <span className="bg-primary-accessible px-2.5 py-1 text-[11px] font-medium text-white">
                    Concept Demonstration
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-4 p-6">
              <h3 className="font-[var(--font-heading)] text-xl font-bold tracking-[-0.015em] text-navy">
                {project.title}
              </h3>

              <div className="divide-y divide-border-token border-y border-border-token text-xs leading-relaxed text-body">
                <p className="py-2.5">
                  <strong className="font-semibold text-navy">Challenge:</strong> {project.challenge}
                </p>
                <p className="py-2.5">
                  <strong className="font-semibold text-navy">APVR Role:</strong> {project.role}
                </p>
                <p className="py-2.5">
                  <strong className="font-semibold text-navy">Solution:</strong> {project.solution}
                </p>
              </div>

              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 text-[11px] font-medium text-muted">
                {project.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-border-token px-6 py-4">
            {project.externalUrl ? (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-accessible transition-colors hover:text-primary-hover"
              >
                <span>View Case Study</span>
                <HiOutlineArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={`/contact?topic=${encodeURIComponent(project.title)}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-accessible transition-colors hover:text-primary-hover"
              >
                <span>Request Architecture Walkthrough</span>
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      )}
    />
    </AnimatedContent>
  );
}
