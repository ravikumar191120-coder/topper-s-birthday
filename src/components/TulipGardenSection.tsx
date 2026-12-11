import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Flower2, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audio';

type TulipColorKey = 'pink' | 'yellow' | 'lavender' | 'coral' | 'pearl';

interface TulipPalette {
  name: string;
  outerLight: string;
  outerDark: string;
  centerLight: string;
  centerDark: string;
  glow: string;
}

const TULIP_PALETTES: Record<TulipColorKey, TulipPalette> = {
  pink: {
    name: 'Pastel Pink Tulip',
    outerLight: '#FBCFE8',
    outerDark: '#EC4899',
    centerLight: '#FCE7F3',
    centerDark: '#F472B6',
    glow: 'rgba(244, 114, 182, 0.45)',
  },
  yellow: {
    name: 'Sunny Yellow Tulip',
    outerLight: '#FEF08A',
    outerDark: '#EAB308',
    centerLight: '#FEF9C3',
    centerDark: '#FACC15',
    glow: 'rgba(250, 204, 21, 0.45)',
  },
  lavender: {
    name: 'Warm Lavender Tulip',
    outerLight: '#E9D5FF',
    outerDark: '#A855F7',
    centerLight: '#F3E8FF',
    centerDark: '#C084FC',
    glow: 'rgba(192, 132, 252, 0.45)',
  },
  coral: {
    name: 'Coral Red Tulip',
    outerLight: '#FECDD3',
    outerDark: '#E11D48',
    centerLight: '#FFE4E6',
    centerDark: '#FB7185',
    glow: 'rgba(251, 113, 133, 0.48)',
  },
  pearl: {
    name: 'Pearl White Tulip',
    outerLight: '#FFFFFF',
    outerDark: '#E8CDD8',
    centerLight: '#FFFDF9',
    centerDark: '#F8DFC8',
    glow: 'rgba(255, 255, 255, 0.85)',
  },
};

const COLOR_KEYS: TulipColorKey[] = ['pink', 'yellow', 'lavender', 'coral', 'pearl'];

interface TulipItem {
  id: number;
  color: TulipColorKey;
  stemHeight: number; // px height
  swayDelay: number; // seconds
  swayDuration: number; // seconds
  tilt: number; // degrees
}

interface TulipPop {
  id: number;
  tulipId: number;
  symbol: string;
}

const INITIAL_TULIPS: TulipItem[] = [
  { id: 1, color: 'pink', stemHeight: 112, swayDelay: 0.0, swayDuration: 4.1, tilt: -4 },
  { id: 2, color: 'yellow', stemHeight: 128, swayDelay: 0.4, swayDuration: 4.5, tilt: 2 },
  { id: 3, color: 'lavender', stemHeight: 118, swayDelay: 0.8, swayDuration: 3.9, tilt: -2 },
  { id: 4, color: 'coral', stemHeight: 132, swayDelay: 0.2, swayDuration: 4.7, tilt: 3 },
  { id: 5, color: 'pearl', stemHeight: 120, swayDelay: 1.1, swayDuration: 4.2, tilt: -3 },
  { id: 6, color: 'pink', stemHeight: 130, swayDelay: 0.6, swayDuration: 4.4, tilt: 4 },
  { id: 7, color: 'coral', stemHeight: 114, swayDelay: 1.3, swayDuration: 3.8, tilt: -2 },
  { id: 8, color: 'yellow', stemHeight: 124, swayDelay: 0.3, swayDuration: 4.6, tilt: 2 },
  { id: 9, color: 'pearl', stemHeight: 116, swayDelay: 0.9, swayDuration: 4.0, tilt: -4 },
  { id: 10, color: 'lavender', stemHeight: 134, swayDelay: 0.5, swayDuration: 4.3, tilt: 3 },
  { id: 11, color: 'pink', stemHeight: 122, swayDelay: 1.2, swayDuration: 4.1, tilt: -2 },
  { id: 12, color: 'yellow', stemHeight: 115, swayDelay: 0.7, swayDuration: 4.5, tilt: 4 },
  { id: 13, color: 'coral', stemHeight: 126, swayDelay: 0.1, swayDuration: 4.2, tilt: -3 },
  { id: 14, color: 'lavender', stemHeight: 118, swayDelay: 1.0, swayDuration: 3.9, tilt: 2 },
  { id: 15, color: 'pearl', stemHeight: 128, swayDelay: 0.4, swayDuration: 4.4, tilt: -1 },
];

const BLOOM_SYMBOLS = ['💖', '✨', '🤍', '🌸', '🌷'];

interface TulipGardenSectionProps {
  onCelebrate: (originX: number, originY: number, count?: number, emojis?: string[]) => void;
}

function TulipFlower({
  tulip,
  isBloomed,
  pops,
  onTap,
}: {
  tulip: TulipItem;
  isBloomed: boolean;
  pops: TulipPop[];
  onTap: (tulip: TulipItem, e: MouseEvent<HTMLButtonElement>) => void;
}) {
  const palette = TULIP_PALETTES[tulip.color];
  const gradPrefix = `tulip-${tulip.id}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.55, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col items-center justify-end"
    >
      {/* Floating Tiny Heart / Sparkle when tapped */}
      {pops.map((pop) => (
        <span
          key={pop.id}
          aria-hidden="true"
          className="animate-pop-float pointer-events-none absolute -top-3 z-20 text-base sm:text-lg select-none"
        >
          {pop.symbol}
        </span>
      ))}

      <button
        type="button"
        onClick={(e) => onTap(tulip, e)}
        aria-label={`Tap to bloom ${palette.name}`}
        aria-pressed={isBloomed}
        className="group relative flex items-end justify-center min-w-[56px] min-h-[112px] px-1 pt-2 pb-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E356B] rounded-2xl"
      >
        {/* Soft bloom halo glow behind tulip head */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full transition-all duration-300"
          style={{
            opacity: isBloomed ? 1 : 0,
            transform: isBloomed ? 'scale(1.25)' : 'scale(0.6)',
            background: `radial-gradient(circle, ${palette.glow} 0%, transparent 72%)`,
          }}
        />

        {/* Breeze-swaying Tulip Wrapper */}
        <div
          className="animate-tulip-sway transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            animationDelay: `${tulip.swayDelay}s`,
            animationDuration: `${tulip.swayDuration}s`,
          }}
        >
          <div
            className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-active:scale-110"
            style={{
              transform: `rotate(${tulip.tilt}deg) scale(${isBloomed ? 1.2 : 1})`,
              transformOrigin: 'center bottom',
            }}
          >
            <svg
              viewBox="0 0 80 132"
              style={{ height: `${tulip.stemHeight}px`, width: 'auto' }}
              className="overflow-visible drop-shadow-[0_8px_12px_rgba(140,74,114,0.18)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={`${gradPrefix}-outer`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={palette.outerLight} />
                  <stop offset="100%" stopColor={palette.outerDark} />
                </linearGradient>
                <linearGradient id={`${gradPrefix}-center`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={palette.centerLight} />
                  <stop offset="100%" stopColor={palette.centerDark} />
                </linearGradient>
                <linearGradient id={`${gradPrefix}-leaf`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6EE7B7" />
                  <stop offset="100%" stopColor="#2F855A" />
                </linearGradient>
              </defs>

              {/* Sweeping Left Leaf */}
              <path
                d="M40 128 C25 112, 13 94, 17 72 C24 84, 33 102, 40 116 Z"
                fill={`url(#${gradPrefix}-leaf)`}
                opacity="0.92"
              />
              {/* Sweeping Right Leaf */}
              <path
                d="M40 128 C55 112, 67 96, 62 74 C55 86, 47 104, 40 118 Z"
                fill={`url(#${gradPrefix}-leaf)`}
                opacity="0.84"
              />

              {/* Graceful Curved Stem */}
              <path
                d="M40 128 Q38 92 40 54"
                fill="none"
                stroke="#3F9A6B"
                strokeWidth="4.2"
                strokeLinecap="round"
              />

              {/* Tulip Head (blooms subtly wider when tapped) */}
              <g
                style={{
                  transform: isBloomed ? 'scale(1.09, 1.06)' : 'scale(1, 1)',
                  transformOrigin: '40px 56px',
                  transition: 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Center Back Petal */}
                <path
                  d="M40 11 C53 20, 56 42, 40 58 C24 42, 27 20, 40 11 Z"
                  fill={`url(#${gradPrefix}-center)`}
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="0.9"
                />
                {/* Left Cupping Petal */}
                <path
                  d="M23 18 C16 32, 20 53, 39 58 C34 45, 34 28, 23 18 Z"
                  fill={`url(#${gradPrefix}-outer)`}
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="0.8"
                />
                {/* Right Cupping Petal */}
                <path
                  d="M57 18 C64 32, 60 53, 41 58 C46 45, 46 28, 57 18 Z"
                  fill={`url(#${gradPrefix}-outer)`}
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="0.8"
                />
                {/* Soft Pearlescent Dew Highlight */}
                <ellipse
                  cx="36"
                  cy="31"
                  rx="2.6"
                  ry="6.5"
                  fill="rgba(255, 255, 255, 0.42)"
                  transform="rotate(-12 36 31)"
                />
              </g>
            </svg>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export function TulipGardenSection({ onCelebrate }: TulipGardenSectionProps) {
  const [tulips, setTulips] = useState<TulipItem[]>(INITIAL_TULIPS);
  const [bloomedIds, setBloomedIds] = useState<number[]>([]);
  const [pops, setPops] = useState<TulipPop[]>([]);

  const handleTulipTap = (tulip: TulipItem, e: MouseEvent<HTMLButtonElement>) => {
    soundEngine.haptic(10);
    soundEngine.playCatchTone(3);

    setBloomedIds((prev) =>
      prev.includes(tulip.id) ? prev : [...prev, tulip.id]
    );

    const popId = Date.now() + Math.random();
    const symbol = BLOOM_SYMBOLS[Math.floor(Math.random() * BLOOM_SYMBOLS.length)];
    setPops((prev) => [...prev.slice(-12), { id: popId, tulipId: tulip.id, symbol }]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 680);

    const rect = e.currentTarget.getBoundingClientRect();
    onCelebrate(rect.left + rect.width / 2, rect.top + 28, 12);
  };

  const handleBloomMore = (e: MouseEvent<HTMLButtonElement>) => {
    soundEngine.haptic(16);
    soundEngine.playScratchReveal();

    setTulips((prev) => {
      if (prev.length >= 40) return prev;
      const startId = prev.length + 1;
      const extra: TulipItem[] = COLOR_KEYS.map((color, idx) => ({
        id: startId + idx,
        color,
        stemHeight: 110 + Math.round(Math.random() * 26),
        swayDelay: Number((Math.random() * 1.4).toFixed(2)),
        swayDuration: Number((3.8 + Math.random() * 1.0).toFixed(2)),
        tilt: Math.round((Math.random() - 0.5) * 9),
      }));
      return [...prev, ...extra];
    });

    const rect = e.currentTarget.getBoundingClientRect();
    onCelebrate(rect.left + rect.width / 2, rect.top + rect.height / 2, 36, [
      '🌷',
      '💖',
      '✨',
      '🌸',
    ]);
  };

  const canAddMore = tulips.length < 40;

  return (
    <section
      id="tulip-garden"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-7 sm:mb-9"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#A24B74] mb-2">
            A Promise Kept in Pixels
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#351431] text-balance">
            Your Virtual Tulip Garden 🌷
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#66365E] max-w-md mx-auto">
            Tap any tulip to make it bloom &amp; glow — or plant even more below.
          </p>
        </motion.div>

        {/* Sweet Frosted-Glass Tulip Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="pastel-glass-gold rounded-3xl px-6 py-5 sm:px-8 sm:py-6 max-w-2xl mx-auto text-center mb-8"
        >
          <p className="font-display italic text-lg sm:text-xl text-[#3F1634] leading-relaxed text-balance">
            &ldquo;Sorry, maine bola tha par mila nahi... so yeh saare tulips tumhare liye. 🌷✨&rdquo;
          </p>
        </motion.div>

        {/* Interactive Swaying Tulip Meadow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="pastel-glass rounded-3xl pt-7 pb-6 px-3 sm:px-8 relative overflow-hidden"
        >
          {/* Soft Pastel Sunbeam & Grass Meadow Horizon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                'linear-gradient(180deg, rgba(167, 243, 208, 0) 0%, rgba(167, 243, 208, 0.26) 65%, rgba(110, 231, 183, 0.36) 100%)',
            }}
          />

          {/* Garden Status Line */}
          <div className="relative flex items-center justify-between text-xs font-medium text-[#7D4B72] mb-4 px-2">
            <span>{tulips.length} tulips swaying for you</span>
            <span className="inline-flex items-center gap-1 text-[#9E356B] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C67B59]" />
              {bloomedIds.length} bloomed
            </span>
          </div>

          {/* Lush Responsive Tulip Bed */}
          <div className="relative flex flex-wrap items-end justify-center gap-x-1 sm:gap-x-3 gap-y-2 min-h-[180px] pb-3">
            {tulips.map((tulip) => (
              <TulipFlower
                key={tulip.id}
                tulip={tulip}
                isBloomed={bloomedIds.includes(tulip.id)}
                pops={pops.filter((p) => p.tulipId === tulip.id)}
                onTap={handleTulipTap}
              />
            ))}
          </div>

          {/* Bloom More Tulips Button */}
          <div className="relative mt-6 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleBloomMore}
              disabled={!canAddMore}
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#9E356B] via-[#BA4C82] to-[#C87478] hover:brightness-105 active:scale-[0.97] disabled:opacity-65 disabled:cursor-default transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B] whitespace-nowrap"
              style={{
                boxShadow: '0 12px 26px -8px rgba(158, 53, 107, 0.45)',
              }}
            >
              <Flower2 className="w-4 h-4 text-rose-100" />
              <span>
                {canAddMore
                  ? 'Bloom More Tulips 🌷'
                  : 'Full Meadow of 40 Tulips Bloomed! 🌷✨'}
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
