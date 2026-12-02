# m5a0r7.github.io

Personal site of Mohammad Amin Roohi, AI Engineer in Vancouver. Live at <https://m5a0r7.github.io>.

Built with [Astro](https://astro.build), [Tailwind CSS v4](https://tailwindcss.com) and
[HeroUI v3](https://heroui.com) styles. Static, no client framework: the only JavaScript is a small
script for the theme toggle, copy-email button and contact form.

## Run it

```bash
npm install      # first time, and after pulling dependency changes
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
```

Pushing to `master` deploys to GitHub Pages through `.github/workflows/deploy.yml`. The deploy step
currently runs `npm install` because `package-lock.json` predates `@heroui/styles`; once you run
`npm install` locally and commit the updated lockfile, switch that step back to `npm ci`. The workflow also
rebuilds on the 1st of each month so durations and the "now" edge of the career trace stay current.

## Edit content

Everything you would want to change is in `src/data/site.ts`:

- `profile`: name, headline, intro, availability line, email.
- `roles`: experience. Dates are `'YYYY-MM'`; leave `end` out for a current role.
- `projects`: add 2–3 projects with a link and a measured result. The Projects section only
  appears once this list has entries.
- `education`, `awards`, `research`, `stackLayers`.

The career trace in the hero is generated from `roles` and `education`, so it updates itself.

Replace `public/CV.pdf` when the CV changes. The LaTeX source for the CV lives outside this repo.

## How the design is put together

- **Concept**: the hero shows the career as a tracing waterfall, the view an AI engineer uses to
  debug an agent run. Rows are real roles and degrees with real dates; each links to its entry.
- **Colour**: tokens are in `src/styles/global.css`. Lapis, turquoise and saffron mark industry,
  research and education everywhere they appear (trace, list markers, favicon).
- **Type**: Bricolage Grotesque for everything, IBM Plex Mono only for time values in the trace.
- **HeroUI**: components are used through `@heroui/styles` class names (`button`, `chip`, `input`,
  `textarea`, `label`, `field-error`, `surface`, `link`), imported selectively in
  `src/styles/global.css`. Theme variables (`--accent`, `--surface`, ...) are overridden there for
  light and dark. If you later need interactive HeroUI React components, add `@astrojs/react` and
  `@heroui/react`; they share the same styles.

## Structure

```
src/
  data/site.ts          content
  lib/time.ts           month maths for durations and the trace
  layouts/Layout.astro  <head>, SEO tags, theme bootstrapping
  components/           one component per section; CareerTrace.astro is the hero visual
  scripts/site.ts       theme toggle, copy email, contact form
  styles/global.css     Tailwind, HeroUI imports, theme tokens
public/                 CV.pdf, favicon, social image, photo
```

`src/components/RubikCube.astro` is the old hero animation. It is no longer used and can be deleted.
