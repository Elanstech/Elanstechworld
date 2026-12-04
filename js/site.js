/* Elan's Tech World — site behaviour. Works without GSAP/Lenis; they only add the scroll effects. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ── Header: compact on scroll, hide on the way down, reading-progress line ── */
  const header = $('.site-header');
  let lastY = scrollY;
  const onScroll = () => {
    if (!header) return;
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    if (y > 420 && y > lastY + 4) header.classList.add('is-hidden');
    else if (y < lastY - 4 || y < 420) header.classList.remove('is-hidden');
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    header.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : 0);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Services mega menu ── */
  const mega = $('#megaMenu');
  const megaBtn = $('.nav__toggle');
  const megaLi = $('.nav__mega');
  let megaTimer = 0;
  const setMega = open => {
    if (!mega || !megaBtn) return;
    if (open === !mega.hidden) return;
    megaBtn.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
    if (open) {
      mega.hidden = false;
      if (window.gsap && !reduced) {
        gsap.fromTo(mega, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .55, ease: 'expo.out' });
        gsap.fromTo($$('.mega__col li, .mega__group, .mega__feature', mega), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .025, delay: .05 });
      }
    } else if (window.gsap && !reduced) {
      gsap.to(mega, { clipPath: 'inset(0 0 100% 0)', duration: .35, ease: 'power2.in', onComplete: () => { mega.hidden = true; } });
    } else mega.hidden = true;
  };
  megaBtn?.addEventListener('click', () => setMega(mega.hidden));
  if (fine && megaLi && mega) {
    const enter = () => { clearTimeout(megaTimer); megaTimer = setTimeout(() => setMega(true), 120); };
    const leave = () => { clearTimeout(megaTimer); megaTimer = setTimeout(() => setMega(false), 220); };
    megaLi.addEventListener('pointerenter', enter);
    megaLi.addEventListener('pointerleave', leave);
    mega.addEventListener('pointerenter', () => clearTimeout(megaTimer));
    mega.addEventListener('pointerleave', leave);
  }
  mega?.addEventListener('focusout', e => { if (!mega.contains(e.relatedTarget) && e.relatedTarget !== megaBtn) setMega(false); });

  /* ── Mobile menu ── */
  const menuBtn = $('.menu-btn');
  const mobileNav = $('#mobileNav');
  const setMenu = open => {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.hidden = !open;
    header.classList.toggle('is-open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    window.__lenis?.[open ? 'stop' : 'start']();
    if (open && window.gsap && !reduced) gsap.fromTo($$('.mobile-nav__main li, .mobile-nav__services > div, .mobile-nav__contact', mobileNav), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .045 });
  };
  menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  mobileNav?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); setMega(false); } });

  /* ── Hero: type out a rotating word ── */
  $$('.rot').forEach(rot => {
    const words = JSON.parse(rot.dataset.words || '[]');
    const out = $('.rot__word', rot);
    if (words.length < 2 || reduced) return;
    let w = 0;
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    (async () => {
      await sleep(2600);
      for (;;) {
        const cur = words[w];
        for (let i = cur.length; i >= 0; i--) { out.textContent = cur.slice(0, i); await sleep(38); }
        w = (w + 1) % words.length;
        const next = words[w];
        await sleep(160);
        for (let i = 1; i <= next.length; i++) { out.textContent = next.slice(0, i); await sleep(70); }
        await sleep(2300);
      }
    })();
  });

  /* ── Split text helpers for reveals ── */
  const split = (el, mode) => {
    if (el.dataset.split) return $$('.rv-i', el);
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    const holder = document.createElement('span');
    holder.setAttribute('aria-hidden', 'true');
    const words = text.split(' ');
    words.forEach((word, wi) => {
      const w = document.createElement('span');
      w.className = 'rv-w';
      if (mode === 'chars') {
        [...word].forEach(ch => { const c = document.createElement('span'); c.className = 'rv-i'; c.textContent = ch; w.append(c); });
      } else {
        const i = document.createElement('span'); i.className = 'rv-i'; i.textContent = word; w.append(i);
      }
      holder.append(w);
      if (wi < words.length - 1) holder.append(' ');
    });
    el.append(holder);
    el.dataset.split = '1';
    return $$('.rv-i', el);
  };

  /* ── Smooth scroll + every scroll-linked animation (only if the libraries loaded) ── */
  function initMotion() {
    const { gsap, ScrollTrigger, Lenis } = window;
    if (!gsap || !ScrollTrigger || reduced) { document.documentElement.classList.remove('motion'); return; }
    window.__motionOK = true;
    gsap.registerPlugin(ScrollTrigger);

    if (Lenis) {
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        const el = id === '#top' ? document.body : $(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: id === '#top' ? 0 : -100 });
      }));
    }

    // Headings: words (or letters) rise out of a mask.
    $$('[data-reveal="lines"], [data-reveal="chars"]').forEach(el => {
      const mode = el.dataset.reveal;
      const parts = split(el, mode);
      gsap.set(el, { opacity: 1 });
      gsap.from(parts, {
        yPercent: 115, rotate: mode === 'chars' ? 6 : 2, duration: mode === 'chars' ? 1.1 : 1, ease: 'expo.out', stagger: mode === 'chars' ? 0.028 : 0.05,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
    // Blocks fade up.
    $$('[data-reveal=""]').forEach(el => gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    // Groups stagger in.
    $$('[data-reveal="stagger"]').forEach(el => {
      gsap.fromTo(el.children, { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
    });
    // Process: the line draws across, numbers pop.
    $$('[data-reveal="steps"]').forEach(el => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
      tl.fromTo(el.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .9, ease: 'expo.out', stagger: .12 })
        .from($$('.steps__n', el), { scale: 0, rotate: -90, duration: .7, ease: 'back.out(2)', stagger: .12 }, '<.1');
    });

    // Images unveil like a page being turned.
    gsap.utils.toArray('.shot .device, .cs-photos figure, .cs-logo__plate').forEach(el => {
      gsap.fromTo(el, { clipPath: 'inset(14% 10% 14% 10% round 26px)', scale: .96 }, { clipPath: 'inset(0% 0% 0% 0% round 26px)', scale: 1, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    const mm = gsap.matchMedia();

    // Live-build window: tilted back in 3D, flattens as it scrolls into view.
    const lb = $('#liveBuild');
    if (lb) {
      mm.add({ wide: '(min-width: 861px)', narrow: '(max-width: 860px)' }, ctx => {
        const tilt = ctx.conditions.wide ? 16 : 7;
        gsap.fromTo(lb, { rotateX: tilt, scale: ctx.conditions.wide ? 0.92 : 0.97 }, {
          rotateX: 0, scale: 1, ease: 'none',
          scrollTrigger: { trigger: '.lb-stage', start: 'top 92%', end: 'top 18%', scrub: 0.7 },
        });
      });
    }

    // Hero copy drifts apart as you scroll away — a little depth.
    if ($('.hero__title')) {
      gsap.to('.hero__title', { yPercent: -14, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '45% top', scrub: true } });
      gsap.to('.seal', { rotate: 120, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    // Device line-ups: the MacBook settles first, then the iPhones step in front of it.
    $$('.stage').forEach(st => {
      const mac = $('.dev--macbook', st), phones = $$('.dev--duo-open, .dev--duo', st);
      const tl = gsap.timeline({ scrollTrigger: { trigger: st, start: 'top 90%', once: true } });
      tl.from(mac, { y: 46, opacity: 0, scale: .97, duration: 1.2, ease: 'expo.out' });
      if (phones.length) tl.from(phones, { y: 70, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .12 }, '<.18');
    });

    // Phones and devices drift a little against the scroll.
    $$('.cs-phones__row .phone:nth-child(2), .cs-phones__row--duo .dev--duo, .cs-gbp__phone').forEach(el => {
      gsap.fromTo(el, { y: 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Footer wordmark: letters rise one by one.
    const word = $$('.site-footer__word span');
    if (word.length) gsap.from(word, { yPercent: 100, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .035, scrollTrigger: { trigger: '.site-footer__word', start: 'top 96%', once: true } });

    // Buttons lean toward the cursor.
    if (fine) $$('.btn--sun, .btn--line').forEach(btn => {
      const x = gsap.quickTo(btn, 'x', { duration: .5, ease: 'power3' });
      const y = gsap.quickTo(btn, 'y', { duration: .5, ease: 'power3' });
      btn.addEventListener('pointermove', e => { const r = btn.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .18); y((e.clientY - r.top - r.height / 2) * .28); });
      btn.addEventListener('pointerleave', () => { x(0); y(0); });
    });

    addEventListener('load', () => ScrollTrigger.refresh());
  }
  initMotion();

  /* ── Live build: types each client's real brand tokens, then reveals their site ── */
  const lbRoot = $('#liveBuild');
  const lbData = $('#lbData');
  if (lbRoot && lbData) {
    const sites = JSON.parse(lbData.textContent);
    const code = $('#lbCode');
    const pre = code.parentElement;
    const urlEl = $('#lbUrl');
    const link = $('#lbLink');
    const tabs = $$('.lb__tab', lbRoot);
    const status = $('.lb__status-t', lbRoot);
    let imgOn = $('#lbImgA');
    let imgIn = $('#lbImgB');
    const scan = $('.lb__scan', lbRoot);
    let idx = 0, run = 0, visible = true, paused = false, holdTimer = 0;

    const pad = (s, n) => s + ' '.repeat(Math.max(1, n - s.length));
    const program = s => {
      const w = Math.max(...s.palette.map(p => p.v.length), 9) + 2;
      const ops = [
        ['c', `/* ${s.domain} */`], ['nl'],
        ['c', `/* ${s.where} */`], ['nl'], ['nl'],
        ['s', ':root'], ['p', ' {'], ['nl'],
      ];
      s.palette.forEach(p => { ops.push(['p', '  '], ['v', pad(p.v + ':', w)], ['sw', p.hex], ['n', p.hex], ['p', ';'], ['nl']); });
      ops.push(['p', '  '], ['v', pad('--display:', w)], ['k', `"${s.display}"`], ['p', ';'], ['nl']);
      if (s.body !== s.display) ops.push(['p', '  '], ['v', pad('--text:', w)], ['k', `"${s.body}"`], ['p', ';'], ['nl']);
      if (s.accent) ops.push(['p', '  '], ['v', pad('--accent:', w)], ['k', `"${s.accent}"`], ['p', ';'], ['nl']);
      ops.push(['p', '}'], ['nl'], ['nl']);
      ops.push(['s', 'h1'], ['p', ' {'], ['nl'], ['p', '  font-family: '], ['v', 'var(--display)'], ['p', ';'], ['nl']);
      ops.push(['p', '  color: '], ['v', `var(${s.palette[1]?.v || s.palette[0].v})`], ['p', ';'], ['nl'], ['p', '}']);
      return ops;
    };

    const caret = document.createElement('span');
    caret.className = 'caret';

    function renderInstant(ops) {
      code.textContent = '';
      for (const [cls, text] of ops) {
        if (cls === 'nl') code.append('\n');
        else if (cls === 'sw') { const sw = document.createElement('span'); sw.className = 'sw'; sw.style.background = text; code.append(sw); }
        else { const sp = document.createElement('span'); sp.className = cls; sp.textContent = text; code.append(sp); }
      }
      code.append(caret);
    }

    function typeUrl(domain, myRun) {
      urlEl.textContent = '';
      let i = 0;
      const step = () => {
        if (myRun !== run) return;
        urlEl.textContent = domain.slice(0, ++i);
        if (i < domain.length) setTimeout(step, 22);
      };
      step();
    }

    function reveal(s, myRun, first) {
      if (myRun !== run) return;
      lbRoot.classList.add('is-done');
      status.textContent = 'live';
      lbRoot.classList.remove('is-building');
      link.href = `/portfolio/${s.slug}/`;
      link.setAttribute('aria-label', `${s.name} case study`);
      const done = () => {
        if (myRun !== run) return;
        imgOn.classList.remove('is-on');
        imgIn.classList.remove('is-in');
        imgIn.classList.add('is-on');
        [imgOn, imgIn] = [imgIn, imgOn];
        scheduleNext(myRun);
      };
      if (first) { scan.classList.remove('is-run'); void scan.offsetWidth; scan.classList.add('is-run'); scheduleNext(myRun); return; }
      imgIn.alt = `${s.name} website`;
      const go = () => {
        if (myRun !== run) return;
        if (reduced) return done();
        imgIn.classList.add('is-in');
        scan.classList.remove('is-run'); void scan.offsetWidth; scan.classList.add('is-run');
        setTimeout(done, 1080);
      };
      imgIn.srcset = `${s.img} 1440w, ${s.img2x} 2880w`;
      imgIn.src = s.img;
      if (imgIn.complete && imgIn.naturalWidth > 1) go(); else imgIn.onload = go;
    }

    function scheduleNext(myRun) {
      clearTimeout(holdTimer);
      if (reduced) return;
      const hold = 3600;
      const tab = tabs[idx];
      tab.style.setProperty('--p', 0);
      const t0 = performance.now();
      const bar = () => { if (myRun !== run) return; const k = Math.min(1, (performance.now() - t0) / hold); tab.style.setProperty('--p', k.toFixed(3)); if (k < 1) requestAnimationFrame(bar); };
      requestAnimationFrame(bar);
      holdTimer = setTimeout(() => { if (myRun === run) waitThen(() => play((idx + 1) % sites.length)); }, hold);
    }

    // The first screenshot stays put until the visitor does something (scroll, touch, move the mouse, press a key).
    // Rotating before that would keep repainting the largest thing on the screen while the page is still settling.
    let engaged = false;
    const engage = () => { engaged = true; ['pointerdown', 'pointermove', 'touchstart', 'keydown', 'wheel', 'scroll'].forEach(ev => removeEventListener(ev, engage)); };
    ['pointerdown', 'pointermove', 'touchstart', 'keydown', 'wheel', 'scroll'].forEach(ev => addEventListener(ev, engage, { passive: true }));

    function waitThen(fn) {
      const ready = () => engaged && visible && !paused && !document.hidden;
      if (ready()) return fn();
      const iv = setInterval(() => { if (ready()) { clearInterval(iv); fn(); } }, 300);
    }

    function play(i, first = false) {
      const myRun = ++run;
      idx = i;
      const s = sites[i];
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.style.setProperty('--p', 0); });
      // keep the active tab in view by scrolling the tab strip only (never the page)
      const strip = tabs[i].parentElement;
      const tl = tabs[i].offsetLeft - strip.offsetLeft, tr = tl + tabs[i].offsetWidth;
      if (tl < strip.scrollLeft) strip.scrollLeft = tl - 12; else if (tr > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = tr - strip.clientWidth + 12;
      lbRoot.classList.remove('is-done');
      if (!first) lbRoot.classList.add('is-building');
      status.textContent = 'writing';
      // warm the next screenshot while we type
      const nx = sites[(i + 1) % sites.length];
      const warmNext = () => { new Image().src = nx.img; };
      if (engaged) warmNext(); else { const iv = setInterval(() => { if (engaged) { clearInterval(iv); warmNext(); } }, 300); }
      const ops = program(s);
      if (reduced) { renderInstant(ops); urlEl.textContent = s.domain; return reveal(s, myRun, first); }
      typeUrl(s.domain, myRun);
      code.textContent = '';
      code.append(caret);
      let o = 0, c = 0, cur = null;
      const tick = () => {
        if (myRun !== run) return;
        if (!visible || document.hidden) return requestAnimationFrame(tick);
        let budget = 3 + Math.round(Math.random() * 3);
        while (budget > 0 && o < ops.length) {
          const [cls, text] = ops[o];
          if (cls === 'nl') { caret.before('\n'); o++; cur = null; budget -= 2; continue; }
          if (cls === 'sw') { const sw = document.createElement('span'); sw.className = 'sw'; sw.style.background = text; caret.before(sw); o++; continue; }
          if (!cur) { cur = document.createElement('span'); cur.className = cls; caret.before(cur); c = 0; }
          const n = Math.min(budget, text.length - c);
          cur.textContent += text.slice(c, c + n);
          c += n; budget -= n;
          if (c >= text.length) { o++; cur = null; }
        }
        pre.scrollTop = pre.scrollHeight;
        if (o < ops.length) requestAnimationFrame(tick);
        else setTimeout(() => reveal(s, myRun, first), 260);
      };
      requestAnimationFrame(tick);
    }

    tabs.forEach((t, k) => t.addEventListener('click', () => { clearTimeout(holdTimer); play(k); }));
    lbRoot.addEventListener('pointerenter', () => { paused = true; });
    lbRoot.addEventListener('pointerleave', () => { paused = false; });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.15 }).observe(lbRoot);

    // start once the intro animation has settled
    setTimeout(() => play(0, true), reduced ? 0 : 900);
  }

  /* ── Side-scrolling rails: drag with a mouse, arrow buttons, progress dots ── */
  $$('[data-rail]').forEach(rail => {
    const ctrl = rail.id ? $(`[data-rail-ctrl="${rail.id}"]`) : null;
    const items = [...rail.children].filter(c => c.matches('article, figure'));
    const dots = ctrl ? $$('.wk__dots i', ctrl) : [];
    const prev = ctrl ? $('[data-dir="-1"]', ctrl) : null, next = ctrl ? $('[data-dir="1"]', ctrl) : null;
    const pad = () => (items[0] ? items[0].offsetLeft : 0);   // the rail is the offset parent, so this is its left padding
    const current = () => {
      const x = rail.scrollLeft + pad() + 4;
      let k = 0;
      items.forEach((it, i) => { if (it.offsetLeft <= x) k = i; });
      if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) k = items.length - 1;
      return k;
    };
    const go = i => { const it = items[Math.max(0, Math.min(items.length - 1, i))]; rail.scrollTo({ left: it.offsetLeft - pad(), behavior: reduced ? 'auto' : 'smooth' }); };

    // drag to scroll (mouse only — touch already scrolls natively)
    let down = false, moved = false, startX = 0, startLeft = 0, startAt = 0, lastX = 0;
    rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; startX = lastX = e.clientX; startLeft = rail.scrollLeft; startAt = current(); });
    addEventListener('pointermove', e => {
      if (!down) return;
      lastX = e.clientX;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; rail.classList.add('is-drag'); }
      if (moved) rail.scrollLeft = startLeft - dx;
    });
    const end = () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      const dx = lastX - startX;
      // settle on the tile the drag was heading for, instead of snapping back
      if (items.length) {
        const w = items[0].offsetWidth || 1;
        const steps = Math.abs(dx) > 50 ? Math.max(1, Math.round(Math.abs(dx) / w)) : 0;
        const left = Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, items[Math.max(0, Math.min(items.length - 1, startAt + (dx < 0 ? steps : -steps)))].offsetLeft - pad()));
        rail.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
        setTimeout(() => rail.classList.remove('is-drag'), 520);
      } else setTimeout(() => rail.classList.remove('is-drag'), 0);
    };
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
    rail.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    rail.addEventListener('dragstart', e => e.preventDefault());

    const sync = () => {
      const k = current();
      dots.forEach((d, i) => d.classList.toggle('is-on', i === k));
      if (prev) prev.disabled = rail.scrollLeft < 8;
      if (next) next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8;
      // phones drift a little against the swipe
      if (rail.classList.contains('wk__rail') && !reduced) {
        const mid = rail.scrollLeft + rail.clientWidth / 2;
        items.forEach(it => it.style.setProperty('--px', (((it.offsetLeft + it.offsetWidth / 2) - mid) / rail.clientWidth * 34).toFixed(1)));
      }
    };
    let raf = 0;
    rail.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; sync(); }); }, { passive: true });
    prev?.addEventListener('click', () => go(current() - 1));
    next?.addEventListener('click', () => go(current() + 1));
    rail.addEventListener('keydown', e => {
      if (e.target !== rail || !items.length) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
    });
    addEventListener('resize', sync);
    sync();
  });

  /* ── Logos: the row drifts by itself and loops; hover, touch or drag takes over ── */
  $$('[data-marquee]').forEach(rail => {
    const track = $('.lm__track', rail);
    if (!track || reduced) return;
    const originals = [...track.children];
    originals.forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $$('a', c).forEach(a => { a.tabIndex = -1; }); track.append(c); });
    let hold = 0, visible = false, last = 0, pos = 0;
    const loopAt = () => originals.length ? track.children[originals.length].offsetLeft - originals[0].offsetLeft : 0;
    const pause = ms => { hold = performance.now() + ms; };
    ['pointerdown', 'wheel', 'touchstart', 'focusin'].forEach(ev => rail.addEventListener(ev, () => pause(2600), { passive: true }));
    rail.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') pause(700); }, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '120px' }).observe(rail);
    const tick = t => {
      const dt = Math.min(48, t - (last || t)); last = t;
      const w = loopAt();
      if (visible && w > 0 && !document.hidden) {
        if (t > hold) { pos = (Math.abs(pos - rail.scrollLeft) > 2 ? rail.scrollLeft : pos) + dt * 0.045; }
        else pos = rail.scrollLeft;
        if (pos >= w) pos -= w;
        if (t > hold) rail.scrollLeft = pos;
        else if (rail.scrollLeft >= w) rail.scrollLeft -= w;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  /* ── The house: the roof line draws in and the windows light up, one by one ── */
  $$('[data-house]').forEach(house => {
    const rooms = $$('.room', house);
    const on = () => {
      if (house.classList.contains('is-on')) return;
      // top floor first, with a little randomness so it feels like people switching lamps on
      rooms.forEach((r, i) => { r.style.transitionDelay = `${(0.35 + i * 0.09 + Math.random() * 0.12).toFixed(2)}s`; $$(':scope > *', r).forEach(c => { c.style.transitionDelay = r.style.transitionDelay; }); });
      house.classList.add('is-on');
      setTimeout(() => rooms.forEach(r => { r.style.transitionDelay = ''; $$(':scope > *', r).forEach(c => { c.style.transitionDelay = ''; }); }), 2600);
    };
    if (reduced || !('IntersectionObserver' in window)) return on();
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); on(); } }, { rootMargin: '0px 0px -22% 0px' });
    io.observe(house);
  });

  /* ── Landing pages: the phone call / quote bar steps aside while the form itself is on screen ── */
  const lpBar = $('[data-lp-bar]'), lpQuote = $('#quote');
  if (lpBar && lpQuote && 'IntersectionObserver' in window) {
    new IntersectionObserver(es => lpBar.classList.toggle('is-off', es[0].isIntersecting), { threshold: .2 }).observe(lpQuote);
  }

  /* ── Tracking: no-ops until a Google tag is set in scripts/layout.mjs ── */
  const sent = new Set();
  const track = (name, params = {}) => {
    try {
      if (typeof window.gtag !== 'function') return;
      gtag('event', name, params);
      const sendTo = window.ETW_CONV?.[{ lead_form_submit: 'lead', phone_click: 'call', text_click: 'text', form_start: 'start', work_view: 'work' }[name] || ''];
      if (sendTo && !sent.has(sendTo)) { sent.add(sendTo); gtag('event', 'conversion', { send_to: sendTo }); }   // once per page view
    } catch { /* never let tracking break the page */ }
  };
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href^="tel:"], a[href^="sms:"], a[href^="mailto:"]');
    if (a) track(a.href.startsWith('tel:') ? 'phone_click' : a.href.startsWith('sms:') ? 'text_click' : 'email_click', { page: location.pathname });
  });

  /* ── Quiet counter: an ad landing page's client work came on screen (once per page view) ── */
  const lpWork = $('.lp-work');
  if (lpWork && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { io.disconnect(); track('work_view', { page: location.pathname }); }
    }, { rootMargin: '0px 0px -25% 0px' });
    io.observe(lpWork);
  }

  /* ── Contact + landing-page forms (FormSubmit) ── */
  $$('#contactForm, form[data-lead-form]').forEach(form => {
    const statusEl = $('.form__status', form);
    const btn = $('button[type="submit"]', form);
    const btnLabel = btn.textContent;
    // Quiet counter: the visitor started the form (first real keystroke or choice; once per page view).
    form.addEventListener('input', e => { if (e.isTrusted !== false && e.target?.name !== '_honey') track('form_start', { page: location.pathname }); }, { once: true });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      statusEl.className = 'form__status';
      const required = $$('[required]', form);
      let bad = null;
      required.forEach(f => { const ok = f.value.trim() && f.checkValidity(); f.classList.toggle('is-invalid', !ok); if (!ok && !bad) bad = f; });
      if (bad) { statusEl.textContent = bad.type === 'email' ? 'Please enter a valid email address.' : 'Please fill in the highlighted fields.'; statusEl.classList.add('is-err'); bad.focus(); return; }
      const fd = new FormData(form);
      if (fd.get('_honey')) return;
      const val = k => fd.get(k) || '';
      const payload = {
        name: val('name'), email: val('email'), phone: val('phone'), business: val('business'),
        website: val('website'), budget: val('budget'), needs: fd.getAll('needs').join(', '), message: val('message'),
        page: location.pathname,
        _subject: `${form.dataset.subject || 'New project inquiry'} — ${val('name')}${val('business') ? ` (${val('business')})` : ''}`,
        _template: 'table', _captcha: 'false', ...(val('email') ? { _replyto: val('email') } : {}),
      };
      btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const r = await fetch('https://formsubmit.co/ajax/elan@elanstechworld.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || String(j.success) === 'false') throw new Error(j.message || 'send failed');
        const first = String(payload.name).trim().split(/\s+/)[0];
        statusEl.textContent = `Thanks, ${first} — your message is in. Elan will reply personally, usually the same day.`;
        statusEl.classList.add('is-ok');
        form.classList.add('is-sent');
        track('lead_form_submit', { page: location.pathname });
      } catch {
        statusEl.innerHTML = 'Your message didn\'t send. Please call or text <a href="tel:+19294176819">(929) 417-6819</a> or email <a href="mailto:elan@elanstechworld.com">elan@elanstechworld.com</a>.';
        statusEl.classList.add('is-err');
        btn.disabled = false; btn.textContent = btnLabel;
      }
    });
  });
})();
