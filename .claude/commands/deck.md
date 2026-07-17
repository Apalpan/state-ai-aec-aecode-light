---
description: Lanza GEN+ Deck Factory — convierte inputs en un deck premium Remotion
argument-hint: "<tema o slug> [objetivo/audiencia]"
---

Invoca el skill `deck-factory` para producir o iterar un deck GEN+.

Contexto del usuario: **$ARGUMENTS**

Pasos:
1. Carga el skill `deck-factory`.
2. Si no hay materiales en `decks/<slug>/inputs/`, pregunta al usuario por:
   inputs (pantallazos/notas/PDF/datos/links), objetivo, audiencia y CTA.
3. Corre la tubería de agentes (idea-extractor → narrative-mapper →
   storyboard-designer → deck-compiler → component-spec → asset-curator →
   premium-qa), un agente por etapa, con el Task tool.
4. Copia el `deck.json` final a `deck-factory/src/deck/deck.json`.
5. Reporta: slides, arco cubierto, veredicto de QA, assets pendientes, y los
   comandos para previsualizar (`npm run studio` / `npm run player`) y exportar
   (`npm run render`).

No produzcas "tema 1, tema 2, tema 3": todo deck sigue el arco
Dolor→Evidencia→Tensión→Paradigma→Sistema→Demo→Impacto→Decisión.
