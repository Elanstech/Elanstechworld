import { SITE, DATA, esc, page, businessSchema, faqSchema, faqList } from '../layout.mjs';
import { stage, host, webpSize, device, shotImg, hasShot } from '../media.mjs';

export const HOME_FAQS = [
  { q: 'What does Elan\'s Tech World do?', a: 'We are a full-service studio in Rego Park, Queens. We design and build websites, run SEO, Google Ads and Google Business Profiles, film and manage Instagram, edit video and photos, design logos and brands, print business cards and flyers, make indoor signs and QR stands, and build property management systems.' },
  { q: 'What is ETW?', a: "ETW is short for Elan's Tech World, the full-service creative and digital studio in Rego Park, Queens, New York City, led by Elan Cohen. We build websites and run SEO, Google Business Profiles, Instagram, video, branding, print and signs for local businesses across the five boroughs and Long Island." },
  { q: 'How much does a website cost?', a: 'Business websites start at $2,000 and online stores at $3,500. Other services are quoted after a free call, and every quote is a fixed price agreed before work starts.' },
  { q: 'Can you manage our whole online presence?', a: 'Yes. Many clients hand us everything — website, Google Business Profile, SEO, Instagram and print — so it all stays consistent and they have one person to call.' },
  { q: 'Do you come to us to film for Instagram?', a: 'Yes. We write the scripts and shot lists, film on-site across New York City and Long Island, edit the reels and post them.' },
  { q: 'Do you design and print business cards and signs?', a: 'Yes — business cards, flyers, banners, circle logo signs, glass signs and QR stands are designed here and produced for you. Outdoor signs are available as part of a bundle.' },
  { q: 'Will my website show up on Google?', a: 'Every build ships with technical SEO: fast load times, clean markup, structured data, a sitemap and Google Search Console setup. For competitive searches we also run ongoing SEO, Google Business Profile and Google Ads.' },
  { q: 'Do I own my website and content?', a: 'Yes. You receive the complete source code of your website, and every video, photo and design we make for you is yours.' },
];

// ── Showroom helpers: colors picked from each client's own palette ──
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
const lum = hex => { const [r, g, b] = rgb(hex).map(c => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)); return .2126 * r + .7152 * g + .0722 * b; };
const chroma = hex => { const c = rgb(hex); return Math.max(...c) - Math.min(...c); };
const pick = (list, score) => list.reduce((a, b) => (score(b) > score(a) ? b : a));
const SERIF = /prata|fraunces|newsreader|cormorant|playfair|garamond|serif/i;

// The ambient light behind the devices: the most colorful swatch in the client's palette.
const glowOf = p => pick(p.palette.map(c => c.hex), chroma);
// The section shown on the iPad: the client's second screenshot (falls back to the home page).
const tabShot = p => (p.shots.find((s, i) => i > 0 && hasShot(p.slug, s.file)) || p.shots[0]);

export function showroomData(projects) {
  return projects.map(p => {
    const tab = tabShot(p);
    return {
      name: p.name,
      slug: p.slug,
      where: `${p.type} · ${p.location}`,
      url: p.liveUrl || p.browseUrl || '',
      domain: host(p.liveUrl || p.browseUrl),
      glow: glowOf(p),
      mac: { src: `/assets/work/${p.slug}/hero-1440.webp`, srcset: `/assets/work/${p.slug}/hero-1440.webp 1440w, /assets/work/${p.slug}/hero.webp 2880w`, alt: `${p.name} website on a MacBook Pro, designed and built by Elan's Tech World` },
      ipad: { src: `/assets/work/${p.slug}/${tab.file}-1440.webp`, alt: `${p.name} — ${tab.caption} — on an iPad Pro` },
      duo: { src: `/assets/work/${p.slug}/duo-669.webp`, srcset: `/assets/work/${p.slug}/duo-669.webp 669w, /assets/work/${p.slug}/duo.webp 1338w`, alt: `${p.name} mobile site on an iPhone Duo` },
    };
  });
}

// The brand card on the iPhone: logo plate, palette and type — the identity we designed, in the client's own colors.
const brandCard = (p, i) => {
  const hexes = p.palette.map(c => c.hex);
  const bg = pick(hexes, h => -lum(h));
  const plate = p.logoDark ? bg : pick(hexes, lum);
  const ink = lum(bg) > .35 ? '#13203d' : (lum(plate) > .6 ? plate : '#fff');
  const display = p.fonts[0];
  const body = p.bodyFont || p.fonts[p.fonts.length - 1];
  return `<div class="bc${i === 0 ? ' is-on' : ''}" data-i="${i}" style="--bc-bg:${bg};--bc-plate:${p.logoDark ? 'rgba(255,255,255,.08)' : plate};--bc-ink:${ink}">
              <span class="bc__bar"><b>9:41</b><i></i></span>
              <span class="bc__plate"><img src="/assets/work/${p.slug}/logo-320.webp" alt="" loading="lazy" decoding="async"></span>
              <span class="bc__name">${esc(p.name)}</span>
              <span class="bc__k">Brand identity</span>
              <span class="bc__sw">${hexes.slice(0, 4).map(h => `<i style="background:${h}"></i>`).join('')}</span>
              <span class="bc__type"><b class="${SERIF.test(display) ? 'is-serif' : ''}">Aa</b><span>${esc(display)}${body !== display ? `<br>${esc(body)}` : ''}</span></span>
            </div>`;
};

// A logo plate image: the 320px copy for most screens, the full-size one only where the plate is big enough to need it.
const logoImg = p => {
  const base = `/assets/work/${p.slug}/logo`;
  const full = webpSize(`assets/work/${p.slug}/logo.webp`);
  const set = full && full.w > 320 ? ` srcset="${base}-320.webp 320w, ${base}.webp ${full.w}w" sizes="(min-width: 1320px) 230px, (min-width: 880px) 18vw, 154px"` : '';
  return `<img src="${base}-320.webp"${set} alt="${esc(p.name)} logo designed by Elan's Tech World" loading="lazy">`;
};

// Logos on a slow horizontal scroll: it drifts by itself, and you can swipe or drag it.
export const logoMarquee = (list, { id = 'logos-title', sectionId = '' } = {}) => `<section class="lm"${sectionId ? ` id="${sectionId}"` : ''} aria-labelledby="${id}">
  <div class="wrap">
    <div class="split-head">
      <h2 id="${id}" data-reveal="lines">Logos we've designed</h2>
      <p>Every brand in our portfolio started here — then carried onto the website, Instagram, print and the front door.</p>
    </div>
  </div>
  <div class="lm__rail" data-rail data-marquee role="region" aria-label="Logos we've designed — scroll sideways" tabindex="0">
    <ul class="lm__track">
      ${list.map(p => `<li><a href="/portfolio/${p.slug}/"><span class="lm__plate${p.logoDark ? ' is-dark' : ''}">${logoImg(p)}</span><span class="lm__name">${esc(p.name)}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;

const ROTATE = ['websites', 'reels', 'brands', 'logos', 'flyers', 'signs'];

// The clients in the hero showroom, in order (slugs from data/portfolio.json).
const SHOWROOM = ['alpha-vital-elite-iv', 'cohen-associates', 'lauras-beauty-touch', 'holistic-mental-health-services', 'evia-aesthetics', 'park-city-34'];


export function homePage() {
  const { projects, allProjects, services } = DATA;
  const schema = [
    businessSchema(),
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE.origin}/#website`, name: SITE.name, alternateName: SITE.aka, url: `${SITE.origin}/`, inLanguage: 'en-US', publisher: { '@id': `${SITE.origin}/#business` } },
    faqSchema(HOME_FAQS),
  ];

  // Showroom: the first client on every screen; site.js rotates through the rest.
  const showroom = SHOWROOM.map(slug => allProjects.find(p => p.slug === slug)).filter(Boolean);
  const sr = showroomData(showroom);
  const s0 = sr[0];
  const layers = (d, { lead = false, sizes } = {}) => `<img class="is-on" src="${d.src}"${d.srcset ? ` srcset="${d.srcset}" sizes="${sizes}"` : ''} alt="${esc(d.alt)}"${lead ? ' fetchpriority="high"' : ''} decoding="async"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" decoding="async"><span class="sr__edge" aria-hidden="true"></span>`;
  const srNav = sr.map((s, i) => `<button class="sr__tab" type="button" data-i="${i}" aria-pressed="${i === 0}"><span class="sr__bar"><i></i></span><span class="sr__tab-t"><b>${String(i + 1).padStart(2, '0')}</b>${esc(s.name)}</span></button>`).join('');

  // Recent work: each brand on a MacBook Pro and iPhone Duo, in a swipeable gallery.
  const tiles = projects.map((p, i) => `
      <article class="wk__tile" style="--tint:${p.tint || '#b48a5a'}" aria-label="${esc(p.name)}">
        <header class="wk__top">
          <div class="wk__id">
            <p class="wk__count">${String(i + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}<span>${esc(p.type)} · ${esc(p.location)}</span></p>
            <h3><a href="/portfolio/${p.slug}/">${esc(p.name)}</a></h3>
            <a class="link-arrow" href="/portfolio/${p.slug}/">See the case study</a>
          </div>
          <span class="wk__logo${p.logoDark ? ' is-dark' : ''}"><img src="/assets/work/${p.slug}/logo-320.webp" alt="${esc(p.name)} logo" loading="lazy"></span>
        </header>
        <a class="wk__stage" href="/portfolio/${p.slug}/" tabindex="-1" aria-hidden="true">
        ${stage(p, { scale: 'min(1120px, 86vw)' })}
        </a>
      </article>`).join('');

  // Services as a building: one roof, four floors, a lit window for each service and the front door to book.
  const floors = [...DATA.groups].map((g, gi) => {
    const rooms = services.filter(s => s.group === g);
    const ground = gi === DATA.groups.length - 1;
    return `
        <div class="house__floor${ground ? ' house__floor--ground' : ''}">
          <p class="house__label"><span>${DATA.groups.length - gi}F</span>${esc(g)}</p>
          <ul class="house__rooms">
            ${rooms.map(s => `<li><a class="room" href="/services/${s.slug}/"><span class="room__t">${esc(s.menu)}</span><span class="room__d">${esc(s.blurb)}</span><span class="room__go" aria-hidden="true"></span></a></li>`).join('\n            ')}${ground ? `
            <li class="house__door"><a class="room room--door" href="/contact/"><span class="room__k">Front door</span><span class="room__t">Come on in</span><span class="room__d">Book a free 30-minute call.</span><span class="room__knob" aria-hidden="true"></span></a></li>` : ''}
          </ul>
        </div>`;
  }).join('');

  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero__in">
    <div class="seal" aria-hidden="true">
      <svg viewBox="0 0 200 200" width="200" height="200"><defs><path id="sealPath" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"/></defs><circle cx="100" cy="100" r="97" class="seal__ring"/><circle cx="100" cy="100" r="62" class="seal__ring"/><text class="seal__text"><textPath href="#sealPath" textLength="500" lengthAdjust="spacing">Full-service studio · Rego Park, Queens ·&#160;</textPath></text></svg>
      <span class="seal__mark">ETW</span>
    </div>
    <h1 class="hero__title" id="hero-title">
      <span class="sr-only">We create the websites, reels, brands, logos, flyers and signs that make New York pick up the phone.</span>
      <span aria-hidden="true">
        <span class="line"><span>We create the <span class="rot" data-words='${JSON.stringify(ROTATE)}'><span class="rot__word">${ROTATE[0]}</span><span class="rot__caret"></span></span></span></span>
        <span class="line"><span>that make New York</span></span>
        <span class="line"><span>pick up the phone<span class="dot">.</span></span></span>
      </span>
    </h1>
    <div class="hero__row">
      <p class="hero__lede">Elan's Tech World (ETW) is a full-service studio in Rego Park, Queens. Websites, SEO, Instagram filming, branding, print and signs — your whole online presence, run by one team, so you never juggle five vendors again.</p>
      <div class="hero__ctas">
        <a class="btn btn--sun btn--lg" href="/contact/">Book a free call</a>
        <a class="btn btn--line btn--lg" href="/services/">See all services</a>
      </div>
    </div>
  </div>

</section>

<section class="sr" id="showroom" aria-labelledby="sr-title" style="--glow:${s0.glow}">
  <div class="sr__bg" aria-hidden="true"></div>
  <div class="sr__pin">
    <span class="sr__glow" aria-hidden="true"></span>
    <div class="sr__frame">
    <div class="sr__head">
      <p class="sr__eyebrow">Real clients · every logo, site &amp; screen designed by us</p>
      <h2 class="sr__title" id="sr-title">One brand. Every screen.</h2>
    </div>
    <div class="sr__stage">
      <div class="sr__scene" id="srScene">
        <div class="sr__item sr__item--ipad" data-dev="ipad"><div class="sr__pose">${device('ipad', layers(s0.ipad), { lazy: false, sizes: '(min-width: 1024px) 460px, 40vw' })}<span class="sr__shadow" aria-hidden="true"></span></div></div>
        <div class="sr__item sr__item--mac" data-dev="mac"><div class="sr__pose">${device('macbook', layers(s0.mac, { lead: true, sizes: '(min-width: 1024px) 580px, 76vw' }), { lazy: false, sizes: '(min-width: 1024px) 700px, 90vw' })}<span class="sr__shadow" aria-hidden="true"></span></div></div>
        <div class="sr__item sr__item--phone" data-dev="phone" aria-hidden="true"><div class="sr__pose">${device('iphoneOrange', `${showroom.map(brandCard).join('')}<span class="sr__edge"></span>`, { lazy: false, sizes: '(min-width: 1024px) 130px, 18vw' })}<span class="sr__shadow"></span></div></div>
        <div class="sr__item sr__item--duo" data-dev="duo"><div class="sr__pose">${device('duoOpen', layers(s0.duo, { sizes: '(min-width: 1024px) 240px, 32vw' }), { lazy: false, sizes: '(min-width: 1024px) 260px, 34vw' })}<span class="sr__shadow" aria-hidden="true"></span></div></div>
      </div>
    </div>
    </div>
    <div class="wrap sr__cap">
      <div class="sr__row">
        <div class="sr__who">
          <span class="sr__logo"><img id="srLogo" src="/assets/work/${s0.slug}/logo-320.webp" alt="" width="56" height="56" decoding="async"></span>
          <p><span class="sr__name" id="srName">${esc(s0.name)}</span><span class="sr__where" id="srWhere">${esc(s0.where)}</span></p>
        </div>
        <div class="sr__links">
          <a class="btn btn--sun" id="srCase" href="/portfolio/${s0.slug}/">See the case study</a>
          <a class="sr__visit" id="srVisit" href="${esc(s0.url)}" target="_blank" rel="noopener">Visit <span id="srDomain">${esc(s0.domain)}</span></a>
        </div>
      </div>
      <div class="sr__nav" aria-label="Choose a client">${srNav}</div>
    </div>
  </div>
  <script type="application/json" id="srData">${JSON.stringify(sr).replace(/</g, '\\u003c')}</script>
</section>

<section class="wk" aria-labelledby="work-title">
  <div class="wrap wk__head">
    <h2 id="work-title" data-reveal="lines">Recent work</h2>
    <p>Six brands we built end to end — logo, website and more — for medical practices, therapists, an accounting firm and a six-building co-op across Queens, Long Island and Manhattan. Swipe through, then open any of them for the full story.</p>
    <a class="link-arrow" href="/portfolio/">See all ${allProjects.length} projects</a>
  </div>
  <div class="wk__rail" id="workRail" data-rail role="region" aria-label="Recent work — scroll sideways" tabindex="0">${tiles}
      <article class="wk__tile wk__tile--end" aria-label="Start a project">
        <div class="wk__end">
          <p class="wk__end-big">Yours could be next.</p>
          <p>Tell us what your business does and who you want to reach. We'll show you what we'd build — from the logo to the sign on the door.</p>
          <div class="wk__end-ctas"><a class="btn btn--sun btn--lg" href="/contact/">Start a project</a><a class="btn btn--line btn--lg" href="/portfolio/">See all ${allProjects.length} projects</a></div>
        </div>
      </article>
  </div>
  <div class="wrap wk__ctrl" data-rail-ctrl="workRail">
    <div class="wk__dots" aria-hidden="true">${projects.map((_, i) => `<i${i === 0 ? ' class="is-on"' : ''}></i>`).join('')}<i></i></div>
    <div class="paddles">
      <button class="paddle" type="button" data-dir="-1" aria-label="Previous project" disabled></button>
      <button class="paddle" type="button" data-dir="1" aria-label="Next project"></button>
    </div>
  </div>
</section>

${logoMarquee(allProjects)}

<section class="roof" aria-labelledby="svc-title">
  <div class="wrap">
    <div class="split-head">
      <h2 id="svc-title" data-reveal="lines">Everything, under one roof</h2>
      <p>One studio for the website and everything that brings people to it — and through your door. You work with the person who builds it.</p>
    </div>
    <div class="house" data-house>
      <div class="house__roof" aria-hidden="true">
        <svg viewBox="0 0 1200 132" preserveAspectRatio="none" focusable="false"><path class="house__gable" d="M0 132 L600 6 L1200 132 Z"/><path class="house__ridge" d="M0 132 L600 6 L1200 132" pathLength="1"/></svg>
        <span class="house__chimney"></span>
        <span class="house__attic">ETW</span>
      </div>
      <div class="house__body">${floors}
      </div>
    </div>
  </div>
</section>

<section class="process" aria-labelledby="process-title">
  <div class="wrap">
    <h2 id="process-title" data-reveal="lines">How a project runs</h2>
    <ol class="steps" data-reveal="steps">
      <li><span class="steps__n">1</span><h3>Free call</h3><p>Thirty minutes on your goals, your customers, your budget and your timeline.</p></li>
      <li><span class="steps__n">2</span><h3>Plan &amp; design</h3><p>A fixed quote, a plan, and designs you approve — logo, site, posts or signs — before anything is built or printed.</p></li>
      <li><span class="steps__n">3</span><h3>Build &amp; shoot</h3><p>Every page hand-coded and tested on real phones. Filming, editing and print proofs run alongside.</p></li>
      <li><span class="steps__n">4</span><h3>Launch &amp; grow</h3><p>Go live with Search Console, analytics and your profiles set up — then SEO, posts and care each month.</p></li>
    </ol>
  </div>
</section>

<section class="handmade" aria-labelledby="hand-title">
  <div class="wrap handmade__in">
    <h2 id="hand-title" data-reveal="lines">Why one studio beats five vendors</h2>
    <div class="handmade__grid" data-reveal="stagger">
      <div><h3>One brand, everywhere</h3><p>The same colors, type and voice on your website, Instagram, business cards and signs — because the same people made all of them.</p></div>
      <div><h3>One number to call</h3><p>A website change, a new flyer, a sign proof, a reel idea: you text Elan. No ticket queue, no finger-pointing between vendors.</p></div>
      <div><h3>It all works together</h3><p>QR stands bring in the reviews your Google profile needs. Reels point to the website. The website is hand-coded to rank. Every piece feeds the next.</p></div>
    </div>
    <a class="btn btn--line" href="/whyus/">Why businesses choose us</a>
  </div>
</section>

<section class="home-faq" aria-labelledby="faq-title">
  <div class="wrap split-head split-head--top">
    <h2 id="faq-title" data-reveal="lines">Questions we get asked</h2>
    ${faqList(HOME_FAQS)}
  </div>
</section>
`;

  return page({
    meta: {
      title: "Web Design, SEO & Social Media Agency in Queens | Elan's Tech World (ETW)",
      description: "Elan's Tech World (ETW) is a full-service studio in Queens, NYC: website design, SEO, Instagram filming, branding, business cards and signs. Call (929) 417-6819.",
      path: '/',
      schema,
      preload: [{ href: s0.mac.src, srcset: s0.mac.srcset, sizes: '(min-width: 1024px) 580px, 76vw' }],
    },
    active: 'home',
    body,
    bodyClass: 'is-home',
  });
}
