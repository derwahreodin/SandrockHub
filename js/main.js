/* ============================================================
   DR. SANDROCK & PARTNER — main.js
   ============================================================ */

'use strict';

/* ── 1. SCROLL REVEAL ── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.animate-on-scroll, .animate-from-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ── 2. STICKY NAV ── */
function initStickyNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── 3. ACTIVE NAV LINKS ── */
function initActiveNav() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = [];

  navLinks.forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    const section = document.getElementById(id);
    if (section) sections.push({ link, section });
  });

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove('active'));
          const match = sections.find((s) => s.section === entry.target);
          if (match) match.link.classList.add('active');
        }
      });
    },
    {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0,
    }
  );

  sections.forEach(({ section }) => observer.observe(section));
}

/* ── 4. MOBILE MENU ── */
function initMobileMenu() {
  const btn = document.getElementById('menu-btn');
  const overlay = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('menu-close');
  const mobileLinks = overlay ? overlay.querySelectorAll('a') : [];

  if (!btn || !overlay) return;

  function openMenu() {
    overlay.classList.add('is-open');
    overlay.removeAttribute('hidden');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu() {
    overlay.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => {
      overlay.setAttribute('hidden', '');
      btn.focus();
    }, 400);
  }

  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    if (isOpen) { closeMenu(); } else { openMenu(); }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  mobileLinks.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });

  overlay.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = overlay.querySelectorAll(
      'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* ── 5. STAT COUNTERS ── */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1800;
    const startTime = performance.now();
    const isFloat = !Number.isInteger(target);

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.floor(value)) + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = prefix + (isFloat ? target.toFixed(1) : target) + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ── 6. HERO PARALLAX ── */
function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroHours = document.querySelector('.hero-hours-card');
  if (!heroHours) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
          heroHours.style.transform = `translateY(${scrollY * 0.12}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ── 7. STANDORTE TABS ── */
function initStandorteTabs() {
  const tabBtns = document.querySelectorAll('.standorte-tab-btn');
  const panels = document.querySelectorAll('.standorte-panel');
  if (!tabBtns.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach((b) => b.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const panel = document.getElementById('panel-' + target);
      if (panel) panel.classList.add('active');
    });
  });
}

/* ── 8. CONTACT FORM ── */
function initContactForm() {
  const form = document.getElementById('kontakt-form');
  if (!form) return;

  const successBox = document.getElementById('form-success');

  function showError(input, msgId) {
    input.classList.add('error');
    const msg = document.getElementById(msgId);
    if (msg) msg.classList.add('visible');
  }

  function clearError(input, msgId) {
    input.classList.remove('error');
    const msg = document.getElementById(msgId);
    if (msg) msg.classList.remove('visible');
  }

  const nameInput    = form.querySelector('#form-name');
  const emailInput   = form.querySelector('#form-email');
  const messageInput = form.querySelector('#form-message');
  const privacyCheck = form.querySelector('#form-privacy');

  if (nameInput) {
    nameInput.addEventListener('blur', () => {
      if (!nameInput.value.trim()) { showError(nameInput, 'error-name'); }
      else { clearError(nameInput, 'error-name'); }
    });
  }

  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
      if (!valid) { showError(emailInput, 'error-email'); }
      else { clearError(emailInput, 'error-email'); }
    });
  }

  if (messageInput) {
    messageInput.addEventListener('blur', () => {
      if (!messageInput.value.trim()) { showError(messageInput, 'error-message'); }
      else { clearError(messageInput, 'error-message'); }
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (!nameInput || !nameInput.value.trim()) {
      if (nameInput) showError(nameInput, 'error-name');
      valid = false;
    } else { clearError(nameInput, 'error-name'); }

    const emailOk = emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
    if (!emailOk) {
      if (emailInput) showError(emailInput, 'error-email');
      valid = false;
    } else { clearError(emailInput, 'error-email'); }

    if (!messageInput || !messageInput.value.trim()) {
      if (messageInput) showError(messageInput, 'error-message');
      valid = false;
    } else { clearError(messageInput, 'error-message'); }

    if (!privacyCheck || !privacyCheck.checked) {
      valid = false;
      if (privacyCheck) privacyCheck.parentElement.style.color = 'var(--color-accent)';
    } else {
      if (privacyCheck) privacyCheck.parentElement.style.color = '';
    }

    if (!valid) return;

    const name    = nameInput   ? nameInput.value.trim()    : '';
    const email   = emailInput  ? emailInput.value.trim()   : '';
    const phone   = form.querySelector('#form-phone') ? form.querySelector('#form-phone').value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    const subject = encodeURIComponent(`Anfrage über Website – ${name}`);
    const body    = encodeURIComponent(
      `Name: ${name}\nE-Mail: ${email}${phone ? '\nTelefon: ' + phone : ''}\n\nNachricht:\n${message}`
    );

    window.location.href = `mailto:info@sandrockundpartner.de?subject=${subject}&body=${body}`;

    if (successBox) {
      successBox.classList.add('visible');
      form.style.opacity = '0.4';
      form.style.pointerEvents = 'none';
    }
  });
}

/* ── 9. SMOOTH SCROLL ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ── LEISTUNGEN MEDIAPANEL ── */
function initLeistungenMedia() {
  const rows = document.querySelectorAll('.lst-row[data-target]');
  if (!rows.length) return;

  const mediaItems = {};
  document.querySelectorAll('.lst-media[data-media]').forEach(el => {
    mediaItems[el.dataset.media] = el;
  });

  const koroVid = document.querySelector('.lst-koro-vid');
  let koroTimer = null;

  function activate(key) {
    // Alle deaktivieren
    Object.values(mediaItems).forEach(el => {
      el.classList.remove('lst-media--active');
      if (el.tagName === 'VIDEO') { el.pause(); el.currentTime = 0; }
    });

    // Herzkatheterlabor-Video zurücksetzen
    if (koroTimer) { clearTimeout(koroTimer); koroTimer = null; }
    if (koroVid) { koroVid.classList.remove('lst-koro-vid--active'); koroVid.pause(); koroVid.currentTime = 0; }

    const target = mediaItems[key];
    if (!target) return;
    target.classList.add('lst-media--active');

    // Direktes Video abspielen (Pneumologie)
    if (target.tagName === 'VIDEO') target.play();

    // Herzkatheterlabor: erst Standbild (Koro.heic), dann Video nach Verzögerung einblenden
    if (key === 'herzkatheterlabor' && koroVid) {
      koroTimer = setTimeout(() => {
        koroVid.play();
        koroVid.classList.add('lst-koro-vid--active');
      }, 1400);
    }
  }

  rows.forEach(row => {
    row.addEventListener('mouseenter', () => activate(row.dataset.target));
  });

  // Beim Verlassen des gesamten Bereichs → Kardiologie als Standard
  const layout = document.querySelector('.leistungen-layout');
  if (layout) {
    layout.addEventListener('mouseleave', () => activate('kardiologie'));
  }

  // Standard beim Laden
  activate('kardiologie');
}

/* ── PHOTO CARD 3D TILT ── */
function initPhotoCardTilt() {
  const cards = document.querySelectorAll('.photo-card[data-tilt]');
  if (!cards.length) return;

  // Skip on touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  const INTENSITY = 10; // max degrees of rotation
  const SCALE = 1.03;

  cards.forEach((card) => {
    let raf = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isHovering = false;

    function lerp(a, b, t) { return a + (b - a) * t; }

    function animate() {
      currentX = lerp(currentX, targetX, 0.12);
      currentY = lerp(currentY, targetY, 0.12);
      card.style.transform =
        `perspective(1200px) rotateX(${currentY}deg) rotateY(${currentX}deg) scale(${isHovering ? SCALE : 1})`;
      if (isHovering || Math.abs(currentX) > 0.01 || Math.abs(currentY) > 0.01) {
        raf = requestAnimationFrame(animate);
      } else {
        card.style.transform = '';
        raf = null;
      }
    }

    card.addEventListener('mouseenter', () => {
      isHovering = true;
      if (!raf) raf = requestAnimationFrame(animate);
    });

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 to 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = nx * INTENSITY;
      targetY = -ny * INTENSITY;
    });

    card.addEventListener('mouseleave', () => {
      isHovering = false;
      targetX = 0;
      targetY = 0;
      if (!raf) raf = requestAnimationFrame(animate);
    });
  });
}

/* ── INIT ALL ── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initStickyNav();
  initActiveNav();
  initMobileMenu();
  initCounters();
  initParallax();
  initStandorteTabs();
  initContactForm();
  initSmoothScroll();
  initLeistungenMedia();
  initPhotoCardTilt();
});
