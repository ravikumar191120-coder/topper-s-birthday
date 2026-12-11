import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Eye, RotateCw } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface ExposedCardItem {
  id: number;
  title: string;
  emoji: string;
  teaser: string;
  revealText: string;
  accentTint: string;
}

const EXPOSED_CARDS: ExposedCardItem[] = [
  {
    id: 1,
    title: 'Sleep Schedule 🦉',
    emoji: '🦉',
    teaser: 'Tap to see her real daily routine',
    revealText:
      'Din bhar kumbhkaran ki tarah sona, aur raat bhar phone chalana — certified night owl! 📱😴',
    accentTint: 'from-[#F6E6FA] to-[#FCE9F3]',
  },
  {
    id: 2,
    title: 'Ego vs. Badmoshi 😈',
    emoji: '😈',
    teaser: 'Tap to check her sweet vs. chaotic ratio',
    revealText: 'Ego toh 0% hai... par andar se poori badmosh hai! 🤍😎',
    accentTint: 'from-[#FCE7EE] to-[#FFF1E8]',
  },
  {
    id: 3,
    title: 'Food Tragedy 🍗🥦',
    emoji: '🥦',
    teaser: 'Tap to read the biggest food heartbreak',
    revealText:
      'Mera fav Biryani hai, par afsos yeh pakki Veg hai... chalo koi nahi, aaj tumhara din hai! 😭🍕',
    accentTint: 'from-[#FFF4E6] to-[#FCE8F1]',
  },
  {
    id: 4,
    title: 'Pending Complaint 😤',
    emoji: '😤',
    teaser: 'Tap to unlock an official friend complaint',
    revealText:
      'Itna pareshan karta hoon, par aaj tak ek GF ya bestie tak set nahi karwa ke di! 😂',
    accentTint: 'from-[#F1E8FC] to-[#FCE8F0]',
  },
];

interface RealPurnimaSectionProps {
  onCelebrate: (originX: number, originY: number, count?: number, emojis?: string[]) => void;
}

export function RealPurnimaSection({ onCelebrate }: RealPurnimaSectionProps) {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);

  const toggleCard = (card: ExposedCardItem, e: MouseEvent<HTMLButtonElement>) => {
    const alreadyFlipped = flippedIds.includes(card.id);
    soundEngine.haptic(12);
    soundEngine.playFlipTone();

    setFlippedIds((prev) =>
      alreadyFlipped ? prev.filter((id) => id !== card.id) : [...prev, card.id]
    );

    if (!alreadyFlipped) {
      const rect = e.currentTarget.getBoundingClientRect();
      onCelebrate(rect.left + rect.width / 2, rect.top + rect.height / 2, 18, [
        '😂',
        '✨',
        card.emoji,
      ]);
    }
  };

  const allFlipped = flippedIds.length === EXPOSED_CARDS.length;

  const toggleAll = (e: MouseEvent<HTMLButtonElement>) => {
    soundEngine.haptic(14);
    soundEngine.playFlipTone();
    if (allFlipped) {
      setFlippedIds([]);
    } else {
      setFlippedIds(EXPOSED_CARDS.map((c) => c.id));
      const rect = e.currentTarget.getBoundingClientRect();
      onCelebrate(rect.left + rect.width / 2, rect.top, 36, ['😂', '✨', '🤍', '🍕']);
    }
  };

  return (
    <section
      id="real-purnima"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#A24B74] mb-2">
            Inside Jokes &amp; Friendly Chaos
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#351431] text-balance">
            The Real Purnima (Exposed 😂✨)
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#66365E] max-w-md mx-auto">
            Tap each frosted card to flip and expose the 100% honest truth behind the topper image.
          </p>
        </motion.div>

        {/* Responsive 2x2 Flip Card Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6"
        >
          {EXPOSED_CARDS.map((card, idx) => {
            const isFlipped = flippedIds.includes(card.id);
            return (
              <div key={card.id} className="perspective-1200">
                <button
                  type="button"
                  onClick={(e) => toggleCard(card, e)}
                  aria-pressed={isFlipped}
                  aria-label={
                    isFlipped
                      ? `${card.title}: ${card.revealText}. Tap to flip back.`
                      : `${card.title}. Tap to expose.`
                  }
                  className="relative w-full min-h-[212px] sm:min-h-[224px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B] rounded-3xl active:scale-[0.985] transition-transform duration-200"
                >
                  <div
                    className={`relative w-full h-full min-h-[212px] sm:min-h-[224px] preserve-3d transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* FRONT SIDE */}
                    <div className="backface-hidden absolute inset-0 pastel-glass rounded-3xl p-6 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold tracking-wider text-[#9A4876]">
                          Secret File 0{idx + 1}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7D4D73]">
                          <Eye className="w-3.5 h-3.5 text-[#B45379]" />
                          Tap to expose
                        </span>
                      </div>

                      <div className="my-auto flex items-center gap-4 py-3">
                        <div
                          className={`shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${card.accentTint} border border-white/90 shadow-sm flex items-center justify-center text-3xl`}
                        >
                          <span aria-hidden="true">{card.emoji}</span>
                        </div>
                        <div>
                          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#351431] leading-snug">
                            {card.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-[#76456D]">
                            {card.teaser}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#E6C2D6]/60 flex items-center justify-between text-xs text-[#8C5B82]">
                        <span>100% verified fact</span>
                        <span className="font-semibold text-[#9E356B]">Flip card →</span>
                      </div>
                    </div>

                    {/* BACK SIDE (EXPOSED JOKE) */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 pastel-glass-gold rounded-3xl p-6 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold tracking-wider text-[#A9563B]">
                          {card.title}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B586A]">
                          <RotateCw className="w-3.5 h-3.5" />
                          Flip back
                        </span>
                      </div>

                      <div className="my-auto py-3">
                        <p className="font-display text-lg sm:text-xl font-medium text-[#3B1633] leading-relaxed text-balance">
                          &ldquo;{card.revealText}&rdquo;
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E6BFA5]/55 flex items-center justify-between text-xs font-medium text-[#9A5248]">
                        <span>Exposed with love</span>
                        <span>Case closed 😂</span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </motion.div>

        {/* Quick Expose All / Reset Toggle */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#6A2352] bg-white/80 border border-[#E7BBD1] hover:bg-white active:scale-[0.97] transition-all cursor-pointer shadow-xs whitespace-nowrap"
          >
            <span>{allFlipped ? 'Hide All Secrets 🙈' : 'Expose All 4 Cards 😂✨'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
