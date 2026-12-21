/* Lab : pricer Black-Scholes-Merton + Monte-Carlo, 100 % côté navigateur. */
window.Lab = (function () {
  const state = { type: 'call', S: 100, K: 100, T: 1, sigma: 0.2, r: 0.03, N: 10000 };
  let lang = 'fr';
  let mc = null;            // résultat de la dernière simulation
  let raf = 0;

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

  function gauss() {           // Box-Muller
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  /* ---------- Rendu ---------- */
  const $ = (id) => document.getElementById(id);
  const tr = (o) => (o && typeof o === 'object' && 'fr' in o) ? o[lang] : o;
  const nf = (x, d) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

  const SLIDERS = [
    { k: 'S', min: 50, max: 150, step: 1, fmt: (v) => nf(v, 0), label: 's' },
    { k: 'K', min: 50, max: 150, step: 1, fmt: (v) => nf(v, 0), label: 'k' },
    { k: 'T', min: 0.05, max: 3, step: 0.05, fmt: (v) => nf(v, 2), label: 't' },
    { k: 'sigma', min: 0.05, max: 0.8, step: 0.01, fmt: (v) => nf(v * 100, 0) + ' %', label: 'sigma' },
    { k: 'r', min: 0, max: 0.1, step: 0.0025, fmt: (v) => nf(v * 100, 2) + ' %', label: 'r' }
  ];

  function build(l) {
    lang = l;
    const U = UI.lab;
    $('lab-tag').textContent = tr(U.tag);
    $('lab-title').innerHTML = tr(U.title);
    $('lab-intro').textContent = tr(U.intro);
    $('lab-price-label').textContent = tr(U.price);
    $('lab-greeks-title').textContent = tr(U.greeks);
    $('lab-chart1-title').textContent = tr(U.chart1);
    $('lab-chart2-title').textContent = tr(U.chart2);
    $('mc-run').textContent = tr(U.run);
    $('mc-note').textContent = tr(U.note);

    // Call / Put
    const typeBox = $('lab-type');
    typeBox.innerHTML = '';
    ['call', 'put'].forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(state.type === t));
      b.textContent = tr(U[t]);
      b.addEventListener('click', () => { state.type = t; mc = null; update(); build(lang); });
      typeBox.appendChild(b);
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
        mc = null;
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
    update();
  }

  function update() {
    const U = UI.lab;
    const g = bsm(state.S, state.K, state.T, state.r, state.sigma, state.type);
    $('lab-price').textContent = nf(g.price, 3);
    const rows = [
      ['Δ delta', nf(g.delta, 4)], ['Γ gamma', nf(g.gamma, 4)],
      ['ν ' + tr(U.vega), nf(g.vega, 4)], ['Θ ' + tr(U.theta), nf(g.theta, 4)],
      ['ρ ' + tr(U.rho), nf(g.rho, 4)]
    ];
    $('lab-greeks').innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    drawPayoff();
    drawMC();
    renderMCStats();
  }

  /* ---------- Graphiques ---------- */
  function setup(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function axes(ctx, w, h, m, xmin, xmax, ymin, ymax, xfmt, yfmt, xlog) {
    const line = css('--line'), muted = css('--text-muted');
    ctx.font = '11px ' + css('--font-main'); ctx.fillStyle = muted; ctx.strokeStyle = line; ctx.lineWidth = 1;
    const X = (x) => m.l + (xlog ? (Math.log10(x) - Math.log10(xmin)) / (Math.log10(xmax) - Math.log10(xmin)) : (x - xmin) / (xmax - xmin)) * (w - m.l - m.r);
    const Y = (y) => h - m.b - (y - ymin) / (ymax - ymin) * (h - m.t - m.b);
    for (let i = 0; i <= 4; i++) {
      const yv = ymin + (ymax - ymin) * i / 4, y = Y(yv);
      ctx.beginPath(); ctx.moveTo(m.l, y); ctx.lineTo(w - m.r, y); ctx.stroke();
      ctx.textAlign = 'right'; ctx.fillText(yfmt(yv), m.l - 8, y + 4);
    }
    ctx.textAlign = 'center';
    if (xlog) {
      const a = Math.ceil(Math.log10(xmin)), b = Math.floor(Math.log10(xmax));
      for (let e = a; e <= b; e++) { const x = X(Math.pow(10, e)); ctx.fillText(nf(Math.pow(10, e), 0), x, h - m.b + 16); ctx.beginPath(); ctx.moveTo(x, h - m.b); ctx.lineTo(x, h - m.b + 4); ctx.stroke(); }
    } else {
      for (let i = 0; i <= 5; i++) { const xv = xmin + (xmax - xmin) * i / 5; ctx.fillText(xfmt(xv), X(xv), h - m.b + 16); }
    }
    return { X, Y };
  }

  function drawPayoff() {
    const c = $('chart-payoff'); if (!c) return;
    const { ctx, w, h } = setup(c);
    const U = UI.lab, { S, K, T, sigma, r, type } = state;
    const m = { l: 46, r: 14, t: 14, b: 30 };
    const xmin = K * 0.5, xmax = K * 1.5, N = 120;
    const now = [], exp = [];
    for (let i = 0; i <= N; i++) {
      const s = xmin + (xmax - xmin) * i / N;
      now.push([s, bsm(s, K, T, r, sigma, type).price]);
      exp.push([s, type === 'call' ? Math.max(s - K, 0) : Math.max(K - s, 0)]);
    }
    const ymax = Math.max(...now.map((p) => p[1]), ...exp.map((p) => p[1])) * 1.08 || 1;
    const { X, Y } = axes(ctx, w, h, m, xmin, xmax, 0, ymax, (v) => nf(v, 0), (v) => nf(v, 0));
    const acc = css('--accent-color'), txt = css('--text-color');
    const path = (pts, color, width, dash) => {
      ctx.beginPath(); ctx.setLineDash(dash || []); ctx.lineWidth = width; ctx.strokeStyle = color;
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
      ctx.stroke(); ctx.setLineDash([]);
    };
    path(exp, txt, 1.3, [5, 4]);
    path(now, acc, 2.4);
    // spot courant
    const cur = bsm(S, K, T, r, sigma, type).price;
    ctx.strokeStyle = acc; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X(S), m.t); ctx.lineTo(X(S), h - m.b); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(X(S), Y(cur), 5, 0, 7); ctx.fill();
    // légende
    ctx.font = '11px ' + css('--font-main'); ctx.textAlign = 'left';
    ctx.fillStyle = acc; ctx.fillRect(m.l + 8, m.t + 4, 14, 3); ctx.fillStyle = css('--text-muted'); ctx.fillText(tr(U.chart1a), m.l + 28, m.t + 9);
    ctx.fillStyle = txt; ctx.fillRect(m.l + 8, m.t + 20, 14, 1.5); ctx.fillStyle = css('--text-muted'); ctx.fillText(tr(U.chart1b), m.l + 28, m.t + 25);
  }

  function drawMC() {
    const c = $('chart-mc'); if (!c) return;
    const { ctx, w, h } = setup(c);
    const U = UI.lab, { S, K, T, sigma, r, type } = state;
    const bs = bsm(S, K, T, r, sigma, type).price;
    const m = { l: 46, r: 30, t: 14, b: 30 };
    const acc = css('--accent-color'), txt = css('--text-color'), muted = css('--text-muted');
    const maxN = state.N, minN = 10;
    const pts = mc ? mc.pts : [];
    // échelle verticale
    let lo = bs * 0.7, hi = bs * 1.3;
    if (pts.length) { lo = Math.min(lo, ...pts.map((p) => p.m - 1.96 * p.se)); hi = Math.max(hi, ...pts.map((p) => p.m + 1.96 * p.se)); }
    const pad = (hi - lo) * 0.08; lo = Math.max(0, lo - pad); hi += pad;
    const { X, Y } = axes(ctx, w, h, m, minN, maxN, lo, hi, (v) => nf(v, 0), (v) => nf(v, 2), true);
    // bande IC
    if (pts.length > 1) {
      ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(X(p.n), Y(p.m + 1.96 * p.se)) : ctx.moveTo(X(p.n), Y(p.m + 1.96 * p.se))));
      for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(X(pts[i].n), Y(pts[i].m - 1.96 * pts[i].se));
      ctx.closePath(); ctx.fillStyle = 'rgba(140,120,83,0.18)'; ctx.fill();
      ctx.beginPath(); ctx.lineWidth = 1.6; ctx.strokeStyle = acc;
      pts.forEach((p, i) => (i ? ctx.lineTo(X(p.n), Y(p.m)) : ctx.moveTo(X(p.n), Y(p.m))));
      ctx.stroke();
    }
    // BSM exact
    ctx.setLineDash([6, 4]); ctx.lineWidth = 1.4; ctx.strokeStyle = txt;
    ctx.beginPath(); ctx.moveTo(m.l, Y(bs)); ctx.lineTo(w - m.r, Y(bs)); ctx.stroke(); ctx.setLineDash([]);
    // légende
    ctx.font = '11px ' + css('--font-main'); ctx.textAlign = 'left';
    ctx.fillStyle = txt; ctx.fillRect(m.l + 8, m.t + 6, 14, 1.5); ctx.fillStyle = muted; ctx.fillText(tr(U.bsLine), m.l + 28, m.t + 10);
    ctx.fillStyle = acc; ctx.fillRect(m.l + 8, m.t + 22, 14, 3); ctx.fillStyle = muted; ctx.fillText(tr(U.mcLine) + ' ± ' + tr(U.band), m.l + 28, m.t + 26);
    if (!pts.length) { ctx.textAlign = 'center'; ctx.fillStyle = muted; ctx.font = 'italic 13px ' + css('--font-main'); ctx.fillText('▶ ' + tr(U.run), w / 2, h / 2 + 6); }
  }

  function renderMCStats() {
    const U = UI.lab, bs = bsm(state.S, state.K, state.T, state.r, state.sigma, state.type).price;
    const last = mc && mc.pts.length ? mc.pts[mc.pts.length - 1] : null;
    const items = last ? [
      [tr(U.mcPrice), nf(last.m, 4)],
      [tr(U.se), nf(last.se, 4)],
      [tr(U.ci), '[' + nf(last.m - 1.96 * last.se, 3) + ' ; ' + nf(last.m + 1.96 * last.se, 3) + ']'],
      [tr(U.err), (last.m - bs >= 0 ? '+' : '') + nf(last.m - bs, 4)]
    ] : [[tr(U.mcPrice), '—'], [tr(U.se), '—'], [tr(U.ci), '—'], [tr(U.err), '—']];
    $('mc-stats').innerHTML = items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  }

  /* ---------- Simulation par lots (animée) ---------- */
  function run() {
    cancelAnimationFrame(raf);
    const { S, K, T, sigma, r, type, N } = state;
    const drift = (r - sigma * sigma / 2) * T, vol = sigma * Math.sqrt(T), df = Math.exp(-r * T);
    // points de contrôle log-espacés
    const checks = [];
    const nPts = 48;
    for (let i = 0; i <= nPts; i++) checks.push(Math.round(Math.pow(10, Math.log10(10) + (Math.log10(N) - 1) * i / nPts)));
    const uniq = [...new Set(checks)];
    let n = 0, sum = 0, sum2 = 0, ci = 0;
    mc = { pts: [] };
    const batch = Math.max(2000, Math.floor(N / 60));
    function step() {
      const target = Math.min(N, n + batch);
      for (; n < target; n++) {
        const st = S * Math.exp(drift + vol * gauss());
        const pay = df * (type === 'call' ? Math.max(st - K, 0) : Math.max(K - st, 0));
        sum += pay; sum2 += pay * pay;
        if (n + 1 === uniq[ci]) {
          const cnt = n + 1, mean = sum / cnt;
          const variance = Math.max(sum2 / cnt - mean * mean, 0) * cnt / Math.max(cnt - 1, 1);
          mc.pts.push({ n: cnt, m: mean, se: Math.sqrt(variance / cnt) });
          ci++;
        }
      }
      drawMC(); renderMCStats();
      if (n < N) raf = requestAnimationFrame(step);
    }
    step();
  }

  window.addEventListener('resize', () => { if ($('chart-payoff')) { drawPayoff(); drawMC(); } });

  return { build, redraw: () => { drawPayoff(); drawMC(); }, bsm };
})();
