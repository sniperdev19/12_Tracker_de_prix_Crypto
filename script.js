const cryptos = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    color: "#F7931A",
    icon: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="18" r="18" fill="#F7931A"/><text x="50%" y="55%" text-anchor="middle" fill="#fff" font-size="18" font-family="Arial" dy=".3em">₿</text></svg>`,
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    color: "#627EEA",
    icon: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="18" r="18" fill="#627EEA"/><polygon points="18,8 28,18 18,26 8,18" fill="#fff"/></svg>`,
  },
  {
    id: "tether",
    name: "Tether",
    symbol: "USDT",
    color: "#26A17B",
    icon: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="18" r="18" fill="#26A17B"/><text x="50%" y="55%" text-anchor="middle" fill="#fff" font-size="16" font-family="Arial" dy=".3em">$</text></svg>`,
  },
];

const currencySymbols = {
  eur: "EUR",
  usd: "USD",
  gbp: "GBP",
  jpy: "JPY",
};

function renderCryptoCards() {
  const list = document.getElementById("crypto-list");
  list.innerHTML = "";
  cryptos.forEach((crypto) => {
    const card = document.createElement("div");
    card.className = `crypto-card ${crypto.id}`;
    card.innerHTML = `
      <div class="card-header">
        <span class="crypto-icon">${crypto.icon}</span>
        <span class="crypto-title">${crypto.name} <span class="ticker">${crypto.symbol}</span></span>
        <span class="live-dot"></span>
      </div>
      <div class="card-body">
        <div class="price" id="${crypto.id}-price">Chargement...</div>
      </div>
    `;
    list.appendChild(card);
  });
}

let marketChart;

async function fetchAndRenderAll() {
  const currency = document.getElementById("currency-select").value;
  const ids = cryptos.map((c) => c.id).join(",");
  // Endpoint complet pour plus d'infos (prix, variation, market cap...)
  const url = `https://corsproxy.io/?https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&ids=${ids}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    // Cartes prix
    data.forEach((crypto) => {
      const priceElem = document.getElementById(`${crypto.id}-price`);
      if (priceElem) {
        priceElem.textContent = crypto.current_price.toLocaleString("fr-FR", {
          style: "currency",
          currency: currencySymbols[currency] || currency.toUpperCase(),
        });
      }
    });
    // Tableau top cryptos
    const tbody = document.querySelector("#top-cryptos-table tbody");
    tbody.innerHTML = "";
    data.forEach((crypto, i) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${i + 1}</td>
        <td><span class="crypto-icon-table">${cryptos.find((c) => c.id === crypto.id)?.icon || ""}</span> ${crypto.name} <span class="ticker">${crypto.symbol.toUpperCase()}</span></td>
        <td>${crypto.current_price.toLocaleString("fr-FR", { style: "currency", currency: currencySymbols[currency] || currency.toUpperCase() })}</td>
        <td style="color:${crypto.price_change_percentage_24h >= 0 ? "#00e676" : "#ff5252"};font-weight:600;">${crypto.price_change_percentage_24h?.toFixed(2) ?? "-"}%</td>
        <td>${crypto.market_cap.toLocaleString("fr-FR", { style: "currency", currency: currencySymbols[currency] || currency.toUpperCase() })}</td>
      `;
      tbody.appendChild(tr);
    });
    // Répartition du marché (camembert)
    const marketCaps = data.map((c) => c.market_cap);
    const totalCap = marketCaps.reduce((a, b) => a + b, 0);
    const labels = data.map((c) => `${c.name} (${c.symbol.toUpperCase()})`);
    const colors = data.map(
      (c) => cryptos.find((x) => x.id === c.id)?.color || "#888",
    );
    if (marketChart) marketChart.destroy();
    marketChart = new Chart(
      document.getElementById("market-share-chart").getContext("2d"),
      {
        type: "doughnut",
        data: {
          labels: labels,
          datasets: [
            {
              data: marketCaps,
              backgroundColor: colors,
            },
          ],
        },
        options: {
          plugins: {
            legend: {
              display: true,
              position: "right",
              labels: { color: "#fff", font: { size: 13 } },
            },
          },
          cutout: "70%",
          responsive: false,
        },
      },
    );
    document.getElementById("market-cap-total").textContent =
      `${(totalCap / 1e9).toFixed(2)} Md € Cap. totale`;
  } catch (error) {
    // Affichage erreur simple
    cryptos.forEach((crypto) => {
      const priceElem = document.getElementById(`${crypto.id}-price`);
      if (priceElem) priceElem.textContent = "Erreur";
    });
    const tbody = document.querySelector("#top-cryptos-table tbody");
    if (tbody)
      tbody.innerHTML = '<tr><td colspan="5">Erreur de chargement</td></tr>';
    if (marketChart) marketChart.destroy();
    document.getElementById("market-cap-total").textContent = "";
  }
}

// Initialisation
renderCryptoCards();
fetchAndRenderAll();
setInterval(fetchAndRenderAll, 10000);

// Gestion du changement de devise
document
  .getElementById("currency-select")
  .addEventListener("change", fetchAndRenderAll);
