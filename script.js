/* ═══════════════════════════════════════════
   Madelyn's Garden – Interactive Logic
   ═══════════════════════════════════════════ */

(() => {
  'use strict';

  // ── Rose Messages (progressive: light → deep) ──
  const MESSAGES = [
    "This first rose is for your smile that makes every foggy day brighter, Madelyn 🌹",
    "For the way you say 'I miss you' so openly — it makes me feel truly wanted 💜",
    "This one remembers how you shared your childhood place with me... I want to be part of all your memories 🌸",
    "Because your honesty melts me — you say exactly what you feel, and I love that about you ✨",
    "For every deep talk we have, every time you ask about my childhood... you're building something real with me 💫",
    "You're strong from everything you've been through, and I promise to be your safe place, always 🛡️💜",
    "This rose is for how you make me feel steady — no games, just us 🤝",
    "I love your playful side, your jokes, your craving for closeness... you make me want forever 💕",
    "One day we'll have that coffee date in your favorite spot, with Taho and flowers all around us 🌸☕",
    "All these roses are for you, because you deserve a whole garden of love, safety, and someone who stays. I love you more every day, Madelyn — I'm yours, forever 💜"
  ];

  // ── Rose Emoji Palette ──
  const ROSE_EMOJIS = ['🌹', '🌷', '🌺', '🌸', '💐', '🌻', '🪷', '🌹', '🌷', '🌺'];
  const ROSE_LABELS = [
    'Red Rose', 'Pink Tulip', 'Hibiscus', 'Cherry Blossom', 'Bouquet',
    'Sunflower', 'Lotus', 'Deep Rose', 'Wild Tulip', 'Garden Rose'
  ];

  // ── State ──
  let pickedCount = 0;
  let musicPlaying = false;

  // ── DOM References ──
  const introScreen = document.getElementById('intro-screen');
  const gardenScreen = document.getElementById('garden-screen');
  const gardenArea = document.getElementById('garden');
  const messageModal = document.getElementById('message-modal');
  const modalText = document.getElementById('modal-text');
  const modalClose = document.getElementById('modal-close');
  const finale = document.getElementById('finale');
  const countDisplay = document.getElementById('count');
  const enterBtn = document.getElementById('enter-btn');
  const replayBtn = document.getElementById('replay-btn');
  const musicBtn = document.getElementById('music-btn');
  const bgMusic = document.getElementById('bg-music');
  const petalsLayer = document.getElementById('petals-layer');
  const confettiLayer = document.getElementById('confetti-layer');

  // ═══════════ INIT ═══════════
  startPetalAnimation();

  enterBtn.addEventListener('click', () => {
    introScreen.classList.add('hidden');
    gardenScreen.classList.remove('hidden');
    buildRoses();
  });

  replayBtn.addEventListener('click', () => {
    finale.classList.add('hidden');
    gardenScreen.classList.remove('hidden');
    pickedCount = 0;
    countDisplay.textContent = '0';
    gardenArea.innerHTML = '';
    buildRoses();
  });

  modalClose.addEventListener('click', () => {
    messageModal.classList.add('hidden');
    // Check if finale should trigger
    if (pickedCount >= 10) {
      setTimeout(showFinale, 400);
    }
  });

  musicBtn.addEventListener('click', toggleMusic);

  // ═══════════ BUILD ROSES ═══════════
  function buildRoses() {
    const STAGGER = 0.35;       // seconds between each rose starting
    const STEM_DUR = 0.9;       // stem grow duration
    const BLOOM_DUR = 0.7;      // bloom duration
    const BLOOM_OFFSET = 0.5;   // bloom starts this much after stem starts

    for (let i = 0; i < 10; i++) {
      const wrapper = document.createElement('div');
      wrapper.className = 'rose-wrapper growing not-ready';
      wrapper.dataset.index = i;

      const baseDelay = i * STAGGER;
      const bloomDelay = baseDelay + BLOOM_OFFSET;
      const labelDelay = bloomDelay + BLOOM_DUR * 0.6;

      // Set CSS custom properties for staggered timing
      wrapper.style.setProperty('--grow-delay', `${baseDelay}s`);
      wrapper.style.setProperty('--grow-dur', `${STEM_DUR}s`);
      wrapper.style.setProperty('--bloom-delay', `${bloomDelay}s`);
      wrapper.style.setProperty('--bloom-dur', `${BLOOM_DUR}s`);
      wrapper.style.setProperty('--label-delay', `${labelDelay}s`);

      wrapper.innerHTML = `
        <span class="rose-bloom">${ROSE_EMOJIS[i]}</span>
        <span class="rose-stem"></span>
        <span class="rose-label">${ROSE_LABELS[i]}</span>
      `;

      wrapper.addEventListener('click', () => pickRose(wrapper, i));
      gardenArea.appendChild(wrapper);
    }

    // Calculate total animation time: last rose starts + bloom finishes + small buffer
    const totalAnimTime = (9 * STAGGER) + BLOOM_OFFSET + BLOOM_DUR + 0.4;

    // After all bloom animations finish, remove growing/not-ready and enable sway
    setTimeout(() => {
      document.querySelectorAll('.rose-wrapper.growing').forEach(w => {
        w.classList.remove('growing', 'not-ready');
        // Start idle sway with random delay
        const bloom = w.querySelector('.rose-bloom');
        if (bloom) {
          bloom.style.animationDelay = (Math.random() * 3).toFixed(1) + 's';
        }
      });
    }, totalAnimTime * 1000);
  }

  // ═══════════ PICK ROSE ═══════════
  function pickRose(wrapper, index) {
    if (wrapper.classList.contains('picked')) return;

    wrapper.classList.add('picked');
    pickedCount++;
    countDisplay.textContent = pickedCount;

    // Burst petals from rose
    createPetalBurst(wrapper);

    // Show message after bloom animation
    setTimeout(() => {
      showMessage(MESSAGES[index]);
    }, 600);
  }

  // ═══════════ PETAL BURST ═══════════
  function createPetalBurst(wrapper) {
    const petals = ['🌸', '🌺', '💜', '✨', '🌹', '💗'];
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('span');
      p.className = 'petal-burst';
      p.textContent = petals[Math.floor(Math.random() * petals.length)];

      const angle = (i / 8) * 360;
      const dist = 40 + Math.random() * 60;
      const dx = Math.cos(angle * Math.PI / 180) * dist;
      const dy = Math.sin(angle * Math.PI / 180) * dist;

      p.style.setProperty('--dx', `${dx}px`);
      p.style.setProperty('--dy', `${dy}px`);
      p.style.left = '50%';
      p.style.top = '30%';

      wrapper.appendChild(p);
      setTimeout(() => p.remove(), 1200);
    }
  }

  // ═══════════ MESSAGE DISPLAY (Typewriter) ═══════════
  function showMessage(message) {
    messageModal.classList.remove('hidden');
    modalText.innerHTML = '';

    // Spawn heart particles
    spawnHeartParticles(8);

    // Typewriter effect
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'cursor-blink';

    function type() {
      if (i < message.length) {
        // Handle emoji (multi-byte characters)
        const char = message[i];
        modalText.appendChild(document.createTextNode(char));
        modalText.appendChild(cursor);
        i++;
        setTimeout(type, 28 + Math.random() * 22);
      } else {
        // Remove cursor after typing completes
        setTimeout(() => cursor.remove(), 1500);
      }
    }

    type();
  }

  // ═══════════ HEART PARTICLES ═══════════
  function spawnHeartParticles(count) {
    const hearts = ['💜', '💗', '💖', '✨', '💕'];
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const h = document.createElement('span');
        h.className = 'heart-particle';
        h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        h.style.left = (30 + Math.random() * 40) + '%';
        h.style.top = (50 + Math.random() * 30) + '%';
        h.style.setProperty('--hx', `${(Math.random() - 0.5) * 80}px`);
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 2000);
      }, i * 150);
    }
  }

  // ═══════════ FLOATING PETALS (Background Ambiance) ═══════════
  function startPetalAnimation() {
    const emojis = ['🌸', '🌺', '🌹', '💜', '✨'];
    function createPetal() {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      petal.style.left = Math.random() * 100 + '%';
      petal.style.fontSize = (0.6 + Math.random() * 0.8) + 'rem';
      petal.style.animationDuration = (8 + Math.random() * 12) + 's';
      petal.style.animationDelay = Math.random() * 4 + 's';
      petalsLayer.appendChild(petal);

      // Cleanup
      setTimeout(() => petal.remove(), 22000);
    }

    // Initial batch
    for (let i = 0; i < 12; i++) {
      setTimeout(createPetal, i * 400);
    }

    // Continuous
    setInterval(createPetal, 1800);
  }

  // ═══════════ FINALE ═══════════
  function showFinale() {
    gardenScreen.classList.add('hidden');
    finale.classList.remove('hidden');
    startConfetti();
    spawnHeartParticles(15);
  }

  function startConfetti() {
    const colors = ['#ec4899', '#8b5cf6', '#fbbf24', '#e11d48', '#f9a8d4', '#a78bfa', '#f472b6'];
    let count = 0;

    function createConfetti() {
      if (count > 80) return;
      const c = document.createElement('div');
      c.className = 'confetti-piece';
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.animationDuration = (2 + Math.random() * 3) + 's';
      c.style.animationDelay = Math.random() * 2 + 's';
      c.style.width = (5 + Math.random() * 8) + 'px';
      c.style.height = (5 + Math.random() * 8) + 'px';
      c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confettiLayer.appendChild(c);
      count++;
      setTimeout(() => c.remove(), 6000);
    }

    for (let i = 0; i < 40; i++) {
      setTimeout(createConfetti, i * 80);
    }

    // Waves
    setTimeout(() => {
      for (let i = 0; i < 40; i++) {
        setTimeout(createConfetti, i * 80);
      }
    }, 3000);
  }

  // ═══════════ MUSIC TOGGLE ═══════════
  function toggleMusic() {
    if (musicPlaying) {
      bgMusic.pause();
      musicBtn.classList.remove('playing');
      musicBtn.textContent = '♡ Play';
    } else {
      bgMusic.volume = 0.4;
      bgMusic.play().catch(() => {
        // Autoplay blocked, ignore gracefully
      });
      musicBtn.classList.add('playing');
      musicBtn.textContent = 'Pause ♡';
    }
    musicPlaying = !musicPlaying;
  }

})();
