/* Página de oferta — VSL, provas e checkout */
(function () {
  "use strict";

  const CONFIG = {
    // Se quiser mandar direto para um gateway, cole a URL aqui.
    checkoutUrl: "",
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const params = new URLSearchParams(location.search);

  /* personalização */
  const nome = (params.get("nome") || "").trim() || "Você";
  const perfil = (params.get("perfil") || "").trim() || "o seu perfil";
  $$("[data-nome]").forEach((el) => { el.textContent = nome; });
  $$("[data-perfil]").forEach((el) => { el.textContent = perfil; });

  /* checkout */
  function checkoutHref() {
    if (CONFIG.checkoutUrl) {
      const u = new URL(CONFIG.checkoutUrl, location.href);
      if (params.get("nome")) u.searchParams.set("nome", params.get("nome"));
      if (params.get("perfil")) u.searchParams.set("perfil", params.get("perfil"));
      return u.toString();
    }
    const u = new URL("checkout.html", location.href);
    if (params.get("nome")) u.searchParams.set("nome", params.get("nome"));
    if (params.get("perfil")) u.searchParams.set("perfil", params.get("perfil"));
    return u.toString();
  }
  $$("[data-checkout]").forEach((a) => { a.setAttribute("href", checkoutHref()); });

  /* VSL em sequência */
  const PARTS = ["m02", "m03", "m05", "m06"].map((n) => `assets/video/quiz/${n}.mp4`);
  const video = $("#offerVideo");
  const play = $("#offerPlay");
  const progress = $("#miniProgress");
  let part = 0;

  function loadPart(i) {
    part = i;
    if (!video) return;
    video.src = PARTS[i];
    video.load();
    if (progress) progress.textContent = `${i + 1} / ${PARTS.length}`;
  }

  if (video) {
    loadPart(0);
    play.addEventListener("click", () => {
      play.classList.add("hide");
      video.play().catch(() => {});
    });
    video.addEventListener("play", () => play.classList.add("hide"));
    video.addEventListener("ended", () => {
      if (part < PARTS.length - 1) {
        loadPart(part + 1);
        video.play().catch(() => {});
      }
    });
  }

  /* contagem para a Mega da Virada */
  const target = new Date("2026-12-31T20:00:00-03:00").getTime();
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
      Object.values(boxes).forEach((b) => { if (b) b.textContent = "00"; });
      return;
    }
    const s = Math.floor(diff / 1000);
    if (boxes.days) boxes.days.textContent = pad(Math.floor(s / 86400));
    if (boxes.hours) boxes.hours.textContent = pad(Math.floor((s % 86400) / 3600));
    if (boxes.minutes) boxes.minutes.textContent = pad(Math.floor((s % 3600) / 60));
    if (boxes.seconds) boxes.seconds.textContent = pad(s % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* CTA fixo após rolar */
  const sticky = $("#offerSticky");
  if (sticky) {
    let shown = false;
    const onScroll = () => {
      const should = window.scrollY > 650;
      if (should !== shown) {
        shown = should;
        sticky.classList.toggle("show", should);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
