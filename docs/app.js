/* ==========================================================================
   Happy New Year, My Love — Interactive Love Experience Engine
   - Canvas fireworks (with heart-shaped bursts), floating petals & click sparks
   - Web Audio API soft music-box melody
   - Wax-seal opening envelope
   - Live IST New Year 2027 countdown + 10-day love ticker
   - Verbatim English & Tenglish love letter (Full + Chapter reader)
   - All 5 photos gallery, favorites, slideshow & lightbox
   - Interactive flip promise cards
   - Virtual midnight hug bridge animation
   - Keepsake wish card with localStorage save + PNG export
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Exact Verbatim Love Letter Paragraphs ---------- */
  const LETTER_PARAGRAPHS = [
    "10 days ago, you accepted my love, and from that moment, my life became a little more beautiful. ❤️ I don't know how to explain the happiness I feel, but one thing I know is that you have become a very special part of my life. Maybe we are miles apart, but my heart feels closer to you every single day. 🫂💗",
    "Ee 10 days lo ne nuvvu naaku entha special oo ardham ayyindhi. Ninnu choodalekapovachu, nee pakkana kurcholekapovachu, nee cheyyi pattukoni nadavalekapovachu… kaani prathi roju nee gurinche alochisthunna. Distance mana madhya undochu, kaani mana madhya unna love ni e distance kuda thagginchaledu. ❤️🥺",
    "This New Year is going to be very special for me because, for the first time, I have someone whom I can call MY LOVE. ❤️ I may not be able to celebrate beside you, hug you at midnight, or wish you while looking into your eyes, but trust me, my heart will be celebrating with you. 🥰",
    "Naa life lo nuvvu vachina tharvatha New Year ante just oka new beginning kaadhu… it's the beginning of a beautiful love story. Ee kottha samvatsaram lo manam inka ekkuva memories create cheskovali, misunderstandings lekunda okarinokaram ardham cheskovali, enni problems vachina kalisi face cheyyali.",
  ];

  const CHAPTERS = [
    {
      heading: 'Ten Days That Changed Everything',
      photo: 'images/photo-1.jpg',
      alt: 'Close-up smile in deep burgundy top with bow clips',
      text: LETTER_PARAGRAPHS[0],
    },
    {
      heading: 'Close To You Across Every Mile',
      photo: 'images/photo-4.jpg',
      alt: 'Sweet candid photo with ice cream and world map behind',
      text: LETTER_PARAGRAPHS[1],
    },
    {
      heading: 'My First New Year Calling You My Love',
      photo: 'images/photo-2.jpg',
      alt: 'Sparkly mirror celebration selfie',
      text: LETTER_PARAGRAPHS[2],
    },
    {
      heading: 'The Beginning of Our Love Story',
      photo: 'images/photo-3.jpg',
      alt: 'Gentle warm portrait with a tiny bindi',
      text: LETTER_PARAGRAPHS[3],
    },
  ];

  const GALLERY_PHOTOS = [
    {
      id: 'photo-1',
      src: 'images/photo-1.jpg',
      alt: 'Warm portrait in burgundy top with ribbon bow hair clips',
      label: 'Moment 01',
      caption: 'The smile that made my days a little brighter',
      square: false,
      tilt: '-2.2deg',
    },
    {
      id: 'photo-4',
      src: 'images/photo-4.jpg',
      alt: 'Candid ice cream moment in front of a world map',
      label: 'Moment 02',
      caption: 'Even across a world map, my heart travels to you',
      square: true,
      tilt: '1.8deg',
    },
    {
      id: 'photo-3',
      src: 'images/photo-3.jpg',
      alt: 'Graceful portrait wearing dark tee and small bindi',
      label: 'Moment 03',
      caption: 'Simple, graceful, and impossibly special',
      square: false,
      tilt: '-1.5deg',
    },
    {
      id: 'photo-2',
      src: 'images/photo-2.jpg',
      alt: 'Mirror selfie in sparkly dress with heart sticker',
      label: 'Moment 04',
      caption: 'My favorite star for this New Year’s Eve',
      square: false,
      tilt: '-2deg',
    },
    {
      id: 'photo-5',
      src: 'images/photo-5.jpg',
      alt: 'Happy mirror photo shopping with a friend',
      label: 'Moment 05',
      caption: 'May your days always be filled with laughter & joy',
      square: false,
      tilt: '2deg',
    },
  ];

  const HUG_MESSAGES = [
    'Hug delivered right to your heart — Happy New Year, My Love! 🫂',
    'Distance is just numbers; my heart sits right beside yours. ❤️',
    'Counting the days until I can hold your hand for real. 🥺💗',
    'Every mile fades away the moment I think of your smile. 🥰',
  ];

  const MOODS = [
    { id: 'starry-rose', label: 'Rose' },
    { id: 'candlelit', label: 'Gold' },
    { id: 'midnight-bloom', label: 'Wine' },
  ];

  const STORAGE_KEYS = {
    favs: 'ny_love_favorites_v1',
    letterHearts: 'ny_love_letter_hearts_v1',
    hugs: 'ny_love_hugs_v1',
    promises: 'ny_love_promises_v1',
    wish: 'ny_love_wish_v1',
  };

  /* ---------- Safe LocalStorage Helpers ---------- */
  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStore(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore quota / privacy errors */
    }
  }

  /* ---------- Toast Feedback ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  /* ---------- Gentle Web Audio API Music-Box Melody ---------- */
  class RomanticMusicBox {
    constructor() {
      this.ctx = null;
      this.timer = null;
      this.playing = false;
      this.step = 0;
      // Tender Fmaj7 -> Dm7 -> Bbmaj7 -> C6 arpeggio in Hz
      this.notes = [
        349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
        293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
        233.08, 293.66, 349.23, 440.0, 349.23, 293.66,
        261.63, 329.63, 392.0, 440.0, 523.25, 392.0,
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playNote(freq) {
      const ctx = this.ctx;
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const hGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

      hGain.gain.setValueAtTime(0.0001, now);
      hGain.gain.exponentialRampToValueAtTime(0.014, now + 0.025);
      hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

      osc.connect(gain);
      harmonic.connect(hGain);
      hGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 1.9);
      harmonic.stop(now + 0.85);
    }

    start() {
      if (this.playing) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.playing = true;
      this.tick();
      this.timer = setInterval(() => this.tick(), 620);
      this.updateUI();
    }

    tick() {
      if (!this.playing) return;
      const freq = this.notes[this.step % this.notes.length];
      this.playNote(freq);
      this.step += 1;
    }

    stop() {
      this.playing = false;
      clearInterval(this.timer);
      this.timer = null;
      this.updateUI();
    }

    toggle() {
      if (this.playing) {
        this.stop();
      } else {
        this.start();
      }
    }

    updateUI() {
      const btn = document.getElementById('music-toggle-btn');
      const label = document.getElementById('music-label');
      if (btn) btn.setAttribute('aria-pressed', String(this.playing));
      if (label) label.textContent = this.playing ? 'Playing' : 'Music';
    }
  }

  const musicBox = new RomanticMusicBox();

  /* ---------- Full-Screen Canvas Effects (Fireworks, Hearts, Petals) ---------- */
  const canvas = document.getElementById('effects-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let effectsEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rockets = [];
  const sparks = [];
  const floatingParticles = [];
  let lastAutoLaunch = 0;

  const FIREWORK_PALETTES = [
    ['#f2c89b', '#fce8cd', '#e5a46c'], // Champagne Gold
    ['#f0a3b0', '#ffd6de', '#d96c82'], // Blush Rose
    ['#e85a77', '#ffb5c3', '#f2c89b'], // Crimson & Gold
  ];

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedPetals() {
    floatingParticles.length = 0;
    const count = Math.min(28, Math.max(14, Math.floor(width / 50)));
    for (let i = 0; i < count; i++) {
      floatingParticles.push(createFloatingParticle(true));
    }
  }

  function createFloatingParticle(randomY = false) {
    const types = ['petal', 'spark', 'heart'];
    const roll = Math.random();
    const type = roll < 0.48 ? types[0] : roll < 0.8 ? types[1] : types[2];
    return {
      type,
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20,
      size: type === 'petal' ? 5 + Math.random() * 6 : type === 'heart' ? 6 + Math.random() * 7 : 1.5 + Math.random() * 2.2,
      vy: 0.25 + Math.random() * 0.55,
      vx: -0.25 + Math.random() * 0.5,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.015,
      angle: Math.random() * Math.PI * 2,
      spin: -0.012 + Math.random() * 0.024,
      alpha: 0.2 + Math.random() * 0.42,
      color: Math.random() < 0.5 ? '#f0a3b0' : '#f2c89b',
    };
  }

  function drawHeartPath(c, size) {
    c.beginPath();
    c.moveTo(0, size * 0.35);
    c.bezierCurveTo(size * 0.55, -size * 0.3, size * 1.15, size * 0.32, 0, size);
    c.bezierCurveTo(-size * 1.15, size * 0.32, -size * 0.55, -size * 0.3, 0, size * 0.35);
    c.closePath();
  }

  function launchRocket(targetX, targetY, isHeart = Math.random() < 0.32) {
    const startX = targetX !== undefined ? targetX : width * (0.14 + Math.random() * 0.72);
    const destY = targetY !== undefined ? targetY : height * (0.14 + Math.random() * 0.34);
    const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    rockets.push({
      x: startX,
      y: height + 10,
      targetY: destY,
      vy: -(6.8 + Math.random() * 2.6),
      color: palette[0],
      palette,
      isHeart,
    });
  }

  function explodeFirework(x, y, palette, isHeart) {
    if (isHeart) {
      const total = 44;
      for (let i = 0; i < total; i++) {
        const t = (Math.PI * 2 * i) / total;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const scale = 0.22 + Math.random() * 0.05;
        sparks.push({
          x,
          y,
          vx: hx * scale,
          vy: hy * scale,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.008,
          size: 2.2 + Math.random() * 1.6,
          color: palette[i % palette.length],
          gravity: 0.032,
          isHeartTiny: false,
        });
      }
      return;
    }

    const total = 48;
    for (let i = 0; i < total; i++) {
      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.14;
      const speed = 1.6 + Math.random() * 3.8;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.01,
        size: 1.8 + Math.random() * 1.8,
        color: palette[i % palette.length],
        gravity: 0.048,
        isHeartTiny: false,
      });
    }
  }

  function burstClickHearts(x, y, count = 14) {
    const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.1 + Math.random() * 2.9;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        alpha: 1,
        decay: 0.016 + Math.random() * 0.012,
        size: i % 3 === 0 ? 6 + Math.random() * 4 : 2 + Math.random() * 1.6,
        color: palette[i % palette.length],
        gravity: 0.04,
        isHeartTiny: i % 3 === 0,
      });
    }
  }

  function launchSalvo(count = 4) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const tx = width * (0.16 + (i / Math.max(count - 1, 1)) * 0.68);
        const ty = height * (0.14 + Math.random() * 0.25);
        launchRocket(tx, ty, i % 2 === 1);
      }, i * 240);
    }
  }

  function animateEffects(timestamp) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    if (effectsEnabled) {
      // Gentle occasional fireworks in background
      if (timestamp - lastAutoLaunch > 4200 && rockets.length < 2) {
        lastAutoLaunch = timestamp;
        launchRocket(undefined, undefined, Math.random() < 0.35);
      }

      // Draw floating petals / hearts / gold dust
      for (let i = 0; i < floatingParticles.length; i++) {
        const p = floatingParticles[i];
        p.sway += p.swaySpeed;
        p.x += p.vx + Math.sin(p.sway) * 0.38;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 24) {
          floatingParticles[i] = createFloatingParticle(false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.type === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'heart') {
          drawHeartPath(ctx, p.size);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      r.vy *= 0.992;

      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      // soft trail
      const trail = ctx.createLinearGradient(r.x, r.y, r.x, r.y + 34);
      trail.addColorStop(0, r.color);
      trail.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = trail;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x, r.y + 34);
      ctx.stroke();
      ctx.restore();

      if (r.y <= r.targetY || r.vy > -1.2) {
        explodeFirework(r.x, r.y, r.palette, r.isHeart);
        rockets.splice(i, 1);
      }
    }

    // Sparks & click hearts
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += s.gravity;
      s.vx *= 0.985;
      s.alpha -= s.decay;

      if (s.alpha <= 0.02) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, s.alpha);
      ctx.fillStyle = s.color;
      ctx.translate(s.x, s.y);
      if (s.isHeartTiny) {
        drawHeartPath(ctx, s.size);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(animateEffects);
  }

  resizeCanvas();
  seedPetals();
  window.addEventListener('resize', () => {
    resizeCanvas();
    seedPetals();
  });
  requestAnimationFrame(animateEffects);

  // Tap/click anywhere for delicate heart sparks (ignore interactive form controls)
  document.addEventListener('click', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (['input', 'textarea'].includes(tag)) return;
    burstClickHearts(e.clientX, e.clientY, 10);
  });

  document.addEventListener('dblclick', (e) => {
    if ((e.target.tagName || '').toLowerCase() === 'textarea') return;
    explodeFirework(e.clientX, e.clientY, FIREWORK_PALETTES[1], true);
  });

  /* ---------- Envelope Curtain ---------- */
  const envelopeOverlay = document.getElementById('envelope-overlay');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');
  const startMusicCheckbox = document.getElementById('start-music-checkbox');
  const replayEnvelopeBtn = document.getElementById('replay-envelope-btn');

  function openEnvelope() {
    if (!envelopeOverlay || !openEnvelopeBtn) return;
    openEnvelopeBtn.classList.add('is-opening');

    if (startMusicCheckbox && startMusicCheckbox.checked) {
      musicBox.start();
    }

    const rect = openEnvelopeBtn.getBoundingClientRect();
    burstClickHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    launchSalvo(3);

    setTimeout(() => {
      envelopeOverlay.classList.add('is-hidden');
      document.body.classList.remove('envelope-locked');
      triggerVisibleReveals();
    }, 820);
  }

  function replayEnvelope() {
    if (!envelopeOverlay || !openEnvelopeBtn) return;
    openEnvelopeBtn.classList.remove('is-opening');
    envelopeOverlay.classList.remove('is-hidden');
    document.body.classList.add('envelope-locked');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (openEnvelopeBtn) openEnvelopeBtn.addEventListener('click', openEnvelope);
  if (replayEnvelopeBtn) replayEnvelopeBtn.addEventListener('click', replayEnvelope);

  /* ---------- Header Scroll State ---------- */
  const header = document.getElementById('site-header');
  window.addEventListener(
    'scroll',
    () => {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 40);
    },
    { passive: true }
  );

  /* ---------- Scroll Reveal Observer ---------- */
  function triggerVisibleReveals() {
    document.querySelectorAll('.reveal-item').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll('.reveal-item').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal-item').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Live New Year 2027 Countdown & Days Together ---------- */
  const NEW_YEAR_TARGET = new Date('2027-01-01T00:00:00+05:30').getTime();
  // Accepted 10 days ago relative to Dec 25, 2026
  const LOVE_START = new Date('2026-12-15T00:00:00+05:30').getTime();
  let midnightTriggered = false;

  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const cdLabel = document.getElementById('countdown-label');
  const daysTogetherEl = document.getElementById('days-together');

  function pad(num) {
    return String(Math.max(0, Math.floor(num))).padStart(2, '0');
  }

  function updateCountdowns() {
    const now = Date.now();
    const diff = NEW_YEAR_TARGET - now;

    if (diff <= 0) {
      if (cdDays) cdDays.textContent = '00';
      if (cdHours) cdHours.textContent = '00';
      if (cdMinutes) cdMinutes.textContent = '00';
      if (cdSeconds) cdSeconds.textContent = '00';
      if (cdLabel) cdLabel.textContent = 'Happy New Year 2027, My Love!';
      if (!midnightTriggered && !document.body.classList.contains('envelope-locked')) {
        midnightTriggered = true;
        openCelebration();
      }
    } else {
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      if (cdDays) cdDays.textContent = pad(days);
      if (cdHours) cdHours.textContent = pad(hours);
      if (cdMinutes) cdMinutes.textContent = pad(mins);
      if (cdSeconds) cdSeconds.textContent = pad(secs);
    }

    const loveDiff = Math.max(0, now - LOVE_START);
    const loveDays = Math.max(10, Math.floor(loveDiff / 86400000));
    if (daysTogetherEl) {
      daysTogetherEl.textContent = `${loveDays} days`;
    }
  }

  updateCountdowns();
  setInterval(updateCountdowns, 1000);

  /* ---------- Love Letter Modes, Heart React & Copy ---------- */
  const modeFullBtn = document.getElementById('mode-full-btn');
  const modeChaptersBtn = document.getElementById('mode-chapters-btn');
  const fullView = document.getElementById('letter-full-view');
  const chaptersView = document.getElementById('letter-chapters-view');

  const chapterImg = document.getElementById('chapter-img');
  const chapterNum = document.getElementById('chapter-num');
  const chapterHeading = document.getElementById('chapter-heading');
  const chapterText = document.getElementById('chapter-text');
  const chapterPrevBtn = document.getElementById('chapter-prev-btn');
  const chapterNextBtn = document.getElementById('chapter-next-btn');
  const chapterDots = document.getElementById('chapter-dots');
  let activeChapter = 0;

  function renderChapter(index) {
    activeChapter = Math.max(0, Math.min(CHAPTERS.length - 1, index));
    const item = CHAPTERS[activeChapter];
    if (chapterImg) {
      chapterImg.style.opacity = '0';
      setTimeout(() => {
        chapterImg.src = item.photo;
        chapterImg.alt = item.alt;
        chapterImg.style.objectPosition = item.photo.includes('photo-4') ? 'center 22%' : 'top center';
        chapterImg.style.opacity = '1';
      }, 150);
    }
    if (chapterNum) chapterNum.textContent = `Chapter ${activeChapter + 1} of ${CHAPTERS.length}`;
    if (chapterHeading) chapterHeading.textContent = item.heading;
    if (chapterText) chapterText.textContent = item.text;
    if (chapterPrevBtn) chapterPrevBtn.disabled = activeChapter === 0;
    if (chapterNextBtn) {
      chapterNextBtn.textContent = activeChapter === CHAPTERS.length - 1 ? 'Read Full Letter' : 'Next';
    }
    if (chapterDots) {
      chapterDots.querySelectorAll('.chapter-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === activeChapter);
      });
    }
  }

  if (chapterDots) {
    CHAPTERS.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `chapter-dot${idx === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to chapter ${idx + 1}`);
      dot.addEventListener('click', () => renderChapter(idx));
      chapterDots.appendChild(dot);
    });
  }
  renderChapter(0);

  function switchLetterMode(mode) {
    const isFull = mode === 'full';
    if (fullView) fullView.hidden = !isFull;
    if (chaptersView) chaptersView.hidden = isFull;
    if (modeFullBtn) {
      modeFullBtn.classList.toggle('active', isFull);
      modeFullBtn.setAttribute('aria-selected', String(isFull));
    }
    if (modeChaptersBtn) {
      modeChaptersBtn.classList.toggle('active', !isFull);
      modeChaptersBtn.setAttribute('aria-selected', String(!isFull));
    }
  }

  if (modeFullBtn) modeFullBtn.addEventListener('click', () => switchLetterMode('full'));
  if (modeChaptersBtn) modeChaptersBtn.addEventListener('click', () => switchLetterMode('chapters'));
  if (chapterPrevBtn) chapterPrevBtn.addEventListener('click', () => renderChapter(activeChapter - 1));
  if (chapterNextBtn) {
    chapterNextBtn.addEventListener('click', () => {
      if (activeChapter >= CHAPTERS.length - 1) {
        switchLetterMode('full');
      } else {
        renderChapter(activeChapter + 1);
      }
    });
  }

  // Letter Heart React
  let letterHeartCount = Number(readStore(STORAGE_KEYS.letterHearts, 0)) || 0;
  const heartBtn = document.getElementById('heart-letter-btn');
  const heartCountEl = document.getElementById('letter-heart-count');
  if (heartCountEl) heartCountEl.textContent = String(letterHeartCount);

  if (heartBtn) {
    heartBtn.addEventListener('click', () => {
      letterHeartCount += 1;
      writeStore(STORAGE_KEYS.letterHearts, letterHeartCount);
      if (heartCountEl) heartCountEl.textContent = String(letterHeartCount);
      const rect = heartBtn.getBoundingClientRect();
      burstClickHearts(rect.left + rect.width / 2, rect.top, 20);
      showToast('Heart sent with love ❤️');
    });
  }

  // Copy Letter
  const copyLetterBtn = document.getElementById('copy-letter-btn');
  const copyLetterLabel = document.getElementById('copy-letter-label');
  if (copyLetterBtn) {
    copyLetterBtn.addEventListener('click', async () => {
      const fullText = LETTER_PARAGRAPHS.join('\n\n');
      try {
        await navigator.clipboard.writeText(fullText);
        if (copyLetterLabel) copyLetterLabel.textContent = 'Copied!';
        showToast('Love letter copied to clipboard');
        setTimeout(() => {
          if (copyLetterLabel) copyLetterLabel.textContent = 'Copy Letter';
        }, 2000);
      } catch {
        showToast('Could not copy automatically — please select text');
      }
    });
  }

  /* ---------- Moments Gallery (All 5 Photos) + Lightbox + Slideshow ---------- */
  const galleryEl = document.getElementById('editorial-gallery');
  const favSummaryEl = document.getElementById('fav-summary');
  const slideshowBtn = document.getElementById('slideshow-toggle-btn');
  const slideshowLabel = document.getElementById('slideshow-label');

  let favorites = new Set(readStore(STORAGE_KEYS.favs, []));
  let lightboxIndex = 0;
  let slideshowTimer = null;
  let highlightedIdx = -1;

  function updateFavSummary() {
    if (favSummaryEl) {
      favSummaryEl.textContent =
        favorites.size === 1 ? '1 favorite saved' : `${favorites.size} favorites saved`;
    }
  }

  function toggleFavorite(photoId, btnEl) {
    if (favorites.has(photoId)) {
      favorites.delete(photoId);
    } else {
      favorites.add(photoId);
      showToast('Added to favorites ❤️');
    }
    writeStore(STORAGE_KEYS.favs, Array.from(favorites));
    if (btnEl) {
      const isFav = favorites.has(photoId);
      btnEl.classList.toggle('is-fav', isFav);
      btnEl.textContent = isFav ? '♥' : '♡';
      btnEl.setAttribute('aria-pressed', String(isFav));
    }
    // Sync card button & lightbox button
    syncAllFavoriteButtons();
    updateFavSummary();
  }

  function syncAllFavoriteButtons() {
    if (galleryEl) {
      galleryEl.querySelectorAll('.gallery-fav-btn').forEach((btn) => {
        const id = btn.dataset.photoId;
        const isFav = favorites.has(id);
        btn.classList.toggle('is-fav', isFav);
        btn.textContent = isFav ? '♥' : '♡';
        btn.setAttribute('aria-pressed', String(isFav));
      });
    }
    const lbHeart = document.getElementById('lightbox-fav-heart');
    const lbLabel = document.getElementById('lightbox-fav-label');
    const current = GALLERY_PHOTOS[lightboxIndex];
    if (current && lbHeart && lbLabel) {
      const isFav = favorites.has(current.id);
      lbHeart.textContent = isFav ? '♥' : '♡';
      lbLabel.textContent = isFav ? 'Favorited' : 'Favorite';
    }
  }

  function renderGallery() {
    if (!galleryEl) return;
    galleryEl.innerHTML = '';
    GALLERY_PHOTOS.forEach((photo, idx) => {
      const fig = document.createElement('figure');
      fig.className = 'gallery-card';
      fig.style.setProperty('--tilt', photo.tilt);
      fig.dataset.idx = String(idx);

      const media = document.createElement('div');
      media.className = `gallery-media${photo.square ? ' square-crop' : ''}`;

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt;
      img.loading = 'eager';

      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = `gallery-fav-btn${favorites.has(photo.id) ? ' is-fav' : ''}`;
      favBtn.dataset.photoId = photo.id;
      favBtn.setAttribute('aria-label', `Favorite ${photo.label}`);
      favBtn.setAttribute('aria-pressed', String(favorites.has(photo.id)));
      favBtn.textContent = favorites.has(photo.id) ? '♥' : '♡';
      favBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(photo.id, favBtn);
      });

      media.appendChild(img);
      media.appendChild(favBtn);

      const capWrap = document.createElement('figcaption');
      capWrap.className = 'gallery-caption-wrap';
      const label = document.createElement('p');
      label.className = 'gallery-index';
      label.textContent = photo.label;
      const cap = document.createElement('p');
      cap.className = 'gallery-caption';
      cap.textContent = photo.caption;
      capWrap.appendChild(label);
      capWrap.appendChild(cap);

      fig.appendChild(media);
      fig.appendChild(capWrap);
      fig.addEventListener('click', () => openLightbox(idx));
      galleryEl.appendChild(fig);
    });
    updateFavSummary();
  }

  renderGallery();

  /* Lightbox */
  const lbModal = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lightbox-img');
  const lbIdx = document.getElementById('lightbox-index');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCloseBtn = document.getElementById('lightbox-close-btn');
  const lbPrevBtn = document.getElementById('lightbox-prev-btn');
  const lbNextBtn = document.getElementById('lightbox-next-btn');
  const lbFavBtn = document.getElementById('lightbox-fav-btn');

  function updateLightbox() {
    const p = GALLERY_PHOTOS[lightboxIndex];
    if (!p || !lbImg) return;
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    if (lbIdx) lbIdx.textContent = `${lightboxIndex + 1} / ${GALLERY_PHOTOS.length}`;
    if (lbCaption) lbCaption.textContent = p.caption;
    syncAllFavoriteButtons();
  }

  function openLightbox(idx) {
    lightboxIndex = idx;
    updateLightbox();
    if (lbModal) lbModal.hidden = false;
  }

  function closeLightbox() {
    if (lbModal) lbModal.hidden = true;
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    updateLightbox();
  }

  if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);
  if (lbPrevBtn) lbPrevBtn.addEventListener('click', () => stepLightbox(-1));
  if (lbNextBtn) lbNextBtn.addEventListener('click', () => stepLightbox(1));
  if (lbFavBtn) {
    lbFavBtn.addEventListener('click', () => {
      const p = GALLERY_PHOTOS[lightboxIndex];
      if (p) toggleFavorite(p.id, null);
    });
  }
  if (lbModal) {
    lbModal.addEventListener('click', (e) => {
      if (e.target === lbModal) closeLightbox();
    });
  }

  // Slideshow toggle
  function stopSlideshow() {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
    highlightedIdx = -1;
    if (slideshowLabel) slideshowLabel.textContent = 'Play Slideshow';
    if (galleryEl) {
      galleryEl.querySelectorAll('.gallery-card').forEach((c) => c.classList.remove('is-highlighted'));
    }
  }

  if (slideshowBtn) {
    slideshowBtn.addEventListener('click', () => {
      if (slideshowTimer) {
        stopSlideshow();
        return;
      }
      if (slideshowLabel) slideshowLabel.textContent = 'Pause Slideshow';
      const advance = () => {
        highlightedIdx = (highlightedIdx + 1) % GALLERY_PHOTOS.length;
        if (!galleryEl) return;
        const cards = galleryEl.querySelectorAll('.gallery-card');
        cards.forEach((c, i) => c.classList.toggle('is-highlighted', i === highlightedIdx));
        if (!lbModal.hidden) {
          lightboxIndex = highlightedIdx;
          updateLightbox();
        }
      };
      advance();
      slideshowTimer = setInterval(advance, 2800);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lbModal && !lbModal.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    } else if (celebrationModal && !celebrationModal.hidden && e.key === 'Escape') {
      closeCelebration();
    }
  });

  /* ---------- Interactive Four Promises ---------- */
  let unsealedPromises = new Set(readStore(STORAGE_KEYS.promises, []));
  const promiseCards = document.querySelectorAll('.promise-card');
  const progressFill = document.getElementById('promise-progress-fill');
  const progressLabel = document.getElementById('promise-progress-label');

  function updatePromiseProgress() {
    const count = unsealedPromises.size;
    if (progressFill) progressFill.style.width = `${(count / 4) * 100}%`;
    if (progressLabel) {
      progressLabel.textContent =
        count === 4
          ? 'All 4 promises unsealed — Forever starts now ❤️'
          : `${count} of 4 promises unsealed`;
    }
  }

  promiseCards.forEach((card) => {
    const idx = card.dataset.promiseIndex;
    if (unsealedPromises.has(idx)) {
      card.classList.add('is-unsealed');
    }
    card.addEventListener('click', () => {
      const wasUnsealed = card.classList.contains('is-unsealed');
      card.classList.toggle('is-unsealed');
      if (card.classList.contains('is-unsealed')) {
        unsealedPromises.add(idx);
        const rect = card.getBoundingClientRect();
        burstClickHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
        if (!wasUnsealed && unsealedPromises.size === 4) {
          launchSalvo(4);
          showToast('All 4 promises unlocked for our New Year! ❤️');
        }
      } else {
        unsealedPromises.delete(idx);
      }
      writeStore(STORAGE_KEYS.promises, Array.from(unsealedPromises));
      updatePromiseProgress();
    });
  });
  updatePromiseProgress();

  /* ---------- Virtual Midnight Hug Bridge ---------- */
  let hugCount = Number(readStore(STORAGE_KEYS.hugs, 0)) || 0;
  let hugAnimFrame = null;
  const sendHugBtn = document.getElementById('send-hug-btn');
  const hugCounterEl = document.getElementById('hug-counter');
  const hugMessageEl = document.getElementById('hug-message');
  const hugPath = document.getElementById('hug-path');
  const hugSpark = document.getElementById('hug-spark');

  function updateHugCounter() {
    if (hugCounterEl) {
      hugCounterEl.textContent = hugCount === 1 ? '1 hug sent' : `${hugCount} hugs sent`;
    }
  }
  updateHugCounter();

  if (sendHugBtn && hugPath && hugSpark) {
    sendHugBtn.addEventListener('click', () => {
      hugCount += 1;
      writeStore(STORAGE_KEYS.hugs, hugCount);
      updateHugCounter();

      const totalLen = hugPath.getTotalLength();
      const duration = 950;
      const startTime = performance.now();
      hugSpark.setAttribute('opacity', '1');
      if (hugAnimFrame) cancelAnimationFrame(hugAnimFrame);

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        // smooth easeInOutCubic
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const pt = hugPath.getPointAtLength(totalLen * eased);
        hugSpark.setAttribute('cx', String(pt.x));
        hugSpark.setAttribute('cy', String(pt.y));

        if (t < 1) {
          hugAnimFrame = requestAnimationFrame(step);
        } else {
          hugSpark.setAttribute('opacity', '0');
          const msg = HUG_MESSAGES[(hugCount - 1) % HUG_MESSAGES.length];
          if (hugMessageEl) hugMessageEl.textContent = msg;
          const rect = hugPath.getBoundingClientRect();
          burstClickHearts(rect.right - 20, rect.bottom - 18, 18);
        }
      };
      hugAnimFrame = requestAnimationFrame(step);
    });
  }

  /* ---------- Write a Wish Back + PNG Keepsake Download ---------- */
  const wishForm = document.getElementById('wish-form');
  const wishInput = document.getElementById('wish-input');
  const wishCharCount = document.getElementById('wish-char-count');
  const emojiChips = document.querySelectorAll('.emoji-chip');
  const downloadWishBtn = document.getElementById('download-wish-btn');
  const savedWishPreview = document.getElementById('saved-wish-preview');
  const savedWishEmoji = document.getElementById('saved-wish-emoji');
  const savedWishTime = document.getElementById('saved-wish-time');
  const savedWishText = document.getElementById('saved-wish-text');
  const copyWishBtn = document.getElementById('copy-wish-btn');

  let selectedEmoji = '❤️';
  let savedWish = readStore(STORAGE_KEYS.wish, null);

  function renderSavedWish() {
    if (!savedWish || !savedWishPreview) return;
    savedWishPreview.hidden = false;
    if (savedWishEmoji) savedWishEmoji.textContent = savedWish.emoji || '❤️';
    if (savedWishTime) savedWishTime.textContent = `Saved ${savedWish.time}`;
    if (savedWishText) savedWishText.textContent = savedWish.text;
  }
  renderSavedWish();

  if (wishInput && wishCharCount) {
    wishInput.addEventListener('input', () => {
      wishCharCount.textContent = `${wishInput.value.length} / 420`;
    });
  }

  emojiChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      emojiChips.forEach((c) => {
        c.classList.remove('active');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      selectedEmoji = chip.dataset.emoji || '❤️';
    });
  });

  if (wishForm && wishInput) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = wishInput.value.trim();
      if (!text) {
        showToast('Write a sweet wish first 💗');
        wishInput.focus();
        return;
      }
      const timeStr = new Date().toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      });
      savedWish = { text, emoji: selectedEmoji, time: timeStr };
      writeStore(STORAGE_KEYS.wish, savedWish);
      renderSavedWish();
      const rect = wishForm.getBoundingClientRect();
      burstClickHearts(rect.left + rect.width / 2, rect.bottom - 30, 18);
      showToast('Keepsake wish saved locally ✨');
    });
  }

  if (copyWishBtn) {
    copyWishBtn.addEventListener('click', async () => {
      if (!savedWish) return;
      try {
        await navigator.clipboard.writeText(`${savedWish.emoji} ${savedWish.text}`);
        showToast('Your wish is copied — send it to me! ❤️');
      } catch {
        showToast('Please select and copy your note');
      }
    });
  }

  if (downloadWishBtn) {
    downloadWishBtn.addEventListener('click', () => {
      const noteText =
        (wishInput && wishInput.value.trim()) ||
        (savedWish && savedWish.text) ||
        'Happy New Year 2027, My Love — here is to a lifetime of memories together.';
      const emoji = (savedWish && savedWish.emoji) || selectedEmoji;
      exportKeepsakePNG(noteText, emoji);
    });
  }

  function exportKeepsakePNG(text, emoji) {
    const c = document.createElement('canvas');
    const W = 1080;
    const H = 1350;
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');

    // Warm wine velvet outer border
    const bgGrad = g.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#2a0e18');
    bgGrad.addColorStop(1, '#14060b');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, W, H);

    // Cream parchment card
    g.fillStyle = '#fcf3ea';
    const padX = 76;
    const padY = 96;
    g.fillRect(padX, padY, W - padX * 2, H - padY * 2);

    // Delicate inner border
    g.strokeStyle = 'rgba(156, 56, 78, 0.28)';
    g.lineWidth = 3;
    g.strokeRect(padX + 28, padY + 28, W - (padX + 28) * 2, H - (padY + 28) * 2);

    g.textAlign = 'center';
    g.fillStyle = '#9c384e';
    g.font = '600 28px Georgia, serif';
    g.fillText('HAPPY NEW YEAR  •  2027', W / 2, 220);

    g.font = '88px sans-serif';
    g.fillText(emoji, W / 2, 340);

    // Word-wrap note
    g.fillStyle = '#381b21';
    g.font = 'italic 44px Georgia, serif';
    const words = text.split(/\s+/);
    const lines = [];
    let current = '';
    const maxW = W - 260;
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (g.measureText(test).width > maxW && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);

    let y = 470;
    const lineH = 66;
    const startOffset = Math.max(0, (520 - lines.length * lineH) / 2);
    y += startOffset;
    for (const line of lines.slice(0, 9)) {
      g.fillText(line, W / 2, y);
      y += lineH;
    }

    g.fillStyle = '#845861';
    g.font = '400 26px sans-serif';
    g.fillText('10 Days of Love  •  Miles Apart, One Heart', W / 2, H - 210);
    g.fillStyle = '#9c384e';
    g.font = 'italic 32px Georgia, serif';
    g.fillText('With all my heart, forever.', W / 2, H - 156);

    const link = document.createElement('a');
    link.download = 'happy-new-year-2027-keepsake.png';
    link.href = c.toDataURL('image/png');
    link.click();
    showToast('Keepsake card downloaded 💌');
  }

  /* ---------- Midnight Celebration Modal ---------- */
  const celebrationModal = document.getElementById('celebration-modal');
  const previewMidnightBtn = document.getElementById('preview-midnight-btn');
  const celebrateNavBtn = document.getElementById('celebrate-nav-btn');
  const celebrationCloseBtn = document.getElementById('celebration-close-btn');
  const celebrationDoneBtn = document.getElementById('celebration-done-btn');
  const celebrationBurstBtn = document.getElementById('celebration-burst-btn');

  function openCelebration() {
    if (celebrationModal) celebrationModal.hidden = false;
    launchSalvo(6);
    burstClickHearts(width / 2, height / 2, 28);
  }

  function closeCelebration() {
    if (celebrationModal) celebrationModal.hidden = true;
  }

  if (previewMidnightBtn) previewMidnightBtn.addEventListener('click', openCelebration);
  if (celebrateNavBtn) celebrateNavBtn.addEventListener('click', openCelebration);
  if (celebrationCloseBtn) celebrationCloseBtn.addEventListener('click', closeCelebration);
  if (celebrationDoneBtn) celebrationDoneBtn.addEventListener('click', closeCelebration);
  if (celebrationBurstBtn) {
    celebrationBurstBtn.addEventListener('click', () => {
      launchSalvo(5);
      showToast('Happy New Year, My Love! ✨');
    });
  }
  if (celebrationModal) {
    celebrationModal.addEventListener('click', (e) => {
      if (e.target === celebrationModal) closeCelebration();
    });
  }

  /* ---------- Floating Ambient Controls Dock ---------- */
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const fireworkBurstBtn = document.getElementById('firework-burst-btn');
  const footerFireworksBtn = document.getElementById('footer-fireworks-btn');
  const moodToggleBtn = document.getElementById('mood-toggle-btn');
  const moodLabel = document.getElementById('mood-label');
  const motionToggleBtn = document.getElementById('motion-toggle-btn');
  const motionLabel = document.getElementById('motion-label');

  let moodIndex = 0;

  if (musicToggleBtn) musicToggleBtn.addEventListener('click', () => musicBox.toggle());
  if (fireworkBurstBtn) {
    fireworkBurstBtn.addEventListener('click', () => {
      launchSalvo(4);
      showToast('Sparks for my love ✨');
    });
  }
  if (footerFireworksBtn) {
    footerFireworksBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      launchSalvo(5);
    });
  }

  if (moodToggleBtn) {
    moodToggleBtn.addEventListener('click', () => {
      moodIndex = (moodIndex + 1) % MOODS.length;
      const m = MOODS[moodIndex];
      document.body.setAttribute('data-mood', m.id);
      if (moodLabel) moodLabel.textContent = m.label;
      showToast(`Atmosphere: ${m.label}`);
    });
  }

  if (motionToggleBtn) {
    motionToggleBtn.setAttribute('aria-pressed', String(effectsEnabled));
    if (motionLabel) motionLabel.textContent = effectsEnabled ? 'Effects' : 'Paused';
    motionToggleBtn.addEventListener('click', () => {
      effectsEnabled = !effectsEnabled;
      motionToggleBtn.setAttribute('aria-pressed', String(effectsEnabled));
      if (motionLabel) motionLabel.textContent = effectsEnabled ? 'Effects' : 'Paused';
      showToast(effectsEnabled ? 'Effects enabled' : 'Background motion paused');
    });
  }
})();
