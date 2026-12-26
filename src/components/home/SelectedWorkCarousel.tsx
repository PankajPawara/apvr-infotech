import {
  HiOutlineArrowRight,
  HiOutlineArrowUpRight,
  HiOutlineChartBar,
  HiOutlineCircleStack,
  HiOutlineCpuChip,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineSun,
} from 'react-icons/hi2';
import { selectedWorkData, type ProjectItem } from '../../data/home';
import AnimatedContent from '../ui/AnimatedContent';
import GalleryCarousel from '../ui/GalleryCarousel';

function ConceptPreview({ project }: { project: ProjectItem }) {
  if (project.id === 'analytics-rag-demo') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-navy via-[#0B2545] to-[#1E40AF] p-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent"></span>
            <span className="h-2 w-2 rounded-full bg-blue-soft/60"></span>
            <span className="h-2 w-2 rounded-full bg-white/30"></span>
          </div>
          <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-blue-soft">
            Architecture Blueprint
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="rounded-lg border border-white/15 bg-white/10 p-2">
            <HiOutlineCircleStack className="mb-1 h-4 w-4 text-accent" aria-hidden="true" />
            <div className="h-1.5 w-10 rounded-full bg-white/55"></div>
            <div className="mt-1.5 h-1 w-7 rounded-full bg-white/25"></div>
          </div>
          <div className="rounded-lg border border-white/15 bg-white/10 p-2">
            <HiOutlineChartBar className="mb-1 h-4 w-4 text-blue-soft" aria-hidden="true" />
            <div className="flex items-end gap-1 pt-0.5 h-4">
              <span className="h-2 w-1.5 rounded-sm bg-blue-soft/60"></span>
              <span className="h-3 w-1.5 rounded-sm bg-accent/80"></span>
              <span className="h-4 w-1.5 rounded-sm bg-white/80"></span>
              <span className="h-2.5 w-1.5 rounded-sm bg-accent/70"></span>
            </div>
          </div>
          <div className="rounded-lg border border-accent/40 bg-primary/30 p-2">
            <HiOutlineSparkles className="mb-1 h-4 w-4 text-accent" aria-hidden="true" />
            <div className="h-1.5 w-9 rounded-full bg-white/70"></div>
            <div className="mt-1.5 h-1 w-11 rounded-full bg-accent/55"></div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-navy/55 px-2.5 py-2">
          <HiOutlineCpuChip className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <div className="h-1.5 flex-1 rounded-full bg-white/30"></div>
          <div className="h-1.5 w-8 rounded-full bg-accent/80"></div>
        </div>
      </div>
    );
  }

  if (project.id === 'yashvi-jewelers') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F5F9FF] via-white to-[#DBEAFE] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary-accessible/70"></span>
            <span className="h-2 w-2 rounded-full bg-blue-soft"></span>
            <span className="h-2 w-2 rounded-full bg-border-strong"></span>
          </div>
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-primary-accessible shadow-sm">
            UI/UX System
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 py-2">
          <div className="col-span-5 flex flex-col justify-center rounded-xl border border-blue-soft/45 bg-white p-2.5 shadow-sm">
            <div className="mb-2 h-1.5 w-10 rounded-full bg-primary-accessible/70"></div>
            <div className="h-2 w-full rounded-full bg-navy/80"></div>
            <div className="mt-1.5 h-2 w-4/5 rounded-full bg-navy/45"></div>
            <div className="mt-3 h-5 w-14 rounded-md bg-primary-accessible"></div>
          </div>
          <div className="col-span-7 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-blue-soft/45 bg-gradient-to-br from-navy to-[#1E40AF] p-2.5">
              <div className="mx-auto mt-1 h-8 w-8 rounded-full border-2 border-blue-soft/75 bg-accent/20"></div>
              <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-white/60"></div>
            </div>
            <div className="rounded-xl border border-blue-soft/45 bg-white p-2.5 shadow-sm">
              <div className="mx-auto mt-1 h-8 w-8 rotate-45 rounded-md border-2 border-primary-accessible/50 bg-surface-soft"></div>
              <div className="mx-auto mt-2 h-1 w-9 rounded-full bg-navy/35"></div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-semibold text-navy/70">
          <span>Collection Grid</span>
          <span>Mobile Ready</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#DBEAFE] via-[#F5F9FF] to-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-primary-accessible"></span>
          <span className="h-2 w-2 rounded-full bg-accent"></span>
        </div>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-primary-accessible shadow-sm">
          Web Platform
        </span>
      </div>

      <div className="grid grid-cols-12 items-center gap-3 py-2">
        <div className="col-span-7 space-y-2">
          <div className="h-2 w-12 rounded-full bg-primary-accessible/75"></div>
          <div className="h-2.5 w-full rounded-full bg-navy/85"></div>
          <div className="h-2 w-3/4 rounded-full bg-navy/35"></div>
          <div className="flex gap-1.5 pt-1">
            <span className="h-5 w-16 rounded-md bg-primary-accessible"></span>
            <span className="h-5 w-12 rounded-md border border-blue-soft bg-white"></span>
          </div>
        </div>
        <div className="col-span-5 flex flex-col items-center justify-center rounded-2xl border border-blue-soft/45 bg-white p-3 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-soft text-primary-accessible">
            <HiOutlineSun className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="mt-2.5 grid w-full grid-cols-3 gap-1">
            <span className="h-2.5 rounded-sm bg-navy/80"></span>
            <span className="h-2.5 rounded-sm bg-primary-accessible"></span>
            <span className="h-2.5 rounded-sm bg-accent"></span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-navy/70">
        <HiOutlineGlobeAlt className="h-3.5 w-3.5 text-primary-accessible" aria-hidden="true" />
        <span>Clean-Energy Landing Preview</span>
      </div>
    </div>
  );
}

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
        renderItem={(project: ProjectItem) => {
          const href = project.externalUrl
            ? project.externalUrl
            : `/contact?topic=${encodeURIComponent(project.title)}`;
          const isExternal = Boolean(project.externalUrl);

          return (
            <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border-token bg-white shadow-[0_14px_34px_-22px_rgba(11,31,58,0.22)] transition-colors duration-300 hover:border-blue-soft">
              <div>
                {/* Visual Preview Area framed inside soft Figma-style blue border mat */}
                <div className="bg-surface-soft/55 p-3 pb-0">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border border-b-0 border-blue-soft/35 bg-white">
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
                      <ConceptPreview project={project} />
                    )}

                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                      {project.isConceptDemo && (
                        <span className="rounded-md bg-primary-accessible px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                          Concept Demo
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Figma-Inspired Blue Banner Strip with Arrow Button */}
                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="flex items-center justify-between gap-3 border-y border-blue-soft/40 bg-surface-soft px-5 py-3.5 transition-colors duration-200 hover:bg-blue-soft/55"
                >
                  <div className="min-w-0">
                    <p className="truncate font-[var(--font-heading)] text-sm font-bold text-navy">
                      {project.category}
                    </p>
                    <p className="truncate text-xs font-medium text-primary-hover">
                      {project.title}
                    </p>
                  </div>
                  <span className="specular-btn specular-btn--icon flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:translate-x-0.5">
                    {isExternal ? (
                      <HiOutlineArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </a>

                <div className="space-y-3.5 p-5 sm:p-6">
                  <div className="divide-y divide-border-token text-xs leading-relaxed text-body">
                    <p className="pb-2.5">
                      <strong className="font-semibold text-navy">Challenge:</strong> {project.challenge}
                    </p>
                    <p className="py-2.5">
                      <strong className="font-semibold text-navy">APVR Role:</strong> {project.role}
                    </p>
                    <p className="pt-2.5">
                      <strong className="font-semibold text-navy">Solution:</strong> {project.solution}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-surface-subtle px-2 py-1 text-[11px] font-medium text-navy"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        }}
      />
    </AnimatedContent>
  );
}
