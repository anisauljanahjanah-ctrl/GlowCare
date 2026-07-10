document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("cart-page-items");
  const totals = document.getElementById("cart-totals");
  const voucher = document.getElementById("voucher-code");
  const apply = document.getElementById("apply-voucher");
  if (!list || !totals) return;

  function render() {
    const cart = GlowCare.getCart();
    if (!cart.length) {
      list.innerHTML = '<div class="empty-state">Keranjang masih kosong.</div>';
      totals.innerHTML = "";
      return;
    }
    list.innerHTML = cart.map((item) => `
      <div class="cart-row">
        <div class="cart-item-line">
          <img src="${item.image}" alt="${item.name}" />
          <div><strong>${item.name}</strong><p>${GlowCare.rupiah(item.price)}</p></div>
          <div class="mini-actions">
            <button data-minus="${item.id}" type="button">-</button>
            <strong>${item.qty}</strong>
            <button data-plus="${item.id}" type="button">+</button>
            <button data-remove="${item.id}" type="button">×</button>
          </div>
        </div>
        <strong>${GlowCare.rupiah(item.price * item.qty)}</strong>
      </div>`).join("");
    const summary = GlowCare.cartTotals();
    totals.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><strong>${GlowCare.rupiah(summary.subtotal)}</strong></div>
      <div class="summary-row"><span>Diskon</span><strong>-${GlowCare.rupiah(summary.discount)}</strong></div>
      <div class="summary-row"><span>Ongkir</span><strong>${GlowCare.rupiah(summary.shipping)}</strong></div>
      <div class="summary-row total"><span>Total</span><strong>${GlowCare.rupiah(summary.total)}</strong></div>`;
  }

  list.addEventListener("click", (event) => {
    const cart = GlowCare.getCart();
    const id = event.target.dataset.plus || event.target.dataset.minus || event.target.dataset.remove;
    if (!id) return;
    const next = cart.map((item) => {
      if (item.id !== id) return item;
      if (event.target.dataset.plus) return { ...item, qty: item.qty + 1 };
      if (event.target.dataset.minus) return { ...item, qty: Math.max(1, item.qty - 1) };
      return item;
    }).filter((item) => item.id !== event.target.dataset.remove);
    GlowCare.setCart(next);
    render();
  });

  apply?.addEventListener("click", () => {
    if (voucher.value.trim().toUpperCase() === "GLOW15") {
      GlowCare.write(GlowCare.state.voucherKey, "GLOW15");
      GlowCare.toast("Voucher GLOW15 aktif");
    } else {
      GlowCare.write(GlowCare.state.voucherKey, null);
      GlowCare.toast("Voucher tidak tersedia");
    }
    render();
  });

  render();
});
