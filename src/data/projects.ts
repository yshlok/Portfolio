export type ToneId = 'amber' | 'crimson' | 'violet' | 'emerald' | 'cyan' | 'mono';

export interface ToneOption {
  id: ToneId;
  label: string;
  hex: string;
}

export const TONE_OPTIONS: ToneOption[] = [
  { id: 'amber', label: 'Gold', hex: '#f59e0b' },
  { id: 'crimson', label: 'Crimson', hex: '#f43f5e' },
  { id: 'violet', label: 'Violet', hex: '#8b5cf6' },
  { id: 'emerald', label: 'Emerald', hex: '#10b981' },
  { id: 'cyan', label: 'Cyan', hex: '#38bdf8' },
  { id: 'mono', label: 'Silver', hex: '#e4e4e7' },
];

export type ProjectCategory = 'app' | 'software' | 'website';

export type ProjectMotif = 'orbit' | 'pulse' | 'window' | 'chart' | 'layers' | 'grid';

export interface Project {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  status: 'Live' | 'Building' | 'Upcoming';
  year: string;
  tagline: string;
  description: string;
  stack: string[];
  motif: ProjectMotif;
  repoUrl?: string;
  liveUrl?: string;
  mediaUrl?: string;
}

/**
 * Clean, chill project list — easy to swap in your real builds & upcoming ideas anytime.
 */
export const PROJECTS: Project[] = [
  {
    id: 'portfolio-site',
    index: '01',
    title: 'Personal Portfolio',
    category: 'website',
    status: 'Live',
    year: '2026',
    tagline: 'Interactive dark-mode site with magnetic reticle cursor and mini sandbox.',
    description:
      'Built from scratch with React, Canvas dot-matrix physics, custom snapping target cursor, and interchangeable dark palettes — zero stock templates or AI images.',
    stack: ['React', 'TypeScript', 'Canvas'],
    motif: 'orbit',
    repoUrl: 'https://github.com/yshlok/Portfolio',
  },
  {
    id: 'quick-focus-app',
    index: '02',
    title: 'Tempo',
    category: 'app',
    status: 'Building',
    year: '2026',
    tagline: 'Minimal offline-first companion app for deep sessions and quick notes.',
    description:
      'Designed around instant launch, keyboard-first navigation, and clean local storage so nothing gets in the way while working or editing.',
    stack: ['TypeScript', 'Local-First', 'Mobile / Web'],
    motif: 'pulse',
  },
  {
    id: 'media-organizer-sw',
    index: '03',
    title: 'ClipSort',
    category: 'software',
    status: 'Building',
    year: '2026',
    tagline: 'Lightweight desktop utility for organizing footage, assets, and exports.',
    description:
      'Desktop tool built to batch-sort project clips, rename takes cleanly, and keep edit folders structured automatically without bloat.',
    stack: ['Desktop', 'File IO', 'Automation'],
    motif: 'window',
  },
  {
    id: 'tape-reader-web',
    index: '04',
    title: 'Session Tape',
    category: 'website',
    status: 'Upcoming',
    year: 'Next',
    tagline: 'Clean interactive browser workspace for journaling setups and price action.',
    description:
      'An upcoming web app focused on clean dark-mode charting notes, session review tags, and fast visual replay without noisy clutter.',
    stack: ['Charts', 'Web App', 'Analytics'],
    motif: 'chart',
  },
  {
    id: 'launcher-sw',
    index: '05',
    title: 'Deck',
    category: 'software',
    status: 'Upcoming',
    year: 'Next',
    tagline: 'Fast dark desktop launcher for scripts, dev folders, and daily tools.',
    description:
      'Upcoming command bar utility that indexes local repos, apps, and custom shortcuts with sub-frame keyboard speed.',
    stack: ['System', 'Shortcuts', 'Fast Search'],
    motif: 'layers',
  },
  {
    id: 'next-app-slot',
    index: '06',
    title: 'Next Idea',
    category: 'app',
    status: 'Upcoming',
    year: 'Next',
    tagline: 'Open slot reserved for whatever cool app comes together next.',
    description:
      'Space saved for the next side build — swap in screenshots, links, and stack notes right inside src/data/projects.ts.',
    stack: ['App', 'Prototype', 'Dark UI'],
    motif: 'grid',
  },
];
