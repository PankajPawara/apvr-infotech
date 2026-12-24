import ParticleRays from '../ui/ParticleRays';

export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Static deep navy / royal blue / sky cyan fallback (also shown on mobile & reduced motion) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 72% 46%, rgba(37, 99, 235, 0.34) 0%, rgba(29, 78, 216, 0.18) 38%, rgba(11, 31, 58, 0) 72%), radial-gradient(ellipse 52% 46% at 58% 12%, rgba(56, 189, 248, 0.22) 0%, rgba(11, 31, 58, 0) 68%), linear-gradient(135deg, #071427 0%, #0B1F3A 52%, #0F2952 100%)',
        }}
      />

      {/* React Bits Particle Rays background (WebGL2, skips mobile & reduced motion) */}
      <ParticleRays
        color="#2563EB"
        particleColor="#38BDF8"
        intensity={0.78}
        spread={1.15}
        length={1.12}
        originX={0.68}
        angle={-8}
        rayCount={10}
        particleCount={3600}
        particleSize={1.05}
        speed={0.58}
        sparkle={0.6}
        hoverRadius={0.15}
        rippleStrength={0.55}
        rippleSpeed={0.9}
        intro={true}
        introDuration={1.4}
        lightMode={false}
        className="absolute inset-0"
      />

      {/* Left-side readability scrim keeping hero headline & body copy crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7, 20, 39, 0.78) 0%, rgba(11, 31, 58, 0.48) 48%, rgba(11, 31, 58, 0.14) 100%)',
        }}
      />
    </div>
  );
}
