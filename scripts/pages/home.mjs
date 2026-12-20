import { SITE, DATA, esc, page, words, businessSchema, faqSchema, faqs } from '../layout.mjs';
import { serviceVis, DARK_VIS } from '../vis.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, stage, host, webpSize, device, shotImg, hasShot, fullHost, macScreen, ipadScreen, phoneScreen, GLYPH } from '../media.mjs';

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

// Black or white text on a color, whichever reads better.
const inkOn = hex => (lum(hex) > .36 ? '#000000' : '#ffffff');
const has = rel => fs.existsSync(path.join(ROOT, rel));

// The showroom's clients and their screens (data/showroom.json). Each device shows a real-size capture of the live
// site — the Mac at Safari's window size, the iPad at iPad Safari's size, the phone at phone width — with older
// screenshots as a fallback.
export function showroomData(list) {
  return list.map(({ p, bar }) => {
    const dir = `/assets/work/${p.slug}`;
    const tab = tabShot(p);
    const url = p.liveUrl || p.browseUrl || '';
    const fresh = has(`assets/work/${p.slug}/sr-mac.webp`) && has(`assets/work/${p.slug}/sr-ipad.webp`) && has(`assets/work/${p.slug}/sr-duo.webp`);
    return {
      name: p.name,
      slug: p.slug,
      where: `${p.type} · ${p.location}`,
      url,
      domain: host(url),
      host: fullHost(url),
      glow: glowOf(p),
      bar: bar || '#ffffff',
      ink: inkOn(bar || '#ffffff'),
      mac: fresh
        ? { src: `${dir}/sr-mac-1200.webp`, srcset: `${dir}/sr-mac-1200.webp 1200w, ${dir}/sr-mac.webp 1728w`, alt: `${p.name} website in Safari on a MacBook Pro, designed and built by Elan's Tech World` }
        : { src: `${dir}/hero-1440.webp`, srcset: `${dir}/hero-1440.webp 1440w, ${dir}/hero.webp 2880w`, alt: `${p.name} website on a MacBook Pro, designed and built by Elan's Tech World` },
      ipad: fresh
        ? { src: `${dir}/sr-ipad.webp`, alt: `${p.name} website in Safari on an iPad Pro` }
        : { src: `${dir}/${tab.file}-1440.webp`, alt: `${p.name} — ${tab.caption} — on an iPad Pro` },
      duo: fresh
        ? { src: `${dir}/sr-duo-669.webp`, srcset: `${dir}/sr-duo-669.webp 669w, ${dir}/sr-duo.webp 1338w`, alt: `${p.name} mobile site in Safari on an iPhone Duo` }
        : { src: `${dir}/duo-669.webp`, srcset: `${dir}/duo-669.webp 669w, ${dir}/duo.webp 1338w`, alt: `${p.name} mobile site on an iPhone Duo` },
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
              <span class="bc__sb"><b>9:41</b><span>${GLYPH.cell}${GLYPH.wifi}${GLYPH.batt}</span></span>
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
export const logoMarquee = (list, { id = 'logos-title', sectionId = '', theme = '' } = {}) => `<section class="lm sec sec--sheet ${theme}"${sectionId ? ` id="${sectionId}"` : ''} aria-labelledby="${id}">
  <div class="wrap">
    <div class="head head--split">
      <p class="kicker">Brand identity</p>
      <h2 class="h-l" id="${id}" data-rv="words">${words("Logos we've designed")}</h2>
      <p class="lede">Every brand in our portfolio started here — then carried onto the website, Instagram, print and the front door.</p>
    </div>
  </div>
  <div class="lm__rail" data-rail data-marquee data-cursor="Drag" role="region" aria-label="Logos we've designed — scroll sideways" tabindex="0">
    <ul class="lm__track">
      ${list.map(p => `<li><a href="/portfolio/${p.slug}/"><span class="lm__plate${p.logoDark ? ' is-dark' : ''}">${logoImg(p)}</span><span class="lm__name">${esc(p.name)}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;

const ROTATE = ['websites', 'ads', 'reels', 'brands', 'logos', 'signs'];
const VENDORS = ['Web designer', 'SEO company', 'Social media person', 'Printer', 'Sign shop'];
const ORBIT = ['Websites', 'SEO', 'Google Ads', 'Maps profile', 'Instagram', 'Video', 'Logos', 'Print', 'Signs'];
const RIBBON = ['Websites', 'SEO', 'Google Ads', 'Instagram', 'Video', 'Branding', 'Print', 'Signs'];

// The four commitments (also on the Why us page).
export const VOWS = [
  ['You own everything', 'Complete source code at handover. No lock-in, no exceptions.'],
  ['A fixed price, agreed first', 'The number in the proposal is the number on the invoice. Changes are quoted before work starts.'],
  ['Nothing ships half-built', 'Tested across phones, tablets and desktop browsers, speed-checked and secured before launch.'],
  ['Thirty days, then a real answer', 'A month of support after launch, and after that you still reach the person who built it.'],
];

export const STEPS = [
  ['Free call', 'Thirty minutes on your goals, your customers, your budget and your timeline.'],
  ['Plan & design', 'A fixed quote, a plan, and designs you approve — logo, site, posts or signs — before anything is built or printed.'],
  ['Build & shoot', 'Every page hand-coded and tested on real phones. Filming, editing and print proofs run alongside.'],
  ['Launch & grow', 'Go live with Search Console, analytics and your profiles set up — then SEO, posts and care each month.'],
];

// Google reviews block (rating, count and excerpts are typed in scripts/pages/landing.mjs → GOOGLE; read from the listing).
export const reviewsSection = ({ theme = 't-paper' } = {}) => {
  const g = DATA.google;
  return `<section class="rv2 sec ${theme}" id="reviews" aria-labelledby="rv-title">
  <div class="wrap rv2__in">
    <div class="rv2__score">
      <h2 class="h-l" id="rv-title" data-rv="words">${words('What clients say on Google')}</h2>
      <p class="rv2__num"><b>${g.rating}</b><span><span class="stars" aria-hidden="true">★★★★★</span>${g.count} reviews on Google</span></p>
      <a class="link-arrow is-ext" href="${g.url}" target="_blank" rel="noopener">Read all ${g.count} on Google</a>
    </div>
    <ol class="rv2__list" data-rv="stagger">
      ${g.quotes.map(([q, who, what]) => `<li><blockquote>“${esc(q)}”</blockquote><p><b>${esc(who)}</b><span>${esc(what)}</span></p></li>`).join('\n      ')}
    </ol>
  </div>
</section>`;
};

export const processSection = () => `<section class="how sec" aria-labelledby="process-title">
  <div class="wrap">
    <div class="head">
      <p class="kicker">Four steps</p>
      <h2 class="h-xl" id="process-title" data-rv="words">${words('How a project runs')}</h2>
    </div>
    <ol class="how__steps" data-how>
      ${STEPS.map(([t, d], i) => `<li class="how__step"><span class="how__n" aria-hidden="true">0${i + 1}</span><h3 class="h-m">${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>`;

export const vowSection = () => `<section class="vow sec" aria-labelledby="vow-title">
  <div class="wrap vow__in">
    <div class="vow__head">
      <h2 class="h-xl" id="vow-title" data-rv="words">${words('Four things we put in writing')}</h2>
      <p class="lede">They are in every agreement, before any work starts.</p>
    </div>
    <ol class="vow__list" data-rv="stagger">
      ${VOWS.map(([t, d], i) => `<li><span class="vow__n" aria-hidden="true">0${i + 1}</span><h3 class="h-m">${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>`;

// "One studio": five vendor names struck out in type (Why us page).
export const oneStudioSection = () => `<section class="one t-blue" id="pitch" aria-labelledby="one-title">
  <div class="one__pin">
    <div class="wrap one__in">
      <div class="one__top">
        <h2 class="one__label" id="one-title">Why one studio beats five vendors</h2>
        <p class="one__note">Most local businesses end up with five vendors who never talk to each other. Five invoices. Nobody owns the result.</p>
      </div>
      <div class="one__stage">
        <ol class="one__list" aria-label="The five vendors we replace">
          ${VENDORS.map(v => `<li><span>${v}</span></li>`).join('')}
        </ol>
        <div class="one__end">
          <p class="one__big">${words('One studio')}<span class="w"><span class="one__dot">.</span></span></p>
          <div class="one__row">
            <p class="lede"><b>We replace all five.</b> One team, one brand, one number to call.</p>
            <div class="ctas"><a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Book a free call<i aria-hidden="true"></i></a><a class="btn btn--line btn--lg" href="tel:${SITE.tel}" data-magnet>${SITE.phone}</a></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

// The device showroom: one client on every screen (Work page).
export function showroomSection() {
  const { allProjects } = DATA;
  // Showroom: the first client on every screen; site.js rotates through the rest.
  const srList = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/showroom.json'), 'utf8')).clients
    .map(c => ({ ...c, p: allProjects.find(p => p.slug === c.slug) })).filter(c => c.p);
  const showroom = srList.map(c => c.p);
  const sr = showroomData(srList);
  const s0 = sr[0];
  const layers = (d, { sizes } = {}) => `<img class="lay is-on" src="${d.src}"${d.srcset ? ` srcset="${d.srcset}" sizes="${sizes}"` : ''} alt="${esc(d.alt)}" loading="lazy" decoding="async"><img class="lay" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" decoding="async"><span class="sr__edge" aria-hidden="true"></span>`;
  const srNav = sr.map((s, i) => `<button class="sr__tab" type="button" data-i="${i}" aria-pressed="${i === 0}"><span class="sr__bar"><i></i></span><span class="sr__tab-t"><b>${String(i + 1).padStart(2, '0')}</b>${esc(s.name)}</span></button>`).join('');

  return `<section class="sr sec--sheet" id="showroom" aria-labelledby="sr-title" style="--glow:${s0.glow}">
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
        <div class="sr__item sr__item--ipad" data-dev="ipad"><div class="sr__pose">${device('ipad', ipadScreen(layers(s0.ipad, { sizes: '(min-width: 1024px) 440px, 40vw' }), s0.host), { sizes: '(min-width: 1024px) 460px, 40vw' })}<span class="sr__shadow" aria-hidden="true"></span></div></div>
        <div class="sr__item sr__item--mac" data-dev="mac"><div class="sr__pose">${device('macbook', macScreen(layers(s0.mac, { sizes: '(min-width: 1024px) 640px, 76vw' }), s0.host), { sizes: '(min-width: 1024px) 760px, 90vw' })}<span class="sr__shadow" aria-hidden="true"></span></div></div>
        <div class="sr__item sr__item--phone" data-dev="phone" aria-hidden="true"><div class="sr__pose">${device('iphone', `${showroom.map(brandCard).join('')}<span class="sr__edge"></span>`, { sizes: '(min-width: 1024px) 140px, 18vw' })}<span class="sr__shadow"></span></div></div>
        <div class="sr__item sr__item--duo" data-dev="duo"><div class="sr__pose">${device('duoOpen', phoneScreen(layers(s0.duo, { sizes: '(min-width: 1024px) 240px, 32vw' }), s0.host, { bar: s0.bar, ink: s0.ink }), { sizes: '(min-width: 1024px) 260px, 34vw' })}<span class="sr__shadow" aria-hidden="true"></span></div></div>
      </div>
    </div>
    </div>
    <div class="wrap sr__cap">
      <div class="sr__row">
        <div class="sr__who">
          <span class="sr__logo"><img id="srLogo" src="/assets/work/${s0.slug}/logo-320.webp" alt="" width="56" height="56" decoding="async" loading="lazy"></span>
          <p><span class="sr__name" id="srName">${esc(s0.name)}</span><span class="sr__where" id="srWhere">${esc(s0.where)}</span></p>
        </div>
        <div class="sr__links">
          <a class="btn btn--sun" id="srCase" href="/portfolio/${s0.slug}/">See the case study</a>
          <a class="sr__visit" id="srVisit" href="${esc(s0.url)}" target="_blank" rel="noopener">Visit <span id="srDomain">${esc(s0.domain)}</span></a>
          <a class="sr__more" href="/portfolio/">All ${allProjects.length} projects</a>
        </div>
      </div>
      <div class="sr__nav" aria-label="Choose a client">${srNav}</div>
    </div>
  </div>
  <script type="application/json" id="srData">${JSON.stringify(sr).replace(/</g, '\\u003c')}</script>
</section>`;
}

// "It all works together": one client's path on one phone (Services page).
export function pathSection() {
    const { allProjects } = DATA;
    const av = allProjects.find(p => p.slug === 'alpha-vital-elite-iv');
    if (!av) return '';
    const STEPS4 = [
      ['At the counter', 'A QR stand asks for the review', 'A customer scans it on the way out and lands on the Google review page. We designed and produced the stand.', `<img class="path__photo" src="/assets/work/${av.slug}/photo-qr-stand.webp" alt="QR review stand on the front desk at Alpha Vital Elite IV" width="1600" height="1066" loading="lazy" decoding="async"><i class="path__scan" aria-hidden="true"></i>`],
      ['On Google Maps', 'Reviews keep the profile alive', 'Fresh reviews, photos, hours and posts on the Google Business Profile we look after.', shotImg(av, 'gbp', { sizes: '330px', alt: 'Alpha Vital Elite IV on Google Maps' })],
      ['On the website', 'The same reviews, on the home page', 'The rating and what patients wrote sit on the site itself, one tap from Google.', shotImg(av, 'cover-2', { sizes: '330px', alt: 'Google reviews shown on the Alpha Vital Elite IV website' })],
      ['One tap away', 'The website gets the call', 'Hand-coded, fast on every phone, with the phone number and the screening one tap away.', shotImg(av, 'cover', { sizes: '330px', alt: 'Alpha Vital Elite IV website on a phone' })],
    ];
    return `<section class="path sec sec--sheet t-paper" aria-labelledby="loop-title">
  <div class="wrap">
    <div class="head head--split">
      <p class="kicker">How the pieces connect</p>
      <h2 class="h-xl" id="loop-title" data-rv="words">${words('It all works together')}</h2>
      <p class="lede">QR stands bring in the reviews your Google profile needs. Reels point to the website. The website is hand-coded to rank. Every piece feeds the next.</p>
    </div>
    <div class="path__in" data-path>
      <div class="path__stage">
        <span class="path__halo" aria-hidden="true"></span>
        <div class="path__phone" data-tilt>${device('iphone', STEPS4.map((x, i) => `<span class="path__scr${i === 0 ? ' is-on' : ''}">${x[3]}</span>`).join(''), { sizes: '(min-width: 900px) 340px, 60vw' })}</div>
      </div>
      <div class="path__side">
        <p class="path__who"><span class="path__logo"><img src="/assets/work/${av.slug}/logo-320.webp" alt="" loading="lazy"></span><span>One client, start to finish<a href="/portfolio/${av.slug}/">${esc(av.name)} · ${esc(av.location)}</a></span></p>
        <ol class="path__steps">
          ${STEPS4.map(([k, t, d], i) => `<li class="path__step${i === 0 ? ' is-on' : ''}"><button type="button" aria-pressed="${i === 0}"><span class="path__n">0${i + 1}</span><span class="path__txt"><span class="path__k">${esc(k)}</span><span class="path__t">${esc(t)}</span><span class="path__d"><span>${esc(d)}</span></span></span><span class="path__bar" aria-hidden="true"><i></i></span></button></li>`).join('\n          ')}
        </ol>
        <a class="link-arrow" href="/portfolio/${av.slug}/">See the whole ${esc(av.name)} project</a>
      </div>
    </div>
  </div>
</section>`;
}

const PICKS = ['alpha-vital-elite-iv', 'evia-aesthetics', 'park-city-34', 'cohen-associates'];

export function homePage() {
  const { projects, allProjects, services } = DATA;
  const g = DATA.google;
  const schema = [
    businessSchema(),
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE.origin}/#website`, name: SITE.name, alternateName: SITE.aka, url: `${SITE.origin}/`, inLanguage: 'en-US', publisher: { '@id': `${SITE.origin}/#business` } },
    faqSchema(HOME_FAQS),
  ];

  // Hero wall: every client site, drifting in tilted columns behind the headline.
  const walled = allProjects.filter(p => has(`assets/work/${p.slug}/wall.webp`));
  const wallCol = k => {
    const set = Array.from({ length: 6 }, (_, j) => walled[(k * 3 + j) % walled.length]);
    const cards = set.map(p => `<img src="/assets/work/${p.slug}/wall.webp" alt="" width="560" height="366" decoding="async"${k > 2 ? ' loading="lazy"' : ''}>`).join('');
    return `<div class="wall__col"><div class="wall__run">${cards}${cards}</div></div>`;
  };
  const body = `
<section class="hero2" aria-labelledby="hero-title">
  <div class="wrap hero2__in">
    <p class="hero2__top"><span class="d-only">Web design &amp; marketing studio</span><span class="d-only">Rego Park, Queens, NYC</span><span class="m-only">Web design &amp; marketing · Queens, NYC</span></p>
    <h1 class="hero__title hero2__title" id="hero-title">
      <span class="sr-only">We build the ${ROTATE.slice(0, -1).join(', ')} and ${ROTATE.at(-1)} that make New York pick up the phone.</span>
      <span aria-hidden="true">
        ${words('We build the')}<br class="m-only"> <span class="rot" data-words='${JSON.stringify(ROTATE)}'><span class="rot__word">${ROTATE[0]}</span></span><br>
        ${words('that make')}<br class="m-only"> ${words('New York')}<br>
        ${words('pick up')}<br class="m-only"> ${words('the phone')}<span class="w"><span class="sun">.</span></span>
      </span>
    </h1>
    <div class="hero2__row">
      <p class="lede">Websites, SEO, Instagram, branding, print and signs for local businesses.<span class="d-only"> One team runs all of it.</span></p>
      <div class="ctas hero__ctas">
        <a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Book a free call<i aria-hidden="true"></i></a>
        <a class="btn btn--line btn--lg" href="/portfolio/" data-magnet>See the work</a>
      </div>
    </div>
  </div>
</section>

<section class="band" aria-label="Websites we built for New York businesses">
  <a class="band__frame" href="/portfolio/" aria-label="See all ${allProjects.length} projects">
    <div class="wall" aria-hidden="true"><div class="wall__tilt">${[0, 1, 2, 3, 4].map(wallCol).join('')}</div></div>
  </a>
</section>

<section class="nums sec" aria-labelledby="nums-title">
  <div class="wrap nums__in">
    <div class="nums__say">
      <h2 class="h-l" id="nums-title" data-rv="words">${words('Why one studio beats five vendors')}</h2>
      <p class="lede">Most local businesses end up with a web designer, an SEO company, a social media person, a printer and a sign shop, and nobody owns the result. We replace all five: one team, one brand, one number to call.</p>
      <a class="link-arrow" href="/whyus/">Why businesses choose us</a>
    </div>
    <dl class="nums__grid" data-rv="stagger">
      <div><dt>${allProjects.length}</dt><dd>New York businesses in our portfolio</dd></div>
      <div><dt>${g.rating}</dt><dd><a href="${g.url}" target="_blank" rel="noopener">on Google, from ${g.count} reviews</a></dd></div>
      <div><dt>${SITE.priceFrom}</dt><dd>where a business website starts, as one fixed price</dd></div>
      <div><dt>2–4 <small>weeks</small></dt><dd>from an approved design to a live site</dd></div>
    </dl>
    <p class="nums__press">As seen on ${SITE.press.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener" title="${esc(p.title)}">${esc(p.name)}</a>`).join(' and ')}</p>
  </div>
</section>

<section class="sv sec t-paper" aria-labelledby="svc-title">
  <div class="wrap">
    <div class="head head--split">
      <h2 class="h-xl" id="svc-title" data-rv="words">${words('Everything, under one roof')}</h2>
      <p class="lede">One studio for the website and everything that brings people to it — and through your door. Every picture here is real work for a real client.</p>
    </div>
    <div class="sv__cards" id="svRail" data-rail role="region" aria-label="Services — swipe sideways" tabindex="0">
      ${services.map((x, i) => `<a class="sv__card" data-rail-item href="/services/${x.slug}/">
        <span class="vpane${DARK_VIS.has(x.slug) ? ' is-dark' : ''} sv__pane--${x.slug} is-on"><span class="bx__vis">${serviceVis(x.slug)}</span></span>
        <span class="sv__card-n">${String(i + 1).padStart(2, '0')} / ${String(services.length).padStart(2, '0')}</span>
        <span class="sv__card-t">${esc(x.menu)}</span>
        <span class="sv__card-d">${esc(x.blurb)}</span>
        <span class="sv__more">${esc(x.price[0][1])}<i aria-hidden="true"></i></span>
      </a>`).join('\n      ')}
    </div>
    <div class="sv__ctrl reel__ctrl" data-rail-ctrl="svRail"><span class="reel__bar" aria-hidden="true"><i></i></span><span class="sv__hint">Swipe</span></div>
    <div class="sv__grid" data-sv>
      <div class="sv__view" aria-hidden="true">
        <div class="sv__screen">
          ${services.map((x, i) => `<div class="sv__pane${i === 0 ? ' is-on' : ''}${DARK_VIS.has(x.slug) ? ' is-dark' : ''} sv__pane--${x.slug}"><span class="bx__vis">${serviceVis(x.slug)}</span></div>`).join('\n          ')}
        </div>
      </div>
      <ol class="sv__list">
        ${services.map((x, i) => `<li class="sv__item${i === 0 ? ' is-on' : ''}"><a href="/services/${x.slug}/">
          <span class="sv__n">${String(i + 1).padStart(2, '0')}</span>
          <span class="sv__name">${esc(x.menu)}</span>
          <span class="sv__blurb">${esc(x.blurb)}</span>
          <span class="sv__more">${esc(x.price[0][1])}<i aria-hidden="true"></i></span>
        </a></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>

<section class="picks sec" aria-labelledby="work-title">
  <div class="wrap">
    <div class="head head--split">
      <h2 class="h-xl" id="work-title" data-rv="words">${words('Selected work')}</h2>
      <p class="lede">Brands we built end to end — logo, website and more — for practices, firms and buildings across Queens, Manhattan and Long Island.</p>
    </div>
    <div class="picks__grid">
      ${PICKS.map(sl => allProjects.find(p => p.slug === sl)).filter(Boolean).map((p, i) => `<a class="wpick" href="/portfolio/${p.slug}/">
        <span class="wpick__img" data-rv="clip"><img src="/assets/work/${p.slug}/hero-1440.webp" srcset="/assets/work/${p.slug}/hero-1440.webp 1440w, /assets/work/${p.slug}/hero.webp 2880w" sizes="(min-width: 900px) 46vw, 92vw" alt="${esc(p.name)} website, designed and built by Elan's Tech World" width="1440" height="940" loading="lazy" decoding="async"></span>
        <span class="wpick__row"><span class="wpick__n">0${i + 1}</span><span class="wpick__t"><b>${esc(p.name)}</b><span>${esc(p.type)} · ${esc(p.location)}</span></span><span class="wpick__go">View project</span></span>
      </a>`).join('\n      ')}
    </div>
    <p class="picks__all"><a class="btn btn--line btn--lg" href="/portfolio/">See all ${allProjects.length} projects</a></p>
  </div>
</section>

${reviewsSection()}

<section class="home-faq sec" aria-labelledby="faq-title">
  <div class="wrap faq-split">
    <div class="faq-split__head">
      <h2 class="h-l" id="faq-title" data-rv="words">${words('Questions we get asked')}</h2>
      <p class="lede">Something else? Text Elan at <a href="${SITE.sms}">${SITE.phone}</a>.</p>
    </div>
    ${faqs(HOME_FAQS)}
  </div>
</section>
`;

  return page({
    meta: {
      title: "Web Design, SEO & Social Media Agency in Queens | Elan's Tech World (ETW)",
      description: "Elan's Tech World (ETW) is a full-service studio in Queens, NYC: website design, SEO, Instagram filming, branding, business cards and signs. Call (929) 417-6819.",
      path: '/',
      schema,
      preload: [],
    },
    active: 'home',
    body,
    bodyClass: 'is-home',
  });
}
