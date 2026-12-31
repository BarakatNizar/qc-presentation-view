# Presentation Plan

## Direction

Build an Arabic-first, browser-based graduation presentation with React, TypeScript, Vite, Reveal.js 6, and the official @revealjs/react wrapper. Preserve the 15 authored slide sections found in the supplied HTML, their sequence, the project terminology, and the original warm dark identity (near-black, amber/gold, mint, ivory).

The embedded font and image data were removed from the supplied HTML. This rebuild therefore uses an Arabic font stack with optional online IBM Plex Sans Arabic / Noto Sans Arabic loading, plus original CSS/SVG illustrations. It does not pretend the missing source screenshots or diagrams were recovered.

## Slide sequence

| # | Slide | Preserved content |
|---:|---|---|
| 01 | Cover | University, department, project title, three students, supervisor |
| 02 | Project overview | Unified academic-project guide, audience, browsing, document analysis, suggestions, translation |
| 03 | Project problem | New-idea discovery, scattered information, inconsistent descriptions, idea development |
| 04 | Project objectives | Organize knowledge, facilitate discovery, support idea development, simplify content entry |
| 05 | Reference study | DSpace@MIT, Cornell, Science Buddies, Qalamoon Compass comparison |
| 06 | Kanban methodology | Four workflow stages and reasons for choosing Kanban |
| 07 | Platform workflow | Six steps from project summary to content translation |
| 08 | Use-case overview | Student, academic supervisor, platform administration, and core capabilities named in the presentation |
| 09 | General architecture | Next.js layers, services, repositories, authentication, AI/translation providers, PostgreSQL, Redis |
| 10 | Visual identity | Reconstructed palette and brand treatment based on colors found in the supplied CSS |
| 11 | Application technologies | TypeScript, Next.js App Router, React, Tailwind/DaisyUI/shadcn, PostgreSQL, Prisma, Redis/Upstash |
| 12 | Service and validation tools | OpenRouter/Local API, Zod, unpdf/mammoth, bcryptjs, jose, Sonner/Lucide |
| 13 | Future directions | Integration tests, evaluation of intelligent services, university user testing |
| 14 | Practical application | Project discovery, document upload/extraction/review, suggestions and translation |
| 15 | Closing | Thanks and questions |

## Design system

- Canvas: 16:9, 1600 × 900 logical pixels.
- Base: #0E0C09; panel: #1B1711; ivory: #F3EEE3.
- Primary accent: #FFBA29; mint accent: #63D5AC.
- RTL layout and Arabic-first typography, with Latin technical terms isolated where needed.
- Shared slide frame, section label, cards, tables, diagrams, and navigation controls.
- Motion is restrained and respects reduced-motion preferences.

## Interaction

- The official @revealjs/react wrapper owns slide rendering and Reveal.js lifecycle/synchronization; Reveal.js handles sizing, transitions, and touch navigation.
- Custom controls provide previous/next, slide overview, notes, fullscreen, and keyboard help.
- Keyboard: Left / Space = next, Right = previous, Home / End = first / last, O = overview, N = notes, F = fullscreen, Escape = close overlay.
- Presenter notes are kept alongside slide metadata and can be opened from the toolbar.

## Implementation phases

1. Establish Vite + React + TypeScript + Reveal.js baseline.
2. Build reusable slide framing, brand mark, and shared content primitives.
3. Rebuild the 15 slides in source order using editable React components.
4. Add keyboard/touch controls, overview, notes, fullscreen, and accessible focus states.
5. Document local development and validate source consistency.

## Deliberate boundaries

- No project facts, metrics, test outcomes, or capabilities are invented.
- The use-case slide is a high-level visual reconstruction because the original embedded diagram was removed. Its labels are limited to roles and functions named in the supplied presentation.
- The practical-application slide uses an illustrative interface mockup, not a claim that the original screenshot was recovered.
- The project is a presentation viewer, not a replacement for the Qalamoon Compass application.
