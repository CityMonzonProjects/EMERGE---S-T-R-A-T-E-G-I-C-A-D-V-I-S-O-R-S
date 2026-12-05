# Emerge Strategic Advisors — corporate site

Single-page corporate site plus `/discovery` (Discovery Workbook), `/privacy` and a 404 page.

## Stack
Vite 8 · React 19 · TypeScript (strict) · Tailwind CSS v4 · framer-motion · Oxlint.
Requires Node 20.19+ or 22.12+.

## Scripts
- `npm run dev` — local dev server
- `npm run build` — type-check (`tsc -b`) and production build into `dist/`
- `npm run lint` — Oxlint
- `npm run preview` — serve the production build

## Deployment
Netlify (`netlify.toml`). The build generates `dist/__forms.html` for Netlify Forms
(`contact` and `discovery`) from `src/data/workbook.ts`. Do not create it by hand.

Project rules and design system: see `CLAUDE.md`.
