interface SectionRailProps {
  activeSection: string;
}

const SECTIONS = [
  { id: 'intro', code: '01', label: 'INTRO' },
  { id: 'work', code: '02', label: 'WORK' },
  { id: 'sandbox', code: '03', label: 'SANDBOX' },
  { id: 'craft', code: '04', label: 'CRAFT' },
];

export function SectionRail({ activeSection }: SectionRailProps) {
  const current = SECTIONS.find((s) => s.id === activeSection) ?? SECTIONS[0];

  return (
    <aside
      aria-label="Section navigation"
      className="fixed top-1/2 right-5 z-20 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex"
    >
      {/* Active Section Pill */}
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0b10]/90 px-3 py-1.5 font-mono-code text-[11px] tracking-wider text-zinc-300 backdrop-blur-md">
        <span>
          {current.code} {current.label}
        </span>
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' }}
        />
      </div>

      {/* Vertical Dot Track */}
      <div className="flex flex-col items-center gap-3 rounded-full border border-white/10 bg-[#0b0b10]/80 px-2.5 py-3.5 backdrop-blur-md">
        {SECTIONS.map((sec) => {
          const active = sec.id === activeSection;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              className="group flex h-4 w-4 items-center justify-center rounded-full"
            >
              <span
                className={`rounded-full transition-all duration-300 ${
                  active ? 'h-2.5 w-2.5' : 'h-1.5 w-1.5 bg-zinc-600 group-hover:bg-zinc-300'
                }`}
                style={
                  active
                    ? { backgroundColor: 'var(--accent)', boxShadow: '0 0 10px var(--accent)' }
                    : undefined
                }
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
