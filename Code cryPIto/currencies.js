const topCoinsData = [
  { name: 'Bitcoin', symbol: 'BTC', image: 'bitcoin.png', price: 67000, change: 0 },
  { name: 'Ethereum', symbol: 'ETH', image: 'ethereum.png', price: 3200, change: 0 },
  { name: 'Solana', symbol: 'SOL', image: 'solana.png', price: 165, change: 0 },
  { name: 'Cardano', symbol: 'ADA', image: 'cardano.png', price: 0.48, change: 0 }
];

const allCoinsData = [
  { name: 'Ripple', symbol: 'XRP', image: 'ripple.png', price: 0.52, change: 0.9 },
  { name: 'Dogecoin', symbol: 'DOGE', image: 'dogecoin.png', price: 0.15, change: 4.2 },
  { name: 'Litecoin', symbol: 'LTC', image: 'litecoin.png', price: 76.30, change: -1.2 },
  { name: 'Polkadot', symbol: 'DOT', image: 'polkadot.png', price: 7.89, change: 2.0 },
  { name: 'Chainlink', symbol: 'LINK', image: 'chainlink.png', price: 18.10, change: 1.5 },
  { name: 'Stellar', symbol: 'XLM', image: 'stellar.png', price: 0.12, change: 0.7 },
  { name: 'Tron', symbol: 'TRX', image: 'tron.png', price: 0.10, change: -1.1 },
  { name: 'Monero', symbol: 'XMR', image: 'monero.png', price: 150.75, change: -0.3 },
  { name: 'Dash', symbol: 'DASH', image: 'dash.png', price: 35.60, change: 0.8 },
  { name: 'Zcash', symbol: 'ZEC', image: 'zcash.png', price: 45.10, change: 1.0 },
];

const topCoinsList = document.getElementById('top-coins-list');
const allCoinsTableBody = document.getElementById('all-coins-table-body');

const liveCoinsCard = document.querySelector('.live-coins-card');
const allCoinsTableCard = document.querySelector('.all-coins-table-card');

function formatUSD(num) {
  return '$' + num.toLocaleString('en-US', { minimumFractionDigits: 2 });
}

function renderTopCoins() {
  topCoinsList.innerHTML = '';
  topCoinsData.forEach((coin, index) => {
    const item = document.createElement('div');
    item.className = 'coin-item';

    const percent = coin.change.toFixed(2);
    const isUp = percent >= 0;
    const percentHTML = `<div class="coin-change" style="color: ${isUp ? 'limegreen' : 'red'}">
      ${isUp ? '+' : ''}${percent}%</div>`;

    item.innerHTML = `
      <div class="coin-info">
        <img src="${coin.image}" alt="${coin.name}" />
        <div>
          <div class="coin-name">${coin.name}</div>
          <div class="coin-symbol">${coin.symbol}</div>
        </div>
      </div>
      <div class="coin-price">
        <div>${formatUSD(coin.price)}</div>
        ${percentHTML}
      </div>
      <div class="graph"></div>
    `;
    topCoinsList.appendChild(item);

    item.style.animation = `slideInRight 0.5s ease-out forwards ${index * 0.1}s`;
  });
}

const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(styleSheet);


function renderAllCoins() {
  allCoinsTableBody.innerHTML = '';
  allCoinsData.forEach((coin, index) => {
    const row = document.createElement('div');
    row.className = 'table-row';

    const changeClass = coin.change >= 0 ? 'change-positive' : 'change-negative';
    const formattedChange = coin.change.toFixed(2);
    const changeSign = coin.change >= 0 ? '+' : '';

    row.innerHTML = `
      <div class="table-col coin-col">
        <div class="coin-details">
          <img src="${coin.image}" alt="${coin.name}" />
          <span class="name">${coin.name}</span>
          </div>
      </div>
      <div class="table-col symbol-col">${coin.symbol}</div>
      <div class="table-col price-col">${formatUSD(coin.price)}</div>
      <div class="table-col change-col ${changeClass}">${changeSign}${formattedChange}%</div>
    `;
    allCoinsTableBody.appendChild(row);

    observerTableRows.observe(row);
  });
}

const observerLiveCoins = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      liveCoinsCard.classList.add('is-visible');
      observerLiveCoins.unobserve(liveCoinsCard);
    }
  });
}, { threshold: 0.3 });

const observerAllCoinsTable = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allCoinsTableCard.classList.add('is-visible');
      observerAllCoinsTable.unobserve(allCoinsTableCard);
    }
  });
}, { threshold: 0.2 });

const observerTableRows = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseFloat(entry.target.dataset.index || 0) * 0.05;
      entry.target.style.transitionDelay = `${delay}s`;
      entry.target.classList.add('is-visible');
      observerTableRows.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function updatePrices() {
  topCoinsData.forEach(coin => {
    const oldPrice = coin.price;
    const fluctuation = (Math.random() - 0.5) * oldPrice * 0.01;
    coin.price = +(oldPrice + fluctuation).toFixed(2);
    coin.change = ((coin.price - oldPrice) / oldPrice) * 100;
  });

  allCoinsData.forEach(coin => {
    const oldPrice = coin.price;
    const fluctuation = (Math.random() - 0.5) * oldPrice * 0.02;
    coin.price = +(oldPrice + fluctuation).toFixed(2);
    coin.change = ((coin.price - oldPrice) / oldPrice) * 100;
  });

  renderTopCoins();
  renderAllCoins();
}

document.addEventListener('DOMContentLoaded', () => {
    renderTopCoins();
    renderAllCoins();
    observerLiveCoins.observe(liveCoinsCard);
    observerAllCoinsTable.observe(allCoinsTableCard);
    document.querySelectorAll('.table-body .table-row').forEach((row, index) => {
        row.dataset.index = index;
    });
});

setInterval(updatePrices, 3000);