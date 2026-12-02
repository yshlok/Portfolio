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
  status: 'Live' | 'In Progress' | 'Upcoming';
  year: string;
  tagline: string;
  description: string;
  stack: string[];
  motif: ProjectMotif;
  /**
   * Drop image/video thumbnails inside public/thumbnails/ and set:
   * thumbnail: '/thumbnails/your-file.png'
   */
  thumbnail?: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'project-01',
    index: '01',
    title: 'Portfolio',
    category: 'website',
    status: 'Live',
    year: '2026',
    tagline: 'Interactive dark-mode showcase built from scratch.',
    description:
      'Built with React, TypeScript, Framer Motion spring physics, an orbital event-horizon backdrop, and a custom magnetic reticle cursor.',
    stack: ['React', 'TypeScript', 'Motion'],
    motif: 'orbit',
    repoUrl: 'https://github.com/yshlok/Portfolio',
  },
  {
    id: 'project-02',
    index: '02',
    title: 'Project Slot 02',
    category: 'app',
    status: 'Upcoming',
    year: '2026',
    tagline: 'Ready for your next app thumbnail and build notes.',
    description:
      'Drop a thumbnail inside public/thumbnails/ and swap in your app name, stack, and links inside src/data/projects.ts.',
    stack: ['App', 'UI', 'TypeScript'],
    motif: 'pulse',
  },
  {
    id: 'project-03',
    index: '03',
    title: 'Project Slot 03',
    category: 'software',
    status: 'Upcoming',
    year: '2026',
    tagline: 'Reserved slot for desktop software and utilities.',
    description:
      'Drop a thumbnail inside public/thumbnails/ and update this card whenever you are ready to showcase your software.',
    stack: ['Software', 'Desktop', 'Tools'],
    motif: 'window',
  },
  {
    id: 'project-04',
    index: '04',
    title: 'Project Slot 04',
    category: 'website',
    status: 'Upcoming',
    year: '2026',
    tagline: 'Reserved slot for web experiences and experiments.',
    description:
      'Drop a thumbnail inside public/thumbnails/ and fill in the project description, tags, and live link.',
    stack: ['Web', 'Interactive', 'Frontend'],
    motif: 'chart',
  },
  {
    id: 'project-05',
    index: '05',
    title: 'Project Slot 05',
    category: 'software',
    status: 'Upcoming',
    year: 'Next',
    tagline: 'Open showcase slot for upcoming builds.',
    description:
      'Ready to hold another desktop tool, script, or web build as you add projects one by one.',
    stack: ['Software', 'Automation', 'CLI'],
    motif: 'layers',
  },
  {
    id: 'project-06',
    index: '06',
    title: 'Project Slot 06',
    category: 'app',
    status: 'Upcoming',
    year: 'Next',
    tagline: 'Open showcase slot for future apps.',
    description:
      'Ready to showcase your next app release with custom screenshots or video loops from public/thumbnails/.',
    stack: ['App', 'Cross-Platform', 'Clean UI'],
    motif: 'grid',
  },
];
