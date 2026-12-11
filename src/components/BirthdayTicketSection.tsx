import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Sparkles, Ticket } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface BirthdayTicketSectionProps {
  onCelebrate: (originX: number, originY: number, count?: number, emojis?: string[]) => void;
}

export function BirthdayTicketSection({ onCelebrate }: BirthdayTicketSectionProps) {
  const [stamped, setStamped] = useState(false);

  const handleStamp = (e: MouseEvent<HTMLButtonElement>) => {
    if (stamped) return;
    setStamped(true);
    soundEngine.haptic(24);
    soundEngine.playCelebrationBurst();

    const rect = e.currentTarget.getBoundingClientRect();
    onCelebrate(rect.left + rect.width / 2, rect.top + rect.height / 2, 56, [
      '🎟️',
      '✅',
      '🍕',
      '✨',
      '💖',
    ]);
  };

  return (
    <section
      id="birthday-pass"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl mx-auto"
      >
        {/* Pastel Boarding-Pass Style Official Ticket */}
        <div
          className="relative rounded-3xl overflow-hidden border border-white/95"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 241, 247, 0.9) 55%, rgba(242, 233, 253, 0.9) 100%)',
            boxShadow:
              '0 22px 48px -16px rgba(148, 72, 118, 0.24), 0 0 0 1px rgba(235, 186, 208, 0.6)',
          }}
        >
          {/* Decorative Left & Right Ticket Punch Notches */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#FADCE9] border border-[#E7BBD1]"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#E9D8F7] border border-[#DFC0E8]"
          />

          {/* Top Rose-Gold Header Strip */}
          <div className="px-6 py-3.5 sm:px-8 bg-gradient-to-r from-[#9E356B] via-[#BA4C82] to-[#C87478] text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Ticket className="w-4 h-4 text-amber-100 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide">
                Official 18th Birthday Pass 🎟️
              </span>
            </div>
            <span className="text-[11px] font-medium text-rose-100 tabular-nums shrink-0">
              VIP · 12 DEC 2026
            </span>
          </div>

          {/* Ticket Body */}
          <div className="relative px-6 py-6 sm:px-8 sm:py-7">
            {/* Slammed Glowing "CONFIRMED!" Stamp Seal */}
            <AnimatePresence>
              {stamped && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.9, rotate: -22 }}
                  animate={{ opacity: 1, scale: 1, rotate: -10 }}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 18,
                  }}
                  className="pointer-events-none absolute top-4 right-4 sm:top-5 sm:right-7 z-20 px-4 py-1.5 rounded-xl border-2 border-[#B83B6F] bg-white/90 text-[#A8275D] font-display font-bold text-sm sm:text-base tracking-widest uppercase select-none"
                  style={{
                    boxShadow:
                      '0 0 22px rgba(226, 134, 168, 0.55), inset 0 0 8px rgba(244, 184, 208, 0.45)',
                  }}
                >
                  CONFIRMED!
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-left mb-6">
              <div>
                <p className="text-[11px] font-medium text-[#8C5B82]">Pass Holder</p>
                <p className="font-display text-base sm:text-lg font-semibold text-[#351431]">
                  Purnima (Topper)
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#8C5B82]">Milestone</p>
                <p className="font-display text-base sm:text-lg font-semibold text-[#351431]">
                  Turning 18 ✨
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] font-medium text-[#8C5B82]">Pass Status</p>
                <p
                  className={`text-sm sm:text-base font-bold ${
                    stamped ? 'text-[#9E356B]' : 'text-[#A26348]'
                  }`}
                >
                  {stamped ? 'Stamped & Valid ✅' : 'Waiting for Stamp'}
                </p>
              </div>
            </div>

            {/* Perforated Ticket Divider */}
            <div
              aria-hidden="true"
              className="w-full border-t-2 border-dashed border-[#E7BED4] my-5"
            />

            {/* Action Area OR Confirmed Terms & Conditions */}
            <div className="flex flex-col items-center text-center gap-4">
              {!stamped ? (
                <>
                  <p className="text-xs sm:text-sm text-[#66365E]">
                    Tap below to officially claim your 18th Birthday VIP status!
                  </p>
                  <button
                    type="button"
                    onClick={handleStamp}
                    className="btn-shimmer inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#9E356B] via-[#BA4C82] to-[#C87478] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B] whitespace-nowrap"
                    style={{
                      boxShadow: '0 12px 26px -8px rgba(158, 53, 107, 0.45)',
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-rose-100" />
                    <span>Accept &amp; Stamp ✅</span>
                  </button>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full rounded-2xl bg-[#FFF7FB] border border-[#EBC2D7] px-5 py-4 text-center"
                >
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A24B74] mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C67B59]" />
                    Pass Officially Activated
                  </p>
                  <p className="font-display text-base sm:text-lg font-medium text-[#351431] leading-snug text-balance">
                    Terms &amp; Conditions: No crying today + 1 Veg Party Treat mandatory!
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
