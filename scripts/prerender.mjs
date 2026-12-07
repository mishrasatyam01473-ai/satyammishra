import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distHtmlPath = path.join(distDir, 'index.html');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
const BASE_URL = 'https://mishrasatyam.vercel.app';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildProjectDescription(project) {
  const stack = (project.stack || []).slice(0, 3).join(', ');
  const full = `${project.summary} Stack: ${stack}.`;
  if (full.length <= 156) return full;
  const trimmed = full.slice(0, 155);
  return `${trimmed.slice(0, trimmed.lastIndexOf(' '))}.`;
}

function buildProjectHtml(template, project, appHtml) {
  const canonicalUrl = `${BASE_URL}/projects/${project.slug}`;
  const title = `${project.title} — Satyam Mishra | Full Stack Developer`;
  const description = buildProjectDescription(project);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${BASE_URL}/#projects` },
      { '@type': 'ListItem', position: 3, name: project.title, item: canonicalUrl },
    ],
  };

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description,
    url: canonicalUrl,
    codeRepository: project.htmlUrl,
    programmingLanguage: project.stack || [],
    author: {
      '@type': 'Person',
      name: 'Satyam Mishra',
      url: `${BASE_URL}/`,
    },
  };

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
    .replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/, '<meta property="og:type" content="article" />')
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

  // Replace homepage structured data blocks with route-specific project + breadcrumb JSON-LD
  html = html.replace(
    /<!-- Structured Data -->[\s\S]*?<\/head>/,
    `<!-- Structured Data -->\n    <script type="application/ld+json">${JSON.stringify(projectSchema)}</script>\n    <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>\n  </head>`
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

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered homepage and ${featuredProjects.length} project pages cleanly.`);
