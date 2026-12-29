import { useRef, useState } from 'react';
import { AnimatedBeam } from '../magicui/animated-beam';
import { BorderBeam } from '../magicui/border-beam';
import { Ripple } from '../magicui/ripple';
import { siteConfig } from '../../data/site';

interface EcosystemNode {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  iconSrc: string;
  iconAlt: string;
  accentFrom: string;
  accentTo: string;
  beamDelay: number;
  beamDuration: number;
}

const LEFT_NODES: readonly EcosystemNode[] = [
  {
    id: 'web-mobile',
    title: 'Web & Mobile Apps',
    subtitle: 'Web · iOS/Android · UI/UX',
    href: '/services#website-development',
    iconSrc: '/images/hero-icons/web-mobile.webp',
    iconAlt: 'Globe web and mobile development icon',
    accentFrom: '#38BDF8',
    accentTo: '#3C72FC',
    beamDelay: 0,
    beamDuration: 8.5,
  },
  {
    id: 'custom-software',
    title: 'Custom Software & SaaS',
    subtitle: 'Platforms · SaaS · APIs',
    href: '/services#custom-software-saas',
    iconSrc: '/images/hero-icons/custom-software.webp',
    iconAlt: 'Cloud platform and SaaS integrations icon',
    accentFrom: '#60A5FA',
    accentTo: '#38BDF8',
    beamDelay: 1.4,
    beamDuration: 9.2,
  },
  {
    id: 'analytics-bi',
    title: 'Data Analytics & BI',
    subtitle: 'SQL · Dashboards · KPIs',
    href: '/services#data-analytics-bi',
    iconSrc: '/images/hero-icons/analytics-bi.webp',
    iconAlt: 'Bar and trend line analytics icon',
    accentFrom: '#38BDF8',
    accentTo: '#2B5CE0',
    beamDelay: 2.8,
    beamDuration: 8.8,
  },
];

const RIGHT_NODES: readonly EcosystemNode[] = [
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    subtitle: 'ETL/ELT · Warehouses · Governance',
    href: '/services#data-engineering',
    iconSrc: '/images/hero-icons/data-engineering.webp',
    iconAlt: 'Database cylinder data engineering icon',
    accentFrom: '#38BDF8',
    accentTo: '#3C72FC',
    beamDelay: 0.7,
    beamDuration: 8.2,
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    subtitle: 'RAG · Docs · Copilots',
    href: '/services#generative-ai',
    iconSrc: '/images/hero-icons/generative-ai.webp',
    iconAlt: 'AI microchip generative AI icon',
    accentFrom: '#7DD3FC',
    accentTo: '#3C72FC',
    beamDelay: 2.1,
    beamDuration: 8.6,
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Forecasting · Scoring · MLOps',
    href: '/services#ai-machine-learning',
    iconSrc: '/images/hero-icons/ai-ml.webp',
    iconAlt: 'Neural network brain AI and machine learning icon',
    accentFrom: '#38BDF8',
    accentTo: '#60A5FA',
    beamDelay: 3.5,
    beamDuration: 9.4,
  },
];

/**
 * Hero Ecosystem Card styled with the React Bits ReflectiveCard theme
 * (https://reactbits.dev/c/components/reflective-card):
 * - Cursor-tracked metallic dark glass surface, diagonal linear-gradient sheen,
 *   radial specular glare highlight, crisp reflective rim, and subtle 3D tilt.
 * - No webcam stream required; respects `prefers-reduced-motion`.
 */
function EcosystemCard({
  node,
  cardRef,
}: {
  node: EcosystemNode;
  cardRef?: React.RefObject<HTMLAnchorElement | null>;
}) {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  const handleMouseEnter = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos({ x: 0.5, y: 0.5 });
  };

  const tiltX = isHovered ? (mousePos.y - 0.5) * -10 : 0;
  const tiltY = isHovered ? (mousePos.x - 0.5) * 10 : 0;
  const sheenAngle = 115 + (mousePos.x - 0.5) * 110;

  return (
    <a
      ref={cardRef}
      href={node.href}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative z-10 flex min-h-[80px] items-center gap-3 overflow-hidden rounded-[14px] border border-white/20 bg-[#0B1C38]/92 px-3.5 py-3 text-left shadow-[0_14px_30px_-14px_rgba(2,8,23,0.9),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-[#7DD3FC]/65 hover:shadow-[0_18px_36px_-14px_rgba(56,189,248,0.28),inset_0_1px_0_rgba(255,255,255,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
      style={{
        transform: isHovered
          ? `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(0)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)',
      }}
    >
      {/* ReflectiveCard Layer 1: Brushed metallic base gradient */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(148,197,255,0.20) 0%, rgba(15,34,66,0.62) 52%, rgba(7,19,38,0.92) 100%)`,
        }}
      />

      {/* ReflectiveCard Layer 2: Dynamic linear-gradient metallic sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.9 : 0.28,
          background: `linear-gradient(${sheenAngle}deg, transparent 18%, rgba(255,255,255,0.55) 44%, rgba(186,230,253,0.18) 58%, transparent 78%)`,
        }}
      />

      {/* ReflectiveCard Layer 3: Subtle specular glare hotspot */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[14px] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.95 : 0.35,
          background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(224,242,254,0.20) 0%, transparent 56%)`,
        }}
      />

      {/* Moving neon border beam applied to all 6 Hero ecosystem cards only */}
      <BorderBeam
        size={72}
        duration={node.beamDuration}
        delay={node.beamDelay}
        colorFrom={node.accentFrom}
        colorTo={node.accentTo}
        borderWidth={1.5}
      />

      {/* User-supplied glowing neon glass icon blended seamlessly onto dark metallic surface */}
      <span className="relative z-20 flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[10px]">
        <img
          src={node.iconSrc}
          alt={node.iconAlt}
          width="48"
          height="48"
          loading="eager"
          decoding="async"
          className="h-full w-full scale-[1.22] object-cover mix-blend-screen transition-transform duration-300 ease-out group-hover:scale-[1.3]"
        />
      </span>

      <span className="relative z-20 min-w-0 flex-1">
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
 * Clean circular APVR hub centered with pulsing APVR logo.
 * Clicking the hub emits concentric outward energy waves that fade with distance.
 */
function ApvrCircleHub({ hubRef }: { hubRef?: React.RefObject<HTMLButtonElement | null> }) {
  const [waves, setWaves] = useState<number[]>([]);
  const nextWaveId = useRef(0);

  const emitWave = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = nextWaveId.current++;
    setWaves((prev) => [...prev.slice(-5), id]);
  };

  const removeWave = (id: number) => {
    setWaves((prev) => prev.filter((item) => item !== id));
  };

  return (
    <button
      ref={hubRef}
      type="button"
      onClick={emitWave}
      className="group relative z-20 mx-auto flex h-[142px] w-[142px] shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#38BDF8]/75 bg-[radial-gradient(circle_at_35%_30%,#17386A_0%,#0B1E3A_72%)] shadow-[0_0_0_1px_rgba(60,114,252,0.28),0_18px_40px_-14px_rgba(11,30,58,0.85)] transition-[border-color,transform] duration-200 hover:border-[#7DD3FC] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] sm:h-[164px] sm:w-[164px]"
      aria-label="APVR Infotech central engineering hub — click to emit energy wave"
    >
      {/* Click-triggered outward fading energy waves */}
      {waves.map((id) => (
        <span key={id} aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="apvr-hub-energy-wave" />
          <span
            className="apvr-hub-energy-wave apvr-hub-energy-wave--echo"
            onAnimationEnd={() => removeWave(id)}
          />
        </span>
      ))}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[9px] rounded-full border border-[#7DD3FC]/30"
      />

      <img
        src={siteConfig.logoLight}
        alt="APVR Infotech"
        width="104"
        height="58"
        loading="eager"
        decoding="sync"
        className="apvr-logo-pump relative z-10 h-10 w-auto max-w-[100px] object-contain sm:h-12 sm:max-w-[116px]"
      />
    </button>
  );
}

/**
 * Interactive APVR Digital Engineering Ecosystem visual powered by Magic UI
 * Ripple + AnimatedBeam + BorderBeam and React Bits ReflectiveCard styling.
 */
export default function HeroConnectedVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLButtonElement>(null);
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
        className="relative hidden min-h-[360px] items-center justify-between gap-3 overflow-visible py-6 lg:grid lg:grid-cols-[minmax(0,1fr)_150px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_172px_minmax(0,1fr)] xl:gap-5"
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
      <div className="relative flex flex-col items-center gap-6 overflow-visible py-4 lg:hidden">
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
