# 07 · Checklist premium — Agentes de IA en la construcción

> Ejemplo trabajado de la salida del agente `premium-qa`.

**Veredicto:** ITERAR ⚠️ (listo para preview; falta 1 asset + validar 3 cifras)

## Resultados

### Narrativa
- [✅] Arco completo Dolor→Evidencia→Tensión→Paradigma→Sistema→Demo→Impacto→Decisión (slides 1–12).
- [✅] Tesis central clara + CTA único (piloto en 4 semanas, slide 12).
- [✅] Tensión encadenada: cada slide abre pregunta que resuelve el siguiente.
- [✅] Una idea por slide.

### Diseño GEN+
- [✅] Estética oscura técnica, verde/azul controlado, alto contraste.
- [✅] Tipografía grande, jerarquía clara.
- [✅] Sin slides densas tipo informe (cuerpos ≤ ~20 palabras).
- [✅] Acentos coherentes: dolor/tensión cálidos (risk/amber/blue), sistema/impacto fríos (green/teal).

### Animación
- [✅] Animaciones funcionales (aristas dibujan topología, count-up cuantifica, riel muestra proceso).
- [✅] Duraciones ≥ 4.5s; slides densos (nodeGraph 7.5s, flow 7s) con aire suficiente.

### Datos e integridad
- [✅] $1.6T, ~80%, ~30% con fuente pública (McKinsey/sectorial).
- [⚠️] 42% / 9x / 18% marcados como "data ilustrativa" en `source`. **Validar con piloto real antes de inversores.**

### Técnico
- [✅] `deck.json` valida: 12 slides · 68.5s.
- [✅] Todas las escenas/campos existen en el motor (ver 05).
- [⚠️] Falta asset `demo-clash.png` (slide 8) — hoy usa placeholder.

## Correcciones requeridas (priorizadas)
1. [slide 8] Añadir `demo-clash.png` real en `deck-factory/public/assets/`.
2. [slide 9] Reemplazar 42% / 9x / 18% con métricas de piloto citables (o mantener el marcado ilustrativo si es charla pública).
3. [slide 3] Confirmar el ~30% de retrabajo con fuente nombrable.
