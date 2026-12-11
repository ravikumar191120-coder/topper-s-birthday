import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface HeroSectionProps {
  onCelebrate: (originX: number, originY: number) => void;
}

const FULL_MOON_IMAGE = '/src/assets/images/purnima_full_moon_1796993129537.jpg';

export function HeroSection({ onCelebrate }: HeroSectionProps) {
  const [moonLoaded, setMoonLoaded] = useState(true);

  const handleBeginClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    soundEngine.haptic(16);
    soundEngine.playCelebrationBurst();
    onCelebrate(cx, cy);

    const target = document.getElementById('tulip-garden');
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 220);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100dvh-56px)] flex flex-col items-center justify-center px-5 pt-8 pb-16 sm:px-8"
    >
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Soft Glowing Pearlescent Full Moon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8 sm:mb-10 flex items-center justify-center"
        >
          {/* Outer pearlescent & blush aura */}
          <div
            aria-hidden="true"
            className="animate-moon-breathe absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.96) 0%, rgba(253, 218, 232, 0.56) 44%, rgba(226, 209, 249, 0) 74%)',
            }}
          />
          {/* Subtle Concentric Pearlescent Lunar Ripple Ring */}
          <div
            aria-hidden="true"
            className="animate-lunar-ripple absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-white/75 pointer-events-none"
          />

          {/* Secondary crisp pearl & rose-gold halo */}
          <div
            aria-hidden="true"
            className="absolute w-46 h-46 sm:w-58 sm:h-58 rounded-full pointer-events-none"
            style={{
              boxShadow:
                '0 0 46px 16px rgba(255, 255, 255, 0.94), 0 0 84px 24px rgba(235, 173, 198, 0.45)',
            }}
          />

          {/* Circular Pearlescent Full Moon Sphere */}
          <div
            className="animate-gentle-float relative w-44 h-44 sm:w-56 sm:h-56 rounded-full overflow-hidden flex items-center justify-center border-2 border-white/85"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #FFF7F4 55%, #F4DCE6 100%)',
              boxShadow:
                '0 18px 42px -12px rgba(154, 77, 121, 0.25), inset 0 0 24px rgba(255, 250, 252, 0.85)',
            }}
          >
            {moonLoaded ? (
              <>
                <img
                  src={FULL_MOON_IMAGE}
                  alt="Luminous pearlescent 100% Full Moon shining for Purnima's 18th birthday"
                  referrerPolicy="no-referrer"
                  onError={() => setMoonLoaded(false)}
                  className="w-full h-full object-cover scale-[1.4] brightness-[1.16] contrast-[0.84] saturate-[0.75] opacity-90 select-none pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 240, 245, 0.22) 55%, rgba(236, 198, 224, 0.35) 100%)',
                    boxShadow: 'inset 0 0 22px 6px rgba(255, 255, 255, 0.8)',
                  }}
                />
              </>
            ) : (
              <div
                className="w-full h-full rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 34% 30%, #ffffff 0%, #fff4f8 50%, #f1d4e6 88%, #e2c4e8 100%)',
                }}
              />
            )}
          </div>
        </motion.div>

        {/* Clean, Spacious Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#351431] leading-[1.12] max-w-2xl text-balance mb-4"
          style={{
            textShadow: '0 2px 24px rgba(255, 255, 255, 0.8)',
          }}
        >
          Happy 18th Birthday,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9E356B] via-[#C25484] to-[#B87359]">
            Purnima
          </span>{' '}
          <span className="inline-block" style={{ WebkitTextFillColor: 'initial' }}>
            ✨
          </span>
        </motion.h1>

        {/* Clean, Uncluttered Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="text-sm sm:text-base text-[#66365E] leading-relaxed max-w-lg text-balance mb-9"
        >
          On 12 Dec 2008, the sky had a 100% Full Moon (Purnima) — and then you arrived. Future Doctor (NEET 2027) · Certified Topper.
        </motion.p>

        {/* Airy Primary CTA with Rose-Gold Shimmer Sweep */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38 }}
        >
          <button
            type="button"
            onClick={handleBeginClick}
            className="btn-shimmer group relative inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#9E356B] via-[#BA4C82] to-[#C87478] hover:brightness-105 active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B] whitespace-nowrap"
            style={{
              boxShadow:
                '0 14px 30px -8px rgba(158, 53, 107, 0.48), 0 0 24px -4px rgba(235, 178, 152, 0.5)',
            }}
          >
            <Sparkles className="w-4 h-4 text-amber-100 transition-transform duration-200 group-hover:rotate-12" />
            <span>Begin the Celebration</span>
            <ChevronDown className="w-4 h-4 text-rose-100 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
