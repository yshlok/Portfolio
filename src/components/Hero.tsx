import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';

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
      className="relative flex min-h-screen flex-col justify-between px-6 pt-28 pb-14 sm:px-8"
    >
      {/* Top Status Strip (matching clean editorial proportion) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 pt-4"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-zinc-300 backdrop-blur-md">
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <span>Building apps, software &amp; websites for fun</span>
        </div>

        <div className="hidden items-center gap-3 font-mono-code text-xs text-zinc-500 sm:flex">
          <span>LOCAL {clock || '--:--'}</span>
          <span>·</span>
          <span>DARK MODE</span>
        </div>
      </motion.div>

      {/* Center / Main Display Block */}
      <div className="mx-auto my-auto w-full max-w-6xl py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-6xl leading-[0.98] font-extrabold tracking-tight text-white sm:text-8xl lg:text-[6.75rem]">
            Shlok
          </h1>

          <p
            className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
            style={{ color: 'var(--accent)' }}
          >
            Apps, Software &amp; Websites.
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I design and build digital tools, clean interfaces, and interactive sites mostly for the
            fun of it — mixing a video editor&apos;s sense of pacing with a dark-mode aesthetic.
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
              href="#sandbox"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-zinc-100 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.07]"
            >
              <Sparkles
                className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
                style={{ color: 'var(--accent)' }}
              />
              <span>Play Sandbox</span>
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
      </div>

      {/* Subtle bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="mx-auto flex w-full max-w-6xl items-center justify-between font-mono-code text-[11px] text-zinc-500"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="hidden sm:inline">HOVER BUTTONS TO LOCK RETICLE</span>
      </motion.div>
    </section>
  );
}
