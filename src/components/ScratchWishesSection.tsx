import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Wand2 } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface ScratchWishesSectionProps {
  onCelebrate: (originX: number, originY: number, count?: number) => void;
}

interface WishItem {
  id: number;
  label: string;
  message: string;
}

const WISHES: WishItem[] = [
  {
    id: 1,
    label: 'Wish Card 01',
    message: 'NEET 2027 crack hone wala hai, Dr. Purnima loading... 🩺✨',
  },
  {
    id: 2,
    label: 'Wish Card 02',
    message: 'Stay as kind and genuine as you are — the world needs more people like you. 🤍',
  },
  {
    id: 3,
    label: 'Wish Card 03',
    message: 'Bina padhe top karne ka secret kab bataogi? (Aur 18th birthday treat pending hai! 🍕)',
  },
];

function ScratchCard({
  wish,
  revealed,
  onReveal,
}: {
  wish: WishItem;
  revealed: boolean;
  onReveal: (id: number, rect?: DOMRect) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const scratchedPointsRef = useRef(0);

  // Paint shimmering metallic rose-gold & pastel lavender foil onto the scratch canvas
  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    const box = containerRef.current;
    if (!canvas || !box) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = box.clientWidth || 280;
    const height = box.clientHeight || 190;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Metallic Rose-Gold & Blush Pearl Foil Gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#E9B7C9');
    grad.addColorStop(0.38, '#EBC5AC');
    grad.addColorStop(0.72, '#DFB4D2');
    grad.addColorStop(1, '#D4B2E6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Fine pearlescent & champagne shimmer dust specks
    for (let i = 0; i < 70; i++) {
      const sx = Math.random() * width;
      const sy = Math.random() * height;
      const sr = Math.random() * 1.7 + 0.5;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(255, 255, 255, 0.72)' : 'rgba(182, 92, 126, 0.25)';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp plum engraved foil prompt
    ctx.fillStyle = '#4B1D43';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch here or tap below', width / 2, height / 2 - 6);

    ctx.fillStyle = '#733D68';
    ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(wish.label, width / 2, height / 2 + 16);
  }, [revealed, wish.label]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    scratchedPointsRef.current += 1;

    if (scratchedPointsRef.current >= 16) {
      onReveal(wish.id, rect);
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  return (
    <div className="pastel-glass rounded-3xl p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs mb-3 px-0.5">
        <span className="font-semibold text-[#8E4674]">{wish.label}</span>
        <span className={revealed ? 'text-[#B25478] font-semibold' : 'text-[#8C5B82]'}>
          {revealed ? 'Unlocked ✨' : 'Hidden'}
        </span>
      </div>

      {/* Scratchable Card Surface */}
      <div
        ref={containerRef}
        className="relative w-full min-h-[175px] rounded-2xl overflow-hidden flex items-center justify-center p-5 text-center border border-[#EBC2D5]"
        style={{
          background:
            'linear-gradient(145deg, #FFFFFF 0%, #FFF4F8 62%, #F5ECFC 100%)',
        }}
      >
        {/* Revealed Wish Copy underneath */}
        <div
          className={`transition-all duration-500 ${
            revealed ? 'opacity-100 scale-100' : 'opacity-90 scale-[0.98]'
          }`}
        >
          <Sparkles className="w-5 h-5 text-[#C67B59] mx-auto mb-3 opacity-90" />
          <p className="font-display text-lg sm:text-[19px] text-[#351431] leading-relaxed text-balance">
            {wish.message}
          </p>
        </div>

        {/* Interactive Metallic Rose-Gold Foil Canvas */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label={`Scratch off ${wish.label} to reveal birthday wish`}
            className="absolute inset-0 w-full h-full touch-none cursor-grab active:cursor-grabbing rounded-2xl"
          />
        )}
      </div>

      {/* Accessible 1-Tap Reveal Button */}
      <div className="mt-3.5">
        {!revealed ? (
          <button
            type="button"
            onClick={() => onReveal(wish.id, containerRef.current?.getBoundingClientRect())}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-semibold text-[#7E2D5B] bg-white/85 border border-[#E7B8CF] hover:bg-white active:scale-[0.98] transition-all cursor-pointer shadow-xs whitespace-nowrap"
          >
            <Wand2 className="w-3.5 h-3.5 text-[#C67B59]" />
            <span>Tap to Reveal</span>
          </button>
        ) : (
          <div className="min-h-[44px] flex items-center justify-center text-xs font-medium text-[#8C567C]">
            Wish saved for 18 ✨
          </div>
        )}
      </div>
    </div>
  );
}

export function ScratchWishesSection({ onCelebrate }: ScratchWishesSectionProps) {
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const handleReveal = (id: number, rect?: DOMRect) => {
    setRevealedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      soundEngine.haptic(14);
      soundEngine.playScratchReveal();

      if (rect) {
        onCelebrate(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          next.length === WISHES.length ? 64 : 28
        );
      }
      return next;
    });
  };

  return (
    <section
      id="scratch-wishes"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#9A4876] mb-2">
            Mini-Game 02 · {revealedIds.length} / {WISHES.length} Unlocked
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#351431] text-balance">
            Scratch &amp; Reveal Wishes
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#66365E] max-w-md mx-auto">
            Rub away the rose-gold shimmer foil with your finger (or tap reveal) to uncover three wishes crafted just for you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
        >
          {WISHES.map((wish) => (
            <ScratchCard
              key={wish.id}
              wish={wish}
              revealed={revealedIds.includes(wish.id)}
              onReveal={handleReveal}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
