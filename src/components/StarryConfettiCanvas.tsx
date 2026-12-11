import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface ConfettiHandle {
  burst: (options?: {
    originX?: number;
    originY?: number;
    count?: number;
    emojis?: string[];
  }) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  swayPhase: number;
  swayAmp: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: 'star' | 'circle' | 'heart' | 'petal' | 'emoji';
  emoji?: string;
  alpha: number;
  decay: number;
}

const COLORS = [
  '#E08E9E', // blush rose
  '#D89A6C', // rose gold
  '#F2C18D', // champagne gold
  '#B88CE0', // soft lavender
  '#C95283', // deep roseberry
  '#FFFFFF', // pearl white
];

const PETAL_COLORS = [
  '#F9A8D4', // pastel pink
  '#FDA4AF', // rose coral
  '#FDE047', // sunny tulip yellow
  '#D8B4FE', // soft lavender
  '#FFF5F7', // pearl petal
  '#EAB998', // rose gold sparkle
];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  const inner = size * 0.32;
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? size : inner;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(size / 14, size / 14);
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(-8, -4, -10, -11, -4, -11);
  ctx.bezierCurveTo(-1, -11, 0, -8, 0, -7);
  ctx.bezierCurveTo(0, -8, 1, -11, 4, -11);
  ctx.bezierCurveTo(10, -11, 8, -4, 0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTulipPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.95);
  ctx.bezierCurveTo(size * 0.72, -size * 0.45, size * 0.62, size * 0.55, 0, size * 0.95);
  ctx.bezierCurveTo(-size * 0.62, size * 0.55, -size * 0.72, -size * 0.45, 0, -size * 0.95);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Unified 60fps non-blocking celebratory canvas:
 * 1. Global screen tap/touch sparkles & mini tulip/rose petals floating up smoothly
 * 2. Celebratory starry, heart, and emoji confetti bursts on button/game/outro triggers
 */
export const StarryConfettiCanvas = forwardRef<ConfettiHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const runLoop = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.clearRect(0, 0, width, height);
    const list = particlesRef.current;

    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.swayPhase += 0.08;
      p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.985;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > height + 50 || p.y < -60) {
        list.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
      ctx.fillStyle = p.color;

      if (p.shape === 'emoji' && p.emoji) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * 0.4);
        ctx.font = `${Math.round(p.size * 2.2)}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.emoji, 0, 0);
        ctx.restore();
      } else if (p.shape === 'star') {
        drawFourPointStar(ctx, p.x, p.y, p.size, p.rotation);
      } else if (p.shape === 'heart') {
        drawHeart(ctx, p.x, p.y, p.size, p.rotation);
      } else if (p.shape === 'petal') {
        drawTulipPetal(ctx, p.x, p.y, p.size, p.rotation);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;

    if (list.length > 0) {
      rafRef.current = requestAnimationFrame(runLoop);
    } else {
      rafRef.current = null;
    }
  };

  const ensureRunning = () => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(runLoop);
    }
  };

  useImperativeHandle(ref, () => ({
    burst(options) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const ox = options?.originX ?? width * 0.5;
      const oy = options?.originY ?? height * 0.45;
      const count = options?.count ?? (width < 640 ? 48 : 72);
      const emojis = options?.emojis;

      const baseShapes: Particle['shape'][] = ['star', 'petal', 'heart', 'circle'];

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.6 + Math.random() * 8.0;
        const useEmoji = Boolean(emojis && emojis.length > 0 && i % 3 === 0);

        particlesRef.current.push({
          x: ox + (Math.random() - 0.5) * 32,
          y: oy + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.8,
          gravity: 0.15,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: 0,
          size: useEmoji ? 7.5 + Math.random() * 4.5 : 4.5 + Math.random() * 6.5,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          shape: useEmoji
            ? 'emoji'
            : baseShapes[Math.floor(Math.random() * baseShapes.length)],
          emoji: useEmoji && emojis ? emojis[Math.floor(Math.random() * emojis.length)] : undefined,
          alpha: 1,
          decay: 0.01 + Math.random() * 0.009,
        });
      }

      // Cap total particles for silky mobile 60fps
      if (particlesRef.current.length > 220) {
        particlesRef.current.splice(0, particlesRef.current.length - 220);
      }

      ensureRunning();
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Global gentle Touch/Tap Effect: tiny pastel sparkles & mini rose/tulip petals float up
    const handleGlobalTap = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const ox = e.clientX;
      const oy = e.clientY;
      const count = 8;

      for (let i = 0; i < count; i++) {
        const isPetal = i % 2 === 0;
        const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 1.0 + Math.random() * 2.1;

        particlesRef.current.push({
          x: ox + (Math.random() - 0.5) * 12,
          y: oy + (Math.random() - 0.5) * 10,
          vx: Math.cos(spreadAngle) * speed,
          vy: Math.sin(spreadAngle) * speed - 0.55,
          gravity: -0.022, // floats gracefully upward
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: isPetal ? 0.42 : 0.16,
          size: isPetal ? 4.6 + Math.random() * 3.2 : 3.2 + Math.random() * 3.4,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.1,
          color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
          shape: isPetal ? 'petal' : 'star',
          alpha: 0.92,
          decay: 0.017 + Math.random() * 0.01,
        });
      }

      if (particlesRef.current.length > 220) {
        particlesRef.current.splice(0, particlesRef.current.length - 220);
      }

      ensureRunning();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointerdown', handleGlobalTap, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handleGlobalTap);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none block w-full h-full"
    />
  );
});

StarryConfettiCanvas.displayName = 'StarryConfettiCanvas';
