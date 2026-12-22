# Website Performance & Core Web Vitals Audit

**Target URL:** `https://mishrasatyam.vercel.app/`  
**Last Updated:** 2026-12-22  

---

## 1. Measurement Availability & Direct Findings

- **Google PageSpeed Insights API (`pagespeedonline.googleapis.com`):** Returned `HTTP 429` (shared unauthenticated daily quota exceeded; `GOOGLE_API_KEY` not configured in environment).
- **Rank Math `Mobile Speed` & `Minify Javascript` Findings (`83/100` report):**
  - Rank Math reported `Mobile Speed: Test execution failed` (external test server failure, not a slow-site failure) and `Response Time: under 0.8 seconds which is great` + `HTML Size: 7 KB`.
  - Direct inspection of `dist/assets/index-*.js` (`283.37 KB` / `88.32 KB` gzip, `sourcemap: false`) confirms Vite `8.4.1` already minifies all identifiers and removes comments/whitespace via its built-in Oxc minifier. The only `8` newlines inside the bundle belong to escaped newline characters inside React 19 (`react-dom`) stack-trace template literals (`` `    at` ``, ``s.split(`\n`)``).
- **Chrome DevTools MCP Subagent Attempt (`2026-12-22`):** Unable to attach because Chrome remote debugging was not active (`DevToolsActivePort` missing). Live lab CWV (`LCP`, `INP`, `CLS`, `TBT`) remain `IMPLEMENTED BUT NOT VERIFIED` locally until measured via [PageSpeed Insights](https://pagespeed.web.dev/) or Chrome with remote debugging enabled.

---

## 2. Mobile Performance Optimizations Implemented (`2026-12-22`)

1. **`src/components/common/AmbientBackground.jsx`**:
   - Deferred canvas initialization using `requestIdleCallback` (`180ms` timeout, fallback `setTimeout(..., 120)`) so initial above-the-fold hero portrait & `<h1>` paint cleanly without main-thread canvas contention.
   - Reduced mobile viewport (`width <= 640`) particle count cap to `24` (from up to `84`).
   - Skipped offscreen `840x840` radial-gradient `glowSprite` blitting until the visitor actually moves cursor/finger (`mouse.hasMoved`).
2. **Existing Architecture Verified**:
   - `<link rel="preload" as="image" href="/profile.webp" fetchpriority="high">` + explicit `width="156" height="156"` on WebP portraits (`profile.webp` `37.6 KB`, `avatar.webp` `17.3 KB`).
   - Below-the-fold flip avatar uses `loading="lazy"`; `ProjectModal` (`2.33 KB` / `0.94 KB` gzip) is code-split with `React.lazy`.
   - Font stylesheets load non-blockingly (`media="print"` swapped cleanly on mount in `src/main.jsx`).
   - Static immutable caching (`max-age=31536000, immutable`) on `/assets/*` in `vercel.json`.

---

## 3. Manual Verification Steps
1. Open [PageSpeed Insights](https://pagespeed.web.dev/) for `https://mishrasatyam.vercel.app/` (Mobile and Desktop) and check `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.
2. Optionally inspect Performance trace in Chrome DevTools -> Lighthouse / Performance panel on mobile emulation.
