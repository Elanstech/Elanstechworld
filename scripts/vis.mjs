// One picture of real work for each service: used in the home page's service viewer and on each service page.
import { DATA, esc } from './layout.mjs';
import { device, shotImg, fullHost } from './media.mjs';

const SERIF = /prata|fraunces|newsreader|cormorant|playfair|garamond|serif/i;
const img = (src, alt, cls = '', w = '', h = '') => `<img${cls ? ` class="${cls}"` : ''} src="${src}" alt="${esc(alt)}"${w ? ` width="${w}" height="${h}"` : ''} loading="lazy" decoding="async">`;

export const DARK_VIS = new Set(['social-media', 'video-production', 'property-management-systems']);

export function serviceVis(slug, showroom = []) {
  const { allProjects } = DATA;
  const bySlug = s => allProjects.find(p => p.slug === s);
  const winOf = s => { const p = bySlug(s); return p ? `<span class="bx-win"><span class="bx-win__bar"><i></i><i></i><i></i><span>${esc(fullHost(p.liveUrl || p.browseUrl))}</span></span>${img(`/assets/work/${s}/sr-mac-1200.webp`, `${p.name} website`, '', 1200, 717)}</span>` : ''; };
  const lauras = bySlug('lauras-beauty-touch');
  const sheets = (showroom.length ? showroom : allProjects.slice(0, 6)).map(p => {
    const hexes = p.palette.map(c => c.hex);
    return `<span class="bx-sheet"><span class="bx-sheet__plate${p.logoDark ? ' is-dark' : ''}">${img(`/assets/work/${p.slug}/logo-320.webp`, `${p.name} logo`)}</span><span class="bx-sheet__side"><span class="bx-sheet__t"><b class="${SERIF.test(p.fonts[0]) ? 'is-serif' : ''}">Aa</b><span>${esc(p.fonts[0])}</span></span><span class="bx-sheet__sw">${hexes.slice(0, 4).map(h => `<i style="background:${h}"></i>`).join('')}</span><span class="bx-sheet__n">${esc(p.name)}</span></span></span>`;
  }).join('');
  const VIS = {
    'web-design': `<span class="bx-web">${['lauras-beauty-touch', 'evia-aesthetics', 'park-city-34'].map(winOf).join('')}</span><span class="bx__chip">Websites from $2,000</span>`,
    seo: `<span class="bx-seo"><span class="bx-seo__q"><i></i>eviaesthetics</span><span class="bx-seo__card">${img('/assets/work/evia-aesthetics/social-google-search.webp', 'Eviaesthetics on Google search, with sitelinks', '', 1010, 785)}</span></span>`,
    'google-business-profile': `<span class="bx-gbp"><span class="bx-gbp__map" aria-hidden="true"><i></i></span><span class="bx-gbp__phone">${lauras ? device('iphone', shotImg(lauras, 'gbp', { sizes: '230px', alt: "Laura's Beauty Touch Google Business Profile" }), { sizes: '240px' }) : ''}</span></span>`,
    'social-media': `<span class="bx-ig"><span class="bx-ig__card">${img('/assets/work/evia-aesthetics/social-instagram.webp', "Eviaesthetics Instagram, filmed and run by Elan's Tech World", '', 1600, 1087)}</span></span><span class="bx__chip bx__chip--dark">@eviaesthetics</span>`,
    'video-production': `<span class="bx-film"><span class="bx-film__frames">${img('/assets/services/film-alpha.webp', 'Film still: Alpha Vital Elite IV infusion room', '', 900, 377)}${img('/assets/services/film-park.webp', 'Drone still: Park City 3 & 4 pool', '', 900, 377)}</span><span class="bx-film__ui" aria-hidden="true"><span class="bx-film__rec"><i></i>REC</span><span class="bx-film__tc">00:00:12:08</span><span class="bx-film__play"></span><span class="bx-film__bar"><i></i></span></span></span>`,
    branding: `<span class="bx-brand">${sheets}</span>`,
    print: `<span class="bx-photo">${img('/assets/work/alpha-vital-elite-iv/photo-banner.webp', 'Roll-up banner designed and printed for Alpha Vital Elite IV', '', 1400, 934)}</span><span class="bx__chip">Roll-up banner · Alpha Vital Elite IV</span>`,
    signage: `<span class="bx-photo">${img('/assets/work/alpha-vital-elite-iv/photo-sign.webp', 'Circle logo sign for Alpha Vital Elite IV', '', 1600, 1067)}<span class="bx-photo__inset">${img('/assets/work/alpha-vital-elite-iv/photo-qr-stand.webp', 'QR review stand for Alpha Vital Elite IV', '', 1600, 1066)}</span></span><span class="bx__chip">Circle sign + QR stand</span>`,
    'property-management-systems': `<span class="bx-pm" aria-hidden="true"><span class="bx-pm__side"><i class="is-on"></i><i></i><i></i><i></i></span><span class="bx-pm__main"><span class="bx-pm__h">Resident portal</span><span class="bx-pm__row"><b>Rent</b><em class="ok">Paid</em></span><span class="bx-pm__row"><b>Maintenance request</b><em class="go">Scheduled</em></span><span class="bx-pm__row"><b>Lease renewal</b><em class="ok">Signed</em></span><span class="bx-pm__row"><b>New resident onboarding</b><em class="new">Step 3 of 4</em></span></span></span>`,
  };
  return VIS[slug] || '';
}
