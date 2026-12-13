/* VSL Quiz — Diagnóstico da Sorte */
(function () {
  "use strict";

  const CONFIG = {
    checkoutUrl: "", // cole o link do checkout
    pixelId: "",
  };

  const VIDEOS = {
    q2: "assets/video/quiz/q2.mp4",
    q3: "assets/video/quiz/q3.mp4",
    q4: "assets/video/quiz/q4.mp4",
    analysis: "assets/video/quiz/analysis.mp4",
  };
  const MINI_VSL = ["m02", "m03", "m05", "m06"].map((n) => `assets/video/quiz/${n}.mp4`);
  const INTRO_AUDIO = {
    name: "assets/audio/quiz/name.mp3",
    q1: "assets/audio/quiz/q1.mp3",
  };
  let introAudio = null;
  let resultVideo = "";
  let miniIdx = -1;
  let revealTimer = null;
  let revealFallback = null;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  const state = {
    name: "",
    q1: null, q2: null, q3: null, q4: null,
    q1Label: "", q2Label: "", q3Label: "", q4Label: "",
    points: 0,
  };

  /* ================= tracking ================= */
  window.dataLayer = window.dataLayer || [];
  function track(event, data) {
    try { window.dataLayer.push(Object.assign({ event }, data || {})); } catch (e) {}
    try { if (window.fbq) window.fbq("trackCustom", event, data || {}); } catch (e) {}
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
    window.fbq("track", "ViewContent", { content_name: "Diagnóstico da Sorte", value: 27, currency: "BRL" });
  }

  /* ================= toast ================= */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  /* ================= som ================= */
  function activeSoundEl() {
    if (introAudio) return introAudio;
    return document.querySelector(".screen.is-active video:not([data-bg])");
  }
  function stopIntro() {
    if (introAudio) {
      try { introAudio.pause(); introAudio.currentTime = 0; } catch (e) {}
      introAudio = null;
    }
  }
  function playIntro(name) {
    stopIntro();
    const src = INTRO_AUDIO[name];
    if (!src) return;
    introAudio = new Audio(src);
    introAudio.volume = 1;
    introAudio.play().catch(() => {});
  }
  function updateSoundBtn() {
    const b = $("#soundBtn");
    if (!b) return;
    const el = activeSoundEl();
    const off = !el || el.muted;
    b.classList.toggle("off", off);
    b.setAttribute("aria-label", off ? "Ativar som" : "Desativar som");
  }
  function wireSound() {
    const b = $("#soundBtn");
    if (!b) return;
    b.addEventListener("click", () => {
      const el = activeSoundEl();
      if (!el) { toast("Este trecho não tem áudio."); return; }
      el.muted = !el.muted;
      if (!el.muted) { el.volume = 1; el.play().catch(() => {}); }
      updateSoundBtn();
      toast(el.muted ? "Som desligado" : "Som ligado");
    });
  }

  /* ================= navegação ================= */
  function show(name) {
    $$(".screen").forEach((s) => s.classList.toggle("is-active", s.dataset.screen === name));
    $$("video").forEach((v) => { try { v.pause(); } catch (e) {} });
    stopIntro();
    clearTimeout(revealTimer);
    clearTimeout(revealFallback);
    $$(".screen__inner").forEach((el) => el.classList.remove("q-wait"));

    const active = $(".screen.is-active");
    if (INTRO_AUDIO[name]) playIntro(name);
    if (name === "vsl") {
      mountMini();
    } else if (name !== "hook") {
      let cfg = null;
      if (name === "result") cfg = { src: resultVideo, reveal: true };
      else if (name === "offer") cfg = { src: "assets/video/quiz/m06.mp4", muted: true, loop: true };
      else if (name === "name") cfg = { still: "assets/img/vsl-poster.jpg" };
      else if (name === "q1") cfg = { still: "assets/img/vsl-poster.jpg", reveal: true };
      else if (VIDEOS[name]) cfg = { src: VIDEOS[name], reveal: name !== "analysis" };
      if (active && cfg) {
        if (cfg.still) mountStill(active, cfg.still, cfg);
        else if (cfg.src) mountQVideo(active, cfg.src, cfg);
      }
    }
    updateSoundBtn();

    if (name === "offer") {
      const title = $("#offerTitle");
      if (title) {
        title.textContent = state.name
          ? `${state.name}, seu acesso ao LottoApp está pronto.`
          : "Seu acesso ao LottoApp está pronto.";
      }
    }
    window.scrollTo(0, 0);
  }

  /* vídeo da apresentadora em cada etapa */
  function mountStill(screenEl, src, opts = {}) {
    if (!screenEl) return;
    let still = screenEl.querySelector(".qstill");
    if (!still) {
      still = document.createElement("div");
      still.className = "qstill";
      screenEl.prepend(still);
    }
    still.style.backgroundImage = `url('${src}')`;
    const qv = screenEl.querySelector(".qvideo");
    if (qv) qv.style.display = "none";

    if (opts.reveal) {
      const inner = screenEl.querySelector(".screen__inner");
      if (inner) {
        inner.classList.add("q-wait");
        const reveal = () => inner.classList.remove("q-wait");
        const schedule = () => {
          const d = introAudio && Number.isFinite(introAudio.duration) ? introAudio.duration : 0;
          clearTimeout(revealTimer);
          revealTimer = setTimeout(reveal, d > 1.5 ? (d - 1) * 1000 : 1200);
        };
        if (introAudio) {
          introAudio.addEventListener("loadedmetadata", schedule, { once: true });
          if (introAudio.readyState >= 1) schedule();
        }
        clearTimeout(revealFallback);
        revealFallback = setTimeout(reveal, 16000);
      }
    }
  }

  function mountQVideo(screenEl, src, opts = {}) {
    if (!screenEl) return;
    let panel = screenEl.querySelector(".qvideo");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "qvideo";
      panel.innerHTML = '<video playsinline preload="metadata"></video><button class="qvideo__play" type="button" aria-label="Assistir"><span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span></button>';
      screenEl.prepend(panel);
      const b = panel.querySelector(".qvideo__play");
      const v = panel.querySelector("video");
      b.addEventListener("click", () => { b.classList.add("hide"); v.play().catch(() => {}); });
      v.addEventListener("play", () => b.classList.add("hide"));
    }
    const vid = panel.querySelector("video");
    vid.muted = Boolean(opts.muted);
    vid.loop = Boolean(opts.loop);
    if (opts.muted) vid.dataset.bg = "1"; else delete vid.dataset.bg;
    if (vid.dataset.src !== src) {
      vid.dataset.src = src;
      vid.src = src;
      vid.load();
    }
    const btn = panel.querySelector(".qvideo__play");
    if (opts.muted) btn.classList.add("hide"); else btn.classList.remove("hide");
    const p = vid.play();
    if (p && p.catch) p.catch(() => {});

    if (opts.reveal) {
      const inner = screenEl.querySelector(".screen__inner");
      if (inner) {
        inner.classList.add("q-wait");
        const reveal = () => inner.classList.remove("q-wait");
        const onTime = () => {
          if (!Number.isFinite(vid.duration)) return;
          if (vid.currentTime >= vid.duration - 1) {
            reveal();
            vid.removeEventListener("timeupdate", onTime);
          }
        };
        vid.addEventListener("timeupdate", onTime);
        vid.addEventListener("ended", reveal, { once: true });
        clearTimeout(revealFallback);
        revealFallback = setTimeout(reveal, 16000);
      }
    }
  }

  function loadMini(i) {
    miniIdx = i;
    const vid = $("#miniVsl");
    if (!vid) return;
    vid.src = MINI_VSL[i];
    vid.dataset.src = MINI_VSL[i];
    vid.load();
    const prog = $("#miniProgress");
    if (prog) prog.textContent = `${i + 1} / ${MINI_VSL.length}`;
  }

  function mountMini() {
    const vid = $("#miniVsl");
    if (!vid) return;
    if (miniIdx < 0) loadMini(0);
    const p = vid.play();
    if (p && p.catch) p.catch(() => {});
  }

  /* ================= perfis ================= */
  const PROFILES = {
    desconfiado: {
      key: "desconfiado",
      name: "O Desconfiado",
      pct: 72,
      text: (s) =>
        `${s.name || "Você"}, você não acredita que exista padrão — e faz sentido. Até hoje, a loteria te deu poucas razões para acreditar. Mas tem um detalhe: você nunca jogou com dados. Jogou no palpite, no aniversário, no "vai que". O LottoApp não pede fé. Ele cruza 420 mil combinações e mostra o que os seus olhos não veem.`,
      goal: () => "Você não precisa acreditar. Precisa olhar.",
    },
    persistente: {
      key: "persistente",
      name: "O Persistente",
      pct: 84,
      text: (s) =>
        `${s.name || "Você"}, você já tentou de tudo: aniversário, palpite, número da sorte. E o resultado foi sempre o mesmo. Isso não é falta de sorte: é falta de padrão. Você já faz a parte mais difícil, que é tentar. O que falta é a IA que encontra onde o sorteio se repete. Você não precisa jogar mais. Precisa jogar certo.`,
      goal: () => "Você já provou que tenta. Agora prove com método.",
    },
    quase: {
      key: "quase",
      name: "O Quase Milionário",
      pct: 91,
      text: (s) =>
        `${s.name || "Você"}, você já sentiu o gostinho de ganhar — e é por isso que dói. Você sabe que é possível. O que separa você dos prêmios grandes não é sorte, é volume de análise. O LottoApp faz em 30 segundos o que você levaria anos para calcular à mão.`,
      goal: () => "Você já chegou perto. Imagina com a IA do seu lado.",
    },
    predestinado: {
      key: "predestinado",
      name: "O Predestinado",
      pct: 97,
      text: (s) =>
        `${s.name || "Você"}, você joga, já ganhou e acredita que existe padrão. Você está pronto. O que falta é a ferramenta certa. O LottoApp foi feito para pessoas como você: que já entenderam o jogo e só precisam da IA para ver o que ninguém vê.`,
      goal: () => "Você está a um passo. O passo é a ferramenta.",
    },
  };

  function profileFor(points) {
    if (points <= 2) return PROFILES.desconfiado;
    if (points <= 5) return PROFILES.persistente;
    if (points <= 7) return PROFILES.quase;
    return PROFILES.predestinado;
  }

  /* ================= análise ================= */
  function runAnalysis() {
    show("analysis");
    track("quiz_analyzing", { points: state.points });

    const ring = $(".analysis__ring");
    const pctEl = $("#analysisPct");
    const bar = $("#analysisBar");
    const text = $("#analysisText");

    let pct = 0;
    const profile = profileFor(state.points);

    const timer = setInterval(() => {
      pct = Math.min(100, pct + Math.ceil(Math.random() * 5) + 1);
      if (pctEl) pctEl.textContent = pct + "%";
      if (ring) ring.style.setProperty("--p", String(pct));
      if (bar) bar.style.width = pct + "%";
      if (text) {
        if (pct < 34) text.textContent = "Cruzando 420.000 combinações…";
        else if (pct < 67) text.textContent = "Comparando com 20 anos de sorteios…";
        else if (pct < 100) text.textContent = "Encontrando o padrão que ninguém te mostrou…";
        else text.textContent = "Quase lá. Eu já sei quem você é.";
      }
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => showResult(profile), 650);
      }
    }, 120);
  }

  /* ================= resultado ================= */
  function showResult(profile) {
    track("quiz_result", { profile: profile.name, percent: profile.pct, points: state.points });

    $("#resultHello").textContent = `${state.name || "Você"}, o seu perfil é:`;
    $("#resultProfile").textContent = profile.name;
    $("#compatPct").textContent = profile.pct + "%";
    const compat = $(".compat__ring");
    if (compat) compat.style.setProperty("--p", String(profile.pct));

    $("#resultText").textContent = profile.text(state);
    $("#resultGoal").textContent = profile.goal(state);

    resultVideo = `assets/video/quiz/result-${profile.key}.mp4`;
    show("result");
  }

  /* ================= vídeo ================= */
  function wireVideo(videoId, overlayId) {
    const video = document.getElementById(videoId);
    const overlay = document.getElementById(overlayId);
    if (!video || !overlay) return;
    overlay.addEventListener("click", () => {
      overlay.classList.add("hide");
      video.controls = true;
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    });
    video.addEventListener("play", () => overlay.classList.add("hide"));
    video.addEventListener("ended", () => {
      overlay.classList.remove("hide");
      const hint = overlay.querySelector(".player__hint");
      if (hint) hint.textContent = "Assistir novamente";
    });
  }

  /* ================= opções ================= */
  function wireOptions() {
    const order = { 1: "q2", 2: "q3", 3: "q4", 4: "analysis" };

    $$(".opt-list").forEach((list) => {
      const q = Number(list.dataset.q);
      $$(".opt-card", list).forEach((btn) => {
        btn.addEventListener("click", () => {
          if (list.dataset.locked === "1") return;
          list.dataset.locked = "1";
          $$(".opt-card", list).forEach((b) => b.classList.remove("is-selected"));
          btn.classList.add("is-selected");

          const points = Number(btn.dataset.points) || 0;
          const label = btn.dataset.label || "";
          state["q" + q] = points;
          state["q" + q + "Label"] = label;
          state.points += points;

          track("quiz_q" + q, { answer: label, points });

          if (q === 4) runAnalysis();
          else show(order[q]);
        });
      });
    });
  }

  /* ================= nome ================= */
  function wireName() {
    const input = $("#qName");
    const next = $("#nameNext");
    if (!input || !next) return;

    const go = () => {
      state.name = input.value.trim().slice(0, 40);
      track("quiz_name", { hasName: Boolean(state.name) });
      show("q1");
    };
    next.addEventListener("click", go);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  }

  /* ================= oferta ================= */
  function wireOffer() {
    const btn = $("#checkoutBtn");
    if (!btn) return;
    if (CONFIG.checkoutUrl) btn.setAttribute("href", CONFIG.checkoutUrl);

    btn.addEventListener("click", (e) => {
      if (!CONFIG.checkoutUrl) {
        e.preventDefault();
        toast("Checkout sendo liberado. Configure o link em assets/js/quiz.js.");
        return;
      }
      track("checkout_click", { profile: $("#resultProfile").textContent });
      try { if (window.fbq) window.fbq("track", "InitiateCheckout", { value: 27, currency: "BRL" }); } catch (e2) {}
    });

    const title = $("#offerTitle");
    if (title) title.textContent = `${state.name || "Seu"} acesso ao LottoApp está pronto.`;
  }

  /* ================= boot ================= */
  function boot() {
    initPixel();
    wireVideo("hookVideo", "hookPlay");
    wireSound();
    const mini = $("#miniVsl");
    const miniPlay = $("#miniPlay");
    if (mini) {
      mini.addEventListener("ended", () => {
        if (miniIdx >= 0 && miniIdx < MINI_VSL.length - 1) { loadMini(miniIdx + 1); mini.play().catch(() => {}); }
      });
      mini.addEventListener("play", () => { if (miniPlay) miniPlay.classList.add("hide"); });
    }
    if (miniPlay && mini) miniPlay.addEventListener("click", () => { miniPlay.classList.add("hide"); mini.play().catch(() => {}); });
    wireName();
    wireOptions();
    wireOffer();

    $$("[data-next]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.next;
        if (target === "vsl") track("quiz_cta", { profile: $("#resultProfile").textContent });
        show(target);
      });
    });

    track("quiz_view");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
