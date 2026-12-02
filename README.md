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
`npm install` locally and commit the updated lockfile, switch that step back to `npm ci`.

## Edit content

Everything you would want to change is in `src/data/site.ts`:

- `profile`: name, headline, intro, availability line, email.
- `experience`: roles, most recent first. `featured: true` roles (Relai AI, Contacti AI) get a
  full entry with a summary, highlights and stack; the others get one line. Dates are
  `'YYYY-MM'`; leave `end` out for a current role.
- `education`, `awards`: the compact "Education and awards" section.
- `toolkit`: skill groups.
- `projects`: add 2–3 projects with a link and a measured result. The Projects section only
  appears once this list has entries.

Replace `public/CV.pdf` when the CV changes. The LaTeX source for the CV lives outside this repo.

## How the design is put together

- **Focus**: the page leads with an Experience timeline. Relai AI and Contacti AI get full
  entries; older roles get one line, and the timeline's spine fades from turquoise to grey as it
  goes back in time. The photo sits in the contact section at the end.
- **Colour**: tokens are in `src/styles/global.css`. Neutral light theme by default for every
  visitor; a charcoal dark theme is available from the header toggle. Primary buttons are ink,
  and turquoise is the single highlight colour.
- **Type**: Instrument Sans throughout.
- **HeroUI**: components are used through `@heroui/styles` class names (`button`, `card`, `chip`,
  `link`, `input`, `textarea`, `label`, `field-error`), imported selectively in
  `src/styles/global.css`. Theme variables (`--accent`, `--surface`, ...) are overridden there for
  light and dark. If you later need interactive HeroUI React components, add `@astrojs/react` and
  `@heroui/react`; they share the same styles.

## Structure

```
src/
  data/site.ts          content
  lib/time.ts           date formatting
  layouts/Layout.astro  <head>, SEO tags, theme bootstrapping
  components/           one component per section
  scripts/site.ts       theme toggle, copy email, contact form
  styles/global.css     Tailwind, HeroUI imports, theme tokens
public/                 CV.pdf, favicon, social image, photo
```

`src/components/RubikCube.astro` is the old hero animation. It is no longer used and can be deleted.
