# GEN+ Deck Factory

**Fábrica de presentaciones premium.** Convierte inputs crudos (pantallazos,
ideas, transcripciones, PDFs, datos, links, casos de obra) en un deck animado
con estética GEN+ — renderizable a **HTML interactivo, MP4, imágenes y PDF**.

No es "hacer slides bonitas". Es una **fábrica narrativa-visual**: cada input
se vuelve un activo reutilizable para ventas, charlas, clases, demos y contenido.

```
Pantallazos / ideas / PDFs / datos
        ↓  (agentes Claude)
01 ideas → 02 mapa narrativo → 03 storyboard → 04 deck.json
        ↓  (motor Remotion)
Componentes GEN+ → Escenas → HTML interactivo → MP4 / PDF / imágenes
```

---

## Las dos capas

| Capa | Dónde | Qué hace |
|------|-------|----------|
| **Fábrica** | `.claude/` (raíz del repo) | Agentes + skill que convierten inputs en `deck.json`. |
| **Motor** | `deck-factory/` (este dir) | Remotion + React + TS que renderiza `deck.json`. |

El único contrato entre ambas es **`deck.json`** (schema: `src/deck/schema.ts`).

---

## Arranque rápido (motor)

```bash
cd deck-factory
npm install

npm run studio      # Remotion Studio — timeline, preview, scrub por frame
npm run player      # HTML interactivo (← → · Espacio · P notas · F fullscreen)
npm run render      # MP4 → out/deck.mp4
npm run render:hd   # MP4 alta calidad (crf 16)
npm run stills      # PNG de un frame
npm run typecheck   # valida tipos
```

Viene con un **demo de 12 slides** (agentes de IA en construcción) ya cargado
en `src/deck/deck.json`. Ábrelo con `npm run studio` para verlo animado.

---

## Producir un deck nuevo (fábrica)

Desde Claude Code, en la raíz del repo:

```
/deck <tema> <objetivo/audiencia>
```

o pídele: *"usa deck-factory para crear un deck sobre X"*. El orquestador:

1. Crea `decks/<slug>/inputs/` y guarda tus materiales.
2. Corre la tubería de 7 agentes (una etapa = un gate de calidad):

   | # | Agente | Produce |
   |---|--------|---------|
   | 1 | `idea-extractor` | `01_ideas_extraidas.md` |
   | 2 | `narrative-mapper` | `02_mapa_narrativo.md` |
   | 3 | `storyboard-designer` | `03_storyboard.md` |
   | 4 | `deck-compiler` | `04_deck.json` (validado) |
   | 5 | `component-spec` | `05_componentes_requeridos.md` |
   | 6 | `asset-curator` | `06_lista_assets.md` |
   | 7 | `premium-qa` | `07_checklist_premium.md` |

3. Copia el `deck.json` final a `src/deck/deck.json`.
4. Previsualizas y exportas con los comandos de arriba.

---

## Anatomía del código (motor)

```
deck-factory/
├── src/
│   ├── theme/genplus.ts        ← tokens: color, tipo, ritmo (ÚNICA fuente)
│   ├── deck/
│   │   ├── schema.ts           ← tipos de deck.json + timeline()
│   │   └── deck.json           ← contenido que se renderiza
│   ├── components/             ← primitivos GEN+
│   │   ├── anim.ts             ← helpers de animación (rampIn, riseSpring…)
│   │   ├── Stage.tsx           ← marco: fondo técnico, grilla, glow, eyebrow
│   │   ├── Kinetic.tsx         ← KineticTitle (reveal palabra a palabra), Lead
│   │   ├── MetricCounter.tsx   ← count-up + MetricWall
│   │   ├── NodeGraph.tsx       ← diagrama de agentes/datos con flujo animado
│   │   └── FlowRail.tsx        ← pasos de proceso + BulletList
│   ├── scenes/index.tsx        ← 11 escenas + SceneRouter (deck.json → JSX)
│   ├── Deck.tsx                ← compone el deck + overlay de acto/progreso
│   ├── Root.tsx                ← registra la Composition (duración = deck.json)
│   ├── fonts.ts                ← carga de fuentes para render determinista
│   ├── index.ts                ← entry de Remotion
│   └── player/                 ← app HTML con @remotion/player (presenter)
├── remotion.config.ts
├── vite.config.ts              ← solo para el Presenter HTML
└── package.json
```

### Escenas disponibles
`cover · statement · evidence · metricWall · nodeGraph · flow · comparison ·
quote · demoFrame · impact · decision`

Cada una consume campos de `deck.json`. El contrato exacto está en `schema.ts`
y en la tabla del agente `deck-compiler`.

---

## Dirección visual GEN+ (no negociable)

- Fondo oscuro premium, alto contraste. Verde/azul energético **controlado**.
- Tipografía grande. **Una idea por slide.**
- Animación **funcional**: revela estructura o flujo, nunca decorativa.
- Diagramas tipo sistema operativo: nodos, agentes, datos, modelos BIM.
- Prohibido: plantilla corporativa genérica, slides densas tipo informe.
- Storytelling obligatorio:
  **Dolor → Evidencia → Tensión → Paradigma → Sistema GEN+ → Demo → Impacto → Decisión.**

Colores, tipos y ritmo se editan en un solo lugar: `src/theme/genplus.ts`.

---

## Exportaciones

| Formato | Comando | Uso |
|---------|---------|-----|
| HTML interactivo | `npm run player` → `npm run player:build` | ponencia en vivo, web |
| MP4 | `npm run render` / `render:hd` | RRSS, embeds, reels |
| Imagen (PNG) | `remotion still Deck out/sNN.png --frame=<n>` | 1 slide como imagen |
| PDF | render de stills por slide → unir con `img2pdf`/`imagemagick` | handout |

Para PDF por slide: exporta el frame de inicio de cada slide (el compilador lo
anota) como PNG y únelos:
```bash
# ejemplo (requiere imagemagick):
convert out/s*.png deck.pdf
```

---

## Notas

- Los datos del demo son **ilustrativos**. Reemplázalos con data real antes de
  presentar a inversores.
- Anima.js no se usa aquí: el motor es Remotion (frames + React), que da control
  cinematográfico y export a video. Este subproyecto es independiente del sitio
  Vite de la raíz (deps separadas).
- Versión de Remotion fija en `package.json`; actualízala de forma deliberada.
