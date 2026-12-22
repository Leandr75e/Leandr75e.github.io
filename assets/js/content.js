/* ============================================================
   CONTENU DU SITE — tout le texte est ici (FR / EN).
   Pour modifier le site, on change ce fichier : le reste (design,
   animations, mécaniques) lit ces données et se reconstruit seul.
   ============================================================ */

const L = (fr, en) => ({ fr, en });
const GITHUB = 'https://github.com/Leandr75e';

/* ---------- Textes d'interface ---------- */
const UI = {
  nav: {
    profil: L('Profil', 'Profile'),
    parcours: L('Parcours', 'Experience'),
    lab: L('Lab', 'Lab'),
    projets: L('Projets', 'Projects'),
    contact: L('Contact', 'Contact')
  },
  hero: {
    tag: L('Ingénierie financière · Titrisation · IA', 'Financial Engineering · Securitisation · AI'),
    role: L(
      'Apprenti Assistant Titrisation — Crédit Agricole CIB (Global Markets Division)<br>Master 272 Ingénierie économique et financière — Paris Dauphine-PSL',
      'Securitisation Assistant (Apprenticeship) — Crédit Agricole CIB (Global Markets Division)<br>Master 272 Economic &amp; Financial Engineering — Paris Dauphine-PSL'
    ),
    intro: L(
      'Je relie la finance de marché et le code : produits dérivés, titrisation ABCP, modélisation quantitative, machine learning et automatisation. Ce que je présente ici est construit, testé et, quand c’est possible, en ligne.',
      'I bridge capital markets and code: derivatives, ABCP securitisation, quantitative modelling, machine learning and automation. Everything shown here is built, tested and, whenever possible, live.'
    ),
    cta1: L('Voir mes projets', 'See My Projects'),
    cta2: L('Me contacter', 'Get in Touch'),
    hint: L('Astuce : cliquez sur mon nom · déplacez les cartes', 'Tip: click my name · drag the cards around'),
    scroll: L('Défiler', 'Scroll'),
    stats: [
      { h: L('Master Ingénierie Économique et Financière', 'Master’s in Economic & Financial Engineering'), p: 'Paris Dauphine — PSL' },
      { h: L('Assistant Titrisation — Global Markets Division', 'Securitisation Assistant — Global Markets Division'), p: 'Crédit Agricole CIB' },
      { h: L('Monte-Carlo, MBG, modèle de Merton, Machine Learning', 'Monte-Carlo, GBM, Merton Model, Machine Learning'), p: L('Modélisation & Simulation', 'Modelling & Simulation') }
    ]
  },
  profil: {
    tag: L('01 // Profil', '01 // Profile'),
    title: L('Vision & <span class="italic">compétences</span>', 'Vision &amp; <span class="italic">Skills</span>')
  },
  parcours: {
    tag: L('02 // Parcours', '02 // Experience'),
    title: L('Immersion <span class="italic">professionnelle</span>', 'Professional <span class="italic">Immersion</span>'),
    tabExp: L('Expérience', 'Experience'),
    tabEdu: L('Formation', 'Education')
  },
  lab: {
    tag: L('03 // Laboratoire', '03 // Laboratory'),
    title: L('Un desk de pricing <span class="italic">dans votre navigateur.</span>', 'A pricing desk <span class="italic">in your browser.</span>'),
    intro: L(
      'Black-Scholes-Merton exact, grecques, stratégies d’options, surface 3D, inversion de volatilité implicite et Monte-Carlo qui converge sous vos yeux. Mêmes formules que mes dépôts Python, réécrites en JavaScript : aucun serveur, tout se calcule ici. Bougez les curseurs, choisissez une structure, faites tourner la surface.',
      'Exact Black-Scholes-Merton, Greeks, option strategies, a 3D surface, implied-volatility inversion and a Monte-Carlo converging before your eyes. Same formulas as my Python repositories, rewritten in JavaScript: no server, everything is computed right here. Move the sliders, pick a structure, spin the surface.'
    ),
    structure: L('Structure', 'Structure'),
    st: {
      call: L('Call', 'Call'), put: L('Put', 'Put'), straddle: L('Straddle', 'Straddle'),
      strangle: L('Strangle', 'Strangle'), bull: L('Call spread', 'Call spread'), fly: L('Papillon', 'Butterfly')
    },
    sd: {
      call: L('Droit d’acheter à K : gain illimité à la hausse, perte limitée à la prime.', 'Right to buy at K: unlimited upside, loss capped at the premium.'),
      put: L('Droit de vendre à K : protège contre la baisse, perte limitée à la prime.', 'Right to sell at K: protects against a fall, loss capped at the premium.'),
      straddle: L('Call + put au même strike : on parie sur l’ampleur du mouvement, pas sur sa direction.', 'Call + put at the same strike: a bet on the size of the move, not its direction.'),
      strangle: L('Put et call hors de la monnaie : moins cher que le straddle, mais il faut un mouvement plus fort.', 'Out-of-the-money put and call: cheaper than a straddle, but it needs a bigger move.'),
      bull: L('Achat d’un call K, vente d’un call K + w : gain plafonné, prime réduite.', 'Buy a call at K, sell a call at K + w: capped gain, reduced premium.'),
      fly: L('Deux ailes achetées, deux options centrales vendues : on parie que le spot reste près de K.', 'Two wings bought, two central options sold: a bet that spot stays near K.')
    },
    s: L('Spot S₀', 'Spot S₀'), k: L('Strike K', 'Strike K'), t: L('Maturité T (ans)', 'Maturity T (years)'),
    sigma: L('Volatilité σ', 'Volatility σ'), r: L('Taux sans risque r', 'Risk-free rate r'),
    price: L('Prime BSM', 'BSM premium'),
    premium: L('Prime nette', 'Net premium'), maxGain: L('Gain max.', 'Max gain'), maxLoss: L('Perte max.', 'Max loss'),
    breakeven: L('Seuils de rentabilité', 'Break-evens'), unlimited: L('illimité', 'unlimited'),
    greeks: L('Grecques de la structure', 'Greeks of the structure'),
    vega: L('véga (par pt de vol)', 'vega (per vol pt)'), theta: L('thêta (par jour)', 'theta (per day)'), rho: L('rho (par pt de taux)', 'rho (per rate pt)'),
    ivTitle: L('Volatilité implicite', 'Implied volatility'),
    ivPrice: L('Prix de marché observé', 'Observed market price'),
    ivOut: L('σ implicite', 'Implied σ'),
    ivNone: L('hors bornes', 'out of bounds'),
    ivNote: L('Modifiez le prix : Black-Scholes est inversé numériquement (bissection). C’est le problème que mon modèle de machine learning cherche à approximer.', 'Edit the price: Black-Scholes is inverted numerically (bisection). It is the problem my machine-learning model tries to approximate.'),
    pnlTitle: L('Gain / perte selon le spot', 'Profit / loss vs spot'),
    pnlNow: L('Aujourd’hui', 'Today'), pnlExp: L('À l’échéance', 'At expiry'),
    surfTitle: L('Surface 3D : valeur selon spot × maturité', '3D surface: value vs spot × maturity'),
    surfAria: L('Surface 3D interactive de la valeur de la structure', 'Interactive 3D surface of the structure value'),
    modes: { price: L('Prix', 'Price'), delta: L('Delta', 'Delta'), gamma: L('Gamma', 'Gamma'), vega: L('Véga', 'Vega'), theta: L('Thêta', 'Theta') },
    axS: L('Spot', 'Spot'), axT: L('Maturité', 'Maturity'),
    drag: L('↻ glisser pour tourner', '↻ drag to rotate'),
    mcTitle: L('Monte-Carlo : du hasard au prix', 'Monte-Carlo: from randomness to a price'),
    fanTitle: L('Trajectoires simulées & distribution à l’échéance', 'Simulated paths & distribution at expiry'),
    convTitle: L('Convergence vers Black-Scholes', 'Convergence to Black-Scholes'),
    pathsLeg: L('Trajectoires (gagnantes en bronze)', 'Paths (winners in bronze)'), strikeLeg: L('Strike(s)', 'Strike(s)'),
    histSim: L('Simulé vs log-normale', 'Simulated vs lognormal'), histTheo: L('Loi log-normale', 'Lognormal law'),
    run: L('Lancer la simulation', 'Run simulation'),
    paths: L('trajectoires', 'paths'),
    mcPrice: L('Estimation MC', 'MC estimate'),
    se: L('Erreur standard', 'Standard error'),
    ci: L('IC à 95 %', '95% CI'),
    err: L('Écart vs BSM', 'Gap vs BSM'),
    note: L('Les trajectoires de gauche utilisent un mouvement brownien géométrique ; l’histogramme se superpose à la loi log-normale théorique. Convergence en 1/√N : pour diviser l’erreur par 10, il faut 100 fois plus de trajectoires.', 'The paths on the left follow a geometric Brownian motion; the histogram overlays the theoretical lognormal law. Convergence is 1/√N: to cut the error by 10 you need 100× more paths.'),
    bsLine: L('Prix BSM exact', 'Exact BSM price'),
    mcLine: L('Estimation MC', 'MC estimate'),
    band: L('IC 95 %', '95% CI'),
    year: L('an', 'y'), years: L('ans', 'y')
  },
  projets: {
    tag: L('04 // Projets', '04 // Projects'),
    title: L('Projets <span class="italic">sélectionnés</span>', 'Selected <span class="italic">Projects</span>'),
    intro: L(
      'Finance quantitative, IA appliquée à la finance et modélisation. Cliquez sur un projet pour ouvrir sa fiche : architecture, méthode, résultats et limites.',
      'Quantitative finance, AI applied to finance and modelling. Click a project to open its sheet: architecture, method, results and limits.'
    ),
    details: L('Détails', 'Details'),
    filters: {
      all: L('Tous', 'All'),
      quant: L('Finance quantitative', 'Quantitative Finance'),
      ia: L('Data & IA', 'Data & AI'),
      produit: L('Produit & Web', 'Product & Web')
    },
    close: L('Fermer', 'Close'),
    prev: L('Précédent', 'Previous'),
    next: L('Suivant', 'Next'),
    github: L('Code sur GitHub', 'Code on GitHub'),
    live: L('Voir en ligne', 'View Live')
  },
  contact: {
    tag: L('05 // Perspectives', '05 // Next steps'),
    title: L('Discutons <span class="italic">ensemble.</span>', 'Let’s <span class="italic">talk.</span>'),
    text: L(
      'Actuellement en apprentissage à Crédit Agricole CIB et au Master 272 de Paris Dauphine, je suis ouvert aux échanges sur la finance quantitative, la titrisation et l’IA appliquée à la finance.',
      'Currently an apprentice at Crédit Agricole CIB and a Master 272 student at Paris Dauphine, I am open to conversations about quantitative finance, securitisation and AI applied to finance.'
    ),
    mail: L('E-mail', 'E-mail'), copy: L('Copier', 'Copy'), copied: L('Copié ✓', 'Copied ✓'),
    phone: L('Téléphone', 'Phone'), reveal: L('Afficher le numéro', 'Show number'),
    place: L('Lieu', 'Location'), placeV: L('Paris, France', 'Paris, France'),
    form: {
      name: L('Nom complet', 'Full name'), email: L('Votre e-mail', 'Your e-mail'), msg: L('Votre message', 'Your message'),
      send: L('Ouvrir mon e-mail', 'Open my e-mail app'),
      hint: L('Le bouton ouvre votre application e-mail avec le message pré-rempli — rien n’est stocké sur ce site.', 'The button opens your e-mail app with the message pre-filled — nothing is stored on this site.')
    }
  },
  footer: {
    left: L('© 2026 Léandre Lanzas Perez', '© 2026 Léandre Lanzas Perez'),
    updated: L('Dernière mise à jour : décembre 2026', 'Last updated: December 2026'),
    top: L('Haut de page ↑', 'Back to top ↑')
  },
  reset: L('↺ Réinitialiser', '↺ Reset'),
  grid: [L('+35,0 % [Merton max]', '+35.0% [Merton Max]'), L('+17,5 %', '+17.5%'), 'S₀ (100.00)', L('−17,5 %', '−17.5%'), L('−35,0 % [VaR 99 %]', '−35.0% [VaR 99%]'),
    't = 0', L('t = 0,25 (3 mois)', 't = 0.25 (3M)'), L('t = 0,50 (6 mois)', 't = 0.50 (6M)'), L('t = 0,75 (9 mois)', 't = 0.75 (9M)'), L('t = 1 (1 an)', 't = 1.00 (1Y)')],
  aria: {
    nav: L('Navigation principale', 'Main navigation'), top: L('Haut de page', 'Back to top'),
    theme: L('Changer de thème', 'Switch theme'), themeTitle: L('Clair / sombre', 'Light / dark'),
    payoff: L('Graphique gain / perte de la structure', 'Profit / loss chart of the structure'),
    fan: L('Trajectoires simulées et distribution à l’échéance', 'Simulated paths and distribution at expiry'),
    conv: L('Graphique de convergence Monte-Carlo', 'Monte-Carlo convergence chart'),
    mcn: L('Nombre de trajectoires', 'Number of paths')
  },
  skip: L('Aller au contenu', 'Skip to content'),
  menu: L('Menu', 'Menu')
};

/* ---------- Profil (cartes bento) ---------- */
const PROFIL = [
  {
    span: 8, reveal: 'left',
    title: L('Formation académique', 'Academic Background'),
    html: L(
      `<p class="k">Master 272 — Paris Dauphine-PSL</p>
       <p>Ingénierie économique et financière en Apprentissage. Finance de marché, produits dérivés, informatique pour la finance de marché, modélisation financière (VBA / Python).</p>
       <p class="k">Technical University of Crete — Erasmus+</p>
       <p>Production Engineering &amp; Management · 63 ECTS · Mention Excellent, 18,8/20 (S1 : 19,66/20). Major en Ingénierie Financière, Processus Stochastiques et Optimisation Combinatoire (10/10).</p>
       <p class="k">Université de Limoges</p>
       <p>Licence d’Économie, Parcours International, mention Très Bien. Major en Mathématiques, Statistiques quantitatives, Macroéconomie ; Finance internationale, Économétrie.</p>`,
      `<p class="k">Master 272 — Paris Dauphine-PSL</p>
       <p>Economic &amp; Financial Engineering (Apprenticeship). Capital Markets, Derivatives, Computing for Market Finance, Financial Modelling (VBA / Python).</p>
       <p class="k">Technical University of Crete — Erasmus+ Exchange</p>
       <p>Production Engineering &amp; Management · 63 ECTS · Excellent Distinction, 18.8/20 (S1: 19.66/20). Top grades (10/10) in Financial Engineering, Stochastic Processes and Combinatorial Optimisation.</p>
       <p class="k">University of Limoges</p>
       <p>Bachelor in Economics, International Track, “Très Bien” Distinction. Top grades in Mathematics, Quantitative Statistics, Macroeconomics; International Finance, Econometrics.</p>`
    )
  },
  {
    span: 4, reveal: 'right', column: true,
    cards: [
      {
        title: L('Langues', 'Languages'),
        html: L(
          `<ul><li>Français : natif</li><li>Anglais : courant (Erasmus+, Parcours International)</li></ul>`,
          `<ul><li>French: Native</li><li>English: Fluent (Erasmus+, International Track)</li></ul>`
        )
      },
      {
        title: L('Sport & discipline', 'Sport & Discipline'),
        html: L(
          `<ul><li>Escrime : 11 ans de compétition (niveau national), arbitre régional</li><li>Force &amp; endurance : callisthénie (full planche, OAHS), 1h30 d’entraînement par jour depuis 3 ans ; marathon</li></ul>`,
          `<ul><li>Fencing: 11 years of competition (national level), Regional Referee</li><li>Strength &amp; endurance: calisthenics (full planche, OAHS), 1.5 hours of daily training for 3 years; marathon</li></ul>`
        )
      }
    ]
  },
  {
    span: 6, reveal: 'up',
    title: L('Finance de marché & structuration', 'Capital Markets & Structuring'),
    html: L(
      `<ul>
        <li><b>Produits dérivés</b> : spot, futures, options, swaps, grecques</li>
        <li><b>Titrisation</b> : analyse ABCP, critères réglementaires européens CRR et STS</li>
        <li><b>Gestion des risques</b> : VaR, drawdown, ratio de Sharpe, suivi des grecques</li>
        <li><b>Finance verte</b> : actifs éligibles aux Green Bonds, taxonomie</li>
      </ul>`,
      `<ul>
        <li><b>Derivatives</b>: spot, futures, options, swaps, Greeks</li>
        <li><b>Securitisation</b>: ABCP analysis, European regulatory criteria (CRR, STS)</li>
        <li><b>Risk management</b>: VaR, drawdown, Sharpe ratio, Greeks monitoring</li>
        <li><b>Green Finance</b>: Green Bond eligible assets, taxonomy</li>
      </ul>`
    )
  },
  {
    span: 6, reveal: 'up',
    title: L('Technologie & intelligence artificielle', 'Technology & Artificial Intelligence'),
    html: L(
      `<ul>
        <li><b>Quant</b> : Monte-Carlo, modèle de Merton, MBG, stress tests, Markowitz</li>
        <li><b>Python</b> : Pandas, NumPy, Scikit-learn, XGBoost, PyTorch, Streamlit, Plotly ; VBA ; R</li>
        <li><b>IA agentique</b> : agents locaux connectés à des sources de données (scraping, API)</li>
        <li><b>Visualisation</b> : dashboards Excel et Streamlit</li>
      </ul>`,
      `<ul>
        <li><b>Quant</b>: Monte-Carlo, Merton model, GBM, stress tests, Markowitz</li>
        <li><b>Python</b>: Pandas, NumPy, Scikit-learn, XGBoost, PyTorch, Streamlit, Plotly; VBA; R</li>
        <li><b>Agentic AI</b>: local agents wired to data sources (scraping, APIs)</li>
        <li><b>Visualisation</b>: Excel and Streamlit dashboards</li>
      </ul>`
    )
  },
  {
    span: 6, reveal: 'up',
    title: L('DeFi & actifs numériques', 'DeFi & Digital Assets'),
    html: L(
      `<ul>
        <li>Market Making, Liquidity Providing, Lending &amp; Borrowing</li>
        <li>Delta Hedging et arbitrage de funding rate (spot / perpétuels)</li>
        <li>Suivi de portefeuilles, métriques de risque, tableaux de bord on-chain</li>
      </ul>`,
      `<ul>
        <li>Market Making, Liquidity Providing, Lending &amp; Borrowing</li>
        <li>Delta Hedging and funding-rate arbitrage (spot / perpetuals)</li>
        <li>Portfolio tracking, risk metrics, on-chain dashboards</li>
      </ul>`
    )
  },
  {
    span: 6, reveal: 'up',
    title: L('Entrepreneuriat & produit', 'Entrepreneurship & Product'),
    html: L(
      `<ul>
        <li>AFIA : agents IA locaux d’analyse financière pour TPE/PME</li>
        <li>Radar Meublé : micro-SaaS de conformité, 34 969 communes</li>
        <li>Garmin Coach : application web et applications pour montre connectée</li>
      </ul>`,
      `<ul>
        <li>AFIA: local AI agents for SME financial analysis</li>
        <li>Radar Meublé: compliance micro-SaaS, 34,969 municipalities</li>
        <li>Garmin Coach: web app and smartwatch apps</li>
      </ul>`
    )
  }
];

/* ---------- Parcours ---------- */
const EXPERIENCE = [
  {
    date: L('Août 2026 — Présent', 'Aug 2026 — Present'),
    title: L('Assistant Titrisation (Apprentissage)', 'Securitisation Assistant (Apprenticeship)'),
    org: 'Crédit Agricole CIB — Global Markets Division · Montrouge',
    logo: 'cacib',
    bullets: L(
      [
        'Conception et automatisation de 2 reportings mensuels pour des conduits et entités de financement ABCP.',
        'Modélisation et simulation de l’évolution des comptes en devises d’un conduit ABCP ; études quantitatives ad hoc pour la direction GMD.',
        'Audit de l’application des conventions de comptes : écart identifié et présenté au directoire.',
        'Refinancement ABCP, recherche d’actifs éligibles aux Green Bonds, conformité des titrisations (CRR, STS).'
      ],
      [
        'Design and automation of 2 monthly reports for ABCP conduits and funding entities.',
        'Modelling and simulation of the evolution of an ABCP conduit’s foreign-currency accounts; ad hoc quantitative studies for the Global Markets Division.',
        'Audit of how account conventions were applied: gap identified and presented to the management board.',
        'ABCP refinancing, sourcing of Green Bond eligible assets, securitisation compliance (CRR, STS).'
      ]
    ),
    tags: [L('Titrisation', 'Securitisation'), 'ABCP', 'Green Bonds', 'CRR · STS', 'VBA / Python']
  },
  {
    date: L('Mai — Sept. 2025', 'May — Sept. 2025'),
    title: L('Assistant Asset Manager — Gestion Corporate', 'Asset Manager Assistant — Corporate'),
    org: 'MV Partenaires · Limoges',
    logo: 'mvp',
    bullets: L(
      [
        'Simulations et stress tests de trésorerie dans le cadre d’une levée de fonds de 3 M€.',
        'Création de projets d’investissement (SCPI, produits structurés) et d’allocations d’actifs sur mesure.',
        'Suivi des fonds Fixed Income et Equity : sensibilité aux taux d’intérêt et impact sur l’allocation.',
        'Reporting financier (Excel / PowerPoint), conformité : profil de risque, KYC, Tracfin.'
      ],
      [
        'Cash-flow simulations and treasury stress tests for a €3M fundraise.',
        'Design of investment projects (SCPI, structured products) and tailor-made asset allocations.',
        'Monitoring of Fixed Income and Equity funds: interest-rate sensitivity and allocation impact.',
        'Financial reporting (Excel / PowerPoint), compliance: risk profile, KYC, Tracfin.'
      ]
    ),
    tags: [L('Gestion d’actifs', 'Asset Management'), L('Finance d’entreprise', 'Corporate Finance'), L('Stress tests', 'Stress Testing'), 'KYC']
  },
  {
    date: L('Juin — Août 2024', 'June — Aug. 2024'),
    title: L('Assistant Asset Manager — Gestion Retail', 'Asset Manager Assistant — Retail'),
    org: 'MV Partenaires · Limoges',
    logo: 'mvp',
    bullets: L(
      [
        'Élaboration de rapports financiers et de documents d’investissement (Excel, PowerPoint).',
        'Diagnostic patrimonial, allocation d’actifs et vulgarisation économique pour une clientèle retail.'
      ],
      [
        'Production of financial reports and investment documents (Excel, PowerPoint).',
        'Wealth diagnostics, asset allocation and economic explanations for retail clients.'
      ]
    ),
    tags: [L('Gestion de patrimoine', 'Wealth Management'), 'Reporting', 'Excel']
  }
];

const EDUCATION = [
  {
    date: L('2026 — Présent', '2026 — Present'),
    title: L('Master 272 — Ingénierie économique et financière (Apprentissage)', 'Master 272 — Economic & Financial Engineering (Apprenticeship)'),
    org: 'Paris Dauphine — PSL',
    logo: 'dauphine',
    bullets: L(
      ['Finance de marché, produits dérivés, informatique pour la finance de marché, modélisation financière, VBA.'],
      ['Capital Markets, Derivatives, Computing for Market Finance, Financial Modelling, VBA.']
    ),
    tags: [L('Finance de marché', 'Capital Markets'), L('Dérivés', 'Derivatives'), 'VBA']
  },
  {
    date: L('2025 — 2026', '2025 — 2026'),
    title: L('Mobilité Erasmus+ — Production Engineering & Management', 'Erasmus+ Exchange — Production Engineering & Management'),
    org: L('Technical University of Crete · La Canée, Grèce', 'Technical University of Crete · Chania, Greece'),
    logo: 'tuc',
    bullets: L(
      [
        '63 ECTS, mention Excellent, 18,8/20 (S1 : 19,66/20).',
        'Major en Ingénierie Financière, Processus Stochastiques, Optimisation Combinatoire (10/10) ; Théorie des jeux et Analyse d’investissement (9,5/10).'
      ],
      [
        '63 ECTS, Excellent Distinction, 18.8/20 (S1: 19.66/20).',
        'Top grades in Financial Engineering, Stochastic Processes, Combinatorial Optimisation (10/10); Game Theory and Investment Analysis (9.5/10).'
      ]
    ),
    tags: ['Erasmus+', L('Ingénierie financière', 'Financial Engineering'), L('Processus stochastiques', 'Stochastic Processes')]
  },
  {
    date: L('2023 — 2026', '2023 — 2026'),
    title: L('Licence d’Économie — Parcours International', 'Bachelor in Economics — International Track'),
    org: L('Université de Limoges', 'University of Limoges'),
    logo: 'limoges',
    bullets: L(
      ['Mention Très Bien.', 'Major en Mathématiques, Statistiques quantitatives, Macroéconomie ; Finance internationale, Économétrie.'],
      ['“Très Bien” Distinction.', 'Top grades in Mathematics, Quantitative Statistics, Macroeconomics; International Finance, Econometrics.']
    ),
    tags: [L('Économie', 'Economics'), L('Statistiques', 'Statistics'), L('Économétrie', 'Econometrics')]
  },
  {
    date: '2023',
    title: L('Baccalauréat ES, option Droit — mention Bien', 'Baccalauréat (Economics & Social Sciences), Law Option — “Bien” Distinction'),
    org: 'Lycée Sainte-Marthe Saint-Front · Bergerac',
    bullets: L(['18/20 en mathématiques, 16/20 en économie.'], ['18/20 in mathematics, 16/20 in economics.']),
    tags: []
  }
];

/* ---------- Projets ---------- */
const P = (fr, en) => ({ t: 'p', fr, en });
const UL = (items) => ({ t: 'ul', items: items.map(([fr, en]) => ({ fr, en })) });
const FLOW = (steps) => ({ t: 'flow', steps: steps.map(([tf, te, fr, en]) => ({ title: L(tf, te), fr, en })) });
const MET = (items) => ({ t: 'metrics', items: items.map(([v, fr, en]) => ({ v, fr, en })) });
const NOTE = (title_fr, title_en, fr, en) => ({ t: 'note', title: L(title_fr, title_en), fr, en });
const TABLE = (head, rows) => ({ t: 'table', head, rows });
const IMG = (src, fr, en) => ({ t: 'img', src, fr, en });

const PROJECTS = [
  {
    id: 'afia-agents-ia',
    cats: ['ia', 'quant'],
    year: L('2024 – 2026', '2024 – 2026'),
    status: L('Terminé · déc. 2026', 'Completed · Dec 2026'),
    title: L('AFIA : agents IA d’analyse financière pour TPE/PME', 'AFIA: AI Agents for SME Financial Analysis'),
    tagline: L('D’un bilan en PDF, liasse fiscale ou scan compris, à un diagnostic expliqué, entièrement en local.', 'From a PDF balance sheet, tax forms and scans included, to an explained diagnosis, fully local.'),
    points: [
      L('Causes des évolutions calculées à l’euro près, actions à mener par priorité', 'Causes of changes computed to the euro, actions ranked by priority'),
      L('Liasse fiscale 2050 à 2053 lue case par case, scans lus par un modèle OCR local', 'French tax forms 2050-2053 read box by box, scans read by a local OCR model'),
      L('Rapport PDF avec graphiques et interface web qui reste sur la machine', 'PDF report with charts and a web interface that stays on the machine')
    ],
    tags: ['Python', 'Ollama', 'Qwen 2.5', 'GLM-OCR', 'PyMuPDF', 'Streamlit', L('RGPD', 'GDPR')],
    links: [
      { kind: 'github', href: GITHUB + '/AFIA', label: L('Code sur GitHub', 'Code on GitHub') },
      { kind: 'doc', href: GITHUB + '/AFIA/blob/main/exemples/rapport_exemple.pdf', label: L('Exemple de rapport (PDF)', 'Sample report (PDF, in French)') }
    ],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Les petites entreprises ont rarement les moyens de s’offrir une analyse financière. AFIA prend le bilan et le compte de résultat en PDF et produit un rapport : la situation, ce qui explique les évolutions du résultat et de la trésorerie, les points de vigilance et les actions à mener. Les documents ne quittent pas la machine. Je l’ai commencé il y a deux ans pour le plaisir (une première version a fait l’objet de ma thèse) et terminé en accéléré en décembre 2026.',
            'Small companies can rarely afford a financial analysis. AFIA takes the balance sheet and income statement as PDF and produces a report: the situation, what explains the changes in profit and cash, the warning signs and the actions to take. The documents never leave the machine. I started it two years ago for fun (a first version was the subject of my thesis) and finished it in a sprint in December 2026.'),
          MET([['19/20', 'note de la thèse (1re version)', 'thesis grade (first version)'], ['20', 'ratios calculés par le code', 'ratios computed by code'], ['2', 'modèles locaux : texte et OCR', 'local models: text and OCR'], ['25', 'tests, sous Linux et Windows', 'tests, on Linux and Windows']])
        ]
      },
      {
        id: 'architecture', label: L('Architecture', 'Architecture'), blocks: [
          FLOW([
            ['Coordinateur', 'Coordinator', 'Décide quels agents lancer selon ce qui a été lu, s’arrête si rien n’est exploitable, relance un appel en échec et reprend une analyse interrompue.', 'Decides which agents to run based on what was read, stops if nothing is usable, retries a failed call and resumes an interrupted analysis.'],
            ['Lecture', 'Reading', 'Liasse fiscale : montants repérés par les codes des cases. Autres bilans : par leur position sur la page. Page scannée : un agent OCR (glm-ocr) la transcrit.', 'French tax forms: amounts located by box codes. Other statements: by their position on the page. Scanned page: an OCR agent (glm-ocr) transcribes it.'],
            ['Contrôles', 'Checks', 'Équilibre du bilan, résultat du compte de résultat contre celui du bilan, totaux du document contre la somme des lignes.', 'Balance sheet equality, income statement result against the balance sheet, document totals against the sum of lines.'],
            ['Calculs', 'Calculations', 'Soldes intermédiaires de gestion, équilibres financiers et 20 ratios, en N et N-1.', 'Intermediate operating balances, financial structure aggregates and 20 ratios for N and N-1.'],
            ['Diagnostic', 'Diagnosis', 'Des règles écrites décomposent les variations du résultat, du besoin en fonds de roulement et de la trésorerie, puis classent points forts, vigilances et actions.', 'Written rules break down the changes in profit, working capital requirement and cash, then rank strengths, warnings and actions.'],
            ['Rédaction vérifiée', 'Checked writing', 'Le modèle (Qwen 2.5 7B) résume et commente le secteur. Un texte avec un chiffre absent, un sens inversé ou un conseil ajouté est refusé.', 'The model (Qwen 2.5 7B) summarises and comments on the sector. Text with a missing figure, a reversed direction or added advice is rejected.']
          ])
        ]
      },
      {
        id: 'choix', label: L('Choix de conception', 'Design Choices'), blocks: [
          UL([
            ['<b>Le code explique, le modèle résume</b> : lors des essais, le petit modèle inversait des causes. Les explications chiffrées lui ont été retirées.', '<b>Code explains, the model summarises</b>: in testing, the small model reversed causes. Figure-based explanations were taken away from it.'],
            ['<b>Un modèle par métier</b> : un modèle spécialisé transcrit les scans, un modèle généraliste classe les libellés inconnus et résume.', '<b>One model per job</b>: a specialised model transcribes scans, a general one classifies unknown labels and summarises.'],
            ['<b>Confidentialité</b> : exécution locale via Ollama sur une carte graphique de 6 Go, interface accessible depuis la seule machine.', '<b>Confidentiality</b>: local execution through Ollama on a 6 GB graphics card, interface reachable from that machine only.'],
            ['<b>Traçabilité</b> : chaque étape est sauvegardée et journalisée, et le rapport dit ce qui a été fait ou non.', '<b>Traceability</b>: each step is saved and logged, and the report states what was and was not done.']
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre & suite', 'Scope & Next Steps'), blocks: [
          NOTE('Un produit terminé, pas encore utilisé en réel', 'A finished product, not yet used for real',
            'La chaîne fonctionne de bout en bout sur des documents d’exemple, le formulaire officiel de liasse rempli de montants fictifs et des scans simulés. Un premier essai sur quatre comptes publiés a révélé des défauts, corrigés depuis ; les états collés en image dans un rapport restent mal lus. Elle n’a pas encore servi en situation réelle.',
            'The chain runs end to end on sample documents, the official tax form filled with made-up amounts and simulated scans. A first trial on four published accounts revealed defects, since fixed; statements pasted as images inside a report are still poorly read. It has not yet been used in a real situation.'),
          UL([
            ['Suite : mesurer le taux d’erreur sur de vraies liasses, lire la liasse simplifiée (2033) et adapter les seuils à chaque secteur.', 'Next: measure the error rate on real filings, read the simplified form (2033) and adapt thresholds to each sector.']
          ])
        ]
      }
    ]
  },
  {
    id: 'ml-volatilite-implicite',
    cats: ['quant', 'ia'],
    year: L('Juillet 2026', 'July 2026'),
    status: L('En ligne', 'Live'),
    title: L('Prédiction de volatilité implicite : RF vs XGBoost vs MLP', 'Implied Volatility Prediction: RF vs XGBoost vs MLP'),
    tagline: L('Inverser Black-Scholes par machine learning, puis expliquer chaque modèle.', 'Inverting Black-Scholes with machine learning, then explaining every model.'),
    points: [
      L('Trois modèles comparés, entraînés sur 100 000 options simulées', 'Three models compared, trained on 100,000 simulated options'),
      L('MLP PyTorch : R² de 0,970 et 1,47 point de volatilité d’erreur moyenne', 'PyTorch MLP: R² of 0.970 and a mean error of 1.47 volatility points'),
      L('Grecques, surfaces 3D et explicabilité SHAP dans une application en ligne', 'Greeks, 3D surfaces and SHAP explainability in a live app')
    ],
    tags: ['Python', 'PyTorch', 'XGBoost', 'SHAP', 'Streamlit'],
    links: [
      { kind: 'live', href: 'https://iv-prediction-rf-xgb-mlp.streamlit.app/', label: L('Application Streamlit', 'Streamlit App') },
      { kind: 'github', href: GITHUB + '/Implied-Volatility-Prediction---RF-vs-XGB-vs-MLP', label: L('Code sur GitHub', 'Code on GitHub') }
    ],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Une application Streamlit qui compare trois modèles pour retrouver la volatilité implicite d’un call européen à partir de son prix. Les modèles sont entraînés sur 100 000 options simulées. Au-delà du score, l’application explique et visualise : grecques, surfaces 3D, zones où chaque modèle domine, explicabilité SHAP.',
            'A Streamlit application comparing three models that recover the implied volatility of a European call from its price. The models are trained on 100,000 simulated options. Beyond the score, the app explains and visualises: Greeks, 3D surfaces, regions where each model dominates, SHAP explainability.'),
          MET([[L('0,970', '0.970'), 'R² du MLP PyTorch (test)', 'R² of the PyTorch MLP (test)'], [L('1,47 pt', '1.47 pt'), 'erreur moyenne en points de vol.', 'mean error in vol points'], [L('100 000', '100,000'), 'options simulées', 'simulated options'], ['5', 'onglets d’analyse', 'analysis tabs']])
        ]
      },
      {
        id: 'technique', label: L('Technique', 'Method'), blocks: [
          UL([
            ['<b>Simulation</b> : 100 000 calls européens (S₀ = 100, K de 70 à 130, T de 0,1 à 3 ans, σ de 5 à 60 %, r de 0 à 8 %), bruit de 2 % sur le prix.', '<b>Simulation</b>: 100,000 European calls (S₀ = 100, K 70–130, T 0.1–3 years, σ 5–60%, r 0–8%), 2% noise on the price.'],
            ['<b>Variables</b> : log-moneyness, strike, maturité, taux, prix.', '<b>Features</b>: log-moneyness, strike, maturity, rate, price.'],
            ['<b>Random Forest et XGBoost</b> : GridSearchCV à 5 folds, optimisé sur la MAE.', '<b>Random Forest and XGBoost</b>: 5-fold GridSearchCV, optimised on MAE.'],
            ['<b>MLP PyTorch</b> : 5 → 128 → 128 → 64 → 1, GELU, BatchNorm, AdamW, 100 époques, découpage 80/10/10, standardisation de X et de y.', '<b>PyTorch MLP</b>: 5 → 128 → 128 → 64 → 1, GELU, BatchNorm, AdamW, 100 epochs, 80/10/10 split, X and y standardised.']
          ]),
          TABLE([L('Modèle', 'Model'), 'R²', L('MAE (pts de vol.)', 'MAE (vol pts)')], [['MLP PyTorch', L('0,970', '0.970'), L('1,47', '1.47')], ['XGBoost', L('0,964', '0.964'), L('1,72', '1.72')], ['Random Forest', L('0,912', '0.912'), L('3,03', '3.03')]])
        ]
      },
      {
        id: 'app', label: L('Application', 'The App'), blocks: [
          UL([
            ['Prédiction ponctuelle et grecques (Δ, Γ, véga, thêta, rho) calculées à partir des prédictions du réseau.', 'Point prediction and Greeks (Δ, Γ, vega, theta, rho) computed from the network’s predictions.'],
            ['Cartographie 3D des zones où chaque modèle domine.', '3D map of the regions where each model dominates.'],
            ['Surface de volatilité et animation 4D « respiration du marché » : comportements sticky-strike et sticky-delta.', 'Volatility surface and a 4D “market breathing” animation: sticky-strike vs sticky-delta behaviour.'],
            ['Explicabilité SHAP : TreeExplainer, DeepExplainer, graphes waterfall locaux.', 'SHAP explainability: TreeExplainer, DeepExplainer, local waterfall plots.']
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre & suite', 'Scope & Next Steps'), blocks: [
          NOTE('Ce que le projet démontre, et ce qu’il ne démontre pas', 'What the project shows, and what it does not',
            'Les données sont synthétiques : générées par Black-Scholes avec une volatilité tirée indépendamment du strike, donc sans vrai smile. Le modèle apprend à inverser la formule ; il ne prédit pas une surface de marché réelle.',
            'The data is synthetic: generated with Black-Scholes using a volatility drawn independently of the strike, so there is no real smile. The model learns to invert the formula; it does not predict a real market surface.'),
          UL([
            ['Prochaine étape : données de marché réelles (options sur indice, options crypto) et comparaison à un calibrage paramétrique de la surface.', 'Next step: real market data (index options, crypto options) and comparison with a parametric surface calibration.'],
            ['Compétences démontrées : pricing, grecques, ML appliqué (arbres, boosting, deep learning), validation, optimisation d’hyperparamètres, explicabilité, mise en production.', 'Skills shown: pricing, Greeks, applied ML (trees, boosting, deep learning), validation, hyperparameter tuning, explainability, deployment.']
          ])
        ]
      }
    ]
  },
  {
    id: 'arbitrage-funding-rate',
    cats: ['quant'],
    year: L('Été 2025', 'Summer 2025'),
    status: L('Prototype · bac à sable', 'Prototype · Sandbox'),
    title: L('Moteur d’arbitrage de funding rate (spot / perpétuels)', 'Funding-Rate Arbitrage Engine (Spot / Perpetuals)'),
    tagline: L('Capter le taux de financement en restant couvert : long spot, short perpétuel.', 'Harvesting the funding rate while staying hedged: long spot, short perpetual.'),
    points: [
      L('Scan asynchrone de 4 plateformes d’échange via ccxt', 'Asynchronous scan of 4 exchanges through ccxt'),
      L('Score de risque sur 100 (spread, capitalisation, volume, échéance) et profit net de frais', 'Risk score out of 100 (spread, market cap, volume, timing) and profit net of fees'),
      L('Sorties automatiques, tableau de bord et alertes', 'Automated exits, dashboard and alerts')
    ],
    tags: ['Python', 'asyncio', 'ccxt', 'Dash'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Sur les contrats perpétuels, un taux de financement est échangé toutes les 8 heures entre acheteurs et vendeurs. Quand il est positif, acheter l’actif au comptant et vendre le perpétuel permet de l’encaisser sans parier sur la direction du prix. Ce moteur cherche ces situations, les note, ouvre les deux jambes et les surveille.',
            'On perpetual contracts, a funding rate is exchanged every 8 hours between buyers and sellers. When it is positive, buying the asset spot and selling the perpetual collects it without betting on the price direction. This engine looks for these situations, scores them, opens both legs and monitors them.'),
          MET([['4', 'plateformes d’échange', 'exchanges'], ['8', 'modules', 'modules'], [L('≈ 2 700', '≈ 2,700'), 'lignes de Python', 'lines of Python']])
        ]
      },
      {
        id: 'architecture', label: L('Architecture', 'Architecture'), blocks: [
          FLOW([
            ['Collecte', 'Data', 'Prix spot, taux de financement, volumes et capitalisations sur Binance, Bybit, KuCoin et OKX.', 'Spot prices, funding rates, volumes and market caps from Binance, Bybit, KuCoin and OKX.'],
            ['Filtrage', 'Filtering', 'Capitalisation et volume minimaux, spread plafonné, taux de financement au-dessus d’un seuil avec marge de sécurité.', 'Minimum market cap and volume, capped spread, funding rate above a threshold with a safety margin.'],
            ['Évaluation', 'Evaluation', 'Profit journalier estimé net des frais, du spread et du glissement ; score de risque ; vérification de l’exposition déjà engagée.', 'Estimated daily profit net of fees, spread and slippage; risk score; check of the exposure already committed.'],
            ['Exécution', 'Execution', 'Achat spot et vente du perpétuel, avec annulation de la première jambe si la seconde échoue.', 'Spot purchase and perpetual sale, cancelling the first leg if the second fails.'],
            ['Suivi', 'Monitoring', 'Sortie sur taux négatif, stop-loss ou durée maximale ; tableau de bord Dash, rapport horaire et alertes (Telegram, Discord, e-mail).', 'Exit on negative rate, stop-loss or maximum holding time; Dash dashboard, hourly report and alerts (Telegram, Discord, e-mail).']
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre', 'Scope'), blocks: [
          NOTE('Aucune performance revendiquée', 'No performance claimed',
            'Prototype de recherche, configuré par défaut sur les environnements de test des plateformes. Les risques réels (liquidation de la jambe short, liquidité, contrepartie) demanderaient un travail supplémentaire avant tout usage en production. Le code n’est pas publié ; je le présente volontiers sur demande.',
            'Research prototype, set by default to the exchanges’ test environments. Real risks (liquidation of the short leg, liquidity, counterparty) would need further work before any production use. The code is not published; I am happy to walk through it on request.')
        ]
      }
    ]
  },
  {
    id: 'monte-carlo-convergence',
    cats: ['quant'],
    year: L('Juillet 2026', 'July 2026'),
    status: L('En ligne', 'Live'),
    title: L('Black-Scholes vs Monte-Carlo : simulateur de convergence', 'Black-Scholes vs Monte-Carlo: Convergence Simulator'),
    tagline: L('Voir la loi des grands nombres à l’œuvre sur le prix d’une option.', 'Watching the law of large numbers at work on an option price.'),
    points: [
      L('Prix de calls et de puts par formule fermée et par simulation', 'Call and put prices from the closed form and from simulation'),
      L('Convergence en 1/√N vérifiée, avec intervalle de confiance à 95 %', '1/√N convergence checked, with a 95% confidence interval'),
      L('Grecques analytiques et volatilité implicite par Newton-Raphson', 'Analytical Greeks and Newton-Raphson implied volatility')
    ],
    tags: ['Python', 'NumPy', 'SciPy', 'Streamlit'],
    links: [
      { kind: 'live', href: 'https://monte-carlo-convergence-in-option-pricing-4ye4vbfdybdiczskpluh.streamlit.app/', label: L('Application Streamlit', 'Streamlit App') },
      { kind: 'github', href: GITHUB + '/Monte-Carlo-Convergence-in-Option-Pricing', label: L('Code sur GitHub', 'Code on GitHub') }
    ],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Application interactive qui calcule le prix de calls et de puts européens de deux façons (la formule fermée de Black-Scholes-Merton et une simulation Monte-Carlo) pour étudier empiriquement la vitesse de convergence, les trajectoires du sous-jacent et les sensibilités.',
            'Interactive application that prices European calls and puts in two ways (the Black-Scholes-Merton closed form and a Monte-Carlo simulation) to study convergence speed, underlying paths and sensitivities empirically.'),
          MET([['1/√N', 'vitesse de convergence vérifiée', 'convergence rate verified'], [L('95 %', '95%'), 'intervalle de confiance affiché', 'confidence interval shown'], ['5', 'grecques calculées', 'Greeks computed']])
        ]
      },
      {
        id: 'technique', label: L('Technique', 'Method'), blocks: [
          UL([
            ['Trajectoires de mouvement brownien géométrique : S<sub>T</sub> = S₀·exp((r − σ²/2)T + σ√T·Z).', 'Geometric Brownian motion paths: S<sub>T</sub> = S₀·exp((r − σ²/2)T + σ√T·Z).'],
            ['Estimateur actualisé, erreur standard σ̂/√N et intervalle de confiance à 95 %.', 'Discounted estimator, standard error σ̂/√N and 95% confidence interval.'],
            ['Grecques analytiques : Δ, Γ, véga, thêta, rho pour calls et puts.', 'Analytical Greeks: Δ, Γ, vega, theta, rho for calls and puts.'],
            ['Volatilité implicite par Newton-Raphson : σₙ₊₁ = σₙ − (C(σₙ) − C<sub>marché</sub>) / véga, avec garde-fous sur véga nul et σ ≤ 0.', 'Implied volatility via Newton-Raphson: σₙ₊₁ = σₙ − (C(σₙ) − C<sub>market</sub>) / vega, with guards for zero vega and σ ≤ 0.']
          ]),
          P('Le desk de pricing de la section « Lab » de ce site reprend ces mêmes formules en JavaScript.', 'The pricing desk in this site’s “Lab” section reuses the same formulas in JavaScript.')
        ]
      }
    ]
  },
  {
    id: 'excel-modelisation',
    cats: ['quant'],
    year: L('2025 — 2026', '2025 — 2026'),
    status: L('Classeurs Excel', 'Excel Workbooks'),
    title: L('Modélisation sous Excel : risque de portefeuille et private equity', 'Excel Modelling: Portfolio Risk & Private Equity'),
    tagline: L('Deux modèles construits par formules, de la donnée à la décision.', 'Two formula-built models, from data to decision.'),
    points: [
      L('Tableau de bord de risque : VaR 95 / 99 %, simulation et frontière efficiente sur 12 actifs', 'Risk dashboard: 95 / 99% VaR, simulation and efficient frontier on 12 assets'),
      L('Simulateur de private equity financé par crédit : tirages, distributions, TRI, stress test', 'Loan-financed private-equity simulator: drawdowns, distributions, IRR, stress test'),
      L('Environ 55 000 formules, sans macro pour le moteur de calcul', 'About 55,000 formulas, no macros in the calculation engine')
    ],
    tags: ['Excel', 'VaR', 'Markowitz', L('TRI', 'IRR'), 'Private Equity'],
    links: [],
    tabs: [
      {
        id: 'risque', label: L('Risque de portefeuille', 'Portfolio Risk'), blocks: [
          P('Un classeur de 13 onglets : on choisit une allocation parmi plusieurs portefeuilles, un capital initial et un horizon, et le tableau de bord affiche rendement espéré, volatilité, VaR et simulations. Douze actifs : grandes valeurs internationales, or, argent et indice de volatilité.',
            'A 13-sheet workbook: pick an allocation among several portfolios, an initial capital and a horizon, and the dashboard shows expected return, volatility, VaR and simulations. Twelve assets: large international stocks, gold, silver and the volatility index.'),
          MET([['13', 'onglets', 'sheets'], [L('≈ 49 000', '≈ 49,000'), 'formules', 'formulas'], ['8', 'graphiques', 'charts'], ['12', 'actifs suivis', 'tracked assets']]),
          UL([
            ['<b>Simulation</b> : log-rendements, μ et σ quotidiens du portefeuille, puis projection par mouvement brownien géométrique.', '<b>Simulation</b>: log-returns, daily portfolio μ and σ, then projection with a geometric Brownian motion.'],
            ['<b>VaR à 95 % et 99 %</b> : approches analytique et historique, avec comptage des violations pour backtester le modèle.', '<b>95% and 99% VaR</b>: analytical and historical approaches, with breach counts to backtest the model.'],
            ['<b>Frontière efficiente</b> : portefeuilles efficients avec et sans vente à découvert, matrices de corrélation et de covariance.', '<b>Efficient frontier</b>: efficient portfolios with and without short-selling, correlation and covariance matrices.']
          ])
        ]
      },
      {
        id: 'private-equity', label: L('Private equity', 'Private Equity'), blocks: [
          P('Simulation d’un engagement dans des fonds de private equity financé en partie par un crédit : combien tirer chaque année, quand reviennent les distributions, quel effort d’épargne et quel TRI, avec et sans effet de levier.',
            'Simulation of a commitment to private-equity funds partly financed by a loan: how much to draw each year, when distributions come back, what savings effort and what IRR, with and without leverage.'),
          MET([['7', 'onglets de scénarios', 'scenario sheets'], [L('≈ 6 800', '≈ 6,800'), 'formules', 'formulas'], ['7', 'millésimes de fonds', 'fund vintages'], ['1', 'stress test dédié', 'dedicated stress test']]),
          UL([
            ['<b>Financement</b> : crédit in fine, différé, taux, assurance, frais, ligne tirable, apport et fiscalité des plus-values.', '<b>Financing</b>: bullet loan, deferral, rate, insurance, fees, drawable line, down-payment and capital-gains tax.'],
            ['<b>Résultats</b> : flux de trésorerie annuels et cumulés, TRI brut et TRI après financement.', '<b>Results</b>: annual and cumulative cash flows, gross IRR and IRR after financing.'],
            ['<b>Stress test</b> : distributions faibles les premières années, meilleures ensuite.', '<b>Stress test</b>: weak distributions in the first years, stronger afterwards.']
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre', 'Scope'), blocks: [
          NOTE('Classeurs non publiés', 'Workbooks not published',
            'Ils contiennent une allocation personnelle et un cas anonymisé. Les rendements sont des hypothèses (gaussiennes pour le risque, par scénario pour le private equity) : les modèles servent à comparer et à mesurer des sensibilités, pas à prédire.',
            'They hold a personal allocation and an anonymised case. Returns are assumptions (Gaussian for risk, scenario-based for private equity): the models are for comparing and measuring sensitivities, not for forecasting.')
        ]
      }
    ]
  },
  {
    id: 'crypto-portfolio-tracker',
    cats: ['quant', 'ia'],
    year: L('2025 — 2026', '2025 — 2026'),
    status: L('Code ouvert', 'Open Source'),
    title: L('Crypto Portfolio Tracker : tableau de bord Streamlit', 'Crypto Portfolio Tracker: Streamlit Dashboard'),
    tagline: L('Un portefeuille géré face au buy & hold et au 100 % BTC : performance, drawdown, allocation.', 'A managed portfolio vs buy & hold and 100% BTC: performance, drawdown, allocation.'),
    points: [
      L('Deux références de comparaison : buy & hold équipondéré et 100 % BTC', 'Two benchmarks: equal-weight buy & hold and 100% BTC'),
      L('Risque lu en un coup d’œil : drawdown, rendements mensuels, journal des opérations', 'Risk at a glance: drawdown, monthly returns, trade log'),
      L('Version publique sur données synthétiques', 'Public version on synthetic data')
    ],
    tags: ['Python', 'Streamlit', 'Plotly', 'Pandas', 'Excel'],
    links: [{ kind: 'github', href: GITHUB + '/crypto-portfolio-tracker', label: L('Code sur GitHub', 'Code on GitHub') }],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Tableau de bord qui compare un portefeuille crypto géré selon une règle simple de suivi de tendance à deux références. KPI, courbe de performance, allocation, risque, rendements mensuels et journal des opérations.',
            'Dashboard comparing a crypto portfolio managed by a simple trend-following rule with two benchmarks. KPIs, performance curve, allocation, risk, monthly returns and trade log.'),
          IMG('assets/img/crypto-dashboard.png', 'Capture du tableau de bord (données de démonstration synthétiques)', 'Dashboard screenshot (synthetic demo data)')
        ]
      },
      {
        id: 'technique', label: L('Technique', 'Method'), blocks: [
          UL([
            ['<b>Source</b> : un classeur Excel de suivi de positions (prix, quantités, prix moyen d’achat, arbitrages, bilan) dont tous les indicateurs se recalculent à partir de deux grilles.', '<b>Source</b>: an Excel position-tracking workbook (prices, quantities, average purchase price, trades, balance) where every indicator is recomputed from two grids.'],
            ['Détection automatique des quatre tableaux du classeur et chargement mis en cache.', 'Automatic detection of the workbook’s four tables, with cached loading.'],
            ['Accès protégé par mot de passe via les secrets Streamlit ; les données privées restent hors du dépôt.', 'Password-protected access through Streamlit secrets; private data stays out of the repository.'],
            ['Démo : 10 actifs + USDC, rééquilibrage hebdomadaire, filtre de tendance sur la moyenne mobile 50 jours du BTC, frais de 0,1 %.', 'Demo: 10 assets + USDC, weekly rebalancing, trend filter on BTC’s 50-day moving average, 0.1% fees.']
          ])
        ]
      },
      {
        id: 'resultats', label: L('Résultats (démo)', 'Results (Demo)'), blocks: [
          MET([[L('−34 %', '−34%'), 'drawdown max. du portefeuille géré', 'managed portfolio max drawdown'], [L('−48 %', '−48%'), 'drawdown max. du 100 % BTC', '100% BTC max drawdown'], [L('79,9 k$', '$79.9k'), 'valeur finale gérée', 'managed final value']]),
          NOTE('Données synthétiques', 'Synthetic data',
            'Prix simulés (mouvements browniens corrélés par un facteur de marché commun) : ces résultats illustrent le mécanisme de réduction du risque, pas une performance réelle ni prédictive. Le tirage aléatoire a été choisi pour obtenir un marché plausible ; c’est indiqué dans le README.',
            'Simulated prices (Brownian motions correlated through a common market factor): these results illustrate the risk-reduction mechanism, not real or predictive performance. The random seed was chosen to get a plausible market; this is disclosed in the README.')
        ]
      }
    ]
  },
  {
    id: 'produits-logiciels',
    wide: true,
    cats: ['produit'],
    year: '2026',
    status: L('Développement produit', 'Product Development'),
    title: L('Produits logiciels de bout en bout : Radar Meublé et Garmin Coach', 'End-to-End Software Products: Radar Meublé & Garmin Coach'),
    tagline: L('En dehors de la finance : deux produits menés de la donnée à l’interface.', 'Outside finance: two products built from data to interface.'),
    points: [
      L('Radar Meublé : règles des meublés de tourisme pour 34 969 communes, à partir de données publiques', 'Radar Meublé: tourist-rental rules for 34,969 municipalities, built from public data'),
      L('Garmin Coach : application web installable, synchronisation Python et applications pour montre', 'Garmin Coach: installable web app, Python sync and watch apps')
    ],
    tags: ['TypeScript', 'React', 'Python', 'Supabase', 'Stripe'],
    links: [
      { kind: 'github', href: GITHUB + '/garmin-coach', label: L('Garmin Coach sur GitHub', 'Garmin Coach on GitHub') },
      { kind: 'live', href: 'https://garmin-coach-sigma.vercel.app', label: L('Garmin Coach (connexion requise)', 'Garmin Coach (login required)') }
    ],
    tabs: [
      {
        id: 'radar-meuble', label: L('Radar Meublé', 'Radar Meublé'), blocks: [
          P('Micro-SaaS de conformité pour les locations meublées de tourisme (type Airbnb) : changement d’usage, plafond de 90 ou 120 jours, enregistrement, quotas, zone tendue, taxe de séjour, avec une page par commune. Le site est prêt, la mise en ligne reste à faire.',
            'Compliance micro-SaaS for furnished tourist rentals (Airbnb-type): change of use, 90 or 120-day cap, registration, quotas, tight-market zone, tourist tax, with one page per municipality. The site is ready; launch is pending.'),
          MET([[L('34 969', '34,969'), 'communes', 'municipalities'], [L('32 282', '32,282'), 'taux de taxe de séjour', 'tourist-tax rates'], [L('3 690', '3,690'), 'communes en zone tendue', 'tight-market municipalities'], ['413', 'communes à règles locales sourcées', 'municipalities with sourced local rules']]),
          UL([
            ['<b>Sources officielles ou ouvertes</b> : DGFiP, DILA, data.gouv.fr, délibérations et portails des collectivités ; chaque règle est datée, sourcée et historisée.', '<b>Official or open sources</b>: DGFiP, DILA, data.gouv.fr, council resolutions and municipal portals; every rule is dated, sourced and versioned.'],
            ['<b>Produit</b> : étude de marché, direction artistique, paiement Stripe, tests automatisés.', '<b>Product</b>: market study, art direction, Stripe payment, automated tests.']
          ])
        ]
      },
      {
        id: 'garmin-coach', label: L('Garmin Coach', 'Garmin Coach'), blocks: [
          P('Application personnelle qui transforme les données d’une montre Garmin en conseils d’entraînement : charge aiguë / chronique, variabilité cardiaque, sommeil et questionnaire quotidien.',
            'Personal application that turns Garmin watch data into training advice: acute / chronic load, heart-rate variability, sleep and a daily questionnaire.'),
          UL([
            ['<b>Front</b> : React, Vite et TypeScript, installable et utilisable hors ligne.', '<b>Front end</b>: React, Vite and TypeScript, installable and usable offline.'],
            ['<b>Données</b> : Supabase avec sécurité au niveau des lignes ; synchronisation Python planifiée par GitHub Actions.', '<b>Data</b>: Supabase with row-level security; Python sync scheduled with GitHub Actions.'],
            ['<b>Montre</b> : application et cadran Connect IQ en Monkey C ; API serverless sur Vercel.', '<b>Watch</b>: Connect IQ app and watch face in Monkey C; serverless API on Vercel.']
          ]),
          NOTE('Conseils, pas avis médical', 'Coaching advice, not medical advice',
            'Les règles sont des conseils d’entraînement fondés sur des ratios de charge classiques. Sans configuration, l’application tourne en mode démo.',
            'The rules are training advice based on standard load ratios. Without configuration the app runs in demo mode.')
        ]
      }
    ]
  }
];
