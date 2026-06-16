// Yati Singh's Upgraded 3D Birthday Website - JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // --- Constants & Config ---
  const BIRTHDAY_DATE = new Date('June 17, 2026 00:00:00').getTime();
  const KID_NAME = "Yati Singh";
  
  // Custom default wishes
  const DEFAULT_WISHES = [
    { name: "Mumma & Papa", text: "Happy 4th Birthday to our little princess Yati! You bring so much joy and laughter into our lives. We love you to the moon and back! 💖👑", color: "#ff9eb5" },
    { name: "Uncle Rahul", text: "Wishing you a day filled with lots of chocolates, toys, and magic! Happy Birthday, Yati! 🦄🍫", color: "#ffea7a" },
    { name: "Dada & Dadi", text: "May God bless our sweet Yati with good health, infinite happiness, and a beautiful smile always. Happy 4th Birthday beta! 🌸🧁", color: "#b6ffd6" }
  ];

  // Emojis/sparkles for the photo-click burst effect
  const SPARKLE_EMOJIS = ["💖", "🧁", "🎈", "🦄", "👑", "🎂", "⭐", "✨", "🎁", "🍭", "🧸"];

  // Balloon game phrases
  const BALLOON_PHRASES = [
    "Happy Birthday Yati! 🎉",
    "Yati turns 4! 🎂",
    "Cute Pie! 🌸",
    "Little Princess! 👑",
    "Stay Happy! ⭐",
    "Sweet Girl! 💖",
    "Chocolates for Yati! 🍫",
    "Toys & Games! 🧸",
    "Magic Wish! 🦄",
    "Yay! 🎈",
    "Super Star! 🌟",
    "Laughter & Joy! 😄"
  ];

  // --- Element Selectors ---
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const celebrateBtn = document.getElementById('celebrate-now-btn');
  const celebrationBanner = document.getElementById('celebration-banner');
  const heroSection = document.getElementById('hero');
  
  const candles = document.querySelectorAll('.candle');
  const cakeWishesText = document.getElementById('cake-wishes-text');
  
  const audioSong = document.getElementById('birthday-song-audio');
  const popSound = document.getElementById('pop-sound');
  const blowSound = document.getElementById('blow-sound');
  const applauseSound = document.getElementById('applause-sound');
  
  const gameContainer = document.getElementById('game-container');
  const startGameBtn = document.getElementById('start-game-btn');
  const gameScoreBoard = document.getElementById('game-score-board');
  const scoreValEl = document.getElementById('score-val');
  const gameInstructions = document.getElementById('game-instructions');

  const photosGrid = document.getElementById('photos-grid');
  const videosGrid = document.getElementById('videos-grid');
  const tabButtons = document.querySelectorAll('.nav-tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  const wishForm = document.getElementById('wish-form');
  const wishNameInput = document.getElementById('wish-name');
  const wishTextInput = document.getElementById('wish-text');
  const colorDots = document.querySelectorAll('.color-dot');
  const wishesWall = document.getElementById('wishes-wall');

  const lightbox = document.getElementById('lightbox');
  const closeLightbox = document.getElementById('close-lightbox');
  const prevLightbox = document.getElementById('prev-lightbox');
  const nextLightbox = document.getElementById('next-lightbox');
  const lightboxMediaContainer = document.getElementById('lightbox-media-container');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const sparklesLayer = document.getElementById('sparkles-layer');

  // --- State Variables ---
  let isMusicPlaying = false;
  let birthdayCelebrated = false;
  let candlesLit = 4;
  let gameScore = 0;
  let gameInterval = null;
  let isGameActive = false;
  let selectedWishColor = "#ff9eb5";
  
  // Gallery mapping arrays
  let galleryItems = [];
  let currentLightboxIndex = 0;

  // Exact filenames uploaded by the user
  const photoFiles = [
    "WhatsApp Image 2026-06-15 at 11.05.45.jpeg",
    "bbb.jpeg",
    "bbbbbbbb.jpeg",
    "ccc.jpeg",
    "cccc.jpeg",
    "ccccccc.jpeg",
    "dd.jpeg",
    "ff.jpeg",
    "hhhhj.jpeg",
    "load kris.jfif",
    "me.jfif",
    "mmm,mm.jpeg",
    "oo.jpeg",
    "pp.jpeg",
    "ppppppp.jpeg",
    "raja.jfif",
    "rr.jpeg",
    "s.jpeg",
    "vv.jpeg",
    "w.jpeg",
    "ww.jpeg",
    "x.jpeg",
    "xxxxx.jpeg",
    "z.jpeg"
  ];

  const videoFiles = [
    // Videos in assets/videos/
    { name: "WhatsApp Video 2026-06-15 at 11.44.24.mp4", folder: "videos" },
    { name: "WhatsApp Video 2026-06-15 at 11.45.40.mp4", folder: "videos" },
    { name: "WhatsApp Video 2026-06-15 at 11.46.222.mp4", folder: "videos" },
    // Videos in assets/images/
    { name: "b.mp4", folder: "images" },
    { name: "h.mp4", folder: "images" },
    { name: "j.mp4", folder: "images" },
    { name: "k.mp4", folder: "images" },
    { name: "n.mp4", folder: "images" },
    { name: "r.mp4", folder: "images" },
    { name: "w.mp4", folder: "images" }
  ];

  // Initialize unified list for Lightbox (Photos first, then Videos)
  photoFiles.forEach((file, index) => {
    galleryItems.push({ 
      id: `img-${index + 1}`, 
      type: 'image', 
      src: `assets/images/${file}`, 
      caption: `Yati's Photo #${index + 1}` 
    });
  });

  videoFiles.forEach((vid, index) => {
    galleryItems.push({ 
      id: `vid-${index + 1}`, 
      type: 'video', 
      src: `assets/${vid.folder}/${vid.name}`, 
      caption: `Yati's Video #${index + 1}` 
    });
  });

  // --- 1. Mobile & Desktop Tab Navigation ---
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPanelId = btn.getAttribute('data-target');
      
      // Update navigation active states
      tabButtons.forEach(b => {
        if (b.getAttribute('data-target') === targetPanelId) {
          b.classList.add('active');
        } else {
          b.classList.remove('active');
        }
      });

      // Switch panels
      tabPanels.forEach(panel => {
        if (panel.id === targetPanelId) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });

      // Smooth scroll back to top of main content viewport
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // --- 2. Countdown Timer ---
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = BIRTHDAY_DATE - now;

    if (distance < 0) {
      daysEl.innerText = "00";
      hoursEl.innerText = "00";
      minutesEl.innerText = "00";
      secondsEl.innerText = "00";
      
      if (!birthdayCelebrated) {
        triggerCelebration();
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.innerText = String(days).padStart(2, '0');
    hoursEl.innerText = String(hours).padStart(2, '0');
    minutesEl.innerText = String(minutes).padStart(2, '0');
    secondsEl.innerText = String(seconds).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();

  // Celebrate Now Trigger
  celebrateBtn.addEventListener('click', () => {
    triggerCelebration();
    celebrationBanner.scrollIntoView({ behavior: 'smooth' });
  });

  function triggerCelebration() {
    if (birthdayCelebrated) return;
    birthdayCelebrated = true;
    
    playMusic();
    try { applauseSound.play(); } catch(e) {}

    celebrationBanner.classList.remove('hidden');
    celebrateBtn.parentElement.classList.add('hidden');
    heroSection.querySelector('.sub-greeting').innerText = "It's Celebration Time! 🥳";

    startConfetti();
    spawnBalloonsBackground();
  }

  // ============================================================
  // 🎵 BEAT PULSE — Web Audio API Beat Detection
  // ============================================================
  let audioCtx = null;
  let analyser = null;
  let sourceNode = null;
  let beatPulseActive = false;
  let beatAnimFrame = null;

  // Beat pulse overlay element
  const beatPulseOverlay = document.createElement('div');
  beatPulseOverlay.id = 'beat-pulse-overlay';
  beatPulseOverlay.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    width: 100vw; height: 100vh;
    pointer-events: none;
    z-index: 1;
    border-radius: 0;
    opacity: 0;
    transition: opacity 0.05s ease;
    background: radial-gradient(circle at 50% 50%,
      rgba(255,123,144,0.12) 0%,
      rgba(189,0,255,0.07) 40%,
      transparent 70%);
    will-change: opacity, transform;
  `;
  document.body.appendChild(beatPulseOverlay);

  function initAudioAnalyser() {
    if (audioCtx) return; // already initialized
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.75;
      sourceNode = audioCtx.createMediaElementSource(audioSong);
      sourceNode.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch(e) {
      console.warn('Beat Pulse: Web Audio API not supported', e);
    }
  }

  function startBeatPulse() {
    if (!analyser || beatPulseActive) return;
    beatPulseActive = true;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    let lastBeatTime = 0;
    let beatThreshold = 160;

    // Build mini visualizer in audio panel
    const audioPanel = document.querySelector('.audio-panel');
    let vizContainer = document.getElementById('music-viz');
    if (!vizContainer && audioPanel) {
      vizContainer = document.createElement('div');
      vizContainer.id = 'music-viz';
      vizContainer.className = 'music-visualizer';
      const barCount = 8;
      for (let i = 0; i < barCount; i++) {
        const bar = document.createElement('div');
        bar.className = 'viz-bar';
        bar.style.height = '3px';
        vizContainer.appendChild(bar);
      }
      audioPanel.appendChild(vizContainer);
    }
    const vizBars = vizContainer ? vizContainer.querySelectorAll('.viz-bar') : [];

    function tick() {
      if (!beatPulseActive) return;
      beatAnimFrame = requestAnimationFrame(tick);

      analyser.getByteFrequencyData(dataArray);

      // Update mini visualizer bars
      if (vizBars.length > 0) {
        const step = Math.floor(dataArray.length / vizBars.length);
        vizBars.forEach((bar, i) => {
          const val = dataArray[i * step] / 255;
          bar.style.height = Math.max(3, val * 22) + 'px';
          bar.style.opacity = 0.5 + val * 0.5;
        });
      }

      // Average bass frequencies (first 10 bins = ~0–500Hz)
      let bassSum = 0;
      for (let i = 0; i < 10; i++) bassSum += dataArray[i];
      const bassAvg = bassSum / 10;

      // Overall volume average
      let totalSum = 0;
      for (let i = 0; i < dataArray.length; i++) totalSum += dataArray[i];
      const volumeAvg = totalSum / dataArray.length;

      // Normalize 0-1
      const bassNorm = Math.min(bassAvg / 255, 1);
      const volNorm  = Math.min(volumeAvg / 128, 1);

      // Pulse overlay opacity with bass
      const pulseIntensity = bassNorm * 0.55 + volNorm * 0.15;
      beatPulseOverlay.style.opacity = pulseIntensity.toFixed(3);

      // Scale body background glow slightly
      const scale = 1 + bassNorm * 0.015;
      beatPulseOverlay.style.transform = `scale(${scale.toFixed(4)})`;

      // Beat detection for hard flash effect
      const now = performance.now();
      if (bassAvg > beatThreshold && now - lastBeatTime > 300) {
        lastBeatTime = now;
        triggerBeatFlash(bassNorm);
      }

      // Pulse countdown numbers on beat
      if (bassAvg > beatThreshold - 20) {
        const countNums = document.querySelectorAll('.count-num');
        countNums.forEach(n => {
          n.style.transform = `scale(${1 + bassNorm * 0.12})`;
          n.style.textShadow = `0 0 ${20 + bassNorm * 30}px var(--neon-pink), 0 0 ${40 + bassNorm * 40}px var(--neon-purple)`;
          setTimeout(() => {
            n.style.transform = '';
            n.style.textShadow = '';
          }, 150);
        });
      }
    }
    tick();
  }

  function triggerBeatFlash(intensity) {
    // Create a quick flash ring from center
    const flash = document.createElement('div');
    flash.style.cssText = `
      position: fixed;
      top: 50%; left: 50%;
      width: 80px; height: 80px;
      border-radius: 50%;
      border: 2px solid rgba(255,123,144,${(intensity * 0.8).toFixed(2)});
      box-shadow: 0 0 20px rgba(255,123,144,${(intensity * 0.5).toFixed(2)}),
                  inset 0 0 20px rgba(189,0,255,${(intensity * 0.3).toFixed(2)});
      pointer-events: none;
      z-index: 2;
      animation: beat-ring-expand 0.5s ease-out forwards;
    `;
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 550);
  }

  function stopBeatPulse() {
    beatPulseActive = false;
    if (beatAnimFrame) cancelAnimationFrame(beatAnimFrame);
    beatPulseOverlay.style.opacity = '0';
    beatPulseOverlay.style.transform = 'scale(1)';
  }

  // --- 3. Background Music Controller (Automatic on Interaction) ---
  function playMusic() {
    isMusicPlaying = true;
    initAudioAnalyser();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    audioSong.play().catch(err => {
      console.log("Music blocked. Plays on user interaction.", err);
      isMusicPlaying = false;
    });
    // Start visual beat pulse
    setTimeout(() => startBeatPulse(), 200);
  }

  function pauseMusic() {
    isMusicPlaying = false;
    audioSong.pause();
    stopBeatPulse();
  }

  // Play automatically on first click/tap anywhere
  const startAudioOnInteraction = () => {
    if (!isMusicPlaying) {
      playMusic();
    }
    // Clean up event listeners so we don't restart music on subsequent clicks
    document.removeEventListener('click', startAudioOnInteraction);
    document.removeEventListener('touchstart', startAudioOnInteraction);
  };
  document.addEventListener('click', startAudioOnInteraction);
  document.addEventListener('touchstart', startAudioOnInteraction);

  // --- 4. Interactive Cake Blow ---
  candles.forEach(candle => {
    candle.addEventListener('click', () => {
      if (candle.classList.contains('blown')) return;
      
      candle.classList.add('blown');
      try {
        blowSound.currentTime = 0;
        blowSound.play();
      } catch(e) {}

      const smoke = candle.querySelector('.smoke');
      smoke.classList.remove('hidden');
      setTimeout(() => smoke.classList.add('hidden'), 1500);

      candlesLit--;
      
      if (candlesLit > 0) {
        cakeWishesText.innerText = `Candles lit: ${candlesLit}/4. Tap the rest!`;
      } else {
        cakeWishesText.innerText = "Yati's wishes are granted! 💖 Happy Birthday! 🎉";
        triggerCelebration();
      }

      burstConfetti(20);
    });
  });

  // --- 5. 3D Mouse Parallax Tilt Effect ---
  const tiltCards = document.querySelectorAll('.tilt-card');
  
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((centerY - y) / centerY) * 15;
      const rotateY = ((x - centerX) / centerX) * 15;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;
    });

    card.style.transformStyle = "preserve-3d";
    card.style.transition = "transform 0.1s ease";

    card.addEventListener('mouseleave', () => {
      card.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      card.style.transition = "transform 0.5s ease";
    });
  });

  // Set click listeners and error fallbacks for the 2 featured top cards
  const featuredImg1 = document.getElementById('featured-img-1');
  const featuredImg2 = document.getElementById('featured-img-2');

  function openLightboxWithCustomSrc(src, caption) {
    lightboxMediaContainer.innerHTML = '';
    lightboxCaption.innerText = caption;
    const img = document.createElement('img');
    img.src = src;
    img.style.maxWidth = "100%";
    img.style.maxHeight = "70vh";
    lightboxMediaContainer.appendChild(img);
    lightbox.classList.remove('hidden');
    audioSong.volume = 1.0;
  }

  if (featuredImg1) {
    featuredImg1.onerror = () => {
      featuredImg1.src = "assets/images/WhatsApp Image 2026-06-15 at 11.05.45.jpeg";
    };
  }

  if (featuredImg2) {
    featuredImg2.onerror = () => {
      featuredImg2.src = "assets/images/featured1.jpg.jpeg";
    };
  }

  document.getElementById('featured-card-1').addEventListener('click', () => {
    const currentSrc = featuredImg1.getAttribute('src');
    const idx = galleryItems.findIndex(item => item.src.includes(currentSrc.split('/').pop()));
    if (idx !== -1) openLightboxAt(idx);
    else openLightboxWithCustomSrc(currentSrc, "✨ Little Fairy Yati ✨");
  });

  document.getElementById('featured-card-2').addEventListener('click', () => {
    const currentSrc = featuredImg2.getAttribute('src');
    const idx = galleryItems.findIndex(item => item.src.includes(currentSrc.split('/').pop()));
    if (idx !== -1) openLightboxAt(idx);
    else openLightboxWithCustomSrc(currentSrc, "🌊 Fun Water Park Day 🌊");
  });

  // --- 6. Photo Click Sparkle/Emoji Burst Effect ---
  function triggerSparkleBurst(e) {
    const count = 15;
    const clickX = e.clientX;
    const clickY = e.clientY;

    for (let i = 0; i < count; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle-particle';
      sparkle.innerText = SPARKLE_EMOJIS[Math.floor(Math.random() * SPARKLE_EMOJIS.length)];
      sparkle.style.left = `${clickX}px`;
      sparkle.style.top = `${clickY}px`;
      
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 100 + 50;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;

      sparkle.style.setProperty('--tx', `${tx}px`);
      sparkle.style.setProperty('--ty', `${ty}px`);

      sparklesLayer.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1200);
    }
  }

  // --- 7. Separated Photo & Video Gallery Rendering with Fallback ---
  function renderSeparatedGallery() {
    photosGrid.innerHTML = '';
    videosGrid.innerHTML = '';

    galleryItems.forEach((item, index) => {
      const col = document.createElement('div');
      col.className = 'gallery-item tilt-card';
      col.setAttribute('data-type', item.type);
      col.setAttribute('data-index', index);

      if (item.type === 'image') {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.caption;
        
        // Dynamic Fallback: If image fails to load, show Yati's Fairy Wings photo
        img.onerror = () => {
          if (img.src.includes("WhatsApp%20Image%202026-06-15%20at%2011.05.45.jpeg") || img.src.includes("WhatsApp Image 2026-06-15 at 11.05.45.jpeg")) {
            img.remove();
            const placeholder = document.createElement('div');
            placeholder.className = 'gallery-placeholder';
            placeholder.innerHTML = `<i class="fas fa-camera"></i><p>Photo #${index + 1}</p>`;
            col.appendChild(placeholder);
          } else {
            img.src = "assets/images/WhatsApp Image 2026-06-15 at 11.05.45.jpeg";
          }
        };
        col.appendChild(img);
        
        col.addEventListener('click', (e) => {
          triggerSparkleBurst(e);
          setTimeout(() => openLightboxAt(index), 150);
        });

        photosGrid.appendChild(col);

      } else {
        // Video
        const video = document.createElement('video');
        video.src = item.src;
        video.muted = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.style.width = "100%";
        video.style.height = "100%";
        video.style.objectFit = "cover";

        // Dynamic Fallback: If video fails, load the successfully uploaded WhatsApp video
        video.onerror = () => {
          if (video.src.includes("WhatsApp%20Video%202026-06-15%20at%2011.44.24.mp4") || video.src.includes("WhatsApp Video 2026-06-15 at 11.44.24.mp4")) {
            video.remove();
            const placeholder = document.createElement('div');
            placeholder.className = 'gallery-placeholder';
            placeholder.style.background = 'linear-gradient(135deg, var(--pastel-blue), var(--pastel-purple))';
            placeholder.innerHTML = `<i class="fas fa-video"></i><p>Video #${index - photoFiles.length + 1}</p>`;
            col.appendChild(placeholder);
          } else {
            video.src = "assets/videos/WhatsApp Video 2026-06-15 at 11.44.24.mp4";
          }
        };

        const badge = document.createElement('div');
        badge.className = 'video-badge';
        badge.innerHTML = '<i class="fas fa-play"></i>';
        
        col.appendChild(video);
        col.appendChild(badge);

        col.addEventListener('click', () => {
          openLightboxAt(index);
        });

        videosGrid.appendChild(col);
      }

      // Add overlay zoom icon
      const overlay = document.createElement('div');
      overlay.className = 'gallery-item-overlay';
      overlay.innerHTML = item.type === 'image' ? '<i class="fas fa-search-plus"></i>' : '<i class="fas fa-play-circle"></i>';
      col.appendChild(overlay);

      // Card tilt logic
      col.addEventListener('mousemove', (e) => {
        const rect = col.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((rect.height/2 - y) / (rect.height/2)) * 12;
        const rotateY = ((x - rect.width/2) / (rect.width/2)) * 12;
        col.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
      });
      col.addEventListener('mouseleave', () => {
        col.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      });
    });
  }

  renderSeparatedGallery();

  // --- 8. Lightbox Logic (AutoPlay Fixed + Fallback) ---
  function openLightboxAt(index) {
    currentLightboxIndex = index;
    const item = galleryItems[index];

    lightboxMediaContainer.innerHTML = '';
    lightboxCaption.innerText = item.caption;

    if (item.type === 'image') {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.caption;
      img.onerror = () => {
        if (img.src.includes("WhatsApp%20Image%202026-06-15%20at%2011.05.45.jpeg") || img.src.includes("WhatsApp Image 2026-06-15 at 11.05.45.jpeg")) {
          img.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%230b0914"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="white">Could not load ${item.src}</text></svg>`;
        } else {
          img.src = "assets/images/WhatsApp Image 2026-06-15 at 11.05.45.jpeg";
        }
      };
      lightboxMediaContainer.appendChild(img);
    } else {
      const video = document.createElement('video');
      video.src = item.src;
      video.controls = true;
      video.autoplay = true;
      video.style.maxWidth = "100%";
      video.style.maxHeight = "70vh";
      
      video.onerror = () => {
        if (video.src.includes("WhatsApp%20Video%202026-06-15%20at%2011.44.24.mp4") || video.src.includes("WhatsApp Video 2026-06-15 at 11.44.24.mp4")) {
          const errorMsg = document.createElement('div');
          errorMsg.style.cssText = "padding: 50px; text-align: center; background: rgba(18,16,35,0.7); border: 1px solid var(--neon-pink); border-radius: 12px; color: white;";
          errorMsg.innerHTML = `<i class="fas fa-video-slash fa-3x" style="color:var(--neon-pink);margin-bottom:15px;"></i><p>Could not play: <b>${item.src}</b></p>`;
          video.remove();
          lightboxMediaContainer.appendChild(errorMsg);
        } else {
          video.src = "assets/videos/WhatsApp Video 2026-06-15 at 11.44.24.mp4";
        }
      };
      
      lightboxMediaContainer.appendChild(video);
    }

    lightbox.classList.remove('hidden');
    
    if (item.type === 'video' && isMusicPlaying) {
      audioSong.volume = 0.15;
    } else {
      audioSong.volume = 1.0;
    }
  }

  function closeLightboxModal() {
    lightbox.classList.add('hidden');
    lightboxMediaContainer.innerHTML = '';
    audioSong.volume = 1.0;
  }

  closeLightbox.addEventListener('click', closeLightboxModal);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightboxModal();
  });

  prevLightbox.addEventListener('click', (e) => {
    e.stopPropagation();
    let prevIndex = currentLightboxIndex - 1;
    if (prevIndex < 0) prevIndex = galleryItems.length - 1;
    openLightboxAt(prevIndex);
  });

  nextLightbox.addEventListener('click', (e) => {
    e.stopPropagation();
    let nextIndex = currentLightboxIndex + 1;
    if (nextIndex >= galleryItems.length) nextIndex = 0;
    openLightboxAt(nextIndex);
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightboxModal();
    if (e.key === 'ArrowLeft') prevLightbox.click();
    if (e.key === 'ArrowRight') nextLightbox.click();
  });

  // --- 9. Balloon Game Interactivity ---
  startGameBtn.addEventListener('click', startGame);

  function startGame() {
    isGameActive = true;
    gameScore = 0;
    scoreValEl.innerText = gameScore;
    gameInstructions.classList.add('hidden');
    gameScoreBoard.classList.remove('hidden');

    spawnGameBalloon();

    gameInterval = setInterval(() => {
      if (document.querySelectorAll('.game-balloon').length < 6) {
        spawnGameBalloon();
      }
    }, 900);
  }

  function spawnGameBalloon() {
    if (!isGameActive) return;

    const balloon = document.createElement('div');
    balloon.className = 'game-balloon';
    
    const colors = ['#ff7b90', '#00f0ff', '#ffd700', '#bd00ff', '#ffb7b2', '#c5a3ff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.backgroundColor = randomColor;
    balloon.style.color = randomColor;
    
    const width = gameContainer.clientWidth;
    const randomLeft = Math.random() * (width - 70) + 10;
    balloon.style.left = `${randomLeft}px`;
    
    const string = document.createElement('div');
    string.className = 'game-balloon-string';
    balloon.appendChild(string);

    gameContainer.appendChild(balloon);

    let pos = -80;
    const speed = Math.random() * 2 + 1.8;

    const floatInterval = setInterval(() => {
      pos += speed;
      balloon.style.bottom = `${pos}px`;

      if (pos > 390) {
        clearInterval(floatInterval);
        if (balloon.parentElement) balloon.remove();
      }
    }, 20);

    balloon.addEventListener('click', (e) => {
      e.stopPropagation();
      clearInterval(floatInterval);
      popBalloon(balloon, randomColor, randomLeft, pos);
    });
  }

  function popBalloon(balloonEl, color, x, y) {
    try {
      popSound.currentTime = 0;
      popSound.play();
    } catch(e) {}

    gameScore++;
    scoreValEl.innerText = gameScore;

    const phrase = BALLOON_PHRASES[Math.floor(Math.random() * BALLOON_PHRASES.length)];
    const popMsg = document.createElement('div');
    popMsg.className = 'pop-msg';
    popMsg.innerText = phrase;
    popMsg.style.left = `${x - 20}px`;
    popMsg.style.bottom = `${y + 30}px`;
    gameContainer.appendChild(popMsg);
    setTimeout(() => popMsg.remove(), 1000);

    createPopParticles(x + 27, y + 35, color);
    balloonEl.remove();
  }

  function createPopParticles(x, y, color) {
    for (let i = 0; i < 8; i++) {
      const particle = document.createElement('div');
      particle.className = 'pop-particle';
      particle.style.backgroundColor = color;
      particle.style.left = `${x}px`;
      particle.style.bottom = `${y}px`;
      
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 45 + 20;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;
      
      particle.style.setProperty('--tx', `${tx}px`);
      particle.style.setProperty('--ty', `${-ty}px`);
      
      gameContainer.appendChild(particle);
      setTimeout(() => particle.remove(), 400);
    }
  }

  // --- 10. Wishes Board Persistence ---
  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      colorDots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      selectedWishColor = dot.getAttribute('data-color');
    });
  });

  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = wishNameInput.value.trim();
    const text = wishTextInput.value.trim();

    if (!name || !text) return;

    const newWish = { name, text, color: selectedWishColor };
    const wishes = getWishesFromStorage();
    wishes.push(newWish);
    localStorage.setItem('yatiWishes', JSON.stringify(wishes));

    renderWishCard(newWish);

    wishNameInput.value = '';
    wishTextInput.value = '';
    burstConfetti(25);
  });

  function getWishesFromStorage() {
    const stored = localStorage.getItem('yatiWishes');
    if (!stored) {
      localStorage.setItem('yatiWishes', JSON.stringify(DEFAULT_WISHES));
      return DEFAULT_WISHES;
    }
    return JSON.parse(stored);
  }

  function renderWishCard(wish) {
    const card = document.createElement('div');
    card.className = 'wish-card';
    card.style.backgroundColor = wish.color;
    
    const rotations = ['-2deg', '-1deg', '1deg', '2deg', '-3deg', '3deg'];
    const randomRot = rotations[Math.floor(Math.random() * rotations.length)];
    card.style.setProperty('--rot', randomRot);

    card.innerHTML = `
      <p class="wish-card-text">"${wish.text}"</p>
      <p class="wish-card-name">- ${wish.name}</p>
    `;

    wishesWall.insertBefore(card, wishesWall.firstChild);
  }

  function loadWishes() {
    wishesWall.innerHTML = '';
    const wishes = getWishesFromStorage();
    wishes.forEach(wish => renderWishCard(wish));
  }

  loadWishes();

  // --- 11. Canvas Confetti System ---
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let animationFrameId = null;
  let particles = [];
  let confettiActive = false;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class ConfettiParticle {
    constructor(isBurst = false, burstX = 0, burstY = 0) {
      this.color = ['#ff7b90', '#00f0ff', '#ffd700', '#bd00ff', '#ffb7b2', '#c5a3ff'][Math.floor(Math.random() * 6)];
      this.size = Math.random() * 6 + 6;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 4 - 2;

      if (isBurst) {
        this.x = burstX;
        this.y = burstY;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 10 + 4;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 3;
      } else {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height - 20;
        this.vx = Math.random() * 2 - 1;
        this.vy = Math.random() * 3 + 2.5;
      }
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.05;
      this.rotation += this.rotationSpeed;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      
      if (this.size > 8) {
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function startConfetti() {
    if (confettiActive) return;
    confettiActive = true;
    
    for (let i = 0; i < 150; i++) {
      particles.push(new ConfettiParticle(false));
    }
    
    function anim() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (confettiActive && particles.length < 180) {
        particles.push(new ConfettiParticle(false));
      }

      particles.forEach((p, idx) => {
        p.update();
        p.draw();
        if (p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20) {
          particles.splice(idx, 1);
        }
      });
      animationFrameId = requestAnimationFrame(anim);
    }
    anim();
  }

  function burstConfetti(count = 20) {
    if (!confettiActive && particles.length === 0) {
      function animBurstOnly() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, idx) => {
          p.update();
          p.draw();
          if (p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20) {
            particles.splice(idx, 1);
          }
        });

        if (particles.length > 0) {
          animationFrameId = requestAnimationFrame(animBurstOnly);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      }
      for (let i = 0; i < count; i++) {
        particles.push(new ConfettiParticle(true, canvas.width / 2, canvas.height / 2));
      }
      animBurstOnly();
    } else {
      for (let i = 0; i < count; i++) {
        particles.push(new ConfettiParticle(true, canvas.width / 2, canvas.height / 2));
      }
    }
  }

  // --- 12. Floating Background Balloons ---
  function spawnBalloonsBackground() {
    setInterval(() => {
      if (!birthdayCelebrated) return;
      const b = document.createElement('div');
      b.className = 'game-balloon';
      
      const colors = ['#ff7b90', '#00f0ff', '#ffd700', '#bd00ff', '#ffb7b2', '#c5a3ff'];
      b.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      b.style.color = b.style.backgroundColor;
      
      const randLeft = Math.random() * (window.innerWidth - 60);
      b.style.left = `${randLeft}px`;
      b.style.position = 'fixed';
      b.style.zIndex = '1';
      b.style.pointerEvents = 'none';
      
      const string = document.createElement('div');
      string.className = 'game-balloon-string';
      b.appendChild(string);

      document.body.appendChild(b);

      let pos = -80;
      const floatTimer = setInterval(() => {
        pos += 2;
        b.style.bottom = `${pos}px`;
        if (pos > window.innerHeight + 100) {
          clearInterval(floatTimer);
          b.remove();
        }
      }, 20);
    }, 2000);
  }

  // ============================================================
  // ✨ CURSOR SPARKLE TRAIL
  // ============================================================
  const sparkleColors = [
    '#ff7b90', '#ffd700', '#00f0ff', '#bd00ff', '#ffb7b2',
    '#c5a3ff', '#ff9f43', '#48dbfb', '#ff6b81', '#fff200'
  ];
  const sparkleEmojisTrail = ['✨', '⭐', '💖', '🌟', '🎀', '🦋', '🎈', '👑'];
  let sparkleCounter = 0;

  // Shared sparkle spawn function (works for both mouse & touch)
  function spawnSparkleAt(clientX, clientY) {
    sparkleCounter++;
    // Every 2nd event on desktop, every 3rd on mobile (to avoid lag)
    const isMobile = window.innerWidth <= 768;
    const throttle = isMobile ? 3 : 2;
    if (sparkleCounter % throttle !== 0) return;

    const type = Math.random();
    const el = document.createElement('div');
    el.classList.add('cursor-sparkle');

    const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
    const size = Math.random() * 12 + 6;

    if (type < 0.4) {
      el.classList.add('star');
      el.style.backgroundColor = color;
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.boxShadow = `0 0 ${size}px ${color}`;
    } else if (type < 0.7) {
      el.classList.add('circle');
      el.style.backgroundColor = color;
      el.style.width = (size * 0.7) + 'px';
      el.style.height = (size * 0.7) + 'px';
      el.style.boxShadow = `0 0 ${size}px ${color}`;
    } else {
      el.classList.add('emoji');
      el.textContent = sparkleEmojisTrail[Math.floor(Math.random() * sparkleEmojisTrail.length)];
      el.style.width = '20px';
      el.style.height = '20px';
    }

    const offsetX = (Math.random() - 0.5) * 20;
    const offsetY = (Math.random() - 0.5) * 20;
    el.style.left = (clientX + offsetX) + 'px';
    el.style.top = (clientY + offsetY) + 'px';

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  // 🖥️ Desktop: Mouse move
  document.addEventListener('mousemove', (e) => {
    spawnSparkleAt(e.clientX, e.clientY);
  });

  // 📱 Mobile: Touch move
  document.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    if (touch) spawnSparkleAt(touch.clientX, touch.clientY);
  }, { passive: true });

  // 📱 Mobile: Touch start (single tap sparkle)
  document.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    if (touch) spawnSparkleAt(touch.clientX, touch.clientY);
  }, { passive: true });


  // ============================================================
  // 🎆 AUTO FIREWORKS (Canvas-based)
  // ============================================================
  const fwCanvas = document.createElement('canvas');
  fwCanvas.id = 'fireworks-canvas';
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
  document.body.appendChild(fwCanvas);
  const fwCtx = fwCanvas.getContext('2d');

  window.addEventListener('resize', () => {
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  });

  const fwParticles = [];
  const fwColors = [
    '#ff7b90', '#ffd700', '#00f0ff', '#bd00ff',
    '#ff9f43', '#ff6b81', '#ffffff', '#48dbfb',
    '#ffcdd2', '#e040fb', '#69f0ae'
  ];

  class FireworkParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.color = fwColors[Math.floor(Math.random() * fwColors.length)];
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.01;
      this.size = Math.random() * 4 + 1;
      this.gravity = 0.12;
      this.trail = [];
    }

    update() {
      this.trail.push({ x: this.x, y: this.y, alpha: this.alpha });
      if (this.trail.length > 5) this.trail.shift();
      this.x += this.vx;
      this.vy += this.gravity;
      this.y += this.vy;
      this.alpha -= this.decay;
    }

    draw(ctx) {
      // Draw trail
      for (let i = 0; i < this.trail.length; i++) {
        const t = this.trail[i];
        ctx.globalAlpha = t.alpha * (i / this.trail.length) * 0.5;
        ctx.beginPath();
        ctx.arc(t.x, t.y, this.size * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      // Draw main particle
      ctx.globalAlpha = this.alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function launchFirework() {
    const x = Math.random() * fwCanvas.width * 0.8 + fwCanvas.width * 0.1;
    const y = Math.random() * fwCanvas.height * 0.5 + 50;
    const count = Math.floor(Math.random() * 40 + 60);
    for (let i = 0; i < count; i++) {
      fwParticles.push(new FireworkParticle(x, y));
    }
    // Flash effect
    fwCtx.save();
    fwCtx.globalAlpha = 0.3;
    fwCtx.beginPath();
    fwCtx.arc(x, y, 30, 0, Math.PI * 2);
    const radGrad = fwCtx.createRadialGradient(x, y, 0, x, y, 30);
    radGrad.addColorStop(0, '#ffffff');
    radGrad.addColorStop(1, 'transparent');
    fwCtx.fillStyle = radGrad;
    fwCtx.fill();
    fwCtx.restore();
  }

  function animateFireworks() {
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    for (let i = fwParticles.length - 1; i >= 0; i--) {
      const p = fwParticles[i];
      p.update();
      p.draw(fwCtx);
      if (p.alpha <= 0) fwParticles.splice(i, 1);
    }
    requestAnimationFrame(animateFireworks);
  }
  animateFireworks();

  // Launch fireworks automatically on page load (burst sequence)
  setTimeout(() => launchFirework(), 500);
  setTimeout(() => launchFirework(), 900);
  setTimeout(() => launchFirework(), 1300);
  setTimeout(() => launchFirework(), 1800);
  setTimeout(() => launchFirework(), 2200);

  // Then periodic fireworks every 5-8 seconds
  function scheduleRandomFirework() {
    const delay = Math.random() * 3000 + 5000;
    setTimeout(() => {
      launchFirework();
      if (Math.random() > 0.4) setTimeout(launchFirework, 400);
      scheduleRandomFirework();
    }, delay);
  }
  scheduleRandomFirework();

  // ============================================================
  // 💥 CLICK / TAP ANYWHERE BURST (Desktop + Mobile)
  // ============================================================
  const burstColors = ['#ff7b90', '#ffd700', '#00f0ff', '#bd00ff', '#ff9f43'];
  const burstEmojis = ['🎉', '✨', '💖', '🌟', '🎈', '🎊', '💫', '⭐'];

  function triggerBurst(x, y) {
    const bColor = burstColors[Math.floor(Math.random() * burstColors.length)];

    // Expanding ring
    const ring = document.createElement('div');
    ring.classList.add('click-burst-ring');
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    ring.style.width = '40px';
    ring.style.height = '40px';
    ring.style.borderColor = bColor;
    ring.style.boxShadow = `0 0 12px ${bColor}`;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 700);

    // Emoji burst
    const emoji = document.createElement('div');
    emoji.classList.add('cursor-sparkle', 'emoji');
    emoji.textContent = burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
    emoji.style.left = x + 'px';
    emoji.style.top = y + 'px';
    emoji.style.fontSize = '1.5rem';
    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 1100);

    // Flying particles
    const particleCount = window.innerWidth <= 768 ? 6 : 10; // fewer on mobile
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.classList.add('click-particle');
      particle.style.backgroundColor = burstColors[Math.floor(Math.random() * burstColors.length)];
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      const angle = (i / particleCount) * 360;
      const dist = Math.random() * 60 + 30;
      const tx = Math.cos(angle * Math.PI / 180) * dist + 'px';
      const ty = Math.sin(angle * Math.PI / 180) * dist + 'px';
      particle.style.setProperty('--tx', `calc(${tx} - 50%)`);
      particle.style.setProperty('--ty', `calc(${ty} - 50%)`);
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 900);
    }

    // Firework at tap/click location
    const fwCount = window.innerWidth <= 768 ? 15 : 30;
    for (let i = 0; i < fwCount; i++) {
      fwParticles.push(new FireworkParticle(x, y));
    }
  }

  // 🖥️ Desktop click
  document.addEventListener('click', (e) => {
    if (e.target.closest('button, a, input, textarea, select')) return;
    triggerBurst(e.clientX, e.clientY);
  });

  // 📱 Mobile tap (touchend = cleaner than click on mobile)
  document.addEventListener('touchend', (e) => {
    if (e.target.closest('button, a, input, textarea, select')) return;
    const touch = e.changedTouches[0];
    if (touch) triggerBurst(touch.clientX, touch.clientY);
  }, { passive: true });

});
document.addEventListener('DOMContentLoaded', () => {

// ============================================================
// 🌟 MAGIC WAND NEON CANVAS (Trails) 🌟
// ============================================================
const neonCanvas = document.getElementById('neon-canvas');
if (neonCanvas) {
  const nCtx = neonCanvas.getContext('2d');
  let nWidth = window.innerWidth;
  let nHeight = window.innerHeight;
  neonCanvas.width = nWidth;
  neonCanvas.height = nHeight;

  window.addEventListener('resize', () => {
    nWidth = window.innerWidth;
    nHeight = window.innerHeight;
    neonCanvas.width = nWidth;
    neonCanvas.height = nHeight;
  });

  let isDrawing = false;
  let trailPoints = [];
  const maxTrailLife = 50; // frames

  function addTrailPoint(x, y) {
    trailPoints.push({ x, y, life: maxTrailLife });
  }

  // Pointer events cover both mouse and touch!
  window.addEventListener('pointerdown', (e) => {
    isDrawing = true;
    addTrailPoint(e.clientX, e.clientY);
  });
  window.addEventListener('pointermove', (e) => {
    if (isDrawing) addTrailPoint(e.clientX, e.clientY);
  });
  window.addEventListener('pointerup', () => isDrawing = false);
  window.addEventListener('pointercancel', () => isDrawing = false);

  function animateNeonTrail() {
    nCtx.clearRect(0, 0, nWidth, nHeight);
    
    if (trailPoints.length > 1) {
      for (let i = 0; i < trailPoints.length - 1; i++) {
        const p1 = trailPoints[i];
        const p2 = trailPoints[i + 1];
        
        // Don't connect points if there's a big jump (e.g. lifted finger)
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        if (dist > 50) continue;

        const opacity = p1.life / maxTrailLife;
        nCtx.beginPath();
        nCtx.moveTo(p1.x, p1.y);
        nCtx.lineTo(p2.x, p2.y);
        
        // Neon glow effect
        nCtx.strokeStyle = `rgba(0, 255, 255, ${opacity})`;
        nCtx.lineWidth = 4;
        nCtx.shadowBlur = 15;
        nCtx.shadowColor = '#00ffff';
        nCtx.lineCap = 'round';
        nCtx.stroke();
        
        // Inner core
        nCtx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
        nCtx.lineWidth = 2;
        nCtx.shadowBlur = 0;
        nCtx.stroke();
      }
    }

    // Age points and remove dead ones
    for (let i = trailPoints.length - 1; i >= 0; i--) {
      trailPoints[i].life--;
      if (trailPoints[i].life <= 0) {
        trailPoints.splice(i, 1);
      }
    }

    requestAnimationFrame(animateNeonTrail);
  }
  animateNeonTrail();
}

// ============================================================
// 🎁 3D MAGICAL GIFT BOX 🎁
// ============================================================
const giftBox = document.getElementById('magic-gift-box');
if (giftBox) {
  giftBox.addEventListener('click', () => {
    if (!giftBox.classList.contains('open')) {
      giftBox.classList.add('open');
      const popSound = document.getElementById('pop-sound');
      if (popSound) popSound.play().catch(e => console.log('Audio blocked', e));
      
      // Spawn burst of particles specifically from the gift box center
      const rect = giftBox.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Re-use triggerBurst from existing code to spawn confetti
      if (typeof window.triggerBurst === 'function' || typeof triggerBurst === 'function') {
        const tb = typeof triggerBurst === 'function' ? triggerBurst : window.triggerBurst;
        for(let i=0; i<3; i++) {
          setTimeout(() => tb(centerX, centerY), i * 200);
        }
      }
    }
  });
}

// ============================================================
// 🎡 3D PHOTO CAROUSEL 🎡
// ============================================================
const photoCarousel = document.getElementById('photo-carousel');
if (photoCarousel) {
  const carouselPhotos = [
    { src: 'assets/images/featured1.jpg.jpeg', caption: 'Fairy Wings Yati' },
    { src: 'assets/images/featured2.jpg.jpeg', caption: 'Water Park Fun' },
    { src: 'assets/images/featured1.jpg.jpeg', caption: 'Cute Smile' },
    { src: 'assets/images/featured2.jpg.jpeg', caption: 'Playing' },
    { src: 'assets/images/featured1.jpg.jpeg', caption: 'Birthday Dress' },
    { src: 'assets/images/featured2.jpg.jpeg', caption: 'Eating Cake' }
  ];

  let currentRotation = 0;
  let itemAngle = 360 / carouselPhotos.length;
  const translateZ = 220; 

  carouselPhotos.forEach((photo, index) => {
    const item = document.createElement('div');
    item.classList.add('carousel-item');
    item.style.transform = `rotateY(${index * itemAngle}deg) translateZ(${translateZ}px)`;
    
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption;
    
    item.appendChild(img);
    photoCarousel.appendChild(item);

    item.addEventListener('click', (e) => {
      if (Math.abs(dragDeltaX) > 5) return;
      // Assume openLightbox is globally available or we just alert
      const lightbox = document.getElementById('lightbox');
      if (lightbox) {
        // Find existing lightbox open code or just basic implementation
        const lc = document.getElementById('lightbox-media-container');
        if (lc) {
           lc.innerHTML = `<img src="${photo.src}" class="lightbox-media">`;
           lightbox.classList.remove('hidden');
        }
      }
    });
  });

  // Swipe / Drag Logic
  let isDraggingCarousel = false;
  let startX = 0;
  let dragDeltaX = 0;
  let baseRotation = 0;

  const carouselScene = document.querySelector('.carousel-scene');

  function handlePointerDown(e) {
    isDraggingCarousel = true;
    startX = e.clientX || (e.touches && e.touches[0].clientX);
    baseRotation = currentRotation;
    photoCarousel.style.transition = 'none'; // disable transition while dragging
    dragDeltaX = 0;
  }

  function handlePointerMove(e) {
    if (!isDraggingCarousel) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    dragDeltaX = clientX - startX;
    currentRotation = baseRotation + (dragDeltaX * 0.4);
    photoCarousel.style.transform = `rotateY(${currentRotation}deg)`;
  }

  function handlePointerUp() {
    if (!isDraggingCarousel) return;
    isDraggingCarousel = false;
    photoCarousel.style.transition = 'transform 0.4s ease-out';
    
    // Snap to nearest item
    const snapIndex = Math.round(currentRotation / itemAngle);
    currentRotation = snapIndex * itemAngle;
    photoCarousel.style.transform = `rotateY(${currentRotation}deg)`;
  }

  carouselScene.addEventListener('mousedown', handlePointerDown);
  window.addEventListener('mousemove', handlePointerMove);
  window.addEventListener('mouseup', handlePointerUp);

  carouselScene.addEventListener('touchstart', handlePointerDown, {passive: true});
  window.addEventListener('touchmove', handlePointerMove, {passive: true});
  window.addEventListener('touchend', handlePointerUp);
}

});
