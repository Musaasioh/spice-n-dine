import './style.css'

// Mobile Menu Toggle Logic
document.addEventListener('DOMContentLoaded', () => {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      const icon = mobileBtn.querySelector('i') || mobileBtn;
      if (navLinks.classList.contains('show')) {
        icon.innerHTML = '&#10005;'; // X
      } else {
        icon.innerHTML = '&#9776;'; // Hamburger
      }
    });
  }

  // Set active link based on current path
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === '/' && currentPath === '/') {
       link.classList.add('active');
    } else if (href !== '/' && currentPath.includes(href)) {
       link.classList.add('active');
    }
  });
});
