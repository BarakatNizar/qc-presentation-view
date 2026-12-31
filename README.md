# Qalamoon Compass — Presentation

A maintainable, Arabic-first graduation-project presentation for Qalamoon Compass.

## Stack
- React + TypeScript + Vite
- Reveal.js 6 with the official @revealjs/react wrapper for slide scaling, transitions, navigation, and touch support
- Lucide React for interface icons
- Custom SVG/CSS diagrams and UI illustrations

## Development
```bash
pnpm install
pnpm dev
```

Build and preview:
```bash
pnpm build
pnpm preview
```

## Presentation controls
- Arrow keys / Space: next or previous slide
- Home / End: first or last slide
- O: slide overview
- F: fullscreen
- N: presenter notes panel
- Escape: close overlays

## Content policy
The authored presentation contains 15 slides. The implementation preserves their original order and the Arabic project framing. Where the source HTML depended on removed base64 images, this project uses original CSS/SVG illustrations instead of blank image placeholders.

See [PRESENTATION_PLAN.md](./PRESENTATION_PLAN.md) for the slide map and implementation decisions.
