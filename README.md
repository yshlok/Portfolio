# Shlok — Portfolio

Minimal dark-mode portfolio built with React, TypeScript, Tailwind CSS v4, Framer Motion, and generative HTML5 Canvas.

## Adding Projects One by One

1. Paste your project thumbnail (`.png`, `.jpg`, `.webp`, `.mp4`, or `.webm`) inside `public/thumbnails/`.
2. Add or update the project entry in [`src/data/projects.ts`](src/data/projects.ts) with:
   - `title`, `category` (`'app' | 'software' | 'website'`), `status`, `year`
   - `tagline` & `description`
   - `stack` tags
   - `thumbnail: '/thumbnails/your-file.png'`
   - optional `repoUrl` and `liveUrl`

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
