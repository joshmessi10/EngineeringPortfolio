# Josh López — Engineering Portfolio

Single-page engineering portfolio built with Angular. It presents an interactive, filterable catalog of 17 software, AI, embedded and IoT projects, a career timeline, skills and contact information, in Spanish and English.

## Stack

- Angular 22 (standalone components, signals, no router)
- TypeScript 6 and SCSS
- Static build served by any CDN or static host

## Development

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

The production bundle is written to `dist/engineering-portfolio/browser`.

## Deploy on Render (static site)

- Set `NODE_VERSION=22.22.3` (or newer supported by Angular CLI; `22.12.0` is too old for this build).
- Build command: `npm ci && npm run build`
- Publish directory: `dist/engineering-portfolio/browser`
- Rewrite rule: `/*` → `/index.html`
- Base href is `/`

## Internationalization

- Spanish is the default language; English is fully supported.
- All text lives in typed dictionaries under `src/app/i18n/` (`es.ts`, `en.ts`, `dictionary.types.ts`).
- The selected language is persisted in `localStorage` (`jl-portfolio-lang`) and applied without reload.

## Theme

- Dark mode is the default; the navbar switch toggles between dark and light.
- The selected theme is persisted in `localStorage` (`jl-portfolio-theme`) and restored before first paint.

## Project data and images

- Project metadata: `src/app/data/projects.ts`
- Project roles, impact and objectives: `src/app/data/project-roles.ts`
- Experience: `src/app/data/experience.ts`
- Skills: `src/app/data/skills.ts`
- Text content: `src/app/i18n/es.ts` and `src/app/i18n/en.ts`

Images are expected under `public/images/`:

```text
public/images/projects/<project-slug>/<file>.webp
```

Until an image exists, the UI renders a labeled placeholder showing the expected file path. The expected files are declared in the `gallery` array of each project; empty folders are tracked with `.gitkeep`.

## Content notes

- Replace the placeholder production URL in `public/robots.txt` and `public/sitemap.xml` once the final domain is known.
- Confirm the LinkedIn profile URL in `src/app/data/profile.ts`.
- Screenshots are intentionally omitted; add the `.webp` files at the documented paths to replace placeholders.
