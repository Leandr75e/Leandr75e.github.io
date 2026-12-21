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
    tag: L('Ingénierie financière · Titrisation · IA', 'Financial engineering · Securitisation · AI'),
    role: L(
      'Apprenti Assistant Titrisation — Crédit Agricole CIB (Global Market Division)<br>Master 272 Ingénierie économique et financière — Paris Dauphine-PSL',
      'Apprentice Securitisation Assistant — Crédit Agricole CIB (Global Market Division)<br>Master 272 Economic &amp; Financial Engineering — Paris Dauphine-PSL'
    ),
    intro: L(
      'Je relie la finance de marché et le code : produits dérivés, titrisation ABCP, modélisation quantitative, machine learning et automatisation. Ce que je présente ici est construit, testé et, quand c’est possible, en ligne.',
      'I bridge capital markets and code: derivatives, ABCP securitisation, quantitative modelling, machine learning and automation. Everything shown here is built, tested and, whenever possible, live.'
    ),
    cta1: L('Voir mes projets', 'See my projects'),
    cta2: L('Me contacter', 'Get in touch'),
    hint: L('astuce : cliquez sur mon nom · déplacez les cartes', 'tip: click my name · drag the cards around'),
    scroll: L('Défiler', 'Scroll'),
    stats: [
      { h: L('Master Ingénierie Économique et Financière', 'Master in Economic & Financial Engineering'), p: 'Paris Dauphine — PSL', logo: 'dauphine' },
      { h: L('Assistant Titrisation — Global Market Division', 'Securitisation Assistant — Global Market Division'), p: 'Crédit Agricole CIB' },
      { h: L('Monte-Carlo, MBG, modèle de Merton, machine learning', 'Monte-Carlo, GBM, Merton model, machine learning'), p: L('Modélisation & simulation', 'Modelling & simulation') }
    ]
  },
  profil: {
    tag: L('01 // Profil', '01 // Profile'),
    title: L('Vision & <span class="italic">compétences</span>', 'Vision &amp; <span class="italic">skills</span>')
  },
  parcours: {
    tag: L('02 // Parcours', '02 // Experience'),
    title: L('Immersion <span class="italic">professionnelle</span>', 'Professional <span class="italic">immersion</span>'),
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
    vega: L('vega (par pt de vol)', 'vega (per vol pt)'), theta: L('thêta (par jour)', 'theta (per day)'), rho: L('rho (par pt de taux)', 'rho (per rate pt)'),
    ivTitle: L('Volatilité implicite', 'Implied volatility'),
    ivPrice: L('Prix de marché observé', 'Observed market price'),
    ivOut: L('σ implicite', 'Implied σ'),
    ivNone: L('hors bornes', 'out of bounds'),
    ivNote: L('Modifiez le prix : Black-Scholes est inversé numériquement (bissection). C’est le problème que mon modèle de machine learning cherche à approximer.', 'Edit the price: Black-Scholes is inverted numerically (bisection). It is the problem my machine-learning model tries to approximate.'),
    pnlTitle: L('Gain / perte selon le spot', 'Profit / loss vs spot'),
    pnlNow: L('Aujourd’hui', 'Today'), pnlExp: L('À l’échéance', 'At expiry'),
    surfTitle: L('Surface 3D : valeur selon spot × maturité', '3D surface: value vs spot × maturity'),
    surfAria: L('Surface 3D interactive de la valeur de la structure', 'Interactive 3D surface of the structure value'),
    modes: { price: L('Prix', 'Price'), delta: L('Delta', 'Delta'), gamma: L('Gamma', 'Gamma'), vega: L('Vega', 'Vega'), theta: L('Thêta', 'Theta') },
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
    ci: L('IC à 95 %', '95 % CI'),
    err: L('Écart vs BSM', 'Gap vs BSM'),
    note: L('Les trajectoires de gauche utilisent un mouvement brownien géométrique ; l’histogramme se superpose à la loi log-normale théorique. Convergence en 1/√N : pour diviser l’erreur par 10, il faut 100 fois plus de trajectoires.', 'The paths on the left follow a geometric Brownian motion; the histogram overlays the theoretical lognormal law. Convergence is 1/√N: to cut the error by 10 you need 100× more paths.'),
    bsLine: L('Prix BSM exact', 'Exact BSM price'),
    mcLine: L('Estimation MC', 'MC estimate'),
    band: L('IC 95 %', '95 % CI')
  },
  projets: {
    tag: L('04 // Projets', '04 // Projects'),
    title: L('Projets & <span class="italic">recherche</span>', 'Projects &amp; <span class="italic">research</span>'),
    intro: L(
      'Cliquez sur un projet pour ouvrir sa fiche : aperçu, technique, résultats, limites et liens. Les cartes se déplacent — essayez d’en glisser une sur une autre.',
      'Click a project to open its sheet: overview, technique, results, limits and links. Cards are movable — try dragging one onto another.'
    ),
    details: L('Détails', 'Details'),
    filters: {
      all: L('Tous', 'All'),
      quant: L('Finance quantitative', 'Quantitative finance'),
      ia: L('Data & IA', 'Data & AI'),
      produit: L('Produit & web', 'Product & web'),
      etudes: L('Études', 'Studies')
    },
    close: L('Fermer', 'Close'),
    prev: L('Précédent', 'Previous'),
    next: L('Suivant', 'Next'),
    github: L('Code sur GitHub', 'Code on GitHub'),
    live: L('Voir en ligne', 'View live')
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
  reset: L('↺ Reset', '↺ Reset'),
  skip: L('Aller au contenu', 'Skip to content'),
  menu: L('Menu', 'Menu')
};

/* ---------- Profil (cartes bento) ---------- */
const PROFIL = [
  {
    span: 8, reveal: 'left',
    title: L('Formation académique', 'Education'),
    html: L(
      `<p class="k">Master 272 — Paris Dauphine-PSL</p>
       <p>Ingénierie économique et financière en apprentissage. Finance de marché, produits dérivés, informatique pour la finance de marché, modélisation financière (VBA / Python).</p>
       <p class="k">Technical University of Crete — Erasmus+</p>
       <p>Production Engineering &amp; Management · 63 ECTS · Mention Excellent, 18,8/20 (S1 : 19,66/20). Major en Ingénierie Financière, Processus Stochastiques et Optimisation Combinatoire (10/10).</p>
       <p class="k">Université de Limoges</p>
       <p>Licence d’Économie, parcours international, mention Très Bien. Major en Mathématiques, Statistiques quantitatives, Macroéconomie ; Finance internationale, Économétrie.</p>`,
      `<p class="k">Master 272 — Paris Dauphine-PSL</p>
       <p>Economic &amp; financial engineering (apprenticeship). Capital markets, derivatives, computing for market finance, financial modelling (VBA / Python).</p>
       <p class="k">Technical University of Crete — Erasmus+</p>
       <p>Production Engineering &amp; Management · 63 ECTS · Excellent distinction, 18.8/20 (S1: 19.66/20). Top grades (10/10) in Financial Engineering, Stochastic Processes and Combinatorial Optimisation.</p>
       <p class="k">University of Limoges</p>
       <p>Bachelor in Economics, international track, "Très Bien" distinction. Top grades in Mathematics, Quantitative Statistics, Macroeconomics; International Finance, Econometrics.</p>`
    )
  },
  {
    span: 4, reveal: 'right', column: true,
    cards: [
      {
        title: L('Langues', 'Languages'),
        html: L(
          `<ul><li>Français : natif</li><li>Anglais : courant (Erasmus+, parcours international)</li></ul>`,
          `<ul><li>French: native</li><li>English: fluent (Erasmus+, international track)</li></ul>`
        )
      },
      {
        title: L('Sport & discipline', 'Sport & discipline'),
        html: L(
          `<ul><li>Escrime : 11 ans de compétition (niveau national), arbitre régional</li><li>Force &amp; endurance : callisthénie (full planche, OAHS), 1h30 d’entraînement par jour depuis 3 ans ; marathon</li></ul>`,
          `<ul><li>Fencing: 11 years of competition (national level), regional referee</li><li>Strength &amp; endurance: calisthenics (full planche, OAHS), 1h30 of daily training for 3 years; marathon</li></ul>`
        )
      }
    ]
  },
  {
    span: 6, reveal: 'up',
    title: L('Finance de marché & structuration', 'Capital markets & structuring'),
    html: L(
      `<ul>
        <li><b>Produits dérivés</b> : spot, futures, options, swaps, grecques</li>
        <li><b>Titrisation</b> : analyse ABCP, critères réglementaires européens CRR et STS</li>
        <li><b>Gestion des risques</b> : VaR, drawdown, ratio de Sharpe, suivi des grecques</li>
        <li><b>Green Finance</b> : actifs éligibles Green Bonds, taxonomie</li>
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
    title: L('Technologie & intelligence artificielle', 'Technology & artificial intelligence'),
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
    title: L('DeFi & actifs numériques', 'DeFi & digital assets'),
    html: L(
      `<ul>
        <li>Market making, liquidity providing, lending &amp; borrowing</li>
        <li>Delta hedging et arbitrage de funding rate (spot / perpétuels)</li>
        <li>Suivi de portefeuilles, métriques de risque, tableaux de bord on-chain</li>
      </ul>`,
      `<ul>
        <li>Market making, liquidity providing, lending &amp; borrowing</li>
        <li>Delta hedging and funding-rate arbitrage (spot / perpetuals)</li>
        <li>Portfolio tracking, risk metrics, on-chain dashboards</li>
      </ul>`
    )
  },
  {
    span: 6, reveal: 'up',
    title: L('Entrepreneuriat & produit', 'Entrepreneurship & product'),
    html: L(
      `<ul>
        <li>AFIA : écosystème d’agents IA d’analyse financière pour TPE/PME</li>
        <li>Radar Meublé : micro-SaaS de conformité, 34 969 communes</li>
        <li>Sites vitrines, maquettes et prospection locale</li>
      </ul>`,
      `<ul>
        <li>AFIA: AI-agent ecosystem for SME financial analysis</li>
        <li>Radar Meublé: compliance micro-SaaS, 34,969 municipalities</li>
        <li>Showcase websites, mock-ups and local outreach</li>
      </ul>`
    )
  }
];

/* ---------- Parcours ---------- */
const EXPERIENCE = [
  {
    date: L('Août 2026 — Présent', 'Aug 2026 — Present'),
    title: L('Assistant Titrisation (apprentissage)', 'Securitisation Assistant (apprenticeship)'),
    org: 'Crédit Agricole CIB — Global Market Division · Montrouge',
    bullets: L(
      [
        'Conception et automatisation de 2 reportings mensuels pour des conduits et entités de financement ABCP.',
        'Modélisation et simulation de l’évolution des comptes en devises d’un conduit ABCP ; études quantitatives ad hoc pour la direction GMD.',
        'Audit de l’application des conventions de comptes : écart identifié et présenté au directoire.',
        'Refinancement ABCP, recherche d’actifs éligibles Green Bonds, conformité des titrisations (CRR, STS).'
      ],
      [
        'Design and automation of 2 monthly reports for ABCP conduits and funding entities.',
        'Modelling and simulation of the evolution of an ABCP conduit’s foreign-currency accounts; ad hoc quantitative studies for the GMD division.',
        'Audit of how account conventions were applied: gap identified and presented to the management board.',
        'ABCP refinancing, sourcing of Green Bond eligible assets, securitisation compliance (CRR, STS).'
      ]
    ),
    tags: ['Titrisation', 'ABCP', 'Green Bonds', 'CRR · STS', 'VBA / Python']
  },
  {
    date: L('Mai — Sept. 2025', 'May — Sept. 2025'),
    title: L('Assistant Asset Manager — gestion corporate', 'Asset Manager Assistant — corporate'),
    org: 'MVPartenaires · Limoges',
    bullets: L(
      [
        'Simulations et stress tests de trésorerie dans le cadre d’une levée de fonds de 3 M€.',
        'Création de projets d’investissement (SCPI, produits structurés) et d’allocations d’actifs sur mesure.',
        'Suivi des fonds Fixed Income et Equity : sensibilité aux taux d’intérêt et impact sur l’allocation.',
        'Reporting financier (Excel / PowerPoint), conformité : profil de risque, KYC, Tracfin.'
      ],
      [
        'Cash-flow simulations and treasury stress tests for a €3M fundraising.',
        'Design of investment projects (SCPI, structured products) and tailor-made asset allocations.',
        'Monitoring of Fixed Income and Equity funds: interest-rate sensitivity and allocation impact.',
        'Financial reporting (Excel / PowerPoint), compliance: risk profile, KYC, Tracfin.'
      ]
    ),
    tags: ['Asset management', 'Corporate finance', 'Stress testing', 'KYC']
  },
  {
    date: L('Juin — Août 2024', 'June — Aug. 2024'),
    title: L('Assistant Asset Manager — gestion retail', 'Asset Manager Assistant — retail'),
    org: 'MVPartenaires · Limoges',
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
    tags: ['Gestion de patrimoine', 'Reporting', 'Excel']
  }
];

const EDUCATION = [
  {
    date: L('2026 — Présent', '2026 — Present'),
    title: L('Master 272 — Ingénierie économique et financière (apprentissage)', 'Master 272 — Economic & Financial Engineering (apprenticeship)'),
    org: 'Paris Dauphine — PSL',
    logo: 'dauphine',
    bullets: L(
      ['Finance de marché, produits dérivés, informatique pour la finance de marché, modélisation financière, VBA.'],
      ['Capital markets, derivatives, computing for market finance, financial modelling, VBA.']
    ),
    tags: ['Finance de marché', 'Dérivés', 'VBA']
  },
  {
    date: L('2025 — 2026', '2025 — 2026'),
    title: L('Mobilité Erasmus+ — Production Engineering & Management', 'Erasmus+ exchange — Production Engineering & Management'),
    org: 'Technical University of Crete · La Canée, Grèce',
    logo: 'tuc',
    bullets: L(
      [
        '63 ECTS, mention Excellent, 18,8/20 (S1 : 19,66/20).',
        'Major en Ingénierie Financière, Processus Stochastiques, Optimisation Combinatoire (10/10) ; Théorie des jeux et Analyse d’investissement (9,5/10).'
      ],
      [
        '63 ECTS, Excellent distinction, 18.8/20 (S1: 19.66/20).',
        'Top grades in Financial Engineering, Stochastic Processes, Combinatorial Optimisation (10/10); Game Theory and Investment Analysis (9.5/10).'
      ]
    ),
    tags: ['Erasmus+', 'Ingénierie financière', 'Processus stochastiques']
  },
  {
    date: L('2023 — 2026', '2023 — 2026'),
    title: L('Licence d’Économie — parcours international', 'Bachelor in Economics — international track'),
    org: 'Université de Limoges',
    logo: 'limoges',
    bullets: L(
      ['Mention Très Bien.', 'Major en Mathématiques, Statistiques quantitatives, Macroéconomie ; Finance internationale, Économétrie.'],
      ['"Très Bien" distinction.', 'Top grades in Mathematics, Quantitative Statistics, Macroeconomics; International Finance, Econometrics.']
    ),
    tags: ['Économie', 'Statistiques', 'Économétrie']
  },
  {
    date: '2023',
    title: L('Baccalauréat ES, option Droit — mention Bien', 'Baccalauréat (Economics & Social), Law option — "Bien" distinction'),
    org: 'Lycée Sainte-Marthe Saint-Front · Bergerac',
    bullets: L(['18/20 en mathématiques, 16/20 en économie.'], ['18/20 in mathematics, 16/20 in economics.']),
    tags: []
  }
];

/* ---------- Projets ---------- */
const P = (fr, en) => ({ t: 'p', fr, en });
const UL = (items) => ({ t: 'ul', items: items.map(([fr, en]) => ({ fr, en })) });
const MET = (items) => ({ t: 'metrics', items: items.map(([v, fr, en]) => ({ v, fr, en })) });
const NOTE = (title_fr, title_en, fr, en) => ({ t: 'note', title: L(title_fr, title_en), fr, en });
const TABLE = (head, rows) => ({ t: 'table', head, rows });
const IMG = (src, fr, en) => ({ t: 'img', src, fr, en });

const PROJECTS = [
  {
    id: 'ml-volatilite-implicite',
    cats: ['quant', 'ia'],
    year: L('Juillet 2026', 'July 2026'),
    status: L('En ligne', 'Live'),
    title: L('Prédiction de volatilité implicite : RF vs XGBoost vs MLP', 'Implied volatility prediction: RF vs XGBoost vs MLP'),
    tagline: L('Inverser Black-Scholes par machine learning, puis expliquer chaque modèle.', 'Inverting Black-Scholes with machine learning, then explaining every model.'),
    tags: ['Python', 'PyTorch', 'XGBoost', 'SHAP', 'Streamlit'],
    links: [
      { kind: 'live', href: 'https://iv-prediction-rf-xgb-mlp.streamlit.app/', label: L('Application Streamlit', 'Streamlit app') },
      { kind: 'github', href: GITHUB + '/Implied-Volatility-Prediction---RF-vs-XGB-vs-MLP', label: L('Code sur GitHub', 'Code on GitHub') }
    ],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Une application Streamlit qui compare trois modèles pour retrouver la volatilité implicite d’un call européen à partir de son prix. Les modèles sont entraînés sur 100 000 options simulées. Au-delà du score, l’application explique et visualise : grecques, surfaces 3D, zones où chaque modèle domine, explicabilité SHAP.',
            'A Streamlit application comparing three models that recover the implied volatility of a European call from its price. Models are trained on 100,000 simulated options. Beyond the score, the app explains and visualises: Greeks, 3D surfaces, regions where each model dominates, SHAP explainability.'),
          MET([['0,970', 'R² du MLP PyTorch (test)', 'R² of the PyTorch MLP (test)'], ['1,47 pt', 'erreur moyenne en points de vol.', 'mean error in vol points'], ['100 000', 'options simulées', 'simulated options'], ['5', 'onglets d’analyse', 'analysis tabs']])
        ]
      },
      {
        id: 'technique', label: L('Technique', 'Technique'), blocks: [
          UL([
            ['<b>Simulation</b> : 100 000 calls européens (S₀ = 100, K de 70 à 130, T de 0,1 à 3 ans, σ de 5 à 60 %, r de 0 à 8 %), bruit de 2 % sur le prix.', '<b>Simulation</b>: 100,000 European calls (S₀ = 100, K 70–130, T 0.1–3 years, σ 5–60 %, r 0–8 %), 2 % noise on price.'],
            ['<b>Variables</b> : log-moneyness, strike, maturité, taux, prix.', '<b>Features</b>: log-moneyness, strike, maturity, rate, price.'],
            ['<b>Random Forest et XGBoost</b> : GridSearchCV à 5 folds, optimisé sur la MAE.', '<b>Random Forest and XGBoost</b>: 5-fold GridSearchCV, optimised on MAE.'],
            ['<b>MLP PyTorch</b> : 5 → 128 → 128 → 64 → 1, GELU, BatchNorm, AdamW, 100 époques, découpage 80/10/10, standardisation de X et de y.', '<b>PyTorch MLP</b>: 5 → 128 → 128 → 64 → 1, GELU, BatchNorm, AdamW, 100 epochs, 80/10/10 split, X and y standardised.']
          ]),
          TABLE([L('Modèle', 'Model'), 'R²', L('MAE (pts de vol.)', 'MAE (vol pts)')], [['MLP PyTorch', '0,970', '1,47'], ['XGBoost', '0,964', '1,72'], ['Random Forest', '0,912', '3,03']])
        ]
      },
      {
        id: 'app', label: L('Application', 'The app'), blocks: [
          UL([
            ['Prédiction ponctuelle et grecques (Δ, Γ, vega, thêta, rho) calculées à partir des prédictions du réseau.', 'Point prediction and Greeks (Δ, Γ, vega, theta, rho) computed from the network’s predictions.'],
            ['Cartographie 3D des zones où chaque modèle domine.', '3D map of the regions where each model dominates.'],
            ['Surface de volatilité et animation 4D « respiration du marché » : comportements sticky-strike et sticky-delta.', 'Volatility surface and 4D "market breathing" animation: sticky-strike vs sticky-delta behaviour.'],
            ['Explicabilité SHAP : TreeExplainer, DeepExplainer, graphes waterfall locaux.', 'SHAP explainability: TreeExplainer, DeepExplainer, local waterfall plots.']
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre & suite', 'Scope & next steps'), blocks: [
          NOTE('Ce que le projet démontre — et ce qu’il ne démontre pas', 'What the project shows — and what it does not',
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
    id: 'monte-carlo-convergence',
    cats: ['quant'],
    year: L('Juillet 2026', 'July 2026'),
    status: L('En ligne', 'Live'),
    title: L('Black-Scholes vs Monte-Carlo : simulateur de convergence', 'Black-Scholes vs Monte-Carlo: convergence simulator'),
    tagline: L('Voir la loi des grands nombres à l’œuvre sur le prix d’une option.', 'Watching the law of large numbers at work on an option price.'),
    tags: ['Python', 'NumPy', 'SciPy', 'Streamlit'],
    links: [
      { kind: 'live', href: 'https://monte-carlo-convergence-in-option-pricing-4ye4vbfdybdiczskpluh.streamlit.app/', label: L('Application Streamlit', 'Streamlit app') },
      { kind: 'github', href: GITHUB + '/Monte-Carlo-Convergence-in-Option-Pricing', label: L('Code sur GitHub', 'Code on GitHub') }
    ],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Application interactive qui calcule le prix de calls et de puts européens de deux façons — la formule fermée de Black-Scholes-Merton et une simulation Monte-Carlo — pour étudier empiriquement la vitesse de convergence, les trajectoires du sous-jacent et les sensibilités.',
            'Interactive application that prices European calls and puts in two ways — the Black-Scholes-Merton closed form and a Monte-Carlo simulation — to study convergence speed, underlying paths and sensitivities empirically.'),
          MET([['1/√N', 'vitesse de convergence vérifiée', 'convergence rate verified'], ['95 %', 'intervalle de confiance affiché', 'confidence interval shown'], ['5', 'grecques calculées', 'Greeks computed']])
        ]
      },
      {
        id: 'technique', label: L('Technique', 'Technique'), blocks: [
          UL([
            ['Trajectoires de mouvement brownien géométrique : S<sub>T</sub> = S₀·exp((r − σ²/2)T + σ√T·Z).', 'Geometric Brownian motion paths: S<sub>T</sub> = S₀·exp((r − σ²/2)T + σ√T·Z).'],
            ['Estimateur actualisé, erreur standard σ̂/√N et intervalle de confiance à 95 %.', 'Discounted estimator, standard error σ̂/√N and 95 % confidence interval.'],
            ['Grecques analytiques : Δ, Γ, vega, thêta, rho pour calls et puts.', 'Analytical Greeks: Δ, Γ, vega, theta, rho for calls and puts.'],
            ['Volatilité implicite par Newton-Raphson : σₙ₊₁ = σₙ − (C(σₙ) − C<sub>marché</sub>) / vega, avec garde-fous sur vega nul et σ ≤ 0.', 'Implied volatility via Newton-Raphson: σₙ₊₁ = σₙ − (C(σₙ) − C<sub>market</sub>) / vega, with guards for zero vega and σ ≤ 0.']
          ])
        ]
      },
      {
        id: 'essayer', label: L('À essayer', 'Try it'), blocks: [
          P('Le pricer de la section « Lab » de ce site reprend ces mêmes formules en JavaScript : bougez les curseurs et lancez la simulation pour voir l’intervalle de confiance se resserrer.',
            'The pricer in this site’s "Lab" section reuses the same formulas in JavaScript: move the sliders and run the simulation to watch the confidence interval tighten.')
        ]
      }
    ]
  },
  {
    id: 'crypto-portfolio-tracker',
    cats: ['quant', 'ia'],
    year: L('Décembre 2026', 'December 2026'),
    status: L('Code ouvert', 'Open source'),
    title: L('Crypto portfolio tracker : tableau de bord Streamlit', 'Crypto portfolio tracker: Streamlit dashboard'),
    tagline: L('Un portefeuille géré face au buy & hold et au 100 % BTC : performance, drawdown, allocation.', 'A managed portfolio vs buy & hold and 100 % BTC: performance, drawdown, allocation.'),
    tags: ['Python', 'Streamlit', 'Plotly', 'Pandas'],
    links: [{ kind: 'github', href: GITHUB + '/crypto-portfolio-tracker', label: L('Code sur GitHub', 'Code on GitHub') }],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Tableau de bord qui compare un portefeuille crypto géré selon une règle simple de suivi de tendance à deux références : buy & hold équipondéré et 100 % BTC. KPI, courbe de performance, allocation, risque (drawdown), rendements mensuels et journal des opérations.',
            'Dashboard comparing a crypto portfolio managed by a simple trend-following rule with two benchmarks: equal-weight buy & hold and 100 % BTC. KPIs, performance curve, allocation, risk (drawdown), monthly returns and trade log.'),
          IMG('assets/img/crypto-dashboard.png', 'Capture du tableau de bord (données de démonstration synthétiques)', 'Dashboard screenshot (synthetic demo data)')
        ]
      },
      {
        id: 'technique', label: L('Technique', 'Technique'), blocks: [
          UL([
            ['Détection automatique des quatre tableaux d’un classeur Excel (valeur, allocation, prix, opérations) et chargement mis en cache.', 'Automatic detection of the four tables in an Excel workbook (value, allocation, prices, trades) with cached loading.'],
            ['Métriques de risque : drawdown maximal, rendements mensuels, comparaison à deux références.', 'Risk metrics: maximum drawdown, monthly returns, comparison with two benchmarks.'],
            ['Accès protégé par mot de passe via les secrets Streamlit ; les données privées restent hors du dépôt (.gitignore).', 'Password-protected access through Streamlit secrets; private data stays out of the repository (.gitignore).'],
            ['Démo : 10 actifs + USDC, 50 000 $, rééquilibrage hebdomadaire, filtre de tendance sur la moyenne mobile 50 jours du BTC (actifs risqués réduits à 40 % sous la moyenne), bande de 3 points, frais de 0,1 %.', 'Demo: 10 assets + USDC, $50,000, weekly rebalancing, trend filter on BTC’s 50-day moving average (risk assets cut to 40 % below it), 3-point band, 0.1 % fees.']
          ])
        ]
      },
      {
        id: 'resultats', label: L('Résultats (démo)', 'Results (demo)'), blocks: [
          MET([['−34 %', 'drawdown max. du portefeuille géré', 'managed portfolio max drawdown'], ['−48 %', 'drawdown max. du 100 % BTC', '100 % BTC max drawdown'], ['79,9 k$', 'valeur finale gérée', 'managed final value']]),
          NOTE('Données synthétiques', 'Synthetic data',
            'Prix simulés (mouvements browniens corrélés par un facteur de marché commun) : ces résultats illustrent le mécanisme de réduction du risque, pas une performance réelle ni prédictive. Le tirage aléatoire a été choisi pour obtenir un marché plausible ; c’est indiqué dans le README.',
            'Simulated prices (Brownian motions correlated through a common market factor): these results illustrate the risk-reduction mechanism, not real or predictive performance. The random seed was chosen to get a plausible market; this is disclosed in the README.')
        ]
      }
    ]
  },
  {
    id: 'garmin-coach',
    cats: ['produit', 'ia'],
    year: L('Nov. — Déc. 2026', 'Nov. — Dec. 2026'),
    status: L('En ligne', 'Live'),
    title: L('Garmin Coach : application d’entraînement (PWA + montre)', 'Garmin Coach: training app (PWA + watch)'),
    tagline: L('Les données d’une montre transformées en conseils de coach, du téléphone au poignet.', 'Watch data turned into coaching advice, from phone to wrist.'),
    tags: ['TypeScript', 'React', 'Supabase', 'Python', 'Monkey C'],
    links: [
      { kind: 'github', href: GITHUB + '/garmin-coach', label: L('Code sur GitHub', 'Code on GitHub') },
      { kind: 'live', href: 'https://garmin-coach-sigma.vercel.app', label: L('Application (connexion requise)', 'App (login required)') }
    ],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Application personnelle qui transforme les données d’une montre Garmin en conseils d’entraînement : charge aiguë / chronique, variabilité cardiaque, sommeil, questionnaire quotidien et douleurs articulaires propres à la calisthénie. Elle se compose d’une PWA installable, d’un back-office Python et de deux applications pour la montre (vívoactive 5).',
            'Personal application that turns Garmin watch data into training advice: acute / chronic load, heart-rate variability, sleep, a daily questionnaire and the joint pain specific to calisthenics. It consists of an installable PWA, a Python back-office and two watch apps (vívoactive 5).'),
          MET([['30', 'commits', 'commits'], ['3', 'langages (TS, Python, Monkey C)', 'languages (TS, Python, Monkey C)'], ['5', 'écrans de la PWA', 'PWA screens']])
        ]
      },
      {
        id: 'technique', label: L('Architecture', 'Architecture'), blocks: [
          UL([
            ['<b>Règles de coaching</b> écrites en clair et modifiables : ratio de charge 7 jours / 28 jours, plages d’effort par couleur, alertes selon les articulations sollicitées.', '<b>Coaching rules</b> written in plain code and easy to edit: 7-day / 28-day load ratio, effort ranges by colour, alerts depending on the joints under stress.'],
            ['<b>Front</b> : React + Vite + TypeScript, PWA installable et utilisable hors ligne (service worker).', '<b>Front-end</b>: React + Vite + TypeScript, installable PWA that works offline (service worker).'],
            ['<b>Données</b> : Supabase avec règles de sécurité (chaque compte ne lit que ses données) ; synchronisation Python planifiée par GitHub Actions.', '<b>Data</b>: Supabase with row-level security (each account only reads its own data); scheduled Python sync via GitHub Actions.'],
            ['<b>API</b> serverless sur Vercel ; <b>montre</b> : appli et cadran Connect IQ en Monkey C, reliés au serveur par le Bluetooth du téléphone.', '<b>API</b> serverless on Vercel; <b>watch</b>: Connect IQ app and watch face in Monkey C, linked to the server through the phone’s Bluetooth.'],
            ['Missions, badges, récapitulatif mensuel : une couche de motivation sur des données de santé.', 'Missions, badges, monthly recap: a motivation layer on top of health data.']
          ])
        ]
      },
      {
        id: 'limites', label: L('Notes', 'Notes'), blocks: [
          NOTE('Conseils, pas avis médical', 'Coaching advice, not medical advice',
            'Les règles sont des conseils d’entraînement fondés sur des ratios de charge classiques ; elles ne remplacent pas un avis médical. Les données personnelles ne sont jamais versées sur GitHub : sans configuration, l’application tourne en mode démo.',
            'The rules are training advice based on standard load ratios; they do not replace medical advice. Personal data is never pushed to GitHub: without configuration the app runs in demo mode.')
        ]
      }
    ]
  },
  {
    id: 'afia-agents-ia',
    cats: ['ia'],
    year: L('Été 2025', 'Summer 2025'),
    status: L('Thèse · 19/20', 'Thesis · 19/20'),
    title: L('AFIA : agents IA d’analyse financière pour TPE/PME', 'AFIA: AI agents for SME financial analysis'),
    tagline: L('Thèse notée 19/20 : automatiser l’analyse quantitative et textuelle d’une entreprise.', 'Thesis graded 19/20: automating the quantitative and textual analysis of a company.'),
    tags: ['IA agentique', 'Python', 'Streamlit', 'RGPD'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Conception d’un écosystème d’agents IA capable d’analyser la santé financière d’une petite entreprise à partir de ses bilans. Le projet est né d’une feuille de route de 43 pages (architecture, MVP, modèle économique, RGPD) avant de devenir une thèse validée par la note de 19/20.',
            'Design of an AI-agent ecosystem able to assess a small company’s financial health from its financial statements. The project started from a 43-page roadmap (architecture, MVP, business model, GDPR) before becoming a thesis graded 19/20.'),
          MET([['19/20', 'note de la thèse', 'thesis grade'], ['43', 'pages de feuille de route', 'pages of roadmap']])
        ]
      },
      {
        id: 'technique', label: L('Technique', 'Technique'), blocks: [
          UL([
            ['<b>Risque de crédit</b> : capacité de remboursement, analyse bilancielle, modélisation des cash-flows futurs.', '<b>Credit risk</b>: repayment capacity, balance-sheet analysis, forecasting of future cash-flows.'],
            ['<b>Agents spécialisés</b> pour la structure du capital : free cash-flow, ratios de levier, couverture des intérêts, solvabilité.', '<b>Specialised agents</b> for capital structure: free cash-flow, leverage ratios, interest coverage, solvency.'],
            ['<b>Architecture locale</b> conforme au RGPD, extraction de données par scraper et API INSEE.', '<b>Local, GDPR-compliant architecture</b>, data extraction via scraper and the INSEE API.'],
            ['Outil d’extraction de bilans (« Harvester », Streamlit) et calculateur de ratios.', 'Balance-sheet extraction tool ("Harvester", Streamlit) and ratio calculator.']
          ])
        ]
      }
    ]
  },
  {
    id: 'recherche-quantitative',
    cats: ['quant'],
    year: L('Août 2024 — Présent', 'Aug 2024 — Present'),
    status: L('En continu', 'Ongoing'),
    title: L('Recherche quantitative & modélisation financière', 'Quantitative research & financial modelling'),
    tagline: L('Gestion de portefeuille pour compte propre : stratégie, risque, simulation.', 'Own-account portfolio management: strategy, risk, simulation.'),
    tags: ['Monte-Carlo', 'Markowitz', 'VaR', 'Streamlit', 'Excel'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Depuis août 2024, un laboratoire personnel de modélisation : analyse top-down, simulation, construction de portefeuille et suivi du risque.',
            'Since August 2024, a personal modelling lab: top-down analysis, simulation, portfolio construction and risk monitoring.')
        ]
      },
      {
        id: 'technique', label: L('Méthodes', 'Methods'), blocks: [
          UL([
            ['<b>Analyse top-down</b> : courbe des taux, spreads, volatilité.', '<b>Top-down analysis</b>: yield curve, spreads, volatility.'],
            ['<b>Simulation</b> : Monte-Carlo adossé aux modèles de Merton et au mouvement brownien géométrique.', '<b>Simulation</b>: Monte-Carlo based on the Merton model and geometric Brownian motion.'],
            ['<b>Produits dérivés</b> : conception et test de stratégies, pilotage du risque et de l’exposition par les grecques.', '<b>Derivatives</b>: strategy design and testing, risk and exposure management through the Greeks.'],
            ['<b>Portefeuille</b> : frontière efficiente de Markowitz, backtest, suivi de la VaR, du ratio de Sharpe et du drawdown.', '<b>Portfolio</b>: Markowitz efficient frontier, backtesting, tracking of VaR, Sharpe ratio and drawdown.'],
            ['<b>Outils</b> : tableaux de bord Excel et Streamlit (corrélations, risque).', '<b>Tools</b>: Excel and Streamlit dashboards (correlations, risk).']
          ])
        ]
      }
    ]
  },
  {
    id: 'arbitrage-funding-rate',
    cats: ['quant'],
    year: '2026',
    status: L('Prototype · paper trading', 'Prototype · paper trading'),
    title: L('Moteur d’arbitrage de funding rate (spot / perpétuels)', 'Funding-rate arbitrage engine (spot / perpetuals)'),
    tagline: L('Scanner, évaluer et suivre les écarts de taux de financement entre marchés.', 'Scanning, evaluating and tracking funding-rate gaps across markets.'),
    tags: ['Python', 'asyncio', 'APIs d’échanges', 'Dashboard'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Application Python d’environ 2 700 lignes réparties en 8 modules : elle scanne les marchés, estime la rentabilité de positions couvertes (spot long, perpétuel short) puis suit les positions. Elle tourne en mode paper trading par défaut.',
            'Python application of about 2,700 lines across 8 modules: it scans markets, estimates the profitability of hedged positions (long spot, short perpetual) and then tracks them. It runs in paper-trading mode by default.'),
          MET([['8', 'modules', 'modules'], ['≈ 2 700', 'lignes de Python', 'lines of Python'], ['3+', 'plateformes d’échange', 'exchanges']])
        ]
      },
      {
        id: 'technique', label: L('Architecture', 'Architecture'), blocks: [
          UL([
            ['<b>Collecte de données</b> asynchrone sur plusieurs plateformes (spot et perpétuels).', 'Asynchronous <b>data collection</b> across several venues (spot and perpetuals).'],
            ['<b>Évaluation</b> : profit estimé par jour et par semaine net des frais maker / taker, score de risque, faisabilité d’exécution et motif de rejet.', '<b>Evaluation</b>: estimated daily and weekly profit net of maker / taker fees, risk score, execution feasibility and rejection reason.'],
            ['<b>Gestion de positions</b>, notifications et tableau de bord de suivi.', '<b>Position management</b>, notifications and a monitoring dashboard.'],
            ['Clés d’API lues dans l’environnement et bac à sable activé par défaut.', 'API keys read from the environment and sandbox enabled by default.']
          ]),
          NOTE('Statut', 'Status', 'Prototype de recherche : aucun résultat de performance n’est revendiqué. Le code n’est pas publié ; je le présente volontiers sur demande.', 'Research prototype: no performance result is claimed. The code is not published; I am happy to walk through it on request.')
        ]
      }
    ]
  },
  {
    id: 'radar-meuble',
    cats: ['produit'],
    year: L('Déc. 2026', 'Dec. 2026'),
    status: L('Prêt · mise en ligne à venir', 'Ready · launch pending'),
    title: L('Radar Meublé : micro-SaaS de conformité des locations touristiques', 'Radar Meublé: tourist-rental compliance micro-SaaS'),
    tagline: L('Les règles des meublés de tourisme, commune par commune.', 'Furnished tourist rental rules, municipality by municipality.'),
    tags: ['Open data', 'Stripe', 'Tests automatisés', 'Étude de marché'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Base de règles locales pour les locations meublées de tourisme (type Airbnb) : changement d’usage, plafond de 90 ou 120 jours, enregistrement, quotas, zone tendue, taxe de séjour. Un site complet avec une page par commune.',
            'Database of local rules for furnished tourist rentals (Airbnb-type): change of use, 90 or 120-day cap, registration, quotas, tight-market zone, tourist tax. A complete site with one page per municipality.'),
          MET([['34 969', 'communes', 'municipalities'], ['32 282', 'taux de taxe de séjour', 'tourist-tax rates'], ['3 690', 'communes en zone tendue', 'tight-market municipalities'], ['413', 'communes à règles locales sourcées', 'municipalities with sourced local rules']])
        ]
      },
      {
        id: 'technique', label: L('Méthode', 'Method'), blocks: [
          UL([
            ['<b>Sources officielles ou ouvertes</b> : DGFiP, DILA, data.gouv.fr (licence ouverte, avec attribution), règlements et délibérations, portails de déclaration des collectivités.', '<b>Official or open sources</b>: DGFiP, DILA, data.gouv.fr (open licence, with attribution), by-laws and council resolutions, municipal declaration portals.'],
            ['<b>Traçabilité</b> : chaque règle est datée, sourcée et conservée avec son historique.', '<b>Traceability</b>: each rule is dated, sourced and kept with its history.'],
            ['<b>Produit</b> : étude de marché, direction artistique, paiement Stripe, tests automatisés.', '<b>Product</b>: market study, art direction, Stripe payment, automated tests.']
          ])
        ]
      }
    ]
  },
  {
    id: 'sites-vitrines-prospection',
    cats: ['produit'],
    year: '2026',
    status: L('Missions & prospection', 'Freelance & outreach'),
    title: L('Sites vitrines & prospection locale', 'Showcase websites & local outreach'),
    tagline: L('De la maquette personnalisée à la proposition commerciale chiffrée.', 'From a personalised mock-up to a priced commercial proposal.'),
    tags: ['HTML / CSS / JS', 'Fiverr', 'Prospection'],
    links: [{ kind: 'github', href: GITHUB + '/ExactShapeSolution', label: L('Exemple : site vitrine', 'Example: showcase site') }],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Missions de création de sites (Fiverr) et démarche de prospection : une maquette HTML personnalisée pour chaque commerce visé, une proposition commerciale chiffrée avec abonnement et un suivi des contacts.',
            'Website creation gigs (Fiverr) and an outreach process: a personalised HTML mock-up for each targeted business, a priced commercial proposal with subscription, and contact tracking.')
        ]
      },
      {
        id: 'technique', label: L('Démarche', 'Process'), blocks: [
          UL([
            ['Prospection d’une quinzaine de restaurants en Crète et de commerces du 7e arrondissement de Paris.', 'Outreach to about fifteen restaurants in Crete and shops in Paris’s 7th arrondissement.'],
            ['Un dossier par prospect : maquette, proposition d’une page, script d’approche et réponses aux objections ; suivi des statuts dans un fichier CSV.', 'One folder per prospect: mock-up, one-page proposal, approach script and objection handling; status tracking in a CSV file.'],
            ['Objectif de rythme : 10 contacts par semaine.', 'Pace target: 10 contacts per week.']
          ])
        ]
      }
    ]
  },
  {
    id: 'revision-series-temporelles',
    cats: ['etudes'],
    year: L('Déc. 2026', 'Dec. 2026'),
    status: L('En ligne', 'Live'),
    title: L('Site de révision : séries temporelles (M1)', 'Revision site: time series (M1)'),
    tagline: L('Sprints de 5 minutes, ateliers R, partiel blanc chronométré.', '5-minute sprints, R workshops, timed mock exam.'),
    tags: ['JavaScript', 'GitHub Pages', 'Économétrie'],
    links: [
      { kind: 'live', href: 'https://leandr75e.github.io/revision-econometrie/', label: L('Voir le site', 'View the site') },
      { kind: 'github', href: GITHUB + '/revision-econometrie', label: L('Code sur GitHub', 'Code on GitHub') }
    ],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Site interactif conçu pour préparer le partiel de séries temporelles du Master : réflexes de formules, lecture de sorties R, seuils de décision, exercices ARMA générés, QCM et flashcards.',
            'Interactive site built to prepare the Master’s time-series exam: formula reflexes, reading R output, decision thresholds, generated ARMA exercises, quizzes and flashcards.')
        ]
      },
      {
        id: 'technique', label: L('Contenu', 'Content'), blocks: [
          UL([
            ['Sprints de 5 minutes entre deux sessions de travail.', '5-minute sprints between work sessions.'],
            ['Ateliers : ADF, KPSS, validation de modèles, prévisions, VAR / IRF, Johansen.', 'Workshops: ADF, KPSS, model validation, forecasting, VAR / IRF, Johansen.'],
            ['Annales 2022, 2023 et 2025, formulaire, tables et partiel blanc chronométré.', '2022, 2023 and 2025 past papers, formula sheet, tables and a timed mock exam.']
          ])
        ]
      }
    ]
  },
  {
    id: 'quiz-master-ief',
    cats: ['etudes'],
    year: L('Sept. 2026', 'Sept. 2026'),
    status: L('Code ouvert', 'Open source'),
    title: L('Quiz de révision du Master IEF (micro, macro, portefeuille)', 'Master IEF revision quizzes (micro, macro, portfolio)'),
    tagline: L('Plus de 200 questions interactives, en un seul fichier HTML par matière.', 'Over 200 interactive questions, one HTML file per subject.'),
    tags: ['HTML', 'JavaScript'],
    links: [
      { kind: 'github', href: GITHUB + '/Micro', label: L('Microéconomie', 'Microeconomics') },
      { kind: 'github', href: GITHUB + '/Macro', label: L('Macroéconomie', 'Macroeconomics') },
      { kind: 'github', href: GITHUB + '/GDP', label: L('Gestion de portefeuille', 'Portfolio management') }
    ],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Trois quiz autonomes pour réviser les cours du Master : gestion de portefeuille, microéconomie (100 questions) et macroéconomie de la croissance (107 questions).',
            'Three self-contained quizzes to revise Master courses: portfolio management, microeconomics (100 questions) and growth macroeconomics (107 questions).'),
          MET([['100', 'questions de microéconomie', 'microeconomics questions'], ['107', 'questions de macroéconomie', 'macroeconomics questions']])
        ]
      }
    ]
  },
  {
    id: 'ia-locale-agents',
    cats: ['ia'],
    year: '2026',
    status: L('Expérimentation', 'Experiment'),
    title: L('IA locale & agents : assistants sur mesure', 'Local AI & agents: custom assistants'),
    tagline: L('Des modèles qui tournent sur ma machine, calibrés sur mes usages.', 'Models running on my own machine, tuned to my use cases.'),
    tags: ['Ollama', 'Llama 3', 'Agents', 'Python'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Expérimentations d’IA locale : un assistant e-mail fondé sur Llama 3 (via Ollama) calibré sur mon style d’écriture, et la mise en place d’une passerelle d’agent (OpenClaw) reliée à une messagerie.',
            'Local AI experiments: an e-mail assistant based on Llama 3 (through Ollama) calibrated on my writing style, and the set-up of an agent gateway (OpenClaw) connected to a messaging app.'),
          UL([
            ['Intérêt : garder les données en local (logique RGPD) et comprendre ce que les agents savent — et ne savent pas — faire.', 'Why: keeping data local (GDPR logic) and understanding what agents can — and cannot — do.']
          ])
        ]
      }
    ]
  },
  {
    id: 'excel-dashboard-risque',
    cats: ['quant'],
    year: L('Nov. 2025 — 2026', 'Nov. 2025 — 2026'),
    status: L('Classeur Excel', 'Excel workbook'),
    title: L('Dashboard de risque de portefeuille sous Excel', 'Portfolio risk dashboard in Excel'),
    tagline: L('Merton, mouvement brownien géométrique, VaR et frontière efficiente : tout par formules, sans macro.', 'Merton, geometric Brownian motion, VaR and efficient frontier: all by formulas, no macros.'),
    tags: ['Excel', 'Monte-Carlo', 'VaR', 'Markowitz'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Un classeur de 13 onglets qui va de la donnée de marché à la décision : on choisit une allocation parmi plusieurs portefeuilles, un capital initial et un horizon, et le tableau de bord affiche rendement espéré, volatilité, VaR à 95 % et 99 % et simulations. Douze actifs : grandes valeurs internationales, or, argent et indice de volatilité.',
            'A 13-sheet workbook that goes from market data to a decision: pick an allocation among several portfolios, an initial capital and a horizon, and the dashboard shows expected return, volatility, 95 % and 99 % VaR and simulations. Twelve assets: large international stocks, gold, silver and the volatility index.'),
          MET([['13', 'onglets', 'sheets'], ['≈ 49 000', 'formules', 'formulas'], ['8', 'graphiques', 'charts'], ['12', 'actifs suivis', 'tracked assets']])
        ]
      },
      {
        id: 'technique', label: L('Méthodes', 'Methods'), blocks: [
          UL([
            ['<b>Simulation</b> : portefeuille simulé à la manière de Merton (log-rendements, μ et σ quotidiens du portefeuille), puis projection par mouvement brownien géométrique. Chaque onglet de simulation compte plus de 16 000 formules.', '<b>Simulation</b>: portfolio simulated Merton-style (log-returns, daily μ and σ of the portfolio), then projected with a geometric Brownian motion. Each simulation sheet holds over 16,000 formulas.'],
            ['<b>VaR à 95 % et 99 %</b> : approches analytique (variance-covariance) et historique, en relatif et en absolu, avec comptage des violations pour backtester le modèle.', '<b>95 % and 99 % VaR</b>: analytical (variance-covariance) and historical approaches, relative and absolute, with breach counts to backtest the model.'],
            ['<b>Frontière efficiente</b> : dix portefeuilles efficients avec et sans vente à découvert, plus les portefeuilles de rendement maximal, minimal et de variance minimale, comparés dans un onglet dédié.', '<b>Efficient frontier</b>: ten efficient portfolios with and without short-selling, plus the maximum-return, minimum-return and minimum-variance portfolios, compared on a dedicated sheet.'],
            ['<b>Statistiques</b> : matrices de corrélation et de covariance, moments des rendements, jeu de données de 1 000 lignes.', '<b>Statistics</b>: correlation and covariance matrices, return moments, a 1,000-row dataset.'],
            ['<b>Tableau de bord</b> : choix du portefeuille, capital, horizon, bouton de rechargement et quatre graphiques.', '<b>Dashboard</b>: portfolio choice, capital, horizon, a reload button and four charts.']
          ])
        ]
      },
      {
        id: 'structure', label: L('Structure du classeur', 'Workbook layout'), blocks: [
          TABLE([L('Onglet', 'Sheet'), L('Rôle', 'Role')], [
            ['DASHBOARD', L('Choix du portefeuille, KPI (rendement espéré, volatilité, VaR 95 / 99 %), graphiques', 'Portfolio choice, KPIs (expected return, volatility, 95 / 99 % VaR), charts')],
            ['Simulation (Merton)', L('Trajectoires du portefeuille, log-rendements, μ et σ', 'Portfolio paths, log-returns, μ and σ')],
            ['Forward simulations (GBM)', L('Projection à terme par mouvement brownien géométrique', 'Forward projection with a geometric Brownian motion')],
            ['VaR', L('VaR analytique et historique, violations', 'Analytical and historical VaR, breaches')],
            ['Correlation / Covariance', L('Matrices entre les 12 actifs', 'Matrices across the 12 assets')],
            ['Efficient PFs', L('Portefeuilles efficients, avec et sans vente à découvert', 'Efficient portfolios, with and without short-selling')],
            ['Comparaison · Moments', L('Comparaison des allocations et statistiques des rendements', 'Allocation comparison and return statistics')],
            ['DATASET · Index', L('Données de prix et indices de calcul', 'Price data and calculation indices')]
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre', 'Scope'), blocks: [
          NOTE('Outil d’analyse personnel', 'Personal analysis tool',
            'Le classeur n’est pas publié : il contient mon allocation personnelle. Une version Streamlit en Python reprend la frontière efficiente, le Monte-Carlo et la VaR (voir « Recherche quantitative »). Les rendements y sont supposés gaussiens : l’outil sert à comparer des allocations et à comprendre le risque, pas à prédire.',
            'The workbook is not published: it holds my personal allocation. A Python Streamlit version reproduces the efficient frontier, the Monte-Carlo and the VaR (see “Quantitative research”). Returns are assumed Gaussian: the tool is for comparing allocations and understanding risk, not for forecasting.')
        ]
      }
    ]
  },
  {
    id: 'excel-simulateur-private-equity',
    cats: ['quant'],
    year: L('Juillet 2025', 'July 2025'),
    status: L('Classeur Excel', 'Excel workbook'),
    title: L('Simulateur de financement d’un portefeuille de private equity', 'Private-equity portfolio financing simulator'),
    tagline: L('Tirages par millésime, crédit in fine, distributions, TRI : et un stress test.', 'Drawdowns by vintage, bullet loan, distributions, IRR: plus a stress test.'),
    tags: ['Excel', 'Private equity', 'TRI', 'Stress test'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Classeur de simulation qui évalue un engagement dans des fonds de private equity financé en partie par un crédit : combien faut-il tirer chaque année, quand reviennent les distributions, quel est l’effort d’épargne et quel TRI en résulte, avec et sans effet de levier.',
            'Simulation workbook that evaluates a commitment to private-equity funds partly financed by a loan: how much must be drawn each year, when distributions come back, what the savings effort is and what IRR results, with and without leverage.'),
          MET([['7', 'onglets de scénarios', 'scenario sheets'], ['≈ 6 800', 'formules', 'formulas'], ['7', 'millésimes de fonds', 'fund vintages'], ['1', 'stress test dédié', 'dedicated stress test']])
        ]
      },
      {
        id: 'technique', label: L('Modèle', 'Model'), blocks: [
          UL([
            ['<b>Financement</b> : montant, type de crédit (in fine), durée et différé en mois, taux nominal, assurance, frais de dossier, de garantie et de courtage, ligne tirable et tirage maximal, apport, impôt sur les plus-values.', '<b>Financing</b>: amount, loan type (bullet), duration and deferral in months, nominal rate, insurance, application, guarantee and brokerage fees, drawable line and maximum drawdown, down-payment, capital-gains tax.'],
            ['<b>Programme d’investissement</b> : engagements et tirages par millésime, croissance des tirages d’une année sur l’autre, multiple du capital par millésime.', '<b>Investment programme</b>: commitments and drawdowns by vintage, year-on-year growth of drawdowns, capital multiple by vintage.'],
            ['<b>Distributions</b> : taux de distribution initial, réinvestissement, remboursement de la ligne tirable.', '<b>Distributions</b>: initial distribution rate, reinvestment, repayment of the drawable line.'],
            ['<b>Résultats</b> : flux net de trésorerie annuel et cumulé, effort d’épargne (intérêts), TRI brut sans capitalisation et TRI après financement.', '<b>Results</b>: annual and cumulative net cash-flow, savings effort (interest), gross IRR without compounding and IRR after financing.'],
            ['<b>Scénarios</b> : un cas global, cinq cas détaillés à hypothèses différentes et un stress test « mauvaises distributions les premières années, meilleures ensuite ».', '<b>Scenarios</b>: one global case, five detailed cases with different assumptions and a stress test “poor distributions in the first years, better afterwards”.']
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre', 'Scope'), blocks: [
          NOTE('Cas anonymisé', 'Anonymised case',
            'Les montants et l’identité du cas étudié ne sont volontairement pas publiés. Les rendements des fonds sont des hypothèses de scénario, pas des prévisions : le but est de mesurer la sensibilité du TRI et de l’effort d’épargne au calendrier des distributions.',
            'Amounts and the identity of the studied case are deliberately not published. Fund returns are scenario assumptions, not forecasts: the point is to measure how sensitive IRR and savings effort are to the timing of distributions.')
        ]
      }
    ]
  },
  {
    id: 'excel-suivi-epargne-scpi',
    cats: ['quant'],
    year: '2025',
    status: L('Classeur Excel', 'Excel workbook'),
    title: L('Tableau de bord de suivi d’épargne : contrats et SCPI', 'Savings tracking dashboard: contracts and SCPI'),
    tagline: L('Du versement au rendement : un reporting patrimonial lisible par le client.', 'From contribution to return: a wealth report a client can read.'),
    tags: ['Excel', 'SCPI', 'Reporting', 'Gestion de patrimoine'],
    links: [],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Modèle de reporting pour le suivi annuel d’un portefeuille d’épargne (contrats d’assurance-vie, SCPI) : valeur en début d’année, versements, retraits et dividendes, valeur de fin, performance en valeur et en pourcentage.',
            'Reporting template for the yearly follow-up of a savings portfolio (life-insurance contracts, SCPI): opening value, contributions, withdrawals and dividends, closing value, performance in value and percent.'),
          MET([['2', 'onglets (synthèse + valorisation 2025)', 'sheets (summary + 2025 valuation)'], ['2', 'graphiques', 'charts'], ['≈ 210', 'formules', 'formulas']])
        ]
      },
      {
        id: 'technique', label: L('Contenu', 'Content'), blocks: [
          UL([
            ['<b>Synthèse par années</b> : valeur de début, versements, retraits et dividendes, valeur de fin, performance, avec le cumul du capital net (versements − retraits).', '<b>Yearly summary</b>: opening value, contributions, withdrawals and dividends, closing value, performance, with cumulative net capital (contributions − withdrawals).'],
            ['<b>Valorisation 2025</b> : épargne nette constatée au 31/12/2024 et au 31/12/2025 pour chaque contrat ou SCPI, performance en valeur et en pourcentage, total.', '<b>2025 valuation</b>: net savings recorded at 31/12/2024 and 31/12/2025 for each contract or SCPI, performance in value and percent, total.'],
            ['<b>Adéquation</b> : cases pour confirmer que les solutions et le risque du portefeuille correspondent à la situation et au profil de risque du client, avec la date du recueil d’informations patrimoniales.', '<b>Suitability</b>: checks confirming that the solutions and the portfolio risk match the client’s situation and risk profile, with the date of the wealth-information review.'],
            ['<b>Investissement progressif</b> : itérations, montant investi et montant constaté, objectif de performance, performance annualisée, validation.', '<b>Staged investment</b>: iterations, amount invested and amount recorded, performance target, annualised performance, validation.']
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre', 'Scope'), blocks: [
          NOTE('Modèle repris et adapté', 'Adapted template',
            'Basé sur un modèle existant, que j’ai adapté et mis à jour pour 2025. Aucune donnée de client n’est publiée.',
            'Based on an existing template that I adapted and updated for 2025. No client data is published.')
        ]
      }
    ]
  },
  {
    id: 'excel-suivi-positions',
    cats: ['quant'],
    year: L('2025 — 2026', '2025 — 2026'),
    status: L('Classeur Excel', 'Excel workbook'),
    title: L('Classeur de suivi de positions multi-actifs', 'Multi-asset position-tracking workbook'),
    tagline: L('Prix, quantités, plus-values, exposition et bilan : un back-office personnel sous Excel.', 'Prices, quantities, gains, exposure and balance: a personal back-office in Excel.'),
    tags: ['Excel', 'Suivi de portefeuille', 'Reporting'],
    links: [{ kind: 'github', href: GITHUB + '/crypto-portfolio-tracker', label: L('Tableau de bord associé (GitHub)', 'Companion dashboard (GitHub)') }],
    tabs: [
      {
        id: 'apercu', label: L('Aperçu', 'Overview'), blocks: [
          P('Un classeur de 9 onglets qui tient le registre d’un portefeuille d’actifs numériques : prix, quantités détenues, prix moyen d’achat, arbitrages, plus-values, exposition et bilan. C’est la source de données du tableau de bord Streamlit présenté dans le projet « Crypto portfolio tracker ».',
            'A 9-sheet workbook that keeps the ledger of a digital-asset portfolio: prices, quantities held, average purchase price, rebalancing trades, gains, exposure and balance. It is the data source of the Streamlit dashboard presented in the “Crypto portfolio tracker” project.'),
          MET([['9', 'onglets', 'sheets'], ['≈ 45 000', 'formules', 'formulas']])
        ]
      },
      {
        id: 'technique', label: L('Structure', 'Structure'), blocks: [
          TABLE([L('Onglet', 'Sheet'), L('Rôle', 'Role')], [
            ['RECAP', L('Pondérations, prix actuel vs prix d’entrée, performance par rapport au prix moyen d’achat', 'Weights, current vs entry price, performance against the average purchase price')],
            ['ARBITRAGES', L('Journal des arbitrages entre positions', 'Log of rebalancing trades')],
            ['HISTORIQUE · PV (%)', L('Valeur dans le temps et plus-values en pourcentage', 'Value over time and gains in percent')],
            ['Exposition', L('Exposition par actif au fil du temps', 'Exposure by asset over time')],
            ['PRIX · QUANTITÉS', L('Grilles de prix et de quantités qui alimentent tous les calculs', 'Price and quantity grids that feed every calculation')],
            ['BILAN', L('Capital de départ vs portefeuille actuel, ROI', 'Starting capital vs current portfolio, ROI')]
          ])
        ]
      },
      {
        id: 'limites', label: L('Périmètre', 'Scope'), blocks: [
          NOTE('Données réelles non publiées', 'Real data not published',
            'Le classeur contient des données réelles : seule une version avec données synthétiques est publiée, dans le dépôt du tracker Streamlit. Il montre surtout comment structurer un registre de positions pour que toutes les mesures (performance, exposition, plus-values) se recalculent à partir de deux grilles : prix et quantités.',
            'The workbook holds real data: only a version with synthetic data is published, in the Streamlit tracker repository. It mostly shows how to structure a position ledger so every measure (performance, exposure, gains) is recomputed from two grids: prices and quantities.')
        ]
      }
    ]
  }
];

