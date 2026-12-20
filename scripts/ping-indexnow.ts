/**
 * Free IndexNow submission script for Bing, ChatGPT Search, Yandex & partner engines.
 * Reads every canonical URL from public/sitemap.xml and submits them in one batch.
 *
 * Run: npm run indexnow
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITEMAP = path.join(ROOT, 'public', 'sitemap.xml');
const HOST = 'safartrails.co.in';
const KEY = 'e7b4c9a2f1d84e3b9a6c5d0f2e1a8b7c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

async function main() {
  if (!fs.existsSync(SITEMAP)) {
    throw new Error('public/sitemap.xml not found.');
  }
  const xml = fs.readFileSync(SITEMAP, 'utf8');
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  console.log(`[indexnow] Found ${urlList.length} URLs in sitemap.xml`);

  // Verify key file is live before submitting
  const keyCheck = await fetch(KEY_LOCATION);
  const keyBody = (await keyCheck.text()).trim();
  if (!keyCheck.ok || keyBody !== KEY) {
    throw new Error(`Key file not live yet at ${KEY_LOCATION} (status=${keyCheck.status})`);
  }
  console.log(`[indexnow] Verified key file live at ${KEY_LOCATION}`);

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`[indexnow] Response: HTTP ${res.status} ${res.statusText} ${text}`);
  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
  console.log(`[indexnow] Successfully submitted ${urlList.length} URLs to Bing / ChatGPT Search / IndexNow!`);
}

main().catch((err) => {
  console.error('[indexnow] Failed:', err.message);
  process.exit(1);
});
