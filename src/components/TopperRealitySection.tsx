import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Heart, RotateCw, Trophy } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface TopperRealitySectionProps {
  onCelebrate: (originX: number, originY: number, count?: number) => void;
}

export function TopperRealitySection({ onCelebrate }: TopperRealitySectionProps) {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = (e: MouseEvent<HTMLElement>, nextState?: boolean) => {
    const targetState = typeof nextState === 'boolean' ? nextState : !flipped;
    setFlipped(targetState);
    soundEngine.haptic(12);
    soundEngine.playFlipTone();

    if (targetState) {
      const rect = e.currentTarget.getBoundingClientRect();
      onCelebrate(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    }
  };

  return (
    <section
      id="topper-reality"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#9A4876] mb-2">
            The Legendary Inside Joke
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#351431] text-balance">
            The Topper&apos;s Reality
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#66365E] max-w-lg mx-auto">
            Tap the card to flip between her classic pre-exam statement and what actually happens every single time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Myth vs. Reality Flip Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col"
          >
            {/* Segmented Mode Control */}
            <div className="inline-flex self-center lg:self-start p-1 rounded-xl bg-white/70 backdrop-blur-md border border-[#EAC4D8] shadow-sm mb-4">
              <button
                type="button"
                onClick={(e) => toggleFlip(e, false)}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  !flipped
                    ? 'bg-[#9E356B] text-white shadow-sm'
                    : 'text-[#6D3D64] hover:text-[#351431]'
                }`}
              >
                Myth · What she says
              </button>
              <button
                type="button"
                onClick={(e) => toggleFlip(e, true)}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  flipped
                    ? 'bg-gradient-to-r from-[#C6755D] to-[#B45379] text-white shadow-sm'
                    : 'text-[#6D3D64] hover:text-[#351431]'
                }`}
              >
                Reality · What happens
              </button>
            </div>

            {/* 3D Flip Surface */}
            <div className="perspective-1200 w-full flex-1">
              <button
                type="button"
                onClick={(e) => toggleFlip(e)}
                aria-pressed={flipped}
                aria-label={
                  flipped
                    ? 'Showing reality: Casually tops the exam anyway. Tap to flip back.'
                    : 'Showing myth: Yaar, kuch nahi padha, aaj toh fail hoon. Tap to reveal reality.'
                }
                className="relative w-full min-h-[250px] sm:min-h-[270px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B] rounded-3xl active:scale-[0.99] transition-transform duration-200"
              >
                <div
                  className={`relative w-full h-full min-h-[250px] sm:min-h-[270px] preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT: What she says */}
                  <div className="backface-hidden absolute inset-0 pastel-glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold tracking-wider text-[#9A4876]">
                        What she says
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7D4D73]">
                        <RotateCw className="w-3.5 h-3.5" />
                        Tap to reveal
                      </span>
                    </div>

                    <div className="my-auto py-4">
                      <p className="font-display italic text-2xl sm:text-3xl text-[#351431] leading-snug text-balance">
                        &ldquo;Yaar, kuch nahi padha, aaj toh fail hoon.&rdquo;
                      </p>
                      <p className="mt-3 text-xs sm:text-sm text-[#6E3E66]">
                        Spoken with 100% sincerity right before walking into the exam hall.
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E6C2D6]/60 text-xs text-[#7D4A73]">
                      <span>Every single test · Classic Topper move</span>
                      <span className="font-semibold text-[#9E356B]">Flip card →</span>
                    </div>
                  </div>

                  {/* BACK: What actually happens */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 pastel-glass-gold rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#A9563B]">
                        <Trophy className="w-4 h-4 text-[#C67B48]" />
                        What actually happens
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B586A]">
                        <RotateCw className="w-3.5 h-3.5" />
                        Tap to flip back
                      </span>
                    </div>

                    <div className="my-auto py-4">
                      <p className="font-display text-2xl sm:text-3xl text-[#3F1733] leading-snug text-balance">
                        <em>Casually tops the exam anyway.</em> 🏆
                      </p>
                      <p className="mt-3 text-xs sm:text-sm text-[#6B3B54]">
                        At this point, we all know &ldquo;kuch nahi padha&rdquo; translates directly to Rank 1.
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E6BFA5]/55 text-xs font-medium text-[#9A5248]">
                      <span>NEET 2027 · Already manifesting</span>
                      <span>Unbeatable streak</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Warm Kindness Appreciation Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="lg:col-span-5 flex flex-col justify-between pastel-glass rounded-3xl p-6 sm:p-8"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FDE6EE] border border-[#EBBCD0] flex items-center justify-center mb-5 shadow-sm">
                <Heart className="w-5 h-5 text-[#B94678] fill-[#B94678]/20" />
              </div>

              <p className="text-xs font-semibold tracking-wider text-[#A64874] mb-2.5">
                More Than Just a Topper
              </p>

              <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#351431] leading-snug text-balance mb-4">
                Brilliance in her mind, pure kindness in her heart. 🤍
              </h3>

              <p className="text-sm sm:text-[15px] text-[#64355D] leading-relaxed">
                Grades and ranks are only half the story. What truly makes you unforgettable, Purnima, is how effortlessly gentle, humble, and genuinely kind you are to everyone around you.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6C2D6]/60 flex items-center justify-between text-xs text-[#7D4B72]">
              <span>Heart of gold · Future Doctor</span>
              <span className="text-[#9E356B] font-semibold">100% Genuine</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
