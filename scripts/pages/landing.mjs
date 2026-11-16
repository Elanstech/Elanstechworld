// Google Ads landing pages. One offer, one form, one phone number — no menu to wander off into.
// Kept out of the sitemap and marked noindex so they never compete with the real service pages.
import { SITE, DATA, esc, landingPage, faqList } from '../layout.mjs';
import { shotImg } from '../media.mjs';

export const LANDINGS = [
  {
    path: '/website-design-queens/',
    service: 'web-design',
    subject: 'Website lead (Google Ads)',
    title: "Website Design in Queens, NY — From $2,000 | Elan's Tech World",
    description: 'Custom websites from $2,000 by a one-stop shop in Rego Park: website, SEO, Instagram, logo, print and signs from one team. Call or text (929) 417-6819.',
    h1: 'Website design in Queens, from $2,000.',
    lede: 'A custom website for your business — designed around your customers, written by hand, fast on every phone and built to show up on Google. Fixed price, agreed before we start.',
    work: ['alpha-vital-elite-iv', 'cohen-associates', 'evia-aesthetics', 'child-family-psychological-services', 'holistic-mental-health-services', 'park-city-34'],
  },
];

export function landing(l) {
  const { services, allProjects } = DATA;
  const s = services.find(x => x.slug === l.service);
  if (!s) throw new Error(`landing ${l.path}: unknown service "${l.service}"`);
  const work = l.work.map(slug => allProjects.find(p => p.slug === slug)).filter(Boolean);
  const facts = [
    [SITE.priceFrom, 'Business websites start here. Online stores from $3,500.'],
    ['2–4 weeks', 'From approved design to a live site.'],
    [String(allProjects.length), 'New York businesses in our portfolio.'],
    ['100%', 'Yours. You get the full source code.'],
  ];
  const body = `
<section class="lp-hero">
  <div class="wrap lp-hero__in">
    <div class="lp-hero__text">
      <p class="lp-kicker">Your one-stop shop · Rego Park, Queens</p>
      <h1 class="lp-hero__title">${esc(l.h1)}</h1>
      <p class="lp-hero__lede">${esc(l.lede)}</p>
      <ul class="lp-points">
        <li>One team for your website, Google, Instagram, logo, print and signs</li>
        <li>Fixed quote before any work starts</li>
        <li>You approve the design before it's built</li>
        <li>You talk to Elan, the person who builds it</li>
      </ul>
      <p class="lp-call">Rather talk? <a href="tel:${SITE.tel}">Call or text ${SITE.phone}</a></p>
    </div>
    <form class="form lp-form" data-lead-form data-subject="${esc(l.subject)}" novalidate>
      <h2 class="lp-form__h">Get a free quote</h2>
      <p class="lp-form__sub">Elan replies personally, usually the same day.</p>
      <label class="field"><span>Your name</span><input name="name" autocomplete="name" required></label>
      <label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label>
      <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
      <label class="field"><span>Business name <em>(optional)</em></span><input name="business" autocomplete="organization"></label>
      <label class="field"><span>What do you need? <em>(optional)</em></span><textarea name="message" rows="3" placeholder="New site, redesign, online store…"></textarea></label>
      <input type="hidden" name="needs" value="New website">
      <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form__foot">
        <button class="btn btn--sun btn--lg" type="submit">Get my free quote</button>
        <p class="form__note">No spam, no mailing list.</p>
      </div>
      <p class="form__status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<section class="lp-facts" aria-label="At a glance">
  <div class="wrap">
    <dl class="lp-facts__grid">
      ${facts.map(([v, t]) => `<div><dt>${esc(v)}</dt><dd>${esc(t)}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>

<section class="lp-one" aria-labelledby="lp-one-title">
  <div class="wrap">
    <div class="split-head">
      <h2 id="lp-one-title">More than a website. <span class="nb">A one-stop shop.</span></h2>
      <p>Most businesses juggle a web designer, an SEO company, a social media person, a printer and a sign shop. With us it's one team and one number to call — and everything looks like the same brand.</p>
    </div>
    <ul class="svc-cards lp-one__grid">
      ${services.map(x => `<li><a class="svc-card" href="/services/${x.slug}/"><span class="svc-card__name">${esc(x.menu)}</span><span class="svc-card__blurb">${esc(x.blurb)}</span></a></li>`).join('\n      ')}
    </ul>
    <p class="lp-one__note">Start with just the website, or hand us everything. <a href="#top">Get a free quote</a> or call <a href="tel:${SITE.tel}">${SITE.phone}</a>.</p>
  </div>
</section>

<section class="lp-work" aria-labelledby="lp-work-title">
  <div class="wrap">
    <div class="split-head">
      <h2 id="lp-work-title">Websites we've built nearby</h2>
      <p>Real client sites, each designed from a blank page — logo, colors and every line of code.</p>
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

<section class="svc-detail lp-incl">
  <div class="wrap svc-detail__in">
    <div class="svc-detail__body">
      ${s.body.map(p => `<p>${esc(p)}</p>`).join('\n      ')}
    </div>
    <div>
      <h2 class="svc-detail__h">What's included</h2>
      <ul class="ticks">${s.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="home-faq lp-faq">
  <div class="wrap split-head split-head--top">
    <h2>Questions before you call</h2>
    ${faqList(s.faqs)}
  </div>
</section>

<section class="lp-end">
  <div class="wrap lp-end__in">
    <h2>Ready when you are.</h2>
    <p>Thirty minutes on the phone, then a fixed quote. No obligation.</p>
    <div class="hero__ctas"><a class="btn btn--sun btn--lg" href="#top">Get my free quote</a><a class="btn btn--line btn--lg" href="tel:${SITE.tel}">Call ${SITE.phone}</a></div>
  </div>
</section>
`;
  return landingPage({ meta: { title: l.title, description: l.description, path: l.path }, body });
}
