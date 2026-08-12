# m5a0r7.github.io

Personal site and portfolio for **Mohammad Amin Roohi** — Software & Machine Learning Engineer.

Live at **[m5a0r7.github.io](https://m5a0r7.github.io)**.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), shipped as a
fully static site with no client-side framework.

## Requirements

- Node.js 20 or newer (developed on Node 26)
- npm 10 or newer

## Getting started

```bash
npm install
npm run dev     # http://localhost:4321
```

## Scripts

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload               |
| `npm run build`   | Build the production site into `dist/`             |
| `npm run preview` | Serve the built `dist/` output locally             |
| `npm run check`   | Type-check all Astro and TypeScript files          |

## Editing content

Almost everything on the page — the headline, summary, stats, jobs, skills, education, awards, and
contact details — comes from a single file:

```
src/data/site.ts
```

Change the data there and the page updates. You should rarely need to touch the components.

To publish a new résumé, replace `public/CV.pdf`. It stays available at `/CV.pdf`, the same URL the
previous version of this site used.

## Project layout

```
public/                Static assets served as-is (CV.pdf, favicon, portrait)
src/
  components/          One component per page section, plus the icon set
  data/site.ts         All page content lives here
  layouts/Layout.astro <head>, metadata, JSON-LD, scroll-reveal script
  pages/index.astro    Composes the sections into the page
  styles/global.css    Tailwind theme tokens and shared component classes
.github/workflows/     GitHub Actions deploy pipeline
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes
`dist/` to GitHub Pages.

This requires the repository's Pages source to be set to **GitHub Actions**:

> Settings → Pages → Build and deployment → Source → **GitHub Actions**

Without that setting the workflow will build successfully but fail to deploy.

## Notes

- The contact form posts to a Google Apps Script endpoint, configured as `contactFormAction` in
  `src/data/site.ts`. It includes a honeypot field to deter spam bots.
- Section reveal animations are progressive enhancement. A `<noscript>` fallback shows all content
  when JavaScript is unavailable, and the animations are disabled under
  `prefers-reduced-motion: reduce`.
