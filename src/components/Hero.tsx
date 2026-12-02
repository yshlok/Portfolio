import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface DeckCard {
  id: string;
  tag: string;
  title: string;
  visual: 'wave' | 'bars' | 'orbit';
}

const DECK_CARDS: DeckCard[] = [
  { id: 'c1', tag: '01 · MOTION', title: 'Pacing & Rhythm', visual: 'bars' },
  { id: 'c2', tag: '02 · PULSE', title: 'Clean Signals', visual: 'wave' },
  { id: 'c3', tag: '03 · SPACE', title: 'Dark Interfaces', visual: 'orbit' },
];

function InteractiveDeck() {
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const [series, setSeries] = useState<number[]>(() => [
    44, 52, 48, 66, 60, 74, 68, 82, 76, 65, 79, 88, 81, 92,
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1);
      setSeries((prev) => {
        const last = prev[prev.length - 1];
        const next = Math.max(26, Math.min(92, last + (Math.random() - 0.46) * 16));
        return [...prev.slice(1), Math.round(next)];
      });
    }, 900);
    return () => clearInterval(id);
  }, []);

  const next = () => setIndex((i) => (i + 1) % DECK_CARDS.length);
  const prev = () => setIndex((i) => (i - 1 + DECK_CARDS.length) % DECK_CARDS.length);

  const linePoints = series.map((v, i) => `${14 + i * 24},${114 - v * 0.85}`).join(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-md lg:ml-auto lg:max-w-none"
    >
      {/* Stacked Depth Layer */}
      <div className="relative h-[300px] sm:h-[320px]">
        <div
          aria-hidden="true"
          className="glass-card pointer-events-none absolute inset-x-6 top-3 bottom-0 translate-y-3 rounded-3xl opacity-35"
        />
        <div
          aria-hidden="true"
          className="glass-card pointer-events-none absolute inset-x-3 top-1.5 bottom-0 translate-y-1.5 rounded-3xl opacity-65"
        />

        <AnimatePresence mode="popLayout" initial={false}>
          {DECK_CARDS.map((card, i) => {
            if (i !== index) return null;
            return (
              <motion.div
                key={card.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) next();
                  else if (info.offset.x > 55) prev();
                }}
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, x: -36 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                }}
                className="glass-card group absolute inset-0 flex cursor-grab flex-col justify-between overflow-hidden rounded-3xl p-6 backdrop-blur-xl active:cursor-grabbing sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), var(--accent-soft), transparent 60%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono-code text-[11px] tracking-wider text-zinc-400">
                    {card.tag}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                </div>

                {/* Live Procedural Visual */}
                <div className="relative z-10 my-4 flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.06] bg-[#06060a]/90 px-3">
                  {card.visual === 'wave' && (
                    <svg viewBox="0 0 340 120" className="h-full w-full">
                      <polyline
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={linePoints}
                      />
                      {series.map((v, idx) => (
                        <circle
                          key={idx}
                          cx={14 + idx * 24}
                          cy={114 - v * 0.85}
                          r={idx === series.length - 1 ? 4 : 2}
                          fill={idx === series.length - 1 ? '#ffffff' : 'var(--accent)'}
                          opacity={idx === series.length - 1 ? 1 : 0.45}
                        />
                      ))}
                    </svg>
                  )}

                  {card.visual === 'bars' && (
                    <div className="flex h-24 w-full items-end gap-1.5 px-2">
                      {series.map((v, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t-md transition-all duration-300"
                          style={{
                            height: `${Math.max(18, ((v + tick * 9 + idx * 11) % 72) + 22)}%`,
                            backgroundColor:
                              idx % 4 === tick % 4 ? 'var(--accent)' : 'rgba(255,255,255,0.16)',
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {card.visual === 'orbit' && (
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
                        strokeWidth="1.5"
                        transform={`rotate(${-(tick * 9) % 360} 170 60)`}
                      />
                      <circle
                        cx="170"
                        cy="60"
                        r="11"
                        fill="#050507"
                        stroke="var(--accent)"
                        strokeWidth="1.5"
                      />
                    </svg>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-white">{card.title}</span>
                  <span className="font-mono-code text-[11px] text-zinc-500">
                    {String(index + 1).padStart(2, '0')} / {String(DECK_CARDS.length).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Small Controls Underneath (aim-reticle friendly) */}
      <div className="mt-5 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          {DECK_CARDS.map((card, i) => (
            <button
              key={card.id}
              type="button"
              aria-label={`Show card ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                i === index ? 'w-6' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              style={i === index ? { backgroundColor: 'var(--accent)' } : undefined}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous card"
            onClick={prev}
            className="cursor-pointer rounded-full border border-white/12 bg-white/[0.03] p-2 text-zinc-300 transition-transform hover:border-white/25 hover:text-white active:scale-90"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next card"
            onClick={next}
            className="cursor-pointer rounded-full border border-white/12 bg-white/[0.03] p-2 text-zinc-300 transition-transform hover:border-white/25 hover:text-white active:scale-90"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="intro"
      className="relative flex min-h-[88dvh] items-center px-6 pt-28 pb-16 sm:px-10 lg:px-14"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:pr-16">
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-zinc-300 backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <span>Apps · Software · Websites</span>
          </div>

          <h1 className="mt-7 font-display text-6xl leading-[0.98] font-extrabold text-white sm:text-7xl lg:text-[5.5rem]">
            Shlok
          </h1>

          <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-zinc-200 sm:text-3xl lg:text-4xl">
            Building apps, software{' '}
            <span
              className="font-editorial text-3xl font-normal italic sm:text-4xl lg:text-[2.75rem]"
              style={{ color: 'var(--accent)' }}
            >
              &amp; websites.
            </span>
          </p>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
            Personal playground for things I build — sleek dark interfaces, responsive motion, and
            clean interactive tools.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
                boxShadow: '0 12px 32px -10px var(--accent-ring)',
              }}
            >
              <span>View Work</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>

            <a
              href="https://github.com/yshlok"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.07] active:scale-[0.97]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          </div>
        </motion.div>

        <div className="lg:col-span-5">
          <InteractiveDeck />
        </div>
      </div>
    </section>
  );
}
