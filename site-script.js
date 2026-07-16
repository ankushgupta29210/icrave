const STORAGE_KEY = 'icraveBakeryData';

const readData = () => {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) return { categories: [], products: [] };
  try {
    return JSON.parse(existing);
  } catch {
    return { categories: [], products: [] };
  }
};

const createGallery = () => {
  const gallery = document.querySelector('#galleryGrid');
  if (!gallery) return;

  const data = readData();
  const products = data.products || [];

  if (!products.length) {
    gallery.innerHTML = `
      <div class="gallery-item reveal large"><span>🍰</span></div>
      <div class="gallery-item reveal"><span>🎀</span></div>
      <div class="gallery-item reveal"><span>🫶</span></div>
      <div class="gallery-item reveal"><span>🍓</span></div>
      <div class="gallery-item reveal"><span>🎂</span></div>
    `;
    return;
  }

  gallery.innerHTML = '';
  products.slice(0, 5).forEach((product, index) => {
    const card = document.createElement('article');
    card.className = `gallery-item reveal ${index === 0 ? 'large' : ''}`;
    card.innerHTML = `
      <img src="${product.image || ''}" alt="${product.title}" />
      <div class="gallery-copy">
        <strong>${product.title}</strong>
        <span>${product.price}</span>
      </div>
    `;
    gallery.appendChild(card);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
};

createGallery();
