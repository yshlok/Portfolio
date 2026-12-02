import { ArrowUp, ArrowUpRight } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] px-6 py-10 sm:px-10 lg:px-14">
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 font-mono-code text-xs text-zinc-500 xl:pr-20">
        <span>SHLOK · {CURRENT_YEAR}</span>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/yshlok"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-zinc-400 transition-colors hover:text-white"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <a
            href="#intro"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-zinc-400 transition-colors hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
