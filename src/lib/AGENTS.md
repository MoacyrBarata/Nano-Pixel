# Library & Utilities Sector - AGENTS.md

## Role
Contains shared logic, types, and utility functions used across the application to ensure consistency.

## Files
- **utils.ts:** Contains the `cn` (class name) utility, which merges Tailwind classes using `clsx` and `tailwind-merge`. Use this for any conditional styling or override patterns.
- **types.ts (Project Root/src/):** Defines the core data structures of the system.
  - `Palette`: The 4-tone hex color configuration.
  - `GenerationRequest` / `GenerationResponse`: API schemas for AI interaction.

## Best Practices
- **Type Safety:** Ensure all component props are strictly typed from common interfaces when possible.
- **Tailwind Merging:** Always wrap your `className` props with `cn(...)` to avoid style conflicts when extending components.
- **Unit Testing:** Utilities like `utils.ts` must maintain 100% test coverage to prevent cascading failures in UI styling.
- **Zod (Future):** Validation should be implemented here for any complex input parsing (e.g., palette validation).
