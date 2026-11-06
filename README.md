# Mahmud Sarwar · Portfolio

Static portfolio site built with **Astro 6 + Tailwind CSS v4**. It presents case studies, an architecture view for each project, and skills backed by delivered work. Internal identifiers and links are deliberately left out.

## Editing content

All content lives in typed data files, so you never need to touch markup:

| File | What it holds |
|---|---|
| `src/data/profile.ts` | Name, headline, pitch, bio, hero facts, the 3 focus pillars, **contact links (TODO)** |
| `src/data/projects.ts` | Case studies: summary, highlight groups, stack, period, pillars, `scope`, `featured` (double-width card), `architecture` (diagram lanes) |
| `src/data/skills.ts` | Skill groups; every skill lists `evidence` that links to a project slug |

Before publishing, fill in `profile.contact` (email, LinkedIn, GitHub, résumé). Until you do, dev mode shows a TODO notice and production shows "Contact links coming soon". To offer a résumé, drop `resume.pdf` into `public/` and set `resumeUrl: '/resume.pdf'`.

## Commands

| Command | Action |
|---|---|
| `npm install` | Install dependencies (Node ≥ 22.12) |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run check` | Type-check `.astro` and `.ts` files |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Serve the built site locally |

## Deploying

**Production:** Cloudflare Pages at **https://neloysarwar.pages.dev**, built from this repo on every push to `main`. The build command is `npm run build`, the output directory is `dist`, and the environment variable `NODE_VERSION=22` is set.

`site` in `astro.config.mjs` must match the live URL, because it is used for the canonical and Open Graph URLs. `*.pages.dev` names can't be renamed. Moving to a new address means either a new Pages project or a custom domain (Project → Custom domains).

- **Netlify / Vercel / Cloudflare Pages:** import the repo. The build command is `npm run build` and the output directory is `dist`.
- **GitHub Pages:** use the official [Astro GitHub Pages action](https://docs.astro.build/en/guides/deploy/github/). For a project site (`user.github.io/repo`), also set `base: '/repo'`. All internal links already respect `BASE_URL`.

## Notes

- Tailwind uses CSS-variable design tokens (`src/styles/global.css`). The light and dark themes swap those variables via `data-theme` on `<html>`. The site opens in dark mode; the toggle saves the visitor's choice.
- Fonts are Inter and JetBrains Mono, loaded from Google Fonts with system fallbacks.
- Scroll reveals and the hero console animation turn off under `prefers-reduced-motion`. Content stays visible without JavaScript.
- `package.json` pins `vite` to v7 through `overrides`. This keeps `@tailwindcss/vite` on the same Vite version Astro 6 uses.
- Upgrading to Astro 7 needs Node ≥ 22.23.4.
