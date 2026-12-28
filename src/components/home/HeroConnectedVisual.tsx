import { useId, useRef } from 'react';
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
 * Stacked isometric hexagonal APVR hub (replaces plain card diagram, zero brain/orb cliché).
 */
function ApvrHexHub({ hubRef }: { hubRef?: React.RefObject<HTMLDivElement | null> }) {
  const uid = useId().replace(/:/g, '');
  const faceId = `${uid}-hex-face`;
  const strokeId = `${uid}-hex-stroke`;
  const slabId = `${uid}-slab`;

  return (
    <div
      ref={hubRef}
      className="relative z-10 mx-auto flex h-[184px] w-[148px] shrink-0 flex-col items-center justify-center pb-3 sm:h-[212px] sm:w-[172px]"
      aria-label="APVR Infotech central engineering hub"
    >
      {/* Subtle grounded pedestal ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 h-11 w-[142px] rounded-full border border-[#38BDF8]/40 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.22)_0%,rgba(11,30,58,0)_72%)] sm:w-[164px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-7 h-7 w-[116px] rounded-full border border-[#3C72FC]/55 bg-[#0D2140]/90 sm:w-[132px]"
      />

      {/* Stacked lower isometric hexagon layers */}
      <svg
        viewBox="0 0 180 210"
        className="relative h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={faceId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#16325C" />
            <stop offset="55%" stopColor="#0D203E" />
            <stop offset="100%" stopColor="#0B1E3A" />
          </linearGradient>
          <linearGradient id={strokeId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#3C72FC" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
          <linearGradient id={slabId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2B5CE0" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Bottom slab */}
        <polygon
          points="90,152 148,172 90,192 32,172"
          fill="#0F264A"
          stroke={`url(#${slabId})`}
          strokeWidth="1.5"
        />
        {/* Middle slab */}
        <polygon
          points="90,130 144,149 90,168 36,149"
          fill="#13305C"
          stroke="#38BDF8"
          strokeOpacity="0.7"
          strokeWidth="1.25"
        />
        {/* Vertical stem connector */}
        <line x1="90" y1="126" x2="90" y2="148" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.5" />

        {/* Main central hexagon badge */}
        <polygon
          points="90,14 152,48 152,110 90,144 28,110 28,48"
          fill={`url(#${faceId})`}
          stroke={`url(#${strokeId})`}
          strokeWidth="2.5"
        />
        {/* Subtle inner bevel */}
        <polygon
          points="90,23 144,53 144,105 90,135 36,105 36,53"
          fill="none"
          stroke="#7DD3FC"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
      </svg>

      {/* APVR logo + crisp label centered inside hexagon face */}
      <div className="pointer-events-none absolute top-[28px] flex flex-col items-center justify-center gap-1 sm:top-[34px]">
        <img
          src={siteConfig.logoLight}
          alt="APVR Infotech"
          width="76"
          height="42"
          loading="eager"
          decoding="sync"
          className="h-7 w-auto object-contain sm:h-8"
        />
        <span className="font-[var(--font-heading)] text-[9.5px] font-semibold tracking-[0.14em] text-[#E2E8F0] uppercase sm:text-[10px]">
          Ecosystem
        </span>
      </div>

      {/* Pedestal tagline cleanly below outer ring */}
      <span className="pointer-events-none absolute bottom-0 text-[9px] font-semibold tracking-[0.12em] text-[#93C5FD] uppercase whitespace-nowrap">
        Build · Scale · Evolve
      </span>
    </div>
  );
}

/**
 * Interactive APVR Digital Engineering Ecosystem visual powered by Magic UI
 * AnimatedBeam + BorderBeam (pure APVR Navy/Blue/Cyan, zero purple slop).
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
      {/* Ruled Ecosystem Header matching reference */}
      <div className="mb-5 flex items-center gap-3">
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent via-[#38BDF8]/35 to-[#38BDF8]/50" />
        <p className="shrink-0 font-[var(--font-heading)] text-[11px] font-semibold tracking-[0.14em] text-[#C7D9FF] uppercase sm:text-xs">
          The APVR Digital Engineering Ecosystem
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent via-[#38BDF8]/35 to-[#38BDF8]/50" />
      </div>

      {/* Desktop 3-column connected hub with Magic UI AnimatedBeam connectors */}
      <div
        ref={containerRef}
        className="relative hidden items-center justify-between gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_148px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_172px_minmax(0,1fr)] xl:gap-5"
      >
        <div className="flex flex-col gap-3.5">
          {LEFT_NODES.map((node, i) => (
            <EcosystemCard key={node.id} node={node} cardRef={leftRefs[i]} />
          ))}
        </div>

        <ApvrHexHub hubRef={hubRef} />

        <div className="flex flex-col gap-3.5">
          {RIGHT_NODES.map((node, i) => (
            <EcosystemCard key={node.id} node={node} cardRef={rightRefs[i]} />
          ))}
        </div>

        {/* Left -> Hub Magic UI AnimatedBeams */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={l0}
          toRef={hubRef}
          curvature={-36}
          pathColor="#38BDF8"
          pathOpacity={0.22}
          pathWidth={1.75}
          gradientStartColor="#38BDF8"
          gradientStopColor="#3C72FC"
          duration={4.8}
          delay={0}
          startXOffset={88}
          endXOffset={-46}
          endYOffset={-18}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={l1}
          toRef={hubRef}
          curvature={0}
          pathColor="#3C72FC"
          pathOpacity={0.26}
          pathWidth={1.75}
          gradientStartColor="#60A5FA"
          gradientStopColor="#38BDF8"
          duration={4.4}
          delay={0.6}
          startXOffset={88}
          endXOffset={-54}
          endYOffset={-4}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={l2}
          toRef={hubRef}
          curvature={36}
          pathColor="#38BDF8"
          pathOpacity={0.22}
          pathWidth={1.75}
          gradientStartColor="#38BDF8"
          gradientStopColor="#2B5CE0"
          duration={5.2}
          delay={1.1}
          startXOffset={88}
          endXOffset={-46}
          endYOffset={14}
        />

        {/* Right -> Hub Magic UI AnimatedBeams */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={r0}
          toRef={hubRef}
          curvature={-36}
          reverse
          pathColor="#38BDF8"
          pathOpacity={0.24}
          pathWidth={1.75}
          gradientStartColor="#38BDF8"
          gradientStopColor="#3C72FC"
          duration={4.6}
          delay={0.3}
          startXOffset={-88}
          endXOffset={46}
          endYOffset={-18}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={r1}
          toRef={hubRef}
          curvature={0}
          reverse
          pathColor="#3C72FC"
          pathOpacity={0.26}
          pathWidth={1.75}
          gradientStartColor="#60A5FA"
          gradientStopColor="#38BDF8"
          duration={4.3}
          delay={0.9}
          startXOffset={-88}
          endXOffset={54}
          endYOffset={-4}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={r2}
          toRef={hubRef}
          curvature={36}
          reverse
          pathColor="#38BDF8"
          pathOpacity={0.22}
          pathWidth={1.75}
          gradientStartColor="#38BDF8"
          gradientStopColor="#3C72FC"
          duration={5.0}
          delay={1.4}
          startXOffset={-88}
          endXOffset={46}
          endYOffset={14}
        />
      </div>

      {/* Tablet / Mobile clean responsive stack (zero overflow, crisp tap targets) */}
      <div className="flex flex-col items-center gap-5 lg:hidden">
        <ApvrHexHub />
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          {[...LEFT_NODES, ...RIGHT_NODES].map((node) => (
            <EcosystemCard key={node.id} node={node} />
          ))}
        </div>
      </div>
    </div>
  );
}
