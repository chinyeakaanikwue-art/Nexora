// Tell the CSS that JavaScript is running (enables scroll animations)
document.documentElement.classList.add('js');

const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

// Open or close the mobile menu
menuToggle.addEventListener('click', function () {
  setMenu(!nav.classList.contains('open'));
});

// Close the menu after tapping a link
nav.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    setMenu(false);
  });
});

// Close the menu with the Escape key
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    setMenu(false);
  }
});

// Show the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// Fade elements in as they scroll into view
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
  revealItems.forEach(function (item) {
    item.classList.add('visible');
  });
}
