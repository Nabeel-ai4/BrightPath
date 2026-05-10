const themeToggle = document.querySelector('#theme-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const menuToggle = document.querySelector('#menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
const backToTop = document.querySelector('#back-to-top');
const faqItems = document.querySelectorAll('.faq-item');
const form = document.querySelector('#contact-form');
const inputs = document.querySelectorAll('#contact-form input, #contact-form textarea');
const revealElements = document.querySelectorAll('[data-reveal]');
const counters = document.querySelectorAll('[data-counter]');
const navLinks = document.querySelectorAll('nav a, #mobile-nav a');

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');

document.documentElement.dataset.theme = savedTheme || (prefersDark ? 'dark' : 'light');

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.dataset.theme;
  const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem('theme', nextTheme);
  themeToggle.setAttribute('aria-label', `Switch to ${currentTheme} mode`);
});

menuToggle.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }

  document.querySelectorAll('section[id]').forEach(section => {
    const top = section.offsetTop - 120;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (window.scrollY >= top && window.scrollY < top + height) {
      navLinks.forEach(link => link.classList.remove('active'));
      document.querySelectorAll(`nav a[href='#${id}'], #mobile-nav a[href='#${id}']`).forEach(activeLink => {
        activeLink.classList.add('active');
      });
    }
  });
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

faqItems.forEach(item => {
  const header = item.querySelector('.faq-header');
  header.addEventListener('click', () => {
    item.classList.toggle('open');
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
});

revealElements.forEach(el => revealObserver.observe(el));

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const targetValue = Number(counter.dataset.counter);
      const speed = 1600;
      let start = 0;
      const step = Math.ceil(targetValue / (speed / 16));

      const update = () => {
        start += step;
        if (start >= targetValue) {
          counter.textContent = targetValue;
        } else {
          counter.textContent = start;
          requestAnimationFrame(update);
        }
      };
      update();
      observer.unobserve(counter);
    }
  });
}, {
  threshold: 0.6,
});

counters.forEach(counter => counterObserver.observe(counter));

form.addEventListener('submit', event => {
  event.preventDefault();
  let valid = true;

  inputs.forEach(field => {
    const error = field.nextElementSibling;
    if (!field.value.trim()) {
      error.style.display = 'block';
      valid = false;
    } else {
      error.style.display = 'none';
    }
  });

  const emailField = form.querySelector('input[type="email"]');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailField && !emailPattern.test(emailField.value.trim())) {
    emailField.nextElementSibling.textContent = 'Please enter a valid email address.';
    emailField.nextElementSibling.style.display = 'block';
    valid = false;
  }

  if (valid) {
    form.reset();
    form.querySelector('.form-message').textContent = 'Thank you! Your message has been sent.';
    form.querySelector('.form-message').style.color = 'var(--success)';
  }
});

window.addEventListener('load', () => {
  const loader = document.querySelector('#loader');
  setTimeout(() => {
    loader.classList.add('loaded');
    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';
  }, 750);
});
