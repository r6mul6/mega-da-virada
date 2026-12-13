/* CHECKOUT — conclusão do funil */
(function () {
  "use strict";

  const CONFIG = {
    // Se usar um gateway, cole a URL aqui (Kiwify, Hotmart, Cakto, etc.)
    checkoutUrl: "",
  };

  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const nome = (params.get("nome") || "").trim();
  const perfil = (params.get("perfil") || "").trim();

  /* personalização */
  if (nome) {
    const nameEl = $("#fName");
    if (nameEl) nameEl.value = nome;
    document.querySelectorAll("[data-nome]").forEach((el) => { el.textContent = nome; });
  }

  const back = $("#backOffer");
  if (back) {
    const u = new URL("oferta.html", location.href);
    if (nome) u.searchParams.set("nome", nome);
    if (perfil) u.searchParams.set("perfil", perfil);
    back.href = u.toString();
  }

  /* pagamento */
  let pay = "pix";
  document.querySelectorAll("#pays .pay").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#pays .pay").forEach((x) => x.classList.remove("is-on"));
      b.classList.add("is-on");
      pay = b.dataset.pay;
    });
  });

  /* reserva 15 min */
  const reserveEl = $("#reserve");
  let left = 15 * 60;
  if (reserveEl) {
    const tick = () => {
      const m = String(Math.floor(left / 60)).padStart(2, "0");
      const s = String(left % 60).padStart(2, "0");
      reserveEl.textContent = `${m}:${s}`;
      if (left > 0) left--;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* toast */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* envio */
  const form = $("#payForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fName").value.trim();
    const email = $("#fEmail").value.trim();
    const consent = $("#consent").checked;

    if (!name) { toast("Digite o seu nome."); $("#fName").focus(); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast("Digite um e-mail válido."); $("#fEmail").focus(); return; }
    if (!consent) { toast("Marque o consentimento para continuar."); return; }

    if (CONFIG.checkoutUrl) {
      const u = new URL(CONFIG.checkoutUrl, location.href);
      u.searchParams.set("nome", name);
      u.searchParams.set("email", email);
      if (perfil) u.searchParams.set("perfil", perfil);
      window.location.href = u.toString();
      return;
    }

    const btn = $("#payBtn");
    btn.disabled = true;
    btn.textContent = "Processando…";
    setTimeout(() => {
      const u = new URL("obrigado.html", location.href);
      u.searchParams.set("nome", name);
      if (perfil) u.searchParams.set("perfil", perfil);
      window.location.href = u.toString();
    }, 900);
  });
})();
