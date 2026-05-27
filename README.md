# CryptoTracker

Petit projet frontend pour suivre les prix de cryptomonnaies en direct. réaliser dans le concepte du defis 30 jours 30 projets

## Aperçu

- Interface sombre inspirée d'un template moderne.
- Affiche des cartes pour plusieurs cryptos (BTC, ETH, USDT).
- Tableau "Top Cryptomonnaies" avec prix, variation 24h et capitalisation.
- Camembert "Répartition du marché" (Chart.js).
- Sélecteur de devise (EUR, USD, GBP, JPY).

## Fichiers

- `index.html` : page principale.
- `style.css` : styles.
- `script.js` : logique JS (récupération API, génération des cartes, graphiques).

## Note CORS (développement)

CoinGecko peut bloquer les requêtes directes en local selon le contexte CORS. Pour le développement, `script.js` utilise un proxy public (`https://corsproxy.io/`) pour contourner cela. Ce proxy est pratique pour tester mais pas conseillé en production.

Solutions recommandées pour la production :

- Mettre en place un backend (Node.js, PHP, etc.) qui relaie les requêtes vers l'API CoinGecko.
- Héberger l'application sur un domaine public (les restrictions CORS liées à localhost disparaissent souvent).

## Licence

Projet personnel — adapte et réutilise selon tes besoins.
