'use client';

/**
 * Adapted from React Bits FoldSend (TS-TW):
 * https://reactbits.dev/
 *
 * Modifications for APVR-INFOTECH:
 * - Zero new dependencies (uses existing motion@^15)
 * - Adds optional `type="submit"`, `controlledStage`, `onTrigger`, and `announceStatus`
 *   so native HTML form validation & Enter-key submit work cleanly alongside the fold→fly→sent animation
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type FoldSendStage = 'ready' | 'fold' | 'wait' | 'fly' | 'done' | 'error';

export interface FoldSendProps {
  onSend?: () => void | Promise<void>;
  onSuccess?: () => void;
  onError?: (reason: unknown) => void;
  /** When used inside a `<form>`, pass `type="submit"` and drive valid submissions via `triggerCount`. */
  type?: 'button' | 'submit';
  /** Increment to trigger fold→fly→done from a validated `<form onSubmit>` handler. */
  triggerCount?: number;
  /** Signal completion/error from parent when driven by `triggerCount`. */
  externalOutcome?: 'pending' | 'sent' | 'failed';
  /** Disable internal aria-live status span when parent form already announces status. */
  announceStatus?: boolean;
  label?: string;
  pendingLabel?: string;
  successLabel?: string;
  retryLabel?: string;
  color?: string;
  background?: string;
  successColor?: string;
  errorColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  foldDuration?: number;
  flightDuration?: number;
  resetDelay?: number;
  disabled?: boolean;
  className?: string;
}

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const folds = [
  [
    'M4 12 Q2 11 4 10.4 L26 3.8 Q29 3 28 6 L21 28 Q20.4 30 19.3 28 L14 18 Q13.8 17.5 13.2 17.2 Z',
    'M4 11 Q2 10 4 10 L28 9 Q30 9 28 11 L9 23 Q7 24 8 22 L12 16 Q12.5 15 11 14.5 Z',
    'M4 9 Q2 7 5 7.4 L29 11 Q31 11.4 29 13 L9 27 Q7 28 8 26 L11 16 Q11.2 15.4 10.5 15 Z',
  ],
  ['M14 18 L27.5 4.5', 'M12 15 L28 10', 'M11 15.5 L29 12'],
  ['M14 18 L14 18 L14 18', 'M12 15 L9 22 L15 18', 'M11 15.5 L16 22 L17 14.5'],
];

export default function FoldSend({
  onSend,
  onSuccess,
  onError,
  type = 'button',
  triggerCount = 0,
  externalOutcome,
  announceStatus = true,
  label = 'Send message',
  pendingLabel = 'Sending',
  successLabel = 'Sent',
  retryLabel = 'Try again',
  background = '#2563EB',
  color = '#FFFFFF',
  successColor = '#86EFAC',
  errorColor = '#FCA5A5',
  width = 236,
  height = 50,
  radius = 12,
  foldDuration = 480,
  flightDuration = 570,
  resetDelay = 1900,
  disabled = false,
  className = '',
}: FoldSendProps) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<FoldSendStage>('ready');
  const lock = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const version = useRef(0);
  const lastTriggerRef = useRef(triggerCount);
  const outcomeRef = useRef<'pending' | 'sent' | 'failed'>('pending');
  const settleRef = useRef<(() => void) | null>(null);

  useEffect(
    () => () => {
      version.current++;
      clearTimeout(timer.current);
    },
    []
  );

  const pending = stage === 'fold' || stage === 'wait' || stage === 'fly';
  const done = stage === 'done';
  const failed = stage === 'error';
  const flying = stage === 'fly';
  const text = done ? successLabel : failed ? retryLabel : pending ? pendingLabel : label;
  const fold = reduce ? 0 : Math.max(0, foldDuration);
  const flight = reduce ? 0 : Math.max(0, flightDuration);

  const runSequence = (controlled: boolean) => {
    if (disabled || lock.current) return;
    lock.current = true;
    const token = ++version.current;
    const active = () => token === version.current;
    const later = (ms: number, fn: () => void) => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        if (active()) fn();
      }, ms);
    };
    const finish = () => {
      setStage('done');
      later(Math.max(0, resetDelay), () => {
        setStage('ready');
        lock.current = false;
      });
      onSuccess?.();
    };

    let folded = false;
    let error: unknown;
    outcomeRef.current = 'pending';

    const settle = () => {
      if (!active() || !folded) return;
      const result = outcomeRef.current;
      if (result === 'pending') {
        setStage('wait');
        return;
      }
      if (result === 'failed') {
        lock.current = false;
        setStage('error');
        onError?.(error);
        return;
      }
      if (!flight) {
        finish();
        return;
      }
      setStage('fly');
      later(flight, finish);
    };

    settleRef.current = settle;
    setStage('fold');
    later(fold, () => {
      folded = true;
      settle();
    });

    if (!controlled) {
      Promise.resolve()
        .then(() => {
          if (active()) return onSend?.();
        })
        .then(
          () => {
            outcomeRef.current = 'sent';
            settle();
          },
          (reason) => {
            error = reason;
            outcomeRef.current = 'failed';
            settle();
          }
        );
    }
  };

  useEffect(() => {
    if (triggerCount > lastTriggerRef.current) {
      lastTriggerRef.current = triggerCount;
      runSequence(true);
    }
  }, [triggerCount]);

  useEffect(() => {
    if (!externalOutcome || !lock.current) return;
    outcomeRef.current = externalOutcome;
    settleRef.current?.();
  }, [externalOutcome]);

  const handleClick = () => {
    if (type === 'submit') return;
    runSequence(false);
  };

  const glyph = Math.round(height * 0.44);
  const weight = reduce ? 0 : Math.min(fold / 1000, 0.32);
  const collapseDelay = pending ? weight * 0.22 : 0;
  const waiting = stage === 'wait' && !reduce;
  const travel = Math.min(width * 0.72, height * 2.25);

  return (
    <motion.button
      type={type}
      className={`fold-send-btn relative inline-flex max-w-full box-border items-center justify-center border-0 bg-transparent px-3 [outline-offset:3px] appearance-none [font-family:inherit] font-semibold leading-none tracking-[-0.01em] select-none [touch-action:manipulation] isolate focus-visible:outline-2 focus-visible:outline-primary${className ? ` ${className}` : ''}`}
      data-state={stage}
      disabled={disabled || pending}
      aria-label={failed ? `Send failed. ${retryLabel}` : text}
      aria-disabled={disabled || pending || done}
      aria-busy={pending}
      onClick={handleClick}
      style={
        {
          color,
          width,
          height,
          borderRadius: Math.min(height / 2, radius),
          fontSize: Math.min(16, Math.max(13, height * 0.285)),
          cursor: disabled ? 'not-allowed' : pending ? 'progress' : done ? 'default' : 'pointer',
          opacity: disabled ? 0.55 : 1,
        } as CSSProperties
      }
      initial={false}
      whileTap={disabled || pending || done || reduce ? undefined : { scale: 0.965 }}
      transition={{ scale: { type: 'spring', stiffness: 520, damping: 27 } }}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute h-full max-w-full border border-blue-soft/45 shadow-[0_12px_26px_-14px_rgba(37,99,235,0.65),inset_0_1px_0_rgba(255,255,255,0.34)]"
        style={{ background }}
        initial={false}
        animate={{
          width: pending
            ? height + 12
            : done
              ? Math.min(width, Math.max(148, height + 36 + successLabel.length * height * 0.165))
              : width,
          borderRadius: pending ? Math.min(height / 2, radius + 4) : Math.min(height / 2, radius),
        }}
        transition={{ duration: weight, ease, delay: collapseDelay }}
      />
      <span
        className="pointer-events-none relative flex min-w-0 max-w-full items-center justify-center"
        aria-hidden="true"
      >
        <span
          className="relative grid shrink-0 place-items-center [perspective:160px]"
          style={{ width: glyph, height: glyph }}
        >
          {failed || done ? (
            <motion.svg
              key="status"
              className="block h-full w-full overflow-visible"
              viewBox="0 0 32 32"
              fill="none"
              stroke={failed ? errorColor : successColor}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.6"
              initial={reduce ? false : { scale: 0.65, rotate: failed ? -120 : -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: weight, ease }}
            >
              {failed ? (
                <path d="M5 11 A12 12 0 1 1 5 21 M5 4 V12 H13" />
              ) : (
                <motion.path
                  d="M5.5 16 L12.5 23 L26.5 9"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: weight, ease }}
                />
              )}
            </motion.svg>
          ) : (
            <>
              {flying && !reduce && (
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 block h-full w-full overflow-visible"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                >
                  {[0, 1].map((i) => (
                    <motion.path
                      key={i}
                      d={i ? 'M2 23 Q45 22 103 -42' : 'M-6 17 Q55 14 148 -114'}
                      initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                      animate={{
                        pathLength: [0, 0.16, 0.28, 0],
                        pathOffset: [0, 0, 0.24, 0.98],
                        opacity: [0, 0.5, 0.36, 0],
                      }}
                      transition={{ duration: flight / 1000, times: [0, 0.4, 0.7, 1], ease: 'easeIn' }}
                      strokeWidth={i ? 1.5 : 2}
                    />
                  ))}
                </svg>
              )}
              <motion.span
                key="plane"
                className="absolute inset-0 block [transform-style:preserve-3d]"
                initial={reduce ? false : { scale: 0.86, opacity: 0 }}
                animate={
                  flying && !reduce
                    ? {
                        x: [0, -6, travel * 0.15, travel * 0.57, travel],
                        y: [0, 2, -height * 0.1, -height * 0.76, -height * 2.2],
                        rotate: [0, 6, -6, -23, -43],
                        rotateX: [0, 23, 4, -24, -55],
                        scale: [1, 0.94, 1.1, 0.94, 0.55],
                        opacity: [1, 1, 1, 0.92, 0],
                      }
                    : waiting
                      ? { y: [0, -2, 0], rotate: [0, -4, 0] }
                      : { scale: 1, opacity: 1, x: 0, y: 0, rotate: 0, rotateX: 0 }
                }
                transition={
                  flying
                    ? { duration: flight / 1000, times: [0, 0.18, 0.46, 0.74, 1], ease: 'easeIn' }
                    : waiting
                      ? { duration: 1.15, ease: 'easeInOut', repeat: Infinity }
                      : { duration: reduce ? 0 : 0.18 }
                }
              >
                <motion.svg
                  className="block h-full w-full overflow-visible"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={
                    stage === 'fold' && !reduce
                      ? { scale: [1, 0.86, 1], rotate: [0, -16, 0], rotateX: [0, 58, -10, 0], rotateY: [0, 20, 0] }
                      : { scale: 1, rotate: 0, rotateX: 0, rotateY: 0 }
                  }
                  transition={{ duration: fold / 1000, ease: 'easeInOut' }}
                >
                  {folds.map(([start, mid, end], i) => (
                    <motion.path
                      key={i}
                      initial={false}
                      fill="currentColor"
                      fillOpacity={i === 2 ? 0.29 : 0}
                      strokeWidth={i === 2 ? 1.45 : 2.15}
                      animate={{
                        d: stage === 'fold' && !reduce ? [start, mid, end] : pending ? end : start,
                        opacity: i === 2 ? (pending ? 0.85 : 0) : 1,
                      }}
                      transition={{ duration: stage === 'fold' ? fold / 1000 : 0, ease: 'easeInOut' }}
                    />
                  ))}
                </motion.svg>
              </motion.span>
            </>
          )}
        </span>
        <motion.span
          className="block min-w-0 overflow-hidden"
          initial={false}
          animate={{
            width: pending ? 0 : 'auto',
            opacity: pending ? 0 : 1,
            x: pending ? -6 : 0,
            filter: pending && !reduce ? 'blur(3px)' : 'blur(0px)',
          }}
          transition={{
            duration: weight,
            ease,
            width: { duration: weight, ease, delay: collapseDelay },
            opacity: { duration: weight * (pending ? 0.22 : 0.58), delay: pending ? 0 : weight * 0.35 },
          }}
        >
          <motion.span
            className="block overflow-hidden text-ellipsis whitespace-nowrap pl-[9px] leading-[1.4]"
            style={{ width: 'max-content', maxWidth: Math.max(0, width - glyph - 24) }}
            key={done || failed ? text : label}
            initial={reduce || pending ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: weight * 0.8, ease }}
          >
            {done || failed ? text : label}
          </motion.span>
        </motion.span>
      </span>
      {announceStatus && (
        <span className="absolute h-[1px] w-[1px] overflow-hidden whitespace-nowrap [clip-path:inset(50%)]" role="status">
          {pending ? pendingLabel : done ? successLabel : failed ? 'Send failed' : ''}
        </span>
      )}
    </motion.button>
  );
}
