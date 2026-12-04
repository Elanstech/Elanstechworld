// Tell Bing (IndexNow) which pages exist right now. Run after a deploy:  node scripts/indexnow.mjs
// It reads the live sitemap, so only pages that are really published get submitted.
import { SITE } from './layout.mjs';

const host = new URL(SITE.origin).host;
const xml = await (await fetch(`${SITE.origin}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).filter(u => u.startsWith(SITE.origin) && !/\.(webp|jpg|png)$/.test(u));
const keyCheck = await fetch(`${SITE.origin}/${SITE.indexNowKey}.txt`);
if (!keyCheck.ok) { console.error('Key file is not live yet — deploy first.'); process.exit(1); }
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: SITE.indexNowKey, keyLocation: `${SITE.origin}/${SITE.indexNowKey}.txt`, urlList }),
});
console.log(`Submitted ${urlList.length} URLs → HTTP ${res.status} ${res.statusText}`);
