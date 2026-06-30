# Portfolio

A developer portfolio built with **Vue 3 + Vite + TypeScript + Tailwind CSS**, with a markdown-powered blog. Deploys to Vercel.

## Stack

- **Vue 3** (`<script setup>`) + **Vue Router** — SPA with Home, Projects, Blog, Resume
- **Vite 7** — dev server & build
- **Tailwind CSS v4** — styling, dark mode via a `.dark` class
- **unplugin-vue-markdown** + **@shikijs/markdown-it** — `.md` posts compiled to Vue components with syntax highlighting

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check (vue-tsc) + production build to dist/
npm run preview  # serve the production build locally
```

## Project structure

```
src/
├── App.vue                # Shell: nav + <RouterView> + footer
├── main.ts                # App bootstrap
├── style.css              # Tailwind entry + theme
├── router/index.ts        # Routes + per-page <title>
├── composables/
│   └── useTheme.ts         # Dark-mode toggle (persisted to localStorage)
├── components/
│   ├── SiteNav.vue / SiteFooter.vue
│   └── ProjectCard.vue
├── pages/
│   ├── HomeView.vue        # Hero + About + featured projects
│   ├── ProjectsView.vue    # Filterable project grid
│   ├── BlogView.vue        # Post index (newest first)
│   ├── BlogPostView.vue    # Renders a single markdown post
│   ├── ResumeView.vue      # HTML resume + PDF download
│   └── NotFoundView.vue
├── data/
│   ├── projects.ts         # Edit your projects here
│   └── posts.ts            # Loads all content/*.md via import.meta.glob
└── content/
    └── *.md                # Blog posts (frontmatter: title, date, excerpt, tags)
```

## Make it yours

1. Replace `Your Name`, social URLs and copy in `SiteNav.vue`, `SiteFooter.vue`, `HomeView.vue`, `ResumeView.vue`, `index.html`, and `router/index.ts` (`SITE_NAME`).
2. Edit `src/data/projects.ts` with your real projects.
3. Add blog posts as `src/content/*.md` — the filename becomes the URL slug.
4. Drop your `resume.pdf` into `public/` so the Resume download works.
5. Swap `public/favicon.svg`.

## Deploy to Vercel

`vercel.json` already rewrites all routes to `index.html` for SPA routing.

1. Push this repo to GitHub.
2. In Vercel: **New Project → import the repo**. Framework preset **Vite** is auto-detected (build `npm run build`, output `dist`).
3. Deploy. Add a custom domain under the project's **Domains** tab.
