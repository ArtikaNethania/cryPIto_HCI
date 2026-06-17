const coins = [
    { name: 'Bitcoin', symbol: 'BTC', image: 'bitcoin.png', price: 67000, change: 0 },
    { name: 'Ethereum', symbol: 'ETH', image: 'ethereum.png', price: 3200, change: 0 },
    { name: 'Solana', symbol: 'SOL', image: 'solana.png', price: 165, change: 0 },
    { name: 'Cardano', symbol: 'ADA', image: 'cardano.png', price: 0.48, change: 0 }
  ];

  const coinList = document.getElementById('coin-list');

  function formatUSD(num) {
    return '$' + num.toLocaleString('en-US', { minimumFractionDigits: 2 });
  }

  function renderCoins() {
    coinList.innerHTML = '';
    coins.forEach((coin, index) => {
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
      coinList.appendChild(item);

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
  `;
  document.head.appendChild(styleSheet);


  function updatePrices() {
    coins.forEach(coin => {
      const oldPrice = coin.price;
      const fluctuation = (Math.random() - 0.5) * oldPrice * 0.01;
      coin.price = +(oldPrice + fluctuation).toFixed(2);
      coin.change = ((coin.price - oldPrice) / oldPrice) * 100;
    });
    renderCoins();
  }

  const learnSection = document.querySelector('.learn-section');
  const learnHeading = learnSection.querySelector('h2');
  const learnCard = learnSection.querySelector('.learn-card');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.3 
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        learnHeading.classList.add('is-visible');
        learnCard.classList.add('is-visible');
        observer.unobserve(entry.target); 
      }
    });
  }, observerOptions);

  observer.observe(learnSection);

  renderCoins();
  setInterval(updatePrices, 2000);