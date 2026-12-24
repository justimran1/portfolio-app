# Imran Olubodun — Portfolio

A responsive, one-page portfolio built with React and Vite. It presents selected projects, technical focus, experience, and contact information.

## Highlights

- Selected work: Ink & Echoes and Pathscribe
- Light and dark themes
- Scroll-triggered reveals with staggered project and section details
- Reduced-motion support
- Project and profile links maintained in structured data

## Stack

React 19, Vite 8, and CSS. The site uses no client-side router.

## Local development

Requirements: Node.js 26.x and npm 11.x.

```sh
npm ci
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

- `src/components/layout/` — shared header, footer, container, and site layout
- `src/components/sections/` — homepage sections
- `src/components/ui/` — reusable interface components, including theme and reveal controls
- `src/data/projects.js` — project descriptions, technologies, artwork, and links
- `src/data/site.js` — profile links and contact details
- `src/pages/HomePage.jsx` — homepage composition
- `src/styles/` — design tokens, global styles, and component styles
- `public/images/` — portfolio imagery

## Deployment

Vercel builds the site with `npm run build` and serves the generated `dist/` directory.
