document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("wishlist-products");
  if (!target) return;
  const ids = GlowCare.getWishlist();
  const items = GlowCare.products.filter((product) => ids.includes(product.id));
  target.innerHTML = items.length ? items.map(GlowCare.productCard).join("") : '<div class="empty-state">Wishlist masih kosong.</div>';
  GlowCare.bindProductActions(target);
});
