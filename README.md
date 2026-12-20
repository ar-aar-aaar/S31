# Carta de cumpleaños

Sitio estático en español con una pantalla de contraseña, pistas acumulativas y una carta de cumpleaños temática de Pokémon.

## Personalización

- Cambia la contraseña y las pistas en `gate.js`.
- Edita el texto de la carta en `carta.html`.
- Ajusta colores y diseño en `styles.css`.

**Importante:** la contraseña se comprueba en el navegador y está escrita en `gate.js`. Cualquier persona que pueda ver el sitio o el repositorio puede descubrirla. Es una barrera recreativa, no un mecanismo de seguridad.

## Publicar con GitHub Pages

El workflow de GitHub Actions en `.github/workflows/pages.yml` publica el sitio automáticamente al subir cambios a `main`.

1. En el repositorio, abre **Settings → Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions** como fuente.
3. Espera a que termine el workflow de Pages; la URL aparecerá en esa sección.

