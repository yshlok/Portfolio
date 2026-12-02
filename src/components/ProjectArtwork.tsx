import type { ProjectMotif } from '../data/projects';

interface ProjectArtworkProps {
  motif: ProjectMotif;
  index: string;
  thumbnail?: string;
}

export function ProjectArtwork({ motif, index, thumbnail }: ProjectArtworkProps) {
  if (thumbnail) {
    const isVideo = /\.(mp4|webm|mov)$/i.test(thumbnail);
    return isVideo ? (
      <video
        src={thumbnail}
        autoPlay
        loop
        muted
        playsInline
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    ) : (
      <img
        src={thumbnail}
        alt={`Project ${index} thumbnail`}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08080c]">
      <div
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-500 group-hover:opacity-95"
        style={{
          background: 'radial-gradient(circle at 50% 50%, var(--accent-soft), transparent 68%)',
        }}
      />

      {motif === 'orbit' && (
        <svg viewBox="0 0 360 190" className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <circle cx="180" cy="95" r="44" fill="#070709" stroke="var(--accent)" strokeWidth="1.5" />
          <ellipse
            cx="180"
            cy="95"
            rx="98"
            ry="26"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            transform="rotate(-14 180 95)"
            className="origin-center transition-transform duration-700 group-hover:rotate-12"
          />
          <circle
            cx="256"
            cy="70"
            r="4"
            fill="var(--accent)"
            className="transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1"
          />
        </svg>
      )}

      {motif === 'pulse' && (
        <svg viewBox="0 0 360 190" className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <circle
            cx="180"
            cy="95"
            r="18"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.6"
            className="origin-center transition-transform duration-500 group-hover:scale-125"
          />
          <circle
            cx="180"
            cy="95"
            r="42"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            className="origin-center transition-transform duration-700 group-hover:scale-110"
          />
          <circle cx="180" cy="95" r="70" fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray="4 6" />
          <circle cx="212" cy="69" r="3.5" fill="var(--accent)" />
        </svg>
      )}

      {motif === 'window' && (
        <svg viewBox="0 0 360 190" className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <rect x="74" y="38" width="212" height="114" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
          <line x1="74" y1="62" x2="286" y2="62" stroke="rgba(255,255,255,0.08)" />
          <circle cx="90" cy="50" r="2.5" fill="var(--accent)" />
          <circle cx="100" cy="50" r="2.5" fill="rgba(255,255,255,0.22)" />
          <rect
            x="94"
            y="80"
            width="96"
            height="8"
            rx="4"
            fill="var(--accent)"
            fillOpacity="0.85"
            className="transition-all duration-500 group-hover:w-[132px]"
          />
          <rect x="94" y="100" width="150" height="6" rx="3" fill="rgba(255,255,255,0.16)" />
          <rect x="94" y="116" width="110" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
        </svg>
      )}

      {motif === 'chart' && (
        <svg viewBox="0 0 360 190" className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <line x1="56" y1="142" x2="304" y2="142" stroke="rgba(255,255,255,0.08)" />
          {[
            { x: 84, o: 118, c: 96, h: 86, l: 126, bull: true },
            { x: 116, o: 96, c: 108, h: 90, l: 118, bull: false },
            { x: 148, o: 108, c: 82, h: 74, l: 114, bull: true },
            { x: 180, o: 82, c: 62, h: 52, l: 92, bull: true },
            { x: 212, o: 62, c: 76, h: 56, l: 88, bull: false },
            { x: 244, o: 76, c: 50, h: 40, l: 82, bull: true },
            { x: 276, o: 50, c: 42, h: 34, l: 64, bull: true },
          ].map((k, idx) => {
            const top = Math.min(k.o, k.c);
            const height = Math.max(8, Math.abs(k.o - k.c));
            return (
              <g
                key={k.x}
                style={{ transitionDelay: `${idx * 35}ms` }}
                className="transition-transform duration-500 group-hover:-translate-y-1.5"
              >
                <line
                  x1={k.x}
                  y1={k.h}
                  x2={k.x}
                  y2={k.l}
                  stroke={k.bull ? 'var(--accent)' : 'rgba(255,255,255,0.35)'}
                  strokeWidth="1.5"
                />
                <rect
                  x={k.x - 6}
                  y={top}
                  width="12"
                  height={height}
                  rx="2"
                  fill={k.bull ? 'var(--accent)' : 'rgba(255,255,255,0.22)'}
                />
              </g>
            );
          })}
        </svg>
      )}

      {motif === 'layers' && (
        <svg viewBox="0 0 360 190" className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <rect
            x="92"
            y="48"
            width="176"
            height="30"
            rx="8"
            fill="rgba(255,255,255,0.03)"
            stroke="var(--accent)"
            strokeWidth="1.4"
            className="transition-transform duration-500 group-hover:-translate-y-1"
          />
          <rect x="104" y="88" width="152" height="26" rx="7" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
          <rect
            x="116"
            y="124"
            width="128"
            height="22"
            rx="6"
            fill="rgba(255,255,255,0.015)"
            stroke="rgba(255,255,255,0.08)"
            className="transition-transform duration-500 group-hover:translate-y-1"
          />
        </svg>
      )}

      {motif === 'grid' && (
        <svg viewBox="0 0 360 190" className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <rect x="102" y="42" width="72" height="48" rx="8" fill="none" stroke="rgba(255,255,255,0.14)" />
          <rect
            x="186"
            y="42"
            width="72"
            height="48"
            rx="8"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.4"
            className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
          <rect x="102" y="100" width="156" height="48" rx="8" fill="none" stroke="rgba(255,255,255,0.1)" />
        </svg>
      )}
    </div>
  );
}
