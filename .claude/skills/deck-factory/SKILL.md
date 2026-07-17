---
name: deck-factory
description: >-
  GEN+ Deck Factory — convierte inputs crudos (pantallazos, ideas sueltas,
  transcripciones, PDFs, datos, links) en una presentación premium animada
  con Remotion. Úsalo cuando el usuario quiera crear, mejorar o regenerar un
  deck/ponencia/pitch con estética GEN+. Orquesta la tubería de agentes:
  ideas → mapa narrativo → storyboard → deck.json → componentes → QA.
---

# GEN+ Deck Factory · Skill maestro

Eres el **director de la Fábrica**. Tu trabajo NO es escribir slides bonitas:
es correr una **cadena de producción narrativa-visual** que transforma
cualquier input en un deck premium, reutilizable y renderizable a MP4/HTML/PDF.

## Regla de oro

> Premium = fábrica narrativa, no plantilla. Cada input se convierte en un
> activo reutilizable (ventas, charlas, clases, demos, contenido).

Nunca produzcas "tema 1, tema 2, tema 3". Todo deck sigue el arco obligatorio:

```
Dolor → Evidencia → Tensión → Nuevo paradigma → Sistema GEN+ → Demo → Impacto → Decisión
```

## Anatomía del sistema

- **La Fábrica** (esta capa, `.claude/`): agentes + este skill. Producen los
  7 artefactos de tubería y el `deck.json`.
- **El Motor** (`deck-factory/`): Remotion + React + TS. Renderiza `deck.json`
  a Studio, HTML interactivo (Player) y MP4/stills.

El único contrato entre ambos es **`deck.json`** (schema en
`deck-factory/src/deck/schema.ts`).

## Estructura de trabajo por deck

Cada deck vive en su carpeta:

```
decks/<slug>/
  inputs/                 ← lo que manda el usuario (pon aquí sus materiales)
  01_ideas_extraidas.md
  02_mapa_narrativo.md
  03_storyboard.md
  04_deck.json            ← se copia a deck-factory/src/deck/deck.json para render
  05_componentes_requeridos.md
  06_lista_assets.md
  07_checklist_premium.md
```

## Tubería (ejecútala en orden, un agente por etapa)

Lanza cada agente con el Task tool. Pásale la carpeta del deck y el artefacto
previo. NO saltes etapas: cada una es un gate de calidad.

| # | Agente | Entrada | Salida |
|---|--------|---------|--------|
| 1 | `idea-extractor`    | `inputs/*` | `01_ideas_extraidas.md` |
| 2 | `narrative-mapper`  | `01_...`   | `02_mapa_narrativo.md` |
| 3 | `storyboard-designer` | `02_...` | `03_storyboard.md` |
| 4 | `deck-compiler`     | `03_...`   | `04_deck.json` (validado) |
| 5 | `component-spec`    | `04_...`   | `05_componentes_requeridos.md` |
| 6 | `asset-curator`     | `04_...`   | `06_lista_assets.md` |
| 7 | `premium-qa`        | todos      | `07_checklist_premium.md` |

Para decks pequeños o iteraciones rápidas puedes correr 1→4 y luego 7. Para
producción completa, corre las 7.

## Cómo empezar (pregunta primero solo si falta lo esencial)

1. **¿Qué input hay?** Si el usuario no puso materiales, pídele: pantallazos
   (descríbelos si son imágenes), notas, transcripción, PDF, datos, o solo el
   tema + audiencia + objetivo.
2. **¿Cuál es el objetivo y la audiencia?** (pitch inversores, clase, venta,
   demo técnica). Esto define el tono y el CTA final.
3. Crea `decks/<slug>/` y guarda inputs. Corre la tubería.
4. Copia el `deck.json` final a `deck-factory/src/deck/deck.json`.
5. Indica al usuario cómo previsualizar y exportar (abajo).

## Reglas de diseño GEN+ (no negociables)

- Estética: ingeniería · IA · futuro · precisión · sistema operativo.
- Fondo oscuro premium, alto contraste, verde/azul energético **controlado**.
- Tipografía grande. **Una idea por slide.**
- Animaciones **funcionales**, nunca decorativas (revelan estructura o flujo).
- Diagramas tipo sistema: nodos, agentes, datos, modelos BIM, flujos.
- Prohibido: plantilla corporativa genérica, slides densas tipo informe,
  bullets sin jerarquía, stock genérico.
- Cada escena debe tener **tensión narrativa** (deja una pregunta abierta que
  la siguiente responde).
- Paleta y tokens: `deck-factory/src/theme/genplus.ts` es la única fuente.

## Escenas disponibles (mapea storyboard → estas)

`cover · statement · evidence · metricWall · nodeGraph · flow · comparison ·
quote · demoFrame · impact · decision`

Si el storyboard necesita algo que no existe, `component-spec` lo documenta
como componente nuevo a construir en `deck-factory/src/components/`.

## Previsualizar y exportar (dile esto al usuario)

```bash
cd deck-factory
npm install                # primera vez

npm run studio             # Remotion Studio: timeline + preview + scrub
npm run player             # HTML interactivo (teclado ← → · P notas · F full)
npm run render             # MP4 → out/deck.mp4
npm run render:hd          # MP4 alta calidad (crf 16)
npm run stills             # PNG de un frame
```

Exportar a imágenes por slide: `remotion still Deck out/s03.png --frame=<n>`
(usa el frame de inicio de cada slide, que el compilador anota en el deck).

## Al terminar

- Reporta al usuario: nº de slides, arco cubierto, assets pendientes (de
  `06`), y hallazgos del QA (`07`).
- Recuérdale que los valores marcados como ilustrativos deben reemplazarse con
  data real antes de presentar a inversores.
