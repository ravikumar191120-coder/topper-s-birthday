import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MailOpen, Moon } from 'lucide-react';
import { soundEngine } from '../utils/audio';

export interface BirthdayLetterContent {
  salutation: string;
  paragraphs: string[];
  signOff: string;
  signature: string;
}

interface MoonEnvelopeSectionProps {
  letter: BirthdayLetterContent;
  onCelebrate: (originX: number, originY: number, count?: number) => void;
}

export function MoonEnvelopeSection({ letter, onCelebrate }: MoonEnvelopeSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleEnvelope = (e: MouseEvent<HTMLButtonElement>) => {
    const next = !isOpen;
    setIsOpen(next);
    soundEngine.haptic(16);
    soundEngine.playFlipTone();

    if (next) {
      const rect = e.currentTarget.getBoundingClientRect();
      onCelebrate(rect.left + rect.width / 2, rect.top + 60, 42);
    }
  };

  return (
    <section
      id="birthday-letter"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#A24B74] mb-2">
            Sealed Under the Pearl Moon
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#351431] text-balance">
            A Letter for Your 18th
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#66365E] max-w-md mx-auto">
            {isOpen
              ? 'From one grateful friend to the brightest future doctor.'
              : 'Tap the rose-gold Full Moon wax seal to break it open and read your letter.'}
          </p>
        </motion.div>

        <div className="flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="sealed-envelope"
                type="button"
                onClick={toggleEnvelope}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Open Moon-Stamped Birthday Envelope"
                className="group relative w-full max-w-md aspect-[1.52/1] rounded-3xl overflow-hidden cursor-pointer active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B]"
                style={{
                  background:
                    'linear-gradient(155deg, #FFF7FA 0%, #FCE2EC 56%, #F1DDF8 100%)',
                  border: '1.5px solid rgba(255, 255, 255, 0.92)',
                  boxShadow:
                    '0 24px 50px -16px rgba(154, 72, 118, 0.28), 0 0 0 1px rgba(232, 180, 204, 0.55)',
                }}
              >
                {/* Envelope SVG Flap & Fold Lines */}
                <svg
                  viewBox="0 0 420 276"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 276 L176 150 M420 276 L244 150"
                    stroke="rgba(212, 146, 174, 0.42)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M0 0 L210 154 L420 0 Z"
                    fill="rgba(255, 255, 255, 0.65)"
                    stroke="rgba(222, 165, 190, 0.55)"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Addressed Corner Label */}
                <div className="absolute top-4 left-5 text-left pointer-events-none">
                  <p className="text-[11px] font-semibold tracking-wider text-[#8C4D77]">
                    To: Purnima (Topper)
                  </p>
                </div>
                <div className="absolute top-4 right-5 text-right pointer-events-none">
                  <p className="text-[11px] font-semibold tracking-wider text-[#B06458]">
                    12 Dec 2026
                  </p>
                </div>

                {/* Raised Rose-Gold Full Moon Wax Seal */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full pt-4">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background:
                        'radial-gradient(circle at 35% 30%, #FFE8D6 0%, #DF9B80 56%, #B45D73 100%)',
                      boxShadow:
                        '0 10px 24px rgba(154, 72, 118, 0.35), 0 0 24px rgba(240, 184, 152, 0.55), inset 0 2px 6px rgba(255, 255, 255, 0.6)',
                    }}
                  >
                    <div className="w-15 h-15 rounded-full border border-white/45 flex items-center justify-center">
                      <Moon className="w-7 h-7 text-white fill-white/25" />
                    </div>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5A204C]">
                    <Mail className="w-3.5 h-3.5 text-[#9E356B]" />
                    Tap seal to open letter
                  </span>
                </div>
              </motion.button>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-2xl rounded-3xl p-6 sm:p-10 text-[#351431] relative overflow-hidden border border-white/95"
                style={{
                  background:
                    'linear-gradient(170deg, rgba(255, 255, 255, 0.94) 0%, rgba(255, 245, 249, 0.92) 100%)',
                  boxShadow:
                    '0 28px 60px -18px rgba(145, 72, 114, 0.25), 0 0 0 1px rgba(238, 192, 212, 0.5)',
                }}
              >
                {/* Decorative Rose-Gold Header Bar */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#EBC7D9]/75">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#FDF0F5] border border-[#E9BED3] flex items-center justify-center">
                      <Moon className="w-4 h-4 text-[#B66A5E]" />
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-[#9A4876]">
                      18th Birthday Note · Purnima
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#8A5B81]">
                    12 December 2026
                  </span>
                </div>

                {/* Letter Body */}
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#351431] mb-5">
                  {letter.salutation}
                </h3>

                <div className="space-y-4 text-[15px] sm:text-base text-[#54284E] leading-[1.78]">
                  {letter.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Signature & Fold Back Button */}
                <div className="mt-8 pt-6 border-t border-[#EBC7D9]/75 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-sm text-[#7D4B72]">{letter.signOff}</p>
                    <p className="font-display italic text-xl sm:text-2xl font-semibold text-[#351431] mt-0.5">
                      {letter.signature}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={toggleEnvelope}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold text-[#6A2B58] bg-[#FCEAF2] border border-[#EBC0D4] hover:bg-[#F9DCE9] active:scale-[0.97] transition-all cursor-pointer self-start sm:self-auto whitespace-nowrap"
                  >
                    <MailOpen className="w-3.5 h-3.5" />
                    <span>Seal Envelope Again</span>
                  </button>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
