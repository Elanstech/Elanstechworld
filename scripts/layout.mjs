// Shared page shell: <head>, header (with services mega menu), footer. Used by every generated page.
import fs from 'node:fs';
import crypto from 'node:crypto';

export const SITE = {
  origin: 'https://www.elanstechworld.com',
  name: "Elan's Tech World",
  legalName: 'Elan Tech World Inc',   // the registered company; ties business-registry listings to this site
  founder: 'Elan Cohen',
  aka: ['ETW', 'Elans Tech World', 'Elan Tech World'],   // other ways people type the name; used in structured data and llms.txt
  phone: '(929) 417-6819',
  tel: '+19294176819',
  sms: "sms:+19294176819?&body=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20website.",   // one-tap text with a first line filled in
  email: 'elan@elanstechworld.com',
  instagram: 'https://www.instagram.com/elan_tech_world/',
  instagramHandle: '@elan_tech_world',
  google: 'https://www.google.com/maps?cid=16951200880226115955',   // the Google Business Profile (Maps listing)
  indexNowKey: '2822c25ce0c759d6ddc645ceaf992724',                          // proves to Bing/IndexNow that URL updates come from this site (served at /<key>.txt)
  area: 'Rego Park, Queens, NY',
  // Press coverage. Shown in the "As seen on" strip on the home page, in structured data (subjectOf) and in llms.txt.
  press: [
    { name: 'NY Review', logo: '/assets/press/nyreview.webp', url: 'https://nyreview.com/elans-tech-world-etw-a-marketing-agency-in-queens-built-around-one-team/', title: "Elan's Tech World (ETW): A Marketing Agency in Queens Built Around One Team", date: '2026-12-09' },
    { name: 'USA News', url: 'https://usanews.com/elans-tech-world-etw-website-design-in-queens-and-everything-around-it', title: "Elan's Tech World (ETW): Website Design in Queens, and Everything Around It", date: '2026-12-09' },
  ],
  priceFrom: '$2,000',
  // Tracking. Leave blank until the accounts exist — nothing loads while these are empty.
  //   gaId:         Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'
  //   adsId:        Google Ads tag ID, e.g. 'AW-1234567890'
  //   adsLeadLabel: conversion label for a submitted form, adsCallLabel: for a tap on the phone number
  gaId: '',
  adsId: 'AW-16749251365',                 // Google Ads account 643-106-9894
  adsLeadLabel: 'v6_ECKmF57kdEKWW1bI-',     // conversion "Website lead form"
  adsCallLabel: 'Q-phCOHM57kdEKWW1bI-',     // conversion "Site call click"
  // Quiet counters (Dec 2026): counted in Google Ads, never used for bidding. They show whether ad visitors engage.
  adsFormStartLabel: 'PTbrCLz4qMMdEKWW1bI-', // conversion "Form started" — first keystroke in a quote / contact form
  adsWorkViewLabel: 'MTL3CM_8qsMdEKWW1bI-',  // conversion "Scrolled to the work" — the landing page's client work comes on screen
  adsTextLabel: 'CJDDCMqrtMMdEKWW1bI-',      // conversion "Site text click" — a tap on a text-us (sms:) link
};

// Google tag (Analytics + Ads). site.js sends lead_form_submit / phone_click through it.
const tagSnippet = () => {
  const ids = [SITE.gaId, SITE.adsId].filter(Boolean);
  if (!ids.length) return '';
  const conv = {
    lead: SITE.adsId && SITE.adsLeadLabel ? `${SITE.adsId}/${SITE.adsLeadLabel}` : '',
    call: SITE.adsId && SITE.adsCallLabel ? `${SITE.adsId}/${SITE.adsCallLabel}` : '',
    start: SITE.adsId && SITE.adsFormStartLabel ? `${SITE.adsId}/${SITE.adsFormStartLabel}` : '',
    work: SITE.adsId && SITE.adsWorkViewLabel ? `${SITE.adsId}/${SITE.adsWorkViewLabel}` : '',
    text: SITE.adsId && SITE.adsTextLabel ? `${SITE.adsId}/${SITE.adsTextLabel}` : '',
  };
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${ids[0]}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());${ids.map(id => `gtag('config','${id}');`).join('')}window.ETW_CONV=${JSON.stringify(conv)};</script>`;
};

// Filled in by build.mjs so the header/footer can list every service and project.
export const DATA = { projects: [], allProjects: [], services: [], groups: [] };

// Content hash per asset so browsers fetch fresh CSS/JS after every deploy.
const ver = rel => { try { return crypto.createHash('sha1').update(fs.readFileSync(new URL(`../${rel}`, import.meta.url))).digest('hex').slice(0, 8); } catch { return '1'; } };
const CSS_V = ver('css/site.css');
const JS_V = ver('js/site.js');
const LP_CSS_V = ver('css/landing.css');   // the ad landing pages keep their own frozen stylesheet and script
const LP_JS_V = ver('js/landing.js');
const LOGO_V = ver('assets/images/etw-logo.webp');
const ICON_V = ver('assets/favicon/favicon.svg');
// Versioned URL for a file on this site, so a replaced image (logo, share image) is re-fetched instead of served from cache.
const bust = u => u.startsWith(SITE.origin + '/') ? `${u}?v=${ver(u.slice(SITE.origin.length + 1))}` : u;

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// "As seen on" press strip (home hero and the ad landing pages). Logos link to the articles in a new tab.
export const pressStrip = (cls = '') => `<div class="press${cls ? ` ${cls}` : ''}">
      <p class="press__k"><img class="press__laurel" src="/assets/press/laurel.webp" alt="" width="160" height="257" decoding="async"><span>As seen on</span><img class="press__laurel press__laurel--r" src="/assets/press/laurel.webp" alt="" width="160" height="257" decoding="async"></p>
      <ul class="press__list">${SITE.press.map(p => `<li><a class="press__a" href="${esc(p.url)}" target="_blank" rel="noopener" title="${esc(p.title)}">${p.logo ? `<img class="press__logo" src="${p.logo}" alt="${esc(p.name)}" width="480" height="437" decoding="async">` : `<span class="press__wm">${esc(p.name)}</span>`}<span class="sr-only"> — read the feature (opens in a new tab)</span></a></li>`).join('')}</ul>
    </div>`;

export const businessId = `${SITE.origin}/#business`;

export const businessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': businessId,
  name: SITE.name,
  alternateName: SITE.aka,
  legalName: SITE.legalName,
  description:
    "Full-service creative and digital agency in Rego Park, Queens: website design, SEO, Google Business Profile, Instagram filming and management, cinematic video, logo design and branding, business card and flyer printing, signs and property management systems.",
  url: `${SITE.origin}/`,
  logo: `${SITE.origin}/assets/images/etw-logo.png`,
  image: `${SITE.origin}/assets/images/og-image.jpg`,
  telephone: '+1-929-417-6819',
  email: SITE.email,
  founder: { '@type': 'Person', '@id': `${SITE.origin}/#founder`, name: SITE.founder, jobTitle: 'Founder', worksFor: { '@id': businessId } },
  slogan: 'Your whole online presence, run by one team.',
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+1-929-417-6819', email: SITE.email, areaServed: 'US-NY', availableLanguage: ['English'] },
  makesOffer: [
    { '@type': 'Offer', name: 'Business website design', price: '2000', priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: 2000, priceCurrency: 'USD' }, url: `${SITE.origin}/services/web-design/` },
    { '@type': 'Offer', name: 'Online store design', price: '3500', priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: 3500, priceCurrency: 'USD' }, url: `${SITE.origin}/services/web-design/` },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Rego Park', addressRegion: 'NY', postalCode: '11374', addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: 40.7264, longitude: -73.8616 },
  areaServed: [
    { '@type': 'City', name: 'New York City' },
    { '@type': 'AdministrativeArea', name: 'Queens' },
    { '@type': 'AdministrativeArea', name: 'Brooklyn' },
    { '@type': 'AdministrativeArea', name: 'Manhattan' },
    { '@type': 'AdministrativeArea', name: 'The Bronx' },
    { '@type': 'AdministrativeArea', name: 'Staten Island' },
    { '@type': 'AdministrativeArea', name: 'Long Island' },
  ],
  knowsAbout: ['Web design', 'Web development', 'Search engine optimization', 'Local SEO', 'Google Ads', 'Google Business Profile', 'Instagram marketing', 'Social media management', 'Video production', 'Photo editing', 'Logo design', 'Branding', 'Public relations', 'Business card printing', 'Flyer design', 'Signage', 'QR code stands', 'Property management systems'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: DATA.services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.origin}/services/${s.slug}/` } })),
  },
  priceRange: '$$',
  hasMap: SITE.google,
  sameAs: [SITE.instagram, SITE.google],
  subjectOf: SITE.press.map(p => ({ '@type': 'Article', headline: p.title, url: p.url, datePublished: p.date, publisher: { '@type': 'Organization', name: p.name }, about: { '@id': businessId } })),
});

const NAV = [
  { href: '/portfolio/', label: 'Work', key: 'work' },
  { href: '/services/', label: 'Services', key: 'services', mega: true },
  { href: '/pricing/', label: 'Pricing', key: 'pricing' },
  { href: '/whyus/', label: 'Why us', key: 'whyus' },
  { href: '/contact/', label: 'Contact', key: 'contact' },
];

// Headline words wrapped so each can rise out of its own mask (site.js); reads as plain text without scripts.
export const words = (text, cls = '') => text.split(' ').map(w => `<span class="w${cls ? ` ${cls}` : ''}"><span>${esc(w)}</span></span>`).join(' ');

export function head({ title, description, path, image, schema = [], preload = [], extraHead = '', robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1', landing = false, type = 'website' }) {
  const url = `${SITE.origin}${path}`;
  const og = bust(image || `${SITE.origin}/assets/images/og-image.jpg`);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="${landing ? '#fbf8f2' : '#f6f2ea'}">
<meta property="og:type" content="${landing ? 'website' : type}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<meta name="geo.region" content="US-NY">
<meta name="geo.placename" content="Rego Park, Queens, New York">
<link rel="icon" href="/assets/favicon/favicon.svg?v=${ICON_V}" type="image/svg+xml">
<link rel="icon" href="/assets/favicon/favicon-96x96.png?v=${ICON_V}" sizes="96x96" type="image/png">
<link rel="apple-touch-icon" href="/assets/favicon/apple-touch-icon.png?v=${ICON_V}">
<link rel="manifest" href="/assets/favicon/site.webmanifest?v=${ICON_V}">
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/bricolage-grotesque-latin.woff2" crossorigin>
<link rel="stylesheet" href="${landing ? `/css/landing.css?v=${LP_CSS_V}` : `/css/site.css?v=${CSS_V}`}">
<script>(function(d){d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){if(!window.__motionOK)d.classList.remove('motion')},3000)}})(document.documentElement)</script>
${preload.map(p => `<link rel="preload" as="image" href="${p.href}"${p.srcset ? ` imagesrcset="${p.srcset}" imagesizes="${p.sizes || '100vw'}"` : ''} fetchpriority="high">`).join('\n')}
${schema.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
${extraHead}
${tagSnippet()}
</head>`;
}

function megaMenu() {
  const { services, groups, projects } = DATA;
  const feat = projects[0];
  return `<div class="mega-menu" id="megaMenu" hidden>
    <div class="wrap mega-menu__in">
      ${groups.map(g => `<div class="mega-menu__col">
        <p class="mega-menu__group">${esc(g)}</p>
        <ul>
          ${services.filter(s => s.group === g).map(s => `<li><a href="/services/${s.slug}/"><span class="mega-menu__name">${esc(s.menu)}</span><span class="mega-menu__blurb">${esc(s.blurb)}</span></a></li>`).join('\n          ')}
        </ul>
      </div>`).join('\n      ')}
      <a class="mega-menu__feature" href="/portfolio/${feat.slug}/">
        <span class="mega-menu__feature-logo"><img src="/assets/work/${feat.slug}/logo-320.webp" alt="" loading="lazy" width="120" height="120"></span>
        <span class="mega-menu__feature-k">Latest project</span>
        <span class="mega-menu__feature-t">${esc(feat.name)}</span>
        <span class="mega-menu__feature-d">Logo, website, screening flow and Instagram — one studio.</span>
      </a>
    </div>
    <div class="wrap mega-menu__foot"><a href="/services/">All services</a><span>One studio for your whole online presence — from the first Google search to the sign on your door.</span></div>
  </div>`;
}

export function header(active) {
  const { services, groups } = DATA;
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" id="top">
  <div class="wrap site-header__in">
    <a class="brand" href="/" aria-label="${esc(SITE.name)} home">
      <img src="/assets/images/etw-logo.webp?v=${LOGO_V}" alt="" width="58" height="54">
      <span class="brand__name">Elan's Tech World<small>Web design &amp; marketing · Queens, NYC</small></span>
    </a>
    <nav class="nav" aria-label="Main">
      <ul>
        ${NAV.map(n => n.mega
          ? `<li class="nav__mega"><a href="${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a><button class="nav__toggle" type="button" aria-expanded="false" aria-controls="megaMenu" aria-label="Show all services"><i aria-hidden="true"></i></button></li>`
          : `<li><a href="${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('\n        ')}
      </ul>
    </nav>
    <div class="site-header__actions">
      <a class="site-header__phone" href="tel:${SITE.tel}">${SITE.phone}</a>
      <a class="btn btn--sun btn--sm" href="/contact/">Book a free call</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobileNav" aria-label="Open menu"><span></span><span></span></button>
    </div>
  </div>
  <span class="site-header__progress" aria-hidden="true"></span>
  ${megaMenu()}
</header>
  <div class="mobile-nav" id="mobileNav" hidden>
    <ul class="mobile-nav__main">
      <li><a href="/">Home</a></li>
      ${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('\n      ')}
    </ul>
    <div class="mobile-nav__services">
      ${groups.map(g => `<div><p>${esc(g)}</p><ul>${services.filter(s => s.group === g).map(s => `<li><a href="/services/${s.slug}/">${esc(s.menu)}</a></li>`).join('')}</ul></div>`).join('\n      ')}
    </div>
    <div class="mobile-nav__contact">
      <a class="btn btn--sun btn--lg" href="/contact/">Book a free call</a>
      <a href="tel:${SITE.tel}">Call or text ${SITE.phone}</a>
    </div>
  </div>`;
}

// Extra footer columns (industries, areas, guides) are registered by build.mjs once those pages exist.
export const FOOT = { industries: [], areas: [], guides: [] };

export function footer() {
  const { services } = DATA;
  const year = new Date().getFullYear();
  const col = (title, items) => items.length ? `<nav aria-label="Footer: ${esc(title.toLowerCase())}"><h3>${esc(title)}</h3><ul>${items.map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul></nav>` : '';
  const big = "Let's build it.";
  return `<footer class="site-footer grain">
  <div class="site-footer__glow" aria-hidden="true"></div>
  <div class="wrap">
    <div class="site-footer__cta">
      <p class="kicker">Free 30-minute call · fixed quote after · no obligation</p>
      <h2 class="h-mega site-footer__big" data-rv="chars">${big}</h2>
      <div class="site-footer__row">
        <p class="lede">Tell us what your business does and who you want to reach. Elan replies personally, usually the same day.</p>
        <div class="ctas">
          <a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Book a free call<i aria-hidden="true"></i></a>
          <a class="btn btn--line btn--lg" href="tel:${SITE.tel}" data-magnet>${SITE.phone}</a>
        </div>
      </div>
    </div>
    <div class="site-footer__grid">
      <div class="site-footer__about">
        <img src="/assets/images/etw-logo.webp?v=${LOGO_V}" alt="" width="58" height="54" loading="lazy">
        <p>Elan's Tech World (ETW) is a full-service studio in Rego Park, Queens: websites, SEO, Instagram, video, branding, print and signs — your whole online presence, managed by one team across the five boroughs and Long Island.</p>
        <ul class="site-footer__contact">
          <li><a href="tel:${SITE.tel}">${SITE.phone}</a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li><a href="${SITE.instagram}" rel="noopener" target="_blank">Instagram ${SITE.instagramHandle}</a></li>
          <li><a href="${SITE.google}" rel="noopener" target="_blank">Find us on Google</a></li>
          <li>Rego Park, Queens, NY 11374</li>
        </ul>
      </div>
      ${col('Services', services.map(s => [`/services/${s.slug}/`, s.menu]))}
      ${col('Who we build for', FOOT.industries)}
      ${col('Where we work', FOOT.areas)}
      ${col('Studio', [['/portfolio/', 'Work'], ['/pricing/', 'Pricing'], ['/whyus/', 'Why us'], ...(FOOT.guides.length ? [['/guides/', 'Guides']] : []), ['/contact/', 'Contact'], ['/privacy/', 'Privacy policy']])}
    </div>
    <p class="site-footer__word" aria-hidden="true">${"Elan's Tech World".split('').map(c => `<span>${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('')}</p>
    <div class="site-footer__base">
      <p>© ${year} ${SITE.legalName}, doing business as Elan's Tech World (ETW). Every page of this site was written by hand.</p>
      <a href="#top">Back to top</a>
    </div>
  </div>
</footer>
<div class="cur" aria-hidden="true"><span class="cur__dot"></span></div>`;
}

export function scripts({ extra = '', landing = false } = {}) {
  return `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js" defer></script>
<script src="${landing ? `/js/landing.js?v=${LP_JS_V}` : `/js/site.js?v=${JS_V}`}" defer></script>
${extra}`;
}

export function page({ meta, active, body, bodyClass = '', extraScripts = '' }) {
  return `${head(meta)}
<body class="${bodyClass}">
${header(active)}
<main id="main">
${body}
</main>
${footer()}
${scripts({ extra: extraScripts })}
</body>
</html>
`;
}

// Ad landing pages: a short menu (two stops on the page, three pages of the site), so the form and phone number stay the focus.
const LP_NAV = [['#work', 'Our work'], ['#prices', 'Prices'], ['#reviews', 'Reviews'], ['/services/', 'Services'], ['/whyus/', 'Why us']];
export function landingPage({ meta, body }) {
  const year = new Date().getFullYear();
  return `${head({ robots: 'noindex, follow', ...meta, landing: true })}
<body class="is-landing">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" id="top">
  <div class="wrap site-header__in">
    <a class="brand" href="/" aria-label="${esc(SITE.name)} home">
      <img src="/assets/images/etw-logo.webp?v=${LOGO_V}" alt="" width="58" height="54">
      <span class="brand__name">Elan's Tech World<small>Full-service studio, Queens NYC</small></span>
    </a>
    <nav class="nav lp-nav" aria-label="Main">
      <ul>
        ${LP_NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('\n        ')}
      </ul>
    </nav>
    <div class="site-header__actions">
      <a class="lp-site-link" href="${SITE.sms}">Text us</a>
      <a class="btn btn--sun btn--sm" href="tel:${SITE.tel}">Call ${SITE.phone}</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobileNav" aria-label="Open menu"><span></span><span></span></button>
    </div>
  </div>
</header>
  <div class="mobile-nav" id="mobileNav" hidden>
    <ul class="mobile-nav__main">
      ${LP_NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('\n      ')}
    </ul>
    <div class="mobile-nav__contact">
      <a class="btn btn--sun" href="#quote">Get a free quote</a>
      <a href="tel:${SITE.tel}">Call or text ${SITE.phone}</a>
    </div>
  </div>
<main id="main">
${body}
</main>
<div class="lp-bar" data-lp-bar>
  <a class="btn btn--line" href="tel:${SITE.tel}">Call</a>
  <a class="btn btn--line" href="${SITE.sms}">Text</a>
  <a class="btn btn--sun" href="#quote">Get a free quote</a>
</div>
<footer class="lp-foot">
  <div class="wrap lp-foot__in">
    <p>© ${year} Elan's Tech World · Rego Park, Queens, NY · <a href="tel:${SITE.tel}">${SITE.phone}</a></p>
    <p class="lp-foot__nav"><a href="/">Home</a><a href="/services/">Services</a><a href="/portfolio/">Work</a><a href="/whyus/">Why us</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy policy</a></p>
  </div>
</footer>
${scripts({ landing: true })}
</body>
</html>
`;
}

export const breadcrumbSchema = items => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE.origin}${it.path}` })),
});

export const faqSchema = faqs => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const faqList = faqs => `<div class="faq" data-reveal="stagger">
${faqs.map(f => `  <details class="faq__item">
    <summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary>
    <div class="faq__a"><p>${esc(f.a)}</p></div>
  </details>`).join('\n')}
</div>`;

// The new site's question list (the ad landing pages keep faqList above, unchanged).
export const faqs = list => `<div class="faq" data-rv="stagger">
${list.map(f => `  <details class="faq__item">
    <summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary>
    <div class="faq__a"><p>${esc(f.a)}</p></div>
  </details>`).join('\n')}
</div>`;

// Inner-page hero: breadcrumb, small label, a headline whose words rise (pure CSS), a lede and anything extra.
export const pageHero = ({ kicker = '', title, lede = '', extra = '', crumbs = null, cls = '', size = 'h-mega', side = '' }) => `<section class="page-hero grain${cls ? ` ${cls}` : ''}${side ? ' page-hero--split' : ''}">
  <div class="page-hero__glow" aria-hidden="true"></div>
  <div class="wrap page-hero__in">
    <div class="page-hero__main">
      ${crumbs ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([h, t]) => (h ? `<a href="${h}">${esc(t)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(t)}</span>`)).join('')}</nav>` : ''}
      ${kicker ? `<p class="kicker">${kicker}</p>` : ''}
      <h1 class="${size} page-hero__title">${words(title)}</h1>
      ${lede ? `<p class="lede page-hero__lede">${lede}</p>` : ''}
      ${extra ? `<div class="page-hero__extra">${extra}</div>` : ''}
    </div>
    ${side ? `<div class="page-hero__side">${side}</div>` : ''}
  </div>
</section>`;

// A project as a card: the client's home page, logo, name and place. Used on service, industry and area pages.
export const workCard = p => `<a class="wcard" href="/portfolio/${p.slug}/" data-cursor="View" style="--tint:${p.tint || '#3d8bff'}">
  <span class="wcard__shot"><img src="/assets/work/${p.slug}/hero-1440.webp" alt="${esc(p.name)} website, designed and built by Elan's Tech World" width="1440" height="940" loading="lazy" decoding="async"></span>
  <span class="wcard__row"><span class="wcard__logo${p.logoDark ? ' is-dark' : ''}"><img src="/assets/work/${p.slug}/logo-320.webp" alt="" loading="lazy"></span><span class="wcard__t"><b>${esc(p.name)}</b><span>${esc(p.type)} · ${esc(p.location)}</span></span><i aria-hidden="true"></i></span>
</a>`;

// Sticky bar on phones for pages that sell one thing: call, text, or book.
export const callBar = () => `<div class="callbar" data-callbar>
  <a class="btn btn--line" href="tel:${SITE.tel}">Call</a>
  <a class="btn btn--line" href="${SITE.sms}">Text</a>
  <a class="btn btn--sun" href="/contact/">Book a free call</a>
</div>`;
