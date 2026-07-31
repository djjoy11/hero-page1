const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const header = document.querySelector('.site-header');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const revealElements = document.querySelectorAll('.reveal');

const activateNav = (id) => {
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
  });
};

const toggleHeaderScroll = () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 24);
};

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });
}

window.addEventListener('scroll', toggleHeaderScroll);
window.addEventListener('load', toggleHeaderScroll);

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');

    if (targetId && targetId.startsWith('#')) {
      event.preventDefault();
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    if (siteNav.classList.contains('open')) {
      siteNav.classList.remove('open');
    }
  });
});

if (sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activateNav(entry.target.id);
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((section) => sectionObserver.observe(section));
  activateNav(sections[0].id);
}

if (contactForm && toast) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    toast.classList.add('active');

    setTimeout(() => {
      toast.classList.remove('active');
    }, 3000);

    contactForm.reset();
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

const yearOutput = document.getElementById('currentYear');
if (yearOutput) {
  yearOutput.textContent = new Date().getFullYear();
}
