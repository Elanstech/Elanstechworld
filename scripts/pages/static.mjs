import { SITE, DATA, esc, page, words, pageHero, businessSchema, breadcrumbSchema, faqSchema, faqs, businessId } from '../layout.mjs';
import { vowSection, reviewsSection, processSection, oneStudioSection } from './home.mjs';

/* ─────────────────────────── WHY US ─────────────────────────── */
const WHY_FAQS = [
  { q: "Who is Elan's Tech World?", a: "Elan's Tech World (ETW for short) is a full-service creative and digital studio based in Rego Park, Queens, serving all five boroughs of New York City and Long Island. Elan Cohen leads every project personally. Our registered company name is Elan Tech World Inc." },
  { q: "Is ETW the same as Elan's Tech World?", a: "Yes. ETW is our initials, and you'll also see the name typed as Elans Tech World or Elan Tech World — it's all the same studio in Rego Park, Queens, at elanstechworld.com and (929) 417-6819. We're a web design and marketing studio, not connected to the Windows developer tool that shares the initials." },
  { q: 'What do you actually do?', a: 'Websites, SEO and Google Ads, Google Business Profiles, Instagram filming and management, cinematic video and photo editing, logos and branding, PR, business cards and flyers, circle and glass signs, QR stands and property management systems.' },
  { q: 'What makes you different?', a: 'One team runs your whole presence, and every website is hand-coded from a blank page — no WordPress themes, no Wix, no page builders. You receive the complete source code at handover.' },
  { q: 'What does it cost?', a: 'Business websites start at $2,000 and online stores at $3,500. Everything else is quoted after a free call as a fixed price, with no long-term contract.' },
];

// The four real options, compared (also on the Pricing page).
export const compareTable = () => `<div class="table-scroll" tabindex="0" role="region" aria-label="Comparison of website options">
      <table class="compare">
        <thead><tr><th scope="col"><span class="sr-only">Compared</span></th><th scope="col">DIY builder<small>Wix, Squarespace</small></th><th scope="col">Marketplace freelancer<small>Fiverr, Upwork</small></th><th scope="col">Large agency<small>20–100 staff</small></th><th scope="col" class="is-us">Elan's Tech World<small>Rego Park, NYC</small></th></tr></thead>
        <tbody>
          <tr><th scope="row">Typical cost</th><td>A monthly fee, forever</td><td>$300–$1,500</td><td>$15,000–$60,000</td><td class="is-us">From $2,000, one time</td></tr>
          <tr><th scope="row">Built from</th><td>A template</td><td>Usually a template</td><td>Custom</td><td class="is-us">A blank page</td></tr>
          <tr><th scope="row">Who you talk to</th><td>A help center</td><td>Chat, often another time zone</td><td>An account manager</td><td class="is-us">The developer, by cell</td></tr>
          <tr><th scope="row">Source code</th><td>Not yours</td><td>Sometimes</td><td>Negotiated</td><td class="is-us">Yours, always</td></tr>
          <tr><th scope="row">SEO</th><td>Basic settings</td><td>Rarely</td><td>Yes, billed separately</td><td class="is-us">Built in from the first line</td></tr>
          <tr><th scope="row">What's included</th><td>A website, if you build it</td><td>One skill per hire</td><td>Everything, across many people</td><td class="is-us">Website, SEO, content, print and signs — one team</td></tr>
          <tr><th scope="row">Timeline</th><td>Your weekends</td><td>1–3 weeks</td><td>3–6 months</td><td class="is-us">2–4 weeks</td></tr>
        </tbody>
      </table>
    </div>
    <p class="fine">Ranges reflect typical New York market pricing in 2026.</p>`;

export const compareSection = ({ theme = '' } = {}) => `<section class="sec sec--sheet compare-sec${theme ? ` ${theme}` : ''}">
  <div class="wrap">
    <div class="head head--split"><p class="kicker">Side by side</p><h2 class="h-xl" data-rv="words">${words('Your four real options')}</h2><p class="lede">Each one is right for somebody. Here's how to tell which one is you.</p></div>
    ${compareTable()}
  </div>
</section>`;

export function whyUsPage() {
  const schema = [businessSchema(), { '@context': 'https://schema.org', '@type': 'AboutPage', '@id': `${SITE.origin}/whyus/#about`, url: `${SITE.origin}/whyus/`, name: "About Elan's Tech World (ETW)", mainEntity: { '@id': `${SITE.origin}/#business` } }, faqSchema(WHY_FAQS), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Why us', path: '/whyus/' }])];
  const areas = [
    ['Queens', ['Rego Park', 'Forest Hills', 'Kew Gardens', 'Middle Village', 'Jackson Heights', 'Astoria', 'Flushing', 'Bayside', 'Long Island City']],
    ['Manhattan', ['Midtown', 'Financial District', 'Upper East Side', 'Upper West Side', 'Chelsea', 'Harlem']],
    ['Brooklyn', ['Williamsburg', 'Park Slope', 'Bay Ridge', 'Brighton Beach', 'Downtown Brooklyn']],
    ['Long Island', ['Great Neck', 'Mineola', 'Hauppauge', 'Patchogue', 'Hempstead']],
  ];
  const reasons = [
    ['No templates. Ever.', 'Every site starts as an empty file: no theme bloat, no plugin security holes, and no competitor two neighborhoods over running the same layout.', 'open any project in our <a href="/portfolio/">portfolio</a> and visit the live site.'],
    ['You own it outright.', 'At handover you get the complete source code. Host it anywhere, hire anyone to change it, keep it forever.', 'source-code handover is written into every agreement, not sold as an upgrade.'],
    ['Built to be found.', 'Structured data, clean markup, fast loads, a sitemap and Search Console are part of the build, not a phase bolted on at the end.', 'run any of our client sites through Google PageSpeed Insights.'],
    ['You get Elan, not a queue.', 'The person who scopes your project writes the code and answers the phone. No account managers, no ticket numbers, no junior handoff.', `<a href="tel:${SITE.tel}">${SITE.phone}</a> is a cell phone, not a switchboard.`],
    ['One team for all of it.', 'Website, SEO, Instagram, video, logo, business cards and signs — one brand standard from the search results to the front door, and one number to call when anything needs changing.', 'every logo in our <a href="/portfolio/">portfolio</a> was designed here, then carried through the site.'],
    ['Local, and it matters.', "We're in Rego Park. We know what New Yorkers search for, how local rankings work, and we can meet you in person.", 'most of our clients are a subway or LIRR ride away.'],
  ];
  const body = `
${pageHero({
    kicker: 'About the studio · Rego Park, Queens',
    title: 'Why us',
    lede: "Elan's Tech World (ETW) is the studio New York businesses hire instead of a template builder, five separate vendors or a 40-person agency. Here's the honest version of why.",
    extra: `<div class="ctas"><a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Book a free call<i aria-hidden="true"></i></a><a class="btn btn--line btn--lg" href="/portfolio/" data-magnet>See the work</a></div>`,
  })}

${oneStudioSection()}

<section class="sec sec--sheet t-paper short-answer">
  <div class="wrap">
    <div class="head"><p class="kicker">In one minute</p><h2 class="h-xl" data-rv="words">${words('The short answer')}</h2></div>
    <dl class="qa" data-rv="stagger">
      ${WHY_FAQS.map(f => `<div><dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>

<section class="sec sec--sheet reasons">
  <div class="wrap">
    <div class="head"><p class="kicker">Don't take our word for it</p><h2 class="h-xl" data-rv="words">${words('Six reasons, and how to check each one')}</h2></div>
    <ol class="reason-list">
      ${reasons.map(([t, d, c], i) => `<li data-rv="up"><span class="reason-list__n" aria-hidden="true">0${i + 1}</span><h3 class="h-l">${esc(t)}</h3><div><p>${esc(d)}</p><p class="reason-list__proof"><b>Check it:</b> ${c}</p></div></li>`).join('\n      ')}
    </ol>
  </div>
</section>

${compareSection({ theme: 't-paper' })}

<section class="sec sec--sheet founder">
  <div class="wrap founder__in">
    <div class="founder__mark" data-parallax="26"><img src="/assets/images/etw-logo-lg.webp" alt="Elan's Tech World logo" width="720" height="676" loading="lazy"></div>
    <div class="founder__text">
      <p class="kicker">The founder</p>
      <h2 class="h-xl" data-rv="words">${words("Hi — I'm Elan.")}</h2>
      <p class="founder__lead" data-rv="light">I started Elan's Tech World because too many New York business owners were being sold the same template twice and charged rent on it forever. I build the opposite: a site made for one business, handed over completely, and backed by a phone number that reaches me directly.</p>
      <p data-rv="up">I lead every project personally — the discovery call, the design, the code, the shoot and the marketing. That's why the standard doesn't drop between the pitch and the launch.</p>
      <a class="btn btn--sun btn--lg" href="tel:${SITE.tel}" data-magnet>Call or text ${SITE.phone}</a>
    </div>
  </div>
</section>

${reviewsSection()}

<section class="sec sec--sheet areas">
  <div class="wrap">
    <div class="head head--split"><p class="kicker">Service area</p><h2 class="h-xl" data-rv="words">${words('Where we work')}</h2><p class="lede">Queens first, everywhere after. We're a subway ride from most clients and a video call from the rest.</p></div>
    <div class="areas__grid" data-rv="stagger">
      ${areas.map(([b, ns]) => `<div><h3 class="h-m">${b}</h3><ul>${ns.map(n => `<li>${n}</li>`).join('')}</ul></div>`).join('\n      ')}
    </div>
  </div>
</section>

${vowSection()}
`;
  return page({
    meta: {
      title: "About Elan's Tech World (ETW) — Why New York Businesses Hire Us",
      description: "Elan's Tech World (ETW) is one team for your website, SEO, Instagram, branding, print and signs, led by Elan in Rego Park, Queens. Hand-coded sites you own, fixed prices.",
      path: '/whyus/',
      schema,
    },
    active: 'whyus',
    body,
  });
}

/* ─────────────────────────── PRICING ─────────────────────────── */
const PRICE_FAQS = [
  { q: 'How much does a website cost in New York?', a: 'With us, a business website starts at $2,000 and an online store at $3,500, as one fixed price agreed before any work starts. DIY builders charge a monthly fee forever, marketplace freelancers usually run $300–$1,500, and large agencies $15,000–$60,000.' },
  { q: 'What is included in the $2,000 website?', a: 'Design, hand-coded development and launch: a custom layout made for your business, phone-first pages, technical SEO (fast loads, clean markup, structured data, a sitemap and Google Search Console), and the complete source code at handover.' },
  { q: 'Do you charge by the hour?', a: 'No. Every project is a fixed quote. The number in the proposal is the number on the invoice, and any change is quoted before the work is done.' },
  { q: 'Are there long-term contracts?', a: 'No. Monthly services — SEO and Google Ads, Google Business Profile and Instagram — are month to month.' },
  { q: 'How do I get an exact price?', a: 'Book a free 30-minute call. We ask about your goals, customers, budget and timeline, then send a fixed quote and a plan. There is no obligation.' },
];

export function pricingPage() {
  const { services } = DATA;
  const web = services.find(s => s.slug === 'web-design');
  const schema = [
    businessSchema(),
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE.origin}/pricing/#page`, url: `${SITE.origin}/pricing/`, name: "Pricing — Elan's Tech World", about: { '@id': businessId }, mainEntity: { '@type': 'OfferCatalog', name: 'Prices', itemListElement: [
      { '@type': 'Offer', name: 'Business website design', price: '2000', priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: 2000, priceCurrency: 'USD' }, url: `${SITE.origin}/services/web-design/` },
      { '@type': 'Offer', name: 'Online store design', price: '3500', priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: 3500, priceCurrency: 'USD' }, url: `${SITE.origin}/services/web-design/` },
    ] } },
    faqSchema(PRICE_FAQS),
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing/' }]),
  ];
  const body = `
${pageHero({
    kicker: 'Fixed prices · agreed before work starts',
    title: 'Pricing',
    lede: 'A business website starts at $2,000 and an online store at $3,500. Everything else is a fixed quote after a free 30-minute call — no hourly bills and no long contracts.',
    extra: `<div class="ctas"><a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Get your exact price<i aria-hidden="true"></i></a><a class="btn btn--line btn--lg" href="tel:${SITE.tel}" data-magnet>${SITE.phone}</a></div>`,
  })}

<section class="sec sec--sheet t-paper tiers-sec">
  <div class="wrap">
    <div class="head"><p class="kicker">Websites</p><h2 class="h-xl" data-rv="words">${words('Two prices we can print')}</h2></div>
    <div class="tiers" data-rv="stagger">
      ${web.price.map(([k, v, t], i) => `<article class="tier${i === 0 ? ' tier--lead' : ''}" data-tilt>
        <p class="tier__k">${esc(k)}</p>
        <p class="tier__v"><small>from</small>${esc(v.replace(/^From /, ''))}</p>
        <p class="tier__t">${esc(t)} from approved design to a live site</p>
        <ul class="ticks ticks--plain">${(i === 0 ? web.includes.slice(0, 6) : ['Everything in a business website', 'Product, brand and category pages with a cart and checkout', 'Card payments and sales tax at checkout', 'Order confirmation and store policy pages', 'No monthly platform fee — you own the full source code']).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        ${i === 1 ? '<p class="tier__eg">Built this way: <a href="/portfolio/barber-world-nyc/">Barber World</a>, a store of about 70 products with Stripe checkout and automatic shipping labels.</p>' : '<p class="tier__eg">Built this way: <a href="/portfolio/">every site in our portfolio</a>.</p>'}
        <a class="btn ${i === 0 ? 'btn--sun' : 'btn--ink'} btn--lg" href="/contact/">Get a fixed quote</a>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="sec sec--sheet price-list">
  <div class="wrap">
    <div class="head head--split"><p class="kicker">Everything else</p><h2 class="h-xl" data-rv="words">${words('How each service is priced')}</h2><p class="lede">We quote the rest after a free call, because a sign, a shoot and a monthly plan depend on what your business needs. The quote is fixed before work starts.</p></div>
    <ul class="plist" data-rv="stagger">
      ${services.map((s, i) => `<li><a href="/services/${s.slug}/"><span class="plist__n">${String(i + 1).padStart(2, '0')}</span><span class="plist__name">${esc(s.menu)}</span><span class="plist__how">${s.price.map(([k, v]) => `<span><em>${esc(k)}</em>${esc(v)}</span>`).join('')}</span><span class="plist__note">${esc(s.price[0][2] || '')}</span><i aria-hidden="true"></i></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

${compareSection({ theme: 't-paper' })}

${vowSection()}

<section class="home-faq sec sec--sheet t-paper">
  <div class="wrap faq-split">
    <div class="faq-split__head"><p class="kicker">About the money</p><h2 class="h-l" data-rv="words">${words('Pricing questions')}</h2><p class="lede">Want a number today? Text Elan at <a href="${SITE.sms}">${SITE.phone}</a>.</p></div>
    ${faqs(PRICE_FAQS)}
  </div>
</section>`;
  return page({
    meta: {
      title: "Website Prices in NYC — From $2,000, Fixed Quote | Elan's Tech World",
      description: 'Business websites from $2,000 and online stores from $3,500, as one fixed price agreed before work starts. See how every service is priced. Call (929) 417-6819.',
      path: '/pricing/',
      schema,
    },
    active: 'pricing',
    body,
  });
}

/* ─────────────────────────── CONTACT ─────────────────────────── */
export function contactPage() {
  const needs = ['New website', 'Redesign', 'SEO & Google Ads', 'Google Business Profile', 'Instagram & filming', 'Video & photo', 'Logo & branding', 'Business cards & print', 'Signs & QR stands', 'Property management system', 'Not sure yet'];
  const schema = [
    businessSchema(),
    { '@context': 'https://schema.org', '@type': 'ContactPage', name: "Contact Elan's Tech World", url: `${SITE.origin}/contact/`, about: { '@id': businessId } },
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact/' }]),
  ];
  const body = `
${pageHero({
    cls: 'page-hero--tight',
    size: 'h-xl',
    kicker: 'Free 30-minute call · fixed quote after',
    title: 'Tell us about your business.',
    lede: 'A few lines is plenty. Elan replies personally, usually the same day.',
  })}

<section class="sec sec--sheet t-paper contact">
  <div class="wrap contact__in">
    <form class="form" id="contactForm" novalidate>
      <div class="form__row">
        <label class="field"><span>Your name</span><input name="name" autocomplete="name" required></label>
        <label class="field"><span>Business name</span><input name="business" autocomplete="organization"></label>
      </div>
      <div class="form__row">
        <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
        <label class="field"><span>Phone <em>(optional)</em></span><input name="phone" type="tel" autocomplete="tel"></label>
      </div>
      <fieldset class="field">
        <legend>What do you need?</legend>
        <div class="pick">
          ${needs.map(n => `<label><input type="checkbox" name="needs" value="${esc(n)}"><span>${esc(n)}</span></label>`).join('\n          ')}
        </div>
      </fieldset>
      <div class="form__row">
        <label class="field"><span>Current website <em>(optional)</em></span><input name="website" type="url" inputmode="url" placeholder="https://"></label>
        <label class="field"><span>Budget</span>
          <select name="budget"><option value="">Choose one</option><option>Under $2,000</option><option>$2,000–$5,000</option><option>$5,000–$10,000</option><option>$10,000+</option><option>Not sure yet</option></select>
        </label>
      </div>
      <label class="field"><span>Tell us a little about the project</span><textarea name="message" rows="5" required></textarea></label>
      <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form__foot">
        <button class="btn btn--sun btn--lg" type="submit">Send message<i aria-hidden="true"></i></button>
        <p class="form__note">No spam, no mailing list, no reselling your details.</p>
      </div>
      <p class="form__status" role="status" aria-live="polite"></p>
    </form>

    <aside class="contact__side">
      <div class="contact__card">
        <h2 class="kicker">Rather talk?</h2>
        <a class="contact__big" href="tel:${SITE.tel}">${SITE.phone}</a>
        <p>Call or text — it's Elan's cell.</p>
        <ul>
          <li><a href="${SITE.sms}">Text us now</a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram ${SITE.instagramHandle}</a></li>
          <li>Rego Park, Queens, NY</li>
        </ul>
      </div>
      <div class="contact__next">
        <h2 class="kicker">What happens next</h2>
        <ol class="nexts">
          <li><span>1</span><p>Elan reads your message and replies, usually the same day.</p></li>
          <li><span>2</span><p>A free 30-minute call about your goals and budget.</p></li>
          <li><span>3</span><p>A fixed quote and plan — no obligation.</p></li>
        </ol>
      </div>
    </aside>
  </div>
</section>
`;
  return page({
    meta: {
      title: "Contact — Book a Free Website Consultation | Elan's Tech World",
      description: "Tell us about your business and book a free 30-minute call. Call or text (929) 417-6819 or email elan@elanstechworld.com. Full-service studio in Rego Park, Queens.",
      path: '/contact/',
      schema,
    },
    active: 'contact',
    body,
  });
}

/* ─────────────────────────── 404 ─────────────────────────── */
export function notFoundPage() {
  const body = `
${pageHero({
    cls: 'nf',
    kicker: 'Error 404',
    title: 'This page moved or never existed.',
    size: 'h-xl',
    lede: "Try the work, the services, or just call — we'll point you in the right direction.",
    extra: `<div class="ctas"><a class="btn btn--sun btn--lg" href="/">Go to the home page</a><a class="btn btn--line btn--lg" href="/portfolio/">See the work</a><a class="btn btn--line btn--lg" href="tel:${SITE.tel}">Call ${SITE.phone}</a></div>`,
  })}`;
  // Never indexable, whatever address it is reached at (it is also served as a plain file at /404.html).
  return page({ meta: { title: "Page not found | Elan's Tech World", description: 'This page could not be found.', path: '/404', robots: 'noindex, follow' }, active: '', body });
}

/* ─────────────────────────── PRIVACY ─────────────────────────── */
export function privacyPage() {
  const updated = 'November 8, 2026';
  const body = `
${pageHero({
    cls: 'page-hero--tight',
    size: 'h-xl',
    kicker: `Last updated ${updated}`,
    title: 'Privacy policy',
    lede: `Short version: we only collect what you send us, we use it to answer you and do the work, and we never sell it. Last updated ${updated}.`,
  })}

<section class="sec sec--sheet t-paper legal">
  <div class="wrap"><div class="legal__in">
    <h2>Who we are</h2>
    <p>${SITE.name} is a creative and digital studio in ${SITE.area}. This policy covers <a href="/">${SITE.origin.replace('https://', '')}</a>, our Instagram (${SITE.instagramHandle}) and Facebook pages, and the ads we run on Meta and Google. Questions go to <a href="mailto:${SITE.email}">${SITE.email}</a> or <a href="tel:${SITE.tel}">${SITE.phone}</a>.</p>

    <h2>What we collect</h2>
    <ul>
      <li><strong>What you send us.</strong> When you use our contact form, message us on Instagram or Facebook, call, text or email, we receive what you share: usually your name, email, phone number, business name and details about your project.</li>
      <li><strong>Ad interactions.</strong> If you tap one of our ads on Instagram, Facebook or Google and message or contact us, we see the message you send and basic results reported by those platforms (for example, how many people viewed or tapped an ad). We do not receive your personal account data from them.</li>
      <li><strong>Basic site logs.</strong> Our hosting provider records standard technical information such as IP address and browser type to keep the site running and secure. This website does not use advertising trackers or sell-your-data cookies.</li>
    </ul>

    <h2>How we use it</h2>
    <ul>
      <li>To reply to you, prepare a quote and schedule calls.</li>
      <li>To deliver the work you hire us for and send invoices.</li>
      <li>To understand which of our ads and posts are working, in aggregate.</li>
    </ul>
    <p>We do not sell, rent or trade your information, and we don't add you to a mailing list.</p>

    <h2>Who we share it with</h2>
    <p>Only the services needed to run the business: FormSubmit (delivers contact-form messages to our inbox), Vercel (website hosting), Meta and Google (where our ads and pages run), and our email and phone providers. Each handles data under its own privacy policy. We may disclose information if the law requires it.</p>

    <h2>How long we keep it</h2>
    <p>Inquiries are kept as long as needed to respond and follow up, and client records as long as needed for the project, support and tax purposes. Ask and we'll delete what we don't legally have to keep.</p>

    <h2>Your choices</h2>
    <p>You can ask us to show you, correct or delete the information we hold about you at any time by emailing <a href="mailto:${SITE.email}">${SITE.email}</a>. You can also manage the ads you see in your Instagram, Facebook and Google ad settings.</p>

    <h2>Children</h2>
    <p>Our services are for businesses and adults. We don't knowingly collect information from children under 13.</p>

    <h2>Changes</h2>
    <p>If this policy changes, we'll update this page and the date at the top.</p>
  </div></div>
</section>`;
  return page({
    meta: {
      title: "Privacy Policy | Elan's Tech World",
      description: "How Elan's Tech World handles the information you send through our website, Instagram, Facebook, ads, calls and email. We never sell your data.",
      path: '/privacy/',
      schema: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Privacy policy', path: '/privacy/' }])],
    },
    active: '',
    body,
  });
}
