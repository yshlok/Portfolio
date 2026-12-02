# Shlok — Portfolio

Minimalist dark-mode portfolio built with React, TypeScript, Tailwind CSS v4, Framer Motion, and generative HTML5 Canvas.

## Features

- **Black Hole & Space Particles Backdrop**: Breathing event-horizon corona, drifting orbital particles, and pointer-reactive ripples.
- **Target Reticle Cursor**: Rotating 4-corner aiming reticle that snaps and resizes around hovered buttons, links, and cards on desktop.
- **6 Dark-Mode Accent Tones**: Switchable directly from the top navigation bar.
- **Projects Showcase (`src/data/projects.ts`)**: Filterable showcase for apps, software, and websites with animated motifs and a keyboard-navigable inspector modal.
- **Integrated Craft Bento**: Subtle interactive signal cards, animated command ticks, rhythm bars, and drift canvas woven directly into the layout.
- **Zero Native Scrollbars**: Hidden native scrollbars with a razor-thin top progress indicator and floating section rail.

## Adding or Editing Projects

Update `PROJECTS` inside [`src/data/projects.ts`](src/data/projects.ts). Optionally pass `mediaUrl` (image or `.mp4`/`.webm` path) to display custom visuals alongside or instead of the procedural vector artwork.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run lint
```
