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
