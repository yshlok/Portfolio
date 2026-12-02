import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3 font-mono-code text-xs text-zinc-400">
                <span style={{ color: 'var(--accent)' }}>{project.index}</span>
                <span>·</span>
                <span className="uppercase">{project.category}</span>
                <span>·</span>
                <span>{project.status}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={onPrev}
                  className="cursor-pointer rounded-full border border-white/10 p-2 text-zinc-400 transition-colors hover:border-white/25 hover:text-white active:scale-90"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={onNext}
                  className="cursor-pointer rounded-full border border-white/10 p-2 text-zinc-400 transition-colors hover:border-white/25 hover:text-white active:scale-90"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={onClose}
                  className="ml-1 cursor-pointer rounded-full border border-white/10 p-2 text-zinc-400 transition-colors hover:border-white/25 hover:text-white active:scale-90"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="group mt-5 h-56 overflow-hidden rounded-xl border border-white/10 sm:h-64">
              <ProjectArtwork
                motif={project.motif}
                index={project.index}
                thumbnail={project.thumbnail}
              />
            </div>

            <div className="mt-6">
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">{project.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {project.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-code text-xs text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>

            {(project.repoUrl || project.liveUrl) && (
              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white active:scale-95"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold transition-transform hover:scale-[1.02] active:scale-95"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }}
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
