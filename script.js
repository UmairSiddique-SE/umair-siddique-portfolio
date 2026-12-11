/**
 * Interactive Script for Umair Siddique's Portfolio
 * Features:
 * - Ambient Particle Canvas with Mouse Interactivity & Theme Sync
 * - Typewriter Text Animation
 * - Scroll-Triggered Counter & Progress Bar Animations
 * - User-controlled Theme Accent Switcher with LocalStorage Persistence
 * - Custom Smooth Trailing Cursor
 * - Dynamic Rendering for About, Skills, Timeline, Services, Projects, Testimonials
 * - Project Details Modal System
 * - Testimonial Carousel (Auto + Manual Controls)
 * - Live Timezone Clock & One-Click Copy-to-Clipboard
 * - Form Validation with Interactive Toast Notification System
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeSwitcher();
  initParticleCanvas();
  initTypewriter();
  initDynamicContent();
  initScrollObservers();
  initNavbarAndScroll();
  initCinematicMotion();
  initTestimonialSlider();
  document.documentElement.classList.add("motion-ready");
  initContactAndTools();
});

/* ==========================================================================
   1. Theme Switcher System
   ========================================================================== */
function initThemeSwitcher() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeMenu = document.getElementById('theme-dropdown-menu');
  const themeOptions = document.querySelectorAll('.theme-option');
  const htmlEl = document.documentElement;
  const THEMES = ['cyan', 'violet', 'emerald', 'amber', 'rose'];
  const savedTheme = localStorage.getItem('portfolio_theme_v2') || 'emerald';
  const initialTheme = THEMES.includes(savedTheme) ? savedTheme : 'emerald';

  function applyTheme(themeName) {
    if (!THEMES.includes(themeName)) return;
    htmlEl.setAttribute('data-theme', themeName);
    localStorage.setItem('portfolio_theme_v2', themeName);
    themeOptions.forEach(option => {
      const isActive = option.getAttribute('data-set-theme') === themeName;
      option.classList.toggle('active', isActive);
      if (isActive) option.setAttribute('aria-pressed', 'true');
      else option.setAttribute('aria-pressed', 'false');
    });
    const swatch = document.getElementById('current-theme-swatch');
    if (swatch) swatch.className = `theme-swatch swatch-${themeName}`;
  }

  function setMenuOpen(isOpen) {
    if (!themeMenu || !themeToggleBtn) return;
    themeMenu.classList.toggle('open', isOpen);
    themeMenu.setAttribute('aria-hidden', String(!isOpen));
    themeToggleBtn.setAttribute('aria-expanded', String(isOpen));
  }

  applyTheme(initialTheme);

  if (!themeToggleBtn || !themeMenu) return;

  themeToggleBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    setMenuOpen(!themeMenu.classList.contains('open'));
  });

  document.addEventListener('click', (event) => {
    if (!themeMenu.contains(event.target) && !themeToggleBtn.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && themeMenu.classList.contains('open')) {
      setMenuOpen(false);
      themeToggleBtn.focus();
    }
  });

  themeOptions.forEach(option => {
    option.addEventListener('click', () => {
      applyTheme(option.getAttribute('data-set-theme'));
      setMenuOpen(false);
      showToast(`Theme switched to ${option.textContent.trim()}.`, 'palette');
      themeToggleBtn.focus();
    });
  });
}
/* ==========================================================================
   2. Ambient Particle Canvas with Mouse Interactivity
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }, { passive: true });

  const particles = [];
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 22 : Math.min(Math.floor(window.innerWidth / 32), 48);
  const maxDistance = isMobile ? 85 : 110;
  const maxDistanceSq = maxDistance * maxDistance;

  const mouse = { x: null, y: null, radius: isMobile ? 90 : 130 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  }, { passive: true });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 1.8 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < mouse.radius * mouse.radius) {
          const distance = Math.sqrt(distSq);
          const force = (mouse.radius - distance) / mouse.radius;
          const dirX = (dx / (distance || 1)) * force * 2;
          const dirY = (dy / (distance || 1)) * force * 2;
          this.x -= dirX;
          this.y -= dirY;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  let animFrameId = null;

  function animate() {
    if (document.hidden) {
      animFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines with squared distance check
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistanceSq) {
          const distance = Math.sqrt(distSq);
          const opacity = (1 - distance / maxDistance) * 0.16;
          ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animFrameId = requestAnimationFrame(animate);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !animFrameId) {
      animFrameId = requestAnimationFrame(animate);
    }
  });

  animate();
}

/* ==========================================================================
   4. Typewriter Animation
   ========================================================================== */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const roles = [
    'Scalable Web Applications',
    'Distributed Backend APIs',
    'Modern Cloud Architecture',
    'Cross-Platform Flutter Apps',
    'High-Performance Systems'
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      el.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50;
    } else {
      el.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typingSpeed = 2200; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   5. Dynamic Content Rendering
   ========================================================================== */
function initDynamicContent() {
  if (typeof portfolioData === 'undefined') return;

  // Render Disciplines in Engineering Bento
  renderDisciplines();

  // Render All-in-One Tech Matrix (No fake percentage bars)
  renderTechMatrix('all');
  setupTechMatrixFilter();

  // Render Engineering Pipeline
  renderEngineeringPipeline();

  // Render Projects Gallery
  renderProjects('all');

  // Setup Projects Filter
  setupProjectsFilter();

  // Setup Project Modal
  setupProjectModal();
}

/* --- Render Disciplines in Bento Overview --- */
function renderDisciplines() {
  const container = document.getElementById('disciplines-container');
  if (!container || !portfolioData.about || !portfolioData.about.disciplines) return;

  container.innerHTML = portfolioData.about.disciplines.map(item => `
    <div class="discipline-item">
      <i class="${item.icon}"></i>
      <div>
        <div class="discipline-name">${item.name}</div>
        <div class="discipline-desc">${item.desc}</div>
      </div>
    </div>
  `).join('');
}

/* --- Render Minimalist Tech Matrix --- */
function renderTechMatrix(filter = 'all') {
  const container = document.getElementById('tech-matrix-container');
  if (!container || !portfolioData.techMatrix) return;

  const categories = filter === 'all'
    ? portfolioData.techMatrix
    : portfolioData.techMatrix.filter(c => c.category === filter);

  container.innerHTML = categories.map(cat => `
    <div class="tech-layer-group glass-card" data-category="${cat.category}">
      <div class="tech-layer-header">
        <div class="tech-layer-title-wrap">
          <div class="tech-layer-icon">
            <i class="${cat.icon}"></i>
          </div>
          <h3 class="tech-layer-title">${cat.title}</h3>
        </div>
      </div>
      <div class="tech-chips-grid">
        ${cat.items.map(item => `
          <div class="tech-badge-chip">
            <i class="${item.icon}"></i>
            <span>${item.name}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

/* --- Setup Tech Matrix Filter --- */
function setupTechMatrixFilter() {
  const filterBtns = document.querySelectorAll('.tech-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-tech-filter');
      renderTechMatrix(cat);
      initScrollReveal();
    });
  });
}

/* --- Render Engineering Pipeline --- */
function renderEngineeringPipeline() {
  const grid = document.getElementById('how-i-work-grid');
  if (!grid) return;
  const processItems = portfolioData.engineeringProcess || portfolioData.howIWork;
  if (!processItems) return;

  grid.innerHTML = processItems.map(item => `
    <div class="pipeline-card glass-card">
      <div class="pipeline-top">
        <span class="pipeline-step-num">${item.step}</span>
        <span class="pipeline-tag">${item.tag || 'Standard'}</span>
      </div>
      <div class="pipeline-icon-wrap">
        <i class="fa-solid fa-${item.icon}"></i>
      </div>
      <h3 class="pipeline-title">${item.title}</h3>
      <p class="pipeline-desc">${item.description}</p>
    </div>
  `).join('');
}

/* --- Lightweight inline SVG logos for each featured project --- */
function getProjectLogoIcon(project) {
  const icons = {
    "meterpro-official": '<circle cx="12" cy="12" r="8.5"/><path d="M7 15a5.5 5.5 0 0 1 10 0M12 12l3.5-3.5M8 18h8"/>',
    "personal-expense-tracker": '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 9h8M8 13h2m3 0h3M8 17h2m3 0h3"/>',
    "schoolos": '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M21 9v6"/>',
    "umair-mobile": '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/>',
    "premium-laptop-store": '<rect x="5" y="4" width="14" height="11" rx="1.5"/><path d="M2.5 19h19l-1.5-4H4l-1.5 4Z"/>'
  };
  const paths = icons[project.id] || '<path d="M4 12h16M12 4v16"/>';
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
}

/* --- Render Projects --- */
function renderProjects(filterCategory = 'all') {
  const container = document.getElementById('projects-grid-container');
  if (!container || !portfolioData.projects) return;

  const filtered = filterCategory === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === filterCategory || (Array.isArray(p.categories) && p.categories.includes(filterCategory)));

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-projects-state glass-card">
        <i class="fa-solid fa-laptop-code empty-icon"></i>
        <h3 class="empty-title">More Projects Coming Soon!</h3>
        <p class="empty-desc">
          I am actively developing new software solutions in this track. Click below to view all current projects.
        </p>
        <button class="btn btn-primary btn-sm" id="reset-filter-btn">
          <i class="fa-solid fa-arrow-left"></i> <span>View All Projects</span>
        </button>
      </div>
    `;
    const resetBtn = document.getElementById('reset-filter-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (allBtn) allBtn.click();
      });
    }
    return;
  }

  const iconMap = {
    cpu: 'fa-solid fa-microchip',
    activity: 'fa-solid fa-chart-line',
    layers: 'fa-solid fa-cubes',
    shield: 'fa-solid fa-shield-halved',
    'shopping-bag': 'fa-solid fa-bag-shopping',
    users: 'fa-solid fa-users-viewfinder'
  };

  container.innerHTML = filtered.map(proj => {
    // For EduSphere or any project without liveUrl, open coming-soon.html
    const demoUrl = proj.liveUrl || `coming-soon.html?project=${encodeURIComponent(proj.title)}`;

    return `
    <div class="project-card glass-card" data-project-id="${proj.id}">
      <div class="project-banner" style="background: ${proj.imageGradient}">
        <img class="project-preview-image" src="${proj.previewImage || ''}" alt="${proj.title} live website preview" loading="lazy" decoding="async" onerror="this.remove()">
        <div class="project-artwork-mark"><span>${getProjectLogoIcon(proj)}</span></div>
        <div class="project-banner-overlay"></div>
        <div class="project-category-tag">${proj.categoryLabel}</div>
        <span class="project-status-badge ${proj.status}">
          <span class="status-pulse-dot"></span>
          ${proj.statusLabel}
        </span>
      </div>
      <div class="project-content">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-tagline">${proj.tagline}</p>
        <div class="project-tech-pills">
          ${proj.technologies.slice(0, 4).map(t => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <a href="${demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm project-open-btn">
            <span>Live Demo</span>
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
          <div class="project-links">
            <button class="case-study-link" data-open-modal="${proj.id}" aria-label="Read ${proj.title} case study">
              <span>Case study</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  }).join('');
}
function setupProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      renderProjects(cat);
      initScrollReveal();
    });
  });
}

/* --- Project Modal System --- */
function setupProjectModal() {
  const backdrop = document.getElementById('project-modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!backdrop) return;

  let lastFocusedElement = null;

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-modal]');
    if (!trigger) return;
    openModal(trigger.getAttribute('data-open-modal'), trigger);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closeModal();
  });

  window.addEventListener('keydown', (event) => {
    if (!backdrop.classList.contains('active')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;

    const focusable = Array.from(backdrop.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(element => element.getAttribute('aria-hidden') !== 'true');
    if (!focusable.length) {
      event.preventDefault();
      if (closeBtn) closeBtn.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  function openModal(id, trigger) {
    const project = portfolioData.projects.find(item => item.id === id);
    if (!project) return;

    lastFocusedElement = trigger || document.activeElement;
    const banner = document.getElementById('modal-banner');
    const modalTitle = document.getElementById('modal-title');
    const modalTagline = document.getElementById('modal-tagline');
    const modalDescription = document.getElementById('modal-desc');
    const statsContainer = document.getElementById('modal-stats-container');
    const highlightsList = document.getElementById('modal-highlights-list');
    const techContainer = document.getElementById('modal-tech-pills');
    const liveLink = document.getElementById('modal-live-link');

    if (banner) banner.style.background = project.imageGradient;
    modalTitle.textContent = project.title;
    modalTagline.textContent = project.tagline;
    modalDescription.textContent = project.description;
    statsContainer.innerHTML = Object.entries(project.stats || {}).map(([key, value]) => `
      <div class="modal-stat-box">
        <h4>${value}</h4>
        <p>${key.replace(/([A-Z])/g, ' $1').trim()}</p>
      </div>
    `).join('');
    highlightsList.innerHTML = (project.highlights || []).map(item => `<li>${item}</li>`).join('');
    techContainer.innerHTML = (project.technologies || []).map(technology => `<span class="tech-pill">${technology}</span>`).join('');

    if (liveLink) {
      if (project.liveUrl) {
        liveLink.href = project.liveUrl;
        liveLink.style.display = 'inline-flex';
      } else {
        liveLink.removeAttribute('href');
        liveLink.style.display = 'none';
      }
    }

    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!backdrop.classList.contains('active')) return;
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }
}
/* ==========================================================================
   6. Scroll Observers (Reveal Animations, Progress Bar & Observers)
   ========================================================================== */
function initScrollObservers() {
  initScrollReveal();

  // Number counters
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          let current = 0;
          const step = Math.ceil(target / 40);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              counter.textContent = target + (target > 50 ? '%' : '+');
              clearInterval(timer);
            } else {
              counter.textContent = current + '+';
            }
          }, 35);
        });
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) counterObserver.observe(heroStats);
}

function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll(
      '.section-header, .project-card, .tech-layer-group, .tech-badge-chip, .cert-card, .principle-card, .focus-card, .contact-card, .contact-info-card, .contact-form-card, .metrics-grid, .metric-item, .hero-content, .hero-photo-showcase, .service-card, .pipeline-card, .about-layout > img, .about-layout > div'
    ).forEach(el => el.classList.add('active'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -36px 0px'
  });

  const targets = document.querySelectorAll(
    '.section-header, .project-card, .tech-layer-group, .tech-badge-chip, .cert-card, .principle-card, .focus-card, .contact-card, .contact-info-card, .contact-form-card, .metrics-grid, .metric-item, .hero-content, .hero-photo-showcase, .service-card, .pipeline-card, .about-layout > img, .about-layout > div'
  );

  targets.forEach(el => {
    if (el.dataset.revealReady === 'true') return;

    el.classList.add('reveal');

    // Cards alternate directions so they appear to enter from both sides.
    const isCard = el.matches('.project-card, .cert-card, .focus-card, .tech-layer-group, .tech-badge-chip, .principle-card, .service-card, .pipeline-card, .metric-item');
    if (isCard) {
      const siblings = Array.from(el.parentElement.children)
        .filter(sibling => sibling.matches('.project-card, .cert-card, .focus-card, .tech-layer-group, .tech-badge-chip, .principle-card, .service-card, .pipeline-card, .metric-item'));
      const cardIndex = Math.max(0, siblings.indexOf(el));
      const direction = cardIndex % 2 === 0 ? 'left' : 'right';
      el.classList.add(direction === 'left' ? 'reveal-from-left' : 'reveal-from-right');
      el.style.setProperty('--reveal-delay', `${Math.min(cardIndex % 4, 3) * 110}ms`);
    } else {
      el.classList.add('reveal-from-bottom');
    }

    el.dataset.revealReady = 'true';

    // Let the browser paint the hidden reveal state before observing. This is
    // especially important for project cards injected dynamically with innerHTML;
    // otherwise an already-visible card can become active before its first paint.
    requestAnimationFrame(() => {
      if (el.isConnected) revealObserver.observe(el);
    });
  });
}

function initNavbarAndScroll() {
  const header = document.getElementById('site-header');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile menu toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !navMenu.classList.contains('open');
      menuToggle.classList.toggle('active', isOpen);
      navMenu.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll events
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Top glowing scroll progress bar
    if (scrollProgressBar) {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      scrollProgressBar.style.width = scrolled + '%';
    }

    // Header glass background
    if (header) {
      if (scrollPos > 50) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }

    // Scroll spy for active nav link
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Scroll to Top
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   8. How I Work — Process Cards
   ========================================================================== */
/* Lightweight cinematic pointer motion; disabled for touch and reduced-motion users. */
function initCinematicMotion() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hero = document.querySelector('.hero');
  const showcase = document.querySelector('.hero-photo-showcase');
  if (reduceMotion || !finePointer) return;

  if (hero && showcase) {
    let frame = 0;
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        showcase.style.transform = `translate3d(${(x * 12).toFixed(1)}px,${(y * 10).toFixed(1)}px,0)`;
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      showcase.style.transform = '';
    }, { passive: true });
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - .5) * 5;
      const rotateX = (.5 - py) * 4;
      card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty('--card-pointer-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--card-pointer-y', `${(py * 100).toFixed(1)}%`);
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    }, { passive: true });
  });

  document.querySelectorAll('.hero-actions .btn, #nav-hire-btn').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) * .055;
      const dy = (event.clientY - rect.top - rect.height / 2) * .08;
      button.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
    }, { passive: true });
    button.addEventListener('pointerleave', () => { button.style.translate = ''; }, { passive: true });
  });
}

function initTestimonialSlider() {
  renderEngineeringPipeline();
}

/* ==========================================================================
   9. Contact Form & Interactive Tools
   ========================================================================== */
function initContactAndTools() {
  // Live Pakistan Time Clock (PKT)
  const clockEl = document.getElementById('current-local-time');
  function updateTime() {
    if (!clockEl) return;
    const now = new Date();
    const options = {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
    clockEl.textContent = `${now.toLocaleTimeString('en-US', options)} PKT`;
  }
  updateTime();
  setInterval(updateTime, 1000);

  // One-click Copy Email
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = portfolioData.developer.email;
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email copied to clipboard!', 'check');
      }).catch(() => {
        showToast(`Email: ${email}`, 'envelope');
      });
    });
  }

  // Terminal Copy Button
  const termCopyBtn = document.getElementById('terminal-copy-btn');
  if (termCopyBtn) {
    termCopyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(portfolioData.about.terminalCode).then(() => {
        showToast('Code snippet copied to clipboard!', 'code');
      });
    });
  }

  // Download CV Button
  const downloadCvBtn = document.getElementById('download-cv-btn');
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', () => {
      showToast('No resume available for download at this time.', 'info');
    });
  }

  // Contact Form Submit Handler (Real Submissions)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submit-form-btn');
      const origText = submitBtn.innerHTML;

      // Sanitize: strip HTML tags from user input
      const sanitize = (str) => str.replace(/<[^>]*>/g, '').trim();

      const name    = sanitize(document.getElementById('form-name').value);
      const email   = sanitize(document.getElementById('form-email').value);
      const subject = sanitize(document.getElementById('form-subject').value);
      const budget = sanitize(document.getElementById('form-budget')?.value || 'Not specified');
      const message = sanitize(document.getElementById('form-message').value);

      // Basic validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!name || name.length > 100) { showToast('Please enter a valid name (max 100 chars).', 'circle-exclamation'); return; }
      if (!emailRegex.test(email))     { showToast('Please enter a valid email address.', 'circle-exclamation'); return; }
      if (!subject || subject.length > 200) { showToast('Please enter a subject (max 200 chars).', 'circle-exclamation'); return; }
      if (!message || message.length > 5000) { showToast('Message too long (max 5000 characters).', 'circle-exclamation'); return; }

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Sending...</span>`;

      // Check if Formspree or Web3Forms is configured
      const formspreeUrl = portfolioData.developer.formspreeUrl;
      const web3Key = portfolioData.developer.web3FormsAccessKey;

      if (formspreeUrl) {
        try {
          const res = await fetch(formspreeUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ name, email, subject, budget, message })
          });
          if (res.ok) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = origText;
            contactForm.reset();
            showToast('Message sent successfully!', 'check');
            return;
          }
        } catch (err) {
          console.error('Formspree error:', err);
        }
      } else if (web3Key) {
        try {
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
              access_key: web3Key,
              name: name,
              email: email,
              from_name: name,
              subject: `Portfolio Message from ${name}: ${subject}`,
              message: `${message}\n\nBudget range: ${budget}`
            })
          });
          const data = await res.json();
          if (data.success) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = origText;
            contactForm.reset();
            showToast('Message sent successfully!', 'check');
            return;
          } else {
            console.warn('Web3Forms response:', data);
          }
        } catch (err) {
          console.error('Web3Forms error:', err);
        }
      }

      // Direct fallback: opens email client pre-filled with visitor's message
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origText;
        contactForm.reset();
        
        const mailtoUrl = `mailto:${portfolioData.developer.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nBudget: ${budget}\n\nMessage:\n${message}`)}`;
        window.location.href = mailtoUrl;

        showToast('Opening your email app to send message to Umair...', 'envelope');
      }, 500);
    });
  }

  // Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ==========================================================================
   10. Toast Notification System
   ========================================================================== */
function showToast(message, iconName = 'bell') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  // Use safe DOM construction — never put message string into innerHTML
  const icon = document.createElement('i');
  icon.className = `fa-solid fa-${iconName}`;

  const text = document.createElement('span');
  text.textContent = message; // safe: renders as plain text, not HTML

  toast.appendChild(icon);
  toast.appendChild(text);

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}


