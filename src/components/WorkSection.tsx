import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectModal } from './ProjectModal';

const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'app', label: 'Apps' },
  { id: 'software', label: 'Software' },
  { id: 'website', label: 'Websites' },
];

export function WorkSection() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const selectedIndex = visibleProjects.findIndex((p) => p.id === selectedId);
  const selectedProject = selectedIndex >= 0 ? visibleProjects[selectedIndex] : null;

  return (
    <section id="work" className="relative border-t border-white/[0.06] px-6 py-24 sm:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-7xl xl:pr-16">
        {/* Header & Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono-code text-xs tracking-[0.2em] text-zinc-500">PROJECTS</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
              Selected{' '}
              <span
                className="font-editorial font-normal italic"
                style={{ color: 'var(--accent)' }}
              >
                Work
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0b0b10]/85 p-1.5 backdrop-blur-md">
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors active:scale-95 sm:px-5 ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/10"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3-Column Grid (large boxes do not trigger small-button aiming reticle) */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              data-no-aim="true"
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedId(project.id)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
              }}
              className="glass-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 active:scale-[0.99]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--accent-soft), transparent 60%)',
                }}
              />

              <div>
                <div className="relative h-52 w-full border-b border-white/[0.06]">
                  <ProjectArtwork
                    motif={project.motif}
                    index={project.index}
                    thumbnail={project.thumbnail}
                  />
                  <span className="absolute top-3.5 right-3.5 rounded-full border border-white/10 bg-black/65 px-3 py-1 font-mono-code text-[10px] text-zinc-300 backdrop-blur-sm">
                    {project.status}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between font-mono-code text-[11px] text-zinc-500">
                    <span>
                      {project.index} &nbsp;·&nbsp; {project.category.toUpperCase()}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-3 flex items-center justify-between font-display text-xl font-bold text-white">
                    <span>{project.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 px-6 pb-6">
                {project.stack.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 font-mono-code text-[11px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onPrev={() => {
          if (visibleProjects.length === 0) return;
          setSelectedId(
            visibleProjects[(selectedIndex - 1 + visibleProjects.length) % visibleProjects.length].id
          );
        }}
        onNext={() => {
          if (visibleProjects.length === 0) return;
          setSelectedId(visibleProjects[(selectedIndex + 1) % visibleProjects.length].id);
        }}
      />
    </section>
  );
}
