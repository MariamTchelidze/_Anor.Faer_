// 1. Web Audio Water-Drop Click Effect (No external MP3 needed)
let soundEnabled = true;
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playWaterDrop() {
  if (!soundEnabled) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1180, audioCtx.currentTime + 0.09);

  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.11);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.11);
}

// Sound Toggle Button
const soundToggle = document.getElementById('soundToggle');
const soundIcon = document.getElementById('soundIcon');

soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
  if (soundEnabled) playWaterDrop();
});

// 2. Interactive "Choose Your Door" Modal Data
const doorContent = {
  wheels: {
    emoji: '⛸️',
    title: 'Wheels & Ice',
    desc: 'Whether it is outdoor roller skating in warm weather or carving across an ice rink, I am always down for anything on wheels or blades.'
  },
  water: {
    emoji: '🌊',
    title: 'Water & Sun',
    desc: 'Riding jet skis at full speed or cruising calmer waters on my Naruto-themed paddleboard. Bonus points if you love the water too.'
  },
  court: {
    emoji: '🎾',
    title: 'Court & Chaos',
    desc: 'Competitive padel rallies by day, spontaneous nights out and good laughs with friends by night.'
  },
  lore: {
    emoji: '🧝‍♀️',
    title: 'Lore & Anime',
    desc: 'Deeply fluent in Middle-earth history, Elvish appreciation, and classic anime. Tell me your favorite trilogy character.'
  }
};

const modal = document.getElementById('doorModal');
const modalEmoji = document.getElementById('modalEmoji');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeModalBtn = document.getElementById('closeModalBtn');

document.querySelectorAll('.bento-card').forEach(card => {
  card.addEventListener('click', () => {
    playWaterDrop();
    const key = card.getAttribute('data-door');
    const data = doorContent[key];
    modalEmoji.textContent = data.emoji;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  playWaterDrop();
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// 3. Collapsed-by-Default Accordions
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    playWaterDrop();
    const item = header.parentElement;
    const isOpen = item.classList.contains('open');

    // Close others for a clean mobile view
    document.querySelectorAll('.accordion-item').forEach(el => {
      el.classList.remove('open');
      el.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('open');
      header.setAttribute('aria-expanded', 'true');
    }
  });
});

// 4. Copy Icebreaker CTA
const icebreakers = [
  "Okay, I checked out your site - I am in",
  "Jet skis, padel, and Middle-earth? Pick our first hangout.",
  "I have a track that definitely beats your heavy rotation playlist.",
  "I have read and understood your site little freak... let's go for a chess match date",
  "Okay, let's date  with 'No alarms and no surprises'"
];

const copyBtn = document.getElementById('copyIcebreakerBtn');
const toast = document.getElementById('toast');

copyBtn.addEventListener('click', () => {
  playWaterDrop();
  const randomLine = icebreakers[Math.floor(Math.random() * icebreakers.length)];
  navigator.clipboard.writeText(randomLine).then(() => {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  });
});