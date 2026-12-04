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
  iphoneOrange: { file: 'iphone-17-pro-max-orange', w: 800, h: 1658, small: 400 }, // iPhone 17 Pro Max, Cosmic Orange
  ipad: { file: 'ipad-pro-13-black', w: 2000, h: 1532, small: 1000 },        // iPad Pro (M5) 13-inch, Space Black, landscape
};
const KEBAB = { macbook: 'macbook', duoOpen: 'duo-open', duo: 'duo', iphone: 'iphone', iphoneOrange: 'iphone', ipad: 'ipad' };

export function device(kind, inner, { cls = '', sizes = '50vw', lazy = true } = {}) {
  const f = FRAMES[kind];
  const src = `/assets/devices/${f.file}`;
  return `<span class="dev dev--${KEBAB[kind]}${cls ? ` ${cls}` : ''}"><span class="dev__screen">${inner}</span><img class="dev__frame" src="${src}-${f.small}.webp" srcset="${src}-${f.small}.webp ${f.small}w, ${src}.webp ${f.w}w" sizes="${sizes}" width="${f.w}" height="${f.h}" alt="" aria-hidden="true"${lazy ? ' loading="lazy"' : ''} decoding="async"></span>`;
}

// The line-up used across the site: the client's site on a MacBook Pro, with the iPhone Duo unfolded on the right
// and (when trio) folded on the left. `scale` is roughly how wide the whole line-up renders, as a CSS length for `sizes`.
export function stage(p, { lazy = true, trio = true, scale = '92vw', cls = '' } = {}) {
  const frac = (n, d) => `calc(${scale} * ${n} / ${d})`;
  const open = hasShot(p.slug, 'duo');
  const cover = trio && hasShot(p.slug, (p.mobile || [])[0] || 'cover') ? (p.mobile || [])[0] || 'cover' : null;
  return `<span class="stage${open ? '' : ' stage--solo'}${cover && open ? ' stage--trio' : ''}${cls ? ` ${cls}` : ''}">
          ${device('macbook', shotImg(p, 'hero', { sizes: frac(2, 3), alt: `${p.name} website on a MacBook Pro, designed and built by Elan's Tech World`, lazy }), { sizes: frac(4, 5), lazy })}
          ${open ? device('duoOpen', shotImg(p, 'duo', { sizes: frac(1, 5), alt: `${p.name} website on an iPhone Duo`, lazy }), { sizes: frac(1, 4), lazy }) : ''}
          ${cover && open ? device('duo', shotImg(p, cover, { sizes: frac(1, 6), alt: `${p.name} website on the iPhone Duo cover screen`, lazy }), { sizes: frac(1, 6), lazy }) : ''}
        </span>`;
}
