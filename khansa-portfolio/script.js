/* ============================================
   KHANSA NUR KHALISAH — PORTFOLIO SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR: active link on scroll ---- */
  const navbar   = document.getElementById('navbar');
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-links a');

  function setActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top    = sec.offsetTop - 100;
      const bottom = top + sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  /* ---- NAVBAR: background on scroll ---- */
  function handleNavScroll() {
    navbar.style.background = window.scrollY > 30
      ? 'rgba(13,13,13,0.97)'
      : 'rgba(13,13,13,0.85)';
    setActiveNav();
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* ---- MOBILE MENU TOGGLE ---- */
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', () => {
    navbar.classList.toggle('mobile-open');
  });
  // Close on link click
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => navbar.classList.remove('mobile-open'));
  });

  /* ---- PHOTO: load check ---- */
  const heroPhoto = document.getElementById('heroPhoto');
  const photoPlaceholder = document.getElementById('photoPlaceholder');
  if (heroPhoto) {
    heroPhoto.addEventListener('load', () => {
      heroPhoto.classList.add('loaded');
      if (photoPlaceholder) photoPlaceholder.classList.add('hidden');
    });
    heroPhoto.addEventListener('error', () => {
      heroPhoto.style.display = 'none';
    });
  }

  /* ---- CERTIFICATE IMAGES: load check ---- */
  document.querySelectorAll('.cert-card').forEach(card => {
    const img         = card.querySelector('img');
    const placeholder = card.querySelector('.cert-placeholder');
    if (!img) return;
    img.addEventListener('load', () => {
      img.classList.add('loaded');
      if (placeholder) placeholder.classList.add('hidden');
    });
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
  });

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---- ADD REVEAL TO ELEMENTS ---- */
  function addReveal(selector, delayStep = 0.1) {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * delayStep) + 's';
    });
  }
  addReveal('.about-card', 0.12);
  addReveal('.project-card', 0.1);
  addReveal('.exp-item', 0.06);
  addReveal('.cert-card');
  addReveal('.contact-info-item', 0.12);
  addReveal('.about-header');
  addReveal('.about-desc');
  addReveal('.about-action-btns');
  addReveal('.projects-header');
  addReveal('.exp-header');
  addReveal('.cert-header');
  addReveal('.contact-left');
  addReveal('.contact-right');

  /* ---- EXPERIENCE TABS ---- */
  const tabs    = document.querySelectorAll('.exp-tab');
  const expItems = document.querySelectorAll('.exp-item');

  function filterExperience(category) {
    expItems.forEach(item => {
      const cat = item.getAttribute('data-category');
      const show = category === 'all' || cat === category;
      item.classList.toggle('hidden', !show);
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterExperience(tab.getAttribute('data-tab'));
    });
  });

  /* ---- CERTIFICATE CAROUSEL ---- */
  const certTrack = document.getElementById('certTrack');
  const certPrev  = document.getElementById('certPrev');
  const certNext  = document.getElementById('certNext');
  const certDots  = document.getElementById('certDots');

  if (certTrack) {
    const slides     = certTrack.querySelectorAll('.cert-slide');
    const totalSlides = slides.length;
    let currentSlide  = 0;
    let autoTimer     = null;

    // Build dots
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'cert-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      dot.addEventListener('click', () => goTo(i));
      certDots.appendChild(dot);
    });

    function goTo(index) {
      currentSlide = (index + totalSlides) % totalSlides;
      certTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      document.querySelectorAll('.cert-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    function startAuto() {
      autoTimer = setInterval(() => goTo(currentSlide + 1), 4000);
    }
    function stopAuto() {
      clearInterval(autoTimer);
    }

    certNext.addEventListener('click', () => { stopAuto(); goTo(currentSlide + 1); startAuto(); });
    certPrev.addEventListener('click', () => { stopAuto(); goTo(currentSlide - 1); startAuto(); });

    // Touch/swipe support
    let touchStartX = 0;
    certTrack.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    certTrack.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        stopAuto();
        goTo(diff > 0 ? currentSlide + 1 : currentSlide - 1);
        startAuto();
      }
    });

    startAuto();
  }

  /* ---- SMOOTH STAT CARD CLICK ---- */
  document.querySelectorAll('.stat-card[href]').forEach(card => {
    card.addEventListener('click', e => {
      const href = card.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ---- COUNT-UP ANIMATION for stats ---- */
  const statNums = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const raw = el.textContent.trim();
      // Extract numeric part and suffix (e.g. "3.73" => num=3.73 suffix=""
      //  "5+" => num=5 suffix="+"  "2+" => num=2 suffix="+")
      const match = raw.match(/^([\d.]+)(.*)$/);
      if (!match) return;
      const num     = parseFloat(match[1]);
      const suffix  = match[2] || '';
      if (isNaN(num)) return;
      const isDecimal = match[1].includes('.');
      const decimals  = isDecimal ? (match[1].split('.')[1] || '').length : 0;
      const duration  = 1200;
      const startTime = performance.now();
      function update(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const value = num * ease;
        el.textContent = value.toFixed(decimals) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statObserver.observe(el));

});
