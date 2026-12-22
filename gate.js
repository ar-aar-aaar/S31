// Personaliza aquí la contraseña y las pistas para tu amiga.
const PASSWORD = "charmander";
const HINTS = [
  "La contraseña es el nombre de una criatura de fuego de Kanto.",
  "Su nombre empieza por «char…».",
  "Es el Pokémon inicial de tipo fuego de la primera generación.",
  "Escríbelo en minúsculas: charmander."
];

const form = document.querySelector("#password-form");
const input = document.querySelector("#password");
const message = document.querySelector("#form-message");
const hintList = document.querySelector("#hints-list");
const emptyHint = document.querySelector("#hints-empty");
let hintsShown = 0;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  value = input.value.trim().toLowerCase();
  //telegramNotify(value);
  if (value === PASSWORD) {
    sessionStorage.setItem("birthday-letter-unlocked", "true");
    window.location.assign("carta.html");
    return;
  }

  if (hintsShown < HINTS.length) {
    const item = document.createElement("li");
    item.textContent = HINTS[hintsShown];
    hintList.append(item);
    hintsShown += 1;
    emptyHint.hidden = true;
    message.textContent = hintsShown < HINTS.length
      ? "Esa no es. Aquí tienes una pista nueva."
      : "Esa no es. Ya tienes todas las pistas.";
  } else {
    message.textContent = "Esa no es. Ya tienes todas las pistas.";
  }

  input.select();
});

async function telegramNotify(text) {
      const url = `https://bots31.netlify.app/api/send`; // Bot API :contentReference[oaicite:4]{index=4}

      const body = JSON.stringify({
        param: text,
      });

      try {
        await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
        });
      } catch {
        // silencioso: no rompas la UX
      }
    }
