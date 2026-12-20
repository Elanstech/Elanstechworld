// Pages written for people searching a specific need: who we build for (by trade), where we work (by area, with the
// real clients there) and plain guides to the questions owners ask Google and AI assistants.
// Rules (website skill, SEO.md): every page carries its own substance — real projects, real prices, no promised
// rankings, no address where there is no staffed office. Facts about clients come from data/portfolio.json.
import { SITE, DATA, esc, page, words, pageHero, workCard, callBar, breadcrumbSchema, faqSchema, faqs, businessId } from '../layout.mjs';
import { vowSection, processSection, reviewsSection } from './home.mjs';

const bySlug = slug => DATA.allProjects.find(p => p.slug === slug);
const UPDATED = '2026-12-20';

/* ─────────────────────────── WHO WE BUILD FOR ─────────────────────────── */
export const INDUSTRIES = [
  {
    slug: 'medical-practices',
    menu: 'Medical practices & med spas',
    title: "Website Design for Medical Practices & Med Spas in NYC | Elan's Tech World",
    description: 'Websites for doctor-led practices, IV clinics and medical spas in New York: the physician up front, prices in the open, safe intake forms. From $2,000.',
    h1: 'Websites for medical practices and med spas',
    lede: 'A patient decides in the first screen whether a practice is real, who the doctor is and what a visit costs. We build that screen, then everything behind it.',
    projects: ['alpha-vital-elite-iv', 'evia-aesthetics'],
    points: [
      ['The physician comes first', "The doctor's name, degree and role sit near the top of the page, with a profile behind them. On Alpha Vital Elite IV the physician review is the centre of the site."],
      ['Prices in the open', 'Each treatment gets what is in it, how long it takes and what it costs. Eviaesthetics publishes a full treatment menu across ten categories, with pre- and post-care notes.'],
      ['Intake that respects privacy', 'Screening and intake questions follow the practice\'s own wording and go to a HIPAA-compliant form service, as on Alpha Vital\'s eligibility screening. We do not put health questions in an ordinary web form.'],
      ['Claims worded the way your profession requires', 'No cures, no guarantees, no promised results. You approve every clinical sentence before it goes live.'],
    ],
    services: ['web-design', 'google-business-profile', 'social-media'],
    faqs: [
      { q: 'Can patients be screened or book through the website?', a: "Yes. We build the screening or request flow around the practice's own questions and send it to a HIPAA-compliant form service. Alpha Vital Elite IV uses a free online eligibility screening: contact details first, then yes/no safety questions." },
      { q: 'Who writes the medical wording?', a: 'We draft in plain language from what you give us, and the physician approves every clinical claim. Treatment claims are hedged the way your own compliance requires.' },
      { q: 'What does a medical practice website cost?', a: 'Business websites start at $2,000. After a free 30-minute call you get one fixed quote, agreed before any work starts.' },
    ],
  },
  {
    slug: 'therapists',
    menu: 'Therapists & psychology practices',
    title: "Website Design for Therapists & Psychologists in NY | Elan's Tech World",
    description: 'Calm, clear websites for therapy and psychology practices in New York: services in plain language, fees and insurance stated, offices with directions.',
    h1: 'Websites for therapists and psychology practices',
    lede: 'People looking for a therapist often arrive worried and unsure what kind of help they need. The site has to be calm, plain and quick to the right office.',
    projects: ['child-family-psychological-services', 'holistic-mental-health-services', 'doug-uhlig-psychological'],
    points: [
      ['Services explained in plain language', 'Child & Family Psychological Services has eleven service guides, from child therapy to custody evaluations, each written for a parent rather than a clinician.'],
      ['Fees, insurance and telehealth stated plainly', 'Holistic Mental Health Services is built around an $80 self-pay offer for daytime sessions, with a live clock that shows whether today\'s booking window is open.'],
      ['The right office in one tap', 'Office cards with one-tap directions: four offices for Child & Family (Hauppauge, Forest Hills, Patchogue and Mineola), three for Dr. Doug Uhlig (Manhattan, Brooklyn and Rego Park).'],
      ['Two audiences, one site', "Dr. Uhlig's home page splits in a single click between therapy and executive coaching, so neither visitor has to hunt."],
    ],
    services: ['web-design', 'seo', 'google-business-profile'],
    faqs: [
      { q: 'Do you add client testimonials to therapy websites?', a: "Not by default. Many licensing boards restrict testimonials from therapy clients, so we follow the clinician's own board rules and only add them when the practice asks." },
      { q: 'Can a practice with several offices have one website?', a: 'Yes. Each office gets its own card with address and directions, and structured data for local search. Child & Family Psychological Services runs four offices from one site.' },
      { q: 'What should the contact form ask?', a: 'As little as possible: name, a way to reach the person, the service and a short note. It should say when to expect a reply and what to do in an emergency, and never ask for health details in an open form.' },
    ],
  },
  {
    slug: 'salons-spas',
    menu: 'Salons, spas & beauty studios',
    title: "Website Design for Salons & Spas in Queens, NYC | Elan's Tech World",
    description: 'Websites for hair salons, day spas and beauty studios in New York: real work on screen, a priced service menu, and booking one tap away. From $2,000.',
    h1: 'Websites for salons, spas and beauty studios',
    lede: 'Your work is visual and your clients are on their phones. The site shows the real results, lists every price, and puts booking one tap away.',
    projects: ['lauras-beauty-touch', 'nyc-panache-salon', 'iconic-aesthetics'],
    points: [
      ['A menu with every price', "Laura's Beauty Touch lists about 134 priced services across ten category pages, loaded from data files that are easy to update when a price changes."],
      ['Real results, not stock', 'NYC Panache Salon has drag-to-compare before-and-after sliders and a filterable gallery of its own work. Iconic Aesthetics leads with real before-and-after results.'],
      ['Booking where your clients already book', "We connect the booking system you already use: Fresha at Laura's Beauty Touch, Vagaro at NYC Panache Salon."],
      ['Gift cards, payment plans and the rest', "Laura's site sells gift cards through Fresha and has a payment-plan page for financing treatments."],
    ],
    services: ['web-design', 'social-media', 'google-business-profile'],
    faqs: [
      { q: 'Can the website take bookings?', a: "Yes. We connect the booking system you already use, so clients book from any page. Laura's Beauty Touch books through Fresha and NYC Panache Salon through Vagaro." },
      { q: 'Can we change prices ourselves?', a: "Yes. Service menus can be loaded from simple data files, as on Laura's Beauty Touch, so a price change is one line. Or text Elan and it is done for you." },
      { q: 'Do you also film our Instagram?', a: 'Yes. We write the scripts and shot lists, film on-site across New York City and Long Island, edit the reels and post them.' },
    ],
  },
  {
    slug: 'professional-firms',
    menu: 'Accountants & professional firms',
    title: "Website Design for Accountants & Professional Firms in NYC | Elan's Tech World",
    description: 'Websites for accounting, tax and advisory firms in New York: who you serve, what you handle and how to start, with every inquiry sent to your team.',
    h1: 'Websites for accountants and professional firms',
    lede: 'A prospective client wants three things: who you serve, what you handle, and how to start. The site answers all three and sends the inquiry straight to your team.',
    projects: ['cohen-associates', 'doug-uhlig-psychological'],
    points: [
      ['Who you serve, named', 'Cohen & Associates has an industries section for dentists, attorneys, physicians, real estate, business owners and high-net-worth clients.'],
      ['Services people can find', "The firm's services are organised into three pillars: tax strategy, financial management and business advisory, with a searchable FAQ and topic filters."],
      ['The people, on film', 'The Cohen & Associates home page opens on a film of the team in their Rego Park office, because a boutique firm sells its people.'],
      ['Inquiries that reach a person', 'A contact form with a service picker, delivered straight to the firm\'s inbox. No promised savings or outcomes anywhere on the page.'],
    ],
    services: ['web-design', 'branding', 'seo'],
    faqs: [
      { q: 'Can the site promise results, like tax savings?', a: 'No, and it should not. We describe who you serve, what you handle and how to start, and leave out any promised saving or outcome.' },
      { q: 'Can you also design the logo and office sign?', a: 'Yes. Logo, website, business cards and signs come from the same team, so the firm looks the same on screen and in the lobby.' },
      { q: 'How long does a firm website take?', a: 'Usually 2 to 4 weeks from an approved design to a live site.' },
    ],
  },
  {
    slug: 'real-estate-property-management',
    menu: 'Real estate & property management',
    title: "Website Design for Real Estate & Property Managers in NYC | Elan's Tech World",
    description: 'Websites and resident systems for co-ops, property managers and brokerages in New York: listings, online forms, resident guides and owner lead pages.',
    h1: 'Websites for real estate and property management',
    lede: 'Buildings, managers and brokers each need a different thing from a website: residents need forms, owners need trust, buyers need listings and numbers.',
    projects: ['park-city-34', 'century-one-management', 'east-coast-realty'],
    points: [
      ['One place for residents', 'Park City 3 & 4, a co-op of six 14-story buildings in Rego Park, has nine online resident forms delivered straight to management, plus guides for payments, moves, insurance and house rules.'],
      ['A portfolio owners can check', 'Century One Management has a properties page with filters, sorting and detail views, service pages for residential, commercial and luxury management, and tenant and owner portal links.'],
      ['Tools that keep buyers on the page', 'East Coast Realty by Zarina has rental listings with search filters and map views, a mortgage calculator, a debt-to-income calculator and a home value estimator.'],
      ['Systems behind the site', 'Resident portals, onboarding and management workflows are a service of their own here.'],
    ],
    services: ['web-design', 'property-management-systems', 'seo'],
    faqs: [
      { q: 'Can residents fill in building forms online?', a: 'Yes. Park City 3 & 4 has nine online resident forms, including alterations, the garage waiting list and pet registration, delivered straight to management.' },
      { q: 'Can listings be updated without a developer?', a: 'Yes. Listings are built so they are easy to update, or connected to the listing system you already use. East Coast Realty links to an IDX feed for browsing all listings.' },
      { q: 'Do you build resident and owner portals?', a: 'We build resident portals, onboarding and management workflows, and we connect existing portals such as DoorLoop, which Century One Management uses.' },
    ],
  },
];

export function industriesIndex() {
  const body = `
${pageHero({
    kicker: 'Who we build for',
    title: 'Built for your trade',
    lede: 'Every trade has its own rules: what a patient needs to see, what a board allows, what a renter looks for. These are the kinds of New York businesses we have built for, with the work to show for it.',
  })}
<section class="sec sec--sheet t-paper">
  <div class="wrap">
    <ul class="srows">
      ${INDUSTRIES.map((x, i) => `<li><a class="srow srow--mini" href="/industries/${x.slug}/"><span class="srow__n">${String(i + 1).padStart(2, '0')}</span><span class="srow__txt"><span class="srow__name">${esc(x.menu)}</span><span class="srow__blurb">${esc(x.lede)}</span><span class="srow__go">${x.projects.length} projects · see them<i aria-hidden="true"></i></span></span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>
${vowSection()}`;
  return page({
    meta: {
      title: "Industries We Build Websites For in NYC | Elan's Tech World",
      description: 'Medical practices and med spas, therapists, salons and spas, accounting firms, real estate and property management: see the New York businesses we have built for.',
      path: '/industries/',
      schema: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries/' }])],
    },
    active: '',
    body,
  });
}

export function industryPage(x) {
  const projects = x.projects.map(bySlug).filter(Boolean);
  const services = x.services.map(s => DATA.services.find(v => v.slug === s)).filter(Boolean);
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Service', name: x.h1, serviceType: 'Website design', description: x.description, url: `${SITE.origin}/industries/${x.slug}/`, provider: { '@id': businessId }, areaServed: { '@type': 'City', name: 'New York City' }, audience: { '@type': 'BusinessAudience', audienceType: x.menu } },
    faqSchema(x.faqs),
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries/' }, { name: x.menu, path: `/industries/${x.slug}/` }]),
  ];
  const body = `
${pageHero({
    size: 'h-xl',
    crumbs: [['/industries/', 'Industries'], [null, x.menu]],
    title: x.h1,
    lede: esc(x.lede),
    extra: `<div class="ctas"><a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Book a free call<i aria-hidden="true"></i></a><a class="btn btn--line btn--lg" href="tel:${SITE.tel}" data-magnet>${SITE.phone}</a></div>`,
  })}

<section class="sec sec--sheet t-paper">
  <div class="wrap">
    <div class="head head--split"><p class="kicker">What goes on the page</p><h2 class="h-xl" data-rv="words">${words('What this kind of site has to do')}</h2><p class="lede">Each point below is something we have already built for a client in this trade.</p></div>
    <ol class="reason-list reason-list--2">
      ${x.points.map(([t, d], i) => `<li data-rv="up"><span class="reason-list__n" aria-hidden="true">0${i + 1}</span><h3 class="h-m">${esc(t)}</h3><div><p>${esc(d)}</p></div></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="sec sec--sheet">
  <div class="wrap">
    <div class="head head--split"><p class="kicker">The work</p><h2 class="h-xl" data-rv="words">${words('Built for this trade')}</h2><p class="lede">Real clients with live sites. Open any of them for the full case study.</p></div>
    <div class="cases">
      ${projects.map(p => `<article class="case" data-rv="up">
        ${workCard(p)}
        <div class="case__txt">
          <p class="kicker kicker--plain">The brief</p>
          <p class="case__brief">${esc(p.brief)}</p>
          <ul class="ticks ticks--plain">${p.built.slice(0, 4).map(b => `<li>${esc(b)}</li>`).join('')}</ul>
          <a class="link-arrow" href="/portfolio/${p.slug}/">Read the ${esc(p.name)} case study</a>
        </div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="sec sec--sheet t-tint">
  <div class="wrap">
    <div class="head"><p class="kicker">Usually paired with</p><h2 class="h-xl" data-rv="words">${words('What these clients hire us for')}</h2></div>
    <ul class="srows">
      ${services.map((r, i) => `<li><a class="srow srow--mini" href="/services/${r.slug}/"><span class="srow__n">0${i + 1}</span><span class="srow__txt"><span class="srow__name">${esc(r.name)}</span><span class="srow__blurb">${esc(r.blurb)}</span><span class="srow__go">${esc(r.price[0][1])} · explore<i aria-hidden="true"></i></span></span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

${vowSection()}

<section class="home-faq sec sec--sheet t-paper">
  <div class="wrap faq-split">
    <div class="faq-split__head"><p class="kicker">Straight answers</p><h2 class="h-l" data-rv="words">${words('Questions from this trade')}</h2><p class="lede">Something else? Text Elan at <a href="${SITE.sms}">${SITE.phone}</a>.</p></div>
    ${faqs(x.faqs)}
  </div>
</section>
${callBar()}`;
  return page({ meta: { title: x.title, description: x.description, path: `/industries/${x.slug}/`, schema }, active: '', body, bodyClass: 'has-callbar' });
}

/* ─────────────────────────── WHERE WE WORK ─────────────────────────── */
export const AREAS = [
  {
    slug: 'queens',
    menu: 'Queens',
    title: "Web Design in Queens, NY — Clients by Neighborhood | Elan's Tech World",
    description: "We're in Rego Park. See the Queens businesses we built for in Rego Park, Forest Hills and Middle Village, and how a project runs when your studio is nearby.",
    h1: 'Web design for Queens businesses',
    lede: "Our studio is in Rego Park, so most Queens clients are a few blocks or a short subway ride away. These are the ones we built for, by neighborhood.",
    groups: [
      ['Rego Park', ['cohen-associates', 'park-city-34', 'lauras-beauty-touch', 'century-one-management', 'east-coast-realty', 'iconic-aesthetics']],
      ['Forest Hills', ['nyc-panache-salon']],
      ['Middle Village', ['alpha-vital-elite-iv']],
    ],
    notes: [
      ['We come to you', 'Filming for the website and Instagram happens at your office, clinic, salon or storefront, with scripts and a shot list written in advance.'],
      ['One brand from the search to the door', 'For Alpha Vital Elite IV in Middle Village we designed the logo and the website, then the circle sign on the treatment-room door, the welcome banner and the review QR stand on the front desk.'],
      ['Also in Queens', "Child & Family Psychological Services has a Forest Hills office, and Dr. Doug Uhlig's practice has a Rego Park office. Their sites are on our Long Island and Manhattan pages."],
    ],
  },
  {
    slug: 'manhattan',
    menu: 'Manhattan',
    title: "Web Design for Manhattan Businesses — NYC Studio | Elan's Tech World",
    description: 'Websites we built for Manhattan practices: a Midtown medical spa and a psychology and executive coaching practice. A Queens studio, in person or over video.',
    h1: 'Web design for Manhattan businesses',
    lede: 'We are a subway ride from Midtown. These are the Manhattan practices we built for, and how we worked with each.',
    groups: [
      ['Midtown', ['evia-aesthetics']],
      ['Manhattan, Brooklyn and Queens offices', ['doug-uhlig-psychological']],
    ],
    notes: [
      ['A private practice that still answers the price question', 'Eviaesthetics is an appointment-only aesthetics practice in Midtown. The site publishes a full treatment menu across ten categories, with prices and pre- and post-care notes.'],
      ['Two audiences on one site', "Dr. Doug Uhlig's site sends visitors to therapy or to the Manhattan Executive Coaching Consortium in a single click, with location cards for each office."],
      ['How we meet', 'In person at your office or ours in Rego Park, or over video. Filming is done on-site.'],
    ],
  },
  {
    slug: 'long-island',
    menu: 'Long Island',
    title: "Web Design for Long Island Businesses | Elan's Tech World",
    description: 'Websites we built for two Long Island therapy practices, one with offices in Hauppauge, Patchogue and Mineola. A Queens studio that works across Long Island.',
    h1: 'Web design for Long Island businesses',
    lede: "We work across Long Island from our studio in Queens. These two practices are the work to judge us by; Child & Family's Long Island offices are in Hauppauge, Patchogue and Mineola.",
    groups: [
      ['Long Island practices', ['child-family-psychological-services', 'holistic-mental-health-services']],
    ],
    notes: [
      ['Several offices, one site', 'Child & Family Psychological Services has four office cards (Hauppauge, Forest Hills, Patchogue and Mineola) with one-tap directions, and office structured data for local search.'],
      ['A sister practice with its own identity', 'Holistic Mental Health Services shares a founder with Child & Family but has its own calmer look, built around an $80 self-pay offer for daytime sessions.'],
      ['How we meet', 'In person or over video. We film on-site across New York City and Long Island.'],
    ],
  },
];

export function areasIndex() {
  const body = `
${pageHero({
    kicker: 'Where we work',
    title: 'New York, by area',
    lede: 'Our one office is in Rego Park, Queens. We work across the five boroughs and Long Island, in person or over video. These pages show the clients we built for in each area.',
  })}
<section class="sec sec--sheet t-paper">
  <div class="wrap">
    <ul class="srows">
      ${AREAS.map((a, i) => `<li><a class="srow srow--mini" href="/areas/${a.slug}/"><span class="srow__n">0${i + 1}</span><span class="srow__txt"><span class="srow__name">${esc(a.menu)}</span><span class="srow__blurb">${esc(a.lede)}</span><span class="srow__go">${a.groups.reduce((n, g) => n + g[1].length, 0)} projects · see them<i aria-hidden="true"></i></span></span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;
  return page({
    meta: {
      title: "Where We Work — Queens, Manhattan & Long Island | Elan's Tech World",
      description: 'A Rego Park, Queens studio working across the five boroughs and Long Island. See the clients we built for in Queens, Manhattan and on Long Island.',
      path: '/areas/',
      schema: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Areas', path: '/areas/' }])],
    },
    active: '',
    body,
  });
}

export function areaPage(a) {
  const all = a.groups.flatMap(g => g[1]).map(bySlug).filter(Boolean);
  const schema = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: a.h1, url: `${SITE.origin}/areas/${a.slug}/`, about: { '@id': businessId }, mainEntity: { '@type': 'ItemList', itemListElement: all.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.origin}/portfolio/${p.slug}/`, name: p.name })) } },
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Areas', path: '/areas/' }, { name: a.menu, path: `/areas/${a.slug}/` }]),
  ];
  const body = `
${pageHero({
    size: 'h-xl',
    crumbs: [['/areas/', 'Areas'], [null, a.menu]],
    kicker: 'Studio in Rego Park, Queens',
    title: a.h1,
    lede: esc(a.lede),
    extra: `<div class="ctas"><a class="btn btn--sun btn--lg" href="/contact/" data-magnet>Book a free call<i aria-hidden="true"></i></a><a class="btn btn--line btn--lg" href="tel:${SITE.tel}" data-magnet>${SITE.phone}</a></div>`,
  })}

${a.groups.map(([place, slugs], gi) => `<section class="sec sec--sheet${gi % 2 ? '' : ' t-paper'}">
  <div class="wrap">
    <div class="head"><p class="kicker">${slugs.length} ${slugs.length === 1 ? 'project' : 'projects'}</p><h2 class="h-xl" data-rv="words">${words(place)}</h2></div>
    <div class="wcards" data-rv="stagger">
      ${slugs.map(bySlug).filter(Boolean).map(workCard).join('\n      ')}
    </div>
  </div>
</section>`).join('\n')}

<section class="sec sec--sheet t-tint">
  <div class="wrap">
    <div class="head"><p class="kicker">Working together</p><h2 class="h-xl" data-rv="words">${words('What working nearby looks like')}</h2></div>
    <dl class="qa" data-rv="stagger">
      ${a.notes.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>

${processSection()}
${vowSection()}
${callBar()}`;
  return page({ meta: { title: a.title, description: a.description, path: `/areas/${a.slug}/`, schema }, active: '', body, bodyClass: 'has-callbar' });
}

/* ─────────────────────────── GUIDES ─────────────────────────── */
// Each guide: a short answer first (what an assistant or a busy owner needs), then the reasoning in plain sections.
export const GUIDES = [
  {
    slug: 'website-cost-nyc',
    menu: 'How much a website costs in NYC',
    title: 'How Much Does a Website Cost in NYC? (2026)',
    description: 'What a small business website costs in New York in 2026: DIY builders, freelancers, agencies and a local studio, and what moves the price up or down.',
    h1: 'How much does a small business website cost in NYC?',
    answer: "In New York in 2026, a small business website typically costs a monthly fee forever on a DIY builder, $300–$1,500 from a marketplace freelancer, $15,000–$60,000 from a large agency, and from $2,000 one time at Elan's Tech World (online stores from $3,500).",
    sections: [
      ['The four real options', ['A DIY builder such as Wix or Squarespace charges a monthly fee for as long as the site exists, and you build it yourself from a template.', 'A marketplace freelancer usually charges $300–$1,500, usually works from a template, and is one skill per hire.', 'A large agency charges $15,000–$60,000 for custom work, across many people and three to six months.', "A local studio sits between them. Ours starts at $2,000 for a business website and $3,500 for an online store, as one fixed price agreed before work starts."]],
      ['What moves the price', ['The number of pages and how much of the writing and photography already exists.', 'Whether the site sells online. A store needs product pages, a cart, checkout, tax and order handling.', 'Booking, intake and screening forms, especially for medical practices that need a HIPAA-compliant form service.', 'Film and animation. A hero film of the real place costs a shoot; it also does more than any stock picture.']],
      ['What should be included at any price', ['A design made for your business and approved by you before it is built.', 'Pages that are fast and readable on a phone, since that is where most local customers are.', 'The technical basics for search: clean markup, structured data, a sitemap and Google Search Console.', 'Ownership. Ask whether you get the source code and whether you can move the site to another host.']],
      ['How to get a real number', ["Ask for a fixed quote, not an hourly estimate, and ask what happens when something changes. We give a fixed quote after a free 30-minute call, and any change is quoted before the work is done."]],
    ],
    links: [['/pricing/', 'See our prices'], ['/services/web-design/', 'Website design'], ['/guides/wix-vs-custom-website/', 'Wix or Squarespace vs a custom website']],
  },
  {
    slug: 'wix-vs-custom-website',
    menu: 'Wix or Squarespace vs a custom site',
    title: 'Wix or Squarespace vs a Custom Website',
    description: 'When a DIY website builder is the right call for a local business, when a custom hand-coded site is, and the questions that decide it.',
    h1: 'Wix or Squarespace vs a custom website',
    answer: 'A DIY builder is the right call when you need a simple site this week, will maintain it yourself and are fine with a template and a monthly fee. A custom site is the right call when the website is how customers find and choose you, and you want to own it.',
    sections: [
      ['When a builder is right', ['You are just starting and need a page with your hours, address and phone number.', 'You enjoy doing it yourself and will keep it up to date.', 'The site is not where your customers decide. They come from referrals, a marketplace or a walk-in location.']],
      ['When a custom site is right', ['People search for what you do and compare two or three businesses before calling. The site is the comparison.', 'You need something a template does not have: a screening flow, a priced menu of a hundred services, resident forms, a store with your own checkout.', 'You want to own it. A custom site comes with its source code, so you can host it anywhere and hire anyone to change it.']],
      ['The questions that decide it', ['What does it cost over three years, not on day one? A monthly fee adds up; a one-time build does not.', 'Who do you call when something breaks: a help center, or the person who built it?', 'Does another business near you use the same template?', 'If you stop paying, do you still have a website?']],
      ['How we build', ['Every site we make starts from a blank page, is written by hand without a theme or page builder, and is handed over with its complete source code. Business websites start at $2,000.']],
    ],
    links: [['/whyus/', 'Your four real options, compared'], ['/portfolio/', 'See the sites we built'], ['/guides/website-cost-nyc/', 'How much a website costs in NYC']],
  },
  {
    slug: 'get-more-google-reviews',
    menu: 'How to get more Google reviews',
    title: 'How to Get More Google Reviews, the Honest Way',
    description: 'A simple routine for getting more Google reviews: ask every customer the same way, make it one scan, reply to all of them, and avoid what Google does not allow.',
    h1: 'How to get more Google reviews, the honest way',
    answer: 'Ask every customer the same neutral way, at the moment they are happiest, with a direct link or a QR code that opens your Google review page. Reply to every review. Never pay for reviews, and never ask only the happy customers.',
    sections: [
      ['Make it one step', ['Use your direct Google review link, so the customer lands on the review box and not on a search page.', 'Put it where the visit ends: a QR stand on the front desk, a card in the bag, a line in the thank-you text.', 'We design and produce review QR stands for our clients. The one on the front desk at Alpha Vital Elite IV carries the Google review code beside the Instagram code.']],
      ['Ask everyone, the same way', ['A sentence is enough: "Thanks for coming in. If you would like to share your experience, you can leave a review here. We welcome your honest feedback."', 'Ask every customer, not the ones you think were pleased. Asking selectively is against Google\'s rules, and honest mixed reviews read as more believable anyway.']],
      ['What not to do', ['Do not pay, discount or reward anyone for a review.', 'Do not tell people what to write, and do not write reviews yourself or have staff do it.', 'Do not copy other businesses\' reviews onto your site as your own.']],
      ['Reply to every one', ['Thank people specifically. For a complaint, acknowledge it and offer a private way to talk.', 'Medical and therapy practices: a reply must never confirm that someone is a patient or mention anything about their care. Many therapy licensing boards also restrict asking clients for testimonials, so follow your own board\'s rules.']],
      ['Show them on your site', ['Put the rating and the number of reviews on your website as text, with a link to the profile, and keep the number current.']],
    ],
    links: [['/services/signage/', 'Signs and review QR stands'], ['/services/google-business-profile/', 'Google Business Profile management'], ['/guides/google-business-profile-checklist/', 'Google Business Profile checklist']],
  },
  {
    slug: 'google-business-profile-checklist',
    menu: 'Google Business Profile checklist',
    title: 'Google Business Profile Checklist (2026)',
    description: 'What a Google Business Profile needs to be complete and accurate: name, category, hours, services, photos and reviews, and what no profile can change.',
    h1: 'Google Business Profile checklist',
    answer: 'Google ranks local results on relevance, distance and prominence. You cannot change distance. You can make the profile accurate and complete: the real name, the most specific true category, correct hours, real services, real photos, and steady honest reviews.',
    sections: [
      ['The basics, exactly right', ['Name: the real-world name of the business, with no services or neighborhoods added to it.', 'Category: the most specific true primary category. Add others only when they are true.', 'Hours: regular and holiday hours, kept correct.', 'Phone: a number that rings where it should, identical to the one on your website.', 'Website link: the page that matches. A second location links to its own page.']],
      ['What you actually offer', ['List the services you really provide, in plain words.', 'Write the description as facts about the business. No promotions and no links in it.', 'Service areas: only the places you really cover. Listing more towns does not create locations.']],
      ['Photos', ['The real outside, the entrance, the inside, the team and the work.', 'Get permission before showing customers who can be recognised.']],
      ['Keep the same facts everywhere', ['Name, address and phone should be identical on your website, Google, Apple Maps, Bing, Yelp, Facebook and Instagram. Fix a wrong listing before creating a new one.', 'If you move, update the existing profile. Do not create a second one.']],
      ['What nobody can promise', ['Nobody can promise a ranking or a place in the top three. What you see from your own desk is not what a customer sees across town. Measure calls, bookings and messages instead.']],
    ],
    links: [['/services/google-business-profile/', 'Google Business Profile management'], ['/services/seo/', 'SEO and Google Ads'], ['/guides/get-more-google-reviews/', 'How to get more Google reviews']],
  },
  {
    slug: 'ai-search-for-local-business',
    menu: 'Showing up in ChatGPT and AI search',
    title: 'How AI Assistants Find and Describe a Local Business',
    description: 'What makes ChatGPT, Google and other AI assistants name a local business correctly: plain facts on the page, the same facts everywhere, and nothing invented.',
    h1: 'How AI assistants find and describe a local business',
    answer: 'AI assistants describe a business from what they can read about it: your website, your Google profile and other listings. A business gets named correctly when its facts are written in plain text, answered in whole sentences, and identical everywhere they appear.',
    sections: [
      ['Write the facts as text', ['What you do, where you are, what it costs, when you are open and who does the work, in sentences on the page. Not only in pictures or behind a button.', 'Answer the questions customers ask, in whole sentences, on the page that the question is about.', 'Name the practitioner and their credentials.']],
      ['Keep them the same everywhere', ['If a price is $200 on one page, it is $200 on every page, in the structured data and on your Google profile.', 'A wrong answer from an assistant usually means a page that should state the fact plainly does not.']],
      ['Files that help machines read the site', ['Structured data describes the business in a form search engines read. It must match what is visibly on the page.', 'A sitemap lists every page. A robots.txt file says which crawlers are welcome; block one only when you know what it is for.', 'Some assistants read a short plain-text summary called llms.txt. Google has said files like it are not needed for its AI features, so treat it as a courtesy, keep it short and keep it true.']],
      ['What not to do', ['Do not write separate text "for AI" or stuff a page with phrases.', 'Do not invent mentions, awards or reviews. Fake or misleading reviews can also break the law.']],
      ['How to check', ['Ask ChatGPT, Perplexity and Google the questions a customer would ask, several times each, and write down whether you are named and whether the facts are right. Answers vary from run to run, so one answer proves little.']],
    ],
    links: [['/services/seo/', 'SEO and Google Ads'], ['/services/web-design/', 'Website design'], ['/guides/google-business-profile-checklist/', 'Google Business Profile checklist']],
  },
];

const personId = `${SITE.origin}/#founder`;

export function guidesIndex() {
  const body = `
${pageHero({
    kicker: 'Plain answers for business owners',
    title: 'Guides',
    lede: 'The questions New York business owners ask us most, answered the way we would answer them on a call: the short answer first, then the reasoning.',
  })}
<section class="sec sec--sheet t-paper">
  <div class="wrap">
    <ul class="srows">
      ${GUIDES.map((g, i) => `<li><a class="srow srow--mini" href="/guides/${g.slug}/"><span class="srow__n">0${i + 1}</span><span class="srow__txt"><span class="srow__name">${esc(g.h1)}</span><span class="srow__blurb">${esc(g.answer)}</span><span class="srow__go">Read the guide<i aria-hidden="true"></i></span></span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;
  return page({
    meta: {
      title: "Guides for Local Business Owners | Elan's Tech World",
      description: 'Plain guides for New York business owners: what a website costs, builders vs custom sites, Google reviews, Google Business Profile and AI search.',
      path: '/guides/',
      schema: [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', name: "Guides — Elan's Tech World", url: `${SITE.origin}/guides/`, mainEntity: { '@type': 'ItemList', itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.origin}/guides/${g.slug}/`, name: g.h1 })) } },
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides/' }]),
      ],
    },
    active: '',
    body,
  });
}

export function guidePage(g) {
  const url = `${SITE.origin}/guides/${g.slug}/`;
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.description, url, mainEntityOfPage: url,
      datePublished: UPDATED, dateModified: UPDATED, inLanguage: 'en-US',
      image: `${SITE.origin}/assets/images/og-image.jpg`,
      author: { '@type': 'Person', '@id': personId, name: SITE.founder, jobTitle: 'Founder', worksFor: { '@id': businessId }, url: `${SITE.origin}/whyus/` },
      publisher: { '@id': businessId },
    },
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides/' }, { name: g.menu, path: `/guides/${g.slug}/` }]),
  ];
  const id = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const body = `
${pageHero({
    size: 'h-xl',
    cls: 'page-hero--tight',
    crumbs: [['/guides/', 'Guides'], [null, g.menu]],
    title: g.h1,
    lede: `By ${esc(SITE.founder)}, founder of Elan's Tech World · Updated December 20, 2026`,
  })}

<article class="sec sec--sheet t-paper guide">
  <div class="wrap guide__in">
    <aside class="guide__side">
      <nav aria-label="In this guide"><p class="kicker">In this guide</p><ol>${g.sections.map(([t]) => `<li><a href="#${id(t)}">${esc(t)}</a></li>`).join('')}</ol></nav>
      <div class="guide__cta"><p class="h-s">Want this done for you?</p><p>Thirty minutes on the phone, then a fixed quote.</p><a class="btn btn--sun" href="/contact/">Book a free call</a><a href="tel:${SITE.tel}">${SITE.phone}</a></div>
    </aside>
    <div class="guide__body">
      <div class="answer"><p class="kicker kicker--plain">The short answer</p><p data-rv="light">${esc(g.answer)}</p></div>
      ${g.sections.map(([t, ps]) => `<section id="${id(t)}"><h2 class="h-l">${esc(t)}</h2>${ps.length === 1 ? `<p>${esc(ps[0])}</p>` : `<ul>${ps.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`}</section>`).join('\n      ')}
      <section class="guide__next"><h2 class="h-m">Read next</h2><ul>${g.links.map(([h, t]) => `<li><a class="link-arrow" href="${h}">${esc(t)}</a></li>`).join('')}</ul></section>
    </div>
  </div>
</article>`;
  return page({ meta: { title: `${g.title} | Elan's Tech World`, description: g.description, path: `/guides/${g.slug}/`, schema, type: 'article' }, active: '', body });
}

// llms-full.txt: every guide and trade page as plain text, for assistants that read one file.
export const llmsFull = () => `# ${SITE.name} — full text

> ${SITE.name} (ETW) is a web design and marketing studio in Rego Park, Queens, New York City. Phone ${SITE.phone}. ${SITE.origin}/

## Who we build for

${INDUSTRIES.map(x => `### ${x.h1}\n${SITE.origin}/industries/${x.slug}/\n\n${x.lede}\n\n${x.points.map(([t, d]) => `- ${t}: ${d}`).join('\n')}\n\n${x.faqs.map(f => `Q: ${f.q}\nA: ${f.a}`).join('\n\n')}`).join('\n\n')}

## Where we work

${AREAS.map(a => `### ${a.h1}\n${SITE.origin}/areas/${a.slug}/\n\n${a.lede}\n\n${a.groups.map(([place, slugs]) => `- ${place}: ${slugs.map(bySlug).filter(Boolean).map(p => `${p.name} (${p.type})`).join(', ')}`).join('\n')}`).join('\n\n')}

## Guides

${GUIDES.map(g => `### ${g.h1}\n${SITE.origin}/guides/${g.slug}/\n\nShort answer: ${g.answer}\n\n${g.sections.map(([t, ps]) => `#### ${t}\n${ps.map(x => `- ${x}`).join('\n')}`).join('\n\n')}`).join('\n\n')}
`;
