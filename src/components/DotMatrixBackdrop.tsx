import { useEffect, useRef } from 'react';
import type { ToneId } from '../data/projects';

const TONE_RGB: Record<ToneId, { r: number; g: number; b: number }> = {
  amber: { r: 245, g: 158, b: 11 },
  crimson: { r: 244, g: 63, b: 94 },
  violet: { r: 139, g: 92, b: 246 },
  emerald: { r: 16, g: 185, b: 129 },
  cyan: { r: 56, g: 189, b: 248 },
  mono: { r: 228, g: 228, b: 231 },
};

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Interactive dark dot-matrix grid with cursor proximity illumination,
 * soft top-right ambient radial glow, and delicate click waves.
 */
export function DotMatrixBackdrop({ tone }: { tone: ToneId }) {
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

    const pointer = { x: w * 0.65, y: h * 0.3, tx: w * 0.65, ty: h * 0.3, active: false };
    const ripples: Ripple[] = [];

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };

    const onDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 10, alpha: 0.45 });
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    const spacing = 34;

    const render = (now: number) => {
      const rgb = TONE_RGB[toneRef.current];
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;

      ctx.clearRect(0, 0, w, h);

      // Soft warm ambient glow anchored top-right + following subtle pointer drift
      const gx = w * 0.72 + Math.sin(now * 0.00035) * 40;
      const gy = h * 0.18 + Math.cos(now * 0.00028) * 24;
      const bgGlow = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(w, h) * 0.65);
      bgGlow.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.14)`);
      bgGlow.addColorStop(0.5, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.03)`);
      bgGlow.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, w, h);

      // Cursor hover spotlight
      if (pointer.active) {
        const spot = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
        spot.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.09)`);
        spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, w, h);
      }

      // Interactive dot matrix
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      const offsetX = (w % spacing) * 0.5;
      const offsetY = (h % spacing) * 0.5;

      for (let r = 0; r < rows; r++) {
        const py = offsetY + r * spacing;
        for (let c = 0; c < cols; c++) {
          const px = offsetX + c * spacing;
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const dist = Math.hypot(dx, dy);

          let boost = 0;
          if (pointer.active && dist < 180) {
            boost = (1 - dist / 180) * 0.72;
          }

          // Wave boost from click ripples
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const rd = Math.abs(Math.hypot(px - rp.x, py - rp.y) - rp.radius);
            if (rd < 42) {
              boost = Math.max(boost, (1 - rd / 42) * rp.alpha);
            }
          }

          const radius = 1 + boost * 1.4;
          if (boost > 0.04) {
            ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.14 + boost * 0.65})`;
          } else {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
          }
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Advance click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 6.5;
        ripples[i].alpha *= 0.96;
        if (ripples[i].alpha < 0.015) ripples.splice(i, 1);
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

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
