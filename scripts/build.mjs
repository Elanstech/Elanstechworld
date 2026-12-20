// Builds the whole site from data/portfolio.json. No dependencies — runs on any Node 18+.
//   node scripts/build.mjs
// Vercel runs this automatically on every push (see vercel.json → buildCommand).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SITE, DATA, FOOT } from './layout.mjs';
import { ROOT } from './media.mjs';
import { homePage } from './pages/home.mjs';
import { portfolioIndex, caseStudy } from './pages/portfolio.mjs';
import { whyUsPage, contactPage, notFoundPage, privacyPage, pricingPage } from './pages/static.mjs';
import { servicesIndex, servicePage } from './pages/services.mjs';
import { LANDINGS, landing, GOOGLE } from './pages/landing.mjs';
import { HOME_FAQS } from './pages/home.mjs';
import { INDUSTRIES, AREAS, GUIDES, industriesIndex, industryPage, areasIndex, areaPage, guidesIndex, guidePage, llmsFull } from './pages/seo.mjs';

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/portfolio.json'), 'utf8'));
const allProjects = data.projects.filter(p => !p.hidden);
const projects = allProjects.filter(p => p.featured);
const svc = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/services.json'), 'utf8'));
const services = svc.services.filter(s => !s.hidden);
Object.assign(DATA, { projects, allProjects, services, groups: svc.groups, google: GOOGLE });
Object.assign(FOOT, {
  industries: [...INDUSTRIES.map(x => [`/industries/${x.slug}/`, x.menu])],
  areas: [...AREAS.map(a => [`/areas/${a.slug}/`, a.menu]), ['/areas/', 'All areas']],
  guides: GUIDES.map(g => [`/guides/${g.slug}/`, g.menu]),
});
for (const s of services) {
  for (const k of ['slug', 'group', 'menu', 'name', 'blurb', 'title', 'description', 'h1', 'lede', 'body', 'includes', 'faqs']) if (s[k] == null) throw new Error(`services.json: "${s.slug}" is missing "${k}"`);
  if (!svc.groups.includes(s.group)) throw new Error(`services.json: "${s.slug}" has unknown group "${s.group}"`);
}

// Basic validation so a typo in the JSON fails loudly instead of shipping a broken page.
for (const p of allProjects) {
  for (const k of ['slug', 'name', 'type', 'location', 'summary', 'brief', 'built', 'services', 'palette', 'fonts', 'stack', 'shots']) {
    if (p[k] == null || (Array.isArray(p[k]) && !p[k].length && k !== 'stack')) throw new Error(`portfolio.json: "${p.slug || p.name}" is missing "${k}"`);
  }
  if (!fs.existsSync(path.join(ROOT, 'assets/work', p.slug, 'hero.webp'))) console.warn(`! ${p.slug}: no hero.webp in assets/work/${p.slug}/`);
}

const out = [];
const write = (rel, html) => {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  out.push(rel);
};

write('index.html', homePage());
write('services/index.html', servicesIndex());
services.forEach(s => write(`services/${s.slug}/index.html`, servicePage(s)));
write('whyus/index.html', whyUsPage());
write('pricing/index.html', pricingPage());
write('contact/index.html', contactPage());
write('privacy/index.html', privacyPage());
write('portfolio/index.html', portfolioIndex());
allProjects.forEach(p => write(`portfolio/${p.slug}/index.html`, caseStudy(p)));
write('404.html', notFoundPage());
write('industries/index.html', industriesIndex());
INDUSTRIES.forEach(x => write(`industries/${x.slug}/index.html`, industryPage(x)));
write('areas/index.html', areasIndex());
AREAS.forEach(a => write(`areas/${a.slug}/index.html`, areaPage(a)));
write('guides/index.html', guidesIndex());
GUIDES.forEach(g => write(`guides/${g.slug}/index.html`, guidePage(g)));
LANDINGS.forEach(l => write(`${l.path.slice(1)}index.html`, landing(l)));

// Remove generated folders for projects/services no longer in the JSON.
for (const [dir, list] of [['portfolio', allProjects], ['services', services]]) {
  const keep = new Set(list.map(x => x.slug));
  for (const d of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (d.isDirectory() && !keep.has(d.name)) fs.rmSync(path.join(ROOT, dir, d.name), { recursive: true });
  }
}

// Sitemap. "lastmod" is the day a page's content last changed (tracked in data/lastmod.json), not the day of the build,
// so search engines can trust it and re-crawl only what moved.
const today = new Date().toISOString().slice(0, 10);
const modFile = path.join(ROOT, 'data/lastmod.json');
let mods = {};
try { mods = JSON.parse(fs.readFileSync(modFile, 'utf8')); } catch { /* first run */ }
const lastmod = u => {
  const file = path.join(ROOT, u.slice(1), 'index.html');
  const html = fs.readFileSync(file, 'utf8').replace(/\?v=[0-9a-f]{6,10}/g, '');   // ignore cache-busting stamps
  const hash = crypto.createHash('sha1').update(html).digest('hex').slice(0, 12);
  if (!mods[u] || mods[u].hash !== hash) mods[u] = { hash, date: today };
  return mods[u].date;
};
const urls = [
  ['/', '1.0'], ['/services/', '0.9'], ...services.map(x => [`/services/${x.slug}/`, '0.9']), ['/portfolio/', '0.9'], ['/pricing/', '0.9'], ['/whyus/', '0.7'], ['/contact/', '0.8'],
  ...allProjects.map(p => [`/portfolio/${p.slug}/`, p.featured ? '0.8' : '0.7']),
  ['/industries/', '0.7'], ...INDUSTRIES.map(x => [`/industries/${x.slug}/`, '0.8']),
  ['/areas/', '0.6'], ...AREAS.map(a => [`/areas/${a.slug}/`, '0.7']),
  ['/guides/', '0.7'], ...GUIDES.map(g => [`/guides/${g.slug}/`, '0.7']),
  ['/events/', '0.5'],   // hand-made page (not generated here)
  ['/privacy/', '0.3'],
];
const img = p => `\n    <image:image><image:loc>${SITE.origin}/assets/work/${p.slug}/hero.webp</image:loc><image:title>${p.name.replace(/&/g, '&amp;')} website</image:title></image:image>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(([u, pr]) => {
  const p = allProjects.find(x => u === `/portfolio/${x.slug}/`);
  return `  <url>\n    <loc>${SITE.origin}${u}</loc>\n    <lastmod>${lastmod(u)}</lastmod>\n    <priority>${pr}</priority>${p ? img(p) : ''}\n  </url>`;
}).join('\n')}
</urlset>
`);
fs.writeFileSync(modFile, JSON.stringify(Object.fromEntries(urls.map(([u]) => [u, mods[u]])), null, 1) + '\n');

// IndexNow key file: lets us tell Bing (and the assistants that search through it) the moment a page changes.
write(`${SITE.indexNowKey}.txt`, SITE.indexNowKey);

// robots.txt — search engines and AI assistants are all welcome; only build files are off limits.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'CCBot'];
const rules = 'Allow: /\nDisallow: /scripts/\nDisallow: /data/';
write('robots.txt', `User-agent: *\n${rules}\n\n# AI search and assistants: explicitly allowed.\n${AI_BOTS.map(b => `User-agent: ${b}`).join('\n')}\n${rules}\n\nSitemap: ${SITE.origin}/sitemap.xml\n`);

// llms.txt — a plain-language summary AI assistants can read in one request.
const priceLine = x => x.price.map(([k, v, t]) => `${k}: ${v}${t ? ` (${t})` : ''}`).join('; ');
write('llms.txt', `# ${SITE.name} (ETW)

> Full-service creative and digital studio in Rego Park, Queens, New York City. One team for a local business's whole online presence: website design, SEO and Google Ads, Google Business Profile, Instagram filming and management, video, logo design and branding, print, signs and property management systems.

- Location: ${SITE.area} 11374. Serves all five NYC boroughs (Queens, Brooklyn, Manhattan, the Bronx, Staten Island) and Long Island, in person or over video.
- Phone / text: ${SITE.phone}
- Email: ${SITE.email}
- Website: ${SITE.origin}/
- Instagram: ${SITE.instagram}
- Google Business Profile: ${SITE.google}
- Also known as: ${SITE.aka.join(', ')}. "ETW" here means Elan's Tech World, the Queens web design and marketing studio (not Event Tracing for Windows).
- Registered company name: ${SITE.legalName} (trading as ${SITE.name})
- Founder: ${SITE.founder}
- Pricing: business websites from ${SITE.priceFrom}; online stores from $3,500; everything else is a fixed quote after a free 30-minute call.
- Best for: small and local businesses in New York — medical and wellness practices, therapists, med spas, salons, accountants, real estate and property managers.

## Services

${services.map(x => `- [${x.name}](${SITE.origin}/services/${x.slug}/): ${x.description} Pricing — ${priceLine(x)}.`).join('\n')}

## Client work

${allProjects.map(p => `- [${p.name}](${SITE.origin}/portfolio/${p.slug}/): ${p.type}, ${p.location}. ${p.summary}`).join('\n')}

## Who we build for

${INDUSTRIES.map(x => `- [${x.menu}](${SITE.origin}/industries/${x.slug}/): ${x.lede}`).join('\n')}

## Where we work (one office, in Rego Park, Queens)

${AREAS.map(a => `- [${a.menu}](${SITE.origin}/areas/${a.slug}/): ${a.groups.map(([place, slugs]) => `${place} — ${slugs.map(sl => allProjects.find(p => p.slug === sl)?.name).filter(Boolean).join(', ')}`).join('; ')}`).join('\n')}

## Guides

${GUIDES.map(g => `- [${g.h1}](${SITE.origin}/guides/${g.slug}/): ${g.answer}`).join('\n')}

## Reviews

- Google rating: ${GOOGLE.rating} out of 5 from ${GOOGLE.count} reviews (read on the Google listing, December 19 2026): ${GOOGLE.url}

## Press

${SITE.press.map(p => `- [${p.title}](${p.url}) — ${p.name}, ${p.date}`).join('\n')}

## Common questions

${HOME_FAQS.map(f => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pages

- [Home](${SITE.origin}/)
- [All services](${SITE.origin}/services/)
- [Portfolio](${SITE.origin}/portfolio/)
- [Why us](${SITE.origin}/whyus/)
- [Pricing](${SITE.origin}/pricing/)
- [Industries](${SITE.origin}/industries/)
- [Areas](${SITE.origin}/areas/)
- [Guides](${SITE.origin}/guides/)
- [Contact — book a free call](${SITE.origin}/contact/)
- [Full text of the guides and trade pages](${SITE.origin}/llms-full.txt)
`);
write('llms-full.txt', llmsFull());

console.log(`Built ${out.length} files:\n  ${out.join('\n  ')}`);
