if (sessionStorage.getItem("birthday-letter-unlocked") !== "true") {
  window.location.replace("index.html");
} else {
  window.scrollTo(0, 0);

  const playButton = document.querySelector("#play-button");
  const playIcon = document.querySelector("#play-icon");
  const playerState = document.querySelector("#player-state");
  const progressBar = document.querySelector("#progress-bar");
  const volumeButton = document.querySelector("#volume-button");
  const audio = new Audio("songs/pxndx.mp3");
  audio.preload = "auto";

  let isPlaying = false;
  let isMuted = false;

  function updateControls() {
    playIcon.textContent = isPlaying ? "Ⅱ" : "▶";
    playButton.setAttribute("aria-label", isPlaying ? "Pausar música" : "Reproducir música");
    playerState.textContent = isPlaying ? "Reproduciendo" : "En pausa";
  }

  async function startMusic() {
    try {
      await audio.play();
      isPlaying = !audio.paused;
      updateControls();
    } catch (error) {
      playerState.textContent = "Toca la página para escuchar";
    }
  }

  function pauseMusic() {
    audio.pause();
    isPlaying = false;
    updateControls();
  }

  playButton.addEventListener("click", () => {
    if (isPlaying) pauseMusic();
    else startMusic();
  });

  volumeButton.addEventListener("click", () => {
    isMuted = !isMuted;
    audio.muted = isMuted;
    volumeButton.setAttribute("aria-pressed", String(isMuted));
    volumeButton.setAttribute("aria-label", isMuted ? "Activar sonido" : "Silenciar música");
    volumeButton.textContent = isMuted ? "♪̸" : "♫";
  });

  audio.addEventListener("play", () => {
    isPlaying = true;
    updateControls();
  });

  audio.addEventListener("pause", () => {
    isPlaying = false;
    updateControls();
  });

  audio.addEventListener("timeupdate", () => {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    progressBar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  });

  audio.addEventListener("ended", () => {
    progressBar.style.width = "0%";
  });

  startMusic();

  const startOnFirstGesture = (event) => {
    if (event.target instanceof Element && event.target.closest("#play-button, #volume-button")) return;
    if (audio.paused) startMusic();
  };
  document.addEventListener("pointerdown", startOnFirstGesture, { once: true });
  document.addEventListener("keydown", startOnFirstGesture, { once: true });

  const ball = document.querySelector("#pokeball");
  const choice = document.querySelector("#letter-choice");
  const choiceSlot = document.querySelector("#letter-choice-slot");

  if (ball) {
    let revealed = false;

    const revealChoice = () => {
      if (revealed) return;
      revealed = true;
      choiceSlot?.classList.add("is-open");

      if (choice) {
        choice.classList.add("is-visible");
        choice.setAttribute("aria-hidden", "false");
      }
    };

    const trigger = () => {
      if (ball.classList.contains("is-animating")) return;
      ball.classList.remove("pokeball-tapped");
      ball.classList.remove("is-animating");
      void ball.offsetWidth;

      if (revealed) {
        ball.classList.add("pokeball-tapped");
        return;
      }

      ball.classList.add("is-animating");
    };

    ball.addEventListener("click", trigger);
    ball.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger();
      }
    });
    ball.addEventListener("animationend", (event) => {
      if (event.animationName === "catch") {
        revealChoice();
        ball.classList.remove("is-animating");
      }
      if (event.animationName === "pokeball-tap") {
        ball.classList.remove("pokeball-tapped");
      }
    });
  }
}
