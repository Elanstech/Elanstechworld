import { SITE, DATA, esc, page, words, pageHero, breadcrumbSchema, businessId } from '../layout.mjs';
import { shotImg, host, hasShot, stage, device } from '../media.mjs';
import { logoMarquee, reviewsSection, showroomSection } from './home.mjs';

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

// The kind of business, for the filter on the Work page and for the industry pages.
export const KINDS = [
  ['medical', 'Medical & wellness', /iv therapy|medical spa|psycholog|therapy/i],
  ['beauty', 'Salons & beauty', /salon|day spa|makeup|lash|medical spa/i],
  ['professional', 'Professional services', /account|tax|coaching/i],
  ['property', 'Real estate & property', /real estate|property|co-op/i],
  ['store', 'Online stores', /e-commerce|store/i],
];
export const kindsOf = p => KINDS.filter(([, , re]) => re.test(p.type)).map(([k]) => k);

export function portfolioIndex() {
  const { allProjects } = DATA;
  const withGbp = allProjects.filter(p => p.gbp && hasShot(p.slug, 'gbp'));
  const used = KINDS.filter(([k]) => allProjects.some(p => kindsOf(p).includes(k)));

  const tile = (p, i) => {
    const big = i === 0;
    return `
      <article class="wt${big ? ' wt--lead' : ''}" data-kind="${kindsOf(p).join(' ')}" style="--tint:${p.tint || '#3d8bff'}">
        <header class="wt__top">
          <div>
            <p class="wt__meta"><b>${String(i + 1).padStart(2, '0')}</b>${esc(p.type)} · ${esc(p.location)}${p.isNew ? ' <span class="tag tag--new">New</span>' : ''}${p.status ? ` <span class="tag">${esc(p.status)}</span>` : ''}</p>
            <h2 class="${big ? 'h-xl' : 'h-l'}"><a href="/portfolio/${p.slug}/">${esc(p.name)}</a></h2>
            ${big ? `<p class="wt__sum">${esc(p.summary)}</p>` : ''}
          </div>
          <span class="wt__logo${p.logoDark ? ' is-dark' : ''}"><img src="/assets/work/${p.slug}/logo-320.webp" alt="${esc(p.name)} logo" loading="lazy"></span>
        </header>
        <a class="wt__stage" href="/portfolio/${p.slug}/" tabindex="-1" aria-hidden="true" data-cursor="View">
        ${stage(p, { lazy: i > 0, trio: big, scale: big ? 'min(1180px, 92vw)' : '(min-width: 900px) min(600px, 46vw), 92vw' })}
        </a>
        <footer class="wt__foot">
          <a class="link-arrow" href="/portfolio/${p.slug}/">Case study</a>
          ${visitBtn(p, 'link-arrow')}
        </footer>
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
${pageHero({
    kicker: `${allProjects.length} New York businesses · logos, websites, Google profiles`,
    title: 'Work',
    lede: 'Brands we built end to end for practices, firms and buildings across New York — logos, websites, Google profiles and more. Open a case study for the full story, or go straight to the live site.',
    extra: `<div class="filter" data-filter role="group" aria-label="Filter by kind of business">
      <button type="button" data-k="all" aria-pressed="true">All <span>${allProjects.length}</span></button>
      ${used.map(([k, label]) => `<button type="button" data-k="${k}" aria-pressed="false">${esc(label)} <span>${allProjects.filter(p => kindsOf(p).includes(k)).length}</span></button>`).join('\n      ')}
    </div>`,
  })}

${showroomSection()}

<section class="wp sec sec--sheet t-night2" id="websites" aria-label="Websites">
  <div class="wrap wp__grid">${allProjects.map(tile).join('')}
  </div>
</section>

${withGbp.length ? `<section class="gp sec sec--sheet" id="google" aria-labelledby="gp-title">
  <div class="wrap">
    <div class="head head--split">
      <p class="kicker">Google Business Profiles</p>
      <h2 class="h-xl" id="gp-title" data-rv="words">${words('Found on Google')}</h2>
      <p class="lede">A website is half of it. We also set up and look after the Google Business Profile — photos, hours, posts and reviews — so the business shows up on Maps when someone nearby is searching.</p>
    </div>
  </div>
  <div class="gp__rail" id="gpRail" data-rail data-cursor="Drag" role="region" aria-label="Google Business Profiles — scroll sideways" tabindex="0">
    ${withGbp.map(p => `<figure class="gp__item" data-rail-item>
      <a href="/portfolio/${p.slug}/" aria-label="${esc(p.name)} case study">${device('iphone', shotImg(p, 'gbp', { sizes: '260px', alt: `${p.name} Google Business Profile on Google Maps` }), { sizes: '280px' })}</a>
      <figcaption>${esc(p.name)}<span>${esc(p.location)}</span></figcaption>
    </figure>`).join('\n    ')}
  </div>
  <div class="wrap reel__ctrl" data-rail-ctrl="gpRail">
    <span class="reel__bar" aria-hidden="true"><i></i></span>
    <p class="fine">Captured from Google Maps, December 2026.</p>
    <div class="paddles">
      <button class="paddle" type="button" data-dir="-1" aria-label="Previous profile" disabled></button>
      <button class="paddle" type="button" data-dir="1" aria-label="Next profile"></button>
    </div>
  </div>
</section>` : ''}

${logoMarquee(allProjects, { sectionId: 'logos' })}

${reviewsSection()}`;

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
  const heroCtas = [visitBtn(p, 'btn btn--sun btn--lg'), `<a class="btn btn--line btn--lg" href="/contact/">Start a project like this</a>`, p.liveUrl ? '' : `<span class="tag">${esc(p.status || 'Launching soon')}</span>`].filter(Boolean).join('\n        ');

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
<article class="cs" style="--c1:${p.palette[0].hex};--c2:${p.palette[1].hex};--c3:${(p.palette[2] || p.palette[1]).hex};--tint:${p.tint || p.palette[1].hex}">
  ${pageHero({
    cls: 'cs-hero',
    size: 'h-mega',
    crumbs: [['/portfolio/', 'Work'], [null, p.name]],
    title: p.name,
    lede: esc(p.summary),
    extra: `<dl class="facts">
        ${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('\n        ')}
      </dl>
      <div class="ctas">${heroCtas}</div>`,
  })}

  <section class="cs-stage" aria-label="Home page">
    <div class="wrap">
      <div class="cs-stage__in">
        ${stage(p, { lazy: false, scale: 'min(1240px, 92vw)' })}
      </div>
    </div>
  </section>

  <section class="sec sec--sheet t-paper cs-story">
    <div class="wrap cs-story__in">
      <div>
        <p class="kicker">The brief</p>
        <h2 class="sr-only">The brief</h2>
        <p class="cs-story__brief" data-rv="light">${esc(p.brief)}</p>
      </div>
      <div>
        <h2 class="h-m">What we built</h2>
        <ol class="ticks" data-rv="stagger">${p.built.map(b => `<li>${esc(b)}</li>`).join('')}</ol>
      </div>
    </div>
  </section>

  ${gallery.length ? `<section class="sec sec--sheet cs-gallery" aria-label="Screens">
    <div class="wrap">
      <div class="head"><p class="kicker">Inside the site</p><h2 class="h-xl" data-rv="words">${words('Page by page')}</h2></div>
      <div class="shots">
        ${gallery.map((s, k) => `<figure class="shot${k === 0 || k === 3 ? ' shot--wide' : ''}">
          <div class="device" data-rv="clip">${shotImg(p, s.file, { sizes: k === 0 || k === 3 ? '(min-width: 1320px) 1240px, 94vw' : '(min-width: 900px) 46vw, 94vw', alt: `${p.name} — ${s.caption}` })}</div>
          <figcaption><b>${String(k + 1).padStart(2, '0')}</b>${esc(s.caption)}</figcaption>
        </figure>`).join('\n        ')}
      </div>
    </div>
  </section>` : ''}

  ${phones.length ? `<section class="sec sec--sheet t-night2 cs-phones" aria-label="On phones">
    <div class="wrap cs-phones__in">
      <div class="cs-phones__text">
        <p class="kicker">Phones first</p>
        <h2 class="h-xl" data-rv="words">${words('Built for the phone first')}</h2>
        <p class="lede">Most visitors find ${esc(p.name)} on a phone. Every layout was designed and tested for small screens before desktop${duoShots ? ' — shown here on the iPhone Duo, folded and open' : ''}.</p>
      </div>
      ${duoShots ? `<div class="cs-phones__row cs-phones__row--duo">
        <span data-parallax="34">${device('duo', shotImg(p, phones[0], { sizes: '(min-width: 900px) 200px, 30vw', alt: `${p.name} on the iPhone Duo cover screen` }), { sizes: '(min-width: 900px) 220px, 32vw' })}</span>
        <span data-parallax="-20">${device('duoOpen', shotImg(p, 'duo', { sizes: '(min-width: 900px) 300px, 42vw', alt: `${p.name} on the iPhone Duo, unfolded` }), { sizes: '(min-width: 900px) 320px, 44vw' })}</span>
        ${phones[1] ? `<span data-parallax="46" class="cs-phones__third">${device('duo', shotImg(p, phones[1], { sizes: '(min-width: 900px) 200px, 30vw', alt: `${p.name} on the iPhone Duo cover screen` }), { sizes: '(min-width: 900px) 220px, 32vw' })}</span>` : ''}
      </div>` : `<div class="cs-phones__row">
        ${phones.map(m => `<div class="phone">${shotImg(p, m, { sizes: '(min-width: 900px) 280px, 44vw', alt: `${p.name} on a phone` })}</div>`).join('\n        ')}
      </div>`}
    </div>
  </section>` : ''}

  ${gbp ? `<section class="sec sec--sheet t-paper cs-gbp" aria-labelledby="gbp-title">
    <div class="wrap cs-gbp__in">
      <div class="cs-gbp__phone" data-parallax="30">${device('iphone', shotImg(p, 'gbp', { sizes: '(min-width: 900px) 300px, 60vw', alt: `${p.name} Google Business Profile on Google Maps` }), { sizes: '(min-width: 900px) 320px, 64vw' })}</div>
      <div class="cs-gbp__text">
        <p class="kicker">Google Business Profile</p>
        <h2 class="h-xl" id="gbp-title" data-rv="words">${words('Found on Google')}</h2>
        <p class="lede">The website is where people land. The Google Business Profile is how they find it — on Maps, on a phone, a few blocks away. We set up and look after ${esc(p.name)}'s profile: photos, hours, services and reviews.</p>
        <a class="link-arrow" href="/services/google-business-profile/">Google Business Profile management</a>
      </div>
    </div>
  </section>` : ''}

  ${p.logo ? `<section class="sec sec--sheet cs-logo" aria-labelledby="logo-title">
    <div class="wrap cs-logo__in">
      <div class="cs-logo__text">
        <p class="kicker">Identity</p>
        <h2 class="h-xl" id="logo-title" data-rv="words">${words(p.photos && p.photos.some(ph => ph.file.startsWith('social-')) ? 'The logo & online presence' : 'The logo')}</h2>
        <p class="lede">${p.services.includes('Logo design') ? "Designed by Elan's Tech World, then carried through the website, social media, print and signs." : 'The brand, carried through every page of the website we built.'}</p>
      </div>
      <div class="cs-logo__plate${p.logoDark ? ' is-dark' : ''}" data-rv="clip"><img src="/assets/work/${p.slug}/${p.logo}" alt="${esc(p.name)} logo" loading="lazy"></div>
    </div>
    ${(p.photos || []).length ? `<div class="wrap cs-photos">
      ${p.photos.map(ph => `<figure class="${[ph.wide ? 'is-wide' : '', ph.contain ? 'is-shot' : ''].join(' ').trim()}" data-rv="clip"><img src="/assets/work/${p.slug}/${ph.file}.webp" alt="${esc(p.name)} — ${esc(ph.caption)}" loading="lazy" width="${ph.w || 1600}" height="${ph.h || 1067}"><figcaption>${esc(ph.caption)}</figcaption></figure>`).join('\n      ')}
    </div>` : ''}
  </section>` : ''}

  <section class="sec sec--sheet t-paper cs-brand" aria-labelledby="brand-title">
    <div class="wrap">
      <div class="head"><p class="kicker">Colour, type, build</p><h2 class="h-xl" id="brand-title" data-rv="words">${words('The brand system')}</h2></div>
      <div class="cs-brand__grid">
        <ul class="swatches" data-rv="stagger">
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

  <nav class="cs-next sec sec--sheet" aria-label="Next project" style="--tint:${next.tint || '#3d8bff'}">
    <a class="wrap cs-next__in" href="/portfolio/${next.slug}/" data-cursor="Next">
      <span class="kicker">Next project</span>
      <span class="h-mega cs-next__name">${esc(next.name)}</span>
      <span class="cs-next__meta">${esc(next.type)}, ${esc(next.location)}</span>
      <span class="cs-next__shot" aria-hidden="true"><img src="/assets/work/${next.slug}/wall.webp" alt="" width="560" height="366" loading="lazy"></span>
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
