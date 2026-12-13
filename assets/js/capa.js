/* CAPA — vídeo de 52s antes do quiz */
(function () {
  "use strict";

  const video = document.getElementById("coverVideo");
  const play = document.getElementById("playBtn");
  const cta = document.getElementById("quizBtn");
  const skip = document.getElementById("skipBtn");
  const inner = document.querySelector(".cover-inner");
  const wrap = document.getElementById("videoWrap");
  const PARTS = ["assets/video/abertura-1.mp4", "assets/video/abertura-2.mp4"];
  let part = 0;
  let revealed = false;

  function loadPart(i) {
    part = i;
    video.src = PARTS[i];
    video.load();
  }

  function nextPart() {
    if (part < PARTS.length - 1) {
      loadPart(part + 1);
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      reveal();
    }
  }

  function start() {
    play.classList.add("hide");
    wrap.classList.add("is-playing");
    if (inner) inner.classList.add("is-playing");
    const p = video.play();
    if (p && p.catch) p.catch(() => { play.classList.remove("hide"); });
  }

  function reveal() {
    if (revealed) return;
    revealed = true;
    cta.classList.add("is-ready");
    skip.classList.remove("is-visible");
    if (inner) inner.classList.remove("is-playing");
  }

  loadPart(0);

  play.addEventListener("click", start);
  video.addEventListener("play", () => {
    play.classList.add("hide");
    if (inner) inner.classList.add("is-playing");
  });
  video.addEventListener("ended", nextPart);
  video.addEventListener("error", () => setTimeout(reveal, 1200));

  setTimeout(() => skip.classList.add("is-visible"), 5000);

  skip.addEventListener("click", () => {
    try { video.pause(); } catch (e) {}
    reveal();
  });
  cta.addEventListener("click", () => { window.location.href = "quiz.html?started=1"; });
})();
