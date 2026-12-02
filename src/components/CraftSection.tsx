import { motion } from 'framer-motion';

const DISCIPLINES = [
  {
    index: '01',
    name: 'Apps',
    detail: 'Clean utilities and fast daily companions built for mobile & desktop.',
  },
  {
    index: '02',
    name: 'Software',
    detail: 'Lightweight tools and automation pipelines that stay out of your way.',
  },
  {
    index: '03',
    name: 'Websites',
    detail: 'Dark-mode interactive web spaces shaped by pacing, motion & clean UI.',
  },
];

export function CraftSection() {
  return (
    <section id="craft" className="relative border-t border-white/[0.06] px-6 py-28 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <p className="font-mono-code text-xs tracking-[0.22em] text-zinc-500">04 · ABOUT &amp; CRAFT</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Built simply{' '}
            <span className="font-editorial font-normal italic" style={{ color: 'var(--accent)' }}>
              for the fun of it.
            </span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
            No corporate checklist here. I build apps, software, and websites because turning raw
            ideas into smooth dark interfaces is genuinely entertaining — with a bit of video
            editing rhythm and chart-watching patience mixed in.
          </p>
        </motion.div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
          {DISCIPLINES.map((item, idx) => (
            <motion.div
              key={item.index}
              data-target="true"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col justify-between gap-2 rounded-lg px-3 py-7 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:gap-6"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-code text-xs" style={{ color: 'var(--accent)' }}>
                  {item.index}
                </span>
                <h3 className="font-display text-2xl font-bold text-white transition-transform duration-300 group-hover:translate-x-1.5">
                  {item.name}
                </h3>
              </div>
              <p className="max-w-sm text-sm text-zinc-400 sm:text-right">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
