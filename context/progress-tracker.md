# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Feature 02: Editor Chrome (complete)

## Current Goal

- Awaiting next feature spec.

## Completed

- **01.design-system**: shadcn/ui initialized (Tailwind v4), components Button/Card/Dialog/Input/Tabs/Textarea/ScrollArea installed, lucide-react installed, `lib/utils.ts` with `cn()` created, dark theme activated via `.dark` class on `<html>`.
- **02.editor**: `components/editor/editor-navbar.tsx` — fixed-height navbar with sidebar toggle (PanelLeftOpen/PanelLeftClose), left/center/right sections. `components/editor/project-sidebar.tsx` — fixed overlay sidebar (z-50, slide-in from left, does not push content), Tabs (My Projects / Shared) with empty placeholder states, full-width New Project button. Dialog pattern: existing shadcn Dialog + globals.css tokens are ready for use.

## In Progress

- None.

## Next Up

- No feature spec defined yet. Add the next `context/feature-specs/NN.feature-name.md` to proceed.

## Open Questions

- None.

## Architecture Decisions

- **Dark-only theme**: No light mode. All colors via CSS custom properties in `globals.css`, mapped to Tailwind tokens via `@theme inline`. No hardcoded hex values or raw Tailwind color classes in components.
- **Component source**: shadcn/ui on Tailwind. Components live in `components/ui/`. Add new ones via the `shadcn` CLI — do not write from scratch or modify generated files.
- **Icons**: Lucide React, stroke-based only. Sizes: `h-4 w-4` inline, `h-5 w-5` buttons, `h-8 w-8` feature/empty-state icons.
- **Border radius convention**: `rounded-xl` for inline/small UI, `rounded-2xl` for cards/panels, `rounded-3xl` for modals/overlays.
- **Typography**: Geist Sans (UI) and Geist Mono (code) loaded via `next/font/google`, applied as CSS variables on `<html>`.

## Session Notes

- UI context fully defined in `context/ui-context.md` — covers theme tokens, typography, canvas node colors/shapes/edges, layout patterns, and icon usage.
- Feature specs live in `context/feature-specs/`. Naming convention: `NN.feature-name.md`.
