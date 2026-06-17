(function () {
  'use strict';

  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navClose = document.getElementById('navClose');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');
  const navLinks = document.querySelectorAll('.navbar__link');

  function openMenu() {
    navMenu.classList.add('navbar__nav--open');
    navToggle.classList.add('navbar__toggle--active');
    navOverlay.classList.add('navbar__overlay--visible');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navMenu.classList.remove('navbar__nav--open');
    navToggle.classList.remove('navbar__toggle--active');
    navOverlay.classList.remove('navbar__overlay--visible');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (navMenu.classList.contains('navbar__nav--open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  navToggle.addEventListener('click', toggleMenu);

  if (navClose) {
    navClose.addEventListener('click', closeMenu);
  }

  navOverlay.addEventListener('click', closeMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();

      navLinks.forEach(function (l) {
        l.classList.remove('navbar__link--active');
      });
      link.classList.add('navbar__link--active');
    });
  });

  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('navbar__nav--open')) {
      closeMenu();
    }
  });
})();
