import {
  HiOutlineArrowRight,
  HiOutlineArrowTrendingUp,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheck,
  HiOutlineCircleStack,
  HiOutlineCloud,
  HiOutlineCpuChip,
  HiOutlineGlobeAlt,
  HiOutlineMap,
  HiOutlineShieldCheck,
  HiOutlineSquares2X2,
  HiOutlineUserCircle,
} from 'react-icons/hi2';
import { whyApvrData } from '../../data/home';
import MagicBento, { type MagicBentoItem } from '../ui/MagicBento';

const byIcon = (icon: (typeof whyApvrData.items)[number]['icon']) =>
  whyApvrData.items.find((item) => item.icon === icon)!;

const unified = byIcon('network');
const discovery = byIcon('compass');
const founder = byIcon('user-check');
const communication = byIcon('message-square');
const reliability = byIcon('shield-check');
const longTerm = byIcon('trending-up');

const NODES = [
  { icon: HiOutlineGlobeAlt, label: 'Apps', x: '17%', y: '24%' },
  { icon: HiOutlineCircleStack, label: 'Data', x: '83%', y: '24%' },
  { icon: HiOutlineCloud, label: 'Cloud', x: '17%', y: '78%' },
  { icon: HiOutlineCpuChip, label: 'AI', x: '83%', y: '78%' },
];

const ArchitectureHubVisual = () => (
  <div className="relative mx-auto my-2 h-44 w-full max-w-[300px] sm:h-52">
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {NODES.map((node) => (
        <line
          key={node.label}
          x1={parseFloat(node.x)}
          y1={parseFloat(node.y)}
          x2="50"
          y2="51"
          stroke="rgba(147,197,253,0.34)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
    {NODES.map((node, i) => (
      <span
        key={`pkt-${node.label}`}
        className="magic-bento__packet absolute h-1.5 w-1.5 -ml-[3px] -mt-[3px] rounded-full bg-accent opacity-0"
        style={{ '--x': node.x, '--y': node.y, '--i': i } as React.CSSProperties}
      />
    ))}
    {NODES.map((node) => {
      const Icon = node.icon;
      return (
        <div
          key={node.label}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
          style={{ left: node.x, top: node.y }}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-soft/35 bg-[#122B50] text-blue-soft shadow-lg">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-[11px] font-semibold text-footer-text">{node.label}</span>
        </div>
      );
    })}
    <span className="absolute left-1/2 top-[51%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-accent/60 bg-primary text-white shadow-[0_0_28px_rgba(56,189,248,0.45)]">
      <HiOutlineSquares2X2 className="h-7 w-7" aria-hidden="true" />
    </span>
  </div>
);

const DiscoveryFlowVisual = () => (
  <div className="my-2 flex flex-wrap items-center gap-2">
    {['Objectives', 'Constraints', 'Outcomes'].map((step, i) => (
      <div key={step} className="flex items-center gap-2">
        <span className="rounded-lg border border-blue-soft/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap">
          {step}
        </span>
        {i < 2 && <HiOutlineArrowRight className="hidden h-3.5 w-3.5 text-accent sm:inline-block" aria-hidden="true" />}
      </div>
    ))}
  </div>
);

const StandardsToggleVisual = () => (
  <div className="my-2 grid gap-2 sm:grid-cols-3">
    {['Strict Validation', 'Automated Testing', 'Handover-Ready'].map((item) => (
      <div
        key={item}
        className="flex items-center gap-2 rounded-xl border border-blue-soft/25 bg-white/5 px-3 py-2 text-xs font-medium text-footer-text"
      >
        <HiOutlineCheck className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
        <span className="truncate">{item}</span>
      </div>
    ))}
  </div>
);

const GrowthCurveVisual = () => (
  <svg viewBox="0 0 260 56" fill="none" className="my-1 h-14 w-full max-w-[290px]">
    <path d="M4 50 H256" stroke="rgba(147, 197, 253, 0.2)" strokeWidth="1" strokeDasharray="4 4" />
    <path
      d="M8 46 C 64 42, 102 36, 146 25 C 188 15, 220 11, 250 6"
      stroke="#38BDF8"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M8 46 C 64 42, 102 36, 146 25 C 188 15, 220 11, 250 6 L250 50 L8 50 Z"
      fill="rgba(56, 189, 248, 0.14)"
    />
    <circle cx="146" cy="25" r="3.5" fill="#0B1F3A" stroke="#38BDF8" strokeWidth="2" />
    <circle cx="250" cy="6" r="4.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
  </svg>
);

const bentoItems: MagicBentoItem[] = [
  {
    id: 'unified',
    label: 'Connected Model',
    icon: <HiOutlineSquares2X2 className="h-4.5 w-4.5" aria-hidden="true" />,
    title: unified.title,
    description: unified.description,
    visual: <ArchitectureHubVisual />,
    colSpan: 2,
    rowSpan: 2,
  },
  {
    id: 'discovery',
    label: 'Discovery',
    icon: <HiOutlineMap className="h-4.5 w-4.5" aria-hidden="true" />,
    title: discovery.title,
    description: discovery.description,
    visual: <DiscoveryFlowVisual />,
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: 'founder',
    icon: <HiOutlineUserCircle className="h-4.5 w-4.5" aria-hidden="true" />,
    title: founder.title,
    description: founder.description,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'communication',
    icon: <HiOutlineChatBubbleLeftRight className="h-4.5 w-4.5" aria-hidden="true" />,
    title: communication.title,
    description: communication.description,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'reliability',
    label: 'Standards',
    icon: <HiOutlineShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />,
    title: reliability.title,
    description: reliability.description,
    visual: <StandardsToggleVisual />,
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: 'growth',
    label: 'Built to Scale',
    icon: <HiOutlineArrowTrendingUp className="h-4.5 w-4.5" aria-hidden="true" />,
    title: longTerm.title,
    description: longTerm.description,
    visual: <GrowthCurveVisual />,
    colSpan: 2,
    rowSpan: 1,
  },
];

export default function WhyApvrBento() {
  return (
    <MagicBento
      items={bentoItems}
      columns={4}
      rowHeight={224}
      gap={18}
      radius={24}
      theme="dark"
      glowColor="#38BDF8"
      textAutoHide={false}
      enableBorderGlow={true}
      enableSpotlight={true}
      spotlightRadius={320}
      enableStars={true}
      particleCount={16}
      enableTilt={true}
      enableMagnetism={true}
      clickEffect={true}
      intro={true}
    />
  );
}
