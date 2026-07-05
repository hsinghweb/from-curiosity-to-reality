/* ============================================
   APP — Main controller, navigation, rendering
   ============================================ */

const App = {

  currentQuoteIndex: 0,
  filteredQuotes: [],
  autoplayInterval: null,

  init() {
    this.renderMembers();
    this.renderPhases();
    this.renderQuotes();
    this.renderPredictions();
    this.renderResources();
    this.renderReflections();
    this.setupNavigation();
    this.setupQuoteCarousel();
    this.setupResourceFilters();
    this.setupQuoteFilters();

    // Initialize sub-modules
    Timeline.init();
    Charts.init();
    Animations.init();
  },

  // ════════════════════════════════════════
  //  RENDERERS
  // ════════════════════════════════════════

  // ── Hall 1: Members ──
  renderMembers() {
    const grid = document.getElementById('membersGrid');
    if (!grid) return;

    MUSEUM_DATA.members.forEach(member => {
      const card = document.createElement('div');
      card.className = `member-card animate-on-scroll${member.isFounder ? ' member-card--founder' : ''}`;

      card.innerHTML = `
        <div class="member-card__avatar" style="background: ${member.color}">
          ${member.initials}
        </div>
        <h3 class="member-card__name">${member.name}</h3>
        <p class="member-card__company">${member.company}</p>
        <p class="member-card__role">${member.role}</p>
        <span class="member-card__yoe">${member.yoe} years experience</span>
      `;

      grid.appendChild(card);
    });
  },

  // ── Hall 3: Learning Phases ──
  renderPhases() {
    const grid = document.getElementById('phasesGrid');
    if (!grid) return;

    MUSEUM_DATA.learningPhases.forEach(phase => {
      const card = document.createElement('div');
      card.className = 'phase-card animate-on-scroll';

      const toolsHTML = phase.tools.map(t =>
        `<span class="tag" style="color: ${phase.color}; background: ${phase.color}15; border-color: ${phase.color}30">${t}</span>`
      ).join('');

      const achievementsHTML = phase.achievements.map(a =>
        `<li style="color: var(--color-text-secondary); font-size: var(--fs-small); padding: var(--space-1) 0;">✓ ${a}</li>`
      ).join('');

      card.innerHTML = `
        <span class="phase-card__number" style="color: ${phase.color}">Phase ${phase.id}</span>
        <h3 class="phase-card__title">${phase.title}</h3>
        <p class="phase-card__dates">${phase.dateRange}</p>
        <p class="phase-card__desc">${phase.description}</p>
        <ul style="list-style: none; margin-bottom: var(--space-4);">${achievementsHTML}</ul>
        <div class="phase-card__tools">${toolsHTML}</div>
      `;

      grid.appendChild(card);
    });
  },

  // ── Hall 5: Quotes ──
  renderQuotes(filter = 'all') {
    const track = document.getElementById('quoteTrack');
    if (!track) return;

    this.filteredQuotes = filter === 'all'
      ? MUSEUM_DATA.quotes
      : MUSEUM_DATA.quotes.filter(q => q.category === filter);

    this.currentQuoteIndex = 0;
    track.innerHTML = '';

    this.filteredQuotes.forEach(quote => {
      const slide = document.createElement('div');
      slide.className = 'quote-carousel__slide';

      slide.innerHTML = `
        <div class="quote-card">
          <span class="quote-card__icon">"</span>
          <span class="quote-card__category quote-card__category--${quote.category}">${this.getCategoryEmoji(quote.category)}</span>
          <p class="quote-card__text">${quote.text}</p>
          <p class="quote-card__author">— ${quote.author}</p>
          <p class="quote-card__date">${quote.date}</p>
        </div>
      `;

      track.appendChild(slide);
    });

    this.renderQuoteDots();
    this.goToQuote(0);
  },

  getCategoryEmoji(cat) {
    const map = { humor: '😄 Humor', wisdom: '🧠 Wisdom', anxiety: '😰 Anxiety', motivation: '🔥 Motivation' };
    return map[cat] || cat;
  },

  renderQuoteDots() {
    const dotsContainer = document.getElementById('quoteDots');
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';

    this.filteredQuotes.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `quote-carousel__dot${i === 0 ? ' quote-carousel__dot--active' : ''}`;
      dot.setAttribute('aria-label', `Go to quote ${i + 1}`);
      dot.addEventListener('click', () => this.goToQuote(i));
      dotsContainer.appendChild(dot);
    });
  },

  goToQuote(index) {
    if (this.filteredQuotes.length === 0) return;
    this.currentQuoteIndex = ((index % this.filteredQuotes.length) + this.filteredQuotes.length) % this.filteredQuotes.length;

    const track = document.getElementById('quoteTrack');
    if (track) {
      track.style.transform = `translateX(-${this.currentQuoteIndex * 100}%)`;
    }

    // Update dots
    document.querySelectorAll('.quote-carousel__dot').forEach((dot, i) => {
      dot.classList.toggle('quote-carousel__dot--active', i === this.currentQuoteIndex);
    });
  },

  setupQuoteCarousel() {
    const prevBtn = document.getElementById('quotePrev');
    const nextBtn = document.getElementById('quoteNext');

    if (prevBtn) prevBtn.addEventListener('click', () => this.goToQuote(this.currentQuoteIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => this.goToQuote(this.currentQuoteIndex + 1));

    // Autoplay
    this.autoplayInterval = setInterval(() => {
      this.goToQuote(this.currentQuoteIndex + 1);
    }, 6000);

    // Pause on hover
    const carousel = document.getElementById('quoteCarousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', () => clearInterval(this.autoplayInterval));
      carousel.addEventListener('mouseleave', () => {
        this.autoplayInterval = setInterval(() => {
          this.goToQuote(this.currentQuoteIndex + 1);
        }, 6000);
      });
    }
  },

  setupQuoteFilters() {
    const filterBar = document.getElementById('quoteFilters');
    if (!filterBar) return;

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');

      this.renderQuotes(btn.dataset.filter);
    });
  },

  // ── Hall 7: Predictions ──
  renderPredictions() {
    const grid = document.getElementById('predictionsGrid');
    if (!grid) return;

    const accuracyColors = (val) => {
      if (val >= 80) return 'var(--color-accent-emerald)';
      if (val >= 60) return 'var(--color-accent-amber)';
      return 'var(--color-accent-coral)';
    };

    MUSEUM_DATA.predictions.forEach(pred => {
      const card = document.createElement('div');
      card.className = 'prediction-card animate-on-scroll';

      card.innerHTML = `
        <p class="prediction-card__prediction">"${pred.prediction}"</p>
        <p class="prediction-card__meta">— ${pred.author} • ${pred.date}</p>
        <p class="prediction-card__outcome"><strong style="color: var(--color-accent-emerald);">Reality:</strong> ${pred.outcome}</p>
        <div class="prediction-card__accuracy">
          <div class="prediction-card__accuracy-bar">
            <div class="prediction-card__accuracy-fill" style="width: ${pred.accuracy}%; background: ${accuracyColors(pred.accuracy)}"></div>
          </div>
          <span class="prediction-card__accuracy-label" style="color: ${accuracyColors(pred.accuracy)}">${pred.accuracy}%</span>
        </div>
      `;

      grid.appendChild(card);
    });
  },

  // ── Hall 8: Resources ──
  renderResources(filter = 'all') {
    const grid = document.getElementById('resourcesGrid');
    if (!grid) return;

    const filtered = filter === 'all'
      ? MUSEUM_DATA.resources
      : MUSEUM_DATA.resources.filter(r => r.category === filter);

    grid.innerHTML = '';

    const typeColors = {
      'Courses': 'var(--color-accent-blue)',
      'Tools': 'var(--color-accent-amber)',
      'Articles': 'var(--color-accent-violet)',
      'GitHub Repos': 'var(--color-accent-emerald)',
      'Books': 'var(--color-accent-coral)'
    };

    filtered.forEach(resource => {
      const card = document.createElement('a');
      card.className = 'resource-card animate-on-scroll';
      card.href = resource.url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';

      const color = typeColors[resource.category] || 'var(--color-accent-cyan)';

      card.innerHTML = `
        <span class="resource-card__type" style="color: ${color}">${resource.category}</span>
        <h4 class="resource-card__title">${resource.title}</h4>
        <p class="resource-card__meta">Shared by ${resource.sharedBy} • ${resource.date}</p>
      `;

      grid.appendChild(card);
    });

    // Re-observe for animations
    Animations.setupScrollObserver();
  },

  setupResourceFilters() {
    const filterBar = document.getElementById('resourceFilters');
    if (!filterBar) return;

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');

      this.renderResources(btn.dataset.filter);
    });
  },

  // ── Hall 9: Reflections ──
  renderReflections() {
    const container = document.getElementById('reflectionsList');
    if (!container) return;

    MUSEUM_DATA.reflections.forEach((text, i) => {
      const item = document.createElement('div');
      item.className = 'insight-box fade-in-up';
      item.style.marginBottom = 'var(--space-6)';

      const colors = ['var(--color-accent-blue)', 'var(--color-accent-amber)', 'var(--color-accent-violet)', 'var(--color-accent-emerald)', 'var(--color-accent-coral)', 'var(--color-accent-cyan)', 'var(--color-accent-blue)'];

      item.innerHTML = `
        <p class="insight-box__text" style="border-left: 3px solid ${colors[i % colors.length]}; padding-left: var(--space-6); text-align: left;">
          ${text}
        </p>
      `;

      container.appendChild(item);
    });
  },

  // ════════════════════════════════════════
  //  NAVIGATION
  // ════════════════════════════════════════

  setupNavigation() {
    this.setupNavScroll();
    this.setupSideDots();
    this.setupMobileMenu();
    this.setupSectionObserver();
  },

  // Show/hide nav on scroll
  setupNavScroll() {
    const nav = document.getElementById('mainNav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 300) {
        nav.classList.add('nav--visible');
      } else {
        nav.classList.remove('nav--visible');
      }

      lastScroll = currentScroll;
    }, { passive: true });
  },

  // Side dots click
  setupSideDots() {
    document.querySelectorAll('.side-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        const targetId = dot.dataset.target;
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  },

  // Mobile menu
  setupMobileMenu() {
    const burger = document.getElementById('navBurger');
    const menu = document.getElementById('mobileMenu');

    if (!burger || !menu) return;

    burger.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('nav__mobile-menu--open');
      burger.classList.toggle('nav__burger--open');
      burger.setAttribute('aria-expanded', isOpen);
    });

    // Close menu on link click
    menu.querySelectorAll('.nav__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('nav__mobile-menu--open');
        burger.classList.remove('nav__burger--open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  },

  // Track active section
  setupSectionObserver() {
    const sections = document.querySelectorAll('.museum-hall, .hero');
    const navLinks = document.querySelectorAll('.nav__link');
    const sideDots = document.querySelectorAll('.side-dot');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;

          // Update nav links
          navLinks.forEach(link => {
            link.classList.toggle('nav__link--active',
              link.getAttribute('href') === `#${id}`);
          });

          // Update side dots
          sideDots.forEach(dot => {
            dot.classList.toggle('side-dot--active',
              dot.dataset.target === id);
          });
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: '-10% 0px -10% 0px'
    });

    sections.forEach(section => observer.observe(section));
  }
};

// ── Boot ──
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
