/* Elan's Tech World — site behaviour (redesign, Dec 20 2026).
   Every page reads and works without GSAP / Lenis; they only add the scroll scenes.
   The four Google Ads landing pages use js/landing.js, not this file. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ── Header: glass after the first scroll, hides on the way down, reading-progress line ── */
  const header = $('.site-header');
  let lastY = scrollY;
  const onScroll = () => {
    if (!header) return;
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    if (y > 420 && y > lastY + 4) header.classList.add('is-hidden');
    else if (y < lastY - 4 || y < 420) header.classList.remove('is-hidden');
    lastY = y;
    const max = root.scrollHeight - innerHeight;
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
        gsap.fromTo($$('.mega-menu__col li, .mega-menu__group, .mega-menu__feature', mega), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .025, delay: .05 });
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

  /* ── Phone menu ── */
  const menuBtn = $('.menu-btn');
  const mobileNav = $('#mobileNav');
  const setMenu = open => {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.hidden = !open;
    header.classList.toggle('is-open', open);
    root.style.overflow = open ? 'hidden' : '';
    window.__lenis?.[open ? 'stop' : 'start']();
    if (open && window.gsap && !reduced) gsap.fromTo($$('.mobile-nav__main li, .mobile-nav__services > div, .mobile-nav__contact', mobileNav), { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .04 });
  };
  menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  mobileNav?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); setMega(false); } });

  /* ── Hero: the rotating word rolls letter by letter ── */
  $$('.rot').forEach(rot => {
    const words = JSON.parse(rot.dataset.words || '[]');
    const out = $('.rot__word', rot);
    if (words.length < 2 || reduced || !out.animate) return;
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const build = word => { out.textContent = ''; return [...word].map(ch => { const c = document.createElement('span'); c.className = 'rot__c'; const i = document.createElement('span'); i.textContent = ch; c.append(i); out.append(c); return i; }); };
    let w = 0;
    (async () => {
      await sleep(2800);
      for (;;) {
        const cur = build(words[w]);
        await Promise.all(cur.map((el, i) => el.animate([{ transform: 'none' }, { transform: 'translateY(-110%)' }], { duration: 420, delay: i * 28, easing: 'cubic-bezier(.7,0,.8,.2)', fill: 'forwards' }).finished));
        w = (w + 1) % words.length;
        const next = build(words[w]);
        await Promise.all(next.map((el, i) => el.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 620, delay: i * 34, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }).finished));
        out.textContent = words[w];
        await sleep(2300);
      }
    })();
  });

  /* ── Hero wall: the pointer is a flashlight ── */
  const wall = $('.wall');
  if (wall && wall.closest('.hero') && fine && !reduced) {
    const hero = wall.closest('.hero');
    let tx = 62, ty = 38, x = 62, y = 38, raf = 0;
    const tick = () => {
      x += (tx - x) * .09; y += (ty - y) * .09;
      wall.style.setProperty('--mx', `${x.toFixed(2)}%`);
      wall.style.setProperty('--my', `${y.toFixed(2)}%`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .05 ? requestAnimationFrame(tick) : 0;
    };
    hero.addEventListener('pointermove', e => {
      const r = wall.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width * 100; ty = (e.clientY - r.top) / r.height * 100;
      wall.classList.add('is-live');
      if (!raf) raf = requestAnimationFrame(tick);
    });
  }

  /* ── Text splitting for reveals (letters) ── */
  const splitChars = el => {
    if (el.dataset.split) return $$('.w > span', el);
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    const holder = document.createElement('span');
    holder.setAttribute('aria-hidden', 'true');
    text.split(' ').forEach((word, wi, all) => {
      const group = document.createElement('span');
      group.style.cssText = 'display:inline-block;white-space:nowrap';
      [...word].forEach(ch => { const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = ch; w.append(i); group.append(w); });
      holder.append(group);
      if (wi < all.length - 1) holder.append(' ');
    });
    el.append(holder);
    el.dataset.split = '1';
    return $$('.w > span', el);
  };
  const splitLight = el => {
    if (el.dataset.split) return $$('.lw', el);
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = `<span aria-hidden="true">${text.split(' ').map(w => `<span class="lw">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ')}</span>`;
    el.dataset.split = '1';
    return $$('.lw', el);
  };

  /* ── Service viewer (home): the list drives the screen ── */
  const sv = $('[data-sv]');
  if (sv) {
    const items = $$('.sv__item', sv), panes = $$('.sv__pane', sv), count = $('.sv__count b', sv);
    let cur = 0, wasTimer = 0;
    const show = i => {
      if (i === cur || !panes[i]) return;
      clearTimeout(wasTimer);
      panes.forEach(p => p.classList.remove('was-on'));
      panes[cur].classList.remove('is-on'); panes[cur].classList.add('was-on');
      items[cur].classList.remove('is-on');
      const old = panes[cur];
      cur = i;
      panes[i].classList.add('is-on'); items[i].classList.add('is-on');
      if (count) count.textContent = String(i + 1).padStart(2, '0');
      wasTimer = setTimeout(() => old.classList.remove('was-on'), 900);
    };
    let raf = 0;
    const pick = () => {
      raf = 0;
      const r = sv.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const line = innerHeight * (innerWidth >= 960 ? .5 : .74);
      let best = 0, d = Infinity;
      items.forEach((it, i) => { const b = it.getBoundingClientRect(); const dist = Math.abs((b.top + b.bottom) / 2 - line); if (dist < d) { d = dist; best = i; } });
      show(best);
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(pick); }, { passive: true });
    if (fine) items.forEach((it, i) => it.addEventListener('pointerenter', () => show(i)));
    items.forEach((it, i) => $('a', it).addEventListener('focus', () => show(i)));
  }

  /* ── Smooth scroll + every scroll-linked animation (only if the libraries loaded) ── */
  function initMotion() {
    const { gsap, ScrollTrigger, Lenis } = window;
    if (!gsap || !ScrollTrigger || reduced) { root.classList.remove('motion'); return; }
    window.__motionOK = true;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    if (Lenis && fine) {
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
        lenis.scrollTo(el, { offset: id === '#top' ? 0 : -90 });
      }));
    }

    // Headings: each word (or letter) rises out of its own mask.
    $$('[data-rv="words"], [data-rv="chars"]').forEach(el => {
      const chars = el.dataset.rv === 'chars';
      const parts = chars ? splitChars(el) : $$('.w > span', el);
      if (!parts.length) return;
      gsap.fromTo(parts, { y: 0, yPercent: 115, rotate: chars ? 8 : 3 }, {
        y: 0, yPercent: 0, rotate: 0, duration: chars ? 1.15 : 1.05, ease: 'expo.out', stagger: chars ? 0.035 : 0.06,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });
    $$('[data-rv="up"]').forEach(el => gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    $$('[data-rv="stagger"]').forEach(el => gsap.fromTo(el.children, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    $$('[data-rv="clip"]').forEach(el => gsap.to(el, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    // A statement lights up word by word as it crosses the screen.
    $$('[data-rv="light"]').forEach(el => gsap.to(splitLight(el), { opacity: 1, ease: 'none', stagger: .08, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: .5 } }));
    // Pictures drift a little against the scroll.
    $$('[data-parallax]').forEach(el => { const k = parseFloat(el.dataset.parallax) || 40; gsap.fromTo(el, { y: k }, { y: -k, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }); });
    // Real numbers count up once (the real number is already in the HTML).
    $$('[data-count]').forEach(el => {
      const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = o.v.toFixed(dec); }, onComplete: () => { el.textContent = to.toFixed(dec); }, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });

    // Hero: the wall sinks back and the copy lifts as you scroll away.
    if ($('.hero .wall')) {
      gsap.to('.hero .wall', { yPercent: 14, scale: 1.14, opacity: .35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero__in', { yPercent: -10, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
    }

    // The reel opens from a rounded window to the full width of the screen as it arrives.
    const band = $('.band__frame');
    if (band) {
      mm.add('(min-width: 760px)', () => { gsap.fromTo(band, { clipPath: 'inset(0% 4% round 28px)' }, { clipPath: 'inset(0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: band, start: 'top 85%', end: 'top 12%', scrub: .4 } }); });
      gsap.fromTo($('.wall', band), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: true } });
    }

    // Ribbon: scroll faster and the type runs faster and leans.
    const tracks = $$('.ribbon__track');
    if (tracks.length) {
      const rows = $$('.ribbon__row');
      let vel = 0;
      ScrollTrigger.create({ onUpdate: self => { vel = self.getVelocity(); } });
      const skew = rows.map(r => gsap.quickTo(r, 'skewX', { duration: .5, ease: 'power3' }));
      gsap.ticker.add(() => {
        vel *= .9;
        const rate = 1 + Math.min(7, Math.abs(vel) / 320);
        tracks.forEach(t => { const a = t.getAnimations?.()[0]; if (a) a.playbackRate = rate; });
        skew.forEach(s => s(clamp(vel / -260, -9, 9)));
      });
    }

    // One studio: the five vendors are struck out one by one, then the list gives way to "One studio."
    const one = $('.one');
    if (one) {
      const lis = $$('.one__list li', one), list = $('.one__list', one), end = $('.one__end', one), big = $$('.one__big .w > span', one);
      mm.add({ big: '(min-width: 1000px) and (min-height: 620px)', small: '(max-width: 999px), (max-height: 619px)' }, ctx => {
        if (ctx.conditions.big) {
          const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: one, start: 'top top', end: 'bottom bottom', scrub: .5 } });
          lis.forEach((li, i) => {
            tl.fromTo(li, { '--s': 0 }, { '--s': 1, duration: .09 }, .05 + i * .11)
              .fromTo($('span', li), { opacity: 1 }, { opacity: .3, duration: .09 }, .07 + i * .11);
          });
          tl.to(list, { yPercent: -10, autoAlpha: 0, duration: .1 }, .64)
            .fromTo(end, { autoAlpha: 0 }, { autoAlpha: 1, duration: .06 }, .7)
            .fromTo(big, { y: 0, yPercent: 112 }, { y: 0, yPercent: 0, duration: .14, stagger: .04, ease: 'power3.out' }, .7)
            .fromTo($('.one__row', one), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .1, ease: 'power2.out' }, .8)
            .to({}, { duration: .1 });
        } else {
          lis.forEach(li => {
            gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: li, start: 'top 78%', end: 'top 46%', scrub: .4 } })
              .fromTo(li, { '--s': 0 }, { '--s': 1 }, 0)
              .fromTo($('span', li), { opacity: 1 }, { opacity: .3 }, .2);
          });
          gsap.fromTo(big, { y: 0, yPercent: 112 }, { y: 0, yPercent: 0, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: end, start: 'top 86%', once: true } });
        }
      });
    }

    // Five vendors pull apart, collapse into one team, and the services fan out around it.
    const merge = $('.merge');
    if (merge) {
      const vs = $$('.merge__v', merge), chips = $$('.merge__chip', merge), one = $('.merge__one', merge), beats = $$('.merge__beats li', merge);
      const build = tl => tl
        .fromTo(vs, { '--rad': '37%' }, { '--rad': '46%', rotate: i => (i % 2 ? 7 : -7), duration: .28, ease: 'power1.inOut' }, 0)
        .to($('.merge__ring', merge), { rotate: 60, duration: 1, ease: 'none' }, 0)
        .to(vs, { '--rad': '0%', rotate: 0, scale: .4, duration: .26, ease: 'power3.in', stagger: .02 }, .34)
        .to(vs, { opacity: 0, duration: .06 }, .6)
        .fromTo(one, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .16, ease: 'back.out(1.8)' }, .6)
        .fromTo($('.merge__ring--2', merge), { scale: .4, opacity: 0 }, { scale: 1, opacity: 1, duration: .2, ease: 'power2.out' }, .62)
        .fromTo(chips, { '--rad': '0%', opacity: 0, scale: .4 }, { '--rad': '45%', opacity: 1, scale: 1, duration: .2, ease: 'back.out(1.4)', stagger: .012 }, .7)
        .to({}, { duration: .08 });
      mm.add({ big: '(min-width: 1000px) and (min-height: 620px)', small: '(max-width: 999px), (max-height: 619px)' }, ctx => {
        if (ctx.conditions.big) {
          const mark = p => beats.forEach((b, i) => b.classList.toggle('is-on', i === (p < .3 ? 0 : p < .6 ? 1 : 2)));
          build(gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: merge, start: 'top top', end: 'bottom bottom', scrub: .6, onUpdate: self => mark(self.progress) } }));
        } else {
          beats.forEach(b => b.classList.add('is-on'));
          build(gsap.timeline({ scrollTrigger: { trigger: $('.merge__stage', merge), start: 'top 72%', once: true } })).timeScale(.3);
        }
      });
    }

    // Showroom: the MacBook stands up as it arrives, then the stage pins and the iPad, iPhone and iPhone Duo fan out.
    const srEl = $('.sr');
    if (srEl) {
      const q = s => $(s, srEl);
      const pinEl = q('.sr__pin'), mac = q('.sr__item--mac'), ipad = q('.sr__item--ipad'), duo = q('.sr__item--duo'), phone = q('.sr__item--phone');
      const look = item => $$('.dev, .sr__shadow', item);
      mm.add({ big: '(min-width: 1024px) and (min-height: 620px)', small: '(max-width: 1023px), (max-height: 619px)' }, ctx => {
        if (ctx.conditions.big) {
          gsap.fromTo(mac, { yPercent: 10, rotationX: 26, scale: 1.12, transformOrigin: '50% 100%' }, { yPercent: 0, rotationX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: pinEl, start: 'top 88%', end: 'top top', scrub: 0.6 } });
          const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: pinEl, start: 'top top', end: '+=115%', pin: true, scrub: 0.7, anticipatePin: 1 } });
          tl.fromTo(q('.sr__bg'), { opacity: 0 }, { opacity: 1, duration: 0.18 }, 0)
            .fromTo(q('.sr__glow'), { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.45 }, 0.12)
            .fromTo(ipad, { xPercent: 52, rotationY: -22, scale: 0.84 }, { xPercent: 0, rotationY: 0, scale: 1, duration: 0.5, ease: 'power2.out' }, 0.14)
            .fromTo(look(ipad), { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0.14)
            .fromTo(duo, { xPercent: -100, rotationY: 24, scale: 0.84 }, { xPercent: 0, rotationY: 0, scale: 1, duration: 0.5, ease: 'power2.out' }, 0.2)
            .fromTo(look(duo), { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0.2)
            .fromTo(phone, { yPercent: 75, rotationY: -9 }, { yPercent: 0, rotationY: 0, duration: 0.42, ease: 'power3.out' }, 0.3)
            .fromTo(look(phone), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.3)
            .fromTo(q('.sr__cap'), { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.22, ease: 'power2.out' }, 0.62)
            .to({}, { duration: 0.2 });
        } else {
          const tl = gsap.timeline({ scrollTrigger: { trigger: q('.sr__stage'), start: 'top 82%', once: true } });
          tl.from(mac, { y: 40, duration: 1.1, ease: 'expo.out' })
            .fromTo(ipad, { xPercent: 45 }, { xPercent: 0, duration: 1.3, ease: 'expo.out' }, 0.1)
            .fromTo(look(ipad), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.1)
            .fromTo(duo, { xPercent: -70 }, { xPercent: 0, duration: 1.3, ease: 'expo.out' }, 0.16)
            .fromTo(look(duo), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.16)
            .fromTo(phone, { yPercent: 50 }, { yPercent: 0, duration: 1.2, ease: 'expo.out' }, 0.26)
            .fromTo(look(phone), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.26);
        }
      });
      const scene = q('#srScene'), stageEl = q('.sr__stage');
      if (fine && scene) {
        const rx = gsap.quickTo(scene, 'rotationX', { duration: 1.4, ease: 'power3' });
        const ry = gsap.quickTo(scene, 'rotationY', { duration: 1.4, ease: 'power3' });
        srEl.addEventListener('pointermove', e => {
          const r = stageEl.getBoundingClientRect();
          const nx = clamp((e.clientX - r.left) / r.width - 0.5, -0.6, 0.6);
          const ny = clamp((e.clientY - r.top) / r.height - 0.5, -0.6, 0.6);
          ry(nx * 8); rx(-ny * 5);
          srEl.style.setProperty('--gx', `${(70 - nx * 60).toFixed(1)}%`);
        });
        srEl.addEventListener('pointerleave', () => { rx(0); ry(0); srEl.style.removeProperty('--gx'); });
      }
    }

    // Recent work: on desktop the page's own scroll pulls the reel sideways.
    const reel = $('.reel');
    if (reel) {
      const rail = $('.reel__rail', reel), track = $('.reel__track', reel), bar = $('.reel__bar', reel);
      mm.add('(min-width: 1024px) and (min-height: 640px)', () => {
        reel.classList.add('is-pinned');
        rail.scrollLeft = 0;
        const dist = () => Math.max(0, track.scrollWidth - rail.clientWidth);
        const size = () => { reel.style.height = `${innerHeight + dist()}px`; };
        size();
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: reel, start: 'top top', end: () => `+=${dist()}`, scrub: .6, invalidateOnRefresh: true, onRefreshInit: size, onUpdate: self => bar?.style.setProperty('--p', Math.max(.04, self.progress).toFixed(4)) } });
        const onFocus = e => {
          const item = e.target.closest('[data-rail-item]');
          rail.scrollLeft = 0;
          if (!item) return;
          const top = reel.getBoundingClientRect().top + scrollY;
          const y = top + clamp(item.offsetLeft - $$('[data-rail-item]', rail)[0].offsetLeft, 0, dist());
          (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y));
        };
        rail.addEventListener('focusin', onFocus);
        return () => { rail.removeEventListener('focusin', onFocus); reel.classList.remove('is-pinned'); reel.style.height = ''; gsap.set(track, { clearProps: 'transform' }); };
      });
    }

    // Device line-ups: the MacBook settles first, then the iPhones step in front of it.
    $$('.stage').forEach(st => {
      if (st.closest('.reel.is-pinned')) return;
      const mac = $('.dev--macbook', st), phones = $$('.dev--duo-open, .dev--duo', st);
      const tl = gsap.timeline({ scrollTrigger: { trigger: st, start: 'top 92%', once: true } });
      tl.from(mac, { y: 46, opacity: 0, scale: .97, duration: 1.2, ease: 'expo.out' });
      if (phones.length) tl.from(phones, { y: 70, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .12 }, '<.18');
    });

    // It all works together: the orbit draws, each piece lights up in turn.
    const loop = $('[data-loop]');
    if (loop) {
      const nodes = $$('.loop__node', loop);
      mm.add({ big: '(min-width: 1000px)', small: '(max-width: 999px)' }, ctx => {
        if (ctx.conditions.big) {
          loop.style.setProperty('--draw', 100);
          gsap.fromTo(nodes, { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .9, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: loop, start: 'top 78%', once: true } });
          ScrollTrigger.create({ trigger: loop, start: 'top 70%', end: 'center 45%', scrub: .5, onUpdate: self => { loop.style.setProperty('--draw', (100 - self.progress * 100).toFixed(2)); nodes.forEach((n, i) => n.classList.toggle('is-on', self.progress >= i * .25 + .04)); } });
        } else {
          nodes.forEach(n => ScrollTrigger.create({ trigger: n, start: 'top 72%', end: 'bottom 40%', toggleClass: 'is-on' }));
          gsap.fromTo(nodes, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .9, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: loop, start: 'top 82%', once: true } });
        }
      });
    }

    // Process: the line draws through the four steps and each one switches on as it is reached.
    $$('[data-how]').forEach(how => {
      const steps = $$('.how__step', how);
      how.style.setProperty('--p', 0);
      ScrollTrigger.create({ trigger: how, start: 'top 78%', end: 'bottom 62%', scrub: .5, onUpdate: self => { how.style.setProperty('--p', self.progress.toFixed(4)); steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= i / steps.length + .02)); } });
    });

    // The seal lands like a stamp.
    $$('[data-stamp]').forEach(el => gsap.from(el, { scale: 2.6, opacity: 0, rotate: 40, duration: .65, ease: 'back.out(1.5)', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));

    // Review cards tip a little as the next one slides over.
    $$('.rv__card').forEach((card, i, all) => {
      if (i === all.length - 1) return;
      gsap.to(card, { scale: .94, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top 80%', end: 'top 20%', scrub: true } });
    });

    // Footer wordmark: letters rise one by one.
    const word = $$('.site-footer__word span');
    if (word.length) gsap.from(word, { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .035, scrollTrigger: { trigger: '.site-footer__word', start: 'top 98%', once: true } });

    if (fine) {
      // Buttons lean toward the pointer.
      $$('[data-magnet]').forEach(btn => {
        const x = gsap.quickTo(btn, 'x', { duration: .5, ease: 'power3' });
        const y = gsap.quickTo(btn, 'y', { duration: .5, ease: 'power3' });
        btn.addEventListener('pointermove', e => { const r = btn.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .22); y((e.clientY - r.top - r.height / 2) * .32); });
        btn.addEventListener('pointerleave', () => { x(0); y(0); });
      });
      // Cards turn toward the pointer.
      $$('[data-tilt]').forEach(card => {
        gsap.set(card, { transformPerspective: 900 });
        const rx = gsap.quickTo(card, 'rotationX', { duration: .6, ease: 'power3' });
        const ry = gsap.quickTo(card, 'rotationY', { duration: .6, ease: 'power3' });
        card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 9); rx(((e.clientY - r.top) / r.height - .5) * -7); card.style.setProperty('--px', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`); card.style.setProperty('--py', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`); });
        card.addEventListener('pointerleave', () => { rx(0); ry(0); });
      });
      // The pointer grows into a label over the work.
      const cur = $('.cur');
      if (cur) {
        root.classList.add('has-cursor');
        const dot = $('.cur__dot', cur);
        const cx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' });
        const cy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
        addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); }, { passive: true });
        document.addEventListener('pointerover', e => {
          const t = e.target.closest?.('[data-cursor]');
          const on = !!t && !e.target.closest('a.btn, button');
          cur.classList.toggle('is-on', on);
          if (on) { dot.textContent = t.dataset.cursor; cur.classList.toggle('is-drag', t.dataset.cursor === 'Drag'); }
        });
        document.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
      }
    }

    addEventListener('load', () => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }
  initMotion();

  /* ── Showroom: one client on every screen, then the next wipes in across all of them ── */
  const sr = $('.sr');
  const srData = $('#srData');
  if (sr && srData) {
    const sites = JSON.parse(srData.textContent);
    const tabs = $$('.sr__tab', sr);
    const cards = $$('.bc', sr);
    const screen = k => $(`[data-dev="${k}"] .dev__screen`, sr);
    const screens = { ipad: screen('ipad'), mac: screen('mac'), duo: screen('duo'), phone: screen('phone') };
    const SIZES = { mac: '(min-width: 1024px) 580px, 76vw', duo: '(min-width: 1024px) 240px, 32vw' };
    const DELAY = { ipad: 0, phone: 90, mac: 160, duo: 260 };
    const cap = { who: $('.sr__who', sr), logo: $('#srLogo'), name: $('#srName'), where: $('#srWhere'), cas: $('#srCase'), visit: $('#srVisit'), domain: $('#srDomain') };
    const HOLD = 5200;
    const EASE = 'cubic-bezier(.7, 0, .2, 1)';
    let idx = 0, run = 0, visible = false, paused = false, engaged = false;
    const st = new Map(Object.entries(screens).map(([k, el]) => [el, { on: k === 'phone' ? cards[0] : $('img.lay.is-on', el), pending: null }]));
    const settle = el => {
      const s = st.get(el);
      if (!s.pending) return;
      const { inc, out, anims } = s.pending;
      s.pending = null;
      anims.forEach(a => a.cancel());
      out.classList.remove('is-on');
      inc.classList.remove('is-in');
      inc.classList.add('is-on');
      s.on = inc;
    };
    const wipe = (el, inc, delay) => {
      const s = st.get(el);
      const out = s.on;
      if (inc === out) return;
      if (reduced || !inc.animate) { out.classList.remove('is-on'); inc.classList.add('is-on'); s.on = inc; return; }
      inc.classList.add('is-in');
      const t = { duration: 1150, delay, easing: EASE, fill: 'both' };
      const a = inc.animate([{ clipPath: 'inset(0 100% 0 0)', transform: 'scale(1.08)' }, { clipPath: 'inset(0 0% 0 0)', transform: 'scale(1)' }], t);
      const edge = $('.sr__edge', el);
      const e = edge.animate([{ left: '0%', opacity: 1 }, { left: '100%', opacity: 1 }], { ...t, fill: 'none' });
      s.pending = { inc, out, anims: [a, e] };
      a.finished.then(() => { if (s.pending && s.pending.inc === inc) settle(el); }, () => {});
    };
    const warm = s => [s.mac, s.ipad, s.duo].forEach(d => { new Image().src = d.src; });
    function caption(s) {
      const set = () => {
        cap.logo.src = `/assets/work/${s.slug}/logo-320.webp`;
        cap.name.textContent = s.name;
        cap.where.textContent = s.where;
        cap.cas.href = `/portfolio/${s.slug}/`;
        cap.visit.href = s.url;
        cap.domain.textContent = s.domain;
      };
      if (reduced || !cap.who.animate) return set();
      cap.who.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' })
        .finished.then(() => { set(); cap.who.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'forwards' }); }, set);
    }
    function play(i) {
      const myRun = ++run;
      idx = i;
      const s = sites[i];
      tabs.forEach((t, k) => { t.setAttribute('aria-pressed', String(k === i)); t.style.setProperty('--p', 0); });
      sr.style.setProperty('--glow', s.glow);
      caption(s);
      $$('.os__domain', sr).forEach(d => { d.textContent = s.host; });
      $$('.os__mini', sr).forEach(d => { d.textContent = s.domain; });
      $$('.os--phone', sr).forEach(o => { o.style.setProperty('--bar', s.bar); o.style.setProperty('--bar-ink', s.ink); });
      Object.values(screens).forEach(settle);
      const jobs = ['ipad', 'mac', 'duo'].map(k => {
        const el = screens[k];
        const inc = $$('img.lay', el).find(im => im !== st.get(el).on);
        const d = s[k];
        if (d.srcset) { inc.sizes = SIZES[k]; inc.srcset = d.srcset; } else inc.removeAttribute('srcset');
        inc.src = d.src;
        inc.alt = d.alt;
        return { k, el, inc, ready: inc.decode ? inc.decode().catch(() => {}) : Promise.resolve() };
      });
      Promise.all(jobs.map(j => j.ready)).then(() => {
        if (myRun !== run) return;
        jobs.forEach(j => wipe(j.el, j.inc, DELAY[j.k]));
        wipe(screens.phone, cards[i], DELAY.phone);
        countdown(myRun);
      });
      warm(sites[(i + 1) % sites.length]);
    }
    function countdown(myRun) {
      if (reduced) return;
      const tab = tabs[idx];
      let elapsed = 0, last = performance.now();
      const tick = now => {
        if (myRun !== run) return;
        const live = engaged && visible && !paused && !document.hidden;
        if (live) elapsed += Math.min(100, now - last);
        last = now;
        const k = Math.min(1, elapsed / HOLD);
        tab.style.setProperty('--p', k.toFixed(4));
        if (k >= 1) return play((idx + 1) % sites.length);
        if (!visible) return setTimeout(() => requestAnimationFrame(t => { last = t; tick(t); }), 400);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    const EVENTS = ['pointerdown', 'pointermove', 'touchstart', 'keydown', 'wheel', 'scroll'];
    const engage = () => { engaged = true; EVENTS.forEach(ev => removeEventListener(ev, engage)); };
    EVENTS.forEach(ev => addEventListener(ev, engage, { passive: true }));
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) warm(sites[1 % sites.length]); }, { threshold: 0.25 }).observe($('.sr__stage', sr));
    tabs.forEach((t, k) => t.addEventListener('click', () => { if (k !== idx) play(k); }));
    const ctrl = $('.sr__cap', sr);
    ctrl.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') paused = true; });
    ctrl.addEventListener('pointerleave', () => { paused = false; });
    ctrl.addEventListener('focusin', () => { paused = true; });
    ctrl.addEventListener('focusout', () => { paused = false; });
    const sceneEl = $('#srScene');
    let sx = 0, sy = 0, swiped = false;
    sceneEl.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiped = false; }, { passive: true });
    sceneEl.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) { swiped = true; play((idx + (dx < 0 ? 1 : sites.length - 1)) % sites.length); }
    }, { passive: true });
    sceneEl.addEventListener('click', () => { if (!swiped) location.href = cap.cas.href; swiped = false; });
    countdown(run);
  }

  /* ── It all works together: one client's path plays on the phone; tap a step to jump to it ── */
  const pathEl = $('[data-path]');
  if (pathEl) {
    const steps = $$('.path__step', pathEl), scrs = $$('.path__scr', pathEl);
    const HOLD = 4200;
    let cur = 0, run = 0, seen = false, held = false, wasT = 0;
    const show = i => {
      if (i === cur) return;
      clearTimeout(wasT);
      scrs.forEach(x => x.classList.remove('was-on'));
      const old = scrs[cur];
      old.classList.remove('is-on'); old.classList.add('was-on');
      steps[cur].classList.remove('is-on'); $('button', steps[cur]).setAttribute('aria-pressed', 'false');
      cur = i;
      scrs[i].classList.add('is-on');
      steps[i].classList.add('is-on'); $('button', steps[i]).setAttribute('aria-pressed', 'true');
      wasT = setTimeout(() => old.classList.remove('was-on'), 950);
    };
    const count = () => {
      const my = ++run;
      if (reduced) return;
      let t = 0, last = performance.now();
      const tick = now => {
        if (my !== run) return;
        if (seen && !held && !document.hidden) t += Math.min(100, now - last);
        last = now;
        const k = Math.min(1, t / HOLD);
        steps[cur].style.setProperty('--p', k.toFixed(4));
        if (k >= 1) { show((cur + 1) % steps.length); return count(); }
        if (!seen) return setTimeout(() => requestAnimationFrame(x => { last = x; tick(x); }), 400);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    steps.forEach((s, i) => $('button', s).addEventListener('click', () => { show(i); count(); }));
    const side = $('.path__steps', pathEl);
    side.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') held = true; });
    side.addEventListener('pointerleave', () => { held = false; });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .3 }).observe(pathEl);
    count();
  }

  /* ── Sideways scenes: start loading their pictures a screen early, so nothing slides in blank ── */
  if ('IntersectionObserver' in window) {
    $$('.reel, .gp, .sv').forEach(sec => {
      const io = new IntersectionObserver(es => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect();
        $$('img[loading="lazy"]', sec).forEach(im => { im.loading = 'eager'; });
      }, { rootMargin: '100% 0px' });
      io.observe(sec);
    });
  }

  /* ── Side-scrolling rails: drag with a mouse, arrow buttons, progress ── */
  $$('[data-rail]').forEach(rail => {
    const ctrl = rail.id ? $(`[data-rail-ctrl="${rail.id}"]`) : null;
    const items = $$('[data-rail-item]', rail);
    const bar = ctrl ? $('.reel__bar', ctrl) : null;
    const prev = ctrl ? $('[data-dir="-1"]', ctrl) : null, next = ctrl ? $('[data-dir="1"]', ctrl) : null;
    const pinned = () => !!rail.closest('.is-pinned');
    const pad = () => (items[0] ? items[0].offsetLeft : 0);
    const current = () => {
      const x = rail.scrollLeft + pad() + 4;
      let k = 0;
      items.forEach((it, i) => { if (it.offsetLeft <= x) k = i; });
      if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) k = items.length - 1;
      return k;
    };
    const go = i => { const it = items[clamp(i, 0, items.length - 1)]; if (it) rail.scrollTo({ left: it.offsetLeft - pad(), behavior: reduced ? 'auto' : 'smooth' }); };
    let down = false, moved = false, startX = 0, startLeft = 0, startAt = 0, lastX = 0;
    rail.addEventListener('pointerdown', e => { if (pinned() || e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; startX = lastX = e.clientX; startLeft = rail.scrollLeft; startAt = current(); });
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
      if (items.length) {
        const w = items[0].offsetWidth || 1;
        const steps = Math.abs(dx) > 50 ? Math.max(1, Math.round(Math.abs(dx) / w)) : 0;
        const left = clamp(items[clamp(startAt + (dx < 0 ? steps : -steps), 0, items.length - 1)].offsetLeft - pad(), 0, rail.scrollWidth - rail.clientWidth);
        rail.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
        setTimeout(() => rail.classList.remove('is-drag'), 520);
      } else setTimeout(() => rail.classList.remove('is-drag'), 0);
    };
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
    rail.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    rail.addEventListener('dragstart', e => e.preventDefault());
    const sync = () => {
      if (pinned()) return;
      const max = rail.scrollWidth - rail.clientWidth;
      bar?.style.setProperty('--p', max > 0 ? Math.max(.06, rail.scrollLeft / max).toFixed(4) : 1);
      if (prev) prev.disabled = rail.scrollLeft < 8;
      if (next) next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8;
    };
    let raf = 0;
    rail.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; sync(); }); }, { passive: true });
    prev?.addEventListener('click', () => go(current() - 1));
    next?.addEventListener('click', () => go(current() + 1));
    rail.addEventListener('keydown', e => {
      if (e.target !== rail || !items.length || pinned()) return;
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

  /* ── Work page: filter the grid by kind of business ── */
  const filter = $('[data-filter]');
  if (filter) {
    const btns = $$('button', filter), tiles = $$('[data-kind]');
    btns.forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k;
      btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const apply = () => tiles.forEach(t => { t.hidden = k !== 'all' && !t.dataset.kind.split(' ').includes(k); });
      if (document.startViewTransition && !reduced) document.startViewTransition(apply); else apply();
      window.ScrollTrigger?.refresh();
    }));
  }

  /* ── Sticky call bar on service pages: shows after the hero, hides at the footer ── */
  const callBar = $('[data-callbar]');
  if (callBar && 'IntersectionObserver' in window) {
    const hero = $('.page-hero'), foot = $('.site-footer');
    let pastHero = false, atFoot = false;
    const set = () => callBar.classList.toggle('is-on', pastHero && !atFoot);
    if (hero) new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; set(); }).observe(hero);
    if (foot) new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; set(); }).observe(foot);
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

  /* ── Contact form (FormSubmit) ── */
  $$('#contactForm, form[data-lead-form]').forEach(form => {
    const statusEl = $('.form__status', form);
    const btn = $('button[type="submit"]', form);
    const btnLabel = btn.innerHTML;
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
        btn.disabled = false; btn.innerHTML = btnLabel;
      }
    });
  });
})();
