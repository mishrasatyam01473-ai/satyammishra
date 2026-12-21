# Website Performance & Core Web Vitals Audit

**Target URL:** `https://mishrasatyam.vercel.app/`  
**Audit Date:** 2026-12-21  

---

## 1. Measurement Availability (Honest Reporting)

- **Google PageSpeed Insights API (`pagespeedonline.googleapis.com`):** Returned `HTTP 429` (shared unauthenticated daily quota exceeded; `GOOGLE_API_KEY` not configured in environment).
- **Local `npx lighthouse`:** Timed out locally during Chromium initialization.
- **Measured Edge & Bundle Diagnostics (Observed Directly):**
  - **Live Edge TTFB (`seo-engine headers` / `audit`):** `713ms – 720ms` (`HTTP 200`, `gzip` compression enabled).
  - **Client CSS Bundle (`dist/assets/`):** `20.6 KB` (`5.15 KB` gzip).
  - **Client Entry JS Bundle (`dist/assets/`):** `270.3 KB` (`86.94 KB` gzip) including React `19.3.1`.
  - **Lazy-Loaded Modal Chunk (`ProjectModal`):** `2.3 KB` (`0.94 KB` gzip).
  - **Images (`seo-engine images`):** `2` WebP images (`profile.webp` `37.6 KB`, `avatar.webp` `17.3 KB`), `0` missing dimensions (`width="156" height="156"`), above-the-fold portrait preloaded with `fetchpriority="high"`, offscreen flip avatar uses `loading="lazy"`.
  - **Project Route Asset Bug Fixed:** During inspection, `scripts/prerender.mjs` regex replaced from `<!-- Structured Data -->` to `</head>`, stripping Vite's CSS `<link>` and JS `<script type="module">` on `/projects/<slug>` pages. Adding `<!-- End Structured Data -->` restores full CSS styling and client hydration on all `10` project routes.

---

## 2. Core Web Vitals Targets & Architecture Readiness

| Metric | Google "Good" Target | Implementation Readiness | Next Step to Measure |
|---|---|---|---|
| **LCP** (Largest Contentful Paint) | `<= 2.5s` | Pre-rendered initial HTML + preloaded `/profile.webp` with `fetchpriority="high"` + non-blocking async font stylesheet loading | Run [PageSpeed Insights](https://pagespeed.web.dev/) on Mobile & Desktop and record actual lab + CrUX field `LCP` |
| **INP** (Interaction to Next Paint) | `<= 200ms` | Lightweight client JS (`86.94 KB` gzip), lazy-loaded modal, `requestAnimationFrame`-throttled scroll progress & passive listeners | Verify interaction latency in Chrome DevTools Performance panel / PSI |
| **CLS** (Cumulative Layout Shift) | `<= 0.1` | Explicit `156x156` portrait dimensions, inline critical dark background style, stable grid cards | Confirm `0.00` or `<= 0.1` CLS in PageSpeed Insights |

---

## 3. Recommended Follow-Up Tests
1. Run `https://mishrasatyam.vercel.app/` and `https://mishrasatyam.vercel.app/projects/dynamic-nfc-qr-platform` in **PageSpeed Insights** (`https://pagespeed.web.dev/`) and append real Mobile/Desktop scores here.
2. Optionally set `GOOGLE_API_KEY` locally to enable automated tracking via `seo-engine psi https://mishrasatyam.vercel.app/ --strategy mobile --json`.
