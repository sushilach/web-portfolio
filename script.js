// =========================
// Helpers and Element Queries
// =========================
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const revealElements = document.querySelectorAll('.reveal');
const timeline = document.getElementById('timeline');
const particlesContainer = document.getElementById('particles');
const yearEl = document.getElementById('year');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// =========================
// Dynamic Year in Footer
// =========================
yearEl.textContent = new Date().getFullYear();

// =========================
// Sticky Header Visual State
// =========================
const onScrollHeader = () => {
  if (window.scrollY > 8) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};

window.addEventListener('scroll', onScrollHeader);
onScrollHeader();

// =========================
// Mobile Menu Toggle
// =========================
const closeMenu = () => {
  navMenu.classList.remove('open');
  menuToggle.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
};

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 980) closeMenu();
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 980) closeMenu();
});

// =========================
// Scroll-Triggered Reveals
// =========================
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('in-view');

      if (entry.target.id === 'timeline') {
        entry.target.classList.add('animate');
      }

      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
    rootMargin: '0px 0px -60px 0px'
  }
);

if (prefersReducedMotion) {
  revealElements.forEach((el) => el.classList.add('in-view'));
  if (timeline) timeline.classList.add('animate');
} else {
  revealElements.forEach((el) => revealObserver.observe(el));
  if (timeline) revealObserver.observe(timeline);
}

// =========================
// Floating Particles in Hero
// =========================
const particleCount = 18;

if (!prefersReducedMotion && particlesContainer) {
  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';

    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 14 + 12;
    const delay = Math.random() * 10;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    particlesContainer.appendChild(particle);
  }
}

// =========================
// Close Menu on Outside Click
// =========================
document.addEventListener('click', (event) => {
  const isClickInsideMenu = navMenu.contains(event.target);
  const isClickOnToggle = menuToggle.contains(event.target);

  if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('open')) {
    closeMenu();
  }
});
