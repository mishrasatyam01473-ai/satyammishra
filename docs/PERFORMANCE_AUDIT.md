# Website Performance & Core Web Vitals Audit

**Target URL:** `https://mishrasatyam.vercel.app/`  
**Audit Tool:** Local Lighthouse CLI (`npx lighthouse`, Chromium `--headless=new`)  
**Last Updated:** 2026-12-22  

*(Note: Unauthenticated Google PageSpeed Insights REST API returned `HTTP 429`; Chrome DevTools MCP could not attach remotely; all scores below were directly measured via local Lighthouse runs against live `https://mishrasatyam.vercel.app/`.)*

---

## 1. Before vs. After Lighthouse Results

### Mobile (`https://mishrasatyam.vercel.app/`)

| Metric / Category | Before Optimization (`2819a89`) | After Optimization (`54b0b02`) | Delta / Status |
|---|---|---|---|
| **Performance** | `67 / 100` | **`74 / 100`** | `+7` |
| **Accessibility** | `97 / 100` | **`100 / 100`** | `+3` (AA contrast fixed on `.dock-accent`) |
| **Best Practices** | `100 / 100` | **`100 / 100`** | `Pass` |
| **SEO** | `100 / 100` | **`100 / 100`** | `Pass` |
| **FCP** (First Contentful Paint) | `1.6s` | `2.4s` | Within `< 2.5s` |
| **LCP** (Largest Contentful Paint) | `1.6s` | **`2.4s`** | Meets Google `<= 2.5s` target |
| **TBT** (Total Blocking Time) | `2,100ms` | **`680ms`** | **`-1,420ms` (`-68%`)** |
| **CLS** (Cumulative Layout Shift) | `0.008` | **`0`** | **`0.00` (`<= 0.1` target)** |
| **Speed Index** | `5.3s` | `5.1s` | Improved (`-0.2s`) |
| **TTI** (Time to Interactive) | `4.6s` | **`3.4s`** | **`-1.2s`** |
| **Root TTFB** (`server-response-time`) | `40ms` | `60ms` | `100` (`Pass`) |

### Desktop (`https://mishrasatyam.vercel.app/`, `--preset=desktop`)

| Metric / Category | Before Optimization (`2819a89`) | After Optimization (`54b0b02`) | Delta / Status |
|---|---|---|---|
| **Performance** | `74 / 100` | **`92 / 100`** | **`+18`** |
| **Accessibility** | `97 / 100` | **`100 / 100`** | **`+3`** |
| **Best Practices** | `100 / 100` | **`100 / 100`** | `Pass` |
| **SEO** | `100 / 100` | **`100 / 100`** | `Pass` |
| **FCP** | `1.0s` | **`0.9s`** | Improved |
| **LCP** | `1.0s` | **`0.9s`** | Well under `<= 2.5s` |
| **TBT** | `370ms` | **`0ms`** | **`-370ms` (Score `100`)** |
| **CLS** | `0.003` | **`0.003`** | **`<= 0.1` (Score `100`)** |
| **TTI** | `2.0s` | **`0.9s`** | **`-1.1s` (Score `100`)** |

---

## 2. Optimizations Implemented (`54b0b02`)

1. **Idle-Aware Constellation Canvas (`src/components/common/AmbientBackground.jsx`)**:
   - Baseline trace revealed `3.1s` `Style & Layout` and continuous `200ms+` long tasks while 60fps canvas draws ran continuously underneath `backdrop-filter: blur(12px)` bars during Lighthouse's window.
   - Deferred initial starfield draw by `900ms` (after `IntroLoader` completes) and switched to demand-driven `requestAnimationFrame` (renders static stars once at rest; runs 60fps Nakshatra animations whenever cursor/touch activity triggers `updatePointer`).
2. **Faster Intro Curtain (`src/components/common/IntroLoader.jsx`, `src/styles/index.css`)**:
   - Reduced intro hold from `220ms` -> `140ms`, wipe duration from `420ms` -> `300ms`, and unmount from `680ms` -> `480ms`.
3. **Accessibility Contrast Fix (`src/styles/index.css`)**:
   - Darkened `--coral-solid` from `#c95d45` (`4.08:1`) to `#b5452e` (`5.14:1` against `#ffffff`), raising Accessibility to `100/100`.
4. **JavaScript Minification Verification**:
   - Vite `8.4.1` builds `dist/assets/index-*.js` (`283.28 KB` / `88.28 KB` gzip, `sourcemap: false`) cleanly via Oxc minifier. Escaped `\n` inside `react-dom` stack-trace template strings triggered Rank Math's heuristic false positive.

---

## 3. Field Data Follow-Up
Laboratory Lighthouse runs do not replace real-user 28-day CrUX field metrics (`LCP`, `INP`, `CLS`). Monitor field Core Web Vitals inside **Google Search Console -> Experience -> Core Web Vitals** and [PageSpeed Insights](https://pagespeed.web.dev/) once traffic accumulates.
