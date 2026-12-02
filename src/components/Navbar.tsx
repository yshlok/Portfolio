import { ArrowUpRight } from 'lucide-react';
import { TONE_OPTIONS, type ToneId } from '../data/projects';

interface NavbarProps {
  tone: ToneId;
  onChangeTone: (tone: ToneId) => void;
  scrollProgress: number;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'intro', label: 'Intro' },
  { id: 'work', label: 'Work' },
];

export function Navbar({ tone, onChangeTone, scrollProgress, activeSection }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 bg-gradient-to-b from-[#070709]/90 via-[#070709]/65 to-transparent backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-14">
        {/* Brand */}
        <a
          href="#intro"
          className="group flex items-center gap-2.5 rounded-full px-2.5 py-1.5 font-display text-sm font-bold text-white transition-transform active:scale-[0.97]"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-mono-code text-xs font-semibold transition-transform duration-300 group-hover:scale-105"
            style={{ color: 'var(--accent)' }}
          >
            S
          </span>
          <span className="text-sm font-semibold tracking-tight text-zinc-100 sm:text-base">
            Shlok
          </span>
        </a>

        {/* Center Floating Pill Nav */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0c0c10]/85 px-2 py-1.5 backdrop-blur-xl md:flex">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all active:scale-[0.97] sm:text-sm ${
                  active ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {active && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
                <span>{link.label}</span>
              </a>
            );
          })}
          <a
            href="https://github.com/yshlok"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white active:scale-[0.97] sm:text-sm"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
          </a>
        </nav>

        {/* Right: 6-Color Theme Tone Selector */}
        <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0c0c10]/85 px-3.5 py-2 backdrop-blur-xl">
          {TONE_OPTIONS.map((item) => {
            const active = tone === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                aria-label={`Switch theme color to ${item.label}`}
                onClick={() => onChangeTone(item.id)}
                className={`h-3.5 w-3.5 cursor-pointer rounded-full transition-all duration-200 active:scale-90 ${
                  active
                    ? 'scale-125 ring-2 ring-white/55 ring-offset-2 ring-offset-[#070709]'
                    : 'opacity-50 hover:scale-110 hover:opacity-95'
                }`}
                style={{ backgroundColor: item.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Razor-thin scroll indicator */}
      <div className="h-[1.5px] w-full bg-white/[0.04]">
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%`,
            backgroundColor: 'var(--accent)',
          }}
        />
      </div>
    </header>
  );
}
