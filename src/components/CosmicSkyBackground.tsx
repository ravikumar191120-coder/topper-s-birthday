import { useEffect, useRef } from 'react';

interface BokehOrb {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  pulsePhase: number;
  pulseSpeed: number;
  hasRim: boolean;
}

interface FloatingPetal {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  swayPhase: number;
  swaySpeed: number;
  color: string;
  alpha: number;
}

interface RoseSparkle {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  phase: number;
  twinkleSpeed: number;
  color: string;
}

interface ShootingStardust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  alpha: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const inner = size * 0.26;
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

function drawDriftingPetal(ctx: CanvasRenderingContext2D, p: FloatingPetal) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  // Subtle 3D flutter scale via swayPhase
  const flutter = 0.65 + Math.abs(Math.sin(p.swayPhase)) * 0.35;
  ctx.scale(1, flutter);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.bezierCurveTo(
    p.size * 0.78,
    -p.size * 0.42,
    p.size * 0.65,
    p.size * 0.58,
    0,
    p.size
  );
  ctx.bezierCurveTo(
    -p.size * 0.65,
    p.size * 0.58,
    -p.size * 0.78,
    -p.size * 0.42,
    0,
    -p.size
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Rich, Living 60fps Dreamy Pastel Pink & Pearl Moon Sky:
 * - Soft drifting aurora silk light clouds
 * - Gently tumbling pastel rose/tulip petals carried by the breeze
 * - Luminous pearl bokeh bubbles with soft glass rims
 * - Twinkling rose-gold & champagne sparkles
 * - Occasional graceful pearl-gold shooting stardust trails
 */
export function CosmicSkyBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;
    let isVisible = true;

    const orbPalette = [
      '255, 255, 255', // pearl white
      '255, 198, 222', // dreamy blush
      '248, 214, 184', // warm champagne rose-gold
      '216, 194, 249', // warm lavender
    ];

    const petalPalette = [
      '#F9A8D4', // pastel rose
      '#FBCFE8', // soft blush petal
      '#FDA4AF', // coral pink
      '#E9D5FF', // lavender petal
      '#FFFFFF', // pearl blossom
    ];

    const sparklePalette = [
      '#D48E72', // rose gold
      '#E09F72', // warm gold
      '#FFFFFF', // bright pearl
      '#CF6E9C', // rosy twinkle
    ];

    let orbs: BokehOrb[] = [];
    let petals: FloatingPetal[] = [];
    let sparkles: RoseSparkle[] = [];
    let meteors: ShootingStardust[] = [];
    let nextMeteorAt = performance.now() + 2800;

    const initParticles = () => {
      const isMobile = width < 768;
      const orbCount = isMobile ? 16 : 26;
      const petalCount = isMobile ? 16 : 26;
      const sparkleCount = isMobile ? 34 : 56;

      orbs = Array.from({ length: orbCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: (isMobile ? 22 : 30) + Math.random() * (isMobile ? 42 : 66),
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(Math.random() * 0.22 + 0.06),
        color: orbPalette[Math.floor(Math.random() * orbPalette.length)],
        alpha: 0.24 + Math.random() * 0.28,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.0009 + Math.random() * 0.0009,
        hasRim: idx % 3 === 0,
      }));

      petals = Array.from({ length: petalCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: (isMobile ? 5.2 : 6.2) + Math.random() * 4.8,
        vx: 0.22 + Math.random() * 0.36,
        vy: 0.38 + Math.random() * 0.48,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.018 + Math.random() * 0.016,
        color: petalPalette[Math.floor(Math.random() * petalPalette.length)],
        alpha: 0.38 + Math.random() * 0.34,
      }));

      sparkles = Array.from({ length: sparkleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 3.0 + Math.random() * 5.0,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -(Math.random() * 0.25 + 0.08),
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.002 + Math.random() * 0.0022,
        color: sparklePalette[Math.floor(Math.random() * sparklePalette.length)],
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.7 + width * 0.15;
      const startY = Math.random() * height * 0.32;
      const speed = 5.4 + Math.random() * 3.4;
      const angle = Math.PI * 0.76 + (Math.random() - 0.5) * 0.2;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 64 + Math.random() * 44,
        life: 0,
        maxLife: 48 + Math.random() * 18,
      });
    };

    const renderFrame = (now: number) => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      // 1. Dreamy pearlescent bokeh orbs & subtle glass bubbles
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        if (!prefersReducedMotion) {
          o.x += o.vx;
          o.y += o.vy;
          if (o.y < -o.r) {
            o.y = height + o.r;
            o.x = Math.random() * width;
          }
          if (o.x < -o.r) o.x = width + o.r;
          if (o.x > width + o.r) o.x = -o.r;
        }
        const dynamicAlpha = prefersReducedMotion
          ? o.alpha
          : o.alpha + Math.sin(now * o.pulseSpeed + o.pulsePhase) * 0.09;
        const clamped = Math.max(0.08, Math.min(0.55, dynamicAlpha));

        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        grad.addColorStop(0, `rgba(${o.color}, ${clamped.toFixed(3)})`);
        grad.addColorStop(0.58, `rgba(${o.color}, ${(clamped * 0.42).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${o.color}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();

        // Delicate luminous bubble rim on select orbs
        if (o.hasRim) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(clamped * 0.55).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(o.x, o.y, o.r * 0.62, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 2. Gracefully drifting pastel tulip / rose petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        if (!prefersReducedMotion) {
          p.swayPhase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
          p.y += p.vy;
          p.rot += p.vRot;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) {
            p.x = -20;
          }
        }
        drawDriftingPetal(ctx, p);
      }

      // 3. Twinkling rose-gold & pearl 4-point sparkles
      for (let i = 0; i < sparkles.length; i++) {
        const s = sparkles[i];
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -14) {
            s.y = height + 14;
            s.x = Math.random() * width;
          }
          if (s.x < -14) s.x = width + 14;
          if (s.x > width + 14) s.x = -14;
        }
        const twinkle = prefersReducedMotion
          ? 0.6
          : 0.45 + Math.sin(now * s.twinkleSpeed + s.phase) * 0.42;
        drawSparkle(ctx, s.x, s.y, s.size, Math.max(0.14, twinkle), s.color);
      }

      // 4. Occasional pearl-gold shooting stardust trail
      if (!prefersReducedMotion) {
        if (now >= nextMeteorAt) {
          spawnMeteor();
          nextMeteorAt = now + 4500 + Math.random() * 5000;
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life += 1;

          const progress = m.life / m.maxLife;
          const opacity =
            progress < 0.25 ? progress / 0.25 : 1 - (progress - 0.25) / 0.75;
          const clampedOp = Math.max(0, Math.min(0.85, opacity));

          const mag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / mag) * m.length;
          const tailY = m.y - (m.vy / mag) * m.length;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${clampedOp.toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(232, 168, 138, ${(clampedOp * 0.75).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(244, 184, 212, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (m.life >= m.maxLife) {
            meteors.splice(i, 1);
          }
        }
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible && !prefersReducedMotion) {
        cancelAnimationFrame(animationId);
        animationId = requestAnimationFrame(renderFrame);
      }
    };

    resize();
    if (prefersReducedMotion) {
      renderFrame(performance.now());
    } else {
      animationId = requestAnimationFrame(renderFrame);
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Base Dreamy Pastel Pink, Blush Rose & Warm Lavender Sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(155deg, #FFF0F5 0%, #FDE2E4 30%, #FAD2E1 64%, #E2D1F9 100%)',
        }}
      />

      {/* Slowly Drifting Pastel Aurora Silk Ribbons (GPU-accelerated transform/opacity) */}
      <div
        className="animate-aurora-drift absolute -top-28 -left-24 w-[95vw] h-[55vh] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.88) 0%, rgba(253, 212, 229, 0.55) 48%, transparent 74%)',
        }}
      />
      <div
        className="animate-aurora-drift absolute top-[28%] -right-24 w-[85vw] h-[52vh] rounded-full"
        style={{
          animationDelay: '-4.2s',
          background:
            'radial-gradient(ellipse at center, rgba(226, 209, 249, 0.72) 0%, rgba(250, 210, 225, 0.42) 52%, transparent 76%)',
        }}
      />
      <div
        className="animate-aurora-drift absolute -bottom-28 left-[10%] w-[90vw] h-[50vh] rounded-full"
        style={{
          animationDelay: '-7.5s',
          background:
            'radial-gradient(ellipse at center, rgba(255, 232, 214, 0.65) 0%, rgba(248, 198, 220, 0.35) 54%, transparent 76%)',
        }}
      />

      {/* Live 60fps Drifting Petals, Pearl Bubbles, Sparkles & Shooting Stardust */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
    </div>
  );
}
