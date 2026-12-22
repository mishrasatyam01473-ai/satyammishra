import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');
const BASE_URL = 'https://mishrasatyam.vercel.app';

const errors = [];
const warnings = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

// 1. Essential public SEO & security files
for (const file of ['robots.txt', 'sitemap.xml', 'site.webmanifest', 'favicon.ico', 'og-image.png', '404.html', '.well-known/security.txt']) {
  assert(fs.existsSync(path.join(publicDir, file)), `Missing public/${file}`);
}

const robotsTxt = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
assert(/Allow:\s*\//i.test(robotsTxt), 'robots.txt does not allow crawling /');
assert(
  robotsTxt.includes(`Sitemap: ${BASE_URL}/sitemap.xml`),
  `robots.txt missing Sitemap: ${BASE_URL}/sitemap.xml`
);

const fourOhFour = fs.readFileSync(path.join(publicDir, '404.html'), 'utf8');
assert(/name="robots"\s+content="noindex/i.test(fourOhFour), 'public/404.html must contain noindex directive');

// 2. Sitemap URL parsing & dist coverage
const sitemapXml = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
assert(locMatches.length > 0, 'sitemap.xml has zero <loc> entries');
assert(new Set(locMatches).size === locMatches.length, 'sitemap.xml contains duplicate URLs');

const seenTitles = new Map();
const seenDescriptions = new Map();

for (const loc of locMatches) {
  assert(loc.startsWith(BASE_URL), `Non-canonical origin in sitemap: ${loc}`);
  const relPath = loc.slice(BASE_URL.length) || '/';
  const filePath =
    relPath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, relPath.replace(/^\//, ''), 'index.html');

  assert(fs.existsSync(filePath), `Built HTML missing for sitemap route: ${loc} (${filePath})`);
  if (!fs.existsSync(filePath)) continue;

  const html = fs.readFileSync(filePath, 'utf8');
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  assert(Boolean(title), `Missing <title> on ${relPath}`);
  if (seenTitles.has(title)) {
    errors.push(`Duplicate <title> "${title}" shared by ${seenTitles.get(title)} and ${relPath}`);
  } else {
    seenTitles.set(title, relPath);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  assert(Boolean(desc), `Missing meta description on ${relPath}`);
  if (desc.length > 160) {
    warnings.push(`Meta description length (${desc.length} chars) > 160 on ${relPath}`);
  }
  if (seenDescriptions.has(desc)) {
    errors.push(`Duplicate meta description shared by ${seenDescriptions.get(desc)} and ${relPath}`);
  } else {
    seenDescriptions.set(desc, relPath);
  }

  const canonicals = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/gi)].map((m) => m[1]);
  assert(canonicals.length === 1, `Expected 1 canonical link on ${relPath}, found ${canonicals.length}`);
  if (canonicals[0]) {
    assert(canonicals[0] === loc, `Canonical mismatch on ${relPath}: got ${canonicals[0]}, expected ${loc}`);
  }
  assert(
    html.includes(`<link rel="alternate" hreflang="en-IN" href="${loc}"`) &&
      html.includes(`<link rel="alternate" hreflang="x-default" href="${loc}"`),
    `Missing or mismatched hreflang alternate links on ${relPath}`
  );
  assert(
    html.includes(`<link rel="sitemap" type="application/xml" title="Sitemap" href="${BASE_URL}/sitemap.xml"`),
    `Missing <link rel="sitemap"> on ${relPath}`
  );

  const robotsMeta = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  assert(!robotsMeta || !/noindex/i.test(robotsMeta[1]), `Accidental noindex directive found on ${relPath}`);
  assert(/<html\s+lang="en"/i.test(html), `Missing <html lang="en"> on ${relPath}`);
  assert(/<meta\s+name="viewport"\s+content="[^"]*width=device-width/i.test(html), `Missing responsive viewport meta on ${relPath}`);

  for (const ogProp of ['og:type', 'og:title', 'og:description', 'og:url', 'og:image', 'og:site_name']) {
    const ogRegex = new RegExp(`<meta\\s+property="${ogProp}"\\s+content="[^"]+"`, 'i');
    assert(ogRegex.test(html), `Missing ${ogProp} meta tag on ${relPath}`);
  }

  // H1 check
  const h1Count = [...html.matchAll(/<h1\b[^>]*>/gi)].length;
  assert(h1Count === 1, `Expected exactly 1 <h1> on ${relPath}, found ${h1Count}`);

  // Internal link existence check (/..., excluding /#hash anchors on homepage)
  const internalHrefs = [...html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/gi)].map((m) => m[1]);
  for (const href of internalHrefs) {
    const clean = href.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
    if (clean === '/') continue;
    const asPublicFile = path.join(publicDir, clean.slice(1));
    const asDistRoute = path.join(distDir, clean.slice(1), 'index.html');
    assert(
      fs.existsSync(asPublicFile) || fs.existsSync(asDistRoute),
      `Broken internal link on ${relPath}: ${href}`
    );
  }

  // Image alt & dimension checks
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  for (const img of imgs) {
    assert(/\balt="[^"]+"/i.test(img), `Image missing non-empty alt attribute on ${relPath}: ${img}`);
    assert(/\bwidth="\d+"/i.test(img) && /\bheight="\d+"/i.test(img), `Image missing width/height on ${relPath}: ${img}`);
  }

  // JSON-LD parsing & @id target validation
  const jsonLdScripts = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  assert(jsonLdScripts.length > 0, `Missing JSON-LD structured data on ${relPath}`);
  const parsedBlocks = [];
  for (const match of jsonLdScripts) {
    try {
      const json = JSON.parse(match[1]);
      if (Array.isArray(json['@graph'])) {
        parsedBlocks.push(...json['@graph']);
      } else {
        parsedBlocks.push(json);
      }
    } catch (err) {
      errors.push(`Invalid JSON-LD on ${relPath}: ${err.message}`);
    }
  }
  const declaredIds = new Set(parsedBlocks.map((b) => b['@id']).filter(Boolean));
  for (const block of parsedBlocks) {
    if (block.mainEntity && block.mainEntity['@id']) {
      assert(
        declaredIds.has(block.mainEntity['@id']),
        `Dangling @id reference ${block.mainEntity['@id']} on ${relPath}`
      );
    }
  }
}

console.log(`SEO check inspected ${locMatches.length} canonical routes in dist/.`);
for (const w of warnings) console.warn(`[WARN] ${w}`);
for (const e of errors) console.error(`[FAIL] ${e}`);

if (errors.length > 0) {
  process.exit(1);
}
console.log('ALL LOCAL SEO CHECKS PASSED.');
