import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Orbit, Play, Pause, Plus, RotateCcw, Sliders } from 'lucide-react';
import type { ToneId } from '../data/projects';

type ToyId = 'tape' | 'rhythm' | 'gravity';

interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
}

const TONE_ACCENT_HEX: Record<ToneId, string> = {
  amber: '#f59e0b',
  crimson: '#f43f5e',
  violet: '#8b5cf6',
  emerald: '#10b981',
  cyan: '#38bdf8',
  mono: '#e4e4e7',
};

function generateInitialCandles(count = 22): Candle[] {
  const arr: Candle[] = [];
  let prev = 100;
  for (let i = 0; i < count; i++) {
    const delta = (Math.random() - 0.48) * 5.5;
    const open = prev;
    const close = Math.max(72, Math.min(132, open + delta));
    const high = Math.max(open, close) + Math.random() * 2.8;
    const low = Math.min(open, close) - Math.random() * 2.8;
    arr.push({ open, high, low, close });
    prev = close;
  }
  return arr;
}

function nextCandle(prevClose: number, regime: 'calm' | 'trend' | 'volatile'): Candle {
  const drift = regime === 'trend' ? 0.8 : 0;
  const vol = regime === 'volatile' ? 9.5 : regime === 'trend' ? 5.2 : 3.2;
  const delta = (Math.random() - 0.5) * vol + drift;
  const open = prevClose;
  const close = Math.max(66, Math.min(144, open + delta));
  const high = Math.max(open, close) + Math.random() * (vol * 0.45);
  const low = Math.min(open, close) - Math.random() * (vol * 0.45);
  return { open, high, low, close };
}

/**
 * Toy 1: Minimal Price Tape Sandbox (subtle nod to trading, genuinely fun to play with)
 */
function TapeToy() {
  const [candles, setCandles] = useState<Candle[]>(() => generateInitialCandles(24));
  const [regime, setRegime] = useState<'calm' | 'trend' | 'volatile'>('trend');
  const [running, setRunning] = useState(true);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [entry, setEntry] = useState<{ side: 'LONG' | 'SHORT'; price: number } | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setCandles((prev) => {
        const last = prev[prev.length - 1];
        return [...prev.slice(1), nextCandle(last.close, regime)];
      });
    }, 900);
    return () => clearInterval(id);
  }, [running, regime]);

  const activeCandle = hoverIdx !== null ? candles[hoverIdx] : candles[candles.length - 1];
  const lastClose = candles[candles.length - 1].close;

  const minLow = Math.min(...candles.map((c) => c.low)) - 2;
  const maxHigh = Math.max(...candles.map((c) => c.high)) + 2;
  const range = Math.max(10, maxHigh - minLow);
  const toY = (val: number) => 185 - ((val - minLow) / range) * 160;

  const pnl = entry
    ? entry.side === 'LONG'
      ? lastClose - entry.price
      : entry.price - lastClose
    : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs text-zinc-400">
          <span>O {activeCandle.open.toFixed(2)}</span>
          <span>H {activeCandle.high.toFixed(2)}</span>
          <span>L {activeCandle.low.toFixed(2)}</span>
          <span className="text-white">C {activeCandle.close.toFixed(2)}</span>
          {pnl !== null && (
            <span
              className={`ml-2 rounded-full px-2.5 py-0.5 text-[11px] ${
                pnl >= 0 ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'
              }`}
            >
              {entry?.side} {pnl >= 0 ? '+' : ''}
              {pnl.toFixed(2)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['calm', 'trend', 'volatile'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegime(r)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono-code text-[11px] capitalize transition-colors ${
                regime === r
                  ? 'border-white/25 bg-white/10 text-white'
                  : 'border-white/10 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {r}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setRunning((s) => !s)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-code text-[11px] text-zinc-200 hover:border-white/30"
          >
            {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{running ? 'Pause' : 'Run'}</span>
          </button>
        </div>
      </div>

      {/* SVG Candle Canvas */}
      <div
        className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#060609] p-3"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <svg viewBox="0 0 600 200" className="h-52 w-full">
          {/* Entry horizontal reference line */}
          {entry && (
            <line
              x1="0"
              y1={toY(entry.price)}
              x2="600"
              y2={toY(entry.price)}
              stroke="var(--accent)"
              strokeDasharray="4 4"
              strokeOpacity="0.7"
            />
          )}

          {candles.map((c, idx) => {
            const x = 18 + idx * 24;
            const yTop = toY(Math.max(c.open, c.close));
            const yBot = toY(Math.min(c.open, c.close));
            const bull = c.close >= c.open;
            const hovered = hoverIdx === idx;
            return (
              <g
                key={idx}
                onMouseEnter={() => setHoverIdx(idx)}
                className="cursor-crosshair"
              >
                <rect x={x - 10} y={0} width={20} height={200} fill="transparent" />
                {hovered && (
                  <line
                    x1={x}
                    y1={10}
                    x2={x}
                    y2={190}
                    stroke="rgba(255,255,255,0.12)"
                  />
                )}
                <line
                  x1={x}
                  y1={toY(c.high)}
                  x2={x}
                  y2={toY(c.low)}
                  stroke={bull ? 'var(--accent)' : 'rgba(255,255,255,0.35)'}
                  strokeWidth={hovered ? 2 : 1.4}
                />
                <rect
                  x={x - 6}
                  y={yTop}
                  width={12}
                  height={Math.max(4, yBot - yTop)}
                  rx={2}
                  fill={bull ? 'var(--accent)' : 'rgba(255,255,255,0.22)'}
                  opacity={hovered ? 1 : 0.88}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Paper Position Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEntry({ side: 'LONG', price: lastClose })}
            className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }}
          >
            Simulate Long
          </button>
          <button
            type="button"
            onClick={() => setEntry({ side: 'SHORT', price: lastClose })}
            className="cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/30"
          >
            Simulate Short
          </button>
          {entry && (
            <button
              type="button"
              onClick={() => setEntry(null)}
              className="cursor-pointer rounded-full px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
            >
              Close
            </button>
          )}
        </div>
        <span className="font-mono-code text-[11px] text-zinc-500">
          Hover bars to inspect · Click to test entries
        </span>
      </div>
    </div>
  );
}

/**
 * Toy 2: Interactive Rhythm & Wave Pad (subtle nod to video-cut timing)
 */
function RhythmToy() {
  const [bpm, setBpm] = useState(118);
  const [activeBars, setActiveBars] = useState<boolean[]>(() =>
    Array.from({ length: 16 }, (_, i) => i % 4 === 0 || i === 10 || i === 14)
  );
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const stepMs = (60 / bpm / 4) * 1000;
    const id = setInterval(() => {
      setStep((prev) => (prev + 1) % 16);
    }, stepMs);
    return () => clearInterval(id);
  }, [playing, bpm]);

  const toggleBar = (idx: number) => {
    setActiveBars((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 font-mono-code text-xs text-zinc-400">
          <span>TEMPO {bpm} BPM</span>
          <span>·</span>
          <span className="text-white">FRAME {String(step + 1).padStart(2, '0')} / 16</span>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="range"
            min={70}
            max={165}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            aria-label="Tempo BPM"
            className="w-24 accent-amber-400"
          />
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono-code text-[11px] text-zinc-200 hover:border-white/30"
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      {/* 16 Interactive Equalizer / Cut Pads */}
      <div className="grid grid-cols-8 gap-2 rounded-xl border border-white/[0.08] bg-[#060609] p-4 sm:grid-cols-16 sm:gap-2.5">
        {activeBars.map((on, i) => {
          const isCurrent = step === i;
          const heightPct = isCurrent && on ? 94 : on ? 64 : isCurrent ? 42 : 20;
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggleBar(i)}
              aria-label={`Toggle beat step ${i + 1}`}
              className="group relative flex h-40 cursor-pointer flex-col items-center justify-end rounded-lg border border-white/[0.06] bg-white/[0.02] p-1.5 transition-colors hover:border-white/20"
            >
              <div
                className="w-full rounded-md transition-all duration-150"
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: on
                    ? 'var(--accent)'
                    : isCurrent
                      ? 'rgba(255,255,255,0.35)'
                      : 'rgba(255,255,255,0.1)',
                  boxShadow: isCurrent && on ? '0 0 18px var(--accent-ring)' : undefined,
                }}
              />
              <span className="mt-2 font-mono-code text-[9px] text-zinc-500">
                {String(i + 1).padStart(2, '0')}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono-code text-[11px] text-zinc-500">
        <span>Click any column to toggle accents</span>
        <button
          type="button"
          onClick={() =>
            setActiveBars(Array.from({ length: 16 }, () => Math.random() > 0.55))
          }
          className="cursor-pointer text-zinc-300 hover:text-white"
        >
          Randomize Pattern
        </button>
      </div>
    </div>
  );
}

function createNodes() {
  return Array.from({ length: 28 }, (_, i) => ({
    x: 40 + Math.random() * 520,
    y: 30 + Math.random() * 170,
    vx: (Math.random() - 0.5) * 1.1,
    vy: (Math.random() - 0.5) * 1.1,
    r: 2 + Math.random() * 2.5,
    accent: i % 4 === 0,
  }));
}

/**
 * Toy 3: Interactive Gravity Box (subtle space physics playground)
 */
function GravityToy({ tone }: { tone: ToneId }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nodesRef = useRef(createNodes());
  const [count, setCount] = useState(28);
  const toneRef = useRef(tone);

  useEffect(() => {
    toneRef.current = tone;
  }, [tone]);

  const resetNodes = () => {
    const arr = createNodes();
    nodesRef.current = arr;
    setCount(arr.length);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const pointer = { x: 300, y: 115, active: false };

    const updateDims = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(300, rect.width);
      canvas.height = Math.max(200, rect.height);
    };
    updateDims();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      nodesRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 2.4,
        vy: (Math.random() - 0.5) * 2.4,
        r: 3 + Math.random() * 2,
        accent: true,
      });
      if (nodesRef.current.length > 65) nodesRef.current.shift();
      setCount(nodesRef.current.length);
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', updateDims);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const accentHex = TONE_ACCENT_HEX[toneRef.current];

      ctx.fillStyle = 'rgba(6, 6, 9, 0.36)';
      ctx.fillRect(0, 0, w, h);

      const list = nodesRef.current;
      for (let i = 0; i < list.length; i++) {
        const n = list[i];

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.max(24, Math.hypot(dx, dy));
          if (dist < 170) {
            n.vx += (dx / dist) * 0.14;
            n.vy += (dy / dist) * 0.14;
          }
        }

        n.vx *= 0.992;
        n.vy *= 0.992;
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 8 || n.x > w - 8) n.vx *= -1;
        if (n.y < 8 || n.y > h - 8) n.vy *= -1;
        n.x = Math.max(8, Math.min(w - 8, n.x));
        n.y = Math.max(8, Math.min(h - 8, n.y));

        // Connect nearby nodes
        for (let j = i + 1; j < list.length; j++) {
          const m = list[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 85) {
            ctx.strokeStyle = n.accent || m.accent ? accentHex : 'rgba(255,255,255,0.4)';
            ctx.globalAlpha = (1 - d / 85) * 0.35;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;

        ctx.fillStyle = n.accent ? accentHex : '#e4e4e7';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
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
      window.removeEventListener('resize', updateDims);
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between font-mono-code text-xs text-zinc-400">
        <span>PARTICLES: {count}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              nodesRef.current.push({
                x: 120 + Math.random() * 240,
                y: 60 + Math.random() * 100,
                vx: (Math.random() - 0.5) * 2.2,
                vy: (Math.random() - 0.5) * 2.2,
                r: 3.5,
                accent: true,
              });
              setCount(nodesRef.current.length);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] text-zinc-200 hover:border-white/30"
          >
            <Plus className="h-3 w-3" />
            <span>Spawn</span>
          </button>
          <button
            type="button"
            onClick={resetNodes}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-[11px] text-zinc-400 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        data-target="true"
        className="h-56 w-full cursor-crosshair rounded-xl border border-white/[0.08] bg-[#060609]"
      />

      <p className="font-mono-code text-[11px] text-zinc-500">
        Move cursor to pull nearby nodes · Click inside the box to spawn more
      </p>
    </div>
  );
}

export function SandboxSection({ tone }: { tone: ToneId }) {
  const [activeToy, setActiveToy] = useState<ToyId>('tape');

  const tabs = useMemo(
    () => [
      { id: 'tape' as const, label: 'Price Tape', icon: Activity },
      { id: 'rhythm' as const, label: 'Beat Grid', icon: Sliders },
      { id: 'gravity' as const, label: 'Gravity Box', icon: Orbit },
    ],
    []
  );

  return (
    <section id="sandbox" className="relative border-t border-white/[0.06] px-6 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono-code text-xs tracking-[0.22em] text-zinc-500">
              03 · INTERACTIVE SANDBOX
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Something to{' '}
              <span
                className="font-editorial font-normal italic"
                style={{ color: 'var(--accent)' }}
              >
                mess around with
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b10]/85 p-1.5 backdrop-blur-md">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeToy === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveToy(tab.id)}
                  className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sandbox-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/10"
                    />
                  )}
                  <Icon
                    className="relative z-10 h-3.5 w-3.5"
                    style={{ color: active ? 'var(--accent)' : undefined }}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-card rounded-2xl p-6 sm:p-8"
        >
          {activeToy === 'tape' && <TapeToy />}
          {activeToy === 'rhythm' && <RhythmToy />}
          {activeToy === 'gravity' && <GravityToy tone={tone} />}
        </motion.div>
      </div>
    </section>
  );
}
