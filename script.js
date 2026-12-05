/* ==========================================================================
   ROYAL INDIAN WEDDING INVITATION — SCRIPT
   - Falling Rose Petal Physics System
   - 3D Velvet Hardcover Book Opening Physics
   - Pullable Silk Tassel Scroll Unroll
   - 3D Touch-Swipe Festivities Coverflow
   - Live Wedding Muhurat Countdown
   - Direct WhatsApp RSVP & Add to Calendar (.ics)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // -------------------------------------------------------------------------
  // 1. Falling Rose Petals Canvas Simulation
  // -------------------------------------------------------------------------
  const petalCanvas = document.getElementById('petalCanvas');
  const ctx = petalCanvas ? petalCanvas.getContext('2d') : null;

  let width = window.innerWidth;
  let height = window.innerHeight;
  if (petalCanvas) {
    petalCanvas.width = width;
    petalCanvas.height = height;
  }

  window.addEventListener('resize', () => {
    width = window.innerWidth;
    height = window.innerHeight;
    if (petalCanvas) {
      petalCanvas.width = width;
      petalCanvas.height = height;
    }
  });

  const petals = [];
  const petalColors = ['#d13b53', '#b8253f', '#e65c72', '#ffd1dc', '#ecc973'];

  class Petal {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -20;
      this.size = Math.random() * 8 + 6;
      this.speedY = Math.random() * 1.2 + 0.8;
      this.speedX = Math.random() * 0.8 - 0.4;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 2 - 1;
      this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
      this.opacity = Math.random() * 0.5 + 0.3;
    }

    update() {
      this.y += this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.8 + this.speedX;
      this.rotation += this.rotationSpeed;

      if (this.y > height + 20) {
        this.reset();
      }
    }

    draw() {
      if (!ctx) return;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(this.size / 2, -this.size / 2, this.size, 0);
      ctx.quadraticCurveTo(this.size / 2, this.size, 0, 0);
      ctx.fill();
      ctx.restore();
    }
  }

  // Create initial petals
  for (let i = 0; i < 28; i++) {
    petals.push(new Petal());
  }

  function animatePetals() {
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      petals.forEach(p => {
        p.update();
        p.draw();
      });
    }
    requestAnimationFrame(animatePetals);
  }
  animatePetals();


  // -------------------------------------------------------------------------
  // 2. Audio Background Music Controller
  // -------------------------------------------------------------------------
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');

  function syncMusicUI() {
    if (!bgMusic) return;
    const playing = !bgMusic.paused;
    if (musicToggle) musicToggle.classList.toggle('playing', playing);
    if (musicLabel) musicLabel.textContent = playing ? 'Music: On' : 'Music: Off';
  }

  function startMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.5;
    bgMusic.play().then(syncMusicUI).catch(() => {
      syncMusicUI();
      console.log('Autoplay deferred for gesture');
    });
  }

  function toggleMusic() {
    if (!bgMusic) return;
    if (!bgMusic.paused) {
      bgMusic.pause();
      syncMusicUI();
    } else {
      startMusic();
    }
  }

  if (bgMusic) {
    bgMusic.addEventListener('play', syncMusicUI);
    bgMusic.addEventListener('pause', syncMusicUI);
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
  }


  // -------------------------------------------------------------------------
  // 3. Stage 1: 3D Velvet Book Opening Transition
  // -------------------------------------------------------------------------
  const royalBook = document.getElementById('royalBook');
  const claspSeal = document.getElementById('claspSeal');
  const bookStage = document.getElementById('bookStage');
  const mainInviteFlow = document.getElementById('mainInviteFlow');
  let bookOpened = false;

  function openRoyalBook() {
    if (bookOpened) return;
    bookOpened = true;

    // Trigger 3D Book Cover open (reveals Page 2)
    royalBook.classList.add('is-open');
    bookStage.classList.add('is-opening');

    // Confetti celebration
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#ECC973', '#D4AF37', '#936F19', '#FAF6F0']
      });
    }

    // Play wedding instrumental music
    startMusic();

    // Hold on Frame 1, then start turning the page and immediately crossfade to Frame 3
    setTimeout(() => {
      royalBook.classList.add('is-turning');
    }, 2500);

    setTimeout(() => {
      bookStage.classList.add('dismissed');
      mainInviteFlow.classList.add('flow-visible');
    }, 2560);
  }

  if (royalBook) royalBook.addEventListener('click', openRoyalBook);
  if (claspSeal) claspSeal.addEventListener('click', (e) => {
    e.stopPropagation();
    openRoyalBook();
  });


  // -------------------------------------------------------------------------
  // 4. Stage 2: Pullable Tassel & Silk Scroll Unroll
  // -------------------------------------------------------------------------
  const scrollParchment = document.getElementById('scrollParchment');
  const tasselClasp = document.getElementById('tasselClasp');
  const rodBottom = document.getElementById('rodBottom');
  const tasselHint = document.getElementById('tasselHint');
  let scrollUnrolled = false;

  function unrollScroll() {
    if (scrollUnrolled) return;
    scrollUnrolled = true;
    scrollParchment.classList.add('is-unrolled');
    
    if (tasselHint) {
      tasselHint.textContent = '✨ Muhurat Unveiled ✨';
      tasselHint.style.color = '#aa820a';
    }

    if (typeof confetti === 'function') {
      confetti({
        particleCount: 35,
        spread: 50,
        origin: { y: 0.55 },
        colors: ['#f5d77f', '#d4af37', '#aa820a']
      });
    }
  }

  if (tasselClasp) tasselClasp.addEventListener('click', unrollScroll);
  if (rodBottom) rodBottom.addEventListener('click', unrollScroll);


  // -------------------------------------------------------------------------
  // 5. Live Countdown to Wedding Date (Feb 27, 2027, 06:00 PM IST)
  // -------------------------------------------------------------------------
  const weddingTime = new Date('2027-02-27T18:00:00+05:30').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = weddingTime - now;

    if (diff <= 0) {
      document.getElementById('cdDays').textContent = '00';
      document.getElementById('cdHours').textContent = '00';
      document.getElementById('cdMins').textContent = '00';
      document.getElementById('cdSecs').textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
    document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cdMins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cdSecs').textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);


  // -------------------------------------------------------------------------
  // 6. 3D Festivities Coverflow Carousel (Touch-Swipe + Buttons)
  // -------------------------------------------------------------------------
  const cards = Array.from(document.querySelectorAll('.festivity-card'));
  const dotsContainer = document.getElementById('dotsContainer');
  const prevBtn = document.getElementById('prevCard');
  const nextBtn = document.getElementById('nextCard');
  let currentIndex = 0;

  function updateCarousel(index) {
    currentIndex = (index + cards.length) % cards.length;

    cards.forEach((card, i) => {
      card.classList.remove('active', 'prev', 'next', 'hidden-left', 'hidden-right');
      // check relative position
      const diff = (i - currentIndex + cards.length) % cards.length;

      if (diff === 0) {
        card.classList.add('active');
      } else if (diff === 1) {
        card.classList.add('next');
      } else if (diff === cards.length - 1) {
        card.classList.add('prev');
      } else if (diff > 1 && diff <= cards.length / 2) {
        card.classList.add('hidden-right');
      } else {
        card.classList.add('hidden-left');
      }
    });

    // Update dots
    if (dotsContainer) {
      const dots = Array.from(dotsContainer.children);
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }
  }

  // Next / Prev button triggers
  if (prevBtn) prevBtn.addEventListener('click', () => updateCarousel(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateCarousel(currentIndex + 1));

  // Direct card click
  cards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (idx !== currentIndex) {
        updateCarousel(idx);
      }
    });
  });

  // Reusable touch-swipe helper
  function attachSwipeHandler(el, onPrev, onNext) {
    if (!el) return;
    let startX = 0;
    el.addEventListener('touchstart', (e) => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - startX;
      if (Math.abs(diff) > 40) {
        if (diff < 0) onNext();
        else onPrev();
      }
    }, { passive: true });
  }

  attachSwipeHandler(
    document.getElementById('cardsTrack'),
    () => updateCarousel(currentIndex - 1),
    () => updateCarousel(currentIndex + 1)
  );

  updateCarousel(0);


  // -------------------------------------------------------------------------
  // 6b. Our Story Photo Carousel (8 Photos, Slow Autoscroll + Pause on Click)
  // -------------------------------------------------------------------------
  const storyTrack = document.getElementById('storyTrack');
  const storyViewport = document.getElementById('storyViewport');
  const storyDotsWrap = document.getElementById('storyDots');
  const storyPrev = document.getElementById('storyPrev');
  const storyNext = document.getElementById('storyNext');

  if (storyTrack && storyTrack.children.length > 0) {
    const totalSlides = storyTrack.children.length;
    const storyDots = storyDotsWrap ? Array.from(storyDotsWrap.children) : [];
    let storyIndex = 0;
    let autoScrollTimer = null;
    let pauseResumeTimer = null;

    function goToStorySlide(idx) {
      storyIndex = (idx + totalSlides) % totalSlides;
      storyTrack.style.transform = `translateX(-${storyIndex * 100}%)`;
      storyDots.forEach((dot, i) => dot.classList.toggle('active', i === storyIndex));
    }

    function startStoryAutoScroll() {
      clearInterval(autoScrollTimer);
      autoScrollTimer = setInterval(() => {
        goToStorySlide(storyIndex + 1);
      }, 2000);
    }

    function pauseStoryAutoScroll() {
      clearInterval(autoScrollTimer);
      clearTimeout(pauseResumeTimer);
      pauseResumeTimer = setTimeout(() => {
        startStoryAutoScroll();
      }, 5000);
    }

    function handleManualStoryMove(targetIndex) {
      goToStorySlide(targetIndex);
      pauseStoryAutoScroll();
    }

    if (storyPrev) storyPrev.addEventListener('click', () => handleManualStoryMove(storyIndex - 1));
    if (storyNext) storyNext.addEventListener('click', () => handleManualStoryMove(storyIndex + 1));

    storyDots.forEach((dot, i) => {
      dot.addEventListener('click', () => handleManualStoryMove(i));
    });

    attachSwipeHandler(
      storyViewport,
      () => handleManualStoryMove(storyIndex - 1),
      () => handleManualStoryMove(storyIndex + 1)
    );

    startStoryAutoScroll();
  }


  // -------------------------------------------------------------------------
  // 7. Add to Calendar (Google Calendar link)
  // -------------------------------------------------------------------------
  const addCalBtn = document.getElementById('addCalBtn');
  if (addCalBtn) {
    addCalBtn.addEventListener('click', () => {
      const title = encodeURIComponent("Deeksha & Ankur's Wedding Celebrations");
      const details = encodeURIComponent("Wedding celebrations of Deeksha Budiyal & Ankur Hyankey in Haldwani, Uttarakhand. Rung Vivaah & Reception at Vintage Greens on Feb 27, 2027.");
      const location = encodeURIComponent("Vintage Greens, Rampur Road, Nr Nexa Showroom, Phool Chaur, Haldwani, Uttarakhand");
      const dates = "20270226T053000Z/20270228T123000Z";

      const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
      window.open(googleCalUrl, '_blank');
    });
  }


  // -------------------------------------------------------------------------
  // 8. Copy Venue Address to Clipboard
  // -------------------------------------------------------------------------
  const copyAddrButtons = document.querySelectorAll('.copy-addr-btn');
  copyAddrButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetEl = document.getElementById(btn.dataset.target);
      const labelEl = btn.querySelector('span');
      if (!targetEl || !labelEl) return;

      const address = targetEl.textContent.trim();
      navigator.clipboard.writeText(address).then(() => {
        labelEl.textContent = 'Address Copied! ✓';
        setTimeout(() => {
          labelEl.textContent = 'Copy Address';
        }, 2200);
      });
    });
  });


  // -------------------------------------------------------------------------
  // 9. RSVP via WhatsApp with Pre-formatted Royal Message
  // -------------------------------------------------------------------------
  const rsvpForm = document.getElementById('rsvpForm');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('rsvpName').value.trim();
      const attendance = document.querySelector('input[name="attendRadio"]:checked').value;
      const guests = document.getElementById('rsvpGuests').value;
      const message = document.getElementById('rsvpMessage').value.trim();

      let text = `✨ *Wedding RSVP: Deeksha & Ankur* ✨\n\n`;
      text += `👤 *Guest Name:* ${name}\n`;
      text += `💌 *Response:* ${attendance}\n`;
      if (attendance.includes('Accepts')) {
        text += `👥 *Number of Attendees:* ${guests}\n`;
      }
      if (message) {
        text += `\n💬 *Blessings & Wishes:* "${message}"\n`;
      }
      text += `\n_Sent from Deeksha & Ankur's Wedding Invitation_`;

      const couplePhone = "918169797194";
      const waUrl = `https://wa.me/${couplePhone}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
    });
  }

});
