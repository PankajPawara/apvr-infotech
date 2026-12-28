import { useRef } from 'react';
import {
  HiOutlineChartBarSquare,
  HiOutlineCircleStack,
  HiOutlineCpuChip,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineSquares2X2,
} from 'react-icons/hi2';
import { AnimatedBeam } from '../magicui/animated-beam';
import { BorderBeam } from '../magicui/border-beam';
import { Ripple } from '../magicui/ripple';
import { siteConfig } from '../../data/site';

interface EcosystemNode {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  Icon: typeof HiOutlineCircleStack;
  accentFrom: string;
  accentTo: string;
  iconBg: string;
  iconText: string;
  featured?: boolean;
}

const LEFT_NODES: readonly EcosystemNode[] = [
  {
    id: 'web-mobile',
    title: 'Website & Mobile Development',
    subtitle: 'Web Apps · Mobile Apps · UI/UX',
    href: '/services#website-development',
    Icon: HiOutlineGlobeAlt,
    accentFrom: '#38BDF8',
    accentTo: '#3C72FC',
    iconBg: 'bg-[#3C72FC]/20 border-[#38BDF8]/40',
    iconText: 'text-[#7DD3FC]',
  },
  {
    id: 'custom-software',
    title: 'Custom Software & SaaS',
    subtitle: 'Platforms · SaaS · API Integrations',
    href: '/services#custom-software-saas',
    Icon: HiOutlineSquares2X2,
    accentFrom: '#3C72FC',
    accentTo: '#38BDF8',
    iconBg: 'bg-[#3C72FC]/20 border-[#60A5FA]/40',
    iconText: 'text-[#93C5FD]',
  },
  {
    id: 'analytics-bi',
    title: 'Data Analytics & BI',
    subtitle: 'SQL Models · KPI Dashboards · BI',
    href: '/services#data-analytics-bi',
    Icon: HiOutlineChartBarSquare,
    accentFrom: '#38BDF8',
    accentTo: '#2B5CE0',
    iconBg: 'bg-[#0EA5E9]/20 border-[#38BDF8]/40',
    iconText: 'text-[#7DD3FC]',
  },
];

const RIGHT_NODES: readonly EcosystemNode[] = [
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    subtitle: 'ETL/ELT · Warehouses · Governance',
    href: '/services#data-engineering',
    Icon: HiOutlineCircleStack,
    accentFrom: '#38BDF8',
    accentTo: '#3C72FC',
    iconBg: 'bg-[#0EA5E9]/20 border-[#38BDF8]/40',
    iconText: 'text-[#7DD3FC]',
    featured: true,
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    subtitle: 'RAG Assistants · Docs · Copilots',
    href: '/services#generative-ai',
    Icon: HiOutlineSparkles,
    accentFrom: '#60A5FA',
    accentTo: '#38BDF8',
    iconBg: 'bg-[#3C72FC]/20 border-[#60A5FA]/40',
    iconText: 'text-[#93C5FD]',
    featured: true,
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Forecasting · Scoring · MLOps',
    href: '/services#ai-machine-learning',
    Icon: HiOutlineCpuChip,
    accentFrom: '#38BDF8',
    accentTo: '#3C72FC',
    iconBg: 'bg-[#3C72FC]/20 border-[#38BDF8]/40',
    iconText: 'text-[#7DD3FC]',
  },
];

function EcosystemCard({
  node,
  cardRef,
}: {
  node: EcosystemNode;
  cardRef?: React.RefObject<HTMLAnchorElement | null>;
}) {
  const { Icon } = node;
  return (
    <a
      ref={cardRef}
      href={node.href}
      className="group relative z-10 flex min-h-[76px] items-center gap-3 overflow-hidden rounded-[12px] border border-[rgba(125,211,252,0.28)] bg-[#0E2242]/92 px-3.5 py-3 text-left transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/70 hover:bg-[#132C55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
    >
      {node.featured && (
        <BorderBeam
          size={64}
          duration={9}
          colorFrom={node.accentFrom}
          colorTo={node.accentTo}
          borderWidth={1.25}
        />
      )}

      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border transition-colors duration-200 group-hover:bg-[#3C72FC]/35 ${node.iconBg} ${node.iconText}`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block font-[var(--font-heading)] text-[12px] font-semibold leading-snug text-white xl:text-[13px]">
          {node.title}
        </span>
        <span className="mt-0.5 block text-[10.5px] leading-snug text-[#CBD5E1] xl:text-[11px]">
          {node.subtitle}
        </span>
      </span>
    </a>
  );
}

/**
 * Clean circular APVR hub centered with APVR logo (no hexagon, no stacked square/rectangle background layers).
 */
function ApvrCircleHub({ hubRef }: { hubRef?: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={hubRef}
      className="relative z-10 mx-auto flex h-[142px] w-[142px] shrink-0 items-center justify-center rounded-full border-2 border-[#38BDF8]/75 bg-[radial-gradient(circle_at_35%_30%,#17386A_0%,#0B1E3A_72%)] shadow-[0_0_0_1px_rgba(60,114,252,0.28),0_18px_40px_-14px_rgba(11,30,58,0.85)] sm:h-[164px] sm:w-[164px]"
      aria-label="APVR Infotech central engineering hub"
    >
      {/* Subtle single inner hairline ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[9px] rounded-full border border-[#7DD3FC]/30"
      />

      {/* APVR logo strictly dead center */}
      <img
        src={siteConfig.logoLight}
        alt="APVR Infotech"
        width="104"
        height="58"
        loading="eager"
        decoding="sync"
        className="relative z-10 h-10 w-auto max-w-[100px] object-contain sm:h-12 sm:max-w-[116px]"
      />
    </div>
  );
}

/**
 * Interactive APVR Digital Engineering Ecosystem visual powered by Magic UI
 * Ripple + AnimatedBeam + BorderBeam (pure APVR Navy/Blue/Cyan).
 */
export default function HeroConnectedVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const l0 = useRef<HTMLAnchorElement>(null);
  const l1 = useRef<HTMLAnchorElement>(null);
  const l2 = useRef<HTMLAnchorElement>(null);
  const r0 = useRef<HTMLAnchorElement>(null);
  const r1 = useRef<HTMLAnchorElement>(null);
  const r2 = useRef<HTMLAnchorElement>(null);

  const leftRefs = [l0, l1, l2];
  const rightRefs = [r0, r1, r2];

  return (
    <div className="relative w-full">
      {/* Ruled Ecosystem Header */}
      <div className="relative z-10 mb-5 flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent via-[#38BDF8]/35 to-[#38BDF8]/50" />
        <p className="shrink-0 font-[var(--font-heading)] text-[11px] font-semibold tracking-[0.14em] text-[#C7D9FF] uppercase sm:text-xs">
          The APVR Digital Engineering Ecosystem
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent via-[#38BDF8]/35 to-[#38BDF8]/50" />
      </div>

      {/* Desktop 3-column connected hub with Magic UI Ripple background + AnimatedBeams */}
      <div
        ref={containerRef}
        className="relative hidden min-h-[360px] items-center justify-between gap-3 overflow-hidden py-6 lg:grid lg:grid-cols-[minmax(0,1fr)_150px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_172px_minmax(0,1fr)] xl:gap-5"
      >
        <Ripple
          mainCircleSize={170}
          mainCircleOpacity={0.28}
          numCircles={7}
          circleColor="56, 189, 248"
        />

        <div className="relative z-10 flex flex-col gap-3.5">
          {LEFT_NODES.map((node, i) => (
            <EcosystemCard key={node.id} node={node} cardRef={leftRefs[i]} />
          ))}
        </div>

        <ApvrCircleHub hubRef={hubRef} />

        <div className="relative z-10 flex flex-col gap-3.5">
          {RIGHT_NODES.map((node, i) => (
            <EcosystemCard key={node.id} node={node} cardRef={rightRefs[i]} />
          ))}
        </div>

        {/* Left -> Circle Hub Magic UI AnimatedBeams */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={l0}
          toRef={hubRef}
          curvature={-32}
          pathColor="#38BDF8"
          pathOpacity={0.24}
          pathWidth={1.75}
          gradientStartColor="#38BDF8"
          gradientStopColor="#3C72FC"
          duration={4.8}
          delay={0}
          startXOffset={88}
          endXOffset={-58}
          endYOffset={-20}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={l1}
          toRef={hubRef}
          curvature={0}
          pathColor="#3C72FC"
          pathOpacity={0.28}
          pathWidth={1.75}
          gradientStartColor="#60A5FA"
          gradientStopColor="#38BDF8"
          duration={4.4}
          delay={0.6}
          startXOffset={88}
          endXOffset={-70}
          endYOffset={0}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={l2}
          toRef={hubRef}
          curvature={32}
          pathColor="#38BDF8"
          pathOpacity={0.24}
          pathWidth={1.75}
          gradientStartColor="#38BDF8"
          gradientStopColor="#2B5CE0"
          duration={5.2}
          delay={1.1}
          startXOffset={88}
          endXOffset={-58}
          endYOffset={20}
        />

        {/* Right -> Circle Hub Magic UI AnimatedBeams */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={r0}
          toRef={hubRef}
          curvature={-32}
          reverse
          pathColor="#38BDF8"
          pathOpacity={0.26}
          pathWidth={1.75}
          gradientStartColor="#38BDF8"
          gradientStopColor="#3C72FC"
          duration={4.6}
          delay={0.3}
          startXOffset={-88}
          endXOffset={58}
          endYOffset={-20}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={r1}
          toRef={hubRef}
          curvature={0}
          reverse
          pathColor="#3C72FC"
          pathOpacity={0.28}
          pathWidth={1.75}
          gradientStartColor="#60A5FA"
          gradientStopColor="#38BDF8"
          duration={4.3}
          delay={0.9}
          startXOffset={-88}
          endXOffset={70}
          endYOffset={0}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={r2}
          toRef={hubRef}
          curvature={32}
          reverse
          pathColor="#38BDF8"
          pathOpacity={0.24}
          pathWidth={1.75}
          gradientStartColor="#38BDF8"
          gradientStopColor="#3C72FC"
          duration={5.0}
          delay={1.4}
          startXOffset={-88}
          endXOffset={58}
          endYOffset={20}
        />
      </div>

      {/* Tablet / Mobile clean responsive stack with subtle Ripple behind circle */}
      <div className="relative flex flex-col items-center gap-6 overflow-hidden py-4 lg:hidden">
        <Ripple
          mainCircleSize={150}
          mainCircleOpacity={0.26}
          numCircles={6}
          circleColor="56, 189, 248"
        />
        <ApvrCircleHub />
        <div className="relative z-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          {[...LEFT_NODES, ...RIGHT_NODES].map((node) => (
            <EcosystemCard key={node.id} node={node} />
          ))}
        </div>
      </div>
    </div>
  );
}
