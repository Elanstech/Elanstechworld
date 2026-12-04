import fs from 'node:fs';
import path from 'node:path';
import { esc } from './layout.mjs';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

export const host = url => {
  try { return new URL(url).host.replace(/^www\./, ''); } catch { return ''; }
};

// Reads the real pixel size of a webp so every <img> gets width/height (no layout shift).
const sizeCache = new Map();
export function webpSize(rel) {
  if (sizeCache.has(rel)) return sizeCache.get(rel);
  const file = path.join(ROOT, rel);
  let out = null;
  try {
    const b = fs.readFileSync(file);
    const fourcc = b.toString('ascii', 12, 16);
    if (fourcc === 'VP8X') out = { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
    else if (fourcc === 'VP8 ') out = { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
    else if (fourcc === 'VP8L') { const n = b.readUInt32LE(21); out = { w: (n & 0x3fff) + 1, h: ((n >> 14) & 0x3fff) + 1 }; }
  } catch { /* missing image */ }
  sizeCache.set(rel, out);
  return out;
}

export const hasShot = (slug, file) => fs.existsSync(path.join(ROOT, 'assets/work', slug, `${file}.webp`));

// Every capture is saved twice: <file>.webp (retina) and <file>-<css width>.webp.
// Laptop shots are -1440, iPhone Duo inner screen -669, Duo cover screen -466, Google profile -408 (older phone shots: -390).
const SMALL = ['1440', '669', '466', '408', '390'];
export function shotImg(p, file, { sizes = '100vw', alt = '', lazy = true, cls = '' } = {}) {
  const base = `/assets/work/${p.slug}/${file}`;
  const big = `${base}.webp`;
  const suffix = SMALL.find(s => fs.existsSync(path.join(ROOT, `${base.slice(1)}-${s}.webp`)));
  const small = suffix ? `${base}-${suffix}.webp` : big;
  const dim = webpSize(small.slice(1)) || { w: 1440, h: 940 };
  const bigW = webpSize(big.slice(1))?.w || dim.w * 2;
  const srcset = small === big ? '' : ` srcset="${small} ${dim.w}w, ${big} ${bigW}w" sizes="${sizes}"`;
  return `<img${cls ? ` class="${cls}"` : ''} src="${small}"${srcset} width="${dim.w}" height="${dim.h}" alt="${esc(alt)}"${lazy ? ' loading="lazy" decoding="async"' : ' decoding="async"'}>`;
}

// Apple device frames (assets/devices/). The frame is a transparent-screen PNG→WebP laid over the capture;
// the screen's position inside each frame is set in css/site.css (.dev--*).
const FRAMES = {
  macbook: { file: 'macbook-pro-black', w: 2400, h: 1454, small: 1200 },   // MacBook Pro with PROLED XDR display, 16-inch, Space Black
  duoOpen: { file: 'iphone-duo-open-night', w: 1000, h: 1396, small: 500 }, // iPhone Duo, unfolded
  duo: { file: 'iphone-duo-night', w: 800, h: 1117, small: 400 },           // iPhone Duo, closed (cover screen)
  iphone: { file: 'iphone-18-pro-max-silver', w: 800, h: 1658, small: 400 }, // iPhone 18 Pro Max
  ipad: { file: 'ipad-pro-13-black', w: 2000, h: 1532, small: 1000 },        // iPad Pro (M5) 13-inch, Space Black, landscape
};
const KEBAB = { macbook: 'macbook', duoOpen: 'duo-open', duo: 'duo', iphone: 'iphone', ipad: 'ipad' };

export function device(kind, inner, { cls = '', sizes = '50vw', lazy = true } = {}) {
  const f = FRAMES[kind];
  const src = `/assets/devices/${f.file}`;
  return `<span class="dev dev--${KEBAB[kind]}${cls ? ` ${cls}` : ''}"><span class="dev__screen">${inner}</span><img class="dev__frame" src="${src}-${f.small}.webp" srcset="${src}-${f.small}.webp ${f.small}w, ${src}.webp ${f.w}w" sizes="${sizes}" width="${f.w}" height="${f.h}" alt="" aria-hidden="true"${lazy ? ' loading="lazy"' : ''} decoding="async"></span>`;
}

// ── Real device UI around a screenshot ──
// macOS menu bar + Safari window (copied from Elan's own MacBook, dark mode), iPadOS Safari, and the iOS status bar.
// Sizes are in cqw (percent of the screen's width), so they scale with the device.
export const fullHost = url => { try { return new URL(url).host; } catch { return ''; } };
const svg = (vb, body, cls) => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
// status glyphs, drawn to Apple's status-bar proportions (signal 19×12, Wi-Fi 17×12, battery 27×13)
export const GLYPH = {
  cell: svg('0 0 19.2 12.2', '<rect y="7.7" width="3.2" height="4.5" rx="1"/><rect x="5.3" y="5.4" width="3.2" height="6.8" rx="1"/><rect x="10.6" y="2.9" width="3.2" height="9.3" rx="1"/><rect x="15.9" y=".4" width="3.2" height="11.8" rx="1"/>', 'g g-cell'),
  wifi: svg('0 0 17.1 12.3', '<path stroke="currentColor" stroke-width=".7" stroke-linejoin="round" d="M5.79 9.34A3.9 3.9 0 0 1 11.31 9.34L8.55 12.1ZM2.89 6.44A8.0 8.0 0 0 1 14.21 6.44L12.30 8.35A5.3 5.3 0 0 0 4.80 8.35ZM0.14 3.69A11.9 11.9 0 0 1 16.96 3.69L15.20 5.45A9.4 9.4 0 0 0 1.90 5.45Z"/>', 'g g-wifi'),
  batt: svg('0 0 27.3 13', '<rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".38"/><path d="M25.8 4.3v4.4a2.4 2.4 0 0 0 0-4.4Z" opacity=".42"/><rect x="2" y="2" width="21" height="9" rx="2.5"/>', 'g g-batt'),
  cc: svg('0 0 16 13', '<rect x=".75" y=".75" width="14.5" height="5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12.7" cy="3.25" r="1.6"/><rect x=".75" y="7.25" width="14.5" height="5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="3.3" cy="9.75" r="1.6"/>', 'g g-cc'),
};
// Safari toolbar icons (line icons, 20×20)
const ic = body => svg('0 0 20 20', body, 'i');
const ICON = {
  sidebar: ic('<rect x="2.5" y="4" width="15" height="12" rx="2.6"/><path d="M8 4v12M4.6 7h1.5M4.6 9.6h1.5"/>'),
  chev: ic('<path d="M7 8.5l3 3 3-3"/>'),
  back: ic('<path d="M12 4.5 6.5 10l5.5 5.5"/>'),
  fwd: ic('<path d="M8 4.5l5.5 5.5L8 15.5"/>'),
  lines: ic('<path d="M4.5 6.5h11M4.5 10h11M4.5 13.5h7"/>'),
  reload: ic('<path d="M15.3 10.6A5.4 5.4 0 1 1 13.6 6"/><path d="M14.3 2.9v3.6h-3.6"/>'),
  down: ic('<circle cx="10" cy="10" r="7.2"/><path d="M10 6.2v7.2M7.2 10.7 10 13.5l2.8-2.8"/>'),
  share: ic('<path d="M10 2.6v9.6M7 5.4l3-2.9 3 2.9"/><path d="M7.2 8H5.6a1 1 0 0 0-1 1v7.4a1 1 0 0 0 1 1h8.8a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-1.6"/>'),
  plus: ic('<path d="M10 4.4v11.2M4.4 10h11.2"/>'),
  tabs: ic('<rect x="3" y="6.3" width="10.4" height="10.4" rx="2.2"/><path d="M6.6 3.4h8a2.2 2.2 0 0 1 2.2 2.2v8"/>'),
};
const toolbar = (host, lights) => `<span class="os__bar">${lights ? '<span class="os__lights"><i></i><i></i><i></i></span>' : ''}<span class="os__pill">${ICON.sidebar}${ICON.chev}</span><span class="os__pill">${ICON.back}<i class="os__sep"></i>${ICON.fwd}</span><span class="os__url">${ICON.lines}<span class="os__domain">${esc(host)}</span>${ICON.reload}</span><span class="os__pill os__pill--end">${lights ? ICON.down : ''}${ICON.share}${ICON.plus}${ICON.tabs}</span></span>`;

export const macScreen = (page, host) => `<span class="os os--mac"><span class="os__menubar"><span class="os__menu"><b>Safari</b><span>File</span><span>Edit</span><span>View</span><span>History</span><span>Bookmarks</span><span>Window</span><span>Help</span></span><span class="os__tray">${GLYPH.wifi}${GLYPH.batt}${GLYPH.cc}<span>Fri Dec 4</span><span>9:41 AM</span></span></span><span class="os__win">${toolbar(host, true)}<span class="os__page">${page}</span></span></span>`;

export const ipadScreen = (page, host) => `<span class="os os--ipad"><span class="os__sb"><b>9:41&#8195;Fri Dec 4</b><span class="os__sbr">${GLYPH.wifi}<b>100%</b>${GLYPH.batt}</span></span>${toolbar(host, false)}<span class="os__page">${page}</span></span>`;

// A phone in Safari, scrolled: status bar tinted with the page's top color, the address bar collapsed to a pill.
export const phoneScreen = (page, host, { bar = '#ffffff', ink = '#000000' } = {}) => `<span class="os os--phone" style="--bar:${bar};--bar-ink:${ink}"><span class="os__sb"><b>9:41</b><span class="os__sbr">${GLYPH.cell}${GLYPH.wifi}${GLYPH.batt}</span></span><span class="os__page">${page}</span><span class="os__mini">${esc(host.replace(/^www\./, ''))}</span></span>`;

// The line-up used across the site: the client's site on a MacBook Pro, with the iPhone Duo unfolded on the right
// and (when trio) folded on the left. `scale` is roughly how wide the whole line-up renders, as a CSS length for `sizes`.
export function stage(p, { lazy = true, trio = true, scale = '92vw', cls = '' } = {}) {
  const frac = (n, d) => `calc(${scale} * ${n} / ${d})`;
  const open = hasShot(p.slug, 'duo');
  const cover = trio && hasShot(p.slug, (p.mobile || [])[0] || 'cover') ? (p.mobile || [])[0] || 'cover' : null;
  return `<span class="stage${open ? '' : ' stage--solo'}${cover && open ? ' stage--trio' : ''}${cls ? ` ${cls}` : ''}">
          ${device('macbook', macScreen(shotImg(p, 'hero', { sizes: frac(2, 3), alt: `${p.name} website on a MacBook Pro, designed and built by Elan's Tech World`, lazy }), fullHost(p.liveUrl || p.browseUrl)), { sizes: frac(4, 5), lazy })}
          ${open ? device('duoOpen', shotImg(p, 'duo', { sizes: frac(1, 5), alt: `${p.name} website on an iPhone Duo`, lazy }), { sizes: frac(1, 4), lazy }) : ''}
          ${cover && open ? device('duo', shotImg(p, cover, { sizes: frac(1, 6), alt: `${p.name} website on the iPhone Duo cover screen`, lazy }), { sizes: frac(1, 6), lazy }) : ''}
        </span>`;
}
