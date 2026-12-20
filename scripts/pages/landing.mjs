// Google Ads landing pages. One offer, one form, one phone number, and a short menu: since 2025 Google shows ads less often
// when the page behind them has little or no navigation. The website pages sell websites only (Elan, Nov 23 2026); the
// one-stop section shows only on the marketing page (oneStopFirst).
// Order (Dec 19 2026): 86 paid visitors, 7 reached the work, none started the form. So prices and work come right after the form.
// Kept out of the sitemap and marked noindex so they never compete with the real service pages.
import { SITE, DATA, esc, landingPage, faqList, pressStrip } from '../layout.mjs';
import { HOME_FAQS } from './home.mjs';
import { shotImg, hasShot } from '../media.mjs';

// Google reviews shown on the ad landing pages. The rating and the count are TYPED IN: update both when the
// Google Business Profile changes. Each excerpt is a short piece of a real client review (kept under 15 words).
export const GOOGLE = {
  rating: '5.0',
  count: 11,   // read on the Google listing Dec 19 2026
  url: 'https://www.google.com/maps/search/?api=1&query=Elan%27s+Tech+World&query_place_id=ChIJFZ9cIcEvRooRc6EqpmPDPus',
  quotes: [
    ['…he helped transform our entire online presence.', "Laura's Beauty Touch", 'Day spa, Rego Park'],
    ['They handled our full setup including services, business cards, signage, website, and overall marketing…', 'NYC Panache', 'Hair salon, Queens'],
    ['…each time everything was handled professionally from start to finish.', 'Doug U.', 'Practice owner, three companies'],
    ['Elan helped our small company create a modern website. All our clients are delighted.', 'Mikhail M.', 'Small business owner'],
  ],
};

export const LANDINGS = [
  {
    path: '/website-design-queens/',
    service: 'web-design',
    subject: 'Website lead (Google Ads)',
    title: "Website Design in Queens, NY — From $2,000 | Elan's Tech World",
    description: 'Custom, hand-coded websites from $2,000 by a local web designer in Rego Park, Queens. Fixed price before any work starts. Call or text (929) 417-6819.',
    // Dec 4 2026: Google rates 'web designer near me' and 'web design nyc' LOW QUALITY (Local Web Designer ad group) - the first screen now says both.
    kicker: 'Web designer near you · Queens & NYC',
    h1: 'Website design in Queens, from $2,000.',
    lede: 'NYC web design by a local designer: hand-coded, fast on every phone. Fixed price, agreed before we start.',
    work: ['alpha-vital-elite-iv', 'cohen-associates', 'evia-aesthetics', 'child-family-psychological-services', 'holistic-mental-health-services', 'park-city-34'],
  },
  // Dec 2 2026: one page per ad group, so the first screen says what the person searched (Google Ads landing page checker:
  // 26 clicks, 0 leads, and the Queens page never said "developer" or answered "how much does a website cost").
  {
    path: '/web-development-nyc/',
    service: 'web-design',
    subject: 'Website lead (Google Ads, web development)',
    title: "Web Development Company in NYC — From $2,000 | Elan's Tech World",
    description: 'Local web developers in Queens, NY. Hand-coded websites and online stores from $2,000, with a fixed quote before work starts. Call or text (929) 417-6819.',
    kicker: 'Web developers near you · Queens & NYC',
    h1: 'Web development in New York, from $2,000.',
    lede: 'A local web development company that hand-codes your website, never a template. Fixed price, agreed before we start.',
    points: ['Hand-coded by our own developers, never a template', 'Fixed quote before any work starts', 'You own the full source code', 'You talk to Elan, the developer who builds it'],
    workTitle: "Websites we've developed nearby",
    work: ['alpha-vital-elite-iv', 'cohen-associates', 'evia-aesthetics', 'child-family-psychological-services', 'holistic-mental-health-services', 'park-city-34'],
  },
  {
    path: '/website-cost/',
    service: 'web-design',
    subject: 'Website lead (Google Ads, website cost)',
    title: "How Much Does a Website Cost? From $2,000 | Elan's Tech World",
    description: 'A custom business website starts at $2,000 and an online store at $3,500. One fixed price before any work starts, no hourly bills. Call or text (929) 417-6819.',
    kicker: 'Website prices · Rego Park, Queens',
    h1: 'How much does a website cost? From $2,000.',
    lede: 'A business website starts at $2,000, an online store at $3,500. One fixed price before any work starts, no hourly bills.',
    points: ['One fixed price, agreed before we start', 'Design, development and launch included', 'No hourly bills and no long contracts', 'You talk to Elan, the person who builds it'],
    formTitle: 'Get your exact price',
    button: 'Get my price',
    placeholder: 'New site, redesign, online store…',
    work: ['alpha-vital-elite-iv', 'cohen-associates', 'evia-aesthetics', 'child-family-psychological-services', 'holistic-mental-health-services', 'park-city-34'],
  },
  {
    path: '/marketing-agency-queens/',
    oneStopFirst: true,
    subject: 'Marketing lead (Google Ads)',
    title: "Marketing Agency in Queens, NY — One-Stop Shop | Elan's Tech World",
    description: 'One team for your website, Google, Instagram, logo, print and signs. Full-service marketing studio in Rego Park, Queens. Call or text (929) 417-6819.',
    kicker: 'Full-service studio · Rego Park, Queens',
    h1: 'Your one-stop marketing agency in Queens.',
    lede: 'Website, Google, Instagram, video, logo, print and signs — planned, made and managed by one local team, so your whole business looks like one brand and you have one number to call.',
    points: ['One team instead of five vendors', 'Fixed quote before any work starts', 'Month to month — no long contracts', 'You talk to Elan, not a call center'],
    formTitle: 'Get a free marketing plan',
    button: 'Get my free plan',
    placeholder: 'Website, Google, Instagram, signs…',
    needs: 'Marketing (one-stop)',
    facts: [
      ['#services', 'Services under one roof, from your website to the sign on your door.'],
      ['$2,000', 'Where business websites start. Everything else is a fixed quote.'],
      [null, 'New York businesses in our portfolio.'],
      ['1', 'Team and one number to call for all of it.'],
    ],
    oneTitle: 'Everything your business needs, in one place.',
    workTitle: 'Brands we run end to end',
    workLede: 'Logo, website, Google profile, Instagram and signs — the same team made all of it for each of these businesses.',
    body: [
      'Most local businesses end up with a web designer, an SEO company, a social media person, a printer and a sign shop — five vendors who never talk to each other. We replace all five.',
      'We start with a free 30-minute call about your goals and budget, then send a fixed quote and a plan. Start with one service or hand us everything; monthly work is month to month.',
    ],
    includesTitle: 'What we can take off your plate',
    includes: [
      'A custom website that loads fast and shows up on Google',
      'Google Business Profile, local SEO and Google Ads',
      'Instagram: scripts, on-site filming, reels and posting',
      'Cinematic video and photo editing',
      'Logo, brand colors and guidelines',
      'Business cards, flyers and banners, designed and printed',
      'Circle signs, glass signs and review QR stands',
      'One brand across all of it, and one person to call',
    ],
    faqs: [0, 2, 3, 4, 6],
    endLede: 'Thirty minutes on the phone, then a fixed quote and a plan. No obligation.',
    work: ['alpha-vital-elite-iv', 'evia-aesthetics', 'cohen-associates', 'park-city-34', 'holistic-mental-health-services', 'child-family-psychological-services'],
  },
];

export function landing(l) {
  const { services, allProjects } = DATA;
  const s = l.service ? services.find(x => x.slug === l.service) : null;
  if (l.service && !s) throw new Error(`landing ${l.path}: unknown service "${l.service}"`);
  const bodyText = l.body || s.body;
  const includes = l.includes || s.includes;
  const faqs = l.faqs ? l.faqs.map(i => HOME_FAQS[i]) : s.faqs;
  const points = l.points || ['Hand-coded for your business, never a template', 'Fixed quote before any work starts', "You approve the design before it's built", 'You talk to Elan, the person who builds it'];
  const work = l.work.map(slug => allProjects.find(p => p.slug === slug)).filter(Boolean);
  // The work is the pitch: three client sites sit in the first screen (two side by side on desktop, a swipe strip on phones).
  const proof = work.slice(0, 3);
  const facts = l.facts ? l.facts.map(([v, t]) => [v === '#services' ? String(services.length) : v ?? String(allProjects.length), t]) : [
    [SITE.priceFrom, 'Business websites start here. Online stores from $3,500.'],
    ['2–4 weeks', 'From approved design to a live site.'],
    [String(allProjects.length), 'New York businesses in our portfolio.'],
    ['100%', 'Yours. You get the full source code.'],
  ];
  const body = `
<section class="lp-hero lp-hero--proof">
  <div class="wrap lp-hero__in">
    <div class="lp-hero__text">
      <p class="lp-kicker">${esc(l.kicker || 'Your one-stop shop · Rego Park, Queens')}</p>
      <h1 class="lp-hero__title">${esc(l.h1)}</h1>
      <p class="lp-hero__lede">${esc(l.lede)}</p>
      <p class="lp-rating"><a href="#reviews"><span class="lp-stars" aria-hidden="true">★★★★★</span> ${GOOGLE.rating} on Google · ${GOOGLE.count} reviews</a></p>
      ${pressStrip('press--lp')}
      <div class="lp-proof">
        <ul class="lp-proof__strip" aria-label="Websites we built for local businesses">
          ${proof.map((p, i) => `<li><figure class="lp-proof__item">
            <div class="device"><div class="chrome"><span></span><span></span><span></span></div>${shotImg(p, 'hero', { sizes: '(min-width: 900px) 300px, 78vw', alt: `${p.name} website designed by Elan's Tech World`, lazy: i > 1 })}</div>
            ${p.mobile?.[0] && hasShot(p.slug, p.mobile[0]) ? `<div class="phone">${shotImg(p, p.mobile[0], { phone: true, sizes: '90px', alt: `${p.name} on a phone`, lazy: i > 1 })}</div>` : ''}
            <figcaption><b>${esc(p.name)}</b>${esc(p.type)}, ${esc(p.location)}</figcaption>
          </figure></li>`).join('\n          ')}
        </ul>
        <p class="lp-proof__more">${allProjects.length} websites built for New York businesses. <a href="#work">See more of them</a></p>
      </div>
      <ul class="lp-points">
        ${points.map(x => `<li>${esc(x)}</li>`).join('\n        ')}
      </ul>
      <p class="lp-call">Rather talk? <a href="tel:${SITE.tel}">Call ${SITE.phone}</a> or <a href="${SITE.sms}">text us</a></p>
    </div>
    <form class="form lp-form" id="quote" data-lead-form data-subject="${esc(l.subject)}" novalidate>
      <h2 class="lp-form__h">${esc(l.formTitle || 'Get a free quote')}</h2>
      <p class="lp-form__sub">Elan replies personally, usually the same day.</p>
      ${l.oneStopFirst ? '' : `<fieldset class="lp-pick"><legend>What do you need?</legend>
        ${['New website', 'Redesign', 'Online store'].map(x => `<label><input type="radio" name="needs" value="${x}"><span>${x}</span></label>`).join('')}
      </fieldset>`}
      <label class="field"><span>Your name</span><input name="name" autocomplete="name" required></label>
      <label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
      ${l.oneStopFirst ? `<label class="field"><span>What do you need? <em>(optional)</em></span><input name="message" placeholder="${esc(l.placeholder)}"></label>
      <input type="hidden" name="needs" value="${esc(l.needs)}">` : ''}
      <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form__foot">
        <button class="btn btn--sun btn--lg" type="submit">${esc(l.button || 'Get my free quote')}</button>
        <p class="form__note">No spam, no mailing list.</p>
      </div>
      <p class="form__status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<section class="lp-facts" id="prices" aria-label="At a glance">
  <div class="wrap">
    <dl class="lp-facts__grid">
      ${facts.map(([v, t]) => `<div><dt>${esc(v)}</dt><dd>${esc(t)}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>

<section class="lp-work" id="work" aria-labelledby="lp-work-title">
  <div class="wrap">
    <div class="split-head">
      <h2 id="lp-work-title">${esc(l.workTitle || "Websites we've built nearby")}</h2>
      <p>${esc(l.workLede || 'Real client sites, each designed from a blank page — logo, colors and every line of code.')}</p>
    </div>
    <ul class="lp-work__grid">
      ${work.map(p => `<li><a href="/portfolio/${p.slug}/"><figure>
        <span class="lp-shot">${shotImg(p, 'hero', { sizes: '(min-width: 900px) 30vw, 92vw', alt: `${p.name} website designed by Elan's Tech World` })}</span>
        <figcaption><b>${esc(p.name)}</b><span>${esc(p.type)}, ${esc(p.location)}</span></figcaption>
      </figure></a></li>`).join('\n      ')}
    </ul>
    <p class="lp-work__more"><a class="link-arrow" href="/portfolio/">See all ${allProjects.length} projects</a><a class="link-arrow" href="/services/">See everything we do</a></p>
  </div>
</section>

<section class="lp-rev" id="reviews" aria-labelledby="lp-rev-title">
  <div class="wrap">
    <div class="lp-rev__head">
      <h2 id="lp-rev-title">What clients say on Google</h2>
      <a class="lp-rev__score" href="${GOOGLE.url}" target="_blank" rel="noopener"><b>${GOOGLE.rating}</b><span class="lp-stars" aria-hidden="true">★★★★★</span><span>${GOOGLE.count} reviews on Google</span></a>
    </div>
    <ul class="lp-rev__grid">
      ${GOOGLE.quotes.map(([q, who, what]) => `<li><blockquote>“${esc(q)}”</blockquote><p><b>${esc(who)}</b><span>${esc(what)}</span></p></li>`).join('\n      ')}
    </ul>
  </div>
</section>

${l.oneStopFirst ? `<section class="lp-one" aria-labelledby="lp-one-title">
  <div class="wrap">
    <div class="split-head">
      <h2 id="lp-one-title">${l.oneTitle ? esc(l.oneTitle) : 'More than a website. <span class="nb">A one-stop shop.</span>'}</h2>
      <p>Most businesses juggle a web designer, an SEO company, a social media person, a printer and a sign shop. With us it's one team and one number to call — and everything looks like the same brand.</p>
    </div>
    <ul class="svc-cards lp-one__grid">
      ${services.map(x => `<li><a class="svc-card" href="/services/${x.slug}/"><span class="svc-card__name">${esc(x.menu)}</span><span class="svc-card__blurb">${esc(x.blurb)}</span></a></li>`).join('\n      ')}
    </ul>
    <p class="lp-one__note">Start with just ${l.oneStopFirst ? 'one service' : 'the website'}, or hand us everything. <a href="#quote">${esc(l.formTitle || 'Get a free quote')}</a> or call <a href="tel:${SITE.tel}">${SITE.phone}</a>.</p>
  </div>
</section>
` : ''}
<section class="svc-detail lp-incl">
  <div class="wrap svc-detail__in">
    <div class="svc-detail__body">
      ${bodyText.map(p => `<p>${esc(p)}</p>`).join('\n      ')}
    </div>
    <div>
      <h2 class="svc-detail__h">${esc(l.includesTitle || "What's included")}</h2>
      <ul class="ticks">${includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="home-faq lp-faq" id="questions">
  <div class="wrap split-head split-head--top">
    <h2>Questions before you call</h2>
    ${faqList(faqs)}
  </div>
</section>

<section class="lp-end">
  <div class="wrap lp-end__in">
    <h2>Ready when you are.</h2>
    <p>${esc(l.endLede || 'Thirty minutes on the phone, then a fixed quote. No obligation.')}</p>
    <div class="hero__ctas"><a class="btn btn--sun btn--lg" href="#quote">${esc(l.button || 'Get my free quote')}</a><a class="btn btn--line btn--lg" href="tel:${SITE.tel}">Call ${SITE.phone}</a></div>
  </div>
</section>
`;
  return landingPage({ meta: { title: l.title, description: l.description, path: l.path }, body });
}
