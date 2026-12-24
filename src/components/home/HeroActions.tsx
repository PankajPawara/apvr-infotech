import { HiOutlineArrowRight, HiOutlineSquare3Stack3D } from 'react-icons/hi2';
import { heroData } from '../../data/home';
import Magnet from '../ui/Magnet';
import SpecularButton from '../ui/SpecularButton';

export default function HeroActions() {
  return (
    <div className="hero-enter-cta flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
      <Magnet
        padding={72}
        magnetStrength={6}
        maxOffset={9}
        spring={{ stiffness: 150, damping: 18, mass: 1 }}
        wrapperClassName="w-full sm:w-auto"
        innerClassName="w-full sm:w-auto"
      >
        <SpecularButton
          href={heroData.primaryCta.href}
          size="md"
          radius={10}
          tint="#2563EB"
          tintOpacity={0.95}
          textColor="#FFFFFF"
          lineColor="#BAE6FD"
          baseColor="#1D4ED8"
          intensity={0.92}
          idleIntensity={0.34}
          glow={0.7}
          thickness={1.25}
          proximity={210}
          className="w-full sm:w-auto"
        >
          <span>{heroData.primaryCta.label}</span>
          <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
        </SpecularButton>
      </Magnet>

      <Magnet
        padding={72}
        magnetStrength={6}
        maxOffset={9}
        spring={{ stiffness: 150, damping: 18, mass: 1 }}
        wrapperClassName="w-full sm:w-auto"
        innerClassName="w-full sm:w-auto"
      >
        <a
          href={heroData.secondaryCta.href}
          className="animated-btn inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] border border-blue-soft/45 bg-white/10 px-6 py-3.5 text-sm font-semibold leading-none text-white hover:border-accent hover:bg-white/18"
        >
          <HiOutlineSquare3Stack3D className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>{heroData.secondaryCta.label}</span>
        </a>
      </Magnet>
    </div>
  );
}
