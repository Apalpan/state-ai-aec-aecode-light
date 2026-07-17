# decks/ — proyectos de presentación

Cada subcarpeta es un deck producido por **GEN+ Deck Factory**. La Fábrica
(agentes en `.claude/`) escribe aquí los 7 artefactos de tubería; el Motor
(`deck-factory/`) renderiza el `deck.json`.

```
decks/<slug>/
  inputs/                    ← materiales crudos que mandas (imágenes, notas, PDF, datos)
  01_ideas_extraidas.md
  02_mapa_narrativo.md
  03_storyboard.md
  04_deck.json               ← se copia a deck-factory/src/deck/deck.json para render
  05_componentes_requeridos.md
  06_lista_assets.md
  07_checklist_premium.md
```

## Ejemplo trabajado
`demo-agentes-construccion/` contiene los 7 artefactos completos del deck demo
(12 slides sobre agentes de IA en construcción). Úsalo como plantilla de
referencia de cómo se ve cada etapa.

## Crear uno nuevo
Desde Claude Code en la raíz del repo:

```
/deck <tema> <objetivo/audiencia>
```

o: *"usa el skill deck-factory para crear un deck sobre …"*.
