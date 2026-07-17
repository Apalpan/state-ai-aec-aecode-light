# Assets del deck

Remotion sirve esta carpeta vía `staticFile('assets/...')`.

Coloca aquí las imágenes/capturas referenciadas en `deck.json` (`media.src`).
Ejemplo: si un slide usa `"media": { "src": "demo-clash.png" }`, el archivo debe
existir en `public/assets/demo-clash.png`.

Si un asset falta, el motor muestra un placeholder en vez de romper el render.
