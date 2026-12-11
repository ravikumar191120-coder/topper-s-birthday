import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface BirthdayCakeSectionProps {
  onCelebrate: (originX: number, originY: number, count?: number) => void;
}

export function BirthdayCakeSection({ onCelebrate }: BirthdayCakeSectionProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showSmoke, setShowSmoke] = useState(false);

  const blowCandles = (e: MouseEvent<HTMLElement>) => {
    if (!candlesLit) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = Math.max(120, rect.top + 80);

    setCandlesLit(false);
    setShowSmoke(true);
    soundEngine.haptic(24);
    soundEngine.playBirthdayChime();
    onCelebrate(cx, cy, 76);

    setTimeout(() => setShowSmoke(false), 1700);
  };

  const relightCandles = () => {
    setCandlesLit(true);
    setShowSmoke(false);
    soundEngine.haptic(10);
    soundEngine.playFlipTone();
  };

  return (
    <section
      id="birthday-cake"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="pastel-glass rounded-3xl px-5 py-8 sm:px-10 sm:py-11 text-center relative overflow-hidden"
        >
          {/* Warm champagne candlelight aura behind the cake when lit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full transition-opacity duration-700"
            style={{
              opacity: candlesLit ? 0.9 : 0.25,
              background:
                'radial-gradient(circle, rgba(254, 224, 152, 0.45) 0%, rgba(248, 191, 214, 0.25) 48%, transparent 74%)',
            }}
          />

          <p className="relative text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#A24B74] mb-2">
            Make an 18th Birthday Wish
          </p>
          <h2 className="relative font-display text-3xl sm:text-4xl font-semibold text-[#351431] text-balance mb-2">
            Blow Out the &ldquo;18&rdquo; Candles
          </h2>
          <p className="relative text-sm text-[#66365E] max-w-md mx-auto mb-6">
            {candlesLit
              ? 'Close your eyes, wish for NEET 2027 & everything your heart wants, then tap the flames or button below.'
              : 'Wish locked under the Pearl Full Moon! May 18 bring you endless joy, peace, and your dream white coat.'}
          </p>

          {/* Interactive Pastel Strawberry-Blush & Rose-Gold SVG Cake */}
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[330px] pt-2 pb-4 select-none">
            {/* Generous Clickable Flame Hit Zone */}
            {candlesLit && (
              <button
                type="button"
                onClick={blowCandles}
                aria-label="Tap flames to blow out the 18 birthday candles"
                className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-44 h-24 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E356B]"
              />
            )}

            <svg
              viewBox="0 0 320 260"
              className="w-full h-auto drop-shadow-[0_18px_28px_rgba(148,72,115,0.2)]"
              role="img"
              aria-label="Pastel blush and pearl 18th birthday cake with glowing 1 and 8 numeral candles"
            >
              <defs>
                <linearGradient id="cakeTierTop" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F8BBD0" />
                  <stop offset="100%" stopColor="#E48CAE" />
                </linearGradient>
                <linearGradient id="cakeTierBottom" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E9C7F2" />
                  <stop offset="100%" stopColor="#C895DB" />
                </linearGradient>
                <linearGradient id="frostingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#FFF0F5" />
                </linearGradient>
                <linearGradient id="candleRoseGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F6C89F" />
                  <stop offset="52%" stopColor="#D68A6E" />
                  <stop offset="100%" stopColor="#B65B7A" />
                </linearGradient>
                <radialGradient id="flameOuter" cx="50%" cy="62%" r="55%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#FDE047" />
                  <stop offset="76%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#EED6E2" />
                  <stop offset="50%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EED6E2" />
                </linearGradient>
              </defs>

              {/* Soft rose plate shadow */}
              <ellipse cx="160" cy="236" rx="126" ry="15" fill="rgba(148, 72, 115, 0.16)" />
              {/* Pearl Cake Plate */}
              <ellipse cx="160" cy="228" rx="118" ry="14" fill="url(#plateGrad)" stroke="#EBC6D8" strokeWidth="1" />
              <ellipse cx="160" cy="225" rx="104" ry="10" fill="#D495B7" opacity="0.16" />

              {/* Bottom Cake Tier (Warm Lavender) */}
              <rect x="64" y="164" width="192" height="62" rx="16" fill="url(#cakeTierBottom)" />
              {/* Rose-Gold Satin Ribbon */}
              <rect x="64" y="196" width="192" height="10" fill="#FFF7EC" opacity="0.45" />
              {/* Pearl Icing Dots along base */}
              {[80, 100, 120, 140, 160, 180, 200, 220, 240].map((cx) => (
                <circle key={cx} cx={cx} cy="222" r="4.2" fill="#FFFFFF" opacity="0.95" />
              ))}

              {/* Bottom Pearl Frosting Drip */}
              <path
                d="M64 172 Q64 158 80 158 L240 158 Q256 158 256 172 L256 178 Q246 188 236 177 Q224 192 212 178 Q198 190 186 176 Q172 193 160 179 Q146 192 134 177 Q120 190 108 178 Q94 191 82 177 Q72 186 64 178 Z"
                fill="url(#frostingGrad)"
              />

              {/* Top Cake Tier (Blush Rose) */}
              <rect x="96" y="106" width="128" height="56" rx="14" fill="url(#cakeTierTop)" />
              {/* Top Pearl Frosting Drip */}
              <path
                d="M96 114 Q96 102 110 102 L210 102 Q224 102 224 114 L224 120 Q215 130 206 119 Q195 134 184 120 Q173 132 160 121 Q147 134 136 120 Q125 132 114 119 Q104 128 96 120 Z"
                fill="url(#frostingGrad)"
              />

              {/* Decorative Pearl Crescent & Gold Sprinkles */}
              <circle cx="160" cy="142" r="7" fill="#FFFDF8" opacity="0.95" />
              <circle cx="163" cy="140" r="6" fill="#EB9AB9" />
              <circle cx="122" cy="144" r="2.5" fill="#FFFDF8" />
              <circle cx="198" cy="144" r="2.5" fill="#FFFDF8" />
              <circle cx="110" cy="186" r="2.8" fill="#FFF5E6" />
              <circle cx="160" cy="189" r="3.2" fill="#FFF5E6" />
              <circle cx="210" cy="186" r="2.8" fill="#FFF5E6" />

              {/* Candle Wicks */}
              <line x1="136" y1="53" x2="136" y2="62" stroke="#9B6C82" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="184" y1="53" x2="184" y2="62" stroke="#9B6C82" strokeWidth="2.4" strokeLinecap="round" />

              {/* Sculptural "1" Candle */}
              <text
                x="136"
                y="102"
                textAnchor="middle"
                fill="url(#candleRoseGold)"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                fontFamily="Fraunces, Georgia, serif"
                fontWeight="700"
                fontSize="50"
              >
                1
              </text>

              {/* Sculptural "8" Candle */}
              <text
                x="184"
                y="102"
                textAnchor="middle"
                fill="url(#candleRoseGold)"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                fontFamily="Fraunces, Georgia, serif"
                fontWeight="700"
                fontSize="50"
              >
                8
              </text>

              {/* Lit Flames */}
              {candlesLit && (
                <g>
                  <g className="animate-flame" style={{ transformOrigin: '136px 52px' }}>
                    <circle cx="136" cy="40" r="20" fill="rgba(253, 212, 118, 0.34)" />
                    <path
                      d="M136 22 C145 34, 146 47, 136 53 C126 47, 127 34, 136 22 Z"
                      fill="url(#flameOuter)"
                    />
                    <path
                      d="M136 33 C140 40, 140 48, 136 51 C132 48, 132 40, 136 33 Z"
                      fill="#ffffff"
                    />
                  </g>
                  <g
                    className="animate-flame"
                    style={{ transformOrigin: '184px 52px', animationDelay: '0.28s' }}
                  >
                    <circle cx="184" cy="40" r="20" fill="rgba(253, 212, 118, 0.34)" />
                    <path
                      d="M184 22 C193 34, 194 47, 184 53 C174 47, 175 34, 184 22 Z"
                      fill="url(#flameOuter)"
                    />
                    <path
                      d="M184 33 C188 40, 188 48, 184 51 C180 48, 180 40, 184 33 Z"
                      fill="#ffffff"
                    />
                  </g>
                </g>
              )}

              {/* Rising Smoke Wisps after Blowing Out */}
              {showSmoke && (
                <g>
                  <path
                    className="animate-smoke"
                    d="M136 50 Q130 40 137 30 Q143 20 135 12"
                    fill="none"
                    stroke="rgba(138, 86, 122, 0.55)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    className="animate-smoke"
                    style={{ animationDelay: '0.12s' }}
                    d="M184 50 Q190 40 183 30 Q177 20 185 12"
                    fill="none"
                    stroke="rgba(138, 86, 122, 0.55)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              )}
            </svg>
          </div>

          {/* Interactive CTA */}
          <div className="relative mt-2 flex flex-col items-center gap-3">
            <AnimatePresence mode="wait">
              {candlesLit ? (
                <motion.button
                  key="blow"
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  onClick={blowCandles}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#9E356B] via-[#BA4C82] to-[#C87478] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B] whitespace-nowrap"
                  style={{
                    boxShadow: '0 12px 28px -8px rgba(158, 53, 107, 0.48)',
                  }}
                >
                  <Wind className="w-4 h-4 text-rose-100" />
                  <span>Make a Wish &amp; Blow Candles</span>
                </motion.button>
              ) : (
                <motion.div
                  key="blown"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#9A3A6A]">
                    <Sparkles className="w-4 h-4 text-[#C67B48]" />
                    <span>Happy 18th Birthday, Dr. Purnima in the making!</span>
                  </div>
                  <button
                    type="button"
                    onClick={relightCandles}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#5A244C] bg-white/80 border border-[#E5B8D0] hover:bg-white active:scale-[0.97] transition-all cursor-pointer shadow-sm whitespace-nowrap"
                  >
                    <Flame className="w-4 h-4 text-[#D27352]" />
                    <span>Relight Candles</span>
                    <RotateCcw className="w-3.5 h-3.5 opacity-75" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
