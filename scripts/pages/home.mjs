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
  return `<section class="rv sec sec--sheet ${theme}" id="reviews" aria-labelledby="rv-title">
  <div class="wrap rv__in">
    <div class="rv__score">
      <p class="kicker">Reviews on Google</p>
      <h2 class="sr-only" id="rv-title">What clients say on Google</h2>
      <p class="rv__num" aria-hidden="true"><span data-count="${g.rating}" data-dec="1">${g.rating}</span></p>
      <p class="rv__stars"><span class="stars" aria-hidden="true">★★★★★</span><span>${g.rating} out of 5 · ${g.count} reviews on Google</span></p>
      <p class="lede">Every review is from a business we built for. Read them where they were written.</p>
      <a class="btn btn--ink is-ext" href="${g.url}" target="_blank" rel="noopener">Read all ${g.count} on Google</a>
    </div>
    <ol class="rv__deck">
      ${g.quotes.map(([q, who, what], i) => `<li class="rv__card" style="--i:${i}"><blockquote>“${esc(q)}”</blockquote><p><b>${esc(who)}</b><span>${esc(what)}</span></p><span class="rv__g" aria-hidden="true">Google review</span></li>`).join('\n      ')}
    </ol>
  </div>
</section>`;
};

export const processSection = () => `<section class="how sec sec--sheet" aria-labelledby="process-title">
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

export const vowSection = () => `<section class="vow sec sec--sheet t-sun grain" aria-labelledby="vow-title">
  <div class="wrap vow__in">
    <div class="vow__head">
      <p class="kicker kicker--plain">In every agreement</p>
      <h2 class="h-xl" id="vow-title" data-rv="words">${words('Four things we put in writing')}</h2>
      <div class="vow__seal" aria-hidden="true" data-stamp>
        <svg viewBox="0 0 200 200" width="200" height="200"><defs><path id="vowPath" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" stroke-width="1.5"/><text><textPath href="#vowPath" textLength="484" lengthAdjust="spacing">In writing · every project · Rego Park, Queens ·&#160;</textPath></text></svg>
        <span>ETW</span>
      </div>
    </div>
    <ol class="vow__list" data-rv="stagger">
      ${VOWS.map(([t, d], i) => `<li><span class="vow__n" aria-hidden="true">${i + 1}</span><h3 class="h-m">${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>`;

export function homePage() {
  const { projects, allProjects, services } = DATA;
  const g = DATA.google;
  const schema = [
    businessSchema(),
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE.origin}/#website`, name: SITE.name, alternateName: SITE.aka, url: `${SITE.origin}/`, inLanguage: 'en-US', publisher: { '@id': `${SITE.origin}/#business` } },
    faqSchema(HOME_FAQS),
  ];

  // Showroom: the first client on every screen; site.js rotates through the rest.
  const srList = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/showroom.json'), 'utf8')).clients
    .map(c => ({ ...c, p: allProjects.find(p => p.slug === c.slug) })).filter(c => c.p);
  const showroom = srList.map(c => c.p);
  const sr = showroomData(srList);
  const s0 = sr[0];
  const layers = (d, { sizes } = {}) => `<img class="lay is-on" src="${d.src}"${d.srcset ? ` srcset="${d.srcset}" sizes="${sizes}"` : ''} alt="${esc(d.alt)}" loading="lazy" decoding="async"><img class="lay" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="" decoding="async"><span class="sr__edge" aria-hidden="true"></span>`;
  const srNav = sr.map((s, i) => `<button class="sr__tab" type="button" data-i="${i}" aria-pressed="${i === 0}"><span class="sr__bar"><i></i></span><span class="sr__tab-t"><b>${String(i + 1).padStart(2, '0')}</b>${esc(s.name)}</span></button>`).join('');

  // Hero wall: every client site, drifting in tilted columns behind the headline.
  const walled = allProjects.filter(p => has(`assets/work/${p.slug}/wall.webp`));
  const wallCol = k => {
    const set = Array.from({ length: 6 }, (_, j) => walled[(k * 3 + j) % walled.length]);
    const cards = set.map(p => `<img src="/assets/work/${p.slug}/wall.webp" alt="" width="560" height="366" decoding="async"${k > 2 ? ' loading="lazy"' : ''}>`).join('');
    return `<div class="wall__col"><div class="wall__run">${cards}${cards}</div></div>`;
  };

  // Recent work: each brand on a MacBook Pro and iPhone Duo; the page's own scroll moves the reel sideways on desktop.
  const panels = projects.map((p, i) => `
        <article class="reel__panel" data-rail-item style="--tint:${p.tint || '#b48a5a'}" aria-label="${esc(p.name)}">
          <header class="reel__top">
            <div>
              <p class="reel__meta"><b>${String(i + 1).padStart(2, '0')}</b><span>/ ${String(projects.length).padStart(2, '0')}</span>${esc(p.type)} · ${esc(p.location)}</p>
              <h3 class="h-l"><a href="/portfolio/${p.slug}/">${esc(p.name)}</a></h3>
            </div>
            <span class="reel__logo${p.logoDark ? ' is-dark' : ''}"><img src="/assets/work/${p.slug}/logo-320.webp" alt="${esc(p.name)} logo" loading="lazy"></span>
          </header>
          <a class="reel__stage" href="/portfolio/${p.slug}/" tabindex="-1" aria-hidden="true" data-cursor="View">
          ${stage(p, { scale: 'min(1000px, 84vw)' })}
          </a>
          <footer class="reel__foot">
            <ul class="chips">${p.services.slice(0, 4).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
            <a class="link-arrow" href="/portfolio/${p.slug}/">See the case study</a>
          </footer>
        </article>`).join('');

  const body = `
<section class="hero grain" aria-labelledby="hero-title">
  <div class="wall" aria-hidden="true">
    <div class="wall__tilt">${[0, 1, 2, 3, 4].map(wallCol).join('')}</div>
    <span class="wall__shade"></span>
  </div>
  <div class="wrap hero__in">
    <p class="kicker hero__kicker">Web design &amp; marketing studio · Rego Park, Queens, NYC</p>
    <h1 class="h-mega hero__title" id="hero-title">
      <span class="sr-only">We build the ${ROTATE.slice(0, -1).join(', ')} and ${ROTATE.at(-1)} that make New York pick up the phone.</span>
      <span aria-hidden="true">
        ${words('We build the')}<br class="m-only"> <span class="rot" data-words='${JSON.stringify(ROTATE)}'><span class="rot__word">${ROTATE[0]}</span></span><br>
        ${words('that make')}<br class="m-only"> ${words('New York')}<br>
        ${words('pick up')}<br class="m-only"> ${words('the phone')}<span class="w"><span class="sun">.</span></span>
      </span>
    </h1>
    <div class="hero__row">
      <p class="lede hero__lede">Elan's Tech World (ETW) is a full-service studio in Rego Park, Queens.<span class="d-only"> Websites, SEO, Instagram filming, branding, print and signs — your whole online presence, run by one team, so you never juggle five vendors again.</span></p>
      <div class="ctas hero__ctas">
        <a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Book a free call<i aria-hidden="true"></i></a>
        <a class="btn btn--line btn--lg" href="/portfolio/" data-magnet>See the work</a>
      </div>
    </div>
    <ul class="proof">
      <li><a href="${g.url}" target="_blank" rel="noopener"><b>${g.rating}<span class="stars" aria-hidden="true">★★★★★</span></b><span>${g.count} reviews on Google</span></a></li>
      <li><a href="/pricing/"><b>${SITE.priceFrom}</b><span>Websites start here.<span class="d-only"> Fixed price, agreed first.</span></span></a></li>
      <li><a href="/portfolio/"><b>${allProjects.length}</b><span>New York businesses<span class="d-only"> in our portfolio</span></span></a></li>
      <li class="proof__press"><span class="proof__k">As seen on</span>${SITE.press.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener" title="${esc(p.title)}">${esc(p.name)}<span class="sr-only"> — read the feature (opens in a new tab)</span></a>`).join('')}</li>
    </ul>
  </div>
</section>

<div class="ribbon" aria-hidden="true">
  ${[0, 1].map(r => `<div class="ribbon__row${r ? ' ribbon__row--alt' : ''}"><div class="ribbon__track">${[0, 1].map(() => RIBBON.map(x => `<span>${x}</span><i></i>`).join('')).join('')}</div></div>`).join('\n  ')}
</div>

<section class="merge sec t-night2" id="pitch" aria-labelledby="merge-title">
  <div class="merge__pin">
    <div class="wrap merge__in">
      <div class="merge__text">
        <p class="kicker">Why one studio</p>
        <h2 class="h-xl" id="merge-title" data-rv="words">${words('Why one studio beats five vendors')}</h2>
        <ol class="merge__beats">
          <li class="is-on"><p>Most local businesses end up with a web designer, an SEO company, a social media person, a printer and a sign shop.</p></li>
          <li><p>Five vendors who never talk to each other. Five invoices. Nobody owns the result.</p></li>
          <li><p><b>We replace all five.</b> One team, one brand, one number to call: <a href="tel:${SITE.tel}">${SITE.phone}</a>.</p></li>
        </ol>
      </div>
      <div class="merge__stage" aria-hidden="true">
        <span class="merge__ring"></span><span class="merge__ring merge__ring--2"></span>
        ${VENDORS.map((v, i) => `<span class="merge__v" style="--a:${-90 + i * 72}deg"><em>Vendor ${i + 1}</em>${v}</span>`).join('')}
        ${ORBIT.map((c, i) => `<span class="merge__chip" style="--a:${-90 + i * 40}deg">${c}</span>`).join('')}
        <span class="merge__one"><img src="/assets/images/etw-logo-lg.webp" alt="" width="720" height="676" loading="lazy"><b>One team.</b><span>${SITE.phone}</span></span>
      </div>
    </div>
  </div>
</section>

<section class="sr sec--sheet" id="showroom" aria-labelledby="sr-title" style="--glow:${s0.glow}">
  <div class="sr__bg" aria-hidden="true"></div>
  <div class="sr__pin">
    <span class="sr__glow" aria-hidden="true"></span>
    <div class="sr__frame">
    <div class="sr__head">
      <p class="sr__eyebrow">Real clients · every logo, site &amp; screen designed by us</p>
      <h2 class="sr__title" id="sr-title">One brand. Every screen.</h2>
    </div>
    <div class="sr__stage">
      <div class="sr__scene" id="srScene" data-cursor="Open">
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
        </div>
      </div>
      <div class="sr__nav" aria-label="Choose a client">${srNav}</div>
    </div>
  </div>
  <script type="application/json" id="srData">${JSON.stringify(sr).replace(/</g, '\\u003c')}</script>
</section>

<section class="reel sec" aria-labelledby="work-title">
  <div class="reel__pin">
    <div class="wrap reel__head">
      <div>
        <p class="kicker">Recent work</p>
        <h2 class="h-xl" id="work-title" data-rv="words">${words('Recent work')}</h2>
      </div>
      <p class="lede">Six brands we built end to end — logo, website and more — for medical practices, therapists, an accounting firm and a six-building co-op across Queens, Long Island and Manhattan.</p>
    </div>
    <div class="reel__rail" id="workRail" data-rail data-reel role="region" aria-label="Recent work — scroll sideways" tabindex="0">
      <div class="reel__track">${panels}
        <article class="reel__panel reel__panel--end" data-rail-item aria-label="Start a project">
          <p class="h-xl">Yours could be <span class="sun">next.</span></p>
          <p class="lede">Tell us what your business does and who you want to reach. We'll show you what we'd build — from the logo to the sign on the door.</p>
          <div class="ctas"><a class="btn btn--sun btn--lg" href="/contact/">Start a project<i aria-hidden="true"></i></a><a class="btn btn--line btn--lg" href="/portfolio/">See all ${allProjects.length} projects</a></div>
        </article>
      </div>
    </div>
    <div class="wrap reel__ctrl" data-rail-ctrl="workRail">
      <span class="reel__bar" aria-hidden="true"><i></i></span>
      <a class="link-arrow" href="/portfolio/">See all ${allProjects.length} projects</a>
      <div class="paddles">
        <button class="paddle" type="button" data-dir="-1" aria-label="Previous project" disabled></button>
        <button class="paddle" type="button" data-dir="1" aria-label="Next project"></button>
      </div>
    </div>
  </div>
</section>

<section class="sv sec sec--sheet t-paper" aria-labelledby="svc-title">
  <div class="wrap">
    <div class="head head--split">
      <p class="kicker">${services.length} services · one team</p>
      <h2 class="h-xl" id="svc-title" data-rv="words">${words('Everything, under one roof')}</h2>
      <p class="lede">One studio for the website and everything that brings people to it — and through your door. Every picture here is real work for a real client.</p>
    </div>
    <div class="sv__grid" data-sv>
      <div class="sv__view" aria-hidden="true">
        <div class="sv__screen">
          ${services.map((s, i) => `<div class="sv__pane${i === 0 ? ' is-on' : ''}${DARK_VIS.has(s.slug) ? ' is-dark' : ''} sv__pane--${s.slug}"><span class="bx__vis">${serviceVis(s.slug, showroom)}</span></div>`).join('\n          ')}
        </div>
        <p class="sv__count"><b>01</b><span>/ ${String(services.length).padStart(2, '0')}</span></p>
      </div>
      <ol class="sv__list">
        ${services.map((s, i) => `<li class="sv__item${i === 0 ? ' is-on' : ''}"><a href="/services/${s.slug}/">
          <span class="sv__n">${String(i + 1).padStart(2, '0')}</span>
          <span class="sv__name">${esc(s.menu)}</span>
          <span class="sv__blurb">${esc(s.blurb)}</span>
          <span class="sv__more">${esc(s.price[0][1])}<i aria-hidden="true"></i></span>
        </a></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>

<section class="loop sec sec--sheet grain" aria-labelledby="loop-title">
  <div class="wrap">
    <div class="head head--split">
      <p class="kicker">How the pieces connect</p>
      <h2 class="h-xl" id="loop-title" data-rv="words">${words('It all works together')}</h2>
      <p class="lede">QR stands bring in the reviews your Google profile needs. Reels point to the website. The website is hand-coded to rank. Every piece feeds the next.</p>
    </div>
    <div class="loop__map" data-loop>
      <div class="loop__orbit" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><circle cx="50" cy="50" r="49" pathLength="100"/></svg><span class="loop__comet"><i></i></span><p class="loop__core"><b>One brand</b>every step</p></div>
      <ol class="loop__nodes">
        <li class="loop__node"><span class="loop__pic"><img src="/assets/work/alpha-vital-elite-iv/photo-qr-stand.webp" alt="QR review stand on the front desk at Alpha Vital Elite IV" width="1600" height="1066" loading="lazy"></span><div><span class="loop__k">01 · At the counter</span><h3 class="h-s">A QR stand asks for the review</h3><p>A customer scans it on the way out and lands on your Google review page.</p></div></li>
        <li class="loop__node"><span class="loop__pic"><img src="/assets/work/lauras-beauty-touch/gbp-408.webp" alt="Laura's Beauty Touch on Google Maps" width="408" height="886" loading="lazy"></span><div><span class="loop__k">02 · On Google Maps</span><h3 class="h-s">Reviews keep the profile alive</h3><p>Fresh reviews, photos, hours and posts on the Google Business Profile we look after.</p></div></li>
        <li class="loop__node"><span class="loop__pic"><img src="/assets/work/evia-aesthetics/social-instagram.webp" alt="Eviaesthetics on Instagram" width="1600" height="1087" loading="lazy"></span><div><span class="loop__k">03 · On Instagram</span><h3 class="h-s">Reels point to the website</h3><p>Scripted, filmed on-site, edited and posted by the same team.</p></div></li>
        <li class="loop__node"><span class="loop__pic"><img src="/assets/work/cohen-associates/sr-mac-1200.webp" alt="Cohen &amp; Associates website" width="1200" height="717" loading="lazy"></span><div><span class="loop__k">04 · On your site</span><h3 class="h-s">The website gets the call</h3><p>Hand-coded, fast on every phone, with the phone number and the form one tap away.</p></div></li>
      </ol>
    </div>
  </div>
</section>

${reviewsSection()}

${processSection()}

${vowSection()}

<section class="home-faq sec sec--sheet t-paper" aria-labelledby="faq-title">
  <div class="wrap faq-split">
    <div class="faq-split__head">
      <p class="kicker">Straight answers</p>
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
