document.addEventListener("DOMContentLoaded", () => {
  const login = document.getElementById("login-form");
  const register = document.getElementById("register-form");
  const greeting = document.getElementById("profile-greeting");
  const orders = document.getElementById("profile-orders");
  const logout = document.getElementById("logout-button");

  register?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(register);
    GlowCare.write(GlowCare.state.userKey, { name: data.get("name"), email: data.get("email") });
    GlowCare.toast("Register berhasil");
    setTimeout(() => { location.href = "profile.html"; }, 500);
  });

  login?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(login);
    GlowCare.write(GlowCare.state.userKey, { name: "Anisa", email: data.get("email") });
    GlowCare.toast("Login berhasil");
    setTimeout(() => { location.href = "profile.html"; }, 500);
  });

  if (greeting) {
    const user = GlowCare.getUser();
    greeting.textContent = `Halo, ${user?.name || "Anisa"}`;
  }

  if (orders) {
    const data = GlowCare.getOrders();
    orders.innerHTML = data.length ? data.map((order) => `
      <div class="order-row">
        <span><strong>${order.number}</strong><br />${order.date} · ${order.payment}</span>
        <strong>${GlowCare.rupiah(order.total)}</strong>
      </div>`).join("") : '<div class="empty-state">Belum ada riwayat pesanan.</div>';
  }

  logout?.addEventListener("click", () => {
    GlowCare.write(GlowCare.state.userKey, null);
    GlowCare.toast("Logout berhasil");
    setTimeout(() => { location.href = "login.html"; }, 500);
  });
});
