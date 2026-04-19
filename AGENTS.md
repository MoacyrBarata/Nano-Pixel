# AGENTS.md - Project Context for LLMs

## Project Overview
**Nano Pixel Sprite Studio** is a full-stack AI-powered pixel art workstation. It uses a "Nano Banana" engine metaphor to interface with Google Gemini.

## Core Technologies
- **React 19 & Vite:** Frontend framework and build system.
- **TypeScript:** Typed safety throughout the codebase.
- **Tailwind CSS v4:** Modern utility-first styling with a custom neomorphic theme.
- **Express.js:** Server-side component for routing and production builds.
- **@google/genai:** SDK for AI generation. **Model used: `gemini-2.5-flash-image`**.

## Design Philosophy: "Silk Obsidian"
The UI follows a neomorphic, dark-first aesthetic.
- **Depth:** Uses custom shadows (`silk-shadow`, `tactile-extrusion`, `tactile-recessed`).
- **Typography:** Manrope (Sans-serif).
- **Grid:** Strict pixel-grid overlays in the canvas.

## Functional Sectors
1. **Canvas View:** Main generation portal using a 4-tone color palette.
2. **Sprite Editor:** Frame-by-frame animation and spritesheet fatiamento (slicing).
3. **Export Panel:** Configuration for resolution, format, and AI "skills".

## Testing Infrastructure
- **Framework:** Vitest + React Testing Library.
- **Unit Tests:** Located alongside components (`.test.tsx`). Currently covers: `Sidebar`, `PromptBar`, `MainCanvas`, `RightPanel`, `SpriteEditor`, and `utils`.
- **E2E/Resilience:** Located in `src/test/resilience.test.tsx`. Simulates API failures and network latency (e.g., Gemini API throttling) to ensure UI responsiveness.
- **Execution:** Run `npm test` to verify system integrity before any merge or production build.

## AI Integration Rules
- **Prompt Engineering:** Every generation must include the "Nano Banana" system prompt with the 4-tone hex constraints.
- **Output Handling:** Images are received as base64 and must be rendered with `image-rendering: pixelated`.
- **Cooldown:** A 3-second throttle is implemented on the frontend to manage API quotas.

## File Organization
- `/server.ts`: Server entry point.
- `/src/App.tsx`: Main controller.
- `/src/components/`: Visual building blocks.
- `/src/types.ts`: Shared interfaces.
- `/src/index.css`: Design system definitions.
