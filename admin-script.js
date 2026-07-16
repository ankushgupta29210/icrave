const STORAGE_KEY = 'icraveBakeryData';
const AUTH_KEY = 'icraveAdminAuth';
const OWNER_ID = 'icrave-owner';
const OWNER_PASSWORD = 'icrave2026';

const defaultData = {
  categories: ['Signature Cakes', 'Celebration Bakes', 'Daily Treats'],
  products: [
    {
      id: crypto.randomUUID(),
      title: 'Berry Bloom',
      category: 'Signature Cakes',
      price: '£42',
      flavor: 'Strawberry & Vanilla',
      occasion: 'Birthday',
      description: 'A dreamy berry-inspired layered cake with whipped cream and soft sponge.',
      image: '',
    },
    {
      id: crypto.randomUUID(),
      title: 'Midnight Melt',
      category: 'Celebration Bakes',
      price: '£48',
      flavor: 'Dark Chocolate',
      occasion: 'Luxury Celebration',
      description: 'Rich chocolate layers with silky caramel and glossy finishing.',
      image: '',
    },
    {
      id: crypto.randomUUID(),
      title: 'Sunburst Sponge',
      category: 'Daily Treats',
      price: '£28',
      flavor: 'Orange Zest',
      occasion: 'Tea Time',
      description: 'Bright citrus sponge with a fresh vanilla cream finish.',
      image: '',
    },
  ],
};

const readData = () => {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return structuredClone(defaultData);
  }

  try {
    return JSON.parse(existing);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return structuredClone(defaultData);
  }
};

const writeData = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

const categoryList = document.querySelector('#categoryList');
const productList = document.querySelector('#productList');
const categorySelect = document.querySelector('#productCategory');
const productForm = document.querySelector('#productForm');
const newCategoryInput = document.querySelector('#newCategoryInput');
const addCategoryBtn = document.querySelector('#addCategoryBtn');
const resetFormBtn = document.querySelector('#resetFormBtn');
const adminLoginForm = document.querySelector('#adminLoginForm');
const adminLoginCard = document.querySelector('#adminLoginCard');
const adminDashboard = document.querySelector('#adminDashboard');
const logoutAdminBtn = document.querySelector('#logoutAdminBtn');
const loginStatus = document.querySelector('#loginStatus');

const setAuthState = (isAuthenticated) => {
  sessionStorage.setItem(AUTH_KEY, String(isAuthenticated));

  if (adminLoginCard) adminLoginCard.classList.toggle('admin-hidden', isAuthenticated);
  if (adminDashboard) adminDashboard.classList.toggle('admin-hidden', !isAuthenticated);
  if (logoutAdminBtn) logoutAdminBtn.classList.toggle('admin-hidden', !isAuthenticated);
};

const isAuthenticated = () => sessionStorage.getItem(AUTH_KEY) === 'true';

const renderCategories = (data) => {
  if (!categoryList || !categorySelect) return;

  categoryList.innerHTML = '';
  categorySelect.innerHTML = '';

  data.categories.forEach((category) => {
    const li = document.createElement('li');
    li.className = 'category-item';
    li.innerHTML = `
      <span>${category}</span>
      <button class="btn btn-ghost delete-category" data-category="${category}">Delete</button>
    `;
    categoryList.appendChild(li);

    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
};

const renderProducts = (data) => {
  if (!productList) return;

  productList.innerHTML = '';

  data.products.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image || 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80'}" alt="${product.title}" />
      <div>
        <h4>${product.title}</h4>
        <div class="product-meta">
          <span class="meta-pill">${product.category}</span>
          <span class="meta-pill">${product.price}</span>
          <span class="meta-pill">${product.flavor}</span>
          <span class="meta-pill">${product.occasion}</span>
        </div>
        <p>${product.description}</p>
        <div class="product-actions">
          <button class="btn btn-ghost edit-product" data-id="${product.id}">Edit</button>
          <button class="btn btn-primary delete-product" data-id="${product.id}">Delete</button>
        </div>
      </div>
    `;
    productList.appendChild(card);
  });
};

const hydrateForm = (product) => {
  const idInput = document.querySelector('#productId');
  const titleInput = document.querySelector('#productTitle');
  const categorySelect = document.querySelector('#productCategory');
  const priceInput = document.querySelector('#productPrice');
  const flavorInput = document.querySelector('#productFlavor');
  const occasionInput = document.querySelector('#productOccasion');
  const descInput = document.querySelector('#productDescription');

  if (!idInput || !titleInput || !categorySelect || !priceInput || !flavorInput || !occasionInput || !descInput) return;

  idInput.value = product.id;
  titleInput.value = product.title;
  categorySelect.value = product.category;
  priceInput.value = product.price;
  flavorInput.value = product.flavor;
  occasionInput.value = product.occasion;
  descInput.value = product.description;
};

const resetForm = () => {
  productForm.reset();
  document.querySelector('#productId').value = '';
};

const loadDashboard = () => {
  if (!isAuthenticated()) {
    setAuthState(false);
    return;
  }

  const data = readData();
  renderCategories(data);
  renderProducts(data);
};

if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const enteredId = document.querySelector('#ownerId')?.value.trim();
    const enteredPassword = document.querySelector('#ownerPassword')?.value.trim();

    if (enteredId === OWNER_ID && enteredPassword === OWNER_PASSWORD) {
      setAuthState(true);
      loadDashboard();

      if (loginStatus) {
        loginStatus.textContent = 'Access granted.';
      }
    } else {
      if (loginStatus) {
        loginStatus.textContent = 'Invalid owner ID or password.';
      }
    }
  });
}

if (logoutAdminBtn) {
  logoutAdminBtn.addEventListener('click', () => {
    setAuthState(false);
    if (loginStatus) loginStatus.textContent = 'Logged out.';
    if (adminLoginForm) adminLoginForm.reset();
  });
}

if (addCategoryBtn) {
  addCategoryBtn.addEventListener('click', () => {
    const name = newCategoryInput.value.trim();
    if (!name) return;

    const data = readData();
    if (!data.categories.includes(name)) {
      data.categories.push(name);
      writeData(data);
      loadDashboard();
    }

    newCategoryInput.value = '';
  });
}

if (categoryList) {
  categoryList.addEventListener('click', (event) => {
    const target = event.target;
    if (!target.classList.contains('delete-category')) return;

    const category = target.dataset.category;
    const data = readData();
    data.categories = data.categories.filter((item) => item !== category);
    data.products = data.products.filter((product) => product.category !== category);
    writeData(data);
    loadDashboard();
  });
}

if (productList) {
  productList.addEventListener('click', (event) => {
    const target = event.target;
    const data = readData();

    if (target.classList.contains('delete-product')) {
      const id = target.dataset.id;
      data.products = data.products.filter((product) => product.id !== id);
      writeData(data);
      loadDashboard();
    }

    if (target.classList.contains('edit-product')) {
      const id = target.dataset.id;
      const selected = data.products.find((product) => product.id === id);
      if (selected) hydrateForm(selected);
    }
  });
}

if (productForm) {
  productForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const fileInput = document.querySelector('#productImageFile');
    const data = readData();
    const productId = document.querySelector('#productId').value;

    const productPayload = {
      id: productId || crypto.randomUUID(),
      title: document.querySelector('#productTitle').value.trim(),
      category: document.querySelector('#productCategory').value,
      price: document.querySelector('#productPrice').value.trim(),
      flavor: document.querySelector('#productFlavor').value.trim(),
      occasion: document.querySelector('#productOccasion').value.trim(),
      description: document.querySelector('#productDescription').value.trim(),
      image: '',
    };

    if (fileInput.files[0]) {
      const file = fileInput.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        productPayload.image = String(reader.result);
        const existingIndex = data.products.findIndex((product) => product.id === productPayload.id);
        if (existingIndex >= 0) {
          data.products[existingIndex] = productPayload;
        } else {
          data.products.unshift(productPayload);
        }
        writeData(data);
        loadDashboard();
        resetForm();
      };
      reader.readAsDataURL(file);
      return;
    }

    const existingIndex = data.products.findIndex((product) => product.id === productPayload.id);
    if (existingIndex >= 0) {
      productPayload.image = data.products[existingIndex].image;
      data.products[existingIndex] = productPayload;
    } else {
      data.products.unshift(productPayload);
    }

    writeData(data);
    loadDashboard();
    resetForm();
  });
}

if (resetFormBtn) {
  resetFormBtn.addEventListener('click', resetForm);
}

setAuthState(isAuthenticated());
loadDashboard();
