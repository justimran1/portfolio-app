# Imran Olubodun — Portfolio

A JavaScript portfolio built with React and Vite. The foundation uses a small custom CSS system and no client-side router; the current shell is intentionally minimal while the site is rebuilt in batches.

## Requirements

- Node.js 26 LTS (see `.nvmrc`)
- npm 11

## Development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build is written to `dist/`. Vercel uses the same Node major version and runs `npm run build`.

## Structure

- `src/components/layout`: shared site frame, header, footer, and container
- `src/components/ui`: small reusable interface components
- `src/data/site.js`: verified profile links and contact details
- `src/pages`: page-level composition
- `src/styles`: design tokens, global rules, and component styling

The portfolio will feature exactly two retained projects: Ink & Echoes and Pathscribe. Project case studies are not part of this foundation.
