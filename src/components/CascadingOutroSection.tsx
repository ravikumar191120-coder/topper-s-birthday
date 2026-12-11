import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface CascadingOutroSectionProps {
  onFinaleCelebrate: (originX: number, originY: number) => void;
}

const BASE_PHRASE = 'Happy Birthday Topper';
const FINALE_LINE = 'Happy Birthday Topper 🌕🩺✨🎉';

function buildPyramidLines(phrase: string): string[] {
  const lines: string[] = [];
  for (let i = 1; i <= phrase.length; i++) {
    const slice = phrase.slice(0, i);
    // Skip trailing space so every cascading step reveals a new letter cleanly
    if (slice.endsWith(' ')) continue;
    lines.push(slice);
  }
  // Right below the complete plain "Happy Birthday Topper", add the grand finale line with emojis
  lines.push(FINALE_LINE);
  return lines;
}

/**
 * Scroll-Triggered Cascading Pyramid Outro:
 * Builds smoothly line-by-line from "H" up to the full plain "Happy Birthday Topper",
 * followed right below by the grand bold glowing line "Happy Birthday Topper 🌕🩺✨🎉".
 */
export function CascadingOutroSection({ onFinaleCelebrate }: CascadingOutroSectionProps) {
  const lines = useMemo(() => buildPyramidLines(BASE_PHRASE), []);
  const sectionRef = useRef<HTMLElement | null>(null);
  const finaleRef = useRef<HTMLParagraphElement | null>(null);
  const hasAutoPlayedRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const [visibleCount, setVisibleCount] = useState(0);
  const [runId, setRunId] = useState(0);
  const [finished, setFinished] = useState(false);

  const startCascade = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setVisibleCount(0);
    setFinished(false);
    setRunId((prev) => prev + 1);

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      setVisibleCount(step);

      if (step >= lines.length) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setFinished(true);
        soundEngine.playCelebrationBurst();
        soundEngine.haptic(22);

        const targetEl = finaleRef.current ?? sectionRef.current;
        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          onFinaleCelebrate(rect.left + rect.width / 2, Math.max(140, rect.top + 20));
        } else {
          onFinaleCelebrate(window.innerWidth / 2, window.innerHeight * 0.65);
        }
      }
    }, 95);
  }, [lines.length, onFinaleCelebrate]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasAutoPlayedRef.current) {
          hasAutoPlayedRef.current = true;
          startCascade();
        }
      },
      { threshold: 0.22 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [startCascade]);

  const handleReplay = () => {
    soundEngine.haptic(12);
    soundEngine.playFlipTone();
    startCascade();
  };

  return (
    <section
      id="outro"
      ref={sectionRef}
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto"
      >
        <div className="pastel-glass-gold rounded-3xl px-5 py-10 sm:px-10 sm:py-14 text-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.92) 0%, rgba(250, 210, 225, 0.45) 50%, transparent 74%)',
            }}
          />

          <p className="relative text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#A24B74] mb-6">
            One Last Birthday Wish
          </p>

          {/* Cascading Pyramid Display */}
          <div
            key={runId}
            className="relative flex flex-col items-center space-y-1 sm:space-y-1.5 min-h-[410px] sm:min-h-[460px] justify-center"
            aria-live="polite"
          >
            {lines.map((line, idx) => {
              const isShown = idx < visibleCount;
              const isFinale = idx === lines.length - 1;
              const progressRatio = (idx + 1) / lines.length;

              return (
                <motion.p
                  key={`${runId}-${idx}`}
                  ref={isFinale ? finaleRef : undefined}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={
                    isShown
                      ? {
                          opacity: isFinale ? 1 : 0.42 + progressRatio * 0.52,
                          y: 0,
                          scale: 1,
                        }
                      : { opacity: 0, y: 10, scale: 0.96 }
                  }
                  transition={{
                    duration: isFinale ? 0.55 : 0.32,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    isFinale
                      ? 'pt-3.5 font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-balance'
                      : 'font-display text-sm sm:text-base font-medium text-[#5A254D] leading-tight tracking-wide'
                  }
                  style={{
                    textShadow: isFinale
                      ? '0 4px 24px rgba(232, 146, 178, 0.48)'
                      : '0 0 14px rgba(242, 184, 198, 0.65)',
                  }}
                >
                  {isFinale ? (
                    <>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9E356B] via-[#C25484] to-[#B87359]">
                        {BASE_PHRASE}
                      </span>{' '}
                      <span
                        className="inline-block text-[#351431]"
                        style={{ WebkitTextFillColor: 'initial' }}
                      >
                        🌕🩺✨🎉
                      </span>
                    </>
                  ) : (
                    line
                  )}
                </motion.p>
              );
            })}
          </div>

          {/* Replay Outro Button */}
          <div className="relative mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleReplay}
              className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#6A2352] bg-white/85 border border-[#E7BBD1] hover:bg-white active:scale-[0.97] transition-all cursor-pointer shadow-sm whitespace-nowrap ${
                finished ? 'opacity-100' : 'opacity-80'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#A64874]" />
              <span>Replay Outro ✨</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
