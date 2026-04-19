# Components Sector - AGENTS.md

## Role
This sector contains all UI components for Nano Pixel. Most components follow the **Silk Obsidian** design pattern (Neomorphic).

## Component Structure
- **Sidebar.tsx:** Navigation controller. Manages shifts between `'canvas'`, `'editor'`, and `'settings'` (ExportSkills).
- **TopBar.tsx:** Branding and global actions (notifications, profile).
- **MainCanvas.tsx:** The primary viewport. Handles the display of the current active sprite and the tool toolbar (pencil, eraser, etc.).
- **PromptBar.tsx:** The interaction layer for AI generation. Includes cooldown logic and error states.
- **RightPanel.tsx:** Configuration for the "Smart Palette" and layer visibility. Palette tones are categorized into `shadow`, `midtone`, `highlight`, and `accent`.
- **SpriteEditor.tsx:** Complex workstation for animations. Includes a timeline, slicing tools, and real-time animation preview.
- **ExportSkillsPanel.tsx:** Configuration screen for finalizing assets.

## Implementation Guidelines
- **Styling:** Use Tailwind CSS v4 variables defined in `index.css`.
- **Icons:** Always use `lucide-react`.
- **Animations:** Use `motion` (from `motion/react`) for transitions between views and loading states.
- **Testing:** Every new component MUST include a matching `.test.tsx` file. 
  - Current coverage: `MainCanvas`, `PromptBar`, `RightPanel`, `SpriteEditor`, `Sidebar`.
  - Use `screen.getByRole` or `screen.getByText` with regex for flexible matching.
- **Aesthetics:** 
  - `silk-shadow` for floating cards.
  - `tactile-recessed` / `tactile-extrusion` for interactive buttons and inputs.
  - `pixel-grid` for canvas backgrounds.

## Interaction Patterns
- State is generally lifted to `App.tsx` and passed down as props.
- Buttons should have `active:scale-95` for tactile feedback to mimic hardware.
