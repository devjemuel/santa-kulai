// ==================== KIDS DATA ====================
const PLACEHOLDER_PHOTO = 'public/images/kulai-logo.png';

const kids = [
  // Nice list
  { name: 'Alab Thadeo Pineda', photo: 'public/images/new-kids/alab.jpg', type: 'nice' },
  { name: 'Kubo Javier De Leon', photo: 'public/images/new-kids/kubo.jpg', type: 'nice' },
  { name: 'Gabriel Nicholas Pineda', photo: 'public/images/new-kids/gabriel.jpg', type: 'nice' },
  // Naughty list
  { name: 'Oshea Tacud', photo: 'public/images/new-kids/oshea.jpg', type: 'naughty' },
  { name: 'Storya Olivia Pineda', photo: 'public/images/new-kids/story.jpg', type: 'naughty' },
  { name: 'Anikka Victoria Devilla', photo: 'public/images/new-kids/anikka.jpg', type: 'naughty' },
  { name: 'Katrina Lucia Pineda', photo: 'public/images/new-kids/katrina.jpg', type: 'naughty' },
  { name: 'Rafael Weston Devilla', photo: 'public/images/new-kids/weston.jpg', type: 'naughty' },
  { name: 'Thomas George Pineda', photo: 'public/images/new-kids/thomas.png', type: 'naughty' },
  { name: 'Tobias Rafael De Leon', photo: 'public/images/new-kids/tobias.jpg', type: 'naughty' },
  { name: 'Elias Levi De Leon', photo: 'public/images/new-kids/elias.jpg', type: 'naughty' },
  { name: 'Liam Gabriel De Leon', photo: 'public/images/new-kids/liam.jpg', type: 'naughty' },
  { name: 'Theo Maximus De Leon', photo: 'public/images/new-kids/theo.jpg', type: 'naughty' },
  { name: 'Kidlat Iñigo De Leon', photo: 'public/images/new-kids/kidlat.jpg', type: 'naughty' },
  { name: 'Gab Lorenzana', photo: 'public/images/new-kids/gab.jpg', type: 'naughty' },
  { name: 'Nadia Dorothy Ramos', photo: 'public/images/new-kids/nadia.jpg', type: 'naughty' },
  { name: 'Chance Duenas', photo: 'public/images/new-kids/chance.jpg', type: 'naughty' },
];

// Funny GIFs for the reveal
const niceGifs = [
  'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOGprOWx6aDN1ajhjeXBnMWthNDJsdThicmY5a29mNWlvdDkzanl4YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ydWFI8Bna3vSoZj6tH/giphy.gif',
  'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOGprOWx6aDN1ajhjeXBnMWthNDJsdThicmY5a29mNWlvdDkzanl4YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ODEKmctyPGCY/giphy.gif',
  'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOGprOWx6aDN1ajhjeXBnMWthNDJsdThicmY5a29mNWlvdDkzanl4YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/2EpopAx6W6iHzIzXpm/giphy.gif',
  'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExOGprOWx6aDN1ajhjeXBnMWthNDJsdThicmY5a29mNWlvdDkzanl4YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/eDZdMyarSDes6Dw8nB/giphy.gif',
  'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExOGprOWx6aDN1ajhjeXBnMWthNDJsdThicmY5a29mNWlvdDkzanl4YiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/1Lnpp6Lvk1NU6K4Zrf/giphy.gif',
];

const naughtyGifs = [
  'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGNxa3VwaHNmOXZsaDA3djdid2UybW9pNGd3cDVxMWphbzBvZzRrNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MD2SRGrdReIFzGAtGb/giphy.gif',
  'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGNxa3VwaHNmOXZsaDA3djdid2UybW9pNGd3cDVxMWphbzBvZzRrNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/konLiwkT0cQl9u6uZS/giphy.gif',
  'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGNxa3VwaHNmOXZsaDA3djdid2UybW9pNGd3cDVxMWphbzBvZzRrNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/5RP1GnwuAFdCMcxtkS/giphy.gif',
  'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGNxa3VwaHNmOXZsaDA3djdid2UybW9pNGd3cDVxMWphbzBvZzRrNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/lld24bEGoIhGO7genj/giphy.gif',
];

// ==================== STATE ====================
let scenes = [];          // All scene elements in order
let currentScene = 0;
let autoAdvanceTimer = null;
let shuffledKids = [];
let musicPlaying = false;
let selectedVoice = null;

// ==================== SHUFFLE ====================
function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ==================== PRELOAD IMAGES ====================
function preloadImages() {
  const urls = [
    'public/images/santa.png',
    'public/images/santa-happy-1.png',
    'public/images/santa-sad-1.png',
    PLACEHOLDER_PHOTO,
  ];
  kids.forEach(k => {
    if (k.photo) urls.push(k.photo);
  });
  niceGifs.forEach(u => urls.push(u));
  naughtyGifs.forEach(u => urls.push(u));
  urls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
}

// ==================== SNOWFALL ====================
function createSnowfall() {
  const container = document.getElementById('snowfall');
  for (let i = 0; i < 50; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.textContent = '❄';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${Math.random() * 8 + 4}px`;
    flake.style.animationDuration = `${Math.random() * 10 + 8}s`;
    flake.style.animationDelay = `${Math.random() * 10}s`;
    flake.style.opacity = Math.random() * 0.6 + 0.4;
    container.appendChild(flake);
  }
}

// ==================== MUSIC ====================
function initMusic() {
  const btn = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');

  btn.addEventListener('click', () => {
    if (musicPlaying) {
      audio.pause();
      btn.querySelector('.music-icon').textContent = '🔇';
      musicPlaying = false;
    } else {
      audio.play();
      btn.querySelector('.music-icon').textContent = '🔊';
      musicPlaying = true;
    }
  });

  // Try to autoplay on first user interaction
  const startMusic = () => {
    audio.play().then(() => {
      musicPlaying = true;
      btn.querySelector('.music-icon').textContent = '🔊';
    }).catch(() => {});
    document.removeEventListener('click', startMusic);
    document.removeEventListener('touchstart', startMusic);
  };
  document.addEventListener('click', startMusic);
  document.addEventListener('touchstart', startMusic);
}

// ==================== VOICE SETUP ====================
function initVoice() {
  if (!('speechSynthesis' in window)) return;
  function pickVoice() {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;
    // Prefer Microsoft Mark
    selectedVoice = voices.find(v => v.name.includes('Microsoft Mark')) ||
                    voices.find(v => v.lang.startsWith('en')) ||
                    voices[0];
  }
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

// ==================== SPEECH ====================
function duckMusic(lower) {
  const audio = document.getElementById('bgMusic');
  if (!audio) return;
  const target = lower ? 0.15 : 1;
  // Smooth volume transition
  const step = lower ? -0.05 : 0.05;
  const interval = setInterval(() => {
    const next = audio.volume + step;
    if ((lower && next <= target) || (!lower && next >= target)) {
      audio.volume = target;
      clearInterval(interval);
    } else {
      audio.volume = next;
    }
  }, 30);
}

function speak(text) {
  return new Promise(resolve => {
    if (!('speechSynthesis' in window)) { resolve(); return; }
    window.speechSynthesis.cancel();
    duckMusic(true);
    const utterance = new SpeechSynthesisUtterance(text);
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.rate = 0.9;
    utterance.pitch = 0.8;
    utterance.volume = 1;
    utterance.onend = () => { duckMusic(false); resolve(); };
    utterance.onerror = () => { duckMusic(false); resolve(); };
    window.speechSynthesis.speak(utterance);
  });
}

// ==================== TYPEWRITER EFFECT ====================
function typewrite(element, text, speed = 50) {
  return new Promise(resolve => {
    element.textContent = '';
    element.classList.add('typing');
    let i = 0;
    const interval = setInterval(() => {
      element.textContent += text[i];
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        element.classList.remove('typing');
        resolve();
      }
    }, speed);
  });
}

async function runTypewriters(scene) {
  const typewriters = scene.querySelectorAll('.typewriter');
  for (const tw of typewriters) {
    const text = tw.getAttribute('data-text');
    const delay = parseInt(tw.getAttribute('data-delay') || '0');
    if (delay > 0) await wait(delay);
    // Speak and type simultaneously
    speak(text);
    await typewrite(tw, text);
  }
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ==================== BUILD KID SCENES ====================
function getRandomGif(type) {
  const gifs = type === 'nice' ? niceGifs : naughtyGifs;
  return gifs[Math.floor(Math.random() * gifs.length)];
}

function buildKidScenes() {
  shuffledKids = shuffle(kids);
  const container = document.getElementById('sceneContainer');
  const closingScene = container.querySelector('[data-scene="closing"]');

  // Remove any existing kid scenes
  container.querySelectorAll('[data-scene="kid"]').forEach(el => el.remove());

  shuffledKids.forEach((kid, index) => {
    const scene = document.createElement('div');
    scene.className = 'scene';
    scene.setAttribute('data-scene', 'kid');
    scene.setAttribute('data-kid-index', index);

    const kulaiImg = kid.type === 'nice'
      ? 'public/images/santa-happy-1.png'
      : 'public/images/santa-sad-1.png';

    const kidPhoto = kid.photo || PLACEHOLDER_PHOTO;
    const revealGif = getRandomGif(kid.type);

    const categoryLabel = kid.type === 'nice' ? '⭐ NICE LIST ⭐' : '🔥 NAUGHTY LIST 🔥';
    const niceEmojis = ['👼', '✨', '🎁', '✨', '👼'];
    const naughtyEmojis = ['😈', '🔥', '🪨', '🔥', '😈'];
    const emojis = kid.type === 'nice' ? niceEmojis : naughtyEmojis;

    scene.innerHTML = `
      <div class="kid-scene-content">
        <img src="${kulaiImg}" alt="Kulai" class="kulai-reaction" />

        <div class="kid-card">
          <div class="kid-card-inner">
            <div class="kid-card-front">
              <img src="${kidPhoto}" alt="${kid.name}" />
            </div>
            <div class="kid-card-back ${kid.type}">
              <img src="${revealGif}" alt="${kid.name} - ${kid.type}" />
            </div>
          </div>
        </div>

        <h2 class="kid-name">${kid.name}</h2>

        <div class="category-badge ${kid.type}">${categoryLabel}</div>

        <div class="category-emojis">
          ${emojis.map(e => `<span>${e}</span>`).join('')}
        </div>

        ${kid.type === 'nice' ? '<div class="sparkle-container"></div>' : '<div class="fire-container"></div>'}
      </div>
    `;

    container.insertBefore(scene, closingScene);
  });
}

// ==================== KID SCENE ANIMATION ====================
async function animateKidScene(scene) {
  const card = scene.querySelector('.kid-card');
  const badge = scene.querySelector('.category-badge');
  const emojis = scene.querySelector('.category-emojis');
  const kulai = scene.querySelector('.kulai-reaction');
  const kid = shuffledKids[parseInt(scene.getAttribute('data-kid-index'))];

  // Reset state
  card.classList.remove('flipped');
  badge.classList.remove('visible');
  emojis.classList.remove('visible');
  kulai.classList.remove('visible');

  // Phase 1: Show the kid's regular photo and speak their name
  await speak(kid.name);
  await wait(1000);

  // Phase 2: Flip the card and announce category
  card.classList.add('flipped');
  await wait(400);

  // Show kulai reaction
  kulai.classList.add('visible');
  await wait(300);

  // Show category badge and speak it
  badge.classList.add('visible');
  const announcement = kid.type === 'nice'
    ? `${kid.name} is on the Nice List!`
    : `${kid.name} is on the Naughty List!`;
  speak(announcement);

  // Add effects
  if (kid.type === 'nice') {
    createSparkles(scene.querySelector('.sparkle-container'));
  } else {
    createFireParticles(scene.querySelector('.fire-container'));
    scene.querySelector('.kid-scene-content').classList.add('shake');
    setTimeout(() => scene.querySelector('.kid-scene-content').classList.remove('shake'), 500);
  }

  await wait(300);

  // Show emojis
  emojis.classList.add('visible');
}

// ==================== EFFECTS ====================
function createSparkles(container) {
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 20; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 2}s`;
    sparkle.style.animationDuration = `${1 + Math.random() * 1.5}s`;
    container.appendChild(sparkle);
  }
}

function createFireParticles(container) {
  if (!container) return;
  container.innerHTML = '';
  const colors = ['#ff4500', '#ff6347', '#ff8c00', '#ffd700'];
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.className = 'fire-particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.animationDelay = `${Math.random() * 2}s`;
    particle.style.animationDuration = `${1.5 + Math.random() * 1}s`;
    container.appendChild(particle);
  }
}

// ==================== SCENE MANAGEMENT ====================
function collectScenes() {
  scenes = Array.from(document.querySelectorAll('.scene'));
}

function buildDots() {
  const dotsContainer = document.getElementById('sceneDots');
  dotsContainer.innerHTML = '';
  scenes.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'scene-dot' + (i === 0 ? ' active' : '');
    dotsContainer.appendChild(dot);
  });
}

function updateDots() {
  const dots = document.querySelectorAll('.scene-dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentScene);
  });
}

function updateNavArrows() {
  const left = document.getElementById('navLeft');
  const right = document.getElementById('navRight');
  left.classList.toggle('hidden', currentScene === 0);
  // Hide right arrow on closing scene
  right.classList.toggle('hidden', currentScene === scenes.length - 1);
}

async function goToScene(index) {
  if (index < 0 || index >= scenes.length || index === currentScene) return;

  clearTimeout(autoAdvanceTimer);

  // Deactivate current
  scenes[currentScene].classList.remove('active');

  currentScene = index;

  // Activate new
  scenes[currentScene].classList.add('active');

  updateDots();
  updateNavArrows();

  // Run scene-specific animations
  await activateScene(scenes[currentScene]);
}

async function activateScene(scene) {
  const sceneType = scene.getAttribute('data-scene');

  if (sceneType === 'intro-1') {
    await runTypewriters(scene);
    scheduleAutoAdvance(4000);
  } else if (sceneType === 'intro-2') {
    await runTypewriters(scene);
    scheduleAutoAdvance(2000);
  } else if (sceneType === 'kid') {
    await animateKidScene(scene);
    scheduleAutoAdvance(4500);
  } else if (sceneType === 'closing') {
    await runTypewriters(scene);
    // No auto-advance on closing
  }
}

function scheduleAutoAdvance(ms) {
  clearTimeout(autoAdvanceTimer);
  autoAdvanceTimer = setTimeout(() => {
    if (currentScene < scenes.length - 1) {
      goToScene(currentScene + 1);
    }
  }, ms);
}

function nextScene() {
  clearTimeout(autoAdvanceTimer);
  if (currentScene < scenes.length - 1) {
    goToScene(currentScene + 1);
  }
}

function prevScene() {
  clearTimeout(autoAdvanceTimer);
  if (currentScene > 0) {
    goToScene(currentScene - 1);
  }
}

// ==================== REPLAY ====================
function replay() {
  clearTimeout(autoAdvanceTimer);
  buildKidScenes();
  collectScenes();
  buildDots();

  // Reset all typewriters
  document.querySelectorAll('.typewriter').forEach(tw => {
    tw.textContent = '';
  });

  // Go to first scene
  scenes.forEach(s => s.classList.remove('active'));
  currentScene = 0;
  scenes[0].classList.add('active');
  updateDots();
  updateNavArrows();
  activateScene(scenes[0]);
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  createSnowfall();
  preloadImages();
  initMusic();
  initVoice();

  // Build kid scenes
  buildKidScenes();
  collectScenes();
  buildDots();
  updateNavArrows();

  // Navigation
  document.getElementById('navLeft').addEventListener('click', prevScene);
  document.getElementById('navRight').addEventListener('click', nextScene);
  document.getElementById('replayBtn').addEventListener('click', replay);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      nextScene();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevScene();
    }
  });

  // Start first scene
  activateScene(scenes[0]);
});
