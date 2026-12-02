import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { ToneId } from '../data/projects';

const TONE_HEX: Record<ToneId, string> = {
  amber: '#f59e0b',
  crimson: '#f43f5e',
  violet: '#8b5cf6',
  emerald: '#10b981',
  cyan: '#38bdf8',
  mono: '#e4e4e7',
};

const APP_PILLS = ['Offline-first', 'Keyboard-driven', 'Fast cold-start', 'Clean dark UI'];
const TERMINAL_LINES = [
  '$ build --target desktop --strip-bloat',
  '> compiled modules in 0.18s',
  '$ pipeline --watch ./takes',
  '> zero warnings · standing by',
];

function MiniGravityCanvas({ tone }: { tone: ToneId }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const toneRef = useRef(tone);

  useEffect(() => {
    toneRef.current = tone;
  }, [tone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pts = Array.from({ length: 18 }, (_, i) => ({
      x: 20 + Math.random() * 260,
      y: 20 + Math.random() * 90,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      accent: i % 3 === 0,
    }));

    const pointer = { x: 150, y: 65, active: false };
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(240, rect.width);
      canvas.height = Math.max(120, rect.height);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pts.push({
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        vx: (Math.random() - 0.5) * 1.8,
        vy: (Math.random() - 0.5) * 1.8,
        accent: true,
      });
      if (pts.length > 34) pts.shift();
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const hex = TONE_HEX[toneRef.current];

      ctx.fillStyle = 'rgba(6, 6, 9, 0.35)';
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d = Math.max(20, Math.hypot(dx, dy));
          if (d < 130) {
            p.vx += (dx / d) * 0.1;
            p.vy += (dy / d) * 0.1;
          }
        }
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 6 || p.x > w - 6) p.vx *= -1;
        if (p.y < 6 || p.y > h - 6) p.vy *= -1;

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 68) {
            ctx.strokeStyle = p.accent || q.accent ? hex : 'rgba(255,255,255,0.35)';
            ctx.globalAlpha = (1 - dist / 68) * 0.32;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = p.accent ? hex : '#e4e4e7';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.accent ? 2.6 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-32 w-full rounded-xl border border-white/[0.06] bg-[#060609]"
    />
  );
}

export function CraftSection({ tone }: { tone: ToneId }) {
  const [selectedPill, setSelectedPill] = useState(APP_PILLS[0]);
  const [waveStep, setWaveStep] = useState(0);
  const [cmdIdx, setCmdIdx] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => setWaveStep((s) => (s + 1) % 12), 260);
    const t2 = setInterval(() => setCmdIdx((c) => (c + 1) % TERMINAL_LINES.length), 1800);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, []);

  const spotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="craft" className="relative border-t border-white/[0.06] px-6 py-24 sm:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-[1440px] xl:pr-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono-code text-xs tracking-[0.22em] text-zinc-500">03 · CRAFT &amp; DETAILS</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Built simply{' '}
            <span className="font-editorial font-normal italic" style={{ color: 'var(--accent)' }}>
              for the fun of it.
            </span>
          </h2>
        </motion.div>

        {/* Balanced 12-Column Interactive Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Card 1: Philosophy */}
          <motion.div
            data-target="true"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            onMouseMove={spotlightMove}
            className="glass-card group relative overflow-hidden rounded-2xl p-7 transition-colors hover:border-white/20 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), var(--accent-soft), transparent 60%)',
              }}
            />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <span className="font-mono-code text-[11px] text-zinc-500">APPROACH</span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Zero bloat. Dark mode only.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  No corporate templates. I make apps, software, and websites purely because turning
                  clean ideas into responsive dark interfaces is fun — with a video editor&apos;s
                  sense of timing and a trader&apos;s patience for clean setups.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 font-mono-code text-xs text-zinc-500">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                <span>APPS · SOFTWARE · WEBSITES</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Apps Interactive Pills */}
          <motion.div
            data-target="true"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            onMouseMove={spotlightMove}
            className="glass-card group relative overflow-hidden rounded-2xl p-7 transition-colors hover:border-white/20 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), var(--accent-soft), transparent 60%)',
              }}
            />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between font-mono-code text-[11px] text-zinc-500">
                  <span>01 // APPS</span>
                  <span style={{ color: 'var(--accent)' }}>{selectedPill}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Snappy tools made to feel effortless
                </h3>
                <p className="mt-2 max-w-xl text-sm text-zinc-400">
                  Mobile and desktop companions focused on instant launch, crisp feedback, and zero
                  visual noise.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {APP_PILLS.map((pill) => {
                  const active = selectedPill === pill;
                  return (
                    <button
                      key={pill}
                      type="button"
                      onClick={() => setSelectedPill(pill)}
                      className={`cursor-pointer rounded-full border px-4 py-2 font-mono-code text-xs transition-all ${
                        active
                          ? 'border-white/30 bg-white/10 text-white'
                          : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {pill}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Card 3: Software Live Terminal */}
          <motion.div
            data-target="true"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            onMouseMove={spotlightMove}
            className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-white/20 lg:col-span-4"
          >
            <div className="font-mono-code text-[11px] text-zinc-500">02 // SOFTWARE</div>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Desktop utilities &amp; scripts
            </h3>
            <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#060609] p-3.5 font-mono-code text-xs">
              {TERMINAL_LINES.map((line, i) => (
                <div
                  key={line}
                  className={`truncate py-0.5 transition-colors duration-300 ${
                    i === cmdIdx ? 'text-white' : 'text-zinc-600'
                  }`}
                >
                  {i === cmdIdx && (
                    <span className="mr-1.5" style={{ color: 'var(--accent)' }}>
                      ●
                    </span>
                  )}
                  {line}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Websites Motion Pacing */}
          <motion.div
            data-target="true"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            onMouseMove={spotlightMove}
            className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-white/20 lg:col-span-4"
          >
            <div className="font-mono-code text-[11px] text-zinc-500">03 // WEBSITES</div>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Motion with clean rhythm
            </h3>
            <div className="mt-4 flex h-32 items-end gap-1.5 rounded-xl border border-white/[0.06] bg-[#060609] p-3.5">
              {Array.from({ length: 12 }, (_, idx) => {
                const active = idx === waveStep;
                const h = 26 + Math.abs(Math.sin((waveStep + idx) * 0.55)) * 66;
                return (
                  <div
                    key={idx}
                    className="flex-1 rounded-t-sm transition-all duration-200"
                    style={{
                      height: `${h}%`,
                      backgroundColor: active ? 'var(--accent)' : 'rgba(255,255,255,0.14)',
                    }}
                  />
                );
              })}
            </div>
          </motion.div>

          {/* Card 5: Subtle Space Particle Toy */}
          <motion.div
            data-target="true"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-white/20 lg:col-span-4"
          >
            <div className="flex items-center justify-between font-mono-code text-[11px] text-zinc-500">
              <span>04 // DRIFT</span>
              <span>CLICK TO SPAWN</span>
            </div>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Interactive canvas play
            </h3>
            <div className="mt-4">
              <MiniGravityCanvas tone={tone} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
