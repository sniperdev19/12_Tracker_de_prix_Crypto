# CryptoTracker

Petit projet frontend pour suivre les prix de cryptomonnaies en direct.

## Aperçu
- Interface sombre inspirée d'un template moderne.
- Affiche des cartes pour plusieurs cryptos (BTC, ETH, USDT, BNB, SOL).
- Tableau "Top Cryptomonnaies" avec prix, variation 24h et capitalisation.
- Camembert "Répartition du marché" (Chart.js).
- Sélecteur de devise (EUR, USD, GBP, JPY).

## Fichiers
- `index.html` : page principale.
- `style.css` : styles.
- `script.js` : logique JS (récupération API, génération des cartes, graphiques).

## Prérequis
- Un navigateur moderne.
- Un serveur local pour ouvrir la page (évite certains problèmes CORS). Par exemple :

```bash
# depuis le dossier du projet
python -m http.server 8000
# ou avec Live Server (VSCode)
```

Puis ouvrir `http://localhost:8000`.

## Note CORS (développement)
CoinGecko peut bloquer les requêtes directes en local selon le contexte CORS. Pour le développement, `script.js` utilise un proxy public (`https://corsproxy.io/`) pour contourner cela. Ce proxy est pratique pour tester mais pas conseillé en production.

Solutions recommandées pour la production :
- Mettre en place un backend (Node.js, PHP, etc.) qui relaie les requêtes vers l'API CoinGecko.
- Héberger l'application sur un domaine public (les restrictions CORS liées à localhost disparaissent souvent).

## Personnalisation
- Ajouter ou retirer des cryptos : éditez le tableau `cryptos` dans `script.js` (champ `id` doit correspondre à l'identifiant CoinGecko).
- Changer la liste des devises : modifiez `<select id="currency-select">` dans `index.html` et `currencySymbols` dans `script.js`.
- Graphiques : Chart.js est chargé via CDN; modifiez les options dans `script.js`.

## Ajouter un backend simple (exemple rapide Node.js)
1. Créez `server.js` :

```js
const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch})=>fetch(...args));
const app = express();
app.get('/api/markets', async (req, res) => {
  const { ids = 'bitcoin,ethereum', vs_currency = 'eur' } = req.query;
  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${vs_currency}&ids=${ids}`;
  const r = await fetch(url);
  const data = await r.json();
  res.json(data);
});
app.listen(3000, ()=>console.log('API proxy running on http://localhost:3000'));
```

2. Installer et lancer :

```bash
npm init -y
npm install express node-fetch
node server.js
```

Ensuite, remplacez l'URL dans `script.js` par `http://localhost:3000/api/markets?ids=...&vs_currency=...`.

## Prochaines étapes possibles
- Ajouter des sparklines (mini-graphique 7j) pour chaque carte.
- Permettre d'ajouter/supprimer dynamiquement des cryptos via l'UI.
- Authentification et sauvegarde des favoris.

## Licence
Projet personnel — adapte et réutilise selon tes besoins.
