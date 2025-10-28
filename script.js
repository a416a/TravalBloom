const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsSection = document.getElementById('results-section');
const recommendationsDiv = document.getElementById('recommendations');

const recommendations = {
  beach: [
    { title: 'Maldives', img: 'images/beach1.jpg', desc: 'White sand, blue water, and endless sunshine.' },
    { title: 'Bali', img: 'images/beach2.jpg', desc: 'Tropical paradise with culture and relaxation.' },
  ],
  temple: [
    { title: 'Angkor Wat', img: 'images/temple1.jpg', desc: 'World’s largest religious monument in Cambodia.' },
    { title: 'Wat Arun', img: 'images/temple2.jpg', desc: 'Majestic temple on the Chao Phraya River, Bangkok.' },
  ],
  pakistan: [
    { title: 'Hunza Valley', img: 'images/hunza.jpg', desc: 'Heaven on earth with stunning mountain views.' },
    { title: 'Badshahi Mosque', img: 'images/badshahi.jpg', desc: 'Iconic Mughal architecture in Lahore.' },
  ],
  japan: [
    { title: 'Tokyo', img: 'images/tokyo.jpg', desc: 'Vibrant city blending tradition and technology.' },
    { title: 'Kyoto', img: 'images/kyoto.jpg', desc: 'Peaceful temples and timeless culture.' },
  ],
};

function showRecommendations(keyword) {
  const key = keyword.toLowerCase().trim();
  let data = null;

  for (let category in recommendations) {
    if (category.includes(key)) {
      data = recommendations[category];
      break;
    }
  }

  if (!data) {
    recommendationsDiv.innerHTML = `<p class="no-result">No recommendations found for "<strong>${keyword}</strong>"</p>`;
    resultsSection.classList.remove('hidden');
    return;
  }

  const cards = data.map(item => `
    <div class="card">
      <img src="${item.img}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </div>
  `).join('');

  recommendationsDiv.innerHTML = cards;
  resultsSection.classList.remove('hidden');
}

searchBtn.addEventListener('click', () => {
  const keyword = searchInput.value;
  if (keyword === '') {
    alert('Please enter a destination or keyword.');
    return;
  }
  showRecommendations(keyword);
});
