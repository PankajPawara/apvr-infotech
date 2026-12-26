import { MotionConfig, motion } from 'motion/react';
import AnimatedContent from '../ui/AnimatedContent';
import {
  HiOutlineArrowsRightLeft,
  HiOutlineChartBarSquare,
  HiOutlineCircleStack,
  HiOutlineDevicePhoneMobile,
  HiOutlineSparkles,
} from 'react-icons/hi2';

interface PipelineNode {
  step: string;
  label: string;
  detail: string;
  tag: string;
  Icon: typeof HiOutlineCircleStack;
}

const SEQUENCE_NODES: readonly PipelineNode[] = [
  {
    step: '01',
    label: 'Data Sources',
    detail: 'CRMs, ERPs, operational databases & APIs',
    tag: 'Ingest',
    Icon: HiOutlineCircleStack,
  },
  {
    step: '02',
    label: 'Platform & Pipeline',
    detail: 'ETL / ELT, schema checks & warehouse layers',
    tag: 'Transform',
    Icon: HiOutlineArrowsRightLeft,
  },
  {
    step: '03',
    label: 'Analytics & BI',
    detail: 'SQL metric models, KPI dashboards & reporting',
    tag: 'Decide',
    Icon: HiOutlineChartBarSquare,
  },
  {
    step: '04',
    label: 'AI Workflow',
    detail: 'Grounded RAG assistants, citations & human review',
    tag: 'Assist',
    Icon: HiOutlineSparkles,
  },
  {
    step: '05',
    label: 'Digital Product',
    detail: 'Scalable web, mobile & SaaS user interfaces',
    tag: 'Deliver',
    Icon: HiOutlineDevicePhoneMobile,
  },
];

/**
 * Connected-capabilities architecture diagram (replaces legacy isolated AI orb).
 * Clearly illustrates: Data Sources -> Pipeline -> Analytics -> AI Workflow -> Digital Product.
 */
export default function HeroConnectedVisual() {
  return (
    <AnimatedContent trigger="mount" distance={24} duration={0.65} delay={0.08}>
      <MotionConfig reducedMotion="user">
      <div
        role="img"
        aria-label="Connected APVR engineering workflow: Data Sources to Platform and Pipeline, Analytics and BI, AI Workflow, and Digital Product interface"
        className="relative mx-auto w-full max-w-[540px] overflow-hidden rounded-[14px] border border-[rgba(147,180,254,0.24)] bg-[#102442] p-4 shadow-[0_20px_50px_-24px_rgba(2,6,23,0.65)] sm:p-5"
      >
        {/* Subtle blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(147,180,254,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(147,180,254,0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Panel header */}
        <div className="relative z-10 mb-3.5 flex items-center justify-between gap-2 border-b border-[rgba(147,180,254,0.18)] pb-2.5">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-2 w-2 rounded-full bg-primary"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#E2E8F0]">
              Connected Engineering Flow
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#9FB1C8]">
            5 integrated layers
          </span>
        </div>

        {/* 5 connected nodes stacked cleanly (zero horizontal overflow on 360px+) */}
        <ol className="relative z-10 flex flex-col">
          {SEQUENCE_NODES.map((node, index) => {
            const { Icon } = node;
            const isLast = index === SEQUENCE_NODES.length - 1;
            const isAiNode = node.step === '04';

            return (
              <li key={node.step} className="relative flex flex-col">
                <motion.div
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className={`group flex items-center gap-3.5 rounded-[10px] border px-3.5 py-2.5 transition-colors duration-200 sm:px-4 sm:py-3 ${
                    isAiNode
                      ? 'border-[rgba(60,114,252,0.52)] bg-[rgba(60,114,252,0.14)] hover:border-[#7AA2FF]'
                      : 'border-[rgba(147,180,254,0.20)] bg-[rgba(11,30,58,0.68)] hover:border-[rgba(122,162,255,0.55)]'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 sm:h-10 sm:w-10 ${
                      isAiNode
                        ? 'border-[rgba(122,162,255,0.5)] bg-primary text-white'
                        : 'border-[rgba(147,180,254,0.25)] bg-[#142D52] text-[#7AA2FF] group-hover:bg-primary group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="tabular-figures text-[11px] font-semibold text-[#7AA2FF]">
                        {node.step}
                      </span>
                      <p className="truncate font-[var(--font-heading)] text-[13px] font-semibold text-white sm:text-sm">
                        {node.label}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#CBD5E1] sm:text-xs">
                      {node.detail}
                    </p>
                  </div>

                  <span
                    className={`hidden shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] sm:inline-flex ${
                      isAiNode
                        ? 'border-[rgba(122,162,255,0.45)] bg-[rgba(11,30,58,0.55)] text-[#C7D9FF]'
                        : 'border-[rgba(147,180,254,0.2)] bg-[rgba(255,255,255,0.04)] text-[#9FB1C8]'
                    }`}
                  >
                    {node.tag}
                  </span>
                </motion.div>

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="flex h-3.5 items-center pl-[31px] sm:h-4 sm:pl-[35px]"
                  >
                    <svg className="h-full w-2 overflow-visible" viewBox="0 0 8 16">
                      <line
                        x1="4"
                        y1="0"
                        x2="4"
                        y2="16"
                        stroke="rgba(122,162,255,0.35)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="4"
                        y1="0"
                        x2="4"
                        y2="16"
                        stroke="#7AA2FF"
                        strokeWidth="1.5"
                        className="animate-flow-dash"
                      />
                    </svg>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      </MotionConfig>
    </AnimatedContent>
  );
}
