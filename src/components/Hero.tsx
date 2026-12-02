import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

type SignalMode = 'tape' | 'cut' | 'orbit';

function LiveSignalCard() {
  const [mode, setMode] = useState<SignalMode>('tape');
  const [tick, setTick] = useState(0);
  const [bars, setBars] = useState<number[]>(() => [
    42, 56, 48, 64, 58, 72, 66, 80, 74, 62, 78, 86, 79, 92,
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1);
      setBars((prev) => {
        const last = prev[prev.length - 1];
        const next = Math.max(24, Math.min(94, last + (Math.random() - 0.46) * 18));
        return [...prev.slice(1), Math.round(next)];
      });
    }, 950);
    return () => clearInterval(id);
  }, []);

  const linePoints = bars
    .map((v, i) => `${12 + i * 24},${112 - v * 0.85}`)
    .join(' ');

  return (
    <motion.div
      data-target="true"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }}
      className="glass-card group relative overflow-hidden rounded-3xl p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/20 sm:p-7"
    >
      {/* Cursor glow inside Hero visual card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--accent-soft), transparent 60%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2 font-mono-code text-xs text-zinc-400">
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <span>SIGNAL // LIVE</span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1">
          {(['tape', 'cut', 'orbit'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`cursor-pointer rounded-full px-2.5 py-1 font-mono-code text-[10px] uppercase transition-colors ${
                mode === m ? 'bg-white/12 text-white' : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Subtle Visual Area */}
      <div className="relative z-10 my-6 flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-[#06060a]/90 px-3">
        {mode === 'tape' && (
          <svg viewBox="0 0 340 120" className="h-full w-full">
            <polyline
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={linePoints}
            />
            {bars.map((v, i) => (
              <circle
                key={i}
                cx={12 + i * 24}
                cy={112 - v * 0.85}
                r={i === bars.length - 1 ? 4 : 2}
                fill={i === bars.length - 1 ? '#ffffff' : 'var(--accent)'}
                opacity={i === bars.length - 1 ? 1 : 0.45}
              />
            ))}
          </svg>
        )}

        {mode === 'cut' && (
          <div className="flex h-24 w-full items-end gap-1.5 px-2">
            {bars.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md transition-all duration-300"
                style={{
                  height: `${Math.max(18, ((v + tick * 7 + i * 11) % 75) + 20)}%`,
                  backgroundColor:
                    i % 4 === tick % 4 ? 'var(--accent)' : 'rgba(255,255,255,0.16)',
                }}
              />
            ))}
          </div>
        )}

        {mode === 'orbit' && (
          <svg viewBox="0 0 340 120" className="h-full w-full">
            <ellipse
              cx="170"
              cy="60"
              rx="105"
              ry="32"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              transform={`rotate(${(tick * 6) % 360} 170 60)`}
            />
            <ellipse
              cx="170"
              cy="60"
              rx="74"
              ry="22"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.4"
              transform={`rotate(${-(tick * 9) % 360} 170 60)`}
            />
            <circle cx="170" cy="60" r="10" fill="#050507" stroke="var(--accent)" strokeWidth="1.5" />
          </svg>
        )}
      </div>

      {/* Compact Capabilities Footer inside Card */}
      <div className="relative z-10 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2.5">
          <div className="font-mono-code text-[10px] text-zinc-500">BUILDS</div>
          <div className="mt-1 font-display text-sm font-bold text-white">Apps</div>
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2.5">
          <div className="font-mono-code text-[10px] text-zinc-500">SYSTEMS</div>
          <div className="mt-1 font-display text-sm font-bold text-white">Software</div>
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-2 py-2.5">
          <div className="font-mono-code text-[10px] text-zinc-500">SPACES</div>
          <div className="mt-1 font-display text-sm font-bold text-white">Websites</div>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const [clock, setClock] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="intro"
      className="relative flex min-h-screen flex-col justify-between px-6 pt-28 pb-12 sm:px-10 lg:px-14"
    >
      {/* Top Status Strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 pt-2 xl:pr-20"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-zinc-300 backdrop-blur-md">
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <span>Making apps, software &amp; websites for fun</span>
        </div>

        <div className="hidden items-center gap-3 font-mono-code text-xs text-zinc-500 sm:flex">
          <span>{clock || '--:--'}</span>
          <span>·</span>
          <span>DARK MODE</span>
        </div>
      </motion.div>

      {/* Main 12-Column Balanced Content */}
      <div className="mx-auto my-auto grid w-full max-w-[1440px] items-center gap-12 py-12 lg:grid-cols-12 lg:gap-14 xl:pr-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <h1 className="font-display text-6xl leading-[0.96] font-extrabold tracking-tight text-white sm:text-8xl lg:text-[6.5rem]">
            Shlok
          </h1>

          <p
            className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
            style={{ color: 'var(--accent)' }}
          >
            Apps, Software &amp; Websites.
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I design and build digital tools, smooth interfaces, and interactive websites purely
            for the fun of it — guided by a video editor&apos;s timing and a dark-mode aesthetic.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
                boxShadow: '0 12px 32px -10px var(--accent-ring)',
              }}
            >
              <span>View my work</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#craft"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-zinc-100 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.07]"
            >
              <span>About &amp; Craft</span>
            </a>

            <a
              href="https://github.com/yshlok"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <div className="lg:col-span-5">
          <LiveSignalCard />
        </div>
      </div>

      {/* Bottom Subtle Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between font-mono-code text-[11px] text-zinc-500 xl:pr-20"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="hidden sm:inline">CLICK SPACE TO RIPPLE</span>
      </motion.div>
    </section>
  );
}
