/* ============================================================
   Moteur du site : rendu depuis content.js, animations, drag & drop,
   fiches projets à sous-onglets, FR/EN, thème clair/sombre.
   ============================================================ */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const hasG = !!window.gsap;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const state = {
    lang: (localStorage.getItem('lang') || (navigator.language || 'fr').slice(0, 2)) === 'fr' ? 'fr' : 'en',
    theme: localStorage.getItem('theme') || 'light',
    filter: 'all',
    parcours: 'exp',
    order: PROJECTS.map((p) => p.id),
    autoReturn: true,
    modal: null,        // { id, tab }
    opener: null
  };

  const tr = (o) => (o && typeof o === 'object' && 'fr' in o) ? o[state.lang] : o;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Liens vers les institutions citées ---------- */
  const DAUPHINE = 'https://dauphine.psl.eu/';
  const INSTITUTIONS = {
    'Crédit Agricole CIB': 'https://www.ca-cib.com/',
    'Master 272': L('https://dauphine.psl.eu/formations/masters/economie-finance/m2-ingenierie-economique-et-financiere',
      'https://dauphine.psl.eu/en/training/masters-degrees/economics-and-finance/masters-year-2-economic-and-financial-engineering-272'),
    'Paris Dauphine-PSL': DAUPHINE, 'Paris Dauphine — PSL': DAUPHINE, 'Paris Dauphine': DAUPHINE,
    'Technical University of Crete': 'https://www.tuc.gr/en',
    'Université de Limoges': 'https://www.unilim.fr/', 'University of Limoges': 'https://www.unilim.fr/',
    'MV Partenaires': 'https://mvpartenaires.fr/',
    'Lycée Sainte-Marthe Saint-Front': 'https://smsf-bergerac.com/',
    'data.gouv.fr': 'https://www.data.gouv.fr/', 'DGFiP': 'https://www.impots.gouv.fr/',
    'Binance': 'https://www.binance.com/', 'Bybit': 'https://www.bybit.com/',
    'KuCoin': 'https://www.kucoin.com/', 'OKX': 'https://www.okx.com/'
  };
  const NOMS = new RegExp(Object.keys(INSTITUTIONS).sort((a, b) => b.length - a.length)
    .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  const extLink = (href, inner, cls) => `<a class="${cls || 'ext'}" href="${href}" target="_blank" rel="noopener">${inner}</a>`;
  /* Ne touche qu'au texte, jamais à l'intérieur des balises. */
  const linkify = (html) => String(html).split(/(<[^>]+>)/).map((part, i) =>
    i % 2 ? part : part.replace(NOMS, (n) => extLink(tr(INSTITUTIONS[n]), n))).join('');
  const nfmt = (v, d) => new Intl.NumberFormat(state.lang === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);

  /* ---------- Lenis (scroll fluide) ---------- */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({ duration: 1.3, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(0);
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---------- Thème & langue ---------- */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $('theme-btn').textContent = state.theme === 'dark' ? '☀' : '☾';
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', state.theme === 'dark' ? '#14120E' : '#F9F6F0');
    localStorage.setItem('theme', state.theme);
    if (window.Lab) setTimeout(Lab.redraw, 50);
  }

  /* ---------- Rendu statique (textes) ---------- */
  function renderChrome() {
    document.documentElement.lang = state.lang;
    document.title = state.lang === 'fr'
      ? 'Léandre Lanzas Perez | Ingénierie financière, titrisation & IA'
      : 'Léandre Lanzas Perez | Financial engineering, securitisation & AI';
    $('skip-link').textContent = tr(UI.skip);
    $('lang-btn').textContent = state.lang === 'fr' ? 'EN' : 'FR';
    $('lang-btn').setAttribute('aria-label', state.lang === 'fr' ? 'Switch to English' : 'Passer en français');
    $('burger').setAttribute('aria-label', tr(UI.menu));
    $('reset-layout-btn').textContent = tr(UI.reset);

    const links = [['profil', UI.nav.profil], ['parcours', UI.nav.parcours], ['lab', UI.nav.lab], ['projets', UI.nav.projets], ['contact', UI.nav.contact]];
    $('nav-links').innerHTML = links.map(([id, l]) => `<a href="#${id}" class="nav-link" data-spy="${id}">${esc(tr(l))}</a>`).join('');
    $('mobile-menu').innerHTML = links.map(([id, l]) => `<a href="#${id}">${esc(tr(l))}</a>`).join('');

    const H = UI.hero;
    $('hero-tag').textContent = tr(H.tag);
    $('hero-role').innerHTML = linkify(tr(H.role));
    $('hero-intro').textContent = tr(H.intro);
    $('cta1').textContent = tr(H.cta1);
    $('cta2').textContent = tr(H.cta2);
    $('hero-hint').textContent = tr(H.hint);
    $('scroll-label').textContent = tr(H.scroll);
    $('hero-stats').innerHTML = H.stats.map((s) => `<div class="stat-item draggable"><div class="stat-text"><h3>${esc(tr(s.h))}</h3><p>${linkify(esc(tr(s.p)))}</p></div>${s.logo ? logoChip(s.logo) : ''}</div>`).join('');

    $('profil-tag').textContent = tr(UI.profil.tag);
    $('profil-title').innerHTML = tr(UI.profil.title);
    $('parcours-tag').textContent = tr(UI.parcours.tag);
    $('parcours-title').innerHTML = tr(UI.parcours.title);
    $('projets-tag').textContent = tr(UI.projets.tag);
    $('projets-title').innerHTML = tr(UI.projets.title);
    $('projets-intro').textContent = tr(UI.projets.intro);

    const C = UI.contact;
    $('contact-tag').textContent = tr(C.tag);
    $('contact-title').innerHTML = tr(C.title);
    $('contact-text').innerHTML = linkify(esc(tr(C.text)));
    $('f-name-l').textContent = tr(C.form.name);
    $('f-email-l').textContent = tr(C.form.email);
    $('f-msg-l').textContent = tr(C.form.msg);
    $('f-send').textContent = tr(C.form.send);
    $('f-hint').textContent = tr(C.form.hint);

    $('foot-left').textContent = tr(UI.footer.left);
    $('foot-mid').textContent = tr(UI.footer.updated);
    $('foot-top').textContent = tr(UI.footer.top);
    $('modal-close-btn').setAttribute('aria-label', tr(UI.projets.close));
    const A = UI.aria;
    $('nav').setAttribute('aria-label', tr(A.nav));
    document.querySelector('nav .logo').setAttribute('aria-label', tr(A.top));
    $('theme-btn').setAttribute('aria-label', tr(A.theme));
    $('theme-btn').title = tr(A.themeTitle);
    $('chart-payoff').setAttribute('aria-label', tr(A.payoff));
    $('chart-fan').setAttribute('aria-label', tr(A.fan));
    $('chart-mc').setAttribute('aria-label', tr(A.conv));
    $('mc-n').setAttribute('aria-label', tr(A.mcn));
    $$('.grid-label').forEach((el, i) => { el.textContent = tr(UI.grid[i]); });
  }

  function renderHeroTitle() {
    const lines = ['Léandre', 'Lanzas Perez'];
    $('hero-title').innerHTML = lines.map((ln, i) =>
      `<span class="line ${i ? 'second' : ''}" aria-hidden="true">${Array.from(ln).map((c) => c === ' ' ? '<span class="ch">&nbsp;</span>' : `<span class="ch">${c}</span>`).join('')}</span>`
    ).join('');
  }

  /* Logos des établissements (puce blanche : lisible en clair comme en sombre) */
  const LOGOS = {
    dauphine: { src: 'assets/img/logos/dauphine.svg', alt: 'Université Paris Dauphine - PSL', cls: 'wide', url: DAUPHINE },
    tuc: { src: 'assets/img/logos/tuc.png', alt: 'Technical University of Crete', cls: 'tall', url: INSTITUTIONS['Technical University of Crete'] },
    limoges: { src: 'assets/img/logos/limoges.png', alt: 'Université de Limoges', cls: 'wide', url: INSTITUTIONS['Université de Limoges'] },
    cacib: { src: 'assets/img/logos/cacib.svg', alt: 'Crédit Agricole CIB', cls: 'tall', url: INSTITUTIONS['Crédit Agricole CIB'] },
    mvp: { src: 'assets/img/logos/mvp.png', alt: 'MV Partenaires', cls: 'tall', url: INSTITUTIONS['MV Partenaires'] }
  };
  function logoChip(k) {
    const l = LOGOS[k]; if (!l) return '';
    const img = `<img src="${l.src}" alt="${esc(l.alt)}" decoding="async">`;
    return extLink(l.url, img, `logo-chip ${l.cls}`);
  }

  function renderBento() {
    const card = (c) => `<div class="bento-card draggable"><h3>${esc(tr(c.title))}</h3>${linkify(tr(c.html))}</div>`;
    $('bento').innerHTML = PROFIL.map((b) => {
      if (b.column) return `<div class="bento-column span-${b.span}" data-reveal="${b.reveal}">${b.cards.map(card).join('')}</div>`;
      return `<div class="span-${b.span}" data-reveal="${b.reveal}" style="display:flex">${card(b).replace('class="bento-card', 'style="flex:1" class="bento-card')}</div>`;
    }).join('');
  }

  function renderParcours() {
    const tabs = [['exp', UI.parcours.tabExp], ['edu', UI.parcours.tabEdu]];
    $('parcours-tabs').innerHTML = tabs.map(([id, l]) => `<button role="tab" aria-selected="${state.parcours === id}" data-p="${id}">${esc(tr(l))}</button>`).join('');
    const items = state.parcours === 'exp' ? EXPERIENCE : EDUCATION;
    $('timeline').innerHTML = items.map((it, i) => `
      <div class="timeline-item draggable" data-reveal="up" style="transition-delay:${i * 90}ms">
        <div class="timeline-date">${esc(tr(it.date))}${it.logo ? logoChip(it.logo) : ''}</div>
        <div class="timeline-content">
          <h3>${linkify(esc(tr(it.title)))}</h3>
          <div class="timeline-company">${linkify(esc(tr(it.org)))}</div>
          <ul class="timeline-desc">${tr(it.bullets).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          <div class="tags-wrapper">${it.tags.map((t) => `<div class="tag-item">${esc(tr(t))}</div>`).join('')}</div>
        </div>
      </div>`).join('');
    $$('#parcours-tabs button').forEach((b) => b.addEventListener('click', () => { state.parcours = b.dataset.p; renderParcours(); observeReveal(); }));
  }

  function renderProjects() {
    const F = UI.projets.filters;
    $('filters').innerHTML = Object.keys(F).map((k) => `<button class="chip" aria-pressed="${state.filter === k}" data-f="${k}">${esc(tr(F[k]))}</button>`).join('');
    $$('#filters .chip').forEach((b) => b.addEventListener('click', () => { state.filter = b.dataset.f; applyFilter(); $$('#filters .chip').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));

    const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
    $('project-grid').innerHTML = state.order.map((id, i) => {
      const p = byId[id];
      return `<article class="project-card${p.wide ? ' wide' : ''}" data-id="${p.id}" data-cats="${p.cats.join(' ')}" data-reveal="up" style="transition-delay:${(i % 3) * 90}ms">
        <div class="pc-top"><span>${esc(tr(p.year))}</span><span class="pc-status">${esc(tr(p.status))}</span></div>
        <h3>${esc(tr(p.title))}</h3>
        <p>${esc(tr(p.tagline))}</p>
        <ul class="pc-points">${p.points.map((x) => `<li>${esc(tr(x))}</li>`).join('')}</ul>
        <div class="pc-tags">${p.tags.slice(0, 5).map((t) => `<span>${esc(tr(t))}</span>`).join('')}</div>
        <button class="btn-details-trigger" aria-label="${esc(tr(UI.projets.details))} : ${esc(tr(p.title))}">${esc(tr(UI.projets.details))} →</button>
      </article>`;
    }).join('');
    applyFilter(true);
    $$('.project-card').forEach((c) => {
      c.addEventListener('click', (e) => { if (cardMoved) return; state.opener = c.querySelector('button'); openProject(c.dataset.id, null, true); });
    });
  }

  function applyFilter(silent) {
    $$('.project-card').forEach((c) => {
      const ok = state.filter === 'all' || c.dataset.cats.split(' ').includes(state.filter);
      c.classList.toggle('hidden', !ok);
    });
    if (!silent && window.gsap) gsap.fromTo('.project-card:not(.hidden)', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, stagger: .05, ease: 'power3.out', clearProps: 'transform,opacity' });
    if (!silent) $$('.project-card:not(.hidden)').forEach((c) => c.classList.add('in'));
  }

  /* ---------- Contact ---------- */
  const MAIL = ['leandre.lanzas-perez', 'dauphine.eu'].join('@');
  const TEL = '+33 6 35 40 48 44';
  function renderContact() {
    const C = UI.contact;
    $('contact-meta').innerHTML = `
      <div class="contact-meta-item"><span class="lbl">${esc(tr(C.mail))}</span><a href="mailto:${MAIL}">${MAIL}</a><button class="mini-btn" id="copy-mail">${esc(tr(C.copy))}</button></div>
      <div class="contact-meta-item"><span class="lbl">${esc(tr(C.phone))}</span><span id="tel-slot"><button class="mini-btn" id="reveal-tel">${esc(tr(C.reveal))}</button></span></div>
      <div class="contact-meta-item"><span class="lbl">GitHub</span><a href="https://github.com/Leandr75e" target="_blank" rel="noopener">github.com/Leandr75e</a></div>
      <div class="contact-meta-item"><span class="lbl">${esc(tr(C.place))}</span><span class="val">${esc(tr(C.placeV))}</span></div>`;
    $('copy-mail').addEventListener('click', async (e) => {
      try { await navigator.clipboard.writeText(MAIL); } catch (_) { /* ignore */ }
      e.target.textContent = tr(C.copied); setTimeout(() => (e.target.textContent = tr(C.copy)), 1800);
    });
    $('reveal-tel').addEventListener('click', () => { $('tel-slot').innerHTML = `<a href="tel:${TEL.replace(/\s/g, '')}">${TEL}</a>`; });
  }

  function initForm() {
    $('contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const n = $('f-name'), em = $('f-email'), m = $('f-msg');
      let ok = true;
      [n, em, m].forEach((i) => { const v = i.value.trim(); const bad = !v || (i === em && !/^\S+@\S+\.\S+$/.test(v)); i.classList.toggle('invalid', bad); if (bad) ok = false; });
      if (!ok) return;
      const subject = encodeURIComponent((state.lang === 'fr' ? 'Contact depuis votre portfolio — ' : 'Contact from your portfolio — ') + n.value.trim());
      const body = encodeURIComponent(m.value.trim() + '\n\n— ' + n.value.trim() + ' (' + em.value.trim() + ')');
      window.location.href = `mailto:${MAIL}?subject=${subject}&body=${body}`;
    });
  }

  /* ---------- Révélations ---------- */
  let revealIO = null;
  function observeReveal() {
    if (!revealIO) {
      revealIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    }
    $$('[data-reveal]:not(.in)').forEach((el) => revealIO.observe(el));
  }

  /* ---------- Fiche projet (sous-onglets) ---------- */
  const modal = $('project-modal');
  const wrapper = modal.querySelector('.modal-wrapper');
  const GH_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>';

  function renderBlock(b) {
    switch (b.t) {
      case 'p': return `<p>${b[state.lang]}</p>`;
      case 'ul': return `<ul>${b.items.map((i) => `<li>${i[state.lang]}</li>`).join('')}</ul>`;
      case 'metrics': return `<div class="metrics">${b.items.map((m) => `<div class="metric"><b>${esc(tr(m.v))}</b><span>${esc(m[state.lang])}</span></div>`).join('')}</div>`;
      case 'note': return `<div class="note"><h4>${esc(tr(b.title))}</h4><p>${b[state.lang]}</p></div>`;
      case 'flow': return `<ol class="flow">${b.steps.map((x) => `<li><h4>${esc(tr(x.title))}</h4><p>${x[state.lang]}</p></li>`).join('')}</ol>`;
      case 'table': return `<table><thead><tr>${b.head.map((h) => `<th>${esc(tr(h))}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(tr(c))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      case 'img': return `<figure><img src="${b.src}" alt="${esc(b[state.lang])}" loading="lazy"><figcaption>${esc(b[state.lang])}</figcaption></figure>`;
      default: return '';
    }
  }

  function fillModal(id, tabId) {
    const p = PROJECTS.find((x) => x.id === id); if (!p) return false;
    const tab = p.tabs.find((t) => t.id === tabId) || p.tabs[0];
    state.modal = { id: p.id, tab: tab.id };
    $('modal-meta').innerHTML = `<span>${esc(tr(p.year))}</span><span class="pc-status">${esc(tr(p.status))}</span>`;
    $('modal-title').textContent = tr(p.title);
    $('modal-tagline').textContent = tr(p.tagline);
    $('modal-links').innerHTML = p.links.map((l) => `<a class="link-pill ${l.kind === 'live' ? 'live' : ''}" href="${l.href}" target="_blank" rel="noopener">${l.kind === 'github' ? GH_ICON : '↗'} ${esc(tr(l.label))}</a>`).join('');
    $('modal-tabs').innerHTML = p.tabs.map((t) => `<button role="tab" id="tab-${t.id}" aria-selected="${t.id === tab.id}" aria-controls="modal-body" data-tab="${t.id}" tabindex="${t.id === tab.id ? 0 : -1}">${esc(tr(t.label))}</button>`).join('');
    $('modal-body').setAttribute('aria-labelledby', 'tab-' + tab.id);
    $('modal-body').innerHTML = linkify(tab.blocks.map(renderBlock).join('')) + `<div class="modal-tech">${p.tags.map((t) => `<span>${esc(tr(t))}</span>`).join('')}</div>`;
    const idx = state.order.indexOf(p.id);
    const prev = PROJECTS.find((x) => x.id === state.order[(idx - 1 + state.order.length) % state.order.length]);
    const next = PROJECTS.find((x) => x.id === state.order[(idx + 1) % state.order.length]);
    $('proj-prev').innerHTML = `← ${esc(tr(UI.projets.prev))}<small>${esc(tr(prev.title))}</small>`;
    $('proj-next').innerHTML = `${esc(tr(UI.projets.next))} →<small>${esc(tr(next.title))}</small>`;
    $('proj-prev').dataset.id = prev.id; $('proj-next').dataset.id = next.id;
    $$('#modal-tabs button').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    return true;
  }

  function switchTab(tabId) {
    if (!state.modal) return;
    fillModal(state.modal.id, tabId);
    history.replaceState({ modal: state.modal.id }, '', `#projet/${state.modal.id}/${state.modal.tab}`);
    const act = $('tab-' + tabId); if (act) act.focus();
    $('modal-body').animate && $('modal-body').animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' });
  }

  function openProject(id, tabId, push) {
    if (!fillModal(id, tabId)) return;
    modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false');
    $('project-modal').querySelector('.modal-scroll').scrollTop = 0;
    if (lenis) lenis.stop();
    if (push) history.pushState({ modal: id }, '', `#projet/${id}/${state.modal.tab}`);
    setTimeout(() => wrapper.focus(), 60);
  }

  function closeModal(fromPop) {
    if (!modal.classList.contains('active')) return;
    modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start();
    state.modal = null;
    if (!fromPop) {
      if (history.state && history.state.modal) history.back();
      else history.replaceState(null, '', location.pathname + location.search + '#projets');
    }
    if (state.opener && state.opener.focus) state.opener.focus();
  }

  function initModal() {
    $('modal-close-btn').addEventListener('click', () => closeModal(false));
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(false); });
    $('proj-prev').addEventListener('click', (e) => { const id = e.currentTarget.dataset.id; fillModal(id); history.replaceState({ modal: id }, '', `#projet/${id}/${state.modal.tab}`); $('project-modal').querySelector('.modal-scroll').scrollTop = 0; });
    $('proj-next').addEventListener('click', (e) => { const id = e.currentTarget.dataset.id; fillModal(id); history.replaceState({ modal: id }, '', `#projet/${id}/${state.modal.tab}`); $('project-modal').querySelector('.modal-scroll').scrollTop = 0; });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('active')) return;
      if (e.key === 'Escape') { closeModal(false); return; }
      if (e.key === 'Tab') {   // piège de focus
        const f = $$('a[href], button:not([disabled]), [tabindex="0"]', wrapper).filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && document.activeElement && document.activeElement.getAttribute('role') === 'tab') {
        const p = PROJECTS.find((x) => x.id === state.modal.id);
        const i = p.tabs.findIndex((t) => t.id === state.modal.tab);
        const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + p.tabs.length) % p.tabs.length;
        switchTab(p.tabs[n].id);
      }
    });
    window.addEventListener('popstate', () => {
      const m = parseHash();
      if (m) { if (!state.modal || state.modal.id !== m.id) { openProject(m.id, m.tab, false); } else fillModal(m.id, m.tab); }
      else closeModal(true);
    });
  }

  function parseHash() {
    const m = location.hash.match(/^#projet\/([\w-]+)(?:\/([\w-]+))?/);
    return m ? { id: m[1], tab: m[2] || null } : null;
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    const nav = $('nav'), bar = $('progress');
    const update = () => {
      const y = window.scrollY, max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.transform = `scaleX(${Math.min(1, y / max)})`;
      nav.classList.toggle('scrolled', y > 40);
    };
    window.addEventListener('scroll', update, { passive: true }); update();

    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const href = a.getAttribute('href');
      if (href.startsWith('#projet/')) return;
      e.preventDefault();
      const target = href === '#top' || href === '#' ? document.body : document.querySelector(href);
      if (!target) return;
      $('mobile-menu').hidden = true; $('burger').setAttribute('aria-expanded', 'false');
      if (lenis) lenis.scrollTo(href === '#top' ? 0 : target, { offset: -70, duration: 1.2 });
      else window.scrollTo({ top: href === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - 70, behavior: reduced ? 'auto' : 'smooth' });
      history.replaceState(null, '', href === '#top' ? location.pathname : href);
    });

    $('burger').addEventListener('click', () => {
      const open = $('mobile-menu').hidden;
      $('mobile-menu').hidden = !open; $('burger').setAttribute('aria-expanded', String(open));
    });

    // Scrollspy
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) $$('.nav-link').forEach((l) => l.classList.toggle('active', l.dataset.spy === en.target.id)); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spy.observe($('top'));
    ['profil', 'parcours', 'lab', 'projets', 'contact'].forEach((id) => spy.observe($(id)));

    $('theme-btn').addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; applyTheme(); });
    $('lang-btn').addEventListener('click', () => { state.lang = state.lang === 'fr' ? 'en' : 'fr'; localStorage.setItem('lang', state.lang); renderAll(); });
  }

  /* ---------- Curseur ---------- */
  function initCursor() {
    if (!finePointer) return;
    const dot = $('custom-cursor'), ring = $('custom-cursor-outline');
    let shown = false;
    window.addEventListener('mousemove', (e) => {
      if (!shown) { document.body.classList.add('cursor-on'); shown = true; }
      dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px';
      if (hasG) gsap.to(ring, { left: e.clientX, top: e.clientY, duration: .4, ease: 'power3.out', overwrite: true });
      else { ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px'; }
    });
    const sel = 'a, button, .project-card, .chip, [role="tab"], input, textarea, select, #hero-title';
    document.addEventListener('mouseover', (e) => { if (e.target.closest(sel) && hasG) { gsap.to(ring, { scale: 2.4, duration: .3 }); gsap.to(dot, { scale: .5, duration: .2 }); } });
    document.addEventListener('mouseout', (e) => { if (e.target.closest(sel) && hasG) { gsap.to(ring, { scale: 1, duration: .3 }); gsap.to(dot, { scale: 1, duration: .2 }); } });
    document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-on'));
    document.addEventListener('mouseenter', () => { if (shown) document.body.classList.add('cursor-on'); });
  }

  /* ---------- Titre : vague au survol + easter egg ---------- */
  let titleMoved = false;
  function initTitle() {
    const title = $('hero-title');
    title.classList.add('draggable');
    const letters = () => $$('.ch', title);
    title.addEventListener('mouseenter', () => {
      if (!hasG || !state.autoReturn || reduced) return;
      gsap.timeline()
        .to(letters(), { y: -6, scaleY: 1.05, rotationZ: () => (Math.random() - .5) * 20, duration: .4, stagger: { amount: .2 }, ease: 'power2.out' })
        .to(letters(), { y: 0, scaleY: 1, rotationZ: 0, duration: .4, stagger: { amount: .2 }, ease: 'power4.out' });
    });
    title.addEventListener('click', () => {
      if (titleMoved) return;
      if (!hasG || reduced) { state.autoReturn = !state.autoReturn; $('reset-layout-btn').hidden = state.autoReturn; return; }
      state.autoReturn = !state.autoReturn;
      const L = letters(), tl = gsap.timeline();
      if (!state.autoReturn) {
        tl.to(L, { x: () => (Math.random() - .5) * 20, y: () => (Math.random() - .5) * 20, duration: .05, repeat: 1, yoyo: true }, 0)
          .to(L, { x: () => (Math.random() - .5) * innerWidth * .3, y: () => (Math.random() - .5) * innerHeight * .25, rotationX: () => (Math.random() - .5) * 360, rotationY: () => (Math.random() - .5) * 360, rotationZ: () => (Math.random() - .5) * 180, opacity: .4, scale: () => .7 + Math.random(), duration: .6, stagger: { amount: .1 }, ease: 'power2.out' })
          .to(L, { x: 0, y: 0, rotationX: 0, rotationY: 0, rotationZ: 0, opacity: 1, scale: 1, color: 'var(--accent-color)', duration: 1.2, stagger: { amount: .2, from: 'random' }, ease: 'elastic.out(1, 0.75)' }, '-=0.1');
        $('reset-layout-btn').hidden = false;
      } else {
        resetLayout(true);
      }
    });
    $('reset-layout-btn').addEventListener('click', () => resetLayout(false));
  }

  function resetLayout(fromTitle) {
    state.autoReturn = true;
    $('reset-layout-btn').hidden = true;
    if (hasG) {
      const L = $$('#hero-title .ch');
      gsap.timeline()
        .to(L, { x: () => (Math.random() - .5) * innerWidth * .2, y: () => (Math.random() - .5) * innerHeight * .15, rotationZ: () => (Math.random() - .5) * 90, duration: .5, stagger: { amount: .1 }, ease: 'power2.out' })
        .to(L, { x: 0, y: 0, rotationX: 0, rotationY: 0, rotationZ: 0, opacity: 1, scale: 1, color: 'var(--text-color)', duration: 1, stagger: { amount: .2, from: 'center' }, ease: 'power4.out' });
      $$('.draggable[data-x], .draggable[data-y], .project-card[data-drag-x]').forEach((el, i) => {
        el.removeAttribute('data-x'); el.removeAttribute('data-y'); el.removeAttribute('data-drag-x'); el.removeAttribute('data-drag-y');
        gsap.to(el, { x: 0, y: 0, duration: 1.4, delay: i * .02, ease: 'power4.out', clearProps: 'transform' });
      });
    }
  }

  /* ---------- Glisser-déposer (souris uniquement) ---------- */
  let cardMoved = false;
  function initDrag() {
    if (!finePointer || !window.interact) return;
    document.body.classList.add('drag-on');

    interact('.draggable').styleCursor(false).draggable({
      inertia: false,
      ignoreFrom: 'a, button, input, textarea, select, canvas',
      listeners: {
        start(e) { e.target.style.transition = 'none'; if (hasG) gsap.killTweensOf(e.target); if (e.target.id === 'hero-title') titleMoved = false; e.target._moved = 0; },
        move(e) {
          const t = e.target;
          const x = (parseFloat(t.getAttribute('data-x')) || 0) + e.dx, y = (parseFloat(t.getAttribute('data-y')) || 0) + e.dy;
          t.style.transform = `translate(${x}px, ${y}px)`;
          t.setAttribute('data-x', x); t.setAttribute('data-y', y);
          t._moved += Math.abs(e.dx) + Math.abs(e.dy);
          if (t.id === 'hero-title' && t._moved > 6) titleMoved = true;
        },
        end(e) {
          const t = e.target;
          if (state.autoReturn) {
            t.removeAttribute('data-x'); t.removeAttribute('data-y');
            if (hasG) gsap.to(t, { x: 0, y: 0, duration: 1.3, ease: 'power3.out', clearProps: 'transform' });
            else t.style.transform = '';
          } else { t.style.transition = 'transform .1s ease-out'; $('reset-layout-btn').hidden = false; }
          setTimeout(() => { titleMoved = false; }, 30);
        }
      }
    });

    /* Cartes projets : glisser sur une autre pour échanger (technique FLIP) */
    let dragEl = null;
    const capture = () => $$('.project-card:not(.hidden)').map((c) => ({ el: c, rect: c.getBoundingClientRect() }));
    interact('.project-card').styleCursor(false).draggable({
      inertia: false,
      ignoreFrom: 'a',
      listeners: {
        start(e) { dragEl = e.target; dragEl.classList.add('is-dragging'); if (hasG) gsap.killTweensOf(dragEl); dragEl._moved = 0; cardMoved = false; },
        move(e) {
          const x = (parseFloat(dragEl.getAttribute('data-drag-x')) || 0) + e.dx, y = (parseFloat(dragEl.getAttribute('data-drag-y')) || 0) + e.dy;
          dragEl.style.transform = `translate(${x}px, ${y}px)`;
          dragEl.setAttribute('data-drag-x', x); dragEl.setAttribute('data-drag-y', y);
          dragEl._moved += Math.abs(e.dx) + Math.abs(e.dy);
          if (dragEl._moved > 6) cardMoved = true;
        },
        end() {
          dragEl.classList.remove('is-dragging');
          if (dragEl.getAttribute('data-dropped') !== 'true') {
            dragEl.removeAttribute('data-drag-x'); dragEl.removeAttribute('data-drag-y');
            if (hasG) gsap.to(dragEl, { x: 0, y: 0, duration: .8, ease: 'power3.out', clearProps: 'transform' }); else dragEl.style.transform = '';
          }
          dragEl.removeAttribute('data-dropped');
          setTimeout(() => { cardMoved = false; }, 40);
        }
      }
    }).dropzone({
      accept: '.project-card', overlap: .5,
      ondragenter(e) { if (e.target !== dragEl && hasG) gsap.to(e.target, { scale: .97, duration: .2 }); },
      ondragleave(e) { if (e.target !== dragEl && hasG) gsap.to(e.target, { scale: 1, duration: .2 }); },
      ondrop(e) {
        const drop = e.target; if (dragEl === drop) return;
        dragEl.setAttribute('data-dropped', 'true');
        const parent = dragEl.parentNode, kids = Array.from(parent.children);
        const first = capture();
        if (kids.indexOf(dragEl) < kids.indexOf(drop)) parent.insertBefore(dragEl, drop.nextSibling); else parent.insertBefore(dragEl, drop);
        state.order = $$('.project-card').map((c) => c.dataset.id);
        const last = capture();
        last.forEach((l) => {
          const f = first.find((x) => x.el === l.el); if (!f || !hasG) return;
          const dx = f.rect.left - l.rect.left, dy = f.rect.top - l.rect.top;
          if (l.el === dragEl) gsap.set(dragEl, { x: (parseFloat(dragEl.getAttribute('data-drag-x')) || 0) + dx, y: (parseFloat(dragEl.getAttribute('data-drag-y')) || 0) + dy });
          else gsap.set(l.el, { x: dx, y: dy, scale: .95 });
          gsap.to(l.el, { x: 0, y: 0, scale: 1, duration: .55, ease: 'power3.out', clearProps: 'transform' });
        });
        dragEl.removeAttribute('data-drag-x'); dragEl.removeAttribute('data-drag-y');
      }
    });
  }

  /* ---------- Entrée du hero ---------- */
  function heroIntro() {
    if (!hasG || reduced) return;
    gsap.from('#hero-title .line', { y: 110, opacity: 0, duration: 1.4, ease: 'power4.out', stagger: .12, delay: .15 });
    gsap.from('[data-gsap="fade"]', { opacity: 0, y: 20, duration: 1, ease: 'power3.out' });
    gsap.from('#hero-role', { opacity: 0, y: 20, duration: 1, delay: .5, ease: 'power3.out', clearProps: 'all' });
    gsap.from('[data-gsap="stats-left"]', { x: '-100vw', opacity: 0, duration: 1.6, delay: .6, ease: 'power4.out', clearProps: 'transform,opacity' });
  }

  /* ---------- Orchestration ---------- */
  function renderAll() {
    renderChrome();
    renderHeroTitle();
    renderBento();
    renderParcours();
    renderProjects();
    renderContact();
    if (window.Lab) Lab.build(state.lang);
    observeReveal();
    if (state.modal) fillModal(state.modal.id, state.modal.tab);
  }

  function init() {
    applyTheme();
    renderAll();
    initNav(); initCursor(); initTitle(); initDrag(); initModal(); initForm();
    heroIntro();
    const h = parseHash();
    if (h) { state.opener = null; setTimeout(() => openProject(h.id, h.tab, false), 400); }
    else if (location.hash && document.querySelector(location.hash)) setTimeout(() => { if (lenis) lenis.scrollTo(document.querySelector(location.hash), { offset: -70, immediate: true }); }, 100);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
