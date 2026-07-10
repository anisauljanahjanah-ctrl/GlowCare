const GlowCare = (() => {
  const products = [
    { id: "hydra-cleanser", name: "Hydra Cleanser", category: "cleanser", concerns: ["hydration", "sensitive"], price: 89000, rating: 4.9, sold: 840, badge: "Cleanser", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=80", desc: "Pembersih lembut yang membersihkan tanpa membuat kulit terasa kering.", ingredients: "Glycerin, Centella Asiatica, Green Tea", howto: "Pakai pagi dan malam, pijat lembut, lalu bilas." },
    { id: "dewy-glow-toner", name: "Dewy Glow Toner", category: "toner", concerns: ["brightening", "hydration"], price: 109000, rating: 4.8, sold: 630, badge: "Toner", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80", desc: "Toner segar untuk menjaga kelembapan dan tampilan kulit bercahaya.", ingredients: "Hyaluronic Acid, Rose Water, Niacinamide", howto: "Tuang ke kapas atau telapak tangan setelah mencuci wajah." },
    { id: "acne-care-serum", name: "Acne Care Serum", category: "serum", concerns: ["acne", "sensitive"], price: 129000, rating: 4.9, sold: 980, badge: "Best Seller", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80", desc: "Serum ringan untuk membantu merawat kulit berjerawat dan menjaga keseimbangan kulit.", ingredients: "Niacinamide, Zinc PCA, Panthenol", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    { id: "glow-barrier-cream", name: "Glow Barrier Cream", category: "moisturizer", concerns: ["hydration", "antiaging"], price: 149000, rating: 5, sold: 1120, badge: "Moisturizer", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=80", desc: "Pelembap ringan untuk membantu menjaga skin barrier tetap nyaman.", ingredients: "Ceramide, Squalane, Peptides", howto: "Oleskan merata setelah serum pada pagi dan malam." },
    { id: "sun-defense-spf50", name: "Sun Defense SPF50", category: "sunscreen", concerns: ["sun", "sensitive"], price: 139000, rating: 4.7, sold: 710, badge: "Sunscreen", image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=700&q=80", desc: "Sunscreen harian dengan tekstur ringan dan nyaman untuk aktivitas luar ruang.", ingredients: "Zinc Oxide, Vitamin E, Hyaluronic Acid", howto: "Gunakan dua ruas jari setiap pagi dan reapply bila perlu." },
    { id: "overnight-repair-mask", name: "Overnight Repair Mask", category: "mask", concerns: ["hydration", "antiaging"], price: 119000, rating: 4.8, sold: 540, badge: "Face Mask", image: "https://images.unsplash.com/photo-1608571424352-9261a1e1e6e8?auto=format&fit=crop&w=700&q=80", desc: "Sleeping mask untuk membantu kulit terasa lebih lembut saat bangun.", ingredients: "Bakuchiol, Ceramide, Squalane", howto: "Gunakan sebagai step terakhir sebelum tidur." },
    { id: "bright-drop-serum", name: "Bright Drop Serum", category: "serum", concerns: ["brightening"], price: 135000, rating: 4.8, sold: 690, badge: "Brightening", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=80", desc: "Serum pencerah untuk membantu meratakan tampilan warna kulit.", ingredients: "Alpha Arbutin, Niacinamide, Licorice", howto: "Pakai malam hari dan lanjutkan sunscreen di pagi hari." },
    { id: "calm-cloud-cream", name: "Calm Cloud Cream", category: "moisturizer", concerns: ["sensitive", "hydration"], price: 125000, rating: 4.7, sold: 410, badge: "Sensitive", image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=700&q=80", desc: "Cream lembut untuk kulit yang mudah terasa kering dan kemerahan.", ingredients: "Oat, Panthenol, Allantoin", howto: "Oleskan tipis saat kulit terasa membutuhkan kelembapan." }
  ];

  const state = {
    cartKey: "glowcare_cart",
    wishlistKey: "glowcare_wishlist",
    userKey: "glowcare_user",
    ordersKey: "glowcare_orders",
    voucherKey: "glowcare_voucher"
  };

  const rupiah = (value) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
  const read = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const findProduct = (id) => products.find((product) => product.id === id) || products[0];

  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2200);
  }

  function getCart() { return read(state.cartKey, []); }
  function setCart(cart) { write(state.cartKey, cart); updateBadges(); }
  function getWishlist() { return read(state.wishlistKey, []); }
  function setWishlist(ids) { write(state.wishlistKey, ids); updateBadges(); }
  function getUser() { return read(state.userKey, null); }
  function getOrders() { return read(state.ordersKey, []); }

  function cartTotals() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const voucher = read(state.voucherKey, null);
    const discount = voucher === "GLOW15" ? Math.round(subtotal * 0.15) : 0;
    const shipping = subtotal > 0 ? 10000 : 0;
    return { subtotal, discount, shipping, total: Math.max(subtotal - discount + shipping, 0) };
  }

  function updateBadges() {
    const cartCount = getCart().reduce((sum, item) => sum + item.qty, 0);
    const wishlistCount = getWishlist().length;
    document.querySelectorAll(".cart-count").forEach((el) => { el.textContent = cartCount; });
    document.querySelectorAll(".wishlist-count").forEach((el) => { el.textContent = wishlistCount; });
  }

  function addToCart(id, qty = 1) {
    const product = findProduct(id);
    const cart = getCart();
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.qty += qty;
    else cart.push({ id, name: product.name, price: product.price, image: product.image, qty });
    setCart(cart);
    toast("Produk ditambahkan ke keranjang");
  }

  function toggleWishlist(id) {
    const wishlist = getWishlist();
    const next = wishlist.includes(id) ? wishlist.filter((item) => item !== id) : [...wishlist, id];
    setWishlist(next);
    toast(next.includes(id) ? "Produk masuk wishlist" : "Produk dihapus dari wishlist");
    return next.includes(id);
  }

  function productCard(product) {
    const active = getWishlist().includes(product.id) ? "active" : "";
    return `
      <article class="product-card" data-id="${product.id}" data-category="${product.category}" data-concerns="${product.concerns.join(",")}">
        <a class="product-image" href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" />
        </a>
        <button class="wishlist-btn ${active}" type="button" data-wishlist="${product.id}" aria-label="Tambah wishlist">❤️</button>
        <div class="product-body">
          <span class="section-kicker">${product.badge}</span>
          <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
          <div class="rating">★★★★★ <span>${product.rating}</span></div>
          <div class="product-meta"><strong class="price">${rupiah(product.price)}</strong><span>${product.sold} sold</span></div>
          <div class="product-actions">
            <button class="btn btn-secondary" type="button" data-cart="${product.id}">Add Cart</button>
            <a class="btn btn-primary" href="product.html?id=${product.id}">Detail</a>
          </div>
        </div>
      </article>`;
  }

  function bindProductActions(scope = document) {
    scope.querySelectorAll("[data-cart]").forEach((button) => {
      button.addEventListener("click", () => addToCart(button.dataset.cart));
    });
    scope.querySelectorAll("[data-wishlist]").forEach((button) => {
      button.addEventListener("click", () => {
        const active = toggleWishlist(button.dataset.wishlist);
        button.classList.toggle("active", active);
      });
    });
  }

  function renderHome() {
    const target = document.getElementById("home-best-products");
    if (!target) return;
    target.innerHTML = products.slice().sort((a, b) => b.sold - a.sold).slice(0, 4).map(productCard).join("");
    bindProductActions(target);
  }

  function renderShop() {
    const target = document.getElementById("shop-products");
    if (!target) return;
    const search = document.getElementById("shop-search");
    const sort = document.getElementById("sort-products");
    const params = new URLSearchParams(location.search);
    const selected = { category: params.get("category") || "all", concern: params.get("concern") || "", query: (params.get("q") || "").toLowerCase() };
    if (params.get("sort")) sort.value = params.get("sort");
    if (search && selected.query) search.value = selected.query;

    function paint() {
      let list = products.filter((product) => {
        const matchCategory = selected.category === "all" || product.category === selected.category;
        const matchConcern = !selected.concern || product.concerns.includes(selected.concern);
        const matchSearch = !selected.query || product.name.toLowerCase().includes(selected.query) || product.badge.toLowerCase().includes(selected.query);
        return matchCategory && matchConcern && matchSearch;
      });
      if (sort.value === "low") list.sort((a, b) => a.price - b.price);
      if (sort.value === "high") list.sort((a, b) => b.price - a.price);
      if (sort.value === "rating") list.sort((a, b) => b.rating - a.rating);
      if (sort.value === "best") list.sort((a, b) => b.sold - a.sold);
      target.innerHTML = list.length ? list.map(productCard).join("") : '<div class="empty-state">Produk tidak ditemukan.</div>';
      document.getElementById("result-title").textContent = selected.category === "all" ? "Semua Produk" : selected.category[0].toUpperCase() + selected.category.slice(1);
      bindProductActions(target);
    }

    document.querySelectorAll("[data-filter='category']").forEach((button) => {
      button.classList.toggle("active", button.dataset.value === selected.category);
      button.addEventListener("click", () => {
        selected.category = button.dataset.value;
        document.querySelectorAll("[data-filter='category']").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        paint();
      });
    });
    document.querySelectorAll("[data-filter='concern']").forEach((button) => {
      button.classList.toggle("active", button.dataset.value === selected.concern);
      button.addEventListener("click", () => {
        selected.concern = selected.concern === button.dataset.value ? "" : button.dataset.value;
        document.querySelectorAll("[data-filter='concern']").forEach((item) => item.classList.remove("active"));
        if (selected.concern) button.classList.add("active");
        paint();
      });
    });
    search?.addEventListener("input", () => { selected.query = search.value.trim().toLowerCase(); paint(); });
    sort?.addEventListener("change", paint);
    paint();
  }

  function renderProduct() {
    const target = document.getElementById("product-detail");
    if (!target) return;
    const product = findProduct(new URLSearchParams(location.search).get("id"));
    target.innerHTML = `
      <img class="detail-image" src="${product.image}" alt="${product.name}" />
      <section class="detail-panel">
        <p class="section-kicker">${product.badge}</p>
        <h1>${product.name}</h1>
        <div class="rating">★★★★★ ${product.rating}</div>
        <h2 class="price">${rupiah(product.price)}</h2>
        <p>${product.desc}</p>
        <div class="qty-control"><button type="button" id="qty-minus">-</button><span id="qty-value">1</span><button type="button" id="qty-plus">+</button></div>
        <div class="hero-actions">
          <button class="btn btn-primary" type="button" id="detail-cart">Add Cart</button>
          <button class="btn btn-secondary" type="button" id="detail-buy">Buy Now</button>
          <button class="btn btn-secondary" type="button" data-wishlist="${product.id}">❤️ Wishlist</button>
        </div>
        <div class="detail-tabs">
          <button class="active" type="button" data-tab="${product.desc}">Deskripsi</button>
          <button type="button" data-tab="${product.ingredients}">Ingredients</button>
          <button type="button" data-tab="${product.howto}">Cara Pakai</button>
        </div>
        <p class="detail-copy" id="detail-copy">${product.desc}</p>
      </section>`;
    let qty = 1;
    const qtyValue = document.getElementById("qty-value");
    document.getElementById("qty-minus").addEventListener("click", () => { qty = Math.max(1, qty - 1); qtyValue.textContent = qty; });
    document.getElementById("qty-plus").addEventListener("click", () => { qty += 1; qtyValue.textContent = qty; });
    document.getElementById("detail-cart").addEventListener("click", () => addToCart(product.id, qty));
    document.getElementById("detail-buy").addEventListener("click", () => { addToCart(product.id, qty); location.href = "cart.html"; });
    document.querySelectorAll("[data-tab]").forEach((tab) => tab.addEventListener("click", () => {
      document.querySelectorAll("[data-tab]").forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("detail-copy").textContent = tab.dataset.tab;
    }));
    bindProductActions(target);
  }

  function renderSuccess() {
    const target = document.getElementById("success-card");
    if (!target) return;
    const order = getOrders()[0];
    target.innerHTML = order ? `
      <div class="check">✓</div>
      <p class="section-kicker">Order Success</p>
      <h1>Terima kasih, ${order.name}!</h1>
      <p>Pesanan ${order.number} berhasil dibuat dengan pembayaran ${order.payment}.</p>
      <h2>${rupiah(order.total)}</h2>
      <p>${order.payment === "QRIS" ? "Scan QRIS simulasi di aplikasi pembayaran kamu." : order.payment === "DANA" ? "Transfer DANA ke 0812-3456-7890." : "Bayar cash saat paket tiba."}</p>
      <a class="btn btn-primary" href="profile.html">Lihat Riwayat</a>
    ` : `<div class="check">✓</div><h1>Order Success</h1><p>Belum ada detail pesanan.</p><a class="btn btn-primary" href="shop.html">Belanja Lagi</a>`;
  }

  function initShell() {
    document.getElementById("site-header")?.classList.toggle("scrolled", scrollY > 12);
    addEventListener("scroll", () => document.getElementById("site-header")?.classList.toggle("scrolled", scrollY > 12));
    document.getElementById("global-search")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") location.href = `shop.html?q=${encodeURIComponent(event.target.value)}`;
    });
    document.querySelector(".newsletter-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      toast("Terima kasih sudah subscribe");
    });
    document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
      event.preventDefault();
      toast("Pesan berhasil dikirim");
    });
    updateBadges();
  }

  function init() {
    initShell();
    renderHome();
    renderShop();
    renderProduct();
    renderSuccess();
  }

  return { products, rupiah, read, write, state, getCart, setCart, cartTotals, addToCart, getWishlist, productCard, bindProductActions, toast, getUser, getOrders, init };
})();

document.addEventListener("DOMContentLoaded", GlowCare.init);
