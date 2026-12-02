import { useEffect, useRef } from 'react';
import type { ToneId } from '../data/projects';

const TONE_HEX: Record<ToneId, { accent: string; secondary: string }> = {
  amber: { accent: '#f59e0b', secondary: '#fbbf24' },
  crimson: { accent: '#f43f5e', secondary: '#fb7185' },
  violet: { accent: '#8b5cf6', secondary: '#38bdf8' },
  emerald: { accent: '#10b981', secondary: '#34d399' },
  cyan: { accent: '#38bdf8', secondary: '#818cf8' },
  mono: { accent: '#e4e4e7', secondary: '#a1a1aa' },
};

interface DustParticle {
  angle: number;
  orbit: number;
  speed: number;
  size: number;
  alpha: number;
  tint: boolean;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  a: number;
}

/**
 * Black hole / event horizon core with glowing accretion corona,
 * drifting orbital space particles, and subtle pointer-reactive ripples.
 */
export function EclipseCanvas({ tone }: { tone: ToneId }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const toneRef = useRef<ToneId>(tone);

  useEffect(() => {
    toneRef.current = tone;
  }, [tone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles: DustParticle[] = Array.from({ length: 85 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      orbit: 0.16 + Math.random() * 0.68,
      speed: (Math.random() * 0.00055 + 0.00014) * (Math.random() > 0.15 ? 1 : -1),
      size: Math.random() * 1.5 + 0.45,
      alpha: Math.random() * 0.45 + 0.1,
      tint: i % 4 === 0,
    }));

    const ripples: Ripple[] = [];
    const pointer = { x: w * 0.58, y: h * 0.46, tx: w * 0.58, ty: h * 0.46 };

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    const onDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, a: 0.34 });
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    const draw = (time: number) => {
      const colors = TONE_HEX[toneRef.current];
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, w, h);

      const minDim = Math.min(w, h);
      // Positioned gracefully so it frames the Hero & page without colliding awkwardly with left text
      const cx = w * 0.56 + (pointer.x - w * 0.5) * 0.045;
      const cy = h * 0.46 + (pointer.y - h * 0.5) * 0.045;
      const blackHoleRadius = Math.max(135, minDim * 0.25);

      // Outer accretion corona
      const corona = ctx.createRadialGradient(
        cx,
        cy,
        blackHoleRadius * 0.88,
        cx,
        cy,
        blackHoleRadius * 2.65
      );
      corona.addColorStop(0, `${colors.accent}2c`);
      corona.addColorStop(0.35, `${colors.secondary}10`);
      corona.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(cx, cy, blackHoleRadius * 2.65, 0, Math.PI * 2);
      ctx.fill();

      // Thin tilted accretion ellipse
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18 + Math.sin(time * 0.0003) * 0.03);
      ctx.strokeStyle = `${colors.accent}38`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, blackHoleRadius * 1.55, blackHoleRadius * 0.38, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Breathing event-horizon ring
      const breathe = 1 + Math.sin(time * 0.0009) * 0.015;
      ctx.strokeStyle = `${colors.accent}60`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, blackHoleRadius * breathe, 0, Math.PI * 2);
      ctx.stroke();

      // Event-horizon dark core
      ctx.fillStyle = '#050507';
      ctx.beginPath();
      ctx.arc(cx, cy, blackHoleRadius * 0.96, 0, Math.PI * 2);
      ctx.fill();

      // Drifting orbital space particles
      const maxOrbit = Math.max(w, h) * 0.72;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.speed;
        const rx = cx + Math.cos(p.angle) * (p.orbit * maxOrbit);
        const ry = cy + Math.sin(p.angle) * (p.orbit * maxOrbit * 0.56);
        ctx.fillStyle = p.tint ? colors.accent : '#e4e4e7';
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(rx, ry, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Click sonar ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.8;
        rp.a *= 0.965;
        ctx.strokeStyle = colors.accent;
        ctx.globalAlpha = rp.a;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        if (rp.a < 0.01) ripples.splice(i, 1);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
