# Bishant Prasad Bidari — Personal Website & Digital Portfolio

Personal professional identity website for **Bishant Prasad Bidari**, built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, and **Lucide Icons**, configured for static deployment on **Cloudflare Pages**.

- **Domain**: `https://bishantprasadbidari.com.np`
- **Architecture**: Static SPA with zero mandatory backend, zero database, and zero runtime paid API dependencies.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build (Cloudflare Workers / Pages)

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- SPA routing (`wrangler.jsonc` with `not_found_handling: "single-page-application"`) and caching/security headers (`public/_headers`) are pre-configured.

## Maintaining Content

All site copy, projects, experience entries, certifications, achievements, research metadata, and blog articles are managed centrally in `src/data/`:

- `src/data/siteConfig.js` — Identity, hero text, navigation, contact details, optional form endpoint, areas of interest, and 3D sculpture dimensions.
- `src/data/experience.js` — Experience timeline and technical foundations.
- `src/data/projects.js` — Projects catalog (append new projects here without changing layouts).
- `src/data/research.js` — Research papers and empirical metrics.
- `src/data/certifications.js` — Certifications gallery (clearly separating completed vs. in-preparation credentials).
- `src/data/achievements.js` — Academic, competition, leadership, and athletics archive.
- `src/data/blog.js` — Blog articles and technical walkthroughs.

## Asset Structure

- `public/assets/profile/` — Optimized editorial portraits and hero assets.
- `originals/profile/` — Unmodified original portrait photographs kept separate from web-optimized versions.
- `public/assets/documents/Bishant-Prasad-Bidari-CV.pdf` — Downloadable CV.
- `public/assets/certificates/`, `achievements/`, `leadership/`, `projects/`, `research/`, `blog/`, `branding/` — WebP-optimized media assets.
