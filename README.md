# Satyam Mishra — Developer Portfolio

Personal portfolio of **Satyam Mishra** (`mishrasatyam01473-ai`), Full Stack & React Developer based in Mumbai, Maharashtra, India.

- **Live Portfolio:** [https://mishrasatyam.vercel.app/](https://mishrasatyam.vercel.app/)
- **GitHub:** [https://github.com/mishrasatyam01473-ai](https://github.com/mishrasatyam01473-ai)
- **LinkedIn:** [https://www.linkedin.com/in/satyam-mishra3](https://www.linkedin.com/in/satyam-mishra3)
- **ORCID:** [https://orcid.org/0009-0007-7471-5489](https://orcid.org/0009-0007-7471-5489)
- **Terminal Card:** `npx -y -p https://mishrasatyam.vercel.app/satyam.tgz satyam`

## Tech Stack & Architecture

- **Frontend:** React `19.3.1`, Vite `8.4.1`, responsive editorial CSS (`src/styles/index.css`), lazy-loaded `ProjectModal`
- **SEO & SSR Pre-rendering:** Build-time SSR pre-rendering (`vite build --ssr src/entry-server.jsx` + `scripts/prerender.mjs`) generating static HTML for `/` and `11` `/projects/<slug>` case-study pages
- **Structured Data & Discovery:** JSON-LD (`WebSite`, `ProfilePage`, `Person`, `BreadcrumbList`, `SoftwareSourceCode`), `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`, `public/llms.txt`

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start Vite dev server
npm run lint       # Run oxlint (0 warnings/errors)
npm run build      # Client build + SSR bundle + pre-render 12 canonical routes
npm run seo:check  # Validate built HTML metadata, canonicals, JSON-LD, links, and images
```

## Project Structure

- `src/components/{common,layout,sections,projects,seo}/` — Modular UI and SEO components
- `src/pages/` — `HomePage.jsx` and `ProjectDetailPage.jsx`
- `src/config/profile.js` — Centralized identity and verified social links
- `src/data/portfolio.js` — Experience, education, skills, and project case studies
- `scripts/` — `prerender.mjs` and `seo-check.mjs`
- `cli/` — Source package for `public/satyam.tgz` terminal business card
- `docs/` — SEO audit reports, keyword research, performance benchmarks, and changelog
