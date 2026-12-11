import { useEffect, useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Sparkles } from 'lucide-react';

interface IntroOverlayProps {
  visible: boolean;
  onOpenSurprise: (originX: number, originY: number) => void;
}

/**
 * Magical Full-Screen Intro / Loading Screen:
 * - Glowing crescent moon smoothly filling into a 100% Full Moon (0% -> 100%)
 * - Soft dreamy text: "Loading Purnima's 18th Magic... ✨"
 * - Once complete, reveals glowing pulsing CTA: "Tap to Open Your Surprise 🎁✨"
 */
export function IntroOverlay({ visible, onOpenSurprise }: IntroOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!visible) return;
    let rafId = 0;
    const duration = 2200; // smooth 2.2s lunar illumination fill
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out for dreamy settling
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible]);

  const handleOpen = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onOpenSurprise(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  // Shadow circle slides from right-center (thin crescent at 0%) completely off the moon (100% Full Moon)
  // Radius = 60, Center = (80, 80). At progress=0: cx=94 (sliver crescent visible on left). At progress=100: cx=215 (100% illuminated).
  const shadowCx = 94 + (progress / 100) * 124;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center overflow-hidden"
          style={{
            background:
              'linear-gradient(155deg, #FFF0F5 0%, #FDE2E4 34%, #FAD2E1 68%, #E2D1F9 100%)',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Opening Purnima's 18th Birthday Surprise"
        >
          {/* Soft ambient pearl & rose-gold halo */}
          <div
            aria-hidden="true"
            className="animate-moon-breathe pointer-events-none absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.92) 0%, rgba(250, 210, 225, 0.45) 45%, transparent 72%)',
            }}
          />

          {/* Animated Crescent-to-Full-Moon SVG */}
          <div className="relative mb-7 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute w-44 h-44 rounded-full transition-opacity duration-500"
              style={{
                opacity: 0.35 + (progress / 100) * 0.65,
                boxShadow:
                  '0 0 56px 14px rgba(255, 255, 255, 0.95), 0 0 88px 24px rgba(232, 162, 188, 0.45)',
              }}
            />

            <svg
              viewBox="0 0 160 160"
              className="relative w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_12px_28px_rgba(164,86,125,0.22)]"
              role="img"
              aria-label={`Moon illumination ${progress} percent`}
            >
              <defs>
                <radialGradient id="introPearlMoon" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="48%" stopColor="#FFF7F2" />
                  <stop offset="82%" stopColor="#F8DDE6" />
                  <stop offset="100%" stopColor="#E6C7DF" />
                </radialGradient>
                <mask id="moonPhaseMask">
                  <rect width="160" height="160" fill="black" />
                  <circle cx="80" cy="80" r="60" fill="white" />
                  <circle cx={shadowCx} cy="78" r="59" fill="black" />
                </mask>
              </defs>

              {/* Soft lavender-blush unlit lunar silhouette */}
              <circle
                cx="80"
                cy="80"
                r="60"
                fill="rgba(203, 158, 192, 0.22)"
                stroke="rgba(255, 255, 255, 0.72)"
                strokeWidth="1.5"
              />

              {/* Illuminated Pearlescent Moon Layer */}
              <g mask="url(#moonPhaseMask)">
                <circle cx="80" cy="80" r="60" fill="url(#introPearlMoon)" />
                {/* Delicate pearlescent craters */}
                <circle cx="58" cy="64" r="11" fill="rgba(218, 174, 196, 0.24)" />
                <circle cx="96" cy="58" r="8" fill="rgba(218, 174, 196, 0.2)" />
                <circle cx="88" cy="96" r="13" fill="rgba(205, 165, 200, 0.22)" />
                <circle cx="62" cy="100" r="6" fill="rgba(218, 174, 196, 0.18)" />
              </g>
            </svg>
          </div>

          {/* Lunar Illumination Percentage & Loading Copy */}
          <div className="relative max-w-sm w-full flex flex-col items-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8A4D79] tabular-nums mb-2">
              {progress < 100
                ? `FULL MOON ILLUMINATION · ${progress}%`
                : '100% FULL MOON · PURNIMA'}
            </p>

            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#351431] leading-snug text-balance mb-6">
              {ready
                ? 'Your 18th Birthday Magic is Ready ✨'
                : "Loading Purnima's 18th Magic... ✨"}
            </h1>

            {/* Smooth Progress Bar OR Glowing Pulsing Surprise Button */}
            <div className="min-h-[68px] flex items-center justify-center w-full">
              {!ready ? (
                <div className="w-56 sm:w-64 h-2 rounded-full bg-white/70 border border-white/90 overflow-hidden shadow-inner">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E08FA8] via-[#D89A6C] to-[#B689E0] origin-left transition-transform duration-100"
                    style={{ transform: `scaleX(${progress / 100})` }}
                  />
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {/* Soft pulsing pink-gold aura behind CTA */}
                  <div
                    aria-hidden="true"
                    className="animate-surprise-pulse absolute -inset-2 rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(226, 134, 168, 0.52) 0%, rgba(235, 189, 135, 0.25) 60%, transparent 78%)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleOpen}
                    className="btn-shimmer relative inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#9E356B] via-[#BA4C82] to-[#C87478] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B] whitespace-nowrap"
                    style={{
                      boxShadow:
                        '0 14px 32px -8px rgba(158, 53, 107, 0.5), 0 0 24px rgba(236, 180, 146, 0.45)',
                    }}
                  >
                    <Gift className="w-4 h-4 text-amber-100" />
                    <span>Tap to Open Your Surprise 🎁✨</span>
                  </button>
                </motion.div>
              )}
            </div>

            {ready && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="mt-3 text-xs text-[#7D4B72] inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C6866A]" />
                <span>Best experienced with sound on</span>
              </motion.p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
