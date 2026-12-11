import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { soundEngine } from '../utils/audio';

type GameState = 'IDLE' | 'PLAYING' | 'GAME_OVER';
type ItemKind = 'tulip' | 'moon' | 'stethoscope';

interface FallingItem {
  id: number;
  kind: ItemKind;
  x: number; // percentage 10..90
  y: number; // pixels from top
  speed: number; // px/sec
  driftPhase: number;
}

interface FloatingPop {
  id: number;
  x: number;
  y: number;
  label: string;
}

interface MoonCatchGameProps {
  onCelebrate: (originX: number, originY: number, count?: number, emojis?: string[]) => void;
}

const GAME_DURATION = 20;
const BEST_SCORE_KEY = 'purnima_moon_catch_best';

const ITEM_CONFIG: Record<ItemKind, { emoji: string; label: string; speedRange: [number, number] }> = {
  tulip: { emoji: '🌷', label: 'Tulip', speedRange: [125, 180] },
  moon: { emoji: '🌕', label: 'Full Moon', speedRange: [135, 190] },
  stethoscope: { emoji: '🩺', label: 'Stethoscope', speedRange: [145, 200] },
};

export function MoonCatchGame({ onCelebrate }: MoonCatchGameProps) {
  const [gameState, setGameState] = useState<GameState>('IDLE');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    const saved = Number(window.localStorage.getItem(BEST_SCORE_KEY));
    return Number.isFinite(saved) && saved > 0 ? saved : 0;
  });
  const [items, setItems] = useState<FallingItem[]>([]);
  const [pops, setPops] = useState<FloatingPop[]>([]);
  const [catcherX, setCatcherX] = useState(50);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<FallingItem[]>([]);
  const catcherXRef = useRef(50);
  const scoreRef = useRef(0);
  const nextIdRef = useRef(1);
  const rafRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const addPop = (xPct: number, yPx: number) => {
    const id = nextIdRef.current++;
    setPops((prev) => [...prev.slice(-10), { id, x: xPct, y: yPx, label: '+1' }]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== id));
    }, 650);
  };

  const awardPoint = (item: FallingItem) => {
    scoreRef.current += 1;
    setScore(scoreRef.current);
    addPop(item.x, item.y);
    const toneScale = item.kind === 'stethoscope' ? 5 : item.kind === 'tulip' ? 3 : 2;
    soundEngine.playCatchTone(toneScale);
    soundEngine.haptic(8);
  };

  const startGame = () => {
    soundEngine.haptic(14);
    soundEngine.playFlipTone();
    itemsRef.current = [];
    scoreRef.current = 0;
    catcherXRef.current = 50;
    setScore(0);
    setCatcherX(50);
    setTimeLeft(GAME_DURATION);
    setItems([]);
    setPops([]);
    setGameState('PLAYING');
  };

  const catchByTap = (itemId: number, e: ReactPointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (gameState !== 'PLAYING') return;
    const idx = itemsRef.current.findIndex((i) => i.id === itemId);
    if (idx === -1) return;
    const [caught] = itemsRef.current.splice(idx, 1);
    awardPoint(caught);
    setItems([...itemsRef.current]);
  };

  const updateCatcherFromPointer = (clientX: number) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const rel = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(11, Math.min(89, rel));
    catcherXRef.current = clamped;
    setCatcherX(clamped);
  };

  const handleArenaPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING') return;
    isDraggingRef.current = true;
    updateCatcherFromPointer(e.clientX);
  };

  const handleArenaPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING' || !isDraggingRef.current) return;
    updateCatcherFromPointer(e.clientX);
  };

  const handleArenaPointerUp = () => {
    isDraggingRef.current = false;
  };

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    let lastTime = performance.now();
    const endTime = lastTime + GAME_DURATION * 1000;
    let spawnAccumulator = 0;

    const spawnItem = () => {
      const roll = Math.random();
      const kind: ItemKind =
        roll < 0.36 ? 'tulip' : roll < 0.7 ? 'moon' : 'stethoscope';
      const cfg = ITEM_CONFIG[kind];
      const speed =
        cfg.speedRange[0] + Math.random() * (cfg.speedRange[1] - cfg.speedRange[0]);

      itemsRef.current.push({
        id: nextIdRef.current++,
        kind,
        x: 11 + Math.random() * 78,
        y: -34,
        speed,
        driftPhase: Math.random() * Math.PI * 2,
      });
    };

    // Immediate first spawn for instant action
    spawnItem();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const remainingMs = Math.max(0, endTime - now);
      setTimeLeft(Math.ceil(remainingMs / 1000));

      if (remainingMs <= 0) {
        const finalScore = scoreRef.current;
        setBestScore((prev) => {
          const updated = Math.max(prev, finalScore);
          try {
            window.localStorage.setItem(BEST_SCORE_KEY, String(updated));
          } catch {
            // ignore storage errors
          }
          return updated;
        });
        itemsRef.current = [];
        setItems([]);
        setGameState('GAME_OVER');
        soundEngine.playCelebrationBurst();
        soundEngine.haptic(25);
        const rect = arenaRef.current?.getBoundingClientRect();
        if (rect) {
          onCelebrate(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            68,
            ['🌷', '🌕', '🩺', '✨', '🎉']
          );
        }
        return;
      }

      spawnAccumulator += dt;
      if (spawnAccumulator >= 0.42) {
        spawnAccumulator = 0;
        if (itemsRef.current.length < 12) {
          spawnItem();
        }
      }

      const arenaHeight = arenaRef.current?.clientHeight ?? 380;
      const catchLineTop = arenaHeight - 80;
      const catchLineBottom = arenaHeight - 22;
      const currentCatcherX = catcherXRef.current;

      const nextList: FallingItem[] = [];
      for (let i = 0; i < itemsRef.current.length; i++) {
        const item = itemsRef.current[i];
        item.y += item.speed * dt;
        item.x = Math.max(
          9,
          Math.min(91, item.x + Math.sin(now * 0.0024 + item.driftPhase) * 8 * dt)
        );

        const withinY = item.y >= catchLineTop && item.y <= catchLineBottom;
        const withinX = Math.abs(item.x - currentCatcherX) <= 14.5;

        if (withinY && withinX) {
          awardPoint(item);
          continue;
        }

        if (item.y < arenaHeight + 36) {
          nextList.push(item);
        }
      }

      itemsRef.current = nextList;
      setItems([...nextList]);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [gameState, onCelebrate]);

  const timeProgress = (timeLeft / GAME_DURATION) * 100;

  return (
    <section
      id="moon-game"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-6 sm:mb-8"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#A24B74] mb-2">
            Mini-Game 01 · 20-Second Arcade
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#351431] text-balance">
            Catch the Moonbeams &amp; Tulips
          </h2>
          <p className="mt-2 text-sm text-[#66365E] max-w-md mx-auto">
            Tap falling Tulips 🌷, Full Moons 🌕, and Stethoscopes 🩺 — or slide the glowing catcher below for +1 each!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="pastel-glass rounded-3xl p-4 sm:p-6"
        >
          {/* Clean Unobtrusive Top HUD */}
          <div className="flex items-center justify-between gap-4 mb-3 px-1">
            <div className="flex items-center gap-4 text-sm">
              <div>
                <span className="text-[#87557E] text-xs font-medium block">Score</span>
                <span className="font-bold text-lg text-[#9E356B] tabular-nums">
                  {score}
                </span>
              </div>
              <div className="h-7 w-px bg-[#E5C1D6]" aria-hidden="true" />
              <div>
                <span className="text-[#87557E] text-xs font-medium block">Best</span>
                <span className="font-bold text-lg text-[#6A418C] tabular-nums">
                  {bestScore}
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[#87557E] text-xs font-medium block">Time Left</span>
              <span
                className={`font-bold text-lg tabular-nums ${
                  timeLeft <= 5 && gameState === 'PLAYING' ? 'text-[#C22B5B]' : 'text-[#351431]'
                }`}
              >
                {timeLeft}s
              </span>
            </div>
          </div>

          {/* Time Progress Bar */}
          <div className="w-full h-2 rounded-full bg-[#F2DCE8] overflow-hidden mb-4">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B84C82] via-[#D68A6E] to-[#9E6BD4] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${Math.max(0, timeProgress / 100)})` }}
            />
          </div>

          {/* Interactive Pastel Twilight Game Arena */}
          <div
            ref={arenaRef}
            onPointerDown={handleArenaPointerDown}
            onPointerMove={handleArenaPointerMove}
            onPointerUp={handleArenaPointerUp}
            onPointerCancel={handleArenaPointerUp}
            onPointerLeave={handleArenaPointerUp}
            className="relative w-full h-[370px] sm:h-[410px] rounded-2xl overflow-hidden select-none touch-none border border-[#EBC5DA]"
            style={{
              background:
                'linear-gradient(180deg, #FCE7F1 0%, #F5DDF2 50%, #E7D6F9 100%)',
            }}
          >
            {/* Active Falling Items with generous mobile touch hitbox */}
            {gameState === 'PLAYING' &&
              items.map((item) => {
                const cfg = ITEM_CONFIG[item.kind];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onPointerDown={(e) => catchByTap(item.id, e)}
                    aria-label={`Catch ${cfg.label} for +1 point`}
                    className="absolute top-0 w-16 h-16 flex items-center justify-center rounded-full cursor-pointer active:scale-110"
                    style={{
                      left: `${item.x}%`,
                      transform: `translate3d(-50%, ${item.y}px, 0)`,
                    }}
                  >
                    <span
                      className="text-3xl sm:text-[34px] leading-none"
                      style={{
                        filter: 'drop-shadow(0 5px 10px rgba(154, 72, 118, 0.28))',
                      }}
                    >
                      {cfg.emoji}
                    </span>
                  </button>
                );
              })}

            {/* Satisfying "+1" Floating Popups */}
            {pops.map((pop) => (
              <span
                key={pop.id}
                aria-hidden="true"
                className="animate-pop-float pointer-events-none absolute font-bold text-base text-[#9E356B] bg-white/85 px-2 py-0.5 rounded-full border border-[#EABBD2] shadow-sm tabular-nums"
                style={{
                  left: `${pop.x}%`,
                  top: `${Math.max(24, pop.y)}px`,
                  transform: 'translateX(-50%)',
                }}
              >
                {pop.label}
              </span>
            ))}

            {/* Draggable Pearlescent Catcher Basket */}
            {gameState === 'PLAYING' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-0 w-26 h-11 rounded-full border-2 border-white bg-gradient-to-r from-[#B84C82]/92 via-[#D07A86]/92 to-[#A369C8]/92 flex items-center justify-center shadow-[0_8px_22px_rgba(158,53,107,0.35)]"
                style={{
                  left: `${catcherX}%`,
                  transform: 'translate3d(-50%, 0, 0)',
                }}
              >
                <span className="text-[11px] font-semibold tracking-wider text-white">
                  CATCHER ✨
                </span>
              </div>
            )}

            {/* TITLE / IDLE OVERLAY */}
            {gameState === 'IDLE' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-white/62 backdrop-blur-[4px]">
                <div className="flex items-center gap-5 text-4xl mb-4">
                  <span>🌷</span>
                  <span>🌕</span>
                  <span>🩺</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#351431] mb-2">
                  Ready, Future Doctor?
                </h3>
                <p className="text-xs sm:text-sm text-[#66365E] max-w-xs mb-6 leading-relaxed">
                  You have 20 seconds. Tap falling tulips, full moons &amp; stethoscopes — or slide the glowing catcher below!
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#9E356B] via-[#BA4C82] to-[#C87478] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer shadow-[0_12px_26px_-6px_rgba(158,53,107,0.45)] whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Game</span>
                </button>
              </div>
            )}

            {/* GAME OVER OVERLAY */}
            {gameState === 'GAME_OVER' && (() => {
              const predictedRank = Math.max(1, score - 10);
              return (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-5 sm:p-6 text-center bg-white/86 backdrop-blur-md">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFF2E8] border border-[#E6BE9E] flex items-center justify-center mb-2.5 shadow-sm">
                    <Trophy className="w-5 h-5 text-[#C67B48]" />
                  </div>
                  <p className="text-xs font-semibold text-[#9A4876] mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C67B48]" />
                    Round Complete · Score: {score}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#351431] max-w-md leading-snug text-balance mb-3">
                    Score: {score} — Bina padhe itna score? Confirmed NEET 2027 Topper! 🩺🏆
                  </h3>
                  <div className="rounded-2xl bg-[#FFF4F8] border border-[#EBC0D5] px-4 py-2.5 mb-5 max-w-sm">
                    <p className="text-xs sm:text-sm font-semibold text-[#8C285B] leading-snug">
                      AIR {predictedRank} — Hope so NEET 2027 mein itna hi rank aaye tera! 🩺✨
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={startGame}
                    className="btn-shimmer inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#9E356B] via-[#BA4C82] to-[#C87478] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer shadow-[0_12px_26px_-6px_rgba(158,53,107,0.45)] whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Play Again</span>
                  </button>
                </div>
              );
            })()}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
