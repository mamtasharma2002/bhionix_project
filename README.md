# Sanskriti University

A single-page marketing and admissions site for Sanskriti University, built with React and Vite.

## Tech stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/) for dev server and production builds
- [React Router](https://reactrouter.com/) for client-side routing
- [Framer Motion](https://www.framer.com/motion/) for animations

## Prerequisites

- [Node.js](https://nodejs.org/) (current LTS recommended)

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server (default: [http://localhost:5173](http://localhost:5173)):

```bash
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite in development mode with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally for testing |
| `npm run lint` | Run ESLint on the project |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home (navigation, content, admission form) |
| `/success` | Submission success |
| Any other path | Redirects to `/` |

## Project layout

```
src/
  components/     # Reusable UI (navigation, footer, forms, modals, etc.)
  pages/          # Route-level views (Home, Success)
  hooks/          # Custom hooks (e.g. admission form state)
  data/           # Site copy and structured content
  styles/         # Global CSS
  assets/         # Images and static files
```

## Production build

After `npm run build`, deploy the contents of the `dist/` directory to any static host or CDN. Configure the host for single-page-app routing so unknown paths fall back to `index.html` if you rely on deep links beyond the routes above.
  
