# AgriClimate Assist

A climate-smart digital farming website designed to help South African farmers adapt to the growing challenges of climate change.

## What It Is

AgriClimate Assist is an informational and prototype-showcasing website for a climate-smart agricultural platform. It presents the problem, the solution, an interactive prototype mockup, the entrepreneurial journey behind the project, and future goals — all aimed at South African farmers facing unpredictable weather, droughts, crop failure, and water shortages.

## Key Technologies

| Layer | Technology |
|-------|------------|
| Framework | [TanStack Start](https://tanstack.com/start) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Design

- **Color palette**: Deep forest green background (`#0b1509`) with golden wheat accents (`#d4a83c`), sage green (`#5c9e6a`), and terracotta (`#c05535`)
- **Typography**: Playfair Display (display/headings) + DM Sans (body) via Google Fonts
- **Aesthetic**: Dark editorial — earthy, organic, dramatic. Grain texture overlay for depth.
- **Animations**: Scroll-triggered reveals, animated counters, floating phone mockup

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at [http://localhost:3000](http://localhost:3000). With Netlify CLI:

```bash
netlify dev
```

Runs at [http://localhost:8888](http://localhost:8888) with full Netlify feature emulation.

## Building

```bash
npm run build
```

Output goes to `dist/client` as configured in `netlify.toml`.
