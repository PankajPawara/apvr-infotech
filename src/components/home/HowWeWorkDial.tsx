import { useEffect, useRef, useState } from 'react';
import CometDial from '../ui/CometDial';
import { siteConfig } from '../../data/site';

interface WorkflowStage {
  step: number;
  title: string;
  description: string;
  side: 'left' | 'right';
}

const START_ANGLE = -68;
const SWEEP_DEG = 316;
const INTRO_DURATION_MS = 2000;
const RETURN_PAUSE_MS = 260;
const RETURN_DURATION_MS = 950;

const WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    step: 1,
    title: 'Discovery & Analysis',
    description:
      'Understanding your goals, users, data, and systems to build a clear project roadmap.',
    side: 'right',
  },
  {
    step: 2,
    title: 'Architecture & Design',
    description:
      'Shaping intuitive user experiences, system architecture, and clear technical priorities.',
    side: 'right',
  },
  {
    step: 3,
    title: 'Build & Integration',
    description:
      'Developing web, mobile, data, and AI modules securely with clean, maintainable code.',
    side: 'right',
  },
  {
    step: 4,
    title: 'Continuous Collaboration',
    description:
      'Keeping your team aligned with milestone previews, documented decisions, and feedback.',
    side: 'right',
  },
  {
    step: 5,
    title: 'Quality Assurance',
    description:
      'Validating performance, accessibility, security checks, and responsive behaviour.',
    side: 'left',
  },
  {
    step: 6,
    title: 'Deployment & Delivery',
    description:
      'Launching cleanly into your target environment with handover docs and monitoring ready.',
    side: 'left',
  },
  {
    step: 7,
    title: 'Post-Launch Support',
    description:
      'Supporting reliability, issue resolution, and tuning according to your engagement.',
    side: 'left',
  },
  {
    step: 8,
    title: 'Project Review',
    description:
      'Reviewing real-world outcomes and identifying practical enhancements for what comes next.',
    side: 'left',
  },
];

// Exact float percentage matching each checkpoint position along the 316° arc (1->0%, 2->14.286%, ..., 8->100%)
const stageThreshold = (step: number): number =>
  ((step - 1) / (WORKFLOW_STAGES.length - 1)) * 100;

// Exact percent position along the CometDial radius (R=80 inside viewBox 200 -> 40%)
const checkpointPos = (step: number): { left: string; top: string } => {
  const angle = START_ANGLE + ((step - 1) / (WORKFLOW_STAGES.length - 1)) * SWEEP_DEG;
  const rad = (angle * Math.PI) / 180;
  return {
    left: `${(50 + Math.cos(rad) * 40).toFixed(3)}%`,
    top: `${(50 + Math.sin(rad) * 40).toFixed(3)}%`,
  };
};

// Stage -> exact percentage so the blue line terminates dead-center on that checkpoint (never ahead!)
const stageToPercent = (step: number): number => stageThreshold(step);

// Percent -> active stage (1..8)
const percentToStage = (pct: number): number => {
  let active = 1;
  for (const s of WORKFLOW_STAGES) {
    if (pct + 0.01 >= stageThreshold(s.step)) active = s.step;
  }
  return active;
};

const RIGHT_STAGES = WORKFLOW_STAGES.filter((s) => s.side === 'right');
const LEFT_STAGES = WORKFLOW_STAGES.filter((s) => s.side === 'left').slice().reverse(); // 8, 7, 6, 5 top-to-bottom

const RIGHT_OFFSETS = ['lg:-translate-x-5', 'lg:translate-x-5', 'lg:translate-x-5', 'lg:-translate-x-5'];
const LEFT_OFFSETS = ['lg:translate-x-5', 'lg:-translate-x-5', 'lg:-translate-x-5', 'lg:translate-x-5'];

/**
 * Circular ring of 8 numbered checkpoints rendered directly on the blue CometDial line,
 * with a fading dual-ring pulse wave around the active checkpoint.
 */
function DialWithCheckpoints({
  size,
  progress,
  activeStage,
  maxRevealed,
  compact = false,
  onSelectStage,
  onDialChange,
}: {
  size: number;
  progress: number;
  activeStage: number;
  maxRevealed: number;
  compact?: boolean;
  onSelectStage: (step: number) => void;
  onDialChange: (pct: number) => void;
}) {
  const dotSize = compact ? 'h-5 w-5 text-[10px]' : 'h-7 w-7 text-[11px]';

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <CometDial
        value={progress}
        min={0}
        max={100}
        step={0.01}
        label="APVR Infotech delivery progress"
        size={size}
        sweep={SWEEP_DEG}
        startAngle={START_ANGLE}
        showCenterValue={false}
        showHead={false}
        thickness={compact ? 3.5 : 4}
        speed={40}
        tapBounce={0.08}
        cometReach={compact ? 110 : 145}
        cometWidth={compact ? 7 : 9}
        accent="var(--accent-primary)"
        ink="var(--ink-heading)"
        onChange={onDialChange}
      />

      {/* 8 numbered checkpoints sitting directly on the blue progress track */}
      {WORKFLOW_STAGES.map((stage) => {
        const pos = checkpointPos(stage.step);
        const isActive = activeStage === stage.step;
        const isPassed = stage.step <= maxRevealed && progress + 0.01 >= stageThreshold(stage.step);

        return (
          <div
            key={stage.step}
            style={{ left: pos.left, top: pos.top }}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
          >
            {isActive && (
              <>
                <span aria-hidden="true" className="apvr-checkpoint-wave" />
                <span
                  aria-hidden="true"
                  className="apvr-checkpoint-wave apvr-checkpoint-wave--delayed"
                />
              </>
            )}

            <button
              type="button"
              onMouseEnter={() => onSelectStage(stage.step)}
              onFocus={() => onSelectStage(stage.step)}
              onClick={() => onSelectStage(stage.step)}
              aria-label={`Stage ${stage.step}: ${stage.title}`}
              aria-pressed={isActive}
              className={`tabular-figures relative z-10 flex cursor-pointer items-center justify-center rounded-full border-2 font-bold leading-none transition-[background-color,border-color,color,transform,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${dotSize} ${
                isActive
                  ? 'scale-110 border-white bg-primary-hover text-white shadow-[0_0_0_2px_rgba(43,92,224,0.35)]'
                  : isPassed
                    ? 'border-primary-hover bg-primary-hover text-white'
                    : 'border-border-strong bg-[var(--surface-card)] text-muted hover:border-primary-hover hover:text-primary-hover'
              }`}
            >
              {stage.step}
            </button>
          </div>
        );
      })}

      {/* Theme-compatible APVR Infotech logo dead-centre inside the ring */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-1.5 px-10 text-center">
        <img
          src={siteConfig.logo}
          alt="APVR Infotech"
          width="128"
          height="72"
          loading="lazy"
          decoding="async"
          className={`apvr-theme-logo-light w-auto object-contain ${compact ? 'h-8' : 'h-11 xl:h-12'}`}
        />
        <img
          src={siteConfig.logoLight}
          alt="APVR Infotech"
          width="128"
          height="72"
          loading="lazy"
          decoding="async"
          className={`apvr-theme-logo-dark w-auto object-contain ${compact ? 'h-8' : 'h-11 xl:h-12'}`}
        />
        <span
          className={`max-w-[16ch] font-semibold leading-tight text-muted ${
            compact ? 'text-[10.5px]' : 'text-[11px]'
          }`}
        >
          {WORKFLOW_STAGES[activeStage - 1].title}
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive 8-Stage How We Work ring combining:
 * - Tachometer-style 0% -> 100% auto-sweep when scrolled into view
 * - One-by-one stage reveal synchronized with the sweeping blue arc
 * - 8 numbered checkpoints positioned right on the blue CometDial line
 * - Fading short-range dual-ring pulse wave around the active checkpoint
 * - Theme-compatible APVR logo at the dead centre & progress readout between stage 8 and stage 1
 */
export default function HowWeWorkDial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const introRafRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [maxRevealed, setMaxRevealed] = useState(1);
  const [activeStage, setActiveStage] = useState(1);
  const [introDone, setIntroDone] = useState(false);

  const cancelIntro = () => {
    if (introRafRef.current !== null) {
      window.cancelAnimationFrame(introRafRef.current);
      introRafRef.current = null;
    }
    if (!introDone) {
      setIntroDone(true);
      setMaxRevealed(WORKFLOW_STAGES.length);
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      hasPlayedRef.current = true;
      setProgress(0);
      setActiveStage(1);
      setMaxRevealed(WORKFLOW_STAGES.length);
      setIntroDone(true);
      return;
    }

    const startSweep = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      const startTime = performance.now();
      const totalReturnStart = INTRO_DURATION_MS + RETURN_PAUSE_MS;
      const totalEnd = totalReturnStart + RETURN_DURATION_MS;

      const step = (now: number) => {
        const elapsed = now - startTime;

        if (elapsed < INTRO_DURATION_MS) {
          // Phase 1: sweep up 0 -> 100%, revealing stages 1 -> 8 one by one
          const t = Math.min(1, elapsed / INTRO_DURATION_MS);
          const eased = 1 - Math.pow(1 - t, 2.2);
          const pct = eased * 100;
          const reached = percentToStage(pct);

          setProgress(pct);
          setActiveStage(reached);
          setMaxRevealed((prev) => Math.max(prev, reached));
          introRafRef.current = window.requestAnimationFrame(step);
        } else if (elapsed < totalReturnStart) {
          // Phase 2: brief pause at 100% with all 8 stages revealed
          setProgress(100);
          setActiveStage(8);
          setMaxRevealed(WORKFLOW_STAGES.length);
          introRafRef.current = window.requestAnimationFrame(step);
        } else if (elapsed < totalEnd) {
          // Phase 3: smooth tachometer return sweep 100% -> 0% (all 8 stages stay visible)
          const rt = Math.min(1, (elapsed - totalReturnStart) / RETURN_DURATION_MS);
          const easedBack = rt < 0.5 ? 2 * rt * rt : 1 - Math.pow(-2 * rt + 2, 2) / 2;
          const pct = (1 - easedBack) * 100;

          setProgress(pct);
          setActiveStage(percentToStage(pct));
          setMaxRevealed(WORKFLOW_STAGES.length);
          introRafRef.current = window.requestAnimationFrame(step);
        } else {
          // Rest at 0% / Stage 1 with all 8 stages visible & interactive
          introRafRef.current = null;
          setProgress(0);
          setActiveStage(1);
          setMaxRevealed(WORKFLOW_STAGES.length);
          setIntroDone(true);
        }
      };

      introRafRef.current = window.requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      startSweep();
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startSweep();
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    obs.observe(el);

    return () => {
      obs.disconnect();
      if (introRafRef.current !== null) {
        window.cancelAnimationFrame(introRafRef.current);
        introRafRef.current = null;
      }
    };
  }, []);

  const handleSelectStage = (step: number) => {
    cancelIntro();
    setActiveStage(step);
    setProgress(stageToPercent(step));
  };

  const handleDialChange = (pct: number) => {
    cancelIntro();
    const clampedPct = Math.min(100, Math.max(0, pct));
    setProgress(clampedPct);
    setActiveStage(percentToStage(clampedPct));
  };

  const current = WORKFLOW_STAGES[activeStage - 1];
  const stageRevealStyle = (step: number): string =>
    step <= maxRevealed
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-2.5 pointer-events-none';

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop 3-column circular layout matching uploaded reference */}
      <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_370px_minmax(0,1fr)] lg:items-center lg:gap-4 xl:grid-cols-[minmax(0,1fr)_410px_minmax(0,1fr)] xl:gap-6">
        {/* Left Arc: 8 -> 7 -> 6 -> 5 (top to bottom, right-aligned) */}
        <ol className="flex flex-col justify-between gap-8 py-4">
          {LEFT_STAGES.map((stage, idx) => {
            const isActive = activeStage === stage.step;
            return (
              <li
                key={stage.step}
                className={`relative transition-[opacity,transform] duration-400 ease-out ${LEFT_OFFSETS[idx]} ${stageRevealStyle(stage.step)}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => handleSelectStage(stage.step)}
                  onFocus={() => handleSelectStage(stage.step)}
                  onClick={() => handleSelectStage(stage.step)}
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
                    className={`tabular-figures flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-base font-bold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ${
                      isActive
                        ? 'scale-105 border-primary-hover bg-primary-hover text-white shadow-[0_10px_24px_-10px_rgba(43,92,224,0.6)]'
                        : 'border-border-token bg-[var(--surface-card)] text-primary-hover shadow-[0_8px_22px_-14px_rgba(11,30,58,0.3)] group-hover:border-primary-hover'
                    }`}
                  >
                    {stage.step}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Center: Clean bare stage counter (between 8 & 1) + CometDial with Numbered Checkpoints + Theme-Aware Logo */}
        <div className="relative mx-auto flex h-[404px] w-[370px] flex-col items-center justify-center pt-7 xl:h-[428px] xl:w-[410px]">
          <div
            role="status"
            aria-live="polite"
            aria-label={`Stage ${activeStage} of ${WORKFLOW_STAGES.length}: ${current.title}`}
            className="tabular-figures absolute top-0 left-1/2 z-30 flex -translate-x-1/2 items-baseline gap-1 whitespace-nowrap"
          >
            <span className="font-[var(--font-heading)] text-[2.25rem] font-bold leading-none text-primary-hover">
              {activeStage}
            </span>
            <span className="text-base font-medium leading-none text-muted">
              / {WORKFLOW_STAGES.length}
            </span>
          </div>

          <DialWithCheckpoints
            size={348}
            progress={progress}
            activeStage={activeStage}
            maxRevealed={maxRevealed}
            onSelectStage={handleSelectStage}
            onDialChange={handleDialChange}
          />
        </div>

        {/* Right Arc: 1 -> 2 -> 3 -> 4 (top to bottom, left-aligned) */}
        <ol className="flex flex-col justify-between gap-8 py-4">
          {RIGHT_STAGES.map((stage, idx) => {
            const isActive = activeStage === stage.step;
            return (
              <li
                key={stage.step}
                className={`relative transition-[opacity,transform] duration-400 ease-out ${RIGHT_OFFSETS[idx]} ${stageRevealStyle(stage.step)}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => handleSelectStage(stage.step)}
                  onFocus={() => handleSelectStage(stage.step)}
                  onClick={() => handleSelectStage(stage.step)}
                  aria-pressed={isActive}
                  className="group flex w-full cursor-pointer items-center justify-start gap-4 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span
                    className={`tabular-figures flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-base font-bold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ${
                      isActive
                        ? 'scale-105 border-primary-hover bg-primary-hover text-white shadow-[0_10px_24px_-10px_rgba(43,92,224,0.6)]'
                        : 'border-border-token bg-[var(--surface-card)] text-primary-hover shadow-[0_8px_22px_-14px_rgba(11,30,58,0.3)] group-hover:border-primary-hover'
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
        <div className="relative flex flex-col items-center pt-10">
          <div
            role="status"
            aria-live="polite"
            aria-label={`Stage ${activeStage} of ${WORKFLOW_STAGES.length}: ${current.title}`}
            className="tabular-figures absolute top-0 left-1/2 z-30 flex -translate-x-1/2 items-baseline gap-1 whitespace-nowrap"
          >
            <span className="font-[var(--font-heading)] text-[2rem] font-bold leading-none text-primary-hover">
              {activeStage}
            </span>
            <span className="text-sm font-medium leading-none text-muted">
              / {WORKFLOW_STAGES.length}
            </span>
          </div>

          <DialWithCheckpoints
            size={260}
            progress={progress}
            activeStage={activeStage}
            maxRevealed={maxRevealed}
            compact
            onSelectStage={handleSelectStage}
            onDialChange={handleDialChange}
          />
        </div>

        <ol className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
          {WORKFLOW_STAGES.map((stage) => {
            const isActive = activeStage === stage.step;
            return (
              <li
                key={stage.step}
                className={`transition-[opacity,transform] duration-400 ease-out ${stageRevealStyle(stage.step)}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => handleSelectStage(stage.step)}
                  onFocus={() => handleSelectStage(stage.step)}
                  onClick={() => handleSelectStage(stage.step)}
                  aria-pressed={isActive}
                  className={`flex h-full w-full cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'border-primary-hover bg-[var(--surface-card)] shadow-[0_8px_20px_-14px_rgba(43,92,224,0.45)]'
                      : 'border-border-token bg-[var(--surface-card)] hover:border-primary-hover/60'
                  }`}
                >
                  <span
                    className={`tabular-figures flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-colors duration-200 ${
                      isActive
                        ? 'border-primary-hover bg-primary-hover text-white'
                        : 'border-border-token bg-surface-soft text-primary-hover'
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
  );
}
