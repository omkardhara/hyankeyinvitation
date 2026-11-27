/* ==========================================================================
   ROYAL WEDDING INVITATION — JAVASCRIPT
   Features:
   - Interactive Wax Seal & 3D Envelope Opening
   - Confetti Celebration Cannon
   - Background Wedding Music Toggle
   - Live Countdown to Wedding Date
   - Direct WhatsApp RSVP Pre-filled Generator
   - Add to Calendar (.ics / Google Calendar)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Elements
  const waxSeal = document.getElementById('waxSeal');
  const envelope = document.getElementById('envelope');
  const envelopeOverlay = document.getElementById('envelopeOverlay');
  const inviteContent = document.getElementById('inviteContent');
  
  const audioControl = document.getElementById('audioControl');
  const musicDisc = document.getElementById('musicDisc');
  const musicLabel = document.getElementById('musicLabel');
  const bgMusic = document.getElementById('bgMusic');
  
  const rsvpForm = document.getElementById('rsvpForm');
  const calendarBtn = document.getElementById('calendarBtn');

  let isPlaying = false;

  // -------------------------------------------------------------
  // 1. Envelope Unboxing / Tap to Open
  // -------------------------------------------------------------
  function openInvitation() {
    envelope.classList.add('opened-envelope');

    // Fire Golden Confetti
    if (typeof confetti === 'function') {
      // First burst
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f5d77f', '#d4af37', '#aa820a', '#ffffff']
      });

      // Side cannons
      setTimeout(() => {
        confetti({
          particleCount: 40,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#f5d77f', '#d4af37', '#255951']
        });
        confetti({
          particleCount: 40,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#f5d77f', '#d4af37', '#255951']
        });
      }, 300);
    }

    // Try starting music on user gesture
    playMusic();

    // Fade out envelope and show main invite
    setTimeout(() => {
      envelopeOverlay.classList.add('opened');
      inviteContent.classList.add('visible');
    }, 700);
  }

  if (waxSeal) {
    waxSeal.addEventListener('click', openInvitation);
  }
  if (envelope) {
    envelope.addEventListener('click', openInvitation);
  }

  // -------------------------------------------------------------
  // 2. Audio / Background Music Toggle
  // -------------------------------------------------------------
  function playMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.5;
    bgMusic.play().then(() => {
      isPlaying = true;
      musicDisc.classList.add('playing');
      musicLabel.textContent = 'Music: On';
    }).catch(err => {
      console.log('Audio autoplay prevented:', err);
    });
  }

  function pauseMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    isPlaying = false;
    musicDisc.classList.remove('playing');
    musicLabel.textContent = 'Music: Off';
  }

  if (audioControl) {
    audioControl.addEventListener('click', () => {
      if (isPlaying) {
        pauseMusic();
      } else {
        playMusic();
      }
    });
  }

  // -------------------------------------------------------------
  // 3. Live Countdown Timer (Target: Dec 12, 2026, 17:00 IST)
  // -------------------------------------------------------------
  const weddingDate = new Date('2026-12-12T17:00:00+05:30').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('mins').textContent = '00';
      document.getElementById('secs').textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('mins').textContent = String(minutes).padStart(2, '0');
    document.getElementById('secs').textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // -------------------------------------------------------------
  // 4. RSVP via WhatsApp
  // -------------------------------------------------------------
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const guestName = document.getElementById('guestName').value.trim();
      const attendance = document.querySelector('input[name="attendance"]:checked').value;
      const guestCount = document.getElementById('guestCount').value;
      const wishes = document.getElementById('wishes').value.trim();

      // Format clean message
      let message = `💍 *Wedding RSVP for Aarav & Ananya* 💍\n\n`;
      message += `👤 *Name:* ${guestName}\n`;
      message += `💌 *Response:* ${attendance}\n`;
      if (attendance.includes('Accepts')) {
        message += `👥 *Number of Guests:* ${guestCount}\n`;
      }
      if (wishes) {
        message += `✨ *Message:* "${wishes}"\n`;
      }
      message += `\n_Sent via Interactive Wedding Invitation_`;

      // Open WhatsApp (use couple's phone number or generic share)
      // Replace with desired host contact number:
      const hostPhone = "919876543210"; 
      const whatsappUrl = `https://wa.me/${hostPhone}?text=${encodeURIComponent(message)}`;
      
      window.open(whatsappUrl, '_blank');
    });
  }

  // -------------------------------------------------------------
  // 5. Add to Calendar
  // -------------------------------------------------------------
  if (calendarBtn) {
    calendarBtn.addEventListener('click', () => {
      // Google Calendar Event Link
      const title = encodeURIComponent("Aarav & Ananya's Royal Wedding Celebrations");
      const details = encodeURIComponent("Celebrations at The Leela Palace Udaipur. We look forward to celebrating with you!");
      const location = encodeURIComponent("The Leela Palace Udaipur, Rajasthan, India");
      const dates = "20261211T093000Z/20261213T043000Z";

      const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
      window.open(googleCalUrl, '_blank');
    });
  }

});
