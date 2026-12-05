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
  let isPlaying = false;

  function startMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.5;
    bgMusic.play().then(() => {
      isPlaying = true;
      if (musicToggle) musicToggle.classList.add('playing');
    }).catch(e => {
      console.log('Autoplay deferred for gesture');
    });
  }

  function toggleMusic() {
    if (!bgMusic) return;
    if (isPlaying) {
      bgMusic.pause();
      isPlaying = false;
      if (musicToggle) musicToggle.classList.remove('playing');
    } else {
      startMusic();
    }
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

    // Trigger 3D Book open
    royalBook.classList.add('is-open');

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

    // Smooth camera fade to inside parchment
    setTimeout(() => {
      bookStage.classList.add('dismissed');
      mainInviteFlow.classList.add('flow-visible');
    }, 900);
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

  // Touch Swipe Gesture for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  const cardsTrack = document.getElementById('cardsTrack');

  if (cardsTrack) {
    cardsTrack.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    cardsTrack.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });
  }

  function handleSwipe() {
    const swipeDistance = touchEndX - touchStartX;
    if (Math.abs(swipeDistance) > 40) {
      if (swipeDistance < 0) {
        updateCarousel(currentIndex + 1); // Swipe left = next
      } else {
        updateCarousel(currentIndex - 1); // Swipe right = prev
      }
    }
  }

  updateCarousel(0);


  // -------------------------------------------------------------------------
  // 7. Add to Calendar (Google Calendar link)
  // -------------------------------------------------------------------------
  const addCalBtn = document.getElementById('addCalBtn');
  if (addCalBtn) {
    addCalBtn.addEventListener('click', () => {
      const title = encodeURIComponent("Ankur & Deeksha's Wedding Celebrations");
      const details = encodeURIComponent("Wedding celebrations of Ankur Hyankey & Deeksha Budiyal in Haldwani, Uttarakhand. Rung Vivaah & Reception at Vintage Greens on Feb 27, 2027.");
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

      let text = `✨ *Wedding RSVP: Ankur & Deeksha* ✨\n\n`;
      text += `👤 *Guest Name:* ${name}\n`;
      text += `💌 *Response:* ${attendance}\n`;
      if (attendance.includes('Accepts')) {
        text += `👥 *Number of Attendees:* ${guests}\n`;
      }
      if (message) {
        text += `\n💬 *Blessings & Wishes:* "${message}"\n`;
      }
      text += `\n_Sent from Ankur & Deeksha's Wedding Invitation_`;

      const couplePhone = "918169797194";
      const waUrl = `https://wa.me/${couplePhone}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
    });
  }

});
