# 🍌 Nano Pixel Sprite Studio

**Nano Pixel** is a professional *Pixel Art* generator integrated with the powerful **Nano Banana** AI engine, powered by **Google Gemini 1.5 Flash** (via Gemini 2.5 Flash Image model).

The system allows developers and artists to create pixel-perfect sprites and textures strictly limited to a **4-Tone Smart Palette** (Shadow, Midtone, Highlight, and Accent). Designed for retro game development, it ensures no compression artifacts, blurs, or anti-aliasing.

---

## ✨ Key Features

### 1. "Pixel Perfect" Generation
The system prompt instructs the AI to behave as the "Nano Banana" engine. It renders in pure blocks with hard edges. The visual panel uses `image-rendering: pixelated` to show raw art exactly as conceived.

### 2. Smart Palette (4-Tone System)
Restrict the AI to a specific hexadecimal configuration. Users choose tones via the UI, and the engine colors the pixels using *exactly* those constraints.

### 3. Sprite & Animation Editor
- **Slicing Tools:** Precise grid-based cutting for spritesheets.
- **Layer Management:** Control visibility and locking for complex compositions.
- **Timeline:** Navigate through animation frames and preview loops at custom FPS.
- **Real-time Preview:** Live feedback for pixel adjustments.

### 4. Advanced Export & Skills
- **Resolution Scaling:** Upscale results up to 1600% (e.g., 3264x3264).
- **Format Support:** Export as PNG, WEBP, or animated GIF.
- **AI Skills:** Dithering injectors and console-specific color matching (GBA, SNES).

---

## 🚀 Tech Stack

*   **Logic:** React 19 + TypeScript
*   **Build Tool:** Vite
*   **Backend:** Express.js (Full-stack proxy)
*   **AI:** `@google/genai` (Gemini 2.5 Flash Image)
*   **Styling:** Tailwind CSS v4 + Neomorphic "Digital Obsidian" Design System
*   **Animations:** Motion (Framer Motion)
*   **Icons:** Lucide React

---

## 🛠️ Getting Started

1.  Provide your `GEMINI_API_KEY` in the environment secrets.
2.  Run `npm install` to install dependencies.
3.  Run `npm run dev` to start the full-stack development server.
4.  Open `http://localhost:3000`.

---

## 🏗️ Architecture

- `/src/App.tsx`: Central state and AI generation logic.
- `/src/components/`: Modular UI components for the Canvas and Editor.
- `/src/lib/`: Styling utilities and shared helpers.
- `/server.ts`: Express server handling SPA routing and asset serving.
- `metadata.json`: Application metadata and permissions.
