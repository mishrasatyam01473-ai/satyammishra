# SEO Implementation Plan

This plan sequences all engineering, documentation, GitHub, and Search Console tasks across Phases 1–13 without altering visual design or breaking existing React + Vite SSR pre-rendering.

---

## Phase Overview & Approval Gates

### Phase 1–3: Audit & Planning *(Current Step — No Code Modified Yet)*
- [x] Inspect portfolio codebase (`package.json`, `index.html`, `src/`, `public/`, `scripts/prerender.mjs`, `vercel.json`).
- [x] Inspect GitHub profile (`mishrasatyam01473-ai`), Profile README repo, and all `19` public repositories.
- [x] Run live `seo-engine` checks (`headers`, `robots`, `sitemap`, `audit`, `crawl`, `images`, `schema`).
- [x] Produce `SEO_AUDIT_REPORT.md`, `GITHUB_SEO_AUDIT.md`, and `SEO_IMPLEMENTATION_PLAN.md`.

### Phase 4: User Confirmation Before Modifications *(Required Next)*
Resolve discrepancies before editing metadata, profile links, or external accounts:
1. Confirm primary location (`Nashik, Maharashtra, India` vs. `Mumbai, India` / `Vasai-Virar`).
2. Confirm canonical domain (`https://mishrasatyam.vercel.app/` vs. active `satyammishra.dev`).
3. Confirm verified social profile URLs (especially LinkedIn `satyam-mishra-36b06223a` vs. `satyam-mishra3`, Instagram `satyam.mishra_9` vs. `mishraa.satyam_`).
4. Confirm homepage `<title>` preference and whether to tighten meta description to `<= 160` chars.
5. Confirm approval for any GitHub profile/README/repo updates and Google Search Console / Bing Webmaster interactive setup.

---

## Implementation Phases (Post-Confirmation)

### Phase 5: Website Architecture & Modular SEO Components
1. **Centralized Profile Config (`src/config/profile.js`)**:
   - Store canonical name, headline, confirmed location, portfolio URL, email, resume URL (`/Satyam_Mishra_Resume.pdf`), and verified social links cleanly in one module consumed by `portfolio.js`.
2. **Reusable Social Links (`src/components/SocialLinks.jsx`)**:
   - Extract accessible icon links (`rel="noopener noreferrer"`, descriptive `aria-label`s) for reuse across Contact and Footer/Header without altering visual layout.
3. **Metadata & Structured Data Modules (`src/components/SEO.jsx`, `src/components/StructuredData.jsx`)**:
   - Move route-level meta/canonical synchronization out of `src/App.jsx` into `src/components/SEO.jsx`.
   - Maintain SSR pre-rendered head tags and JSON-LD in `index.html` + `scripts/prerender.mjs` cleanly without duplicate `Person` schemas or hydration mismatches.
4. **Update `index.html` & `src/utils/seo.js`**:
   - Align confirmed `<title>`, `<meta name="description">`, `author`, Open Graph, Twitter cards, and `Person` + `ProfilePage` + `WebSite` + `BreadcrumbList` JSON-LD.

### Phase 6: Automated SEO Validation (`npm run seo:check`)
- Add `scripts/seo-check.mjs` + `"seo:check": "node scripts/seo-check.mjs"` in `package.json` to validate on `dist/`:
  - `<title>` and `<meta name="description">` uniqueness across homepage and all `/projects/<slug>` pages
  - Single self-referencing `<link rel="canonical">` per page
  - Absence of `noindex` on indexable routes and presence of `noindex, follow` on `404.html`
  - Valid JSON-LD parsing (`JSON.parse`) and zero broken `@id` references
  - Valid `public/robots.txt` and `public/sitemap.xml` URL parity with built routes
  - Non-empty `alt` text on informative `<img>` tags and internal link target checks

### Phase 7: Strategy & Tracking Documents
- Create factual, research-grounded `KEYWORD_RESEARCH.md`, `PERFORMANCE_AUDIT.md`, `BACKLINK_STRATEGY.md`, and `SEO_CHANGELOG.md`.

### Phase 8: GitHub Profile & Repository Optimization
*(Only after explicit user approval / authenticated `gh` or guided copy)*
- Fix GitHub profile `location` typo (`"Mimbai"`), update `satyammishra` homepage URL to `https://mishrasatyam.vercel.app/`, add repository descriptions & topics, and replace `mishrasatyam01473-ai/README.md` with clean, accurate, verified links (removing 404 MDN links and mismatched handles).

### Phase 9–12: Google Search Console, Bing Webmaster Tools, Build, Deploy & Live Verification
- Run `npm run lint`, `npm run build`, and `npm run seo:check`.
- Deploy to Vercel production and verify live HTTP `200`/`404`, headers, canonicals, JSON-LD, and `seo-engine` crawl.
- Inspect live performance via Chrome DevTools / Lighthouse / PageSpeed Insights and guide/verify GSC URL Inspection + Sitemap submission + Bing Webmaster setup cleanly with the user.
