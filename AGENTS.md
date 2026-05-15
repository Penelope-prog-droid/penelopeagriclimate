# AGENTS.md

This document describes the architecture, conventions, and key decisions for the AgriClimate Assist website — intended for AI agents and developers working on this codebase in future sessions.

## Project Purpose

A single-page marketing/portfolio website showcasing the AgriClimate Assist platform — a climate-smart digital farming solution for South African farmers. The site presents the problem, solution features, an interactive prototype preview, the entrepreneurial journey, and future goals.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Architecture

**Framework**: TanStack Start (SSR-capable React meta-framework on top of Vite).

**Routing**: File-based via TanStack Router. All routes live in `src/routes/`.

- `__root.tsx` — Root shell: HTML document, `<head>` meta tags (title, description, theme-color)
- `index.tsx` — The entire website as one rich React component with section-based navigation using anchor links (`#problem`, `#solution`, etc.)

## Key Files

| File | Role |
|------|------|
| `src/routes/index.tsx` | Entire website — all sections, all components |
| `src/routes/__root.tsx` | Document shell, meta tags |
| `src/styles.css` | CSS custom properties (color palette, fonts), animations, utility classes |
| `vite.config.ts` | Vite + TanStack Start + Tailwind + Netlify plugin config |
| `netlify.toml` | Build command, publish dir (`dist/client`), dev server port |

## Component Structure

All components live directly in `src/routes/index.tsx` (no separate component files). This was a deliberate choice for a single-page site — co-location keeps everything readable in one place.

Named exports within `index.tsx`:
- `AgriClimateAssist` — root page component, contains nav + all section renders
- `ProblemSection` — the climate challenge section
- `SolutionSection` — 5 feature cards with beneficiaries grid
- `PrototypeSection` — interactive phone mockup with 6 screen tabs
- `JourneySection` — 3-column entrepreneurial story
- `FutureSection` — numbered goals grid + vision statement
- Phone screen components: `WelcomeScreen`, `DashboardScreen`, `IrrigationScreen`, `CropScreen`, `AlertsScreen`, `TrackerScreen`

## Design System

All design tokens are CSS custom properties defined in `src/styles.css`:

```css
--bg: #0b1509          /* page background (deep forest) */
--bg-2: #132010        /* alternate section background */
--cream: #f0e8d6       /* primary text */
--cream-dim: #c9bfa8   /* secondary text */
--gold: #d4a83c        /* primary accent */
--green: #5c9e6a       /* secondary accent */
--terra: #c05535       /* warning/problem accent */
--font-display: 'Playfair Display'
--font-body: 'DM Sans'
```

## Conventions

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### Styling
- Tailwind CSS utility classes
- CSS custom properties for theme tokens
- Inline styles preferred for complex/dynamic values; Tailwind for layout helpers (`hidden`, `md:flex`, etc.)

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Type-only imports with `type` keyword

### State Management
- React hooks for local state only

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Non-Obvious Decisions

1. **Single-file page**: All sections and sub-components are in `index.tsx` rather than separate files. For a site this size with no shared components, this avoids needless file-hopping.
2. **`data/products.ts`** remains from the scaffold but is unused. Safe to delete.
3. **`src/routes/products/$productId.tsx`** also remains from the scaffold — unused. Safe to delete.
4. **Phone mockup is purely CSS/React** — no image assets. Each "screen" is a self-contained React component rendering a fake UI.
5. **Grain overlay** is applied via `body::before` pseudo-element with an inline SVG noise filter — do NOT move this to a scrolling container, it must be `position: fixed`.
6. **Scroll-triggered animations** use `IntersectionObserver` via the `useReveal()` hook — avoids heavy animation libraries for simple fade-up reveals.
7. **Google Fonts** loaded via `@import url(...)` in `styles.css` — Playfair Display (display) and DM Sans (body).
