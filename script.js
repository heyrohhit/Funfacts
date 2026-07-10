const facts = [
  {
    id: 1,
    emoji: '🌍',
    category: 'Nature',
    title: 'Honey never spoils',
    text: 'Archaeologists have found pots of honey in ancient Egyptian tombs that are still edible after thousands of years.'
  },
  {
    id: 2,
    emoji: '🪐',
    category: 'Space',
    title: 'A day on Venus is longer than its year',
    text: 'Venus spins so slowly that one full day there lasts longer than a full trip around the Sun.'
  },
  {
    id: 3,
    emoji: '🍕',
    category: 'Food',
    title: 'Pineapples grow from the ground',
    text: 'A pineapple is actually a cluster of many tiny flowers that fuse together into one fruit.'
  },
  {
    id: 4,
    emoji: '🧠',
    category: 'Science',
    title: 'Octopuses have three hearts',
    text: 'Two hearts pump blood to the gills, while the third pumps it to the rest of the body.'
  },
  {
    id: 5,
    emoji: '🏛️',
    category: 'History',
    title: 'Bananas were once called “fingers”',
    text: 'In some regions, people used to refer to banana bunches by the playful name of “hands” and individual bananas as “fingers”.'
  },
  {
    id: 6,
    emoji: '💻',
    category: 'Tech',
    title: 'The first computer bug was literal',
    text: 'In 1947, engineers found a moth trapped in a relay, and the term “debugging” was born.'
  },
  {
    id: 7,
    emoji: '🐚',
    category: 'Nature',
    title: 'Sea otters hold hands',
    text: 'When they sleep, sea otters often hold hands so they do not drift apart in the water.'
  },
  {
    id: 8,
    emoji: '🌌',
    category: 'Space',
    title: 'There is a planet made of diamonds',
    text: 'Astronomers have discovered a planet with an atmosphere rich in carbon, suggesting it might contain diamond-like material.'
  },
  {
    id: 9,
    emoji: '🍫',
    category: 'Food',
    title: 'Chocolate was once used as money',
    text: 'In some cultures, cacao beans were valued so highly that they were used as currency.'
  }
];

const state = {
  activeCategory: 'All',
  query: '',
  favorites: new Set(JSON.parse(localStorage.getItem('funfacts-favorites') || '[]')),
  showFavorites: false
};

const categoryBar = document.getElementById('categoryBar');
const factsGrid = document.getElementById('factsGrid');
const searchInput = document.getElementById('searchInput');
const visibleCount = document.getElementById('visibleCount');
const favoriteCount = document.getElementById('favoriteCount');
const totalCount = document.getElementById('totalCount');
const spotlightTitle = document.getElementById('spotlightTitle');
const spotlightFact = document.getElementById('spotlightFact');
const surpriseBtn = document.getElementById('surpriseBtn');
const favoritesToggle = document.getElementById('favoritesToggle');

function getCategories() {
  return ['All', ...new Set(facts.map((fact) => fact.category))];
}

function getFilteredFacts() {
  return facts.filter((fact) => {
    const matchesCategory = state.activeCategory === 'All' || fact.category === state.activeCategory;
    const matchesQuery = fact.title.toLowerCase().includes(state.query.toLowerCase()) || fact.text.toLowerCase().includes(state.query.toLowerCase());
    const matchesFavorite = !state.showFavorites || state.favorites.has(fact.id);
    return matchesCategory && matchesQuery && matchesFavorite;
  });
}

function renderCategories() {
  categoryBar.innerHTML = '';
  getCategories().forEach((category) => {
    const button = document.createElement('button');
    button.className = `category-chip${state.activeCategory === category ? ' active' : ''}`;
    button.textContent = category;
    button.addEventListener('click', () => {
      state.activeCategory = category;
      render();
    });
    categoryBar.appendChild(button);
  });
}

function renderFacts() {
  const filteredFacts = getFilteredFacts();
  visibleCount.textContent = filteredFacts.length;
  favoriteCount.textContent = state.favorites.size;
  totalCount.textContent = facts.length;

  if (!filteredFacts.length) {
    factsGrid.innerHTML = '<div class="empty-state">No facts match that search yet. Try a different keyword or category.</div>';
    return;
  }

  factsGrid.innerHTML = filteredFacts
    .map((fact) => {
      const isFavorite = state.favorites.has(fact.id);
      return `
        <article class="fact-card">
          <div class="fact-top">
            <span class="fact-emoji">${fact.emoji}</span>
            <span class="fact-badge">${fact.category}</span>
          </div>
          <h3>${fact.title}</h3>
          <p class="fact-text">${fact.text}</p>
          <div class="fact-footer">
            <span>💡 Quick wonder</span>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${fact.id}" aria-label="Toggle favorite">
              ${isFavorite ? '★' : '☆'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  factsGrid.querySelectorAll('.favorite-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.getAttribute('data-id'));
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
      } else {
        state.favorites.add(id);
      }
      localStorage.setItem('funfacts-favorites', JSON.stringify([...state.favorites]));
      render();
    });
  });
}

function setSpotlight() {
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  spotlightTitle.textContent = randomFact.title;
  spotlightFact.textContent = randomFact.text;
}

function render() {
  renderCategories();
  renderFacts();
}

searchInput.addEventListener('input', (event) => {
  state.query = event.target.value;
  render();
});

surpriseBtn.addEventListener('click', () => {
  setSpotlight();
});

favoritesToggle.addEventListener('click', () => {
  state.showFavorites = !state.showFavorites;
  favoritesToggle.textContent = state.showFavorites ? 'Show All Facts' : 'Show Favorites';
  render();
});

setSpotlight();
render();
