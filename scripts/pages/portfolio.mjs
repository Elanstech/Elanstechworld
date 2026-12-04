import { SITE, DATA, esc, page, breadcrumbSchema, businessId } from '../layout.mjs';
import { shotImg, host, hasShot, stage, device } from '../media.mjs';
import { logoMarquee } from './home.mjs';

const clip = (t, n = 158) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n - 1)).replace(/[,.;:]$/, '') + '…');

const fontSpecimenHref = fonts =>
  'https://fonts.googleapis.com/css2?' +
  fonts.map(f => `family=${encodeURIComponent(f).replace(/%20/g, '+')}`).join('&') +
  `&text=${encodeURIComponent('Aa' + fonts.join(''))}&display=swap`;

// Where a project's "Visit" button goes: the live site, or the preview build while it is launching.
const visitUrl = p => (p.visit === false ? '' : p.liveUrl || p.browseUrl || '');
const visitBtn = (p, cls = 'btn btn--line') => {
  const url = visitUrl(p);
  if (!url) return '';
  return `<a class="${cls} is-ext" href="${esc(url)}" target="_blank" rel="noopener">${p.liveUrl ? `Visit ${esc(host(url))}` : 'Preview the site'}</a>`;
};

export function portfolioIndex() {
  const { allProjects } = DATA;
  const LEAD = 3;   // the first few get a full-width tile; the rest sit two to a row
  const withGbp = allProjects.filter(p => p.gbp && hasShot(p.slug, 'gbp'));

  const tile = (p, i) => {
    const big = i < LEAD;
    return `
      <article class="wt${big ? ' wt--lead' : ''}" style="--tint:${p.tint || '#b48a5a'}" data-reveal>
        <div class="wt__text">
          <span class="wt__logo${p.logoDark ? ' is-dark' : ''}"><img src="/assets/work/${p.slug}/logo-320.webp" alt="${esc(p.name)} logo" loading="lazy"></span>
          <p class="wt__meta">${esc(p.type)} · ${esc(p.location)}${p.isNew ? ' <span class="tag tag--new">New</span>' : ''}${p.status ? ` <span class="tag">${esc(p.status)}</span>` : ''}</p>
          <h2><a href="/portfolio/${p.slug}/">${esc(p.name)}</a></h2>
          ${big ? `<p class="wt__sum">${esc(p.summary)}</p>` : ''}
          <div class="wt__ctas">
            <a class="btn btn--ink btn--sm" href="/portfolio/${p.slug}/">Case study</a>
            ${visitBtn(p, 'btn btn--line btn--sm')}
          </div>
        </div>
        <a class="wt__stage" href="/portfolio/${p.slug}/" tabindex="-1" aria-hidden="true">
        ${stage(p, { lazy: i > 0, trio: big, scale: big ? 'min(1180px, 92vw)' : '(min-width: 900px) min(600px, 46vw), 92vw' })}
        </a>
      </article>`;
  };

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: "Web design portfolio — Elan's Tech World",
      url: `${SITE.origin}/portfolio/`,
      about: { '@id': businessId },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: allProjects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.origin}/portfolio/${p.slug}/`, name: p.name })),
      },
    },
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Work', path: '/portfolio/' }]),
  ];

  const body = `
<section class="page-hero wp-hero">
  <div class="wrap">
    <h1 class="page-hero__title" data-reveal="chars">Work</h1>
    <p class="page-hero__lede">Brands we built end to end for practices, firms and buildings across New York — logos, websites, Google profiles and more. Open a case study for the full story, or go straight to the live site.</p>
    <nav class="jump" aria-label="On this page">
      <a href="#websites">Websites <span>${allProjects.length}</span></a>
      ${withGbp.length ? `<a href="#google">Google profiles <span>${withGbp.length}</span></a>` : ''}
      <a href="#logos">Logos <span>${allProjects.length}</span></a>
    </nav>
  </div>
</section>

<section class="wp" id="websites" aria-label="Websites">
  <div class="wrap wp__grid">${allProjects.map(tile).join('')}
  </div>
</section>

${withGbp.length ? `<section class="gp" id="google" aria-labelledby="gp-title">
  <div class="wrap">
    <div class="split-head">
      <h2 id="gp-title" data-reveal="lines">Found on Google</h2>
      <p>A website is half of it. We also set up and look after the Google Business Profile — photos, hours, posts and reviews — so the business shows up on Maps when someone nearby is searching.</p>
    </div>
  </div>
  <div class="gp__rail" id="gpRail" data-rail role="region" aria-label="Google Business Profiles — scroll sideways" tabindex="0">
    ${withGbp.map(p => `<figure class="gp__item">
      <a href="/portfolio/${p.slug}/" aria-label="${esc(p.name)} case study">${device('iphone', shotImg(p, 'gbp', { sizes: '260px', alt: `${p.name} Google Business Profile on Google Maps` }), { sizes: '280px' })}</a>
      <figcaption>${esc(p.name)}<span>${esc(p.location)}</span></figcaption>
    </figure>`).join('\n    ')}
  </div>
  <div class="wrap wk__ctrl" data-rail-ctrl="gpRail">
    <p class="gp__note">Captured from Google Maps, December 2026.</p>
    <div class="paddles">
      <button class="paddle" type="button" data-dir="-1" aria-label="Previous profile" disabled></button>
      <button class="paddle" type="button" data-dir="1" aria-label="Next profile"></button>
    </div>
  </div>
</section>` : ''}

${logoMarquee(allProjects, { sectionId: 'logos' })}`;

  return page({
    meta: {
      title: "Web Design Portfolio — NYC Client Websites | Elan's Tech World",
      description: `${allProjects.length} client websites we designed and built: medical practices, therapists, med spas, salons, real estate, property management and e-commerce across NYC.`,
      path: '/portfolio/',
      schema,
      preload: [{ href: `/assets/work/${allProjects[0].slug}/hero-1440.webp`, srcset: `/assets/work/${allProjects[0].slug}/hero-1440.webp 1440w, /assets/work/${allProjects[0].slug}/hero.webp 2880w`, sizes: 'calc(min(1180px, 92vw) * 2 / 3)' }],
    },
    active: 'work',
    body,
  });
}

export function caseStudy(p) {
  const { allProjects } = DATA;
  const i = allProjects.indexOf(p);
  const next = allProjects[(i + 1) % allProjects.length];
  const shots = p.shots.filter(s => hasShot(p.slug, s.file));
  const gallery = shots.slice(1);
  const phones = (p.mobile || []).filter(m => hasShot(p.slug, m));
  const duoShots = phones.length && hasShot(p.slug, 'duo');   // new captures: show them on the iPhone Duo
  const gbp = p.gbp && hasShot(p.slug, 'gbp');
  const heroCtas = [visitBtn(p, 'btn btn--sun'), p.liveUrl ? '' : `<span class="tag">${esc(p.status || 'Launching soon')}</span>`].filter(Boolean).join('\n        ');

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: `${p.name} website`,
      headline: `${p.name} — website case study`,
      description: p.summary,
      url: `${SITE.origin}/portfolio/${p.slug}/`,
      image: `${SITE.origin}/assets/work/${p.slug}/og.jpg`,
      creator: { '@id': businessId },
      ...(p.year ? { dateCreated: p.year } : {}),
      about: { '@type': 'Organization', name: p.name, ...(p.liveUrl && p.visit !== false ? { url: p.liveUrl } : {}) },
      keywords: [p.type, p.location, ...p.services].join(', '),
    },
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Work', path: '/portfolio/' }, { name: p.name, path: `/portfolio/${p.slug}/` }]),
  ];

  const facts = [
    ['Industry', p.type],
    ['Location', p.location],
    ['What we did', p.services.join(', ')],
    ...(p.year ? [['Year', p.year]] : []),
  ];

  const body = `
<article class="cs" style="--c1:${p.palette[0].hex};--c2:${p.palette[1].hex};--c3:${(p.palette[2] || p.palette[1]).hex}">
  <header class="cs-hero">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/portfolio/">Work</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span></nav>
      <h1 class="cs-hero__title" data-reveal="chars">${esc(p.name)}</h1>
      <p class="cs-hero__lede">${esc(p.summary)}</p>
      <dl class="facts">
        ${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('\n        ')}
      </dl>
      ${heroCtas ? `<div class="cs-hero__ctas">${heroCtas}</div>` : ''}
    </div>
  </header>

  <section class="cs-stage" aria-label="Home page" style="--tint:${p.tint || '#b48a5a'}">
    <div class="wrap">
      <div class="cs-stage__in">
        ${stage(p, { lazy: false, scale: 'min(1240px, 92vw)' })}
      </div>
    </div>
  </section>

  <section class="cs-story">
    <div class="wrap cs-story__in">
      <div>
        <h2>The brief</h2>
        <p class="cs-story__brief">${esc(p.brief)}</p>
      </div>
      <div>
        <h2>What we built</h2>
        <ul class="ticks">${p.built.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  ${gallery.length ? `<section class="cs-gallery" aria-label="Screens">
    <div class="wrap">
      <h2 class="sr-only">Screens</h2>
      <div class="shots">
        ${gallery.map((s, k) => `<figure class="shot${k === 0 || k === 3 ? ' shot--wide' : ''}">
          <div class="device">${shotImg(p, s.file, { sizes: k === 0 || k === 3 ? '(min-width: 1320px) 1240px, 94vw' : '(min-width: 900px) 46vw, 94vw', alt: `${p.name} — ${s.caption}` })}</div>
          <figcaption>${esc(s.caption)}</figcaption>
        </figure>`).join('\n        ')}
      </div>
    </div>
  </section>` : ''}

  ${phones.length ? `<section class="cs-phones" aria-label="On phones">
    <div class="wrap cs-phones__in">
      <div class="cs-phones__text">
        <h2 data-reveal="lines">Built for the phone first</h2>
        <p>Most visitors find ${esc(p.name)} on a phone. Every layout was designed and tested for small screens before desktop${duoShots ? ' — shown here on the iPhone Duo, folded and open' : ''}.</p>
      </div>
      ${duoShots ? `<div class="cs-phones__row cs-phones__row--duo">
        ${device('duo', shotImg(p, phones[0], { sizes: '(min-width: 900px) 200px, 30vw', alt: `${p.name} on the iPhone Duo cover screen` }), { sizes: '(min-width: 900px) 220px, 32vw' })}
        ${device('duoOpen', shotImg(p, 'duo', { sizes: '(min-width: 900px) 300px, 42vw', alt: `${p.name} on the iPhone Duo, unfolded` }), { sizes: '(min-width: 900px) 320px, 44vw' })}
        ${phones[1] ? device('duo', shotImg(p, phones[1], { sizes: '(min-width: 900px) 200px, 30vw', alt: `${p.name} on the iPhone Duo cover screen` }), { sizes: '(min-width: 900px) 220px, 32vw', cls: 'dev--third' }) : ''}
      </div>` : `<div class="cs-phones__row">
        ${phones.map(m => `<div class="phone">${shotImg(p, m, { sizes: '(min-width: 900px) 280px, 44vw', alt: `${p.name} on a phone` })}</div>`).join('\n        ')}
      </div>`}
    </div>
  </section>` : ''}

  ${gbp ? `<section class="cs-gbp" aria-labelledby="gbp-title">
    <div class="wrap cs-gbp__in">
      <div class="cs-gbp__phone">${device('iphone', shotImg(p, 'gbp', { sizes: '(min-width: 900px) 300px, 60vw', alt: `${p.name} Google Business Profile on Google Maps` }), { sizes: '(min-width: 900px) 320px, 64vw' })}</div>
      <div class="cs-gbp__text">
        <h2 id="gbp-title" data-reveal="lines">Found on Google</h2>
        <p>The website is where people land. The Google Business Profile is how they find it — on Maps, on a phone, a few blocks away. We set up and look after ${esc(p.name)}'s profile: photos, hours, services and reviews.</p>
        <a class="link-arrow" href="/services/google-business-profile/">Google Business Profile management</a>
      </div>
    </div>
  </section>` : ''}

  ${p.logo ? `<section class="cs-logo" aria-labelledby="logo-title">
    <div class="wrap cs-logo__in">
      <div class="cs-logo__text">
        <h2 id="logo-title" data-reveal="lines">${p.photos && p.photos.some(ph => ph.file.startsWith('social-')) ? 'The logo &amp; online presence' : 'The logo'}</h2>
        <p>${p.services.includes('Logo design') ? "Designed by Elan's Tech World, then carried through the website, social media, print and signs." : 'The brand, carried through every page of the website we built.'}</p>
      </div>
      <div class="cs-logo__plate${p.logoDark ? ' is-dark' : ''}" data-reveal><img src="/assets/work/${p.slug}/${p.logo}" alt="${esc(p.name)} logo" loading="lazy"></div>
    </div>
    ${(p.photos || []).length ? `<div class="wrap cs-photos" data-reveal="stagger">
      ${p.photos.map(ph => `<figure class="${[ph.wide ? 'is-wide' : '', ph.contain ? 'is-shot' : ''].join(' ').trim()}"><img src="/assets/work/${p.slug}/${ph.file}.webp" alt="${esc(p.name)} — ${esc(ph.caption)}" loading="lazy" width="${ph.w || 1600}" height="${ph.h || 1067}"><figcaption>${esc(ph.caption)}</figcaption></figure>`).join('\n      ')}
    </div>` : ''}
  </section>` : ''}

  <section class="cs-brand" aria-labelledby="brand-title">
    <div class="wrap">
      <h2 id="brand-title" data-reveal="lines">The brand system</h2>
      <div class="cs-brand__grid">
        <ul class="swatches">
          ${p.palette.map(c => `<li style="--sw:${c.hex}"><span class="swatches__chip"></span><span class="swatches__name">${esc(c.name)}</span><code>${c.hex}</code></li>`).join('\n          ')}
        </ul>
        <ul class="specimens">
          ${p.fonts.map(f => `<li><span class="specimens__aa" style="font-family:'${esc(f)}',serif">Aa</span><span class="specimens__name" style="font-family:'${esc(f)}',serif">${esc(f)}</span></li>`).join('\n          ')}
        </ul>
        <div class="stack">
          <h3>Built with</h3>
          <ul class="chips">${p.stack.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </section>

  <nav class="cs-next" aria-label="Next project">
    <a class="wrap cs-next__in" href="/portfolio/${next.slug}/">
      <span class="cs-next__label">Next project</span>
      <span class="cs-next__name">${esc(next.name)}</span>
      <span class="cs-next__meta">${esc(next.type)}, ${esc(next.location)}</span>
    </a>
  </nav>
</article>`;

  return page({
    meta: {
      title: `${p.name} Website Design | Elan's Tech World`,
      description: clip(`${p.name}: ${p.type.toLowerCase()} in ${p.location}. See how we designed and hand-coded the site, on desktop and phone.`),
      path: `/portfolio/${p.slug}/`,
      image: `${SITE.origin}/assets/work/${p.slug}/og.jpg`,
      schema,
      preload: [{ href: `/assets/work/${p.slug}/hero-1440.webp`, srcset: `/assets/work/${p.slug}/hero-1440.webp 1440w, /assets/work/${p.slug}/hero.webp 2880w`, sizes: 'calc(min(1240px, 92vw) * 2 / 3)' }],
      extraHead: `<link rel="stylesheet" href="${fontSpecimenHref(p.fonts)}">`,
    },
    active: 'work',
    body,
    bodyClass: 'is-case',
  });
}
