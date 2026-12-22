import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  BASE_URL,
  buildPrivacyStructuredData,
  buildProjectDescription,
  buildProjectStructuredData,
  buildProjectTitle,
  PRIVACY_DESCRIPTION,
  PRIVACY_TITLE,
} from '../src/utils/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distHtmlPath = path.join(distDir, 'index.html');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildProjectHtml(template, project, appHtml) {
  const canonicalUrl = `${BASE_URL}/projects/${project.slug}`;
  const title = buildProjectTitle(project);
  const description = buildProjectDescription(project);

  const graphSchema = buildProjectStructuredData(project);

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="en-IN" href="${canonicalUrl}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
    )
    .replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/, '<meta property="og:type" content="article" />\n    <meta property="article:modified_time" content="2026-12-22T00:00:00+05:30" />')
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    )
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`
    );

  // Replace homepage structured data graph cleanly while preserving Vite asset tags
  html = html.replace(
    /<!-- Structured Data -->[\s\S]*?<!-- End Structured Data -->/,
    `<!-- Structured Data -->\n    <script type="application/ld+json">${JSON.stringify(graphSchema)}</script>\n    <!-- End Structured Data -->`
  );

  return html.replace('<!--app-html-->', () => appHtml);
}

const template = fs.readFileSync(distHtmlPath, 'utf8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('Missing <!--app-html--> placeholder in dist/index.html');
}

const { render, portfolioData } = await import(pathToFileURL(ssrEntryPath).href);

// 1. Pre-render homepage (/)
const homeHtml = template.replace('<!--app-html-->', () => render('/'));
fs.writeFileSync(distHtmlPath, homeHtml, 'utf8');

// 2. Pre-render dedicated project pages (/projects/<slug>)
const featuredProjects = (portfolioData.projects || []).filter((p) => p.slug);
for (const project of featuredProjects) {
  const routeDir = path.join(distDir, 'projects', project.slug);
  fs.mkdirSync(routeDir, { recursive: true });
  const projectHtml = buildProjectHtml(template, project, render(`/projects/${project.slug}`));
  fs.writeFileSync(path.join(routeDir, 'index.html'), projectHtml, 'utf8');
}

// 3. Pre-render privacy notice page (/privacy)
const privacyDir = path.join(distDir, 'privacy');
fs.mkdirSync(privacyDir, { recursive: true });
const privacyCanonical = `${BASE_URL}/privacy`;
const privacySchema = buildPrivacyStructuredData();
let privacyHtml = template
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(PRIVACY_TITLE)}</title>`)
  .replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(PRIVACY_DESCRIPTION)}" />`
  )
  .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, `<link rel="canonical" href="${privacyCanonical}" />`)
  .replace(
    /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[^"]*"\s*\/>/,
    `<link rel="alternate" hreflang="en-IN" href="${privacyCanonical}" />`
  )
  .replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/,
    `<link rel="alternate" hreflang="x-default" href="${privacyCanonical}" />`
  )
  .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, `<meta property="og:url" content="${privacyCanonical}" />`)
  .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(PRIVACY_TITLE)}" />`)
  .replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(PRIVACY_DESCRIPTION)}" />`
  )
  .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(PRIVACY_TITLE)}" />`)
  .replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(PRIVACY_DESCRIPTION)}" />`
  )
  .replace(
    /<!-- Structured Data -->[\s\S]*?<!-- End Structured Data -->/,
    `<!-- Structured Data -->\n    <script type="application/ld+json">${JSON.stringify(privacySchema)}</script>\n    <!-- End Structured Data -->`
  )
  .replace('<!--app-html-->', () => render('/privacy'));
fs.writeFileSync(path.join(privacyDir, 'index.html'), privacyHtml, 'utf8');

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered homepage, privacy page, and ${featuredProjects.length} project pages cleanly.`);
