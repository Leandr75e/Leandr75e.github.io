/* ============================================================
   Lab : desk de pricing interactif, 100 % côté navigateur.
   - Black-Scholes-Merton exact + grecques, stratégies d'options
   - Gain/perte (aujourd'hui vs échéance) avec seuils de rentabilité
   - Surface 3D (Three.js) : prix et grecques selon spot × maturité
   - Inversion de la volatilité implicite (bissection)
   - Monte-Carlo : éventail de trajectoires, distribution à l'échéance
     vs loi log-normale, convergence avec intervalle de confiance
   ============================================================ */
window.Lab = (function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = { type: 'call', S: 100, K: 100, T: 1, sigma: 0.2, r: 0.03, N: 10000, surf: 'price' };
  let lang = 'fr';
  let mc = null;            // convergence de la dernière simulation
  let hist = null;          // histogramme des S_T simulés
  let raf = 0, fanRaf = 0;
  let hover = null;         // survol du graphique gain/perte
  let fanReveal = 1;

  /* ---------- Maths ---------- */
  function normCdf(x) {      // algorithme de Hart (précision double)
    const a = Math.abs(x);
    let c;
    if (a > 37) c = 0;
    else {
      const e = Math.exp(-a * a / 2);
      if (a < 7.07106781186547) {
        let b = 3.52624965998911e-02 * a + 0.700383064443688;
        b = b * a + 6.37396220353165; b = b * a + 33.912866078383;
        b = b * a + 112.079291497871; b = b * a + 221.213596169931; b = b * a + 220.206867912376;
        c = e * b;
        b = 8.83883476483184e-02 * a + 1.75566716318264;
        b = b * a + 16.064177579207; b = b * a + 86.7807322029461;
        b = b * a + 296.564248779674; b = b * a + 637.333633378831;
        b = b * a + 793.826512519948; b = b * a + 440.413735824752;
        c = c / b;
      } else {
        let b = a + 0.65; b = a + 4 / b; b = a + 3 / b; b = a + 2 / b; b = a + 1 / b;
        c = e / b / 2.506628274631;
      }
    }
    return x > 0 ? 1 - c : c;
  }
  const pdf = (x) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);

  function bsm(S, K, T, r, s, type) {
    const sq = s * Math.sqrt(T);
    const d1 = (Math.log(S / K) + (r + s * s / 2) * T) / sq;
    const d2 = d1 - sq;
    const df = Math.exp(-r * T);
    const call = type === 'call';
    const price = call ? S * normCdf(d1) - K * df * normCdf(d2) : K * df * normCdf(-d2) - S * normCdf(-d1);
    const delta = call ? normCdf(d1) : normCdf(d1) - 1;
    const gamma = pdf(d1) / (S * sq);
    const vega = S * pdf(d1) * Math.sqrt(T) / 100;
    const theta = (call
      ? -S * pdf(d1) * s / (2 * Math.sqrt(T)) - r * K * df * normCdf(d2)
      : -S * pdf(d1) * s / (2 * Math.sqrt(T)) + r * K * df * normCdf(-d2)) / 365;
    const rho = (call ? K * T * df * normCdf(d2) : -K * T * df * normCdf(-d2)) / 100;
    return { price, delta, gamma, vega, theta, rho };
  }

  function gauss(rng) {           // Box-Muller
    let u = 0, v = 0;
    while (u === 0) u = rng();
    v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function mulberry32(a) {        // générateur à graine : trajectoires stables quand on bouge les curseurs
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  /* ---------- Stratégies (jambes d'options) ---------- */
  const wOf = (K) => Math.max(1, Math.round(K * 0.1));
  function legsOf(type, K) {
    const w = wOf(K);
    switch (type) {
      case 'put': return [{ o: 'put', k: K, q: 1 }];
      case 'straddle': return [{ o: 'call', k: K, q: 1 }, { o: 'put', k: K, q: 1 }];
      case 'strangle': return [{ o: 'put', k: K - w, q: 1 }, { o: 'call', k: K + w, q: 1 }];
      case 'bull': return [{ o: 'call', k: K, q: 1 }, { o: 'call', k: K + w, q: -1 }];
      case 'fly': return [{ o: 'call', k: K - w, q: 1 }, { o: 'call', k: K, q: -2 }, { o: 'call', k: K + w, q: 1 }];
      default: return [{ o: 'call', k: K, q: 1 }];
    }
  }
  const legsNow = () => legsOf(state.type, state.K);
  function valueAt(s, T, legs, field) {
    let v = 0;
    for (const l of legs) v += l.q * bsm(s, l.k, T, state.r, state.sigma, l.o)[field || 'price'];
    return v;
  }
  function payoffAt(s, legs) {
    let v = 0;
    for (const l of legs) v += l.q * (l.o === 'call' ? Math.max(s - l.k, 0) : Math.max(l.k - s, 0));
    return v;
  }
  function greeksOf(legs) {
    const g = { price: 0, delta: 0, gamma: 0, vega: 0, theta: 0, rho: 0 };
    for (const l of legs) { const x = bsm(state.S, l.k, state.T, state.r, state.sigma, l.o); for (const k in g) g[k] += l.q * x[k]; }
    return g;
  }
  function stratStats(legs, prem) {
    const hi = state.K * 3, n = 1500;
    let maxG = -Infinity, maxL = Infinity, prev = null; const be = [];
    for (let i = 0; i <= n; i++) {
      const s = hi * i / n, v = payoffAt(s, legs) - prem;
      if (v > maxG) maxG = v; if (v < maxL) maxL = v;
      if (prev && ((prev.v < 0 && v >= 0) || (prev.v > 0 && v <= 0))) be.push(prev.s + (s - prev.s) * (0 - prev.v) / (v - prev.v));
      prev = { s, v };
    }
    const unlimited = payoffAt(hi, legs) - payoffAt(hi * 0.99, legs) > 1e-9;
    return { maxG, maxL, be, unlimited };
  }

  /* Volatilité implicite : bissection sur σ ∈ [0,01 %, 500 %] */
  function impliedVol(target, S, K, T, r, type) {
    const f = (s) => bsm(S, K, T, r, s, type).price - target;
    let lo = 1e-4, hi = 5;
    if (f(lo) > 0 || f(hi) < 0) return NaN;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (f(mid) > 0) hi = mid; else lo = mid; }
    return (lo + hi) / 2;
  }

  /* ---------- Utilitaires de rendu ---------- */
  const $ = (id) => document.getElementById(id);
  const tr = (o) => (o && typeof o === 'object' && 'fr' in o) ? o[lang] : o;
  const nf = (x, d) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  const sgn = (x, d) => (x >= 0 ? '+' : '−') + nf(Math.abs(x), d);
  const pct = (x, d) => nf(x, d) + (lang === 'fr' ? ' %' : '%');
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';
  const lossCol = () => (isDark() ? '#d77a68' : '#b3402e');

  const SLIDERS = [
    { k: 'S', min: 50, max: 150, step: 1, fmt: (v) => nf(v, 0), label: 's' },
    { k: 'K', min: 50, max: 150, step: 1, fmt: (v) => nf(v, 0), label: 'k' },
    { k: 'T', min: 0.05, max: 2, step: 0.05, fmt: (v) => nf(v, 2), label: 't' },
    { k: 'sigma', min: 0.05, max: 0.8, step: 0.01, fmt: (v) => pct(v * 100, 0), label: 'sigma' },
    { k: 'r', min: 0, max: 0.1, step: 0.0025, fmt: (v) => pct(v * 100, 2), label: 'r' }
  ];
  const STRATS = ['call', 'put', 'straddle', 'strangle', 'bull', 'fly'];
  const MODES = ['price', 'delta', 'gamma', 'vega', 'theta'];

  function build(l) {
    lang = l;
    const U = UI.lab;
    $('lab-tag').textContent = tr(U.tag);
    $('lab-title').innerHTML = tr(U.title);
    $('lab-intro').textContent = tr(U.intro);
    $('lab-struct-title').textContent = tr(U.structure);
    $('lab-price-label').textContent = tr(U.price);
    $('lab-greeks-title').textContent = tr(U.greeks);
    $('lab-chart1-title').textContent = tr(U.pnlTitle);
    $('lab-surf-title').textContent = tr(U.surfTitle);
    $('lab-fan-title').textContent = tr(U.fanTitle);
    $('lab-chart2-title').textContent = tr(U.convTitle);
    $('lab-mc-title').textContent = tr(U.mcTitle);
    $('iv-title').textContent = tr(U.ivTitle);
    $('iv-price-l').textContent = tr(U.ivPrice);
    $('iv-out-l').textContent = tr(U.ivOut);
    $('iv-note').textContent = tr(U.ivNote);
    $('surf-hint').textContent = tr(U.drag);
    $('mc-run').textContent = tr(U.run);
    $('mc-note').textContent = tr(U.note);

    // Choix de la structure
    const typeBox = $('lab-type');
    typeBox.innerHTML = '';
    STRATS.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(state.type === t));
      b.textContent = tr(U.st[t]);
      b.addEventListener('click', () => { state.type = t; resetMC(); build(lang); });
      typeBox.appendChild(b);
    });

    // Mode de la surface 3D
    const modeBox = $('surf-modes');
    modeBox.innerHTML = '';
    MODES.forEach((m) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(state.surf === m));
      b.textContent = tr(U.modes[m]);
      b.addEventListener('click', () => { state.surf = m; $$('#surf-modes button').forEach((x) => x.setAttribute('aria-checked', String(x === b))); updateSurface(); });
      modeBox.appendChild(b);
    });

    // Curseurs
    const box = $('lab-sliders');
    box.innerHTML = '';
    SLIDERS.forEach((sl) => {
      const wrap = document.createElement('div');
      wrap.className = 'slider';
      const id = 'sl-' + sl.k;
      wrap.innerHTML = `<label for="${id}"><span>${tr(U[sl.label])}</span><output id="${id}-o">${sl.fmt(state[sl.k])}</output></label>
        <input type="range" id="${id}" min="${sl.min}" max="${sl.max}" step="${sl.step}" value="${state[sl.k]}">`;
      box.appendChild(wrap);
      wrap.querySelector('input').addEventListener('input', (e) => {
        state[sl.k] = parseFloat(e.target.value);
        $(id + '-o').textContent = sl.fmt(state[sl.k]);
        resetMC();
        update();
      });
    });

    // Sélecteur N
    const sel = $('mc-n');
    sel.innerHTML = '';
    [1000, 10000, 100000, 1000000].forEach((n) => {
      const o = document.createElement('option');
      o.value = n; o.textContent = nf(n, 0) + ' ' + tr(U.paths);
      if (n === state.N) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = () => { state.N = parseInt(sel.value, 10); };
    $('mc-run').onclick = run;

    // Volatilité implicite : saisie d'un prix observé
    $('iv-price').oninput = () => solveIV();

    initFan();
    initPayoffHover();
    initSurface();
    update();
  }
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function resetMC() { mc = null; hist = null; fanReveal = 1; cancelAnimationFrame(raf); cancelAnimationFrame(fanRaf); }

  function update() {
    const U = UI.lab, legs = legsNow();
    const g = greeksOf(legs), prem = g.price;
    $('lab-price').textContent = nf(prem, 3);
    const rows = [
      ['Δ delta', nf(g.delta, 4)], ['Γ gamma', nf(g.gamma, 4)],
      ['ν ' + tr(U.vega), nf(g.vega, 4)], ['Θ ' + tr(U.theta), nf(g.theta, 4)],
      ['ρ ' + tr(U.rho), nf(g.rho, 4)]
    ];
    $('lab-greeks').innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');

    // Description et caractéristiques de la structure
    const st = stratStats(legs, prem);
    const w = wOf(state.K);
    const legTxt = legs.map((l) => `${l.q > 0 ? '+' : '−'}${Math.abs(l.q) > 1 ? Math.abs(l.q) + '×' : ''}${l.o === 'call' ? 'C' : 'P'}(${nf(l.k, 0)})`).join('  ');
    $('lab-struct-desc').innerHTML = `${tr(U.sd[state.type])}${legs.length > 1 ? ` <span class="legs">${legTxt} · w = ${nf(w, 0)}</span>` : ''}`;
    const beTxt = st.be.length ? st.be.map((b) => nf(b, 1)).join(' · ') : '—';
    $('lab-strat').innerHTML = [
      [tr(U.premium), nf(prem, 3)],
      [tr(U.maxGain), st.unlimited ? tr(U.unlimited) : nf(st.maxG, 2)],
      [tr(U.maxLoss), nf(st.maxL, 2)],
      [tr(U.breakeven), beTxt]
    ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');

    // Volatilité implicite : seulement pour un call / un put simple
    const single = state.type === 'call' || state.type === 'put';
    $('iv-box').hidden = !single;
    if (single) { $('iv-price').value = prem.toFixed(3); solveIV(); }

    drawPayoff();
    drawMC();
    renderMCStats();
    drawFan();
    updateSurface();
  }

  function solveIV() {
    const o = $('iv-out'); if (!o) return;
    const v = parseFloat($('iv-price').value);
    if (!isFinite(v)) { o.textContent = '—'; return; }
    const iv = impliedVol(v, state.S, state.K, state.T, state.r, state.type);
    if (!isFinite(iv)) { o.textContent = tr(UI.lab.ivNone); return; }
    const d = (iv - state.sigma) * 100;
    o.innerHTML = `${pct(iv * 100, 2)} <small>${Math.abs(d) < 0.005 ? '= σ' : sgn(d, 2) + ' pts'}</small>`;
  }

  /* ---------- Graphiques 2D ---------- */
  function setup(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function axes(ctx, w, h, m, xmin, xmax, ymin, ymax, xfmt, yfmt, xlog, yticks) {
    const line = css('--line'), muted = css('--text-muted');
    ctx.font = '11px ' + css('--font-main'); ctx.fillStyle = muted; ctx.strokeStyle = line; ctx.lineWidth = 1;
    const X = (x) => m.l + (xlog ? (Math.log10(x) - Math.log10(xmin)) / (Math.log10(xmax) - Math.log10(xmin)) : (x - xmin) / (xmax - xmin)) * (w - m.l - m.r);
    const Y = (y) => h - m.b - (y - ymin) / (ymax - ymin) * (h - m.t - m.b);
    const ticks = yticks || Array.from({ length: 5 }, (_, i) => ymin + (ymax - ymin) * i / 4);
    ticks.forEach((yv) => {
      const y = Y(yv);
      ctx.beginPath(); ctx.moveTo(m.l, y); ctx.lineTo(w - m.r, y); ctx.stroke();
      ctx.textAlign = 'right'; ctx.fillText(yfmt(yv), m.l - 8, y + 4);
    });
    ctx.textAlign = 'center';
    if (xlog) {
      const a = Math.ceil(Math.log10(xmin)), b = Math.floor(Math.log10(xmax));
      for (let e = a; e <= b; e++) { const x = X(Math.pow(10, e)); ctx.fillText(nf(Math.pow(10, e), 0), x, h - m.b + 16); ctx.beginPath(); ctx.moveTo(x, h - m.b); ctx.lineTo(x, h - m.b + 4); ctx.stroke(); }
    } else {
      for (let i = 0; i <= 5; i++) { const xv = xmin + (xmax - xmin) * i / 5; ctx.fillText(xfmt(xv), X(xv), h - m.b + 16); }
    }
    return { X, Y };
  }

  function niceStep(range, n) {
    const raw = range / n, mag = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / mag;
    return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag;
  }

  /* Gain / perte de la structure : aujourd'hui vs échéance */
  let payoffScale = null;
  function drawPayoff() {
    const c = $('chart-payoff'); if (!c) return;
    const { ctx, w, h } = setup(c);
    const U = UI.lab, { S, K, T } = state, legs = legsNow();
    const prem = valueAt(S, T, legs);
    const m = { l: 46, r: 14, t: 14, b: 30 };
    const xmin = K * 0.5, xmax = K * 1.5, N = 140;
    const now = [], exp = [];
    for (let i = 0; i <= N; i++) {
      const s = xmin + (xmax - xmin) * i / N;
      now.push([s, valueAt(s, T, legs) - prem]);
      exp.push([s, payoffAt(s, legs) - prem]);
    }
    let ymin = Math.min(...now.map((p) => p[1]), ...exp.map((p) => p[1]), 0), ymax = Math.max(...now.map((p) => p[1]), ...exp.map((p) => p[1]), 0);
    const pad = (ymax - ymin) * 0.06 || 1; ymin -= pad; ymax += pad;
    const step = niceStep(ymax - ymin, 4);
    ymin = Math.floor(ymin / step) * step; ymax = Math.ceil(ymax / step) * step;
    const yticks = []; for (let v = ymin; v <= ymax + step * 1e-6; v += step) yticks.push(Math.abs(v) < step * 1e-6 ? 0 : v);
    const { X, Y } = axes(ctx, w, h, m, xmin, xmax, ymin, ymax, (v) => nf(v, 0), (v) => nf(v, step < 1 ? 1 : 0), false, yticks);
    payoffScale = { m, xmin, xmax, w, h, X, Y, legs, prem };
    const acc = css('--accent-color'), txt = css('--text-color'), loss = lossCol();
    const y0 = Y(0);
    // zones de gain / perte (courbe d'aujourd'hui)
    const fillZone = (clipTop, color) => {
      ctx.save(); ctx.beginPath();
      if (clipTop) ctx.rect(m.l, m.t, w - m.l - m.r, y0 - m.t); else ctx.rect(m.l, y0, w - m.l - m.r, h - m.b - y0);
      ctx.clip(); ctx.beginPath(); ctx.moveTo(X(now[0][0]), y0);
      now.forEach(([x, y]) => ctx.lineTo(X(x), Y(y))); ctx.lineTo(X(now[N][0]), y0); ctx.closePath();
      ctx.fillStyle = color; ctx.fill(); ctx.restore();
    };
    fillZone(true, isDark() ? 'rgba(185,160,106,.22)' : 'rgba(140,120,83,.20)');
    fillZone(false, isDark() ? 'rgba(215,122,104,.20)' : 'rgba(179,64,46,.14)');
    // ligne zéro
    ctx.strokeStyle = txt; ctx.globalAlpha = .55; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(m.l, y0); ctx.lineTo(w - m.r, y0); ctx.stroke(); ctx.globalAlpha = 1;
    const path = (pts, color, width, dash) => {
      ctx.beginPath(); ctx.setLineDash(dash || []); ctx.lineWidth = width; ctx.strokeStyle = color; ctx.lineJoin = 'round';
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
      ctx.stroke(); ctx.setLineDash([]);
    };
    path(exp, txt, 1.3, [5, 4]);
    path(now, acc, 2.6);
    // seuils de rentabilité à l'échéance
    const st = stratStats(legs, prem);
    st.be.forEach((b) => { if (b < xmin || b > xmax) return; ctx.fillStyle = css('--bg-color'); ctx.strokeStyle = txt; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(X(b), y0, 4, 0, 7); ctx.fill(); ctx.stroke(); });
    // spot courant
    ctx.strokeStyle = acc; ctx.setLineDash([2, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(S), m.t); ctx.lineTo(X(S), h - m.b); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(X(S), y0, 5, 0, 7); ctx.fill();
    // légende
    ctx.font = '11px ' + css('--font-main'); ctx.textAlign = 'left';
    ctx.fillStyle = acc; ctx.fillRect(m.l + 8, m.t + 4, 14, 3); ctx.fillStyle = css('--text-muted'); ctx.fillText(tr(U.pnlNow), m.l + 28, m.t + 9);
    ctx.fillStyle = txt; ctx.fillRect(m.l + 8, m.t + 20, 14, 1.5); ctx.fillStyle = css('--text-muted'); ctx.fillText(tr(U.pnlExp), m.l + 28, m.t + 25);
    // survol : lecture précise
    if (hover !== null) {
      const s = Math.min(xmax, Math.max(xmin, hover));
      const vNow = valueAt(s, T, legs) - prem, vExp = payoffAt(s, legs) - prem;
      ctx.strokeStyle = txt; ctx.globalAlpha = .5; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(s), m.t); ctx.lineTo(X(s), h - m.b); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(X(s), Y(vNow), 4, 0, 7); ctx.fill();
      ctx.fillStyle = txt; ctx.beginPath(); ctx.arc(X(s), Y(vExp), 3.2, 0, 7); ctx.fill();
      ctx.textAlign = 'right'; ctx.font = '600 11px ' + css('--font-main'); ctx.fillStyle = txt;
      ctx.fillText(`S = ${nf(s, 1)}  ·  ${tr(U.pnlNow)} ${sgn(vNow, 2)}  ·  ${tr(U.pnlExp)} ${sgn(vExp, 2)}`, w - m.r - 4, m.t + 9);
    }
  }
  let hoverBound = false;
  function initPayoffHover() {
    const c = $('chart-payoff'); if (!c || hoverBound) return; hoverBound = true;
    const f = (e) => {
      if (!payoffScale) return;
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, p = payoffScale;
      hover = p.xmin + (x - p.m.l) / (p.w - p.m.l - p.m.r) * (p.xmax - p.xmin);
      if (hover < p.xmin || hover > p.xmax) hover = null;
      drawPayoff();
    };
    c.addEventListener('pointermove', f);
    c.addEventListener('pointerleave', () => { hover = null; drawPayoff(); });
  }

  /* Convergence Monte-Carlo vers le prix BSM */
  function drawMC() {
    const c = $('chart-mc'); if (!c) return;
    const { ctx, w, h } = setup(c);
    const U = UI.lab, legs = legsNow();
    const bs = valueAt(state.S, state.T, legs);
    const m = { l: 46, r: 30, t: 14, b: 30 };
    const acc = css('--accent-color'), txt = css('--text-color'), muted = css('--text-muted');
    const maxN = state.N, minN = 10;
    const pts = mc ? mc.pts : [];
    let lo = bs * 0.7, hi = bs * 1.3;
    if (pts.length) { lo = Math.min(lo, ...pts.map((p) => p.m - 1.96 * p.se)); hi = Math.max(hi, ...pts.map((p) => p.m + 1.96 * p.se)); }
    const pad = (hi - lo) * 0.08; lo = Math.max(0, lo - pad); hi += pad;
    const { X, Y } = axes(ctx, w, h, m, minN, maxN, lo, hi, (v) => nf(v, 0), (v) => nf(v, 2), true);
    if (pts.length > 1) {
      ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(X(p.n), Y(p.m + 1.96 * p.se)) : ctx.moveTo(X(p.n), Y(p.m + 1.96 * p.se))));
      for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(X(pts[i].n), Y(pts[i].m - 1.96 * pts[i].se));
      ctx.closePath(); ctx.fillStyle = isDark() ? 'rgba(185,160,106,0.25)' : 'rgba(140,120,83,0.18)'; ctx.fill();
      ctx.beginPath(); ctx.lineWidth = 1.6; ctx.strokeStyle = acc;
      pts.forEach((p, i) => (i ? ctx.lineTo(X(p.n), Y(p.m)) : ctx.moveTo(X(p.n), Y(p.m))));
      ctx.stroke();
    }
    ctx.setLineDash([6, 4]); ctx.lineWidth = 1.4; ctx.strokeStyle = txt;
    ctx.beginPath(); ctx.moveTo(m.l, Y(bs)); ctx.lineTo(w - m.r, Y(bs)); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = '11px ' + css('--font-main'); ctx.textAlign = 'left';
    ctx.fillStyle = txt; ctx.fillRect(m.l + 8, m.t + 6, 14, 1.5); ctx.fillStyle = muted; ctx.fillText(tr(U.bsLine), m.l + 28, m.t + 10);
    ctx.fillStyle = acc; ctx.fillRect(m.l + 8, m.t + 22, 14, 3); ctx.fillStyle = muted; ctx.fillText(tr(U.mcLine) + ' ± ' + tr(U.band), m.l + 28, m.t + 26);
    if (!pts.length) { ctx.textAlign = 'center'; ctx.fillStyle = muted; ctx.font = 'italic 13px ' + css('--font-main'); ctx.fillText('▶ ' + tr(U.run), w / 2, h / 2 + 6); }
  }

  function renderMCStats() {
    const U = UI.lab, bs = valueAt(state.S, state.T, legsNow());
    const last = mc && mc.pts.length ? mc.pts[mc.pts.length - 1] : null;
    const items = last ? [
      [tr(U.mcPrice), nf(last.m, 4)],
      [tr(U.se), nf(last.se, 4)],
      [tr(U.ci), '[' + nf(last.m - 1.96 * last.se, 3) + ' ; ' + nf(last.m + 1.96 * last.se, 3) + ']'],
      [tr(U.err), sgn(last.m - bs, 4)]
    ] : [[tr(U.mcPrice), '—'], [tr(U.se), '—'], [tr(U.ci), '—'], [tr(U.err), '—']];
    $('mc-stats').innerHTML = items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  }

  /* ---------- Éventail de trajectoires + distribution à l'échéance ---------- */
  const FAN = { P: 46, M: 72, cum: null };
  const NB = 44;                                     // classes de l'histogramme
  function initFan() {
    if (FAN.cum) return;
    genFan(mulberry32(20261221));
  }
  function genFan(rng) {
    const { P, M } = FAN, cum = new Float32Array(P * (M + 1));
    for (let p = 0; p < P; p++) { let a = 0; for (let k = 1; k <= M; k++) { a += gauss(rng); cum[p * (M + 1) + k] = a; } }
    FAN.cum = cum;
  }
  function sRange() {
    const { S, T, sigma, r, K } = state, mu = (r - sigma * sigma / 2) * T, sd = sigma * Math.sqrt(T);
    let lo = S * Math.exp(mu - 3 * sd), hi = S * Math.exp(mu + 3 * sd);
    lo = Math.min(lo, K * 0.88, S * 0.95); hi = Math.max(hi, K * 1.12, S * 1.05);
    return { lo, hi };
  }
  function drawFan() {
    const c = $('chart-fan'); if (!c) return;
    const { ctx, w, h } = setup(c);
    const U = UI.lab, { S, T, sigma, r } = state, legs = legsNow();
    const { P, M, cum } = FAN;
    const m = { l: 46, r: 10, t: 14, b: 30 };
    const narrow = w < 520, histW = narrow ? Math.max(60, w * 0.2) : Math.min(150, w * 0.27), gap = narrow ? 10 : 16;
    const plotR = w - m.r - histW - gap, x0 = plotR + gap;
    const { lo, hi } = sRange();
    const X = (t) => m.l + t / T * (plotR - m.l);
    const Y = (s) => h - m.b - (s - lo) / (hi - lo) * (h - m.t - m.b);
    const acc = css('--accent-color'), txt = css('--text-color'), muted = css('--text-muted'), line = css('--line');
    ctx.font = '11px ' + css('--font-main'); ctx.lineWidth = 1;
    // grille & axes
    ctx.strokeStyle = line; ctx.fillStyle = muted; ctx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, y = Y(v); ctx.beginPath(); ctx.moveTo(m.l, y); ctx.lineTo(w - m.r, y); ctx.stroke(); ctx.fillText(nf(v, 0), m.l - 8, y + 4); }
    ctx.textAlign = 'center';
    [0, 0.5, 1].forEach((f) => ctx.fillText(nf(T * f, 2) + (f === 1 ? ' ' + tr(U.year) : ''), X(T * f), h - m.b + 16));
    // strikes
    ctx.setLineDash([5, 4]); ctx.strokeStyle = txt; ctx.globalAlpha = .55;
    [...new Set(legs.map((l) => l.k))].forEach((k) => { if (k < lo || k > hi) return; ctx.beginPath(); ctx.moveTo(m.l, Y(k)); ctx.lineTo(w - m.r, Y(k)); ctx.stroke(); });
    ctx.setLineDash([]); ctx.globalAlpha = 1;
    // trajectoires (clip)
    ctx.save(); ctx.beginPath(); ctx.rect(m.l, m.t, plotR - m.l + 2, h - m.t - m.b); ctx.clip();
    const mu = r - sigma * sigma / 2, sq = sigma * Math.sqrt(T / M);
    const last = Math.max(1, Math.floor(fanReveal * M));
    const pos = [], neg = [];
    for (let p = 0; p < P; p++) { const sT = S * Math.exp(mu * T + sq * cum[p * (M + 1) + M]); (payoffAt(sT, legs) > 1e-9 ? pos : neg).push(p); }
    const draw = (list, color, alpha) => {
      ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = 1; ctx.lineJoin = 'round';
      list.forEach((p) => {
        ctx.beginPath();
        for (let k = 0; k <= last; k++) { const t = T * k / M, s = S * Math.exp(mu * t + sq * cum[p * (M + 1) + k]); (k ? ctx.lineTo(X(t), Y(s)) : ctx.moveTo(X(t), Y(s))); }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };
    draw(neg, muted, .38); draw(pos, acc, .62);
    // trajectoire moyenne S0·e^{rt}
    ctx.setLineDash([2, 3]); ctx.strokeStyle = txt; ctx.lineWidth = 1.4; ctx.beginPath();
    for (let k = 0; k <= last; k++) { const t = T * k / M, s = S * Math.exp(r * t); (k ? ctx.lineTo(X(t), Y(s)) : ctx.moveTo(X(t), Y(s))); }
    ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(X(0), Y(S), 4, 0, 7); ctx.fill();

    // distribution à l'échéance : loi log-normale théorique + histogramme simulé
    const sd = sigma * Math.sqrt(T), muT = (r - sigma * sigma / 2) * T;
    const f = (s) => Math.exp(-Math.pow(Math.log(s / S) - muT, 2) / (2 * sd * sd)) / (s * sd * Math.sqrt(2 * Math.PI));
    let fmax = 0; const curve = [];
    for (let i = 0; i <= 90; i++) { const s = lo + (hi - lo) * i / 90, v = f(s); curve.push([s, v]); if (v > fmax) fmax = v; }
    let hmax = 0, bw = (hi - lo) / NB, dens = null;
    if (hist && hist.n > 0) { dens = Array.from(hist.bins, (b) => b / (hist.n * bw)); hmax = Math.max(...dens); }
    const scale = histW / Math.max(fmax, hmax, 1e-9) * 0.96;
    ctx.strokeStyle = line; ctx.beginPath(); ctx.moveTo(x0, m.t); ctx.lineTo(x0, h - m.b); ctx.stroke();
    if (dens) {
      dens.forEach((d, i) => {
        const s1 = lo + bw * i, s2 = s1 + bw, win = payoffAt((s1 + s2) / 2, legs) > 1e-9;
        ctx.fillStyle = win ? acc : muted; ctx.globalAlpha = win ? .6 : .3;
        ctx.fillRect(x0, Y(s2), d * scale, Math.max(1, Y(s1) - Y(s2) - 1));
      });
      ctx.globalAlpha = 1;
    } else {
      ctx.beginPath(); ctx.moveTo(x0, Y(lo));
      curve.forEach(([s, v]) => ctx.lineTo(x0 + v * scale, Y(s))); ctx.lineTo(x0, Y(hi)); ctx.closePath();
      ctx.fillStyle = isDark() ? 'rgba(185,160,106,.18)' : 'rgba(140,120,83,.14)'; ctx.fill();
    }
    ctx.setLineDash([5, 3]); ctx.lineWidth = 1.5; ctx.strokeStyle = txt; ctx.beginPath();
    curve.forEach(([s, v], i) => (i ? ctx.lineTo(x0 + v * scale, Y(s)) : ctx.moveTo(x0 + v * scale, Y(s))));
    ctx.stroke(); ctx.setLineDash([]);
    if (!narrow) { ctx.fillStyle = muted; ctx.textAlign = 'left'; ctx.font = '600 10px ' + css('--font-main'); ctx.fillText(tr(hist ? U.histSim : U.histTheo).toUpperCase(), x0 + 6, m.t + 8); }
    // légende
    ctx.font = '11px ' + css('--font-main');
    ctx.fillStyle = acc; ctx.fillRect(m.l + 8, m.t + 4, 14, 3); ctx.fillStyle = muted; ctx.fillText(narrow ? tr(U.pathsLeg).split(' (')[0] : tr(U.pathsLeg), m.l + 28, m.t + 9);
    ctx.fillStyle = txt; ctx.fillRect(m.l + 8, m.t + 20, 14, 1.5); ctx.fillStyle = muted; ctx.fillText(tr(U.strikeLeg), m.l + 28, m.t + 25);
  }
  function animateFan() {
    cancelAnimationFrame(fanRaf);
    if (reduced) { fanReveal = 1; drawFan(); return; }
    fanReveal = 0; const t0 = performance.now();
    const step = (now) => { fanReveal = Math.min(1, (now - t0) / 1300); drawFan(); if (fanReveal < 1) fanRaf = requestAnimationFrame(step); };
    fanRaf = requestAnimationFrame(step);
  }

  /* ---------- Simulation par lots (animée) ---------- */
  function run() {
    cancelAnimationFrame(raf);
    const { S, T, sigma, r, N } = state, legs = legsNow();
    const drift = (r - sigma * sigma / 2) * T, vol = sigma * Math.sqrt(T), df = Math.exp(-r * T);
    const nl = legs.length, lo0 = sRange(), bw = (lo0.hi - lo0.lo) / NB;
    // nouveaux tirages pour l'éventail
    genFan(Math.random); animateFan();
    const checks = [];
    const nPts = 48;
    for (let i = 0; i <= nPts; i++) checks.push(Math.round(Math.pow(10, Math.log10(10) + (Math.log10(N) - 1) * i / nPts)));
    const uniq = [...new Set(checks)];
    let n = 0, sum = 0, sum2 = 0, ci = 0;
    mc = { pts: [] };
    hist = { bins: new Float64Array(NB), n: 0 };
    const batch = Math.max(2000, Math.floor(N / 60));
    function step() {
      const target = Math.min(N, n + batch);
      for (; n < target; n++) {
        const st = S * Math.exp(drift + vol * gauss(Math.random));
        let pay = 0;
        for (let j = 0; j < nl; j++) { const l = legs[j]; pay += l.q * (l.o === 'call' ? (st > l.k ? st - l.k : 0) : (st < l.k ? l.k - st : 0)); }
        pay *= df;
        sum += pay; sum2 += pay * pay;
        const b = Math.floor((st - lo0.lo) / bw); if (b >= 0 && b < NB) hist.bins[b]++;
        hist.n++;
        if (n + 1 === uniq[ci]) {
          const cnt = n + 1, mean = sum / cnt;
          const variance = Math.max(sum2 / cnt - mean * mean, 0) * cnt / Math.max(cnt - 1, 1);
          mc.pts.push({ n: cnt, m: mean, se: Math.sqrt(variance / cnt) });
          ci++;
        }
      }
      drawMC(); renderMCStats(); if (fanReveal >= 1) drawFan();
      if (n < N) raf = requestAnimationFrame(step);
    }
    step();
  }

  /* ---------- Surface 3D (Three.js) ---------- */
  const SURF = { ok: false, failed: false, vis: false, dirty: true, theta: 0.62, phi: 0.5, rad: 4.1, drag: false, last: 0, NX: 40, NZ: 40 };
  const TMIN = 0.04, TMAX = 2;
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  function rampStops() {
    return isDark() ? [hex('#4a3d25'), hex('#B9A06A'), hex('#F6EBCB')] : [hex('#E4D8BC'), hex('#B09560'), hex('#43341A')];
  }
  function rampAt(stops, t) {
    t = Math.min(1, Math.max(0, t));
    const p = t * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(p)), f = p - i;
    return stops[i].map((a, k) => (a + (stops[i + 1][k] - a) * f) / 255);
  }
  function makeLabel(text, color) {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64;
    const g = cv.getContext('2d'); g.font = '600 26px ' + css('--font-main'); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = color; g.fillText(text, 128, 34);
    const tex = new THREE.CanvasTexture(cv);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(0.9, 0.225, 1); sp.renderOrder = 10;
    return sp;
  }
  function initSurface() {
    const wrap = $('surface-wrap');
    if (!wrap || SURF.ok || SURF.failed) return;
    if (!window.THREE) { SURF.failed = true; return; }
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch (e) { SURF.failed = true; $('surface-card').hidden = true; return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', tr(UI.lab.surfAria));
    wrap.insertBefore(renderer.domElement, wrap.firstChild);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const dl = new THREE.DirectionalLight(0xffffff, 0.6); dl.position.set(2, 3.5, 1.5); scene.add(dl);

    const { NX, NZ } = SURF, nv = (NX + 1) * (NZ + 1);
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(new Float32Array(nv * 3), 3);
    const colAttr = new THREE.BufferAttribute(new Float32Array(nv * 3), 3);
    geo.setAttribute('position', posAttr); geo.setAttribute('color', colAttr);
    const idx = [];
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
    scene.add(mesh);
    // fil de fer (une ligne sur 4) partageant les sommets
    const lidx = [];
    for (let j = 0; j <= NZ; j += 4) for (let i = 0; i < NX; i++) lidx.push(j * (NX + 1) + i, j * (NX + 1) + i + 1);
    for (let i = 0; i <= NX; i += 4) for (let j = 0; j < NZ; j++) lidx.push(j * (NX + 1) + i, (j + 1) * (NX + 1) + i);
    const lgeo = new THREE.BufferGeometry(); lgeo.setAttribute('position', posAttr); lgeo.setIndex(lidx);
    const lines = new THREE.LineSegments(lgeo, new THREE.LineBasicMaterial({ transparent: true, opacity: 0.28 }));
    scene.add(lines);
    const grid = new THREE.GridHelper(2, 8); grid.material.transparent = true; grid.material.opacity = 0.35; scene.add(grid);
    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 20), new THREE.MeshBasicMaterial());
    scene.add(marker);
    const dropGeo = new THREE.BufferGeometry(); dropGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    const drop = new THREE.Line(dropGeo, new THREE.LineBasicMaterial({ transparent: true, opacity: 0.7 })); scene.add(drop);
    const labels = new THREE.Group(); scene.add(labels);

    Object.assign(SURF, { ok: true, renderer, scene, camera, geo, posAttr, colAttr, mesh, lines, grid, marker, drop, dropGeo, labels, labelKey: '' });

    const size = () => {
      const w = wrap.clientWidth, h = wrap.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; SURF.rad = 5.1 * Math.pow(Math.max(1, 1.4 / (w / h)), 0.95); camera.updateProjectionMatrix(); SURF.dirty = true;
    };
    size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(wrap); else window.addEventListener('resize', size);

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', (e) => { SURF.drag = true; SURF.lx = e.clientX; SURF.ly = e.clientY; SURF.last = performance.now(); try { dom.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ } });
    dom.addEventListener('pointermove', (e) => {
      if (!SURF.drag) return;
      SURF.theta -= (e.clientX - SURF.lx) * 0.008; SURF.phi = Math.min(1.45, Math.max(0.06, SURF.phi + (e.clientY - SURF.ly) * 0.006));
      SURF.lx = e.clientX; SURF.ly = e.clientY; SURF.last = performance.now(); SURF.dirty = true;
    });
    const end = () => { SURF.drag = false; SURF.last = performance.now(); };
    dom.addEventListener('pointerup', end); dom.addEventListener('pointercancel', end);

    // La boucle ne tourne que lorsque la scène est visible
    const SPIN = 0.03;                // radians par seconde : un tour en 3 min 30
    let prevT = 0;
    const loop = (now) => {
      if (!SURF.vis) { SURF.running = false; prevT = 0; return; }
      const dt = prevT && now ? Math.min(0.1, (now - prevT) / 1000) : 0; if (now) prevT = now;
      requestAnimationFrame(loop);
      if (!reduced && !SURF.drag && performance.now() - SURF.last > 3500) { SURF.theta += SPIN * dt; SURF.dirty = true; }
      if (SURF.dirty) {
        const r = SURF.rad, c = Math.cos(SURF.phi);
        camera.position.set(r * c * Math.sin(SURF.theta), 0.3 + r * Math.sin(SURF.phi), r * c * Math.cos(SURF.theta));
        camera.lookAt(0, 0.16, 0);
        renderer.render(scene, camera); SURF.dirty = false;
      }
    };
    const io = new IntersectionObserver((en) => { SURF.vis = en[0].isIntersecting; if (SURF.vis && !SURF.running) { SURF.running = true; SURF.dirty = true; loop(); } });
    io.observe(wrap);
  }

  function updateSurface() {
    if (!SURF.ok) return;
    const { NX, NZ, posAttr, colAttr } = SURF;
    const legs = legsNow(), mode = state.surf, K = state.K;
    const smin = K * 0.5, smax = K * 1.5;
    const vals = new Float32Array((NX + 1) * (NZ + 1));
    let vmin = Infinity, vmax = -Infinity;
    for (let j = 0; j <= NZ; j++) {
      const T = TMIN + (TMAX - TMIN) * j / NZ;
      for (let i = 0; i <= NX; i++) {
        const v = valueAt(smin + (smax - smin) * i / NX, T, legs, mode);
        vals[j * (NX + 1) + i] = v; if (v < vmin) vmin = v; if (v > vmax) vmax = v;
      }
    }
    const range = (vmax - vmin) || 1, stops = rampStops();
    const P = posAttr.array, C = colAttr.array;
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
      const k = j * (NX + 1) + i, t = (vals[k] - vmin) / range, col = rampAt(stops, t);
      P[k * 3] = -1 + 2 * i / NX; P[k * 3 + 1] = t * 1.05; P[k * 3 + 2] = 1 - 2 * j / NZ;
      C[k * 3] = col[0]; C[k * 3 + 1] = col[1]; C[k * 3 + 2] = col[2];
    }
    posAttr.needsUpdate = true; colAttr.needsUpdate = true; SURF.geo.computeVertexNormals();
    // couleurs liées au thème
    const txt = css('--text-color'), line = css('--line');
    SURF.lines.material.color.set(txt); SURF.grid.material.color.set(txt); SURF.drop.material.color.set(txt); SURF.marker.material.color.set(txt);
    // repère du point courant
    const sx = Math.min(smax, Math.max(smin, state.S)), tt = Math.min(TMAX, Math.max(TMIN, state.T));
    const cur = valueAt(sx, tt, legs, mode), t = (cur - vmin) / range;
    const mx = -1 + 2 * (sx - smin) / (smax - smin), mz = 1 - 2 * (tt - TMIN) / (TMAX - TMIN);
    SURF.marker.position.set(mx, t * 1.05, mz);
    const dp = SURF.dropGeo.attributes.position.array; dp[0] = mx; dp[1] = 0; dp[2] = mz; dp[3] = mx; dp[4] = t * 1.05; dp[5] = mz;
    SURF.dropGeo.attributes.position.needsUpdate = true;
    // légende & étiquettes
    const fmtV = (v) => nf(v, mode === 'gamma' ? 4 : mode === 'delta' || mode === 'theta' || mode === 'vega' ? 3 : 2);
    $('surf-min').textContent = fmtV(vmin); $('surf-max').textContent = fmtV(vmax);
    $('surf-now').textContent = `${tr(UI.lab.modes[mode])} = ${fmtV(cur)}`;
    $('surf-ramp').style.background = `linear-gradient(90deg, rgb(${stops[0].join(',')}), rgb(${stops[1].join(',')}), rgb(${stops[2].join(',')}))`;
    const key = [lang, mode, K, isDark()].join('|');
    if (key !== SURF.labelKey) {
      SURF.labelKey = key;
      while (SURF.labels.children.length) { const s = SURF.labels.children[0]; SURF.labels.remove(s); s.material.map.dispose(); s.material.dispose(); }
      const col = isDark() ? '#EFE9DC' : '#1A1A1A', U = UI.lab;
      const add = (txtL, x, y, z) => { const s = makeLabel(txtL, col); s.position.set(x, y, z); SURF.labels.add(s); };
      add(tr(U.axS) + ' →', 0, -0.02, 1.34); add(nf(smin, 0), -1, -0.02, 1.15); add(nf(smax, 0), 1, -0.02, 1.15);
      add(tr(U.axT) + ' →', 1.5, -0.02, 0); add(nf(TMIN, 2) + ' ' + tr(U.year), 1.3, -0.02, 1); add(nf(TMAX, 0) + ' ' + tr(U.years), 1.3, -0.02, -1);
      add(tr(U.modes[mode]), 0, 1.32, 0);
    }
    SURF.dirty = true;
  }

  window.addEventListener('resize', () => { if ($('chart-payoff')) { drawPayoff(); drawMC(); drawFan(); } });

  return { build, redraw: () => { drawPayoff(); drawMC(); drawFan(); if (SURF.ok) { SURF.labelKey = ''; updateSurface(); } }, bsm };
})();
