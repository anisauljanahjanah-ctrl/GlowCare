document.addEventListener("DOMContentLoaded", () => {
  const summary = document.getElementById("checkout-summary");
  const form = document.getElementById("checkout-form");
  if (!summary || !form) return;

  function renderSummary() {
    const cart = GlowCare.getCart();
    const totals = GlowCare.cartTotals();
    summary.innerHTML = cart.length ? `
      ${cart.map((item) => `<div class="summary-row"><span>${item.name} x${item.qty}</span><strong>${GlowCare.rupiah(item.price * item.qty)}</strong></div>`).join("")}
      <div class="summary-row"><span>Ongkir</span><strong>${GlowCare.rupiah(totals.shipping)}</strong></div>
      <div class="summary-row"><span>Diskon</span><strong>-${GlowCare.rupiah(totals.discount)}</strong></div>
      <div class="summary-row total"><span>Total</span><strong>${GlowCare.rupiah(totals.total)}</strong></div>
    ` : '<div class="empty-state">Belum ada produk. Tambahkan produk dari halaman shop.</div>';
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const cart = GlowCare.getCart();
    if (!cart.length) {
      GlowCare.toast("Keranjang masih kosong");
      return;
    }
    const data = new FormData(form);
    const order = {
      number: `GC-${Date.now().toString().slice(-6)}`,
      name: data.get("name"),
      payment: data.get("payment"),
      total: GlowCare.cartTotals().total,
      items: cart,
      date: new Date().toLocaleDateString("id-ID")
    };
    GlowCare.write(GlowCare.state.ordersKey, [order, ...GlowCare.getOrders()]);
    GlowCare.setCart([]);
    location.href = "success.html";
  });

  renderSummary();
});
