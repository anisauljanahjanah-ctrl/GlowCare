const navbar = document.getElementById('main-navbar');
const cartPanel = document.getElementById('cart-panel');
const cartToggle = document.querySelector('.cart-toggle-btn');
const closeCart = document.querySelector('.close-cart');
const checkoutButton = document.getElementById('checkout-button');
const checkoutSection = document.getElementById('checkout');
const successSection = document.getElementById('success');
const cartItemsWrapper = document.getElementById('cart-items');
const cartSubtotal = document.getElementById('cart-subtotal');
const productSearch = document.getElementById('product-search');
const productsGrid = document.getElementById('products-grid');
const summaryItems = document.getElementById('summary-items');
const summaryTotal = document.getElementById('summary-total');
const checkoutForm = document.getElementById('checkout-form');
const orderName = document.getElementById('order-name');
const orderMethod = document.getElementById('order-method');
const paymentInstruction = document.getElementById('payment-instruction');
const orderNumber = document.getElementById('order-number');
const detailSection = document.getElementById('detail');
const detailTitle = document.getElementById('detail-title');
const detailPrice = document.getElementById('detail-price');
const detailDesc = document.getElementById('detail-desc');
const detailImage = document.getElementById('detail-image');
const detailInfoText = document.getElementById('detail-info-text');
const detailAddButton = document.getElementById('detail-add');
const detailQty = document.getElementById('detail-qty');
const increaseQty = document.getElementById('increase-qty');
const decreaseQty = document.getElementById('decrease-qty');

let cart = [];
let activeQty = 1;
let activeProduct = null;

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 16);
});

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
}

function getProductData(card) {
  return {
    title: card.dataset.title,
    price: Number(card.dataset.price),
    category: card.dataset.category,
    concerns: card.dataset.concerns,
    desc: card.dataset.desc,
    ingredients: card.dataset.ingredients,
    howto: card.dataset.howto,
    image: card.dataset.image,
    quantity: 1,
  };
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector('.cart-count').textContent = count;

  if (!cart.length) {
    cartItemsWrapper.innerHTML = '<p class="empty-cart">Belum ada produk dalam keranjang.</p>';
    checkoutButton.disabled = true;
    cartSubtotal.textContent = formatCurrency(0);
    return;
  }

  cartItemsWrapper.innerHTML = '';
  let subtotal = 0;

  cart.forEach((item) => {
    subtotal += item.price * item.quantity;
    const element = document.createElement('div');
    element.className = 'cart-item';
    element.innerHTML = `
      <strong>${item.title}</strong>
      <div>${formatCurrency(item.price * item.quantity)}</div>
      <div>Qty: ${item.quantity}</div>
    `;
    cartItemsWrapper.appendChild(element);
  });

  cartSubtotal.textContent = formatCurrency(subtotal);
  checkoutButton.disabled = false;
}

function addItemToCart(product) {
  const existing = cart.find((item) => item.title === product.title);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCart();
}

function openProductDetail(card) {
  const product = getProductData(card);
  activeProduct = product;
  activeQty = 1;
  detailQty.textContent = activeQty;
  detailTitle.textContent = product.title;
  detailPrice.textContent = formatCurrency(product.price);
  detailDesc.textContent = product.desc;
  detailImage.src = product.image;
  detailImage.alt = product.title;
  detailInfoText.textContent = `${product.desc}\nIngredients: ${product.ingredients}\nCara Pakai: ${product.howto}`;
  detailSection.classList.remove('hidden');
  detailSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderSummary() {
  summaryItems.innerHTML = '';
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cart.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'summary-row';
    row.innerHTML = `<span>${item.title} x${item.quantity}</span><span>${formatCurrency(item.price * item.quantity)}</span>`;
    summaryItems.appendChild(row);
  });
  summaryTotal.textContent = formatCurrency(subtotal + 10000);
}

productsGrid.addEventListener('click', (event) => {
  const card = event.target.closest('.product-card');
  if (!card) return;

  if (event.target.closest('.add-to-cart')) {
    addItemToCart(getProductData(card));
    return;
  }

  openProductDetail(card);
});

cartToggle.addEventListener('click', () => {
  cartPanel.classList.toggle('hidden');
});

closeCart.addEventListener('click', () => {
  cartPanel.classList.add('hidden');
});

checkoutButton.addEventListener('click', () => {
  cartPanel.classList.add('hidden');
  checkoutSection.classList.remove('hidden');
  checkoutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  renderSummary();
});

increaseQty.addEventListener('click', () => {
  activeQty += 1;
  detailQty.textContent = activeQty;
});

decreaseQty.addEventListener('click', () => {
  activeQty = activeQty > 1 ? activeQty - 1 : 1;
  detailQty.textContent = activeQty;
});

detailAddButton.addEventListener('click', () => {
  if (!activeProduct) return;
  const product = { ...activeProduct, quantity: activeQty };
  addItemToCart(product);
  cartPanel.classList.remove('hidden');
});

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(checkoutForm);
  const name = formData.get('name');
  const payment = formData.get('payment');
  orderName.textContent = name;
  orderMethod.textContent = payment;
  orderNumber.textContent = `GC${new Date().getFullYear()}${String(Math.floor(Math.random() * 9000) + 1000)}`;

  let instruction = '';
  if (payment === 'QRIS') {
    instruction = '<strong>Scan QRIS untuk menyelesaikan pembayaran.</strong> Total akan muncul di aplikasi Anda.';
  } else if (payment === 'DANA') {
    instruction = '<strong>Bayar ke DANA:</strong> 0812-3456-7890.';
  } else {
    instruction = '<strong>Pilih Bayar di Tempat saat pesanan tiba.</strong>';
  }

  paymentInstruction.innerHTML = instruction;
  checkoutSection.classList.add('hidden');
  successSection.classList.remove('hidden');
  successSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const categoryButtons = document.querySelectorAll('.category-card[data-category], .filter-pill[data-category]');
const concernButtons = document.querySelectorAll('.concern-card[data-concern], .filter-pill[data-concern]');
const productSearchInput = productSearch;

function setActiveCategory(category) {
  categoryButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.category === category || (category === 'all' && button.dataset.category === 'all'));
  });
}

function setActiveConcern(concern) {
  concernButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.concern === concern);
  });
}

function applyFilters() {
  const searchTerm = productSearchInput.value.trim().toLowerCase();
  const activeCategory = document.querySelector('.filter-pill.active')?.dataset.category || 'all';
  const activeConcerns = Array.from(document.querySelectorAll('.filter-pill[data-concern].active')).map((button) => button.dataset.concern);

  document.querySelectorAll('.product-card[data-category]').forEach((card) => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const category = card.dataset.category;
    const concerns = card.dataset.concerns.split(',');
    const matchesSearch = !searchTerm || title.includes(searchTerm);
    const matchesCategory = activeCategory === 'all' || category === activeCategory;
    const matchesConcern = activeConcerns.length === 0 || activeConcerns.some((concern) => concerns.includes(concern));
    card.style.display = matchesSearch && matchesCategory && matchesConcern ? 'flex' : 'none';
  });
}

categoryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    setActiveCategory(category);
    applyFilters();
    if (category !== 'all') {
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

concernButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const concern = button.dataset.concern;
    button.classList.toggle('active');
    applyFilters();
    if (concern) {
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

productSearchInput.addEventListener('input', applyFilters);

updateCart();
