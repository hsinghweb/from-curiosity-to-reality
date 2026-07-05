/* ============================================
   ANIMATIONS — Intersection Observer, Counters, Parallax
   ============================================ */

const Animations = {

  // ── Initialize all scroll animations ──
  init() {
    this.setupScrollObserver();
    this.setupCounters();
    this.createHeroParticles();
  },

  // ── Intersection Observer for scroll-triggered animations ──
  setupScrollObserver() {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Trigger counter animation if it's a counter element
          if (entry.target.querySelector('[data-count]')) {
            this.animateCountersIn(entry.target);
          }
        }
      });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll(
      '.animate-on-scroll, .fade-in-up, .fade-in-left, .fade-in-right, .scale-in, .timeline__item'
    );
    animatedElements.forEach(el => observer.observe(el));

    // Also observe chart containers
    document.querySelectorAll('.chart-container').forEach(el => {
      observer.observe(el);
    });

    // Observe prediction cards for accuracy bar animation
    document.querySelectorAll('.prediction-card').forEach(el => {
      observer.observe(el);
    });
  },

  // ── Animated Number Counters ──
  setupCounters() {
    // Hero counters animate on page load after a delay
    setTimeout(() => {
      const heroStats = document.querySelectorAll('.hero__stat-number[data-count]');
      heroStats.forEach(el => this.countUp(el));
    }, 1500);
  },

  animateCountersIn(container) {
    const counters = container.querySelectorAll('[data-count]');
    counters.forEach(el => {
      if (!el.dataset.animated) {
        this.countUp(el);
        el.dataset.animated = 'true';
      }
    });
  },

  countUp(element) {
    const target = parseInt(element.dataset.count, 10);
    const duration = 2000;
    const startTime = performance.now();

    const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const currentValue = Math.floor(easedProgress * target);

      element.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString();
      }
    };

    requestAnimationFrame(update);
  },

  // ── Hero Floating Particles ──
  createHeroParticles() {
    const bg = document.getElementById('heroBg');
    if (!bg) return;

    const particleCount = 30;
    const colors = ['#4FC3F7', '#CE93D8', '#FFB74D', '#81C784', '#4DD0E1'];

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'hero__particle';

      const size = Math.random() * 4 + 2;
      const x = Math.random() * 100;
      const duration = Math.random() * 20 + 15;
      const delay = Math.random() * 20;
      const color = colors[Math.floor(Math.random() * colors.length)];

      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}%;
        background: ${color};
        animation-duration: ${duration}s;
        animation-delay: -${delay}s;
        opacity: ${Math.random() * 0.15 + 0.05};
      `;

      bg.appendChild(particle);
    }
  }
};
