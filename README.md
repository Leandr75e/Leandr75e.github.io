# Portfolio — Léandre Lanzas Perez

Site statique (HTML / CSS / JavaScript, sans étape de build) publié avec GitHub Pages : **https://leandr75e.github.io**

## Fonctionnalités
- Fond animé : trajectoires Monte-Carlo (Three.js) dessinées au fil du scroll
- Pricer Black-Scholes-Merton + simulation Monte-Carlo interactive (100 % navigateur)
- Sept fiches projets à sous-onglets (architecture, méthode, périmètre), liens directs (`#projet/<id>/<onglet>`)
- Pricer interactif : BSM + grecques, stratégies (call, put, straddle, strangle, call spread, papillon), surface 3D, volatilité implicite, Monte-Carlo
- Logos des universités et des employeurs (marques de leurs propriétaires, utilisées comme mention de parcours)
- Cartes déplaçables (souris) avec échange par glisser-déposer
- Français / anglais, thème clair / sombre, accessible au clavier, `prefers-reduced-motion` respecté

## Modifier le contenu
Tout le texte est dans `assets/js/content.js` (FR et EN côte à côte). Le design est dans `assets/css/style.css`, la mécanique dans `assets/js/app.js`.

## Tester en local
```
python -m http.server 8000
```
puis ouvrir http://localhost:8000
