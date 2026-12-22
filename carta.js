if (sessionStorage.getItem("birthday-letter-unlocked") !== "true") {
  window.location.replace("index.html");
} else {
  window.scrollTo(0, 0);

  const playButton = document.querySelector("#play-button");
  const playIcon = document.querySelector("#play-icon");
  const playerState = document.querySelector("#player-state");
  const progressBar = document.querySelector("#progress-bar");
  const volumeButton = document.querySelector("#volume-button");
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  let audioContext;
  let masterGain;
  let sequenceTimer;
  let progressTimer;
  let noteIndex = 0;
  let isPlaying = false;
  let isMuted = false;
  let elapsed = 0;

  const melody = [
    523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392,
    440, 523.25, 659.25, 523.25, 493.88, 440, 392, 440
  ];
  const beatMs = 220;

  function playNote() {
    if (!audioContext || !masterGain || !isPlaying) return;

    const oscillator = audioContext.createOscillator();
    const noteGain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = "square";
    oscillator.frequency.value = melody[noteIndex % melody.length];
    noteIndex += 1;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.065, now + 0.015);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + beatMs / 1000 * 0.82);
    oscillator.connect(noteGain);
    noteGain.connect(masterGain);
    oscillator.start(now);
    oscillator.stop(now + beatMs / 1000 * 0.85);
  }

  function updateControls() {
    playIcon.textContent = isPlaying ? "Ⅱ" : "▶";
    playButton.setAttribute("aria-label", isPlaying ? "Pausar música" : "Reproducir música");
    playerState.textContent = isPlaying ? "Reproduciendo" : "En pausa";
  }

  async function startMusic() {
    if (!AudioContextClass) {
      playerState.textContent = "Audio no disponible";
      playButton.disabled = true;
      return;
    }

    try {
      if (!audioContext) {
        audioContext = new AudioContextClass();
        masterGain = audioContext.createGain();
        masterGain.gain.value = isMuted ? 0 : 0.22;
        masterGain.connect(audioContext.destination);
      }

      await audioContext.resume();
      isPlaying = true;
      playNote();
      sequenceTimer = window.setInterval(playNote, beatMs);
      progressTimer = window.setInterval(() => {
        elapsed = (elapsed + 1) % 16;
        progressBar.style.width = `${(elapsed / 16) * 100}%`;
      }, 1000);
      updateControls();
    } catch (error) {
      playerState.textContent = "Toca reproducir para escuchar";
      console.error("No se pudo iniciar la melodía:", error);
    }
  }

  function pauseMusic() {
    isPlaying = false;
    window.clearInterval(sequenceTimer);
    window.clearInterval(progressTimer);
    if (audioContext) audioContext.suspend();
    updateControls();
  }

  playButton.addEventListener("click", () => {
    if (isPlaying) pauseMusic();
    else startMusic();
  });

  volumeButton.addEventListener("click", () => {
    isMuted = !isMuted;
    if (masterGain) masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.22, audioContext.currentTime, 0.03);
    volumeButton.setAttribute("aria-pressed", String(isMuted));
    volumeButton.setAttribute("aria-label", isMuted ? "Activar sonido" : "Silenciar música");
    volumeButton.textContent = isMuted ? "♪̸" : "♫";
  });

  startMusic();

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
