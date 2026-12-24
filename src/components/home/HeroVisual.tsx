import CrystalizedBall from '../ui/CrystalizedBall';

const APVR_CRYSTAL_TONES: [string, string, string, string, string] = [
  '#1D4ED8', // Blue 700
  '#2563EB', // Royal Blue
  '#3B82F6', // Blue 500
  '#38BDF8', // Sky Cyan
  '#93C5FD', // Light Blue
];

export default function HeroVisual() {
  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px] items-center justify-center"
      role="img"
      aria-label="Interactive crystalline blue sphere representing APVR Infotech data, AI, and digital engineering"
    >
      {/* Subtle static deep-blue halo so the orb reads seamlessly against Particle Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.24) 0%, rgba(56, 189, 248, 0.12) 42%, rgba(11, 31, 58, 0) 72%)',
        }}
      />
      <CrystalizedBall
        preset="abyss"
        color="#2563EB"
        customTones={APVR_CRYSTAL_TONES}
        theme="dark"
        size={0.84}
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
  );
}
