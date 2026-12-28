import { useState } from 'react';
import CometDial from '../ui/CometDial';
import AnimatedContent from '../ui/AnimatedContent';
import { siteConfig } from '../../data/site';

interface WorkflowStage {
  step: number;
  title: string;
  description: string;
  /** Clockwise angle around circle (-90 = 12 o'clock top gap between 8 and 1) */
  angleDeg: number;
  side: 'left' | 'right';
}

const WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    step: 1,
    title: 'Discovery & Analysis',
    description:
      'Understanding your goals, users, data, and systems to build a clear project roadmap.',
    angleDeg: -68,
    side: 'right',
  },
  {
    step: 2,
    title: 'Architecture & Design',
    description:
      'Shaping intuitive user experiences, system architecture, and clear technical priorities.',
    angleDeg: -22,
    side: 'right',
  },
  {
    step: 3,
    title: 'Build & Integration',
    description:
      'Developing web, mobile, data, and AI modules securely with clean, maintainable code.',
    angleDeg: 22,
    side: 'right',
  },
  {
    step: 4,
    title: 'Continuous Collaboration',
    description:
      'Keeping your team aligned with milestone previews, documented decisions, and feedback.',
    angleDeg: 68,
    side: 'right',
  },
  {
    step: 5,
    title: 'Quality Assurance',
    description:
      'Validating performance, accessibility, security checks, and responsive behaviour.',
    angleDeg: 112,
    side: 'left',
  },
  {
    step: 6,
    title: 'Deployment & Delivery',
    description:
      'Launching cleanly into your target environment with handover docs and monitoring ready.',
    angleDeg: 158,
    side: 'left',
  },
  {
    step: 7,
    title: 'Post-Launch Support',
    description:
      'Supporting reliability, issue resolution, and tuning according to your engagement.',
    angleDeg: 202,
    side: 'left',
  },
  {
    step: 8,
    title: 'Project Review',
    description:
      'Reviewing real-world outcomes and identifying practical enhancements for what comes next.',
    angleDeg: 248,
    side: 'left',
  },
];

// Slight inward/outward horizontal curve matching the reference circular ring rhythm
const RIGHT_STAGES = WORKFLOW_STAGES.filter((s) => s.side === 'right');
const LEFT_STAGES = WORKFLOW_STAGES.filter((s) => s.side === 'left').slice().reverse(); // 8, 7, 6, 5 top-to-bottom

const RIGHT_OFFSETS = ['lg:-translate-x-5', 'lg:translate-x-5', 'lg:translate-x-5', 'lg:-translate-x-5'];
const LEFT_OFFSETS = ['lg:translate-x-5', 'lg:-translate-x-5', 'lg:-translate-x-5', 'lg:translate-x-5'];

/**
 * Interactive 8-Stage How We Work ring combining the circular checkpoint reference
 * with React Bits CometDial.
 * - Hovering, focusing, or tapping any checkpoint sweeps the CometDial to that exact step.
 * - Dark/light theme-aware APVR logo sits at the centre of the dial.
 * - Exact progress count (1..8) sits at top-centre between stage 8 and stage 1.
 */
export default function HowWeWorkDial() {
  const [activeStage, setActiveStage] = useState<number>(1);
  const current = WORKFLOW_STAGES[activeStage - 1];

  return (
    <AnimatedContent distance={24} duration={0.6}>
      <div className="relative">
        {/* Desktop 3-column circular layout matching uploaded reference */}
        <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_360px_minmax(0,1fr)] lg:items-center lg:gap-4 xl:grid-cols-[minmax(0,1fr)_400px_minmax(0,1fr)] xl:gap-6">
          {/* Left Arc: 8 -> 7 -> 6 -> 5 (top to bottom, right-aligned) */}
          <ol className="flex flex-col justify-between gap-8 py-4">
            {LEFT_STAGES.map((stage, idx) => {
              const isActive = activeStage === stage.step;
              return (
                <li
                  key={stage.step}
                  className={`relative transition-transform duration-200 ${LEFT_OFFSETS[idx]}`}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStage(stage.step)}
                    onFocus={() => setActiveStage(stage.step)}
                    onClick={() => setActiveStage(stage.step)}
                    aria-pressed={isActive}
                    className="group flex w-full cursor-pointer items-center justify-end gap-4 rounded-xl text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <div className="min-w-0 max-w-[260px]">
                      <h3
                        className={`font-[var(--font-heading)] text-[16px] font-semibold leading-snug transition-colors duration-200 ${
                          isActive ? 'text-primary-hover' : 'text-navy group-hover:text-primary-hover'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-body">
                        {stage.description}
                      </p>
                    </div>

                    <span
                      className={`tabular-figures flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-base font-bold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ${
                        isActive
                          ? 'scale-105 border-primary bg-primary text-white shadow-[0_10px_24px_-10px_rgba(60,114,252,0.65)]'
                          : 'border-border-default bg-[var(--surface-card)] text-primary-hover shadow-[0_8px_22px_-14px_rgba(11,30,58,0.3)] group-hover:border-primary'
                      }`}
                    >
                      {stage.step}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Center: Top Progress Count (between stage 8 and stage 1) + CometDial + Theme-Aware Logo */}
          <div className="relative mx-auto flex h-[380px] w-[360px] flex-col items-center justify-center xl:h-[400px] xl:w-[400px]">
            {/* Progress count badge right between stage 8 (top-left) and stage 1 (top-right) */}
            <div
              role="status"
              aria-live="polite"
              aria-label={`Stage ${activeStage} of ${WORKFLOW_STAGES.length}: ${current.title}`}
              className="tabular-figures absolute top-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-primary/35 bg-[var(--surface-card)] px-3.5 py-1 shadow-[0_6px_18px_-8px_rgba(11,30,58,0.22)]"
            >
              <span className="font-[var(--font-heading)] text-base font-bold leading-none text-primary-hover">
                {String(activeStage).padStart(2, '0')}
              </span>
              <span className="text-xs font-medium text-muted">/ 08</span>
            </div>

            <div className="relative flex items-center justify-center">
              <CometDial
                value={activeStage}
                min={1}
                max={8}
                step={1}
                label="APVR Infotech delivery workflow stage"
                size={340}
                sweep={316}
                startAngle={-68}
                showCenterValue={false}
                thickness={4}
                cometReach={140}
                cometWidth={9}
                accent="var(--accent-primary)"
                ink="var(--ink-heading)"
                onChange={(val) => setActiveStage(Math.round(val))}
              />

              {/* Theme-compatible APVR Infotech logo dead-centre inside the ring */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 px-10 text-center">
                <img
                  src={siteConfig.logo}
                  alt="APVR Infotech"
                  width="128"
                  height="72"
                  loading="lazy"
                  decoding="async"
                  className="apvr-theme-logo-light h-11 w-auto object-contain xl:h-12"
                />
                <img
                  src={siteConfig.logoLight}
                  alt="APVR Infotech"
                  width="128"
                  height="72"
                  loading="lazy"
                  decoding="async"
                  className="apvr-theme-logo-dark h-11 w-auto object-contain xl:h-12"
                />
                <span className="max-w-[16ch] text-[11px] font-semibold leading-tight text-muted">
                  {current.title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Arc: 1 -> 2 -> 3 -> 4 (top to bottom, left-aligned) */}
          <ol className="flex flex-col justify-between gap-8 py-4">
            {RIGHT_STAGES.map((stage, idx) => {
              const isActive = activeStage === stage.step;
              return (
                <li
                  key={stage.step}
                  className={`relative transition-transform duration-200 ${RIGHT_OFFSETS[idx]}`}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStage(stage.step)}
                    onFocus={() => setActiveStage(stage.step)}
                    onClick={() => setActiveStage(stage.step)}
                    aria-pressed={isActive}
                    className="group flex w-full cursor-pointer items-center justify-start gap-4 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <span
                      className={`tabular-figures flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-base font-bold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ${
                        isActive
                          ? 'scale-105 border-primary bg-primary text-white shadow-[0_10px_24px_-10px_rgba(60,114,252,0.65)]'
                          : 'border-border-default bg-[var(--surface-card)] text-primary-hover shadow-[0_8px_22px_-14px_rgba(11,30,58,0.3)] group-hover:border-primary'
                      }`}
                    >
                      {stage.step}
                    </span>

                    <div className="min-w-0 max-w-[260px]">
                      <h3
                        className={`font-[var(--font-heading)] text-[16px] font-semibold leading-snug transition-colors duration-200 ${
                          isActive ? 'text-primary-hover' : 'text-navy group-hover:text-primary-hover'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-body">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Tablet & Mobile clean responsive dial + interactive stage cards */}
        <div className="flex flex-col items-center gap-8 lg:hidden">
          <div className="relative flex flex-col items-center pt-5">
            <div
              role="status"
              aria-live="polite"
              className="tabular-figures absolute top-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-primary/35 bg-[var(--surface-card)] px-3.5 py-1 shadow-sm"
            >
              <span className="font-[var(--font-heading)] text-base font-bold leading-none text-primary-hover">
                {String(activeStage).padStart(2, '0')}
              </span>
              <span className="text-xs font-medium text-muted">/ 08</span>
            </div>

            <div className="relative flex items-center justify-center">
              <CometDial
                value={activeStage}
                min={1}
                max={8}
                step={1}
                label="APVR Infotech delivery workflow stage"
                size={248}
                sweep={316}
                startAngle={-68}
                showCenterValue={false}
                thickness={4}
                cometReach={120}
                cometWidth={8}
                accent="var(--accent-primary)"
                ink="var(--ink-heading)"
                onChange={(val) => setActiveStage(Math.round(val))}
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-8 text-center">
                <img
                  src={siteConfig.logo}
                  alt="APVR Infotech"
                  width="112"
                  height="63"
                  loading="lazy"
                  decoding="async"
                  className="apvr-theme-logo-light h-9 w-auto object-contain"
                />
                <img
                  src={siteConfig.logoLight}
                  alt="APVR Infotech"
                  width="112"
                  height="63"
                  loading="lazy"
                  decoding="async"
                  className="apvr-theme-logo-dark h-9 w-auto object-contain"
                />
                <span className="text-[10.5px] font-semibold leading-tight text-muted">
                  {current.title}
                </span>
              </div>
            </div>
          </div>

          <ol className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
            {WORKFLOW_STAGES.map((stage) => {
              const isActive = activeStage === stage.step;
              return (
                <li key={stage.step}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStage(stage.step)}
                    onFocus={() => setActiveStage(stage.step)}
                    onClick={() => setActiveStage(stage.step)}
                    aria-pressed={isActive}
                    className={`flex h-full w-full cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? 'border-primary bg-[var(--surface-card)] shadow-[0_8px_20px_-14px_rgba(60,114,252,0.5)]'
                        : 'border-border-default bg-[var(--surface-card)] hover:border-primary/60'
                    }`}
                  >
                    <span
                      className={`tabular-figures flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-sm font-bold transition-colors duration-200 ${
                        isActive
                          ? 'border-primary bg-primary text-white'
                          : 'border-border-default bg-surface-soft text-primary-hover'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-[var(--font-heading)] text-[15px] font-semibold leading-snug text-navy">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-body">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </AnimatedContent>
  );
}
