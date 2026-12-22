# SEO Changelog

## 2026-12-21 — Modular SEO Architecture, Schema & Validation Suite
- **Created `src/config/profile.js`**: Centralized identity (`Satyam Mishra`, `Mumbai, Maharashtra, India`), portfolio URL, resume link, and verified `socials` (`github`, `linkedin: satyam-mishra3`, `x`, `instagram: mishraa.satyam_`, `mastodon`) plus `VERIFIED_SAME_AS`.
- **Created `src/components/common/SocialLinks.jsx`**: Extracted reusable accessible social links component powered by `PROFILE_CONFIG`.
- **Created `src/components/seo/SEO.jsx`**: Extracted route-level `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, and Twitter tag synchronization from `src/App.jsx`.
- **Created `src/components/seo/StructuredData.jsx`**: Added pure JSON-LD builders for homepage (`WebSite`, `ProfilePage`, `Person`, `BreadcrumbList`) and project case-study routes (`SoftwareSourceCode`, `BreadcrumbList`).
- **Updated `src/utils/seo.js` & `index.html`**:
  - Set homepage `<title>` and `og:title`/`twitter:title` to `Satyam Mishra | Full Stack Developer Portfolio`.
  - Preserved requested 186-char meta description.
  - Updated `Person` JSON-LD with `@id`, verified `sameAs` URLs, Mumbai `address`, `knowsAbout`, and linked `ProfilePage.mainEntity` cleanly without duplicating `Person`.
  - Added `<!-- End Structured Data -->` marker in `index.html` and updated `scripts/prerender.mjs` so Vite's injected CSS/JS module tags are preserved on all `10` pre-rendered `/projects/<slug>` pages.
- **Updated `public/llms.txt` & `public/sitemap.xml`**: Synced verified social links and `2026-12-21` `lastmod` dates.
- **Created `scripts/seo-check.mjs` & added `npm run seo:check`**: Automated local verification for public files, sitemap route parity, canonicals, titles, descriptions, `<h1>` uniqueness, image `alt` + dimensions, and JSON-LD validity.
- **Created Audit & Strategy Documentation**: `docs/SEO_AUDIT_REPORT.md`, `docs/SEO_IMPLEMENTATION_PLAN.md`, `docs/GITHUB_SEO_AUDIT.md`, `docs/KEYWORD_RESEARCH.md`, `docs/PERFORMANCE_AUDIT.md`, `docs/BACKLINK_STRATEGY.md`, `docs/SEO_CHANGELOG.md`.

## 2026-12-21 — Scalable Folder Architecture Refactor & Cleanup
- Organized `src/components/` into `common/`, `layout/`, `sections/`, `projects/`, and `seo/`.
- Extracted `src/pages/HomePage.jsx` alongside `src/pages/ProjectDetailPage.jsx`, `src/hooks/useRevealSections.js`, and `src/styles/index.css`.
- Moved all SEO Markdown reports into `docs/` and added CI validation workflow `.github/workflows/ci.yml`.
- Removed untracked stale `frontend/node_modules/` directory and synced LinkedIn URL inside `cli/bin/satyam.js` & `public/satyam.tgz`.

## 2026-12-21 — Rank Math Audit Remediation
- **Removed dead 404 GitHub link**: Cleared `https://github.com/chaitanyachaitanyatoraskar-svg/dynamic-QR` (HTTP 404) on `Dynamic NFC & QR Platform` while retaining live deployment (`dynamic-qr-nu-five.vercel.app`) and `/projects/dynamic-nfc-qr-platform`.
- **Title & Meta Description Optimization**: Updated `<title>` to `Satyam Mishra | React & Full Stack Developer Portfolio` (54 chars, aligns with top page keywords like `React`) and tightened meta description to `154` chars (`<= 160` limit).
- **Internal Link Ratio Improvement**: Added `slug: 'portfolio-v1'` (`/projects/portfolio-v1` + `sitemap.xml`) and clean footer navigation links (`/#hero`, `/#about`, `/#skills`, `/#projects`, `/#contact`, `/sitemap.xml`) so unique internal links (`21`) cleanly outnumber external links (`18`).
- **Enhanced `scripts/seo-check.mjs`**: Enforced `<= 160` description length check and internal `<a href="/...">` route/file verification.

## 2026-12-22 — Rank Math `83/100` Follow-Up: Internal Linking, Location Consistency & Mobile Canvas Polish
- **Location Consistency**: Unified `Mumbai, India` inside homepage `meta[name="description"]`, `og:description`, and `twitter:description` (`149` chars, `<= 160` limit) in `index.html` and `src/utils/seo.js`.
- **Contextual Internal Linking**: Connected `AboutSection` (`/#experience`, `/#skills`, `/#education`), `ExperienceSection` (`/Satyam_Mishra_Resume.pdf`, `/#projects`, `/#contact`), `SkillsSection` (`/#projects`), `EducationSection` (`/#experience`), `ProjectDetailPage` (`/#skills`), and complete `<footer>` links (`52` internal `<a>` links across `21` unique destinations vs `18` unique external links).
- **Mobile Performance Polish**: Updated `src/components/common/AmbientBackground.jsx` to defer startup via `requestIdleCallback`, cap mobile star count at `24`, and skip offscreen glow blits prior to pointer/touch activity.
- **Validation & Security Check**: Tightened `scripts/seo-check.mjs` to enforce `lang="en"`, responsive `viewport`, and required Open Graph tags across all `12` pre-rendered routes; removed accidental untracked duplicate `src/components/ProjectsSection.jsx`.

## 2026-12-22 — GitHub Profile README Push & Documentation Sync
- **Updated `mishrasatyam01473-ai/mishrasatyam01473-ai` (`README.md`)**: Committed (`4812955`) and pushed directly to GitHub `main`, syncing `Mumbai, Maharashtra, India`, verified social links (`linkedin.com/in/satyam-mishra3`, `instagram.com/mishraa.satyam_`, `x.com/SatyamMish47438`, `mastodon.social/@satyam_mishra`), removing broken 404 MDN icon links, and linking all 6 featured project case studies.
- **Updated Documentation**: Recorded live verification status in `docs/GITHUB_SEO_AUDIT.md` and `docs/SEO_FINAL_REPORT.md`.

## 2026-12-22 — Lighthouse Optimization & Accessibility 100/100 (`54b0b02`)
- **Performance (`AmbientBackground.jsx`, `IntroLoader.jsx`)**: Switched constellation canvas to idle-aware demand-driven `requestAnimationFrame` after `900ms` settle and tightened intro curtain timing (`480ms`). Cut Mobile Lighthouse TBT from `2,100ms` -> `680ms` and Desktop TBT from `370ms` -> `0ms` (Desktop Performance `74` -> `92`, Mobile Performance `67` -> `74`).
- **Accessibility (`100/100`)**: Updated `--coral-solid` in `src/styles/index.css` from `#c95d45` to `#b5452e` (`5.14:1` contrast with `#ffffff` on `.dock-accent`).
- **Updated `docs/PERFORMANCE_AUDIT.md` & `docs/SEO_FINAL_REPORT.md`**: Logged exact before/after Mobile & Desktop Lighthouse scores and CWV metrics.

## 2026-12-22 — ORCID iD Entity Integration (`0009-0007-7471-5489`)
- Added verified ORCID profile (`https://orcid.org/0009-0007-7471-5489`) to `src/config/profile.js`, `src/components/common/SocialLinks.jsx`, `index.html` (`Person.sameAs`), `public/llms.txt`, `docs/BACKLINK_STRATEGY.md`, and `mishrasatyam01473-ai/README.md`.

## 2026-12-22 — Horizontal Scroll Elimination, Footer Modifier-Click Guard & Docs Polish
- Removed horizontal overflow/scrolling across all breakpoints by wrapping `.social-pills-row` (previously `nowrap` + `overflow-x: auto` on desktop), wrapping `.bottom-dock` and `.top-nav nav` on mobile (`max-width: 640px`), and adding `min-width: 0` grid guards on `.exp-body`, `.spec-pills`, `.repo-card`, and `.contact-field`.
- Synced footer `<time dateTime>` dynamically with `CURRENT_YEAR`, matched modifier/middle-click handling on `FOOTER_LINKS`, added ORCID to `cli/bin/satyam.js` + `public/satyam.tgz`, and expanded root `README.md`.

## 2026-12-22 — All-Crawler Access (Search + AI) & Natural Keyword Enrichment
- Updated `public/robots.txt` to explicitly allow all major search engines, AI search indexers, on-demand user fetchers, and AI crawlers (`Googlebot`, `Google-Extended`, `Google-CloudVertexBot`, `Bingbot`, `DuckDuckBot`, `Applebot`, `Applebot-Extended`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `Claude-SearchBot`, `ClaudeBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `CCBot`, `Bytespider`, `*`).
- Created `public/llms-full.txt` and linked it from `public/llms.txt` + `vercel.json` cache headers (`100/100` `seo-engine llms` coverage).
- Added natural, factual developer keywords (`Software Developer`, `MERN stack`, `React.js`, `Express.js`, `Vasai-Virar`, `Maharashtra`, `Java`, `REST API`, `Tailwind CSS`, `Vite`) across `src/config/profile.js` (`bio` & `about`) and `index.html` (`Person` JSON-LD `description` & `knowsAbout`).
