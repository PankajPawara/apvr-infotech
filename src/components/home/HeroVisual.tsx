import { Fragment, useRef, useState, type CSSProperties } from 'react';
import CrystalizedBall from '../ui/CrystalizedBall';

const APVR_CRYSTAL_TONES: [string, string, string, string, string] = [
  '#1D4ED8', // Blue 700
  '#2563EB', // Royal Blue
  '#3B82F6', // Blue 500
  '#38BDF8', // Sky Cyan
  '#93C5FD', // Light Blue
];

/** Exact orb diameter fraction passed to CrystalizedBall (`size={ORB_SIZE}`). */
const ORB_SIZE = 0.84;
/** AI text container is strictly 15% smaller than the orb diameter (`0.85 * 0.84 = 71.4%`). */
const AI_BOX_PERCENT = `${(ORB_SIZE * 0.85 * 100).toFixed(1)}%`;

interface Shockwave {
  id: number;
}

interface SparkSpec {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  size: number;
  duration: string;
  delay: string;
  color: string;
}

/** Deterministic ambient electric sparkles emitted slowly around the "AI" edges (SSR-safe, zero hydration drift). */
const AMBIENT_SPARKS: readonly SparkSpec[] = [
  { id: 1, x: 22, y: 26, tx: -10, ty: -14, size: 1.9, duration: '4.4s', delay: '0s', color: '#FFFFFF' },
  { id: 2, x: 38, y: 17, tx: -2, ty: -16, size: 2.2, duration: '3.9s', delay: '0.8s', color: '#BAE6FD' },
  { id: 3, x: 54, y: 24, tx: 10, ty: -12, size: 1.7, duration: '4.8s', delay: '1.6s', color: '#38BDF8' },
  { id: 4, x: 14, y: 54, tx: -14, ty: -4, size: 1.8, duration: '4.2s', delay: '2.3s', color: '#E0F2FE' },
  { id: 5, x: 12, y: 78, tx: -11, ty: 10, size: 2.1, duration: '5.1s', delay: '0.4s', color: '#7DD3FC' },
  { id: 6, x: 32, y: 80, tx: -4, ty: 14, size: 1.6, duration: '4.6s', delay: '3.1s', color: '#FFFFFF' },
  { id: 7, x: 58, y: 81, tx: 7, ty: 12, size: 1.8, duration: '4.0s', delay: '1.2s', color: '#93C5FD' },
  { id: 8, x: 63, y: 58, tx: 10, ty: -2, size: 1.5, duration: '5.3s', delay: '2.7s', color: '#BAE6FD' },
  { id: 9, x: 75, y: 22, tx: -4, ty: -15, size: 2.0, duration: '4.5s', delay: '0.6s', color: '#FFFFFF' },
  { id: 10, x: 90, y: 28, tx: 12, ty: -11, size: 2.1, duration: '4.1s', delay: '1.9s', color: '#38BDF8' },
  { id: 11, x: 91, y: 50, tx: 14, ty: -1, size: 1.7, duration: '4.9s', delay: '2.9s', color: '#E0F2FE' },
  { id: 12, x: 90, y: 74, tx: 11, ty: 11, size: 2.0, duration: '4.3s', delay: '3.5s', color: '#7DD3FC' },
  { id: 13, x: 82, y: 83, tx: 3, ty: 14, size: 1.6, duration: '5.0s', delay: '1.4s', color: '#FFFFFF' },
  { id: 14, x: 46, y: 46, tx: 3, ty: -11, size: 1.5, duration: '4.7s', delay: '2.1s', color: '#BAE6FD' },
];

/** Electric micro-arcs tracing tightly around the outer edges of "A" and "I". */
const ELECTRIC_ARCS = [
  { d: 'M14 70 L20 55 L17 51 L25 35 L29 31', delay: '0s', duration: '3.4s' },
  { d: 'M32 18 L39 14 L44 19 L50 28 L48 33 L56 46', delay: '1.1s', duration: '4.1s' },
  { d: 'M74 30 L71 39 L75 46 L72 60 L75 69', delay: '0.6s', duration: '3.8s' },
  { d: 'M89 24 L94 34 L91 41 L95 54 L90 66 L93 74', delay: '1.8s', duration: '3.6s' },
] as const;

export default function HeroVisual() {
  const [waves, setWaves] = useState<Shockwave[]>([]);
  const [surgeKey, setSurgeKey] = useState(0);
  const nextWaveId = useRef(1);

  const triggerShockwave = () => {
    const id = nextWaveId.current++;
    setSurgeKey(id);
    setWaves((prev) => [...prev.slice(-3), { id }]);
  };

  const removeWave = (id: number) => {
    setWaves((prev) => prev.filter((wave) => wave.id !== id));
  };

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px] items-center justify-center">
      {/* Layer 0: Subtle deep-blue radial halo behind the orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%] rounded-full z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, rgba(56, 189, 248, 0.14) 42%, rgba(11, 31, 58, 0) 72%)',
        }}
      />

      {/* Layer 1: Mathematically centered plain solid "AI" core with gradient glow, arcs & slow sparkles (zero hover effect) */}
      <button
        type="button"
        onClick={triggerShockwave}
        aria-label="AI core — click to emit light shockwave"
        style={{ width: AI_BOX_PERCENT, height: AI_BOX_PERCENT }}
        className="absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* Gradient bloom glow strictly behind the plain solid "AI" text */}
        <span
          aria-hidden="true"
          key={`aura-${surgeKey}`}
          className={`ai-gradient-aura pointer-events-none absolute inset-[-12%] rounded-full ${
            surgeKey > 0 ? 'ai-gradient-aura--surge' : ''
          }`}
        />

        <svg
          key={surgeKey}
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className={`relative h-full w-full overflow-visible ${
            surgeKey > 0 ? 'ai-electric-core ai-electric-core--surge' : 'ai-electric-core'
          }`}
        >
          <defs>
            {/* Gradient is applied ONLY to the glow layers behind the text — never to the text itself */}
            <linearGradient id="apvr-ai-glow-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="35%" stopColor="#38BDF8" />
              <stop offset="70%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <filter id="apvr-ai-glow-wide" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="7.5" result="blur" />
            </filter>
            <filter id="apvr-ai-glow-tight" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
            </filter>
          </defs>

          {/* Back wide & tight gradient glow silhouettes behind plain "AI" text */}
          <g fill="url(#apvr-ai-glow-gradient)" fillRule="evenodd" filter="url(#apvr-ai-glow-wide)" opacity="0.9">
            <path d="M9 82L31 18H45L67 82H52L47.5 69H28.5L24 82H9ZM38 36L31.2 57H44.8L38 36Z" />
            <rect x="76" y="18" width="15" height="64" rx="1.5" />
          </g>
          <g fill="url(#apvr-ai-glow-gradient)" fillRule="evenodd" filter="url(#apvr-ai-glow-tight)" opacity="0.95">
            <path d="M9 82L31 18H45L67 82H52L47.5 69H28.5L24 82H9ZM38 36L31.2 57H44.8L38 36Z" />
            <rect x="76" y="18" width="15" height="64" rx="1.5" />
          </g>

          {/* Plain solid-color bold "AI" letters centered mathematically at (50, 50) */}
          <g
            fill="#F0F9FF"
            fillRule="evenodd"
            className={surgeKey > 0 ? 'ai-solid-text ai-solid-text--surge' : 'ai-solid-text'}
          >
            <path d="M9 82L31 18H45L67 82H52L47.5 69H28.5L24 82H9ZM38 36L31.2 57H44.8L38 36Z" />
            <rect x="76" y="18" width="15" height="64" rx="1.5" />
          </g>

          {/* Subtle intermittent electric arcs hugging the outer contour */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {ELECTRIC_ARCS.map((arc, i) => (
              <path
                key={i}
                d={arc.d}
                stroke={i % 2 === 0 ? '#E0F2FE' : '#38BDF8'}
                strokeWidth={i % 2 === 0 ? '0.9' : '1.1'}
                className="ai-electric-arc"
                style={{
                  animationDuration: arc.duration,
                  animationDelay: arc.delay,
                }}
              />
            ))}
          </g>

          {/* Slowly emitted small sparkles drifting outward around the text */}
          <g>
            {AMBIENT_SPARKS.map((spark) => (
              <circle
                key={spark.id}
                cx={spark.x}
                cy={spark.y}
                r={spark.size}
                fill={spark.color}
                className="ai-spark"
                style={
                  {
                    '--spark-tx': `${spark.tx}px`,
                    '--spark-ty': `${spark.ty}px`,
                    animationDuration: spark.duration,
                    animationDelay: spark.delay,
                  } as CSSProperties
                }
              />
            ))}
          </g>
        </svg>
      </button>

      {/* Layer 2: Translucent WebGL2 CrystalizedBall swirls IN FRONT of the AI text (pointer-events pass through to button) */}
      <div
        role="img"
        aria-label="Interactive crystalline blue sphere representing APVR Infotech data, AI, and digital engineering"
        className="pointer-events-none absolute inset-0 z-20"
      >
        <CrystalizedBall
          preset="abyss"
          color="#2563EB"
          customTones={APVR_CRYSTAL_TONES}
          theme="dark"
          size={ORB_SIZE}
          strands={4}
          crackle={0.42}
          flares={0.34}
          glow={0.78}
          sparks={0.3}
          particleCount={3800}
          fill={0.68}
          motion="orbit"
          particleShape="round"
          depth={0.78}
          sway={0.55}
          twinkle={0.42}
          haze={0.44}
          speed={0.42}
          dustSpeed={0.52}
          interactive={true}
          hoverStrength={0.55}
          intro={true}
        />
      </div>

      {/* Layer 3: Expanding light shockwave rings centered at exact (50%, 50%) losing glow over distance */}
      {waves.length > 0 && (
        <div className="pointer-events-none absolute inset-0 z-30 overflow-visible" aria-hidden="true">
          {waves.map((wave) => (
            <Fragment key={wave.id}>
              <span className="ai-shockwave-flash" />
              <span className="ai-shockwave-ring" />
              <span
                className="ai-shockwave-ring--outer"
                onAnimationEnd={() => removeWave(wave.id)}
              />
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
