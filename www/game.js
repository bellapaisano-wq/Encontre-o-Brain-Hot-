// === SISTEMA DE SONS FOFOS (Web Audio API - sem precisar de arquivos MP3) ===
let soundEnabled = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function initAudio() {
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playCutePop() {
  if (!soundEnabled) return;
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1040, audioCtx.currentTime + 0.14);
  gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.18);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.2);
}

function playSparkleWin() {
  if (!soundEnabled) return;
  initAudio();
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    const start = audioCtx.currentTime + i * 0.11;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.01, start + 0.35);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + 0.35);
  });
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById('sound-toggle').textContent = soundEnabled ? '🔊 Som: Ligado' : '🔇 Som: Desligado';
}

// === OS 3 CENÁRIOS E SEUS BRAINHOTS ESCONDIDOS ===
const LEVELS = [
  {
    name: "Floresta Encantada",
    bg: "linear-gradient(180deg, #87CEEB 0%, #c2f0c2 38%, #52b788 70%, #2d6a4f 100%)",
    decorations: [
      { emoji: "☁️", x: 60, y: 30, size: 95 },
      { emoji: "☀️", x: 740, y: 20, size: 90 },
      { emoji: "☁️", x: 420, y: 45, size: 80 },
      { emoji: "🌳", x: 20, y: 120, size: 170 },
      { emoji: "🌲", x: 230, y: 140, size: 150 },
      { emoji: "🌳", x: 520, y: 110, size: 180 },
      { emoji: "🌲", x: 720, y: 150, size: 160 },
      { emoji: "🍄", x: 110, y: 420, size: 110 },
      { emoji: "🏡", x: 350, y: 270, size: 140 },
      { emoji: "🌸", x: 260, y: 480, size: 65 },
      { emoji: "🌻", x: 620, y: 370, size: 95 },
      { emoji: "🌿", x: 480, y: 500, size: 100 },
      { emoji: "🪨", x: 700, y: 490, size: 95 },
      { emoji: "🌷", x: 160, y: 550, size: 60 },
      { emoji: "🦋", x: 320, y: 180, size: 48 },
      { emoji: "🌈", x: 120, y: 90, size: 130 }
    ],
    brainhots: [
      { id: "f1", name: "Tralalero", emoji: "🦈👟", x: 155, y: 465, size: 42, rot: -12 },
      { id: "f2", name: "Cappuccino", emoji: "☕✨", x: 398, y: 330, size: 36, rot: 8 },
      { id: "f3", name: "Brr Patapim", emoji: "🐸🎩", x: 645, y: 418, size: 40, rot: -8 },
      { id: "f4", name: "Chimpanzini", emoji: "🍌🐵", x: 575, y: 188, size: 38, rot: 14 },
      { id: "f5", name: "Lirilì Larilà", emoji: "🐘🌵", x: 750, y: 525, size: 42, rot: -6 }
    ]
  },
  {
    name: "Quarto de Brinquedos",
    bg: "linear-gradient(180deg, #ffe5ec 0%, #ffc2d1 50%, #e6ccb2 50%, #ddb892 100%)",
    decorations: [
      { emoji: "🪟", x: 90, y: 60, size: 130 },
      { emoji: "🖼️", x: 360, y: 80, size: 110 },
      { emoji: "🕰️", x: 650, y: 70, size: 90 },
      { emoji: "🛏️", x: 40, y: 310, size: 190 },
      { emoji: "🧸", x: 120, y: 360, size: 80 },
      { emoji: "🪑", x: 320, y: 360, size: 110 },
      { emoji: "📚", x: 470, y: 210, size: 120 },
      { emoji: "🪴", x: 740, y: 270, size: 110 },
      { emoji: "🎸", x: 620, y: 360, size: 110 },
      { emoji: "🎨", x: 260, y: 510, size: 85 },
      { emoji: "🧩", x: 490, y: 510, size: 90 },
      { emoji: "🚗", x: 720, y: 530, size: 95 },
      { emoji: "🎈", x: 240, y: 110, size: 80 }
    ],
    brainhots: [
      { id: "r1", name: "Bombardiro", emoji: "🐊✈️", x: 165, y: 392, size: 40, rot: -10 },
      { id: "r2", name: "Ballerina", emoji: "🩰☕", x: 495, y: 245, size: 38, rot: 12 },
      { id: "r3", name: "Tung Sahur", emoji: "🪵👀", x: 785, y: 312, size: 38, rot: -8 },
      { id: "r4", name: "Trippi Troppi", emoji: "🦐🐱", x: 295, y: 540, size: 42, rot: 15 },
      { id: "r5", name: "Bobrito", emoji: "🦫👔", x: 655, y: 405, size: 38, rot: -14 }
    ]
  },
  {
    name: "Reino dos Doces",
    bg: "linear-gradient(180deg, #f3d9fa 0%, #fcc2d7 48%, #ffdeeb 72%, #ffa8c5 100%)",
    decorations: [
      { emoji: "☁️", x: 100, y: 30, size: 90 },
      { emoji: "🍭", x: 50, y: 170, size: 150 },
      { emoji: "🏰", x: 340, y: 150, size: 190 },
      { emoji: "🍦", x: 670, y: 170, size: 150 },
      { emoji: "🧁", x: 190, y: 380, size: 110 },
      { emoji: "🍩", x: 480, y: 390, size: 120 },
      { emoji: "🍰", x: 710, y: 430, size: 115 },
      { emoji: "🍪", x: 90, y: 520, size: 95 },
      { emoji: "🍫", x: 330, y: 520, size: 100 },
      { emoji: "🍬", x: 580, y: 530, size: 85 },
      { emoji: "🎀", x: 410, y: 95, size: 70 },
      { emoji: "✨", x: 250, y: 120, size: 55 }
    ],
    brainhots: [
      { id: "c1", name: "Boneca Ambalabu", emoji: "🐸🛞", x: 90, y: 235, size: 40, rot: -15 },
      { id: "c2", name: "Glorbo", emoji: "🍉🐊", x: 415, y: 235, size: 38, rot: 10 },
      { id: "c3", name: "La Vaca", emoji: "🐮🪐", x: 522, y: 430, size: 42, rot: -8 },
      { id: "c4", name: "Frigo Camelo", emoji: "🐪🧊", x: 230, y: 415, size: 38, rot: 14 },
      { id: "c5", name: "Zibra Zubra", emoji: "🦓🍉", x: 748, y: 472, size: 40, rot: -10 }
    ]
  }
];

let currentLevelIndex = 0;
let foundIds = JSON.parse(localStorage.getItem('brainhot_found') || '{}');

function updateMenuBadges() {
  LEVELS.forEach((lvl, i) => {
    const count = lvl.brainhots.filter(b => foundIds[b.id]).length;
    const el = document.getElementById(`badge-${i}`);
    if (el) el.textContent = `${count}/${lvl.brainhots.length}`;
  });
}

function goMenu() {
  document.getElementById('game-screen').classList.remove('active');
  document.getElementById('victory-modal').classList.add('hidden');
  document.getElementById('menu-screen').classList.add('active');
  updateMenuBadges();
}

function startGame(index) {
  initAudio();
  currentLevelIndex = index;
  const level = LEVELS[index];

  document.getElementById('menu-screen').classList.remove('active');
  document.getElementById('victory-modal').classList.add('hidden');
  document.getElementById('game-screen').classList.add('active');
  document.getElementById('level-title').textContent = level.name;

  const canvas = document.getElementById('scene-canvas');
  canvas.innerHTML = '';
  canvas.style.background = level.bg;

  // Renderiza decorações
  level.decorations.forEach(d => {
    const el = document.createElement('div');
    el.className = 'deco';
    el.textContent = d.emoji;
    el.style.left = `${d.x}px`;
    el.style.top = `${d.y}px`;
    el.style.fontSize = `${d.size}px`;
    canvas.appendChild(el);
  });

  // Renderiza os BrainHots escondidos
  level.brainhots.forEach(b => {
    const el = document.createElement('div');
    el.className = 'brainhot-item' + (foundIds[b.id] ? ' found' : '');
    el.id = `bh-${b.id}`;
    el.textContent = b.emoji;
    el.style.left = `${b.x}px`;
    el.style.top = `${b.y}px`;
    el.style.fontSize = `${b.size}px`;
    el.style.transform = `rotate(${b.rot}deg)`;
    el.onclick = () => findBrainHot(b, el);
    canvas.appendChild(el);
  });

  renderChecklist();
  updateCounter();
}

function renderChecklist() {
  const level = LEVELS[currentLevelIndex];
  const bar = document.getElementById('checklist-bar');
  bar.innerHTML = '';
  level.brainhots.forEach(b => {
    const card = document.createElement('div');
    card.className = 'check-card' + (foundIds[b.id] ? ' done' : '');
    card.innerHTML = `<div class="icon">${b.emoji}</div><div class="name">${b.name}</div>`;
    bar.appendChild(card);
  });
}

function updateCounter() {
  const level = LEVELS[currentLevelIndex];
  const count = level.brainhots.filter(b => foundIds[b.id]).length;
  document.getElementById('counter-text').textContent = `Encontrados: ${count}/${level.brainhots.length}`;
}

function spawnSparkles(x, y) {
  const canvas = document.getElementById('scene-canvas');
  const icons = ['✨', '💖', '⭐', '🌸'];
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.textContent = icons[i % icons.length];
    s.style.left = `${x + (Math.random() * 50 - 25)}px`;
    s.style.top = `${y + (Math.random() * 30 - 15)}px`;
    canvas.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
}

function findBrainHot(b, el) {
  if (foundIds[b.id]) return;
  foundIds[b.id] = true;
  localStorage.setItem('brainhot_found', JSON.stringify(foundIds));

  el.classList.remove('hint-pulse');
  el.classList.add('found');
  playCutePop();
  spawnSparkles(b.x, b.y);

  renderChecklist();
  updateCounter();

  const level = LEVELS[currentLevelIndex];
  const allFound = level.brainhots.every(item => foundIds[item.id]);
  if (allFound) {
    setTimeout(() => {
      playSparkleWin();
      document.getElementById('victory-text').textContent = `Você encontrou todos os BrainHots em ${level.name}!`;
      document.getElementById('victory-modal').classList.remove('hidden');
    }, 550);
  }
}

function useHint() {
  const level = LEVELS[currentLevelIndex];
  const missing = level.brainhots.find(b => !foundIds[b.id]);
  if (!missing) return;
  const el = document.getElementById(`bh-${missing.id}`);
  if (el) {
    el.classList.add('hint-pulse');
    el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    setTimeout(() => el.classList.remove('hint-pulse'), 3200);
  }
}

function nextLevel() {
  const next = (currentLevelIndex + 1) % LEVELS.length;
  startGame(next);
}

updateMenuBadges();
