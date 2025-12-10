// Christmas Data
const niceList = [
  {
    id: 1,
    name: "Emma Joy",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: "public/assets/angel-transform-1.png",
  },
  {
    id: 2,
    name: "Oliver Bright",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: "public/assets/angel-transform-2.png",
  },
  {
    id: 3,
    name: "Sophie Grace",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: "public/assets/angel-transform-3.png",
  },
];

const naughtyList = [
  {
    id: 4,
    name: "Max Mischief",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: "public/assets/monster-transform-1.png",
  },
  {
    id: 5,
    name: "Ivy Trouble",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: "public/assets/monster-transform-2.png",
  },
  {
    id: 6,
    name: "Jake Chaos",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    transformedPhoto: "public/assets/monster-transform-3.png",
  },
];

const niceMessages = [
  "Santa approves! 🎅",
  "You've been wonderful this year!",
  "An angel among us! ✨",
  "Pure holiday magic!",
  "On Santa's VIP list!",
];

const naughtyMessages = [
  "Uh oh… coal incoming! 🪨",
  "Someone's been mischievous!",
  "The naughty meter is off the charts!",
  "Better luck next year!",
  "Santa saw everything! 👀",
];

// Generate snowflakes
function createSnowfall() {
  const snowfallContainer = document.getElementById('snowfall');
  const snowflakeCount = 50;

  for (let i = 0; i < snowflakeCount; i++) {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.textContent = '❄';
    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.fontSize = `${Math.random() * 8 + 4}px`;
    snowflake.style.animationDuration = `${Math.random() * 10 + 8}s`;
    snowflake.style.animationDelay = `${Math.random() * 10}s`;
    snowflake.style.opacity = Math.random() * 0.6 + 0.4;
    snowfallContainer.appendChild(snowflake);
  }
}

// Create person card HTML
function createPersonCard(person, type, delay) {
  const isNice = type === 'nice';
  
  return `
    <div class="person-card ${type}" onclick="openModal(${person.id}, '${type}')" style="animation-delay: ${delay}s">
      <div class="card-inner">
        <div class="card-decoration top-right">${isNice ? '⭐' : '🔥'}</div>
        <div class="card-decoration bottom-left">${isNice ? '🎄' : '👹'}</div>
        
        <div class="photo-container ${type}">
          <img src="${person.photo}" alt="${person.name}">
          <div class="photo-overlay ${type}"></div>
        </div>
        
        <h3 class="card-name">${person.name}</h3>
        
        <div class="status-badge ${type}">
          ${isNice ? '✨ Nice' : '💀 Naughty'}
        </div>
        
        <p class="click-hint">Click to reveal fate!</p>
      </div>
    </div>
  `;
}

// Render all cards
function renderCards() {
  const niceCardsContainer = document.getElementById('nice-cards');
  const naughtyCardsContainer = document.getElementById('naughty-cards');

  niceList.forEach((person, index) => {
    niceCardsContainer.innerHTML += createPersonCard(person, 'nice', index * 0.1);
  });

  naughtyList.forEach((person, index) => {
    naughtyCardsContainer.innerHTML += createPersonCard(person, 'naughty', index * 0.1 + 0.3);
  });
}

// Get random message
function getRandomMessage(type) {
  const messages = type === 'nice' ? niceMessages : naughtyMessages;
  return messages[Math.floor(Math.random() * messages.length)];
}

// Open modal
function openModal(personId, type) {
  const list = type === 'nice' ? niceList : naughtyList;
  const person = list.find(p => p.id === personId);
  
  if (!person) return;

  const modal = document.getElementById('modal');
  const isNice = type === 'nice';

  // Update modal content
  document.getElementById('modal-box').className = `modal ${type}`;
  document.getElementById('transformed-photo-container').className = `transformed-photo ${type}`;
  document.getElementById('transformed-img').src = person.transformedPhoto;
  document.getElementById('transformed-overlay').className = `transformed-overlay ${type}`;
  document.getElementById('modal-person-name').className = `modal-name ${type}`;
  document.getElementById('modal-person-name').textContent = person.name;
  document.getElementById('modal-status').className = `modal-status ${type}`;
  document.getElementById('modal-status').textContent = isNice ? '🌟 NICE LIST 🌟' : '🔥 NAUGHTY LIST 🔥';
  document.getElementById('modal-message').textContent = getRandomMessage(type);
  
  // Update emojis
  const emojis = isNice 
    ? ['👼', '✨', '🎁', '✨', '👼'] 
    : ['😈', '🔥', '🪨', '🔥', '😈'];
  
  const emojisContainer = document.getElementById('modal-emojis');
  emojisContainer.innerHTML = emojis.map((emoji, i) => 
    `<span style="animation-delay: ${i * 0.2}s">${emoji}</span>`
  ).join('');

  // Update close button
  const closeBtn = document.getElementById('modal-action-btn');
  closeBtn.className = `modal-close-btn ${type}`;
  closeBtn.textContent = isNice ? 'Merry Christmas! 🎄' : 'Better Luck Next Year!';

  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
  const modal = document.getElementById('modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on backdrop click
document.addEventListener('DOMContentLoaded', () => {
  createSnowfall();
  renderCards();

  const modal = document.getElementById('modal');
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
      closeModal();
    }
  });

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
});
