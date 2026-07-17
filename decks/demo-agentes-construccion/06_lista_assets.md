# 06 · Lista de assets — Agentes de IA en la construcción

> Ejemplo trabajado de la salida del agente `asset-curator`.

| slide | asset | tipo | ratio | destino | estado | cómo obtenerlo |
|-------|-------|------|-------|---------|--------|----------------|
| demo | demo-clash.png | imagen | 16:10 | deck-factory/public/assets/demo-clash.png | ❌ falta | captura real del agente de interferencias (UI limpia, fondo oscuro) |

## Especificación de encuadre GEN+
- Fondo oscuro coherente con el deck (#05080F–#0B1120), sin ruido ni watermark.
- Alto contraste; el sujeto (el clash / el reruteo) claramente legible.
- Para capturas de producto: UI real, recorte limpio, sin barras del navegador.
- Exportar a ≥ 1600px de ancho para que no pixele en 1080p.

## Pendientes bloqueantes para render final
- `demo-clash.png` — mientras falte, el slide 8 muestra un placeholder elegante
  (no rompe el render). Reemplazar antes de la versión final.
