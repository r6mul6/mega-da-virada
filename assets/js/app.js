/* LottoApp — Mega da Virada 2026 */
(function () {
  "use strict";

  /* ================= CONFIG ================= */
  const CONFIG = {
    // Cole aqui o link do checkout (Kiwify, Hotmart, Cakto, etc.)
    checkoutUrl: "",
    // Meta Pixel (opcional)
    pixelId: "",
    megaDate: "2026-12-31T20:00:00-03:00",
    price: "147",
    installments: "12x R$ 17,20",
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ================= TOAST ================= */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  /* ================= TRACKING ================= */
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"];

  function utms() {
    const p = new URLSearchParams(location.search);
    const out = {};
    UTM_KEYS.forEach((k) => { const v = p.get(k); if (v) out[k] = v; });
    return out;
  }

  function withUtms(url) {
    try {
      const u = new URL(url, location.href);
      Object.entries(utms()).forEach(([k, v]) => u.searchParams.set(k, v));
      return u.toString();
    } catch { return url; }
  }

  function track(name, data) {
    try { if (window.fbq) window.fbq("track", name, data); } catch { /* ignore */ }
  }

  function initPixel() {
    if (!CONFIG.pixelId) return;
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    window.fbq("init", CONFIG.pixelId);
    track("ViewContent", { content_name: "LottoApp Mega da Virada", value: 147, currency: "BRL" });
  }

  /* ================= CHECKOUT ================= */
  function wireCheckout() {
    $$("[data-cta]").forEach((a) => {
      if (CONFIG.checkoutUrl) {
        a.setAttribute("href", withUtms(CONFIG.checkoutUrl));
        a.setAttribute("rel", "noopener");
      }
      a.addEventListener("click", () => {
        if (!CONFIG.checkoutUrl) {
          const oferta = $("#oferta");
          if (oferta) oferta.scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(() => toast("Checkout sendo liberado. Configure o link em assets/js/app.js."), 350);
          return;
        }
        track("InitiateCheckout", { content_name: "LottoApp Mega da Virada", value: 147, currency: "BRL" });
      });
    });
  }

  /* ================= PLAYER ================= */
  function wirePlayer() {
    const video = $("#vsl");
    const overlay = $("#playOverlay");
    if (!video || !overlay) return;

    const start = () => {
      overlay.classList.add("hide");
      video.controls = true;
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    overlay.addEventListener("click", start);
    video.addEventListener("ended", () => {
      overlay.classList.remove("hide");
      const hint = overlay.querySelector(".player__hint");
      if (hint) hint.textContent = "Assistir novamente";
    });
    video.addEventListener("play", () => overlay.classList.add("hide"));
  }

  /* ================= COUNTDOWN ================= */
  function wireCountdown() {
    const target = new Date(CONFIG.megaDate).getTime();
    if (Number.isNaN(target)) return;

    const top = $("#topCountdown");
    const boxes = {
      days: $('[data-cd="days"]'),
      hours: $('[data-cd="hours"]'),
      minutes: $('[data-cd="minutes"]'),
      seconds: $('[data-cd="seconds"]'),
    };

    const pad = (n) => String(n).padStart(2, "0");

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        if (top) top.textContent = "sorteio realizado";
        Object.values(boxes).forEach((b) => { if (b) b.textContent = "00"; });
        return;
      }
      const s = Math.floor(diff / 1000);
      const days = Math.floor(s / 86400);
      const hours = Math.floor((s % 86400) / 3600);
      const minutes = Math.floor((s % 3600) / 60);
      const seconds = s % 60;

      if (boxes.days) boxes.days.textContent = pad(days);
      if (boxes.hours) boxes.hours.textContent = pad(hours);
      if (boxes.minutes) boxes.minutes.textContent = pad(minutes);
      if (boxes.seconds) boxes.seconds.textContent = pad(seconds);
      if (top) top.textContent = `${days}d ${pad(hours)}h ${pad(minutes)}m`;
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ================= SIMULADOR ================= */
  function wireSimulator() {
    const btn = $("#genBtn");
    const wrap = $("#balls");
    if (!btn || !wrap) return;

    const balls = $$(".ball", wrap);

    function generate() {
      const picked = new Set();
      while (picked.size < 6) picked.add(Math.floor(Math.random() * 60) + 1);
      const nums = Array.from(picked).sort((a, b) => a - b);
      nums.forEach((n, i) => {
        const ball = balls[i];
        if (!ball) return;
        ball.classList.remove("pop");
        void ball.offsetWidth;
        ball.textContent = String(n).padStart(2, "0");
        ball.classList.add("pop");
      });
    }

    btn.addEventListener("click", generate);
  }

  /* ================= STICKY ================= */
  function wireSticky() {
    const sticky = $("#sticky");
    if (!sticky) return;
    let shown = false;
    const onScroll = () => {
      const should = window.scrollY > 620;
      if (should !== shown) {
        shown = should;
        sticky.classList.toggle("show", should);
        sticky.setAttribute("aria-hidden", should ? "false" : "true");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ================= BOOT ================= */
  function boot() {
    initPixel();
    wireCheckout();
    wirePlayer();
    wireCountdown();
    wireSimulator();
    wireSticky();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
