/* ===== PORTFOLIO JAVASCRIPT ===== */

(function () {
  'use strict';

  // ===== PRELOADER =====
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
      preloader.classList.add('hidden');
      setTimeout(() => {
        animateCounters();
        statsAnimated = true;
        revealElements();
      }, 200);
    }, 600);
  });

  // ===== CUSTOM CURSOR =====
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Effet survol sur les éléments interactifs
  const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .highlight-item, .contact-card');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });

  // ===== TOGGLE THEME SOMBRE / CLAIR =====
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Récupérer le thème sauvegardé
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    body.classList.add('light-theme');
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');

    // Petite animation du bouton
    themeToggle.style.transform = 'rotate(360deg) scale(0.8)';
    setTimeout(() => {
      themeToggle.style.transform = '';
    }, 300);
  });

  // ===== NAVIGATION =====
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  // Défilement de l'en-tête
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Basculer le menu mobile
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Fermer le menu mobile au clic sur un lien
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Mise en évidence de la section active
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navItems.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);

  // ===== MACHINE À ÉCRIRE =====
  const typewriterEl = document.getElementById('typewriter');
  const phrases = [
    'Développeur Full-Stack',
    'Développeur Mobile Flutter',
    'Coach en IA Générative',
    'Intégrateur Django REST',
    'Passionné de Technologies'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 60;

  function typeWriter() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 30;
    } else {
      typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 60;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeWriter, typeSpeed);
  }

  // Démarrer la machine à écrire après le préchargeur
  setTimeout(typeWriter, 1000);

  // ===== ANIMATION DES COMPTEURS =====
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      function updateCounter() {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }

      updateCounter();
    });
  }

  // ===== ANIMATION DES BARRES DE COMPÉTENCES =====
  function animateSkillBars() {
    const fills = document.querySelectorAll('.skill-fill');
    fills.forEach(fill => {
      const width = fill.getAttribute('data-width');
      fill.style.width = width + '%';
    });
  }

  // ===== RÉVÉLATION AU DÉFILEMENT =====
  function revealElements() {
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    reveals.forEach((el, index) => {
      const elementTop = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      const delay = parseInt(el.getAttribute('data-delay') || '0');

      if (elementTop < windowHeight - 80) {
        setTimeout(() => {
          el.classList.add('revealed');
        }, delay);
      }
    });
  }

  // ===== OBSERVATEUR DES SECTIONS SPÉCIALES =====
  let statsAnimated = false;
  let skillsAnimated = false;

  function checkSpecialSections() {
    // Statistiques
    if (!statsAnimated) {
      const statsSection = document.querySelector('.hero-stats');
      if (statsSection) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          animateCounters();
          statsAnimated = true;
        }
      }
    }

    // Compétences
    if (!skillsAnimated) {
      const skillsSection = document.querySelector('.skills-grid');
      if (skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          animateSkillBars();
          skillsAnimated = true;
        }
      }
    }
  }

  // ===== GESTIONNAIRE DE DÉFILEMENT =====
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        revealElements();
        checkSpecialSections();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Vérification initiale
  revealElements();
  checkSpecialSections();

  // ===== DÉFILEMENT DOUX POUR TOUS LES LIENS ANCRE =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ===== PARALLAXE SUR LES FORMES DU HÉROS =====
  const shapes = document.querySelectorAll('.shape');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    shapes.forEach((shape, i) => {
      const speed = (i + 1) * 15;
      shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
  });

})();