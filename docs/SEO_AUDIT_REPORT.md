# SEO Audit Report — `https://mishrasatyam.vercel.app/`

**Audit Date:** 2026-12-21  
**Site Owner:** Satyam Mishra (`mishrasatyam01473-ai`)  
**Stack:** React `19.3.1` + Vite `8.4.0` + SSR Pre-rendering (`scripts/prerender.mjs`) on Vercel  

---

## 1. Executive Summary

Technical SEO foundations on `https://mishrasatyam.vercel.app/` are already substantially built and live-verified: the React + Vite application uses build-time SSR pre-rendering (`vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.mjs`) to output full HTML (`912` words, `1` `<h1>`, `6` `<h2>` headings, semantic landmarks, and `10` dedicated `/projects/<slug>` pages) directly in initial HTTP responses.

However, this audit identified **identity inconsistencies between the portfolio, prompt brief, and GitHub profile**, **snippet/title alignment gaps**, **missing centralized architecture files requested in the brief**, **external GSC/PSI verification gaps**, and **GitHub profile/repository SEO deficiencies**.

---

## 2. Live Verification Snapshot (Observed Tool Results)

| Check | Tool / Method | Observed Result | Status |
|---|---|---|---|
| **HTTP & Transport** | `seo-engine headers` / `curl.exe -4` | `200 OK`, `TTFB: 713–720ms`, `gzip`, `HSTS Active: true`, `http:// -> 308 -> https://` | **PASS** |
| **Robots.txt** | `seo-engine robots` | `200 OK`, `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `*` all `Allowed`; declares `sitemap.xml` | **PASS** |
| **XML Sitemap** | `seo-engine sitemap` | `200 OK`, `11` canonical URLs (`/` + `10` `/projects/<slug>` routes) | **PASS** |
| **Site Crawl** | `seo-engine crawl --max-pages 30` | `11` pages crawled, `0` critical, `0` warning, `0` info issues | **PASS** |
| **On-Page Technical Audit** | `seo-engine audit` | Technical On-Page: `100/100`, `1` `<h1>`, `6` `<h2>`, `33` internal links, `20` external links | **PASS** |
| **Image SEO Audit** | `seo-engine images` | `100/100` (`2` WebP images, `0` missing `alt`, `0` missing `width`/`height`, `fetchPriority="high"` on hero) | **PASS** |
| **JSON-LD Schema Audit** | `seo-engine schema` | `100/100` (`3` valid blocks: `WebSite`, `Person`, `BreadcrumbList`) | **PASS** |
| **Project & 404 Status Codes** | `curl.exe -4` | `/projects/dynamic-nfc-qr-platform` -> `200 OK`; unknown route -> `404` (`public/404.html`, `noindex, follow`) | **PASS** |
| **PageSpeed Insights / Lighthouse** | `pagespeedonline.googleapis.com` / `npx lighthouse` | Unauthenticated PSI API returned `HTTP 429` daily quota exceeded; `npx lighthouse` timed out locally | **NOT VERIFIED** |
| **Google Search Console Live Indexing** | External account required (`gsc_auth: false` in `seo-engine doctor`) | Live indexation & Search Performance metrics not accessible from local CLI without credentials | **WAITING FOR USER / GSC** |

---

## 3. Identified Issues & Gaps

### High Severity
1. **Cross-Platform Identity Contradictions (Location & Social URLs)**
   - **Files / Sources:** `src/data/portfolio.js`, `index.html`, `public/llms.txt`, `public/site.webmanifest`, GitHub profile (`mishrasatyam01473-ai`), GitHub Profile README (`mishrasatyam01473-ai/README.md`).
   - **Finding:**
     - Portfolio & `index.html` say `Mumbai, India` / `Vasai (W)`; your new brief states `Nashik, Maharashtra, India`; GitHub profile `location` has a typo: `"Mimbai"`.
     - Portfolio LinkedIn (`https://www.linkedin.com/in/satyam-mishra-36b06223a`) differs from GitHub Profile README LinkedIn (`https://linkedin.com/in/satyam-mishra3`).
     - Portfolio Instagram (`https://instagram.com/satyam.mishra_9`) differs from GitHub Profile README Instagram (`https://instagram.com/mishraa.satyam_?jplx=...`).
   - **Impact:** Conflicting entity signals weaken Google's Entity/Knowledge Graph association for `"Satyam Mishra"` and split authority across duplicate/stale profile URLs.

2. **GitHub Profile & Repository SEO Deficiencies** *(detailed in `docs/GITHUB_SEO_AUDIT.md`)*
   - **Location:** `https://github.com/mishrasatyam01473-ai` (`19` public repositories).
   - **Finding:** All `19` repositories have `topics: []`, `10` repositories lack descriptions, `satyammishra` repo homepage points to `https://satyammishra-nine.vercel.app` instead of `https://mishrasatyam.vercel.app/`, and Profile README contains broken MDN links (`/en-US/docs/Web/arduino`, etc.), `"aspiring"` framing outdated vs. portfolio, and mismatched social links.
   - **Impact:** Low GitHub search discoverability and fragmented entity linkage back to the main portfolio.

### Medium Severity
3. **Meta Description Length Exceeds SERP Display Width (`186` chars)**
   - **Files:** `index.html`, `src/utils/seo.js`.
   - **Finding:** `seo-engine audit` flagged `Meta description display width (186 units, 186 chars) outside recommended 70-160 unit range for latin content`.
   - **Impact:** Search engines may truncate the snippet mid-sentence on desktop and mobile SERPs.

4. **Homepage `<title>` and `og:title` Alignment with Brand Prompt**
   - **Files:** `index.html`, `src/utils/seo.js`.
   - **Finding:** Current `<title>` is `Satyam Mishra | React & Full-Stack Developer in Mumbai` (`54` chars), while `og:title` is `Satyam Mishra | React & Full-Stack Developer`. Section 5 of your prompt recommends `Satyam Mishra | Full Stack Developer Portfolio` (and location needs confirmation between Mumbai vs. Nashik).
   - **Impact:** Title/location alignment should match your actual target branding cleanly without confusing users or crawlers.

5. **Schema.org Completeness & `sameAs` Coverage**
   - **Files:** `index.html` (lines 114–138), `scripts/prerender.mjs`.
   - **Finding:** Current `Person` JSON-LD only includes `GitHub` in `sameAs` and omits `ProfilePage` (removed earlier to match your verbatim snippet). Adding verified LinkedIn, X, and Mastodon URLs into `sameAs` (once confirmed) and wrapping or pairing cleanly with `ProfilePage` strengthens entity reconciliation—without duplicating `Person`.
   - **Impact:** Richer entity graph connections between your portfolio and verified social/developer profiles.

6. **Domain Strategy Ambiguity (`mishrasatyam.vercel.app` vs. `satyammishra.dev`)**
   - **Finding:** Section 2 lists `Preferred Domain: satyammishra.dev`, while production currently serves on `https://mishrasatyam.vercel.app/`.
   - **Impact:** Changing canonicals before `satyammishra.dev` is purchased, DNS-configured, and live on Vercel would break indexing; requires explicit confirmation first.

### Low Severity / Architecture & Tooling Gaps
7. **Profile, Social Links, SEO, and Structured Data Architecture**
   - **Files:** `src/data/portfolio.js`, `src/components/ContactSection.jsx`, `src/App.jsx`, `index.html`.
   - **Finding:** Profile URLs and social rendering are currently embedded inside `portfolio.js` and `ContactSection.jsx`, while route metadata updates live inside `src/App.jsx`. Prompt Section 13 specifies modular files: `src/config/profile.js`, `src/components/SocialLinks.jsx`, `src/components/SEO.jsx`, and `src/components/StructuredData.jsx`.

8. **Missing Automated Local SEO Check Command (`npm run seo:check`) & Strategy Docs**
   - **Files:** `package.json`.
   - **Finding:** No `npm run seo:check` script exists yet to validate built HTML metadata, canonicals, JSON-LD syntax, `robots.txt`, `sitemap.xml`, internal links, and image `alt` coverage after every build. Planning/tracking Markdown docs (`KEYWORD_RESEARCH.md`, `PERFORMANCE_AUDIT.md`, `BACKLINK_STRATEGY.md`, `SEO_CHANGELOG.md`) also do not exist yet.

9. **Production Hosting & Core Web Vitals Verification**
   - **Finding:** `TTFB` is `713–720ms` on the live edge response, which is workable but can be evaluated alongside mobile LCP/INP/CLS in PageSpeed Insights / Chrome DevTools once quota or `GOOGLE_API_KEY` is available.
