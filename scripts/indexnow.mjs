import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const HOST = 'mishrasatyam.vercel.app';
const KEY = '815af6db0b53c4725584e5b958dbee9f';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const keyFile = path.join(rootDir, 'public', `${KEY}.txt`);
if (!fs.existsSync(keyFile)) {
  console.error(`Missing IndexNow key file: ${keyFile}`);
  process.exit(1);
}

const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

if (urlList.length === 0) {
  console.error('No URLs found in public/sitemap.xml');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const body = await response.text();
console.log(`IndexNow submission HTTP ${response.status} for ${urlList.length} URLs.`);
if (body) console.log(body);

if (!response.ok) {
  process.exit(1);
}
