/* CAPA — vídeo de 52s antes do quiz */
(function () {
  "use strict";

  const video = document.getElementById("coverVideo");
  const play = document.getElementById("playBtn");
  const cta = document.getElementById("quizBtn");
  const skip = document.getElementById("skipBtn");
  const inner = document.querySelector(".cover-inner");
  const wrap = document.getElementById("videoWrap");
  let revealed = false;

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

  play.addEventListener("click", start);
  video.addEventListener("play", () => {
    play.classList.add("hide");
    if (inner) inner.classList.add("is-playing");
  });
  video.addEventListener("ended", reveal);
  video.addEventListener("error", () => setTimeout(reveal, 1200));

  setTimeout(() => skip.classList.add("is-visible"), 5000);

  skip.addEventListener("click", reveal);
  cta.addEventListener("click", () => { window.location.href = "quiz.html?started=1"; });
})();
