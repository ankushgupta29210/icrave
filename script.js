const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.18,
});

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const drawerBackdrop = document.querySelector('.mobile-drawer-backdrop');
const drawerClose = document.querySelector('.drawer-close');

const closeDrawer = () => {
  navLinks?.classList.remove('open');
  drawerBackdrop?.classList.remove('show');
  menuToggle?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
};

if (menuToggle && navLinks && drawerBackdrop) {
  menuToggle.addEventListener('click', () => {
    const willOpen = navLinks.classList.toggle('open');
    drawerBackdrop.classList.toggle('show', willOpen);
    menuToggle.setAttribute('aria-expanded', String(willOpen));
    document.body.classList.toggle('menu-open', willOpen);
  });

  drawerBackdrop.addEventListener('click', closeDrawer);
  drawerClose?.addEventListener('click', closeDrawer);

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
    }
  });
}

const heroVisual = document.querySelector('.hero-visual');
window.addEventListener('mousemove', (event) => {
  if (!heroVisual) return;
  const x = (event.clientX / window.innerWidth - 0.5) * 14;
  const y = (event.clientY / window.innerHeight - 0.5) * 14;
  heroVisual.style.transform = `translate(${x * 0.8}px, ${y * 0.8}px)`;
});
