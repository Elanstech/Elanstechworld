import { SITE, DATA, esc, page, words, pageHero, workCard, callBar, businessSchema, breadcrumbSchema, faqSchema, faqs, businessId } from '../layout.mjs';
import { serviceVis, DARK_VIS } from '../vis.mjs';
import { vowSection, processSection, pathSection } from './home.mjs';

const AREAS = ['New York City', 'Queens', 'Brooklyn', 'Manhattan', 'The Bronx', 'Staten Island', 'Long Island'];

const BUNDLES = [
  { name: 'Launch', for: 'New businesses and rebrands', items: ['Logo & brand identity', 'Website', 'Google Business Profile', 'Business cards'] },
  { name: 'Grow', for: 'Businesses that want more calls', items: ['SEO & Google Ads', 'Instagram management', 'Monthly content shoot', 'Review QR stands'] },
  { name: 'Open the doors', for: 'New locations and renovations', items: ['Circle & glass signs', 'Opening flyers & banners', 'Website update', 'Opening-week posts'] },
];

const gid = g => `g-${g.toLowerCase().replace(/[^a-z]+/g, '-')}`;
const pane = (s, cls = '') => `<span class="vpane${DARK_VIS.has(s.slug) ? ' is-dark' : ''} sv__pane--${s.slug} is-on${cls ? ` ${cls}` : ''}"><span class="bx__vis">${serviceVis(s.slug)}</span></span>`;

export function servicesIndex() {
  const { services, groups } = DATA;
  const qs = [
    { q: 'What does a full-service studio mean for my business?', a: 'One team handles your website, SEO, Google Business Profile, Instagram, video, branding, print and signs — so everything looks like the same brand and you have one number to call instead of five vendors.' },
    { q: 'Can I hire you for just one service?', a: 'Yes. Many clients start with a website or a logo and add SEO, social media or signs later. Outdoor signs are the one exception — they are only available as part of a bundle.' },
    { q: 'Where do you work?', a: 'We are based in Rego Park, Queens, and work across all five boroughs and Long Island, in person or over video.' },
  ];
  const schema = [
    businessSchema(),
    { '@context': 'https://schema.org', '@type': 'ItemList', name: "Services by Elan's Tech World", itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.origin}/services/${s.slug}/`, name: s.name })) },
    faqSchema(qs),
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }]),
  ];
  let n = 0;
  const body = `
${pageHero({
    kicker: `${services.length} services · one team · Queens, NYC`,
    title: 'Services',
    lede: 'Everything your business needs to be found and chosen, from one studio: websites, search, content, brand, print, signs and the systems behind them.',
    extra: `<nav class="jump" aria-label="Service groups">${groups.map(g => `<a href="#${gid(g)}">${esc(g)}</a>`).join('')}</nav>`,
  })}

${groups.map((g, gi) => `<section class="sec sec--sheet svc-group${gi % 2 ? '' : ' t-paper'}" id="${gid(g)}">
  <div class="wrap">
    <div class="head"><p class="kicker">Group ${gi + 1} of ${groups.length}</p><h2 class="h-xl" data-rv="words">${words(g)}</h2></div>
    <ul class="srows">
      ${services.filter(s => s.group === g).map(s => `<li><a class="srow" href="/services/${s.slug}/" data-cursor="Open">
        <span class="srow__n">${String(++n).padStart(2, '0')}</span>
        <span class="srow__txt">
          <span class="srow__name">${esc(s.name)}</span>
          <span class="srow__blurb">${esc(s.blurb)}</span>
          <span class="chips srow__list">${s.includes.slice(0, 3).map(i => `<span>${esc(i.split(/ — |: /)[0])}</span>`).join('')}</span>
          <span class="srow__go">${esc(s.price[0][1])} · Explore ${esc(s.menu.toLowerCase())}<i aria-hidden="true"></i></span>
        </span>
        <span class="srow__vis" aria-hidden="true">${pane(s)}</span>
      </a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`).join('\n')}

<section class="sec sec--sheet bundles${groups.length % 2 ? '' : ' t-paper'}">
  <div class="wrap">
    <div class="head head--split">
      <p class="kicker">Starting points</p>
      <h2 class="h-xl" data-rv="words">${words('Most clients start with a bundle')}</h2>
      <p class="lede">Pick a starting point and we'll tailor it. Every bundle is quoted as a fixed price after a free call.</p>
    </div>
    <ol class="bundle-list" data-rv="stagger">
      ${BUNDLES.map((b, i) => `<li class="bundle" data-tilt><span class="bundle__n">0${i + 1}</span><h3 class="h-l">${esc(b.name)}</h3><p class="bundle__for">${esc(b.for)}</p><ul>${b.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul><a class="link-arrow" href="/contact/">Ask about ${esc(b.name)}</a></li>`).join('\n      ')}
    </ol>
  </div>
</section>

${pathSection()}

${processSection()}

<section class="home-faq sec sec--sheet t-paper">
  <div class="wrap faq-split">
    <div class="faq-split__head"><p class="kicker">Before you ask</p><h2 class="h-l" data-rv="words">${words('Questions about services')}</h2></div>
    ${faqs(qs)}
  </div>
</section>`;
  return page({
    meta: {
      title: "Services — Web Design, SEO, Social, Branding & Signs | Elan's Tech World",
      description: 'Website design, SEO, Google Business Profile, Instagram filming, video, logo design, business cards, signs and property systems — one studio in Queens, NYC.',
      path: '/services/',
      schema,
    },
    active: 'services',
    body,
  });
}

// "From $2,000" style rows become real prices search engines and AI assistants can read.
const pricedOffers = s => s.price.map(([k, v]) => {
  const m = /^From \$([\d,]+)$/.exec(v);
  if (!m) return null;
  const n = Number(m[1].replace(/,/g, ''));
  return { '@type': 'Offer', name: k, price: String(n), priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: n, priceCurrency: 'USD' }, url: `${SITE.origin}/services/${s.slug}/` };
}).filter(Boolean);

export function servicePage(s) {
  const { services, allProjects } = DATA;
  const work = (s.work || []).map(slug => allProjects.find(p => p.slug === slug)).filter(Boolean);
  const related = services.filter(x => x.slug !== s.slug && x.group === s.group).concat(services.filter(x => x.group !== s.group)).slice(0, 3);
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url: `${SITE.origin}/services/${s.slug}/`,
      provider: { '@id': businessId, '@type': 'ProfessionalService', name: SITE.name },
      areaServed: AREAS.map(a => ({ '@type': 'Place', name: a })),
      hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.includes.map(i => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i } })) },
      ...(pricedOffers(s).length ? { offers: pricedOffers(s) } : {}),
    },
    faqSchema(s.faqs),
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }, { name: s.name, path: `/services/${s.slug}/` }]),
  ];
  const body = `
${pageHero({
    cls: 'svc-hero',
    size: 'h-xl',
    crumbs: [['/services/', 'Services'], [null, s.menu]],
    title: s.h1,
    lede: esc(s.lede),
    extra: `<dl class="price">
        ${s.price.map(([k, v, t]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd><dd class="price__t">${esc(t)}</dd></div>`).join('\n        ')}
      </dl>
      <div class="ctas"><a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Book a free call<i aria-hidden="true"></i></a><a class="btn btn--line btn--lg" href="tel:${SITE.tel}" data-magnet>${SITE.phone}</a></div>`,
    side: `<div class="svc-hero__vis" data-parallax="24">${pane(s)}</div>`,
  })}

<section class="sec sec--sheet t-paper svc-detail">
  <div class="wrap svc-detail__in">
    <div class="svc-detail__body">
      <p class="kicker">What it is</p>
      ${s.body.map((p, i) => `<p${i === 0 ? ' class="svc-detail__lead" data-rv="light"' : ' data-rv="up"'}>${esc(p)}</p>`).join('\n      ')}
    </div>
    <div class="svc-detail__inc">
      <h2 class="h-m">What's included</h2>
      <ol class="ticks" data-rv="stagger">${s.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ol>
    </div>
  </div>
</section>

${(s.photos || []).length ? `<section class="sec sec--sheet svc-photo">
  <div class="wrap svc-photo__grid${s.photos.length > 1 ? ' is-multi' : ''}">
    ${s.photos.map((ph, k) => `<figure class="svc-photo__fig${ph.contain ? ' is-shot' : ''}${k === 0 ? ' is-lead' : ''}" data-rv="clip">
      <img src="${ph.src}" alt="${esc(ph.alt)}" width="${ph.w || 1600}" height="${ph.h || 1066}" loading="lazy" decoding="async">
      <figcaption><span>${esc(ph.caption)}</span>${ph.project ? `<a class="link-arrow" href="/portfolio/${ph.project}/">See the project</a>` : ''}</figcaption>
    </figure>`).join('\n    ')}
  </div>
</section>` : ''}

${work.length ? `<section class="sec sec--sheet svc-work">
  <div class="wrap">
    <div class="head head--split"><p class="kicker">Proof</p><h2 class="h-xl" data-rv="words">${words('See it in our work')}</h2><p class="lede">Real clients, live sites. Open any of them for the full story.</p></div>
    <div class="wcards" data-rv="stagger">
      ${work.map(workCard).join('\n      ')}
    </div>
  </div>
</section>` : ''}

${vowSection()}

<section class="home-faq sec sec--sheet t-paper svc-faq">
  <div class="wrap faq-split">
    <div class="faq-split__head"><p class="kicker">Straight answers</p><h2 class="h-l" data-rv="words">${words(`${s.menu} questions`)}</h2><p class="lede">Something else? Text Elan at <a href="${SITE.sms}">${SITE.phone}</a>.</p></div>
    ${faqs(s.faqs)}
  </div>
</section>

<section class="sec sec--sheet svc-related">
  <div class="wrap">
    <div class="head"><p class="kicker">Next</p><h2 class="h-xl" data-rv="words">${words('Pairs well with')}</h2></div>
    <ul class="srows">
      ${related.map((r, i) => `<li><a class="srow srow--mini" href="/services/${r.slug}/"><span class="srow__n">0${i + 1}</span><span class="srow__txt"><span class="srow__name">${esc(r.name)}</span><span class="srow__blurb">${esc(r.blurb)}</span><span class="srow__go">Explore ${esc(r.menu.toLowerCase())}<i aria-hidden="true"></i></span></span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>
${callBar()}`;
  return page({
    meta: { title: s.title, description: s.description, path: `/services/${s.slug}/`, schema },
    active: 'services',
    body,
    bodyClass: 'is-service has-callbar',
  });
}
